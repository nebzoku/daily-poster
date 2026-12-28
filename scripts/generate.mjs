// Generates today's Daily Poster brief and writes it to site/data/.
//
//   ANTHROPIC_API_KEY   required: writes the headlines and picks the story
//   UNSPLASH_ACCESS_KEY optional: without it the brief uses museum images only
//   BRIEF_DATE          optional: YYYY-MM-DD, defaults to today in London
//   FORCE=1             optional: overwrite a brief that already exists
//   CLAUDE_MODEL        optional: defaults to claude-sonnet-5-5

import { readFile, writeFile, mkdir, readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { XMLParser } from "fast-xml-parser";
import { wheelFor, paletteFor, issueNumber, ALWAYS, daysBetween, highlightFor, shadesFor } from "./lib/palette.mjs";
import { FONT_PAIRS, FESTIVE_PAIRS, fontPair, fontAssets, availablePairs, TYPE_COOLDOWN_DAYS } from "./lib/fonts.mjs";
import { gatherCandidates, gatherTextures, polyhavenFile, interleave, imageBlock, unsplash } from "./lib/images.mjs";
import { festiveFor, festivePrompt, FAIRY_QUERIES } from "./lib/festive.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DATA = join(ROOT, "site", "data");
const MODEL = process.env.CLAUDE_MODEL || "claude-sonnet-5-5";
const IMAGE_COUNT = 10;
const TEXTURE_COUNT = 4;

const FEEDS = [
  ["BBC News", "https://feeds.bbci.co.uk/news/world/rss.xml"],
  ["BBC News", "https://feeds.bbci.co.uk/news/rss.xml"],
  ["BBC News", "https://feeds.bbci.co.uk/news/science_and_environment/rss.xml"],
  ["The Guardian", "https://www.theguardian.com/world/rss"],
  ["The Guardian", "https://www.theguardian.com/uk-news/rss"],
  ["The Guardian", "https://www.theguardian.com/culture/rss"],
  ["The Guardian", "https://www.theguardian.com/science/rss"],
  ["Al Jazeera", "https://www.aljazeera.com/xml/rss/all.xml"],
  ["NPR", "https://feeds.npr.org/1001/rss.xml"],
];

function londonDate(d = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London" }).format(d);
}

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", ndash: "–", mdash: "—", hellip: "…" };
const decode = (s) => s
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
  .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? " ");
