// Every poster in the archive on Pinterest (Ben, 8 Dec 2026): the back catalogue first, a few a day, oldest first (so
// the newest ends up on top of the board), then each new archive entry as it arrives.
//
// Uses the same Pinterest app and refresh token as the weekly moodboard (scripts/inspiration-pinterest.mjs), so the
// token must have been connected with the write scopes too (boards:read, pins:read, boards:write, pins:write). The two
// workflows share one concurrency group: Pinterest renews the refresh token on every use, so they must never run at once.
//
// Reads site/data/showcase.json (and each day's brief in site/data/<date>.json for the story and the typefaces), pins
// the archive image (https://dailyposter.design/<image>) to the board PINTEREST_POST_BOARD (made if it doesn't exist),
// linking back to the site, and records what it pinned in pinterest/state.json so nothing is pinned twice.
// Moving posters go up as their still (video pins need Pinterest's separate media upload).
//
// Env: PINTEREST_APP_ID, PINTEREST_APP_SECRET, PINTEREST_REFRESH_TOKEN, TOKEN_OUT (file for the renewed token),
// PINTEREST_POST_BOARD (default "Daily Poster"), MAX (pins per run, default 10), DRY=1 (list what it would pin).
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { join } from "node:path";

const ROOT = new URL("../", import.meta.url).pathname;
// SANDBOX=1 (with PINTEREST_SANDBOX_TOKEN, made in the developer portal) pins into Pinterest's API sandbox instead: for
// the demo Pinterest asks for when an app applies for Standard access. Nothing is recorded as pinned.
const SANDBOX = !!process.env.SANDBOX;
const API = SANDBOX ? "https://api-sandbox.pinterest.com/v5" : "https://api.pinterest.com/v5", SITE = "https://dailyposter.design";
const STATE = join(ROOT, "pinterest/state.json");
const { PINTEREST_APP_ID: ID, PINTEREST_APP_SECRET: SECRET, TOKEN_OUT } = process.env;
const BOARD = process.env.PINTEREST_POST_BOARD || "Daily Poster", MAX = +(process.env.MAX || 10), DRY = !!process.env.DRY;

const showcase = JSON.parse(await readFile(join(ROOT, "site/data/showcase.json"), "utf8"));
const state = JSON.parse(await readFile(STATE, "utf8").catch(() => '{"pinned":{}}'));
// oldest first: by date, then issue, then the order Ben picked them in (the archive lists his favourite first)
const todo = showcase.map((p, i) => ({ ...p, i })).filter((p) => p.image && !state.pinned[p.image])
  .sort((a, b) => (a.date || "").localeCompare(b.date || "") || (a.issue || 0) - (b.issue || 0) || b.i - a.i)
  .slice(0, MAX);
if (!todo.length) { console.log("Pinterest: nothing new to pin."); process.exit(0); }

const pad = (n) => String(n).padStart(3, "0");
const longDate = (d) => new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).replace(",", "");
async function brief(date) { return JSON.parse(await readFile(join(ROOT, `site/data/${date}.json`), "utf8").catch(() => "null")); }
async function pinFor(p) {
  const b = await brief(p.date), type = p.typeUsed || (b?.type ? `${b.type.display} and ${b.type.text}` : "");
  const by = p.designer === "Daily Poster" ? "Made by Daily Poster, curated by Ben Harwood." : `Designed by ${p.designer}.`;
  const description = [`Daily Poster No. ${pad(p.issue)}, ${longDate(p.date)}.`, b?.story?.summary || "", type ? `Type: ${type}.` : "", by, "A new brief every day at dailyposter.design"].filter(Boolean).join(" ");
  return { title: p.title.slice(0, 100), description: description.slice(0, 800), link: `${SITE}/#archive`,
    alt_text: `${p.title}: a typographic poster, Daily Poster No. ${pad(p.issue)}`.slice(0, 500),
    media_source: { source_type: "image_url", url: `${SITE}/${p.image}` } };
}

