// The illustration machine (Ben, 26 Nov 2026: recreate his Weavy "Illustration Machine" flow in the daily repo).
// Weavy's steps, and what does them here:
//   1. Style Guide Maker: four reference images in a 2×2 grid → Ben's reference illustrations (other artists' work, so
//      kept ENCRYPTED in experiments/claude-posters/illo-refs/refs.tar.enc and unpacked by the workflow with the
//      ILLO_REFS_KEY secret into ILLO_REFS_DIR; never committed as images). A different selection each run. Without
//      the key, our own illustrations that worked (lab/illo-guide/) stand in. Ben, 26 Nov: once we have enough of our
//      own that we're happy with, they replace his references.
//   2. Style Describer: a vision model writes a style description, tags and hex colours → written once, in words, in
//      experiments/claude-posters/illo-style.md (so no other artist's pictures are stored or sent).
//   3. Illustration Machine: an LLM writes N image prompts from a subject + the style → Claude reads today's brief and
//      writes N scene prompts: subject from the story, a dramatic camera angle each, the day's palette and highlight,
//      and where the headline will sit (kept as plain colour), plus the hands/faces rule.
//   4. GPT Image / Nano Banana with the style guide as the reference image → Google Nano Banana 2.1
//      (GEMINI_API_KEY, model gemini-nano-banana-2.1 through the Interactions API; up to 14 reference images, so the
//      references go in individually as well as the grid), or OpenAI (OPENAI_API_KEY) if that's the key set.
//   5. Recraft Vectorizer → the lab's scampArt() redraws each scamp in the day's palette with our worn ink and paper.
// Saves experiments/claude-posters/scamps/<date>/scamp-NN.png and scamps.json (prompts, angles, headline zones).
// Usage: node scripts/illo-gen.mjs [date] [count]
import { readFile, writeFile, mkdir, readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const ROOT = new URL("../", import.meta.url).pathname, SITE = join(ROOT, "site"), CP = join(ROOT, "experiments", "claude-posters");
const date = process.argv[2] && /^\d{4}-/.test(process.argv[2]) ? process.argv[2] : null;
const COUNT = +(process.argv[3] || process.env.ILLO_COUNT || 4);
const brief = JSON.parse(await readFile(join(SITE, "data", date ? `${date}.json` : "latest.json"), "utf8"));
// Two illustration styles (Ben, 3 Dec 2026), alternating every other illustrated day (style day 4 of the rotation):
// A (illo-style.md, the encrypted refs pack) on 060, 070, 080 …; B (illo-style-b.md, pack "b": extreme low/high
// perspective, giant hands and feet) on 065, 075, 085 … The days between follow the next illustrated day's style.
// ILLO_STYLE=a|b forces one (test runs); ILLO_OUT=<sub> writes into scamps/<date>/<sub>/ so tests never touch a day's scamps.
// PAUSED (Ben, 3 Dec 2026: "let's not add this illustration style to the automated generation yet until we are happy
// with it"): the daily run always draws style A; style B only on test runs (ILLO_STYLE=b). To switch the alternation
// back on, set ALTERNATE = true.
const ALTERNATE = false;
const STYLE = (process.env.ILLO_STYLE || "").toLowerCase() || (ALTERNATE && Math.abs(Math.ceil((brief.issue - 60) / 5)) % 2 ? "b" : "a");
const out = join(CP, "scamps", brief.date, ...(process.env.ILLO_OUT ? [process.env.ILLO_OUT.replace(/[^a-z0-9-]/gi, "")] : []));
console.log(`Illustration style ${STYLE.toUpperCase()} for No. ${brief.issue}`);
// The limb checker (Ben, 3 Dec 2026: "some of the illustrations have three arms or legs! We need a limb checker").
// Every scamp is looked at before it's kept: each person's arms, legs, hands and feet counted and traced to their body,
// joints bending only the way real joints bend, five fingers per hand. A scamp that fails is drawn again (up to twice)
// with the problems named; the result is recorded in scamps.json ("check"), so the morning run can see it.
const CHECK_MODEL = process.env.CHECK_MODEL || "claude-sonnet-5-5";   // Ben, 3 Dec: Sonnet, to keep the cost down (Opus was most of a day's spend)
// Two passes (Ben, 3 Dec: a 7-fingered hand, shoes on the wrong feet and a broken-looking arm got past a single look at
// the whole picture): 1) the whole picture: people, limbs, skin, joints, and boxes round every hand and every person's
// legs and feet; 2) each of those boxes cropped from the full-size drawing and checked up close.
async function claudeTool(content, tool, max = 2000, tries = 2) {   // one retry: a check that errors is not a pass
  try { return await claudeTool1(content, tool, max); } catch (e) { if (tries > 1) return claudeTool(content, tool, max, tries - 1); throw e; }
}
async function claudeTool1(content, tool, max) {
  const res = await fetch("https://api.anthropic.com/v1/messages", { method: "POST",
    headers: { "content-type": "application/json", "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({ model: CHECK_MODEL, max_tokens: max, tools: [tool], tool_choice: { type: "auto" },
      messages: [{ role: "user", content: [...content.slice(0, -1), { type: "text", text: `${content.at(-1).text}\n\nReply only by calling the ${tool.name} tool.` }] }] }) });
  if (!res.ok) throw new Error(`checker ${res.status}: ${(await res.text()).slice(0, 200)}`);
  const body = await res.json(), r = body.content.find((c) => c.type === "tool_use")?.input;
  if (!r) throw new Error(`checker gave no report (stop: ${body.stop_reason})`);
  return r;
}
const ZONES = { top: "the top 30% of the picture", bottom: "the bottom 30%", "top-and-bottom": "the top 22% and the bottom 22%", "column-left": "the left 45% of the picture, top to bottom", "column-right": "the right 45%, top to bottom", middle: "a band across the middle third, edge to edge", "stretch-sides": "the left 30% and right 30% strips, top to bottom" };
const imgPart = (png) => ({ type: "image", source: { type: "base64", media_type: "image/png", data: png.toString("base64") } });
const BOX = { type: "array", items: { type: "number" }, description: "[left, top, right, bottom] as fractions of the image width and height (0 to 1)" };
async function checkAnatomy(full, zone = "") {
  const meta = await sharp(full).metadata(), W0 = meta.width, H0 = meta.height;
  const small = await sharp(full).resize(1024, 1024, { fit: "inside" }).png().toBuffer();
  const tool = { name: "anatomy", description: "Report the anatomy check.", input_schema: { type: "object", required: ["people", "pass", "problems"], properties: {
    people: { type: "array", items: { type: "object", required: ["who", "arms", "legs", "hands", "feet", "handBoxes", "feetBox"], properties: {
      who: { type: "string" }, arms: { type: "integer" }, legs: { type: "integer" }, hands: { type: "integer" }, feet: { type: "integer" },
      handBoxes: { type: "array", items: BOX, description: "one box round each visible hand of this person, with a little margin" },
      feetBox: { ...BOX, description: "one box round this person's legs and feet together (both legs, hips to toes); [] if no feet show" } } } },
    pass: { type: "boolean" }, problems: { type: "array", items: { type: "string" } } } } };
  const ask = `You are checking an illustration for anatomy mistakes before it is printed. The style deliberately exaggerates scale (a giant foreground hand or foot, a small far-away head, limbs lengthened by perspective): that is fine. What is NOT fine:
- any person with more than two arms, two legs, two hands or two feet (a limb hidden behind the body or cropped by the frame edge counts as present, so do not fail for that);
- a hand, foot, arm or leg not clearly connected to a body, or that could belong to two people, or a spare limb coming from the wrong place;
- an arm or leg that bends where there is no joint, bends a joint backwards, looks broken, snapped or dislocated (an elbow or wrist at an impossible angle, a forearm that kinks), or loops, coils, zigzags or makes an S-curve with no elbow or knee;
- a person, vehicle or object floating with no reason (not standing, sitting, riding or resting on anything, when the scene isn't in the air or in space), or a stray limb or garment whose owner is unclear;
${zone ? `- a hand, limb, figure or object clearly crossing into the open plain area the picture leaves for the type (roughly ${ZONES[zone] || zone}). Judge by the plain area the drawing actually leaves, not the exact percentage: a plain panel narrower or wider than that is fine, as long as it is clean and clearly big enough for a headline (about a quarter of the picture or more);\n` : ""}- an enlarged hand that shows its elbow (a giant hand should enter from the picture's edge, the sleeve cut off by the frame);
- one person whose skin is more than one colour (face, neck, hands, arms, legs and feet must all be the same colour; a flat shadow shape is fine).
Go person by person. Trace every arm, leg, hand and foot back to the body it belongs to, and count. Also give a box round every visible hand and round each person's legs and feet, for a close-up check of fingers and shoes that follows. pass is true only if there are no problems. Describe each problem so an illustrator could fix it (which person, which limb, what is wrong).`;
  const r = await claudeTool([imgPart(small), { type: "text", text: ask }], tool);
  const problems = [...(r.problems || [])];
  for (const q of r.people || []) if (q.arms > 2 || q.legs > 2 || q.hands > 2 || q.feet > 2) problems.push(`${q.who}: ${q.arms} arms, ${q.legs} legs, ${q.hands} hands, ${q.feet} feet`);
  // cost (Ben, 3 Dec: "why have we spent so much on API today?"): when the whole-picture look already fails, the drawing
  // is redrawn anyway, so skip the close-ups
  if (!r.pass || problems.length) return { pass: false, problems: problems.length ? problems : ["the checker failed the drawing without naming a problem"], people: r.people, closeups: [] };
  const crop = async (bx, pad) => {
    if (!Array.isArray(bx) || bx.length !== 4) return null;
    let [l, t, rr, bb] = bx.map((v) => Math.max(0, Math.min(1, +v))); if (!(rr > l && bb > t)) return null;
    const pw = (rr - l) * pad, ph = (bb - t) * pad; l = Math.max(0, l - pw); t = Math.max(0, t - ph); rr = Math.min(1, rr + pw); bb = Math.min(1, bb + ph);
    const left = Math.round(l * W0), top = Math.round(t * H0), width = Math.max(16, Math.round((rr - l) * W0)), height = Math.max(16, Math.round((bb - t) * H0));
    return sharp(full).extract({ left, top, width: Math.min(width, W0 - left), height: Math.min(height, H0 - top) }).resize(900, 900, { fit: "inside" }).png().toBuffer();
  };
  const closeups = [];
  for (const q of r.people || []) {
    for (const [k, bx] of (q.handBoxes || []).entries()) {
      const c = await crop(bx, 0.2); if (!c) continue;
      // the whole picture with this hand boxed in red goes with the close-up (Ben, 3 Dec: a crop alone can't show which
      // arm and shoulder the hand belongs to, so a turkey-drop hand turned the wrong way got through)
      const [bl, bt, br, bb] = bx.map((v) => Math.max(0, Math.min(1, +v))), sm = await sharp(small).metadata();
      const boxed = await sharp(small).composite([{ input: Buffer.from(`<svg width="${sm.width}" height="${sm.height}"><rect x="${bl * sm.width}" y="${bt * sm.height}" width="${(br - bl) * sm.width}" height="${(bb - bt) * sm.height}" fill="none" stroke="red" stroke-width="5"/></svg>`), top: 0, left: 0 }]).png().toBuffer();
      const h = await claudeTool([imgPart(boxed), imgPart(c), { type: "text", text: `The first image is the whole illustration with one hand boxed in red; the second is that hand close up (${q.who}, hand ${k + 1}). First, in the whole picture, trace the boxed hand's arm back to the shoulder it comes from, and say whose arm it is and whether it is their left or right arm (from how their body faces: a person facing us has their right arm on the viewer's left). Then judge the close-up; other people's hands may be at its edges, judge only the main hand. Count its fingers ONE BY ONE, naming each (thumb, index, middle, ring, little); a finger hidden behind the palm or another object is fine, but there must never be more than five, and never two thumbs or a thumb on the wrong side for the way the hand is turned. Work the thumb out from which hand it is (left or right, from the arm it is attached to) and whether we see the palm or the back: a RIGHT hand held palm towards us, fingers up, has its thumb on the viewer's LEFT; palm towards us, the thumb points away from the person's own body, never in towards their torso (Ben, 3 Dec). State which hand it is and which side the thumb is on. Also fail fused, forked or extra fingers, or a wrist that looks broken.` }],
        { name: "hand", description: "Report the hand check.", input_schema: { type: "object", required: ["arm", "fingers", "pass", "problems"], properties: { arm: { type: "string", description: "whose arm, left or right, palm or back of the hand towards us, and which side the thumb should be on" }, fingers: { type: "array", items: { type: "string" }, description: "each finger you can see, named, in order" }, pass: { type: "boolean" }, problems: { type: "array", items: { type: "string" } } } } }, 4000);
      closeups.push({ who: q.who, part: `hand ${k + 1}`, ...h });
      if (!h.pass || (h.fingers || []).length > 5) problems.push(`${q.who}, hand ${k + 1}: ${(h.problems || []).join("; ") || `${(h.fingers || []).length} fingers`}`);
    }
    const c = await crop(q.feetBox, 0.12); if (!c) continue;
    // Ben, 3 Dec: shoes kept coming up on the wrong feet. His method: draw a line through the middle of each sole, toe
    // to heel; the side with MORE sole is the outside of the foot (little-toe side), the thinner side is the inside
    // (arch, big toe). The inside of each foot must face the other leg, and both shoes must be the same pair.
    const fb = q.feetBox.map((v) => Math.max(0, Math.min(1, +v))), sm2 = await sharp(small).metadata();
    const boxedF = await sharp(small).composite([{ input: Buffer.from(`<svg width="${sm2.width}" height="${sm2.height}"><rect x="${fb[0] * sm2.width}" y="${fb[1] * sm2.height}" width="${(fb[2] - fb[0]) * sm2.width}" height="${(fb[3] - fb[1]) * sm2.height}" fill="none" stroke="red" stroke-width="5"/></svg>`), top: 0, left: 0 }]).png().toBuffer();
    const f = await claudeTool([imgPart(boxedF), imgPart(c), { type: "text", text: `The first image is the whole illustration with one person's legs and feet boxed in red (${q.who}); the second is that box close up. Judge only this person. Check each shoe is on the correct foot, step by step:
1. Both legs: from the hips and knees, which leg is the person's LEFT and which their RIGHT, and on the picture which side of each leg faces the OTHER leg (the inner side).
2. Each shoe or foot (sole or upper, whichever shows): imagine a straight line through the middle of the sole from the toe to the heel. The side of that line with MORE sole, the fuller outward curve, is the OUTSIDE of the foot (little-toe side); the side with less, where the sole curves in at the arch and the big toe sits, is the INSIDE. On an upper, the inside is also where the arch dips and the inner ankle bone sits. Say which side of the picture each foot's inside is on.
3. A foot is on the correct leg when its INSIDE faces the other leg. If a foot's inside faces away from the other leg (the fuller outer curve towards the other foot), it is the wrong shoe for that leg: fail it and say "swap: draw the <left/right> shoe on the <left/right> leg".
4. Both shoes must be a matching pair (same shoe, mirror images). Different shoes on each foot is a fail.
Also fail a knee or ankle that bends the wrong way or looks broken. If only one foot shows, judge it against where the other leg is.` }],
      { name: "feet", description: "Report the feet check.", input_schema: { type: "object", required: ["legs", "feet", "pass", "problems"], properties: {
        legs: { type: "string", description: "which leg is left and right, and which side of each faces the other leg" },
        feet: { type: "array", items: { type: "object", properties: { leg: { type: "string" }, insideSide: { type: "string", description: "which side of the picture this foot's inside (thinner side of the sole line) is on" }, facesOtherLeg: { type: "boolean" } } } },
        pass: { type: "boolean" }, problems: { type: "array", items: { type: "string" } } } } }, 4000);
    if ((f.feet || []).some((x) => x.facesOtherLeg === false) && f.pass) { f.pass = false; f.problems = [...(f.problems || []), "a foot's inside faces away from the other leg: wrong shoe for that leg"]; }
    closeups.push({ who: q.who, part: "feet", ...f });
    if (!f.pass) problems.push(`${q.who}, feet: ${(f.problems || []).join("; ")}`);
  }
  if (!r.pass && !problems.length) problems.push("the checker failed the drawing without naming a problem");
  return { pass: !!r.pass && !problems.length, problems, people: r.people, closeups };
}
// ILLO_CHECK_ONLY=1: check the scamps already in the output folder (scamps/<date>/<folder>/), write check.json, stop
if (process.env.ILLO_CHECK_ONLY) {
  const only = (process.env.ILLO_ONLY || "").split(/[,\s]+/).filter(Boolean);   // e.g. scamp-01.png
  const files = (await readdir(out)).filter((f) => /^scamp-\d+\.png$/.test(f) && (!only.length || only.includes(f))).sort(), report = {};
  for (const f of files) { try { report[f] = await checkAnatomy(await sharp(join(out, f)).png().toBuffer()); } catch (e) { report[f] = { error: e.message }; } console.log(f, JSON.stringify(report[f]).slice(0, 300)); }
  await writeFile(join(out, process.env.ILLO_CHECK_FILE || "check.json"), JSON.stringify(report, null, 2) + "\n");
  process.exit(0);
}