const strip = (s = "") =>
  decode(decode(String(s)).replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();

async function fetchFeed([source, url]) {
  try {
    const res = await fetch(url, { headers: { "user-agent": "daily-poster/1.0" } });
    if (!res.ok) throw new Error(res.status);
    const xml = await res.text();
    const doc = new XMLParser({ ignoreAttributes: false, processEntities: false, htmlEntities: false }).parse(xml);
    const items = [].concat(doc?.rss?.channel?.item || []);
    return items.map((it) => ({
      source,
      title: strip(it.title),
      summary: strip(it.description).slice(0, 300),
      url: typeof it.link === "string" ? it.link : it.guid?.["#text"] || it.guid || "",
      published: it.pubDate ? new Date(it.pubDate).toISOString() : null,
    }));
  } catch (e) {
    console.warn(`Feed failed: ${url} (${e.message})`);
    return [];
  }
}

// Guardrails. The brief should be something any designer is happy to make a poster about and
// share, so it stays away from war and conflict, party politics and elections, violent crime
// and death. Three layers: stories whose headline or summary mention these are dropped before
// Claude sees them; the prompt rules them out; and the chosen story and the words written for it
// are checked again afterwards, with Claude asked to flag anything sensitive.
const SENSITIVE = new RegExp("\\b(" + [
  "war", "wars", "warfare", "warzone", "military", "army", "troops?", "soldiers?", "missiles?", "airstrikes?", "air strikes?", "drones? strikes?",
  "bomb(s|ing|ed)?", "shelling", "ceasefire", "hostages?", "genocide", "annex(e|es|ed|ation)",
  "gaza", "israel\\w*", "palestin\\w*", "hamas", "hezbollah", "west bank", "ukrain\\w*", "russia\\w*", "kremlin", "putin", "iran\\w*",
  "syria\\w*", "sudan\\w*", "yemen\\w*", "taliban", "nato",
  "terror\\w*", "extremis\\w*", "shootings?", "gunm(a|e)n", "murder\\w*", "kill(s|ed|ing)?", "massacre\\w*", "stabb\\w*", "dead", "deaths?", "died", "dies",
  "elections?", "electoral", "voters?", "ballots?", "referendum", "campaign trail", "polls? show", "trump", "biden", "harris", "starmer", "farage",
  "labour party", "conservatives?", "tor(y|ies)", "republicans?", "democrats?", "partisan",
  "abortion", "immigration", "migrants?", "asylum", "deport\\w*", "arrest(s|ed)?", "sentenced", "convicted", "abuse\\w*", "suicide", "overdose",
  // Violence, harm and anything with legal risk (allegations about real people, cases, crimes).
  "rap(e|es|ed|ist)", "sexual", "assault\\w*", "harass\\w*", "grooming", "paedophil\\w*", "pedophil\\w*", "traffick\\w*", "kidnap\\w*",
  "violen(ce|t)", "aggressi\\w*", "attack(s|ed|er|ers)?", "riots?", "brawl\\w*", "injur\\w*", "wounded", "fatal\\w*", "victims?", "bodies", "corpse",
  "self-harm", "eating disorder", "allegations?", "alleged(ly)?", "accus\\w*", "lawsuits?", "sued", "su(es|ing)", "court", "judge", "jury", "prosecut\\w*",
  "charged", "prison", "jail\\w*", "police", "investigation", "probe", "scandal", "fraud\\w*", "crimes?", "criminal\\w*",
].join("|") + ")\\b", "i");
const sensitive = (...texts) => texts.some((t) => SENSITIVE.test(String(t || "")));

async function gatherStories(hours) {
  const all = (await Promise.all(FEEDS.map(fetchFeed))).flat();
  const cutoff = Date.now() - hours * 3600 * 1000;
  const seen = new Set();
  return all
    .filter((s) => s.title && s.url && s.published && Date.parse(s.published) > cutoff)
    .filter((s) => !sensitive(s.title, s.summary, s.description))
    .filter((s) => {
      const k = s.title.toLowerCase();
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    })
    .sort((a, b) => Date.parse(b.published) - Date.parse(a.published))
    .slice(0, 70);
}

async function recentBriefs(days = 20) {
  if (!existsSync(DATA)) return [];
  const files = (await readdir(DATA)).filter((f) => /^\d{4}-\d{2}-\d{2}\.json$/.test(f)).sort().slice(-days);
  return Promise.all(files.map(async (f) => JSON.parse(await readFile(join(DATA, f), "utf8"))));
}

const BRIEF_TOOL = {
  name: "write_brief",
  description: "Write today's poster design brief.",
  input_schema: {
    type: "object",
    properties: {
      storyIndex: { type: "integer", description: "Index of the chosen story in the list." },
      storySummary: {
        type: "string",
        description: "Two plain sentences, in your own words, saying what happened. No quotes from the article.",
      },
      headlines: {
        type: "array",
        items: { type: "string" },
        minItems: 3,
        maxItems: 3,
        description: "Three headline options, each 3 to 6 words.",
      },
      sublines: {
        type: "array",
        items: { type: "string" },
        minItems: 3,
        maxItems: 3,
        description: "Three sublines, each 8 to 18 words, giving the factual context the headline leaves out.",
      },
      imageQueries: {
        type: "array",
        items: { type: "string" },
        minItems: 3,
        maxItems: 3,
        description: "Three Unsplash photo search terms, 1 to 3 concrete words each.",
      },
      archiveQueries: {
        type: "array",
        items: { type: "string" },
        minItems: 3,
        maxItems: 3,
        description: "Three museum-collection search terms, 1 to 2 words each: objects, motifs or scenes likely to appear in prints, paintings, posters or archive photographs.",
      },
      textureQueries: {
        type: "array",
        items: { type: "string" },
        minItems: 3,
        maxItems: 3,
        description: "Three material words for textures a designer could lay over type or a background, 1 to 2 words each, e.g. \"paper\", \"rough plaster\", \"linen\", \"rust\".",
      },
      fontPairId: { type: "string", description: "The id of one pairing from the list you were given." },
      fontReason: { type: "string", description: "One sentence on why this pairing suits the story." },
      sensitive: { type: "boolean", description: "True if the chosen story, or anything you wrote for it, touches war or conflict, politics, elections, crime, violence, sexual violence or abuse, injury or death, legal cases or allegations, religion, or another contested, upsetting or legally risky subject. Be strict." },
      mentions: {
        type: "array",
        items: { type: "string" },
        maxItems: 4,
        description: "The people, institutions, venues, prizes or places the chosen story names that are likely to have their own Instagram account (an artist, a museum, a festival, a band, a company), as the article names them, most important first, e.g. [\"Simeon Barclay\", \"Turner Prize\"]. Never a private individual, a politician, a victim or anyone in a sensitive role; never the news source itself. Empty if there is no one suitable.",
      },
      theme: { type: "string", description: "The chosen story's broad subject and setting in two to four words, e.g. 'the sea and shipping', 'space exploration', 'elections', 'extreme weather', 'art and museums'." },
    },
    required: ["storyIndex", "storySummary", "headlines", "sublines", "imageQueries", "archiveQueries", "textureQueries", "fontPairId", "fontReason", "theme"],
  },
};

function briefPrompt(stories, recent, colour, pairsOk) {
  const list = stories
    .map((s, i) => `[${i}] ${s.source} · ${s.published}\n${s.title}\n${s.summary}`)
    .join("\n\n");
  const used = [...recent].reverse().slice(0, 7)
    .map((b) => `- ${b.date}: ${b.story.title}${b.story.theme ? ` (theme: ${b.story.theme})` : ""}`).join("\n") || "- none yet";
  const pairs = pairsOk.map((f) => `${f.id}: ${f.display} + ${f.text}${f.libre ? ` (libre: ${f.display} by ${f.libre.designer}, ${f.libre.foundry})` : ""}`).join("\n");
  return `You write a daily brief for a designer who makes one A-size poster a day from the news.

Pick ONE story from the list below. Choose something with real weight or a strong image in it: a turning point, a discovery, a strange or moving moment. Avoid celebrity gossip, sport results and stories that repeat recent briefs.

Stay well clear of anything politically, emotionally or legally sensitive. Never pick a story about war, armed conflict or occupation (or a story set in a current conflict zone, even a hopeful one), terrorism, party politics, elections, governments and politicians, protests, crime of any kind, violence or aggression, sexual violence or abuse, injury, death or dying, disasters with casualties, courts, lawsuits, police investigations, allegations or accusations against real people or companies, immigration, religion or any contested social issue. Never name or depict a real private individual in connection with wrongdoing. Designers of every background should be happy to make a poster from it and share it publicly. Favour science, nature, space, history and archaeology, art, design and architecture, technology, invention, food, sport as a feat rather than a result, and quietly remarkable human stories. The headlines must never take a side, and must not mock or trivialise anyone.

Then write:
- Three headlines of 3 to 6 words. Count the words before you answer; seven is too many. Write poster headlines, not newspaper headlines: each is ONE clean thought that ends on its strongest word (a noun or a strong verb), and would look right set huge on a wall. Compressed, rhythmic, a little poetic. Make the three genuinely different in angle.
  - At least one of the three borrows a phrase people already know (a song, film or book title, a lyric, a nursery rhyme, a saying or idiom) and bends it to the story, ideally so it sounds almost the same but now means the news. For example, for dormant black holes found by a star-mapping telescope: "Super Passive Black Hole" (Muse's Supermassive Black Hole; the holes are dormant), "How I Wonder Where You Are" (the telescope measures where the stars are). It must read well to someone who doesn't know the source, and it must never make light of the story.
  - No tacked-on qualifiers: no comma in the headline, no "X, Y" turn or correction after the main statement, and never end on an adverb or a hedge (slowly, again, only, loudly, at last, on paper). Avoid: "Quiet Black Holes, Loudly Found", "Unbreakable, On Paper Only", "Seen From Orbit, Cities Settle". Accuracy and context belong in the sublines, not the headline.
  - No puns that trivialise, no clickbait, no colons.
- Three sublines that give the facts plainly, so the poster still informs.
- Three Unsplash search terms for atmospheric photography. Unsplash has no news photos, so ask for textures, places, objects and light that evoke the story. Today's colour is ${colour}; lean towards imagery that would sit well with it.
- Three search terms for museum collections (the Art Institute of Chicago and The Met), to find public-domain prints, paintings, posters and archive photographs that echo the story. Think in motifs and objects a museum would hold: "procession", "ledger", "banner", "crowd", "map".
- Three material words for textures that suit the story and could be laid over type or a background: paper, plaster, fabric, metal, stone and so on.
- One typeface pairing from this list, chosen to suit the story. Pairings marked "libre" use a headline face from an independent foundry; they are a welcome change from the Google faces, so pick one whenever it suits the story as well as any other. Only these are available today, because no typeface repeats within ${TYPE_COOLDOWN_DAYS} days:
${pairs}

Recent briefs, newest first. Don't repeat these stories. Designers make a poster every day, so variety matters: pick a story whose subject, setting and mood are clearly different from the last few briefs. If a recent brief was about the sea, ships or the coast, don't pick another sea story, however good; the same goes for any other subject.
${used}

Stories:
${list}`;
}

async function askClaude(prompt) {
  return callTool(BRIEF_TOOL, prompt, 4000);
}

const words = (s) => s.trim().split(/\s+/).length;

// Models occasionally return a list as a JSON string or as lines of text. Accept any of them.
const LIST_FIELDS = ["headlines", "sublines", "imageQueries", "archiveQueries", "textureQueries"];
function normalise(out) {
  for (const k of LIST_FIELDS) {
    let v = out[k];
    if (typeof v === "string") {
      try { v = JSON.parse(v); } catch { v = v.split(/\n|\s*;\s*/); }
    }
    out[k] = Array.isArray(v) ? v.map((x) => String(x).replace(/^\s*(?:[-*•]|\d+[.)])\s*/, "").replace(/^"|"$/g, "").trim()).filter(Boolean) : [];
  }
  out.storyIndex = Number(out.storyIndex);
  return out;
}

