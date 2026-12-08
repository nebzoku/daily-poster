// Style 6, "described" (Ben, 8 Dec 2026, on trial): each morning on style day 6 the concepts are made from written
// descriptions of other designers' posters, reinterpreted for the day's brief. This collects the descriptions so Ben
// doesn't have to send them.
//
// Reads the recent public posts of @grapharchive (and any other accounts in DESCRIBED_ACCOUNTS) through the Instagram
// API's business discovery, from Daily Poster's own account (captions only: no images are fetched or stored). Each new
// caption is rewritten by Claude as a short description of the poster's LAYOUT MOVES in our own words (no names, no
// quotes), and appended to
//   experiments/claude-posters/inspiration/described/descriptions.json
//   [{ id, account, date, permalink, description, used: null | "<issue>-cN" }]
// The morning run on style day 6 takes the three newest unused ones and marks them used.
// The repo is public, so the original captions are never stored: only our paraphrase and a link back.
//
// Env: INSTAGRAM_TOKEN (Facebook-login, EAA…), INSTAGRAM_USER_ID, ANTHROPIC_API_KEY, optional DESCRIBED_ACCOUNTS
// (comma separated, default grapharchive), DAYS (how far back, default 30), CLAUDE_MODEL.
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { join } from "node:path";

const ROOT = new URL("../", import.meta.url).pathname;
const DIR = join(ROOT, "experiments/claude-posters/inspiration/described");
const FILE = join(DIR, "descriptions.json"), STATUS = join(DIR, "status.md");
const TOKEN = process.env.INSTAGRAM_TOKEN || "", USER = process.env.INSTAGRAM_USER_ID || "";
const ACCOUNTS = (process.env.DESCRIBED_ACCOUNTS || "grapharchive").split(",").map((s) => s.trim().replace(/^@/, "")).filter(Boolean);
const DAYS = +(process.env.DAYS || 30);
const MODEL = process.env.CLAUDE_MODEL || "claude-sonnet-5-5";

await mkdir(DIR, { recursive: true });
const list = JSON.parse(await readFile(FILE, "utf8").catch(() => "[]"));
const seen = new Set(list.map((d) => d.id));
const notes = [];
const status = async () => writeFile(STATUS, `# Described posters: last run ${new Date().toISOString().slice(0, 16)}Z\n\n${notes.join("\n")}\n\nUnused descriptions: ${list.filter((d) => !d.used).length}\n`);

if (!/^EAA/.test(TOKEN) || !USER) {
  notes.push("Couldn't run: business discovery needs the auto-poster's Facebook-login token (EAA…) and its user id.");
  await status(); process.exit(0);
}

const API = "https://graph.facebook.com/v26.0";
async function discover(username) {
  const fields = `business_discovery.username(${username}){username,media.limit(30){id,caption,permalink,timestamp}}`;
  const res = await fetch(`${API}/${USER}?${new URLSearchParams({ fields, access_token: TOKEN })}`);
  const body = await res.json().catch(() => ({}));
  if (!res.ok || body.error) throw new Error(body.error?.message || `HTTP ${res.status}`);
  return body.business_discovery?.media?.data || [];
}

const PROMPT = `Below is the caption of an Instagram post that describes a graphic design poster in words. Rewrite it, in your own words, as a description of the poster's LAYOUT MOVES that a designer could reinterpret for a different subject: the type (scale, case, serif or sans, weight, how it breaks and sits on the page), the arrangement and grid, shapes and lines, image treatment, colour (as relationships, e.g. "one dark ink on a pale ground"), and where the small information sits. 3 to 5 sentences, plain words, present tense, starting "A poster where" or similar. Never name the designer, studio, client, event, place or the poster's own words; no quotes from the caption; no praise; no hashtags. If the caption doesn't describe a poster's design at all, reply exactly SKIP.`;
async function describe(caption) {
  const res = await fetch("https://api.anthropic.com/v1/messages", { method: "POST",
    headers: { "content-type": "application/json", "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({ model: MODEL, max_tokens: 400, messages: [{ role: "user", content: `${PROMPT}\n\nCaption:\n${caption.slice(0, 3000)}` }] }) });
  const body = await res.json();
  if (!res.ok) throw new Error(body.error?.message || `Claude ${res.status}`);
  return body.content.filter((c) => c.type === "text").map((c) => c.text).join("\n").trim();
}

const since = Date.now() - DAYS * 864e5;
for (const account of ACCOUNTS) {
  let posts;
  try { posts = await discover(account); } catch (e) { notes.push(`@${account}: couldn't read (${e.message}; it may not be a business or creator account).`); continue; }
  let added = 0;
  for (const p of posts) {
    if (seen.has(p.id) || !p.caption || Date.parse(p.timestamp) < since) continue;
    try {
      const d = await describe(p.caption);
      if (/^SKIP\b/.test(d)) continue;
      list.push({ id: p.id, account, date: p.timestamp.slice(0, 10), permalink: p.permalink, description: d, used: null });
      seen.add(p.id); added++;
    } catch (e) { notes.push(`@${account}: couldn't describe ${p.permalink} (${e.message}).`); }
  }
  notes.push(`@${account}: ${posts.length} recent posts read, ${added} new descriptions.`);
}
list.sort((a, b) => b.date.localeCompare(a.date));
await writeFile(FILE, JSON.stringify(list, null, 1) + "\n");
await status();
console.log(notes.join("\n"));