const OPENAI = process.env.OPENAI_API_KEY, GEMINI = process.env.GEMINI_API_KEY;
if (!OPENAI && !GEMINI) { console.log("No OPENAI_API_KEY or GEMINI_API_KEY: nothing to generate with. Add one as a repo secret."); process.exit(0); }

// 1. the style guide: Ben's references when unlocked, else our own; a different pick each date (seeded)
const RD = STYLE === "b" ? process.env.ILLO_REFS_B_DIR : process.env.ILLO_REFS_DIR, useRefs = RD && existsSync(RD);
const OURS = join(CP, "lab", STYLE === "b" ? "illo-guide-b" : "illo-guide");   // the illustrations of ours Ben has kept, per style
const gdir = useRefs ? RD : OURS;
const all = existsSync(gdir) ? (await readdir(gdir)).filter((f) => /\.(jpe?g|png)$/i.test(f)).sort() : [];
if (!all.length) console.log(`::warning::No style ${STYLE.toUpperCase()} references unlocked and none of ours kept yet: the style text alone guides the drawing.`);
let sd = [...brief.date].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) >>> 0;
const rnd = () => ((sd = (sd * 1103515245 + 12345) >>> 0) / 4294967296);
// Ben's references (8, shuffled by date) plus the illustrations of ours he has kept (lab/illo-guide, up to 6): the
// reference images can go in 14 at a time. As more of ours are kept they take over; then the references go.
const ours = existsSync(OURS) ? (await readdir(OURS)).filter((f) => /\.(jpe?g|png)$/i.test(f)).sort() : [];
const faces = all.filter((f) => f.startsWith("face-")), rest = all.filter((f) => !f.startsWith("face-"));
const pick = useRefs ? [...rest].sort(() => rnd() - 0.5).slice(0, faces.length ? 5 : 8).concat(faces.slice(0, 3 + (sd % 3))) : all.slice(0, 4);
const oursPick = useRefs ? [...ours].sort(() => rnd() - 0.5).slice(0, 6) : [];
const files = pick.filter((f) => !f.startsWith("face-")).slice(0, 4);
console.log(`Style guide from ${useRefs ? "Ben's references" : "our own illustrations"}: ${pick.join(", ")}`);
const refImgs = await Promise.all([...pick.map((f) => join(gdir, f)), ...oursPick.map((f) => join(OURS, f))]
  .map((f) => sharp(f).resize(768, 768, { fit: "inside" }).jpeg({ quality: 85 }).toBuffer()));