// Content words of a theme, so "the sea and shipping" and "shipping lanes" are seen to overlap.
const STOP = new Set(["the", "and", "with", "from", "into", "over", "about", "news", "story", "life", "world"]);
const themeWords = (t) => String(t || "").toLowerCase().split(/[^a-z]+/).filter((w) => w.length > 2 && !STOP.has(w)).map((w) => w.replace(/(ing|s)$/, ""));
function themeClash(theme, recent) {
  const mine = new Set(themeWords(theme));
  for (const b of [...recent].reverse().slice(0, 3)) {
    const hit = themeWords(b.story?.theme).find((w) => mine.has(w));
    if (hit) return `the theme "${theme}" is too close to a recent brief (${b.date}: ${b.story.theme}); pick a story on a different subject`;
  }
  return null;
}

function validate(out, stories, pairsOk = FONT_PAIRS, recent = []) {
  const problems = [];
  const st = stories[out.storyIndex];
  if (out.sensitive === true || out.sensitive === "true" || sensitive(st?.title, st?.summary, out.storySummary, ...(out.headlines || []), ...(out.sublines || [])))
    problems.push("that story or its wording is too politically or emotionally charged for the brief; pick a lighter story (science, nature, culture, history, invention)");
  const clash = themeClash(out.theme, recent);
  if (clash) problems.push(clash);
  if (!pairsOk.some((f) => f.id === out.fontPairId)) problems.push(`fontPairId "${out.fontPairId}" is not one of the pairings available today`);
  if (!stories[out.storyIndex]) problems.push("storyIndex is not in the list");
  out.headlines?.forEach((h, i) => {
    const n = words(h);
    if (n < 3 || n > 6) problems.push(`headline ${i + 1} is ${n} words: "${h}"`);
    if (/[,:;]/.test(h)) problems.push(`headline ${i + 1} has a comma or colon (one clean thought, no tacked-on qualifier): "${h}"`);
    if (/\b(slowly|again|only|loudly|quietly|finally|at last)$/i.test(h.trim())) problems.push(`headline ${i + 1} ends on a qualifier; end on its strongest word: "${h}"`);
  });
  if (out.headlines?.length !== 3) problems.push("need exactly 3 headlines");
  if (out.sublines?.length !== 3) problems.push("need exactly 3 sublines");
  if (out.imageQueries?.length !== 3) problems.push("need exactly 3 image queries");
  if (out.archiveQueries?.length !== 3) problems.push("need exactly 3 archive queries");
  if (out.textureQueries?.length !== 3) problems.push("need exactly 3 texture queries");
  return problems;
}