if (DRY) { for (const p of todo) console.log(JSON.stringify(await pinFor(p))); process.exit(0); }
if (!ID || !SECRET || !process.env.PINTEREST_REFRESH_TOKEN) { console.log("::error::Pinterest isn't connected (app id, secret or refresh token missing)."); process.exit(1); }

let tok;
if (SANDBOX) {
  if (!process.env.PINTEREST_SANDBOX_TOKEN) { console.log("::error::SANDBOX=1 needs the PINTEREST_SANDBOX_TOKEN secret (developer portal > your app > sandbox token)."); process.exit(1); }
  tok = { access_token: process.env.PINTEREST_SANDBOX_TOKEN };
} else {
const tokRes = await fetch(`${API}/oauth/token`, { method: "POST",
    headers: { authorization: "Basic " + Buffer.from(`${ID}:${SECRET}`).toString("base64"), "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: process.env.PINTEREST_REFRESH_TOKEN }) });
  const tok0 = await tokRes.json().catch(() => ({}));
  if (!tokRes.ok || !tok0.access_token) { console.log(`::error::Pinterest token: ${tokRes.status} ${tok0.message || ""}`); process.exit(1); }
  if (tok0.refresh_token && TOKEN_OUT) await writeFile(TOKEN_OUT, tok0.refresh_token, { mode: 0o600 });
  if (tok0.scope && !/pins:write/.test(tok0.scope)) { console.log(`::error::The Pinterest connection can only read (scopes: ${tok0.scope}). Reconnect it with boards:write and pins:write.`.replace('::error::', '::warning::')); process.exit(0); }   // not a failure: it waits until Ben reconnects
  tok = tok0;
}
const call = async (method, path, body) => {
  const res = await fetch(`${API}/${path}`, { method, headers: { authorization: `Bearer ${tok.access_token}`, "content-type": "application/json" }, body: body ? JSON.stringify(body) : undefined });
  const out = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`${path.split("?")[0]}: ${res.status} ${out.message || ""}`.trim());
  return out;
};

const boards = (await call("GET", "boards?page_size=100")).items || [];
let board = boards.find((b) => b.name.toLowerCase() === BOARD.toLowerCase());
if (!board) board = await call("POST", "boards", { name: BOARD, description: "Every poster from Daily Poster: a new brief every day at dailyposter.design. Made by Daily Poster, curated by Ben Harwood.", privacy: "PUBLIC" });

let n = 0, trial = false;
for (const p of todo) {
  try {
    const pin = await call("POST", "pins", { board_id: board.id, ...(await pinFor(p)) });
    if (SANDBOX) { console.log(`sandbox pin ${pin.id} for ${p.image}`); n++; continue; }
    state.pinned[p.image] = { id: pin.id, at: new Date().toISOString().slice(0, 16) + "Z" }; n++;
    console.log(`pinned ${p.image}`);
    await new Promise((r) => setTimeout(r, 4000));   // gently: a few seconds between pins
  } catch (e) {
    console.log(`::warning::${p.image}: ${e.message}`);
    if (/Trial access/i.test(e.message)) { trial = true; break; }
    if (/429/.test(e.message)) break;
  }
}
if (trial) {
  const msg = "Pinterest refused: the app is on Trial access, which can't create Pins in production. Apply for Standard access in the developer portal (the sandbox run, SANDBOX=1, makes the demo it asks for).";
  console.log(`::error::${msg}`);
  if (process.env.GITHUB_STEP_SUMMARY) await writeFile(process.env.GITHUB_STEP_SUMMARY, `### Nothing pinned\n\n${msg}\n`, { flag: "a" });
}
if (SANDBOX) { console.log(`Sandbox: ${n} test pins made.`); process.exit(0); }
await mkdir(join(ROOT, "pinterest"), { recursive: true });
await writeFile(STATE, JSON.stringify(state, null, 1) + "\n");
console.log(`Pinterest: ${n} pinned, ${showcase.filter((p) => p.image && !state.pinned[p.image]).length} still to go.`);
