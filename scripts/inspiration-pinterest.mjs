// Ben's Pinterest board, for the weekly moodboard (experiments/claude-posters/inspiration/README.md).
//
//   node scripts/inspiration-pinterest.mjs connect <code>   one-time: swap the code from Pinterest's approval page for a
//                                                           refresh token (written to $TOKEN_OUT, never printed)
//   node scripts/inspiration-pinterest.mjs                  weekly: renew the access, read the newest pins on the board,
//                                                           describe the MOVES in words with a link to each pin
//
// The app ("Daily Poster Moodboard", Trial access, boards:read + pins:read) only ever reads Ben's own board. Pinterest
// renews the refresh token on every use (continuous refresh tokens last 60 days), so each run writes the new one to
// $TOKEN_OUT and the workflow saves it back to the repo's secrets (GH_SECRETS_TOKEN). Images are looked at and
// described; they are never committed to this repo (other designers' work, public repo). Ben, 21 Dec 2026: the words
// don't do the pins justice, so when PIN_IMAGES_DIR is set (a clone of the PRIVATE repo nebzoku/daily-poster-fonts, its
// pinterest/ folder) every pin on the board not already there (the newest 100) is saved as <pin id>.<ext>, with
// index.json listing each pin's date, title, link and file. Output:
//   experiments/claude-posters/inspiration/pinterest/<YYYY>-w<NN>.md
//
// Env: PINTEREST_APP_ID, PINTEREST_APP_SECRET, PINTEREST_REFRESH_TOKEN (weekly), ANTHROPIC_API_KEY, TOKEN_OUT (file for
// the renewed refresh token), PINTEREST_BOARD (default "design"), DAYS (default 8; the first run takes the newest 30).
import { writeFile, mkdir, readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const ROOT = new URL("../", import.meta.url).pathname;
const OUT_DIR = join(ROOT, "experiments/claude-posters/inspiration/pinterest");
const API = "https://api.pinterest.com/v5";
const REDIRECT = "https://dailyposter.design/";
const { PINTEREST_APP_ID: ID, PINTEREST_APP_SECRET: SECRET, TOKEN_OUT } = process.env;
const BOARD = (process.env.PINTEREST_BOARD || "design").toLowerCase(), DAYS = +(process.env.DAYS || 8);
const MODEL = process.env.CLAUDE_MODEL || "claude-sonnet-5-5";
if (!ID || !SECRET) { console.log("::error::PINTEREST_APP_ID / PINTEREST_APP_SECRET aren't set."); process.exit(1); }

async function token(params) {
  const res = await fetch(`${API}/oauth/token`, { method: "POST",
    headers: { authorization: "Basic " + Buffer.from(`${ID}:${SECRET}`).toString("base64"), "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(params) });
  const body = await res.json().catch(() => ({}));
  if (!res.ok || !body.access_token) throw new Error(`Pinterest token: ${res.status} ${body.message || body.error || ""}`.trim());
  if (body.refresh_token && TOKEN_OUT) await writeFile(TOKEN_OUT, body.refresh_token, { mode: 0o600 });
  return body.access_token;
}

if (process.argv[2] === "connect") {
  const code = (process.argv[3] || "").trim().replace(/^.*[?&]code=([^&]+).*$/, "$1");   // a pasted address works too
  if (!code) { console.log("::error::No code given."); process.exit(1); }
  await token({ grant_type: "authorization_code", code, redirect_uri: REDIRECT });
  console.log("Connected: the refresh token is ready to save.");
  process.exit(0);
}

// ---- weekly ----
const isoWeek = (d = new Date()) => {
  const day = new Date(new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London" }).format(d) + "T12:00:00Z");
  const t = new Date(day); t.setUTCDate(t.getUTCDate() + 4 - (t.getUTCDay() || 7));
  const y = t.getUTCFullYear(); return `${y}-w${String(Math.ceil(((t - Date.UTC(y, 0, 1)) / 864e5 + 1) / 7)).padStart(2, "0")}`;
};
const week = isoWeek(), outFile = join(OUT_DIR, `${week}.md`);
const save = async (body) => { await mkdir(OUT_DIR, { recursive: true }); await writeFile(outFile, `# Pinterest notes, ${week}\n\nMade by scripts/inspiration-pinterest.mjs from Ben's board "${BOARD}". Words only: the images stay with their makers. Read by the weekly moodboard.\n\n${body.trim()}\n`); console.log("wrote", outFile); };

if (!process.env.PINTEREST_REFRESH_TOKEN) { await save("Not connected yet: run the \"Pinterest moodboard\" workflow's connect step first (see inspiration/README.md)."); process.exit(0); }
const access = await token({ grant_type: "refresh_token", refresh_token: process.env.PINTEREST_REFRESH_TOKEN });
const get = async (path) => {
  const res = await fetch(`${API}/${path}`, { headers: { authorization: `Bearer ${access}` } });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`Pinterest ${path.split("?")[0]}: ${res.status} ${body.message || ""}`.trim());
  return body;
};
const boards = (await get("boards?page_size=100")).items || [];
// wardrobe mode reads several boards (Ben, 3 Dec: menswear, and womenswear once he's made it); a missing one is skipped
const WBOARDS = process.env.WARDROBE ? (process.env.PINTEREST_BOARDS || BOARD).toLowerCase().split(/[,\s]+/).filter(Boolean) : [];
const findBoard = (n) => boards.find((b) => b.name.toLowerCase() === n) || boards.find((b) => b.name.toLowerCase().includes(n));
const wardrobeBoards = WBOARDS.map(findBoard).filter(Boolean);
if (process.env.WARDROBE) console.log(`Wardrobe boards: ${WBOARDS.map((n) => `${n}${findBoard(n) ? "" : " (not found, skipped)"}`).join(", ")}`);
const board = process.env.WARDROBE ? wardrobeBoards[0] : findBoard(BOARD);
if (process.env.WARDROBE && !board) { console.log("None of the wardrobe boards were found."); process.exit(1); }
if (!board) { await save(`Couldn't find a board called "${BOARD}" (boards seen: ${boards.map((b) => b.name).join(", ") || "none"}).`); process.exit(0); }
let pins = [];
for (const bd of process.env.WARDROBE ? wardrobeBoards : [board]) {
  let bookmark = "", got = [];
  for (let i = 0; i < 4; i++) {   // up to 100 pins a board, newest first
    const page = await get(`boards/${bd.id}/pins?page_size=25${bookmark ? "&bookmark=" + bookmark : ""}`);
    got.push(...(page.items || []).map((x) => ({ ...x, _board: bd.name }))); bookmark = page.bookmark; if (!bookmark) break;
  }
  got.sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at));
  pins.push(...(process.env.WARDROBE ? got.slice(0, 60) : got));   // each board gets its share
}
pins.sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at));