// Call Claude with one tool and ask it to use it. Some models don't accept a forced
// tool_choice, so we ask in the prompt, and fall back to reading JSON from the text.
async function callTool(tool, content, maxTokens) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: maxTokens,
      tools: [tool],
      tool_choice: { type: "auto" },
      messages: [{ role: "user", content: typeof content === "string"
        ? `${content}\n\nReply only by calling the ${tool.name} tool.`
        : [...content, { type: "text", text: `Reply only by calling the ${tool.name} tool.` }] }],
    }),
  });
  if (!res.ok) throw new Error(`Claude API ${res.status}: ${await res.text()}`);
  const body = await res.json();
  const call = body.content.find((c) => c.type === "tool_use" && c.name === tool.name);
  if (call) return call.input;
  const text = body.content.filter((c) => c.type === "text").map((c) => c.text).join("\n");
  const json = text.match(/\{[\s\S]*\}/);
  if (json) try { return JSON.parse(json[0]); } catch {}
  throw new Error(`Claude did not call ${tool.name}.`);
}

// Claude looks at the candidates and picks what an art director would.
function pickContent(story, colour, list, texList) {
  const content = [{
    type: "text",
    text: `You are art-directing the images for a daily poster brief. Today's story: "${story.title}". ${story.summary}
Today's colour is ${colour}.

First, ${list.length} candidate IMAGES, numbered I0, I1… Pick the ${IMAGE_COUNT} that are the most beautiful, striking and fitting for this story: strong composition, interesting light, texture or graphic quality, and a clear connection to the story's mood or subject. Mix modern photography with archive works (at least three of each if good ones exist). Skip near-duplicates, weak or blurry scans, images dominated by text, and anything that would trivialise the story. Order them so the sequence flows well as a strip.

Then ${texList.length} candidate TEXTURES, numbered T0, T1… Pick the ${Math.min(TEXTURE_COUNT, texList.length)} most useful for laying over type or a poster background: flat, evenly lit, rich in grain or surface detail, and in keeping with the story. Prefer a varied set (for example one paper, one fabric, one mineral).`,
  }];
  list.forEach((c, i) => {
    content.push({ type: "text", text: `[I${i}] ${c.source} · ${c.title} · ${c.credit}` });
    content.push(c.block);
  });
  texList.forEach((c, i) => {
    content.push({ type: "text", text: `[T${i}] ${c.source} · ${c.title}` });
    content.push(c.block);
  });
  return content;
}