if (oursPick.length) console.log(`Plus ours: ${oursPick.join(", ")}`);
const tiles = await Promise.all(files.map((f) => sharp(join(gdir, f)).resize(512, 512, { fit: "cover" }).toBuffer()));
const guide = await sharp({ create: { width: 1024, height: 1024, channels: 3, background: "#ffffff" } })
  .composite(tiles.map((input, i) => ({ input, left: (i % 2) * 512, top: Math.floor(i / 2) * 512 }))).png().toBuffer();
await mkdir(out, { recursive: true });
if (!useRefs && files.length) await writeFile(join(out, "style-guide.png"), guide);   // Ben's references are never written to the repo

// 2. the style description
const style = await readFile(join(CP, STYLE === "b" ? "illo-style-b.md" : "illo-style.md"), "utf8");
// the wardrobe (Ben, 3 Dec 2026: cooler outfits, from his menswear Pinterest board, in words): every person is dressed
// from it, both styles
const WF = join(CP, "illo-wardrobe.md"), wardrobe = existsSync(WF) ? (await readFile(WF, "utf8")).replace(/^#[^\n]*\n+Made by[^\n]*\n+/, "") : "";

// 3. the prompts, from Claude
const palette = [...brief.palette.colours, ...(brief.always || [])], hl = brief.highlight || brief.pop;
const tool = { name: "scenes", description: "Image prompts for illustrated posters.", input_schema: { type: "object", required: ["scenes"], properties: { scenes: { type: "array", minItems: COUNT, maxItems: COUNT, items: { type: "object", required: ["headline", "angle", "headlineZone", "highlightElement", "prompt"], properties: {
  headline: { type: "string", description: "which of the brief's headlines this scene is for" },
  angle: { type: "string", description: "the camera move, e.g. worm's-eye, high angle, fish-eye street, lone object in sky, interior one-point" },
  headlineZone: { type: "string", enum: ["top", "bottom", "top-and-bottom", "column-left", "column-right", "middle", "stretch-sides"], description: "the headline arrangement this scene is composed for (see LAYOUTS); its plain areas must be flat ground colour with no detail" },
  highlightElement: { type: "string", description: "the ONE small focal element painted in the highlight colour (a ball, a hat, a sign, a lamp, a door)" },
  prompt: { type: "string", description: "the full image prompt, 120-220 words" } } } } } } };
const ask = `You are art-directing illustrated posters for today's Daily Poster brief.
Story: "${brief.story.title}". ${brief.story.summary}
Headlines: ${brief.headlines.join(" | ")}
Palette (use only these, plus tints and shades of them): ${palette.join(", ")}.
Highlight colour: ${hl ? `${hl.name} ${hl.hex}` : "none"}. EVERY scene must use it, on exactly one small focal element (the thing the eye should land on), and nowhere else.
The style, which every prompt must restate in its own words:
${style}

${wardrobe ? `The wardrobe every person must be dressed from (choose a different outfit for each person: women from the womenswear outfits, men from the menswear outfits, anyone else from either; follow "The look", avoid everything under "Never"; describe the chosen outfit garment by garment in the prompt, recoloured to the palette):\n${wardrobe}\n\n` : ""}${process.env.ILLO_NOTE ? `Art director's note for this run: ${process.env.ILLO_NOTE}\n\n` : ""}GIANT HANDS (Ben, 3 Dec), whenever a scene has an enlarged hand: it enters from the edge of the picture, only the hand, wrist and a short sleeved forearm showing, the sleeve cut off by the frame, never an elbow; and it, like everything else, stays completely out of the plain areas kept for the type (it never crosses or overlaps where the headline sits).

LAYOUTS (Ben, 3 Dec: illustrations should work with all our headline arrangements; compose the drawing around the type, leaving flat plain ground exactly where it goes, and state those plain areas in the prompt in plain words and percentages):
- top: the top 30% of the picture is plain ground; the subject fills the rest and may bleed off the bottom.
- bottom: the bottom 30% is plain ground; the subject fills the top and may bleed off it.
- top-and-bottom: the top 22% and bottom 22% are plain ground; the subject owns the middle band.
- column-left: the left 45% of the picture, top to bottom, is plain ground; the subject fills the right side and may bleed off the right edge.
- column-right: the right 45% is plain ground; the subject fills the left side.
- middle: a plain band across the middle third, edge to edge; the subject sits above AND below it (for example a giant hand reaching down from the top, a foot or figure below), with nothing crossing the band.
- stretch-sides: the subject stands in a central column 40% wide, top to bottom; the left 30% and right 30% strips are plain ground the whole height (one word per line will alternate left and right down the sheet).
The scene either runs to the picture's edges where it isn't plain ground, or sits in a clean rectangular panel squared to the layout (filling the space beside or below the type, its edges straight and on the grid), which works when it is purposeful (Ben, 3 Dec); never a decorative frame, rounded border or vignette. Give the ${COUNT} scenes ${COUNT >= 3 ? "at least three different" : "different"} arrangements, and use the new ones (column, middle, stretch-sides) as often as top and bottom.

Write ${COUNT} different scenes. Each: a subject anyone connects to the story in a second (people, the key object, the place),
${STYLE === "b" ? `an EXTREME forced-perspective camera, different each time: on the ground looking up past a giant shoe sole or foot, or from high above looking down past a giant reaching hand, or a giant fist or palm thrust at the lens. The nearest hand or foot fills at least a third of the image height (cropped by the edge if need be); the person it belongs to recedes to a small head far away, the limb lengthened between them but anatomically possible: it bends only at real joints (shoulder, elbow, wrist, hip, knee, ankle) and only in the direction those joints bend, at most one gentle curve along its length, never looped, coiled, knotted or bent backwards; the story's object is held, kicked, reached for, carried or stood on by that giant hand or foot. Never eye level, never a medium shot. Each person's skin is ONE colour everywhere (the giant hand or foot exactly the same colour as their face), exactly two arms and two legs. The giant hand is at the end of one of the person's OWN two arms and ENTERS FROM THE EDGE OF THE PICTURE: only the hand, the wrist and a short length of forearm in its sleeve show, the sleeve cut off by the frame edge, so NO elbow is ever visible (Ben, 3 Dec: elbows go wrong); the person's other arm is drawn separately with its own hand; the giant foot is at the end of one of their own two legs, through a clearly visible knee. Never draw a person's two normal arms plus a third giant one, and never a long arm with no elbow. Faces as the style's Faces section describes: heavy upper eyelids and sideways or narrowed eyes, a real nose shape with a nostril, small drawn lips with a deadpan, sullen or straining expression, age lines, hair in loose blown strands; never dot eyes and a smile. Bold even black outline, flat saturated colour, speed lines and impact bursts, a white or single flat colour ground,` : `a DIFFERENT dramatic camera angle (very low looking up, very high looking down, fish-eye, a lone object in a big sky, a
one-point interior, a cutaway),`} portrait format 1:1.41, the chosen arrangement's plain areas kept as flat ground colour with no detail,
the palette by hex, black ink line, and the highlight stated plainly in the prompt as: "The <element> is solid ${hl ? hl.name.toLowerCase() : ""} (${hl ? hl.hex : ""}), the only ${hl ? hl.name.toLowerCase() : ""} thing in the whole image; it is the focal point." Skin is drawn in the palette, not in natural skin tones (Ben, 3 Dec: it makes the people feel more unique): each person gets ONE skin colour from the palette's tints and shades, a pale tint for lighter skin and mid or deeper shades for darker skin, so the cast still ranges widely; name each person's skin colour by hex in the prompt and keep it identical on their face, neck, hands, arms, legs and feet. If people appear: name a specific, diverse cast true to the story's place (skin tones, ages, builds, genders, dress and head coverings), each face individual and drawn with very few lines as the faces section of the style says (no generic pretty faces, no toothy smiles); and ask for correct
anatomy: five fingers, natural knuckles, full-length thumb. No text, letters, logos or signatures in the image. Never
name an artist. Start each prompt by saying it follows the attached style guide image (style only, not its subjects).`;
// ILLO_SCENES_FROM=<scamps.json> (Ben, 8 Dec 2026: test Nano Banana 3 side by side with 2.1): draw the scenes another
// run already wrote, word for word, so two image models get identical prompts (and, seeded by the date, the same style
// references) and only the drawing differs. No new prompts are written.
const reuse = process.env.ILLO_SCENES_FROM ? JSON.parse(await readFile(process.env.ILLO_SCENES_FROM, "utf8")).scenes.map(({ file, check, model, error, style, illoStyle, ...sc }) => sc) : null;
const res = reuse ? null : await fetch("https://api.anthropic.com/v1/messages", { method: "POST",
  headers: { "content-type": "application/json", "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
  body: JSON.stringify({ model: process.env.CLAUDE_MODEL || "claude-sonnet-5-5", max_tokens: 16000, tools: [tool], tool_choice: { type: "auto" },
    messages: [{ role: "user", content: [{ type: "image", source: { type: "base64", media_type: "image/png", data: guide.toString("base64") } }, { type: "text", text: `${ask}\n\nReply only by calling the scenes tool.` }] }] }) });
if (res && !res.ok) throw new Error(`Claude API ${res.status}: ${await res.text()}`);
const sbody = res ? await res.json() : null, scenes = reuse || sbody.content.find((c) => c.type === "tool_use")?.input?.scenes;
if (!scenes?.length) throw new Error(`No scenes came back (stop: ${sbody?.stop_reason}).`);
if (reuse) console.log(`Reusing ${scenes.length} scenes from ${process.env.ILLO_SCENES_FROM}`);

// 4. the images
async function openai(prompt) {
  const fd = new FormData();
  fd.append("model", process.env.OPENAI_IMAGE_MODEL || "gpt-image-1"); fd.append("prompt", prompt); fd.append("size", "1024x1536"); fd.append("n", "1");
  fd.append("image[]", new Blob([guide], { type: "image/png" }), "style-guide.png");
  const r = await fetch("https://api.openai.com/v1/images/edits", { method: "POST", headers: { authorization: `Bearer ${OPENAI}` }, body: fd });
  if (!r.ok) throw new Error(`OpenAI ${r.status}: ${(await r.text()).slice(0, 300)}`);
  return Buffer.from((await r.json()).data[0].b64_json, "base64");
}
// the first image found anywhere in a response (the Interactions API's shape varies by SDK version)
function findImage(o) {
  if (!o || typeof o !== "object") return null;
  const mt = o.mime_type || o.mimeType;
  if (typeof o.data === "string" && o.data.length > 1000 && (!mt || /^image\//.test(mt))) return o.data;
  for (const v of Object.values(o)) { const r = findImage(v); if (r) return r; }
  return null;
}
async function gemini(prompt) {
  const model = process.env.GEMINI_IMAGE_MODEL || "gemini-nano-banana-2.1";
  const refs = refImgs.map((b) => ({ type: "image", mime_type: "image/jpeg", data: b.toString("base64") }));
  const r = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", { method: "POST",
    headers: { "content-type": "application/json", "x-goog-api-key": GEMINI },
    body: JSON.stringify({ model, input: [...refs, { type: "text", text: `${prompt}\n\nThe attached images are style references only: match their line, colour treatment and rendering (faces drawn the way the face close-ups are: few lines, specific, characterful), never their subjects, characters or compositions.` }],
      response_format: { type: "image", aspect_ratio: "2:3", image_size: process.env.GEMINI_IMAGE_SIZE || "2K" } }) });
  const body = await r.text();
  if (!r.ok) throw new Error(`Gemini ${r.status}: ${body.slice(0, 400)}`);
  const data = findImage(JSON.parse(body));
  if (!data) throw new Error(`Gemini returned no image: ${body.slice(0, 400)}`);
  return Buffer.from(data, "base64");
}
const made = [];
for (const [i, s] of scenes.entries()) {
  const name = `scamp-${String(i + 1).padStart(2, "0")}.png`;
  try {
    let buf, check = null, tries = 0, prompt = s.prompt;
    for (; tries < 3; tries++) {
      buf = GEMINI ? await gemini(prompt) : await openai(prompt);
      try { check = await checkAnatomy(await sharp(buf).png().toBuffer(), s.headlineZone); }
      catch (e) { console.warn(`Scene ${i + 1}: the limb checker failed (${e.message}); keeping this drawing unchecked.`); check = { pass: null, error: e.message }; break; }
      if (check.pass) break;
      console.log(`Scene ${i + 1}, draw ${tries + 1}: anatomy problems: ${check.problems.join("; ")}`);
      prompt = `${s.prompt}\n\nANATOMY (a previous drawing of this scene had these mistakes; do not repeat them): ${check.problems.join("; ")}. Every person has exactly two arms and two legs, each traced clearly to their own body, bending only at real joints, and one skin tone everywhere their skin shows.`;
    }
    s.check = { ...check, draws: Math.min(tries + 1, 3) };
    await sharp(buf).png().toFile(join(out, name));
    made.push({ file: name, ...s, model: OPENAI && !GEMINI ? "openai" : process.env.GEMINI_IMAGE_MODEL || "gemini-nano-banana-2.1", style: useRefs ? "refs" : "own", illoStyle: STYLE }); console.log(`Saved ${name}: ${s.angle} · ${s.headline}`);
  } catch (e) { console.warn(`Scene ${i + 1} failed: ${e.message}`); made.push({ file: null, ...s, error: e.message }); }
}
await writeFile(join(out, "scamps.json"), JSON.stringify({ date: brief.date, style: STYLE, palette, highlight: hl || null, scenes: made }, null, 2) + "\n");
console.log(`${made.filter((m) => m.file).length} scamps for ${brief.date}`);
