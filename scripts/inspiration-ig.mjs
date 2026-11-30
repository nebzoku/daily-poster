// Motion inspiration from Instagram, for the weekly moodboard (experiments/claude-posters/inspiration/README.md).
//
// Reads the recent public posts of a few Instagram accounts (default: @brands.in.motion) through the Instagram API's
// business discovery, from Daily Poster's own account. For each new post it pulls a strip of frames (ffmpeg) and asks
// Claude to describe the MOVES in it: what moves, timing and easing, transitions, what holds still, type behaviour.
// Only those words are saved, with a link back to each post:
//   experiments/claude-posters/inspiration/instagram/<YYYY>-w<NN>.md
// The films and frames are other people's work and the repo is public, so they stay in the runner's temp folder and
// are never committed.
//
// Env: INSTAGRAM_TOKEN, INSTAGRAM_USER_ID (the auto-poster's), ANTHROPIC_API_KEY, optional IG_ACCOUNTS (comma
// separated usernames), DAYS (how far back, default 8), CLAUDE_MODEL.
// Business discovery only works with a Facebook-login token (EAA…, graph.facebook.com) and on accounts that are
// business or creator accounts. With an Instagram-login token (IGAA…) it can't run: the script says so in the notes
// file and exits cleanly, so the weekly moodboard falls back to the website.
import { mkdtemp, readFile, writeFile, mkdir } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";

const ROOT = new URL("../", import.meta.url).pathname;
const OUT_DIR = join(ROOT, "experiments/claude-posters/inspiration/instagram");
const TOKEN = process.env.INSTAGRAM_TOKEN || "", USER = process.env.INSTAGRAM_USER_ID || "";
const ACCOUNTS = (process.env.IG_ACCOUNTS || "brands.in.motion").split(",").map((s) => s.trim().replace(/^@/, "")).filter(Boolean);
const DAYS = +(process.env.DAYS || 8);
const MODEL = process.env.CLAUDE_MODEL || "claude-sonnet-5-5";

// ISO week in London, e.g. 2026-w49
function isoWeek(d = new Date()) {
  const day = new Date(new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London" }).format(d) + "T12:00:00Z");
  const t = new Date(day); t.setUTCDate(t.getUTCDate() + 4 - (t.getUTCDay() || 7));
  const y = t.getUTCFullYear(), w = Math.ceil(((t - Date.UTC(y, 0, 1)) / 864e5 + 1) / 7);
  return `${y}-w${String(w).padStart(2, "0")}`;
}
const week = isoWeek(), outFile = join(OUT_DIR, `${week}.md`);
const head = `# Instagram motion notes, ${week}\n\nMade by scripts/inspiration-ig.mjs from ${ACCOUNTS.map((a) => "@" + a).join(", ")}. Words only: the films stay with their makers. Read by the weekly moodboard.\n\n`;

async function save(body) { await mkdir(OUT_DIR, { recursive: true }); await writeFile(outFile, head + body.trim() + "\n"); console.log("wrote", outFile); }

if (!/^EAA/.test(TOKEN) || !USER) {
  await save(`Not available this week: business discovery needs the auto-poster's Facebook-login token (EAA…) and its user id; the account is on ${TOKEN ? "an Instagram-login token" : "no token"} here. The moodboard uses https://www.brandsinmotion.xyz instead.`);
  process.exit(0);
}

const API = "https://graph.facebook.com/v26.0";
async function discover(username) {
  const fields = `business_discovery.username(${username}){username,media.limit(25){id,caption,media_type,media_url,thumbnail_url,permalink,timestamp,children{media_type,media_url,thumbnail_url}}}`;
  const res = await fetch(`${API}/${USER}?${new URLSearchParams({ fields, access_token: TOKEN })}`);
  const body = await res.json().catch(() => ({}));
  if (!res.ok || body.error) throw new Error(body.error?.message || `HTTP ${res.status}`);
  return body.business_discovery?.media?.data || [];
}

const tmp = await mkdtemp(join(tmpdir(), "ig-"));
async function download(url, name) { const r = await fetch(url); if (!r.ok) throw new Error(`download ${r.status}`); const p = join(tmp, name); await writeFile(p, Buffer.from(await r.arrayBuffer())); return p; }
// eight frames spread over the film, tiled 4 × 2 into one strip
function strip(video, name) {
  const dur = parseFloat(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", video]).toString()) || 8;
  const out = join(tmp, name);
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", video, "-vf", `fps=${(8 / dur).toFixed(4)},scale=360:-2,tile=4x2`, "-frames:v", "1", "-q:v", "4", out]);
  return out;
}

const PROMPT = `You are helping a poster designer collect motion ideas. These are frames from one brand film or animated post (in order, left to right, top row then bottom row), with its caption. Describe only the MOVES worth borrowing, in plain words, as 3 to 6 short lines starting with "- ": what moves (type, image, mask, camera, shape, texture), how it is timed and eased, how scenes change, what holds still, how type behaves, how the background stays alive. Never describe the brand or praise it; no hashtags.`;
async function moves(img, caption) {
  const data = (await readFile(img)).toString("base64");
  const res = await fetch("https://api.anthropic.com/v1/messages", { method: "POST",
    headers: { "content-type": "application/json", "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({ model: MODEL, max_tokens: 500, messages: [{ role: "user", content: [
      { type: "image", source: { type: "base64", media_type: "image/jpeg", data } },
      { type: "text", text: `${PROMPT}\n\nCaption: ${(caption || "").slice(0, 600)}` }] }] }) });
  const body = await res.json();
  if (!res.ok) throw new Error(body.error?.message || `Claude ${res.status}`);
  return body.content.filter((c) => c.type === "text").map((c) => c.text).join("\n").trim();
}

const since = Date.now() - DAYS * 864e5;
let out = "";
for (const account of ACCOUNTS) {
  out += `## @${account}\n\n`;
  let posts;
  try { posts = await discover(account); } catch (e) { out += `Couldn't read this account: ${e.message} (it may not be a business or creator account).\n\n`; continue; }
  const recent = posts.filter((p) => Date.parse(p.timestamp) >= since);
  if (!recent.length) { out += `No new posts in the last ${DAYS} days.\n\n`; continue; }
  for (const [i, p] of recent.entries()) {
    const first = (p.caption || "").split("\n")[0].slice(0, 120);
    out += `### ${p.timestamp.slice(0, 10)} · [${first || p.media_type.toLowerCase()}](${p.permalink})\n\n`;
    try {
      const m = p.media_type === "CAROUSEL_ALBUM" ? (p.children?.data || []).find((c) => c.media_type === "VIDEO") || p.children?.data?.[0] || p : p;
      let img;
      if (m.media_type === "VIDEO" && m.media_url) img = strip(await download(m.media_url, `${i}.mp4`), `${i}.jpg`);
      else img = await download(m.media_url || m.thumbnail_url, `${i}.jpg`);
      out += (await moves(img, p.caption)) + "\n\n";
    } catch (e) { out += `(couldn't look at this one: ${e.message})\n\n`; }
  }
}
await save(out);