async function pickImages(story, colour, cands, texCands) {
  // Download every thumbnail here and send the image data itself, skipping any that fail,
  // so one broken link can't sink the whole pick.
  const withBlocks = async (cs) => (await Promise.all(cs.map(async (c) => ({ ...c, block: await imageBlock(c.thumb) })))).filter((c) => c.block);
  const list = await withBlocks(interleave(cands, 36));   // mixed sources, so a cap never drops one entirely
  const texList = await withBlocks(interleave(texCands, 14));
  console.log(`Showing Claude ${list.length} images and ${texList.length} textures.`);
  if (!list.length) throw new Error("No candidate images could be downloaded.");
  const input = await callTool({
    name: "pick_images",
    description: "Choose the images and textures, in order, by their numbers (without the I or T).",
    input_schema: {
      type: "object",
      properties: {
        images: { type: "array", items: { type: "integer" } },
        textures: { type: "array", items: { type: "integer" } },
      },
      required: ["images", "textures"],
    },
  }, pickContent(story, colour, list, texList), 2000);
  const fill = (picks, from, n) => {
    const out = [...new Set((picks || []).filter((i) => from[i]))];
    for (let i = 0; out.length < Math.min(n, from.length) && i < from.length; i++) if (!out.includes(i)) out.push(i);
    return out.slice(0, n).map((i) => from[i]);
  };
  return { images: fill(input.images, list, IMAGE_COUNT), textures: fill(input.textures, texList, TEXTURE_COUNT) };
}