// WARDROBE=1 (Ben, 3 Dec 2026: "the outfits the people are wearing need to look cooler; map them from my menswear
// board"): read the board's pins and write the outfits up IN WORDS ONLY as experiments/claude-posters/illo-wardrobe.md,
// which the illustration machine dresses its people from. No images are kept.
if (process.env.WARDROBE) {
  const ask = async (content, max = 700) => {
    const res = await fetch("https://api.anthropic.com/v1/messages", { method: "POST",
      headers: { "content-type": "application/json", "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({ model: MODEL, max_tokens: max, messages: [{ role: "user", content }] }) });
    const body = await res.json(); if (!res.ok) throw new Error(body.error?.message || `Claude ${res.status}`);
    if (body.stop_reason === "max_tokens") throw new Error("the reply was cut off (max_tokens)");
    return body.content.filter((c) => c.type === "text").map((c) => c.text).join("\n").trim();
  };
  const imgUrl = (p) => { const im = p.media?.images || {}; return (im["600x"] || im["1200x"] || Object.values(im)[0] || {}).url; };
  const OUTFIT = `This is a pin from an illustrator's menswear reference board. Describe ONLY the outfit, so an illustrator could dress a character in it: each garment (type, cut, fit, length, fabric, how it is worn: tucked, rolled, cropped, layered), footwear, headwear, bags and accessories, and the overall silhouette in one phrase. Colours as roles (dark, light, one bright accent, tonal) rather than exact names. 3 to 6 short lines starting with "- ". Never describe the person's face, body, age, ethnicity or the brand; no hashtags. If there is no outfit in the image, reply "none".`;
  const notes = [];
  for (const p of pins.slice(0, 120)) {
    try {
      const url = imgUrl(p); if (!url) continue;
      const r = await fetch(url); if (!r.ok) continue;
      const type = (r.headers.get("content-type") || "image/jpeg").split(";")[0], data = Buffer.from(await r.arrayBuffer()).toString("base64");
      const t = await ask([{ type: "image", source: { type: "base64", media_type: /^image\/(jpeg|png|gif|webp)$/.test(type) ? type : "image/jpeg", data } }, { type: "text", text: OUTFIT }]);
      if (!/^none/i.test(t)) notes.push(`(board: ${p._board})\n${t}`);
    } catch (e) { console.warn("pin skipped:", e.message); }
  }
  if (!notes.length) { console.log("No outfits read from the board."); process.exit(1); }
  const guide = await ask([{ type: "text", text: `Here are outfit descriptions from an illustrator's own fashion reference boards (${notes.length} pins):\n\n${notes.map((n, i) => `Pin ${i + 1}:\n${n}`).join("\n\n")}\n\nWrite the wardrobe guide an illustration prompt writer will dress characters from. First "## The look" (4 to 6 lines: what makes this wardrobe feel current and cool: silhouettes, proportions, layering, fabrics, footwear, how things are worn). Then one outfits section per board, headed "## <Board name> outfits" (e.g. "## Menswear outfits", "## Womenswear outfits"): 20 numbered outfit recipes each, one line each, garment by garment, specific enough to draw (e.g. "Boxy cropped chore jacket over a long white tee, wide pleated trousers rolled once, chunky trail shoes, small crossbody bag"), drawn from that board's pins and varied. Colours as roles (dark, light, bright accent) because the illustrations recolour everything to the day's palette. Never mention body or age. Then "## Never": 4 to 6 lines of what to avoid (generic hoodies and jeans, stock-photo office wear, logos and so on). Plain words, no brands, no hashtags.` }], 20000);
  if (!/outfits[\s\S]*## Never/i.test(guide) || wardrobeBoards.some((bd) => !new RegExp(`## ${bd.name}[^\\n]*outfits`, "i").test(guide))) throw new Error("the wardrobe guide came back incomplete");
  const file = join(ROOT, "experiments/claude-posters/illo-wardrobe.md");
  await writeFile(file, `# Wardrobe for illustrated people\n\nMade by scripts/inspiration-pinterest.mjs (WARDROBE=1) from Ben's Pinterest boards "${wardrobeBoards.map((b) => b.name).join('", "')}" (${notes.length} pins, ${new Date().toISOString().slice(0, 10)}). Words only: the photos stay on Pinterest. The illustration machine (scripts/illo-gen.mjs) dresses every person in a scene from these outfits (STYLE.md Round 53).\n\n${guide}\n`);
  console.log("wrote", file); process.exit(0);
}

// The pictures, for the private repo only. A failure here never stops the notes. The log is public: counts only.
if (process.env.PIN_IMAGES_DIR) {
  try {
    const dir = process.env.PIN_IMAGES_DIR, indexFile = join(dir, "index.json");
    await mkdir(dir, { recursive: true });
    const raw = await readFile(indexFile, "utf8").catch((e) => { if (e.code === "ENOENT") return "[]"; throw e; });
    const index = JSON.parse(raw), have = new Set(index.map((x) => x.id));
    const EXT = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/gif": "gif" };
    let saved = 0, missed = 0;
    for (const p of pins) {
      if (have.has(p.id) || !/^\d+$/.test(p.id)) continue;
      try {
        const im = p.media?.images || {}, url = (im["1200x"] || im["600x"] || im["400x300"] || Object.values(im)[0] || {}).url;
        const r = url && await fetch(url), ext = r?.ok && EXT[(r.headers.get("content-type") || "").split(";")[0]];
        if (!ext) { missed++; continue; }
        await writeFile(join(dir, `${p.id}.${ext}`), Buffer.from(await r.arrayBuffer()));
        index.push({ id: p.id, saved: p.created_at.slice(0, 10), title: (p.title || p.description || "").split("\n")[0].slice(0, 100), link: `https://www.pinterest.com/pin/${p.id}/`, file: `${p.id}.${ext}` });
        saved++;
      } catch { missed++; }
    }
    index.sort((a, b) => b.saved.localeCompare(a.saved) || b.id.localeCompare(a.id));
    await writeFile(indexFile, JSON.stringify(index, null, 1) + "\n");
    console.log(`Pictures for the private repo: ${saved} new, ${index.length} in all, ${missed} couldn't be fetched.`);
  } catch (e) { console.log(`::warning::The pin pictures weren't saved: ${e.message}`); }
}

const firstRun = !(await readdir(OUT_DIR).catch(() => [])).some((f) => /^\d{4}-w\d\d\.md$/.test(f));
const since = Date.now() - DAYS * 864e5;
const picked = (firstRun ? pins.slice(0, 30) : pins.filter((p) => Date.parse(p.created_at) >= since)).slice(0, 30);
if (!picked.length) { await save(`No new pins on "${board.name}" in the last ${DAYS} days.`); process.exit(0); }

const imgOf = (p) => { const im = p.media?.images || {}; return (im["600x"] || im["1200x"] || im["400x300"] || Object.values(im)[0] || {}).url; };
const PROMPT = `You are helping a poster designer collect ideas from their own Pinterest board of design references. For this image, describe only the MOVES worth borrowing, in plain words, as 2 to 4 short lines starting with "- ", each tagged with one category in brackets: [Typography] [Layout] [Imagery] [Collage] [Colour and print] [Motion] (Motion only if it is clearly a still from motion). Be concrete (what the type does, how the grid is used, how the image is treated). Never describe the brand or praise it; no hashtags.`;
let out = `Board: ${board.name}. ${picked.length} pins${firstRun ? " (first run: the newest 30)" : ` from the last ${DAYS} days`}.\n\n`;
for (const p of picked) {
  const link = `https://www.pinterest.com/pin/${p.id}/`, title = (p.title || p.description || "").split("\n")[0].slice(0, 100);
  out += `### ${p.created_at.slice(0, 10)} · [${title || "pin"}](${link})\n\n`;
  try {
    const url = imgOf(p); if (!url) throw new Error("no image");
    const r = await fetch(url); if (!r.ok) throw new Error(`image ${r.status}`);
    const type = (r.headers.get("content-type") || "image/jpeg").split(";")[0], data = Buffer.from(await r.arrayBuffer()).toString("base64");
    const res = await fetch("https://api.anthropic.com/v1/messages", { method: "POST",
      headers: { "content-type": "application/json", "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({ model: MODEL, max_tokens: 700, messages: [{ role: "user", content: [
        { type: "image", source: { type: "base64", media_type: /^image\/(jpeg|png|gif|webp)$/.test(type) ? type : "image/jpeg", data } },
        { type: "text", text: `${PROMPT}\n\nPin text: ${(p.description || p.title || "").slice(0, 400)}` }] }] }) });
    const body = await res.json(); if (!res.ok) throw new Error(body.error?.message || `Claude ${res.status}`);
    out += body.content.filter((c) => c.type === "text").map((c) => c.text).join("\n").trim() + "\n\n";
  } catch (e) { out += `(couldn't look at this one: ${e.message})\n\n`; }
}
await save(out);