async function chooseImages(brief, story, colour) {
  const [cands, texCands] = await Promise.all([
    gatherCandidates(brief.imageQueries, brief.archiveQueries),
    gatherTextures(brief.textureQueries || []),
  ]);
  console.log(`Found ${cands.length} image and ${texCands.length} texture candidates.`);
  let picked;
  try {
    picked = await pickImages({ title: story.title, summary: brief.storySummary }, colour, cands, texCands);
  } catch (e) {
    console.warn("Image pick failed, mixing sources instead:", e.message);
    picked = { images: interleave(cands, IMAGE_COUNT), textures: interleave(texCands, TEXTURE_COUNT) };
  }
  for (const t of picked.textures) if (t.polyId) t.src = await polyhavenFile(t);
  const clean = ({ query, polyId, block, ...rest }) => rest;
  return { images: picked.images.map(clean), textures: picked.textures.map(clean) };
}

// Festive days: two photos of fairy lights join the brief's images (role "fairy-lights"), for the light pattern
// every Christmas poster carries (scripts/lib/festive.mjs).
async function fairyLights(have) {
  const seen = new Set(have.map((x) => x.id)), out = [];
  for (const q of FAIRY_QUERIES) {
    if (out.length >= 2) break;
    try {
      for (const c of await unsplash(q, 6)) if (!seen.has(c.id) && out.length < 2) { seen.add(c.id); const { query, polyId, block, ...rest } = c; out.push({ ...rest, role: "fairy-lights" }); }
    } catch (e) { console.warn(`Fairy lights search "${q}" failed: ${e.message}`); }
  }
  if (out.length < 2) console.warn(`Only ${out.length} fairy-light photo(s) found.`);
  return out;
}

async function writeIndex() {
  const files = (await readdir(DATA)).filter((f) => /^\d{4}-\d{2}-\d{2}\.json$/.test(f)).sort().reverse();
  const index = [];
  for (const f of files) {
    const b = JSON.parse(await readFile(join(DATA, f), "utf8"));
    const pal = b.palette || (b.palettes || []).find((p) => p.name === "Vivid") || {};
    index.push({
      // the Twelve Posters of Christmas: the archive's colour is the day's festive colour (Poinsettia, ...), not the
      // ordinary wheel colour turning underneath (Ben, 28 Dec 2026)
      date: b.date, issue: b.issue, colour: b.festive?.name || b.colour.name, headline: b.headlines[0],
      bg: pal.colours ? pal.colours[0] : null,
      thumb: b.images && b.images[0] ? b.images[0].thumb : null,
      display: b.type.display, text: b.type.text, css: b.type.css,
    });
  }
  await writeFile(join(DATA, "index.json"), JSON.stringify(index, null, 2) + "\n");
  if (files[0]) await writeFile(join(DATA, "latest.json"), await readFile(join(DATA, files[0]), "utf8"));
}

async function main() {
  const date = process.env.BRIEF_DATE || londonDate();
  const out = join(DATA, `${date}.json`);
  await mkdir(DATA, { recursive: true });

  if (existsSync(out) && !process.env.FORCE) {
    console.log(`Brief for ${date} already exists. Set FORCE=1 to remake it.`);
    await writeIndex();
    return;
  }
  if (!process.env.ANTHROPIC_API_KEY) throw new Error("ANTHROPIC_API_KEY is not set.");

  // Look back 36 hours; widen to 72 on quiet news days.
  let stories = await gatherStories(36);
  if (stories.length < 15) stories = await gatherStories(72);
  if (!stories.length) throw new Error("No stories came back from the news feeds.");

  const wheel = wheelFor(date);
  const recent = await recentBriefs();
  const fest = festiveFor(date);   // the Twelve Posters of Christmas: briefs 24 Dec to 4 Jan, posted 25 Dec to 5 Jan
  const pairsOk = availablePairs(recent, date, daysBetween, fest ? FESTIVE_PAIRS : FONT_PAIRS);
  console.log(`${pairsOk.length} of ${FONT_PAIRS.length} typeface pairings available today.`);
  let prompt = briefPrompt(stories, recent, fest ? `${fest.name} (a Christmas red and green)` : wheel.name, pairsOk);
  if (fest) prompt = `${festivePrompt(fest.day)}\n\n${prompt}`;
  let brief, problems = [];
  for (let attempt = 1; attempt <= 3; attempt++) {
    const ask = problems.length ? `${prompt}\n\nYour last attempt had these problems, fix them: ${problems.join("; ")}` : prompt;
    brief = normalise(await askClaude(ask));
    problems = validate(brief, stories, pairsOk, fest ? [] : recent);   // festive days may share a theme
    if (!problems.length) break;
    // On a thin news day every story may overlap something recent; on the last try, accept it.
    // Headline style (a comma, a trailing qualifier) is a preference, not a reason to miss the day: accept it on the last try too.
    if (attempt === 3 && problems.every((p) => p.startsWith("the theme") || / has a comma or colon | ends on a qualifier/.test(p))) { console.warn(problems.join("; ")); problems = []; break; }
    console.warn(`Attempt ${attempt} had problems: ${problems.join("; ")}`);
  }
  if (problems.length) throw new Error("Brief failed checks: " + problems.join("; "));

  const story = stories[brief.storyIndex];
  const pair = fontPair(brief.fontPairId);
  const result = {
    date,
    issue: issueNumber(date),
    generatedAt: new Date().toISOString(),
    colour: { name: wheel.name, yesterday: wheel.yesterday, tomorrow: wheel.tomorrow },
    story: {
      title: story.title,
      summary: brief.storySummary,
      source: story.source,
      url: story.url,
      published: story.published,
      theme: brief.theme,
      mentions: (brief.mentions || []).map((m) => String(m).trim()).filter(Boolean).slice(0, 4),   // Ben, 11 Dec 2026: tagged in the captions
    },
    headlines: brief.headlines.map((s) => s.trim()),
    sublines: brief.sublines.map((s) => s.trim()),
    palette: fest ? fest.palette : paletteFor(date),
    always: ALWAYS,
    highlight: fest ? fest.highlight : highlightFor(date),
    shades: shadesFor((fest ? fest.palette : paletteFor(date)).colours),
    ...(fest ? { festive: { day: fest.day, of: fest.of, title: fest.title, name: fest.name, wheel: fest.wheel } } : {}),
    type: { ...pair, reason: brief.fontReason, ...fontAssets(pair) },
    grid: { format: "A-size", size: [1080, 1528], columns: 8, rows: 8, margin: 16, gutter: 0, column: 131, row: 187, unit: "px" },
    ...(await chooseImages(brief, story, fest ? fest.name : wheel.name)),
  };
  if (fest) result.images.push(...(await fairyLights(result.images)));

  await writeFile(out, JSON.stringify(result, null, 2) + "\n");
  await writeIndex();
  console.log(`Wrote ${date}: "${result.headlines[0]}" (${story.source})`);
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
