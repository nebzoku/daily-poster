// Shared bits for the Instagram account: what's due, when, and what's been posted.
//
// The rhythm (UK time):
//   08:00         today's brief, as stories (three from 2 Jan 2027, nine before; no grid post)
//   13:00, 19:00  posters made from earlier briefs, oldest first
//   10:30         a third poster, only when three or more are waiting
//   17:00         a making-of reel (only with AUTO_MAKING_OF=1; normally Ben posts them by hand, with music)
// Every poster goes out from the day after its brief, so the feed runs one day behind the site.
import { readFile, writeFile } from "node:fs/promises";
import { existsSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

export const ROOT = new URL("../../", import.meta.url).pathname;
export const SITE = join(ROOT, "site");
export const DATA = join(SITE, "data");
export const IG_DIR = join(SITE, "media", "ig");
export const STATE = join(ROOT, "instagram", "state.json");
export const BACKFILL = join(ROOT, "instagram", "backfill.json");   // one-off catch-up queue
export const SITE_URL = (process.env.SITE_URL || "https://dailyposter.design").replace(/\/$/, "");

// [time, posters needed waiting]. 13:00 and 19:00 post whenever anything is waiting; the extra slots only fire while
// there's a backlog, so the feed catches up at up to five a day and drops back to two once it's level.
export const SLOTS = { brief: "08:00", makingOf: "17:00", posters: [["13:00", 1], ["19:00", 1], ["10:30", 3], ["16:00", 2], ["21:30", 3]] };
export const WINDOW_MS = 3 * 3600e3;   // a slot can still be filled up to three hours late

export const readJSON = async (p, fallback) => (existsSync(p) ? JSON.parse(await readFile(p, "utf8")) : fallback);
export const writeJSON = (p, v) => writeFile(p, JSON.stringify(v, null, 2) + "\n");

// Dates in London.
export const londonDate = (d = new Date()) => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London" }).format(d);
export function addDays(date, n) { const d = new Date(date + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
// The UTC instant of a London wall-clock time on a given day (handles summer time).
export function londonToUtc(date, time) {
  const [y, m, d] = date.split("-").map(Number), [h, mi] = time.split(":").map(Number);
  const guess = Date.UTC(y, m - 1, d, h, mi);
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", hourCycle: "h23",
    year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).formatToParts(new Date(guess)).map((x) => [x.type, x.value]));
  const shown = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute);
  return new Date(guess - (shown - guess));
}

export const stem = (path) => path.split("/").pop().replace(/\.[a-z]+$/i, "");
export const posterImage = (x) => join(IG_DIR, `${stem(x.image)}.jpg`);
// A moving poster goes out as a Reel: the poster on black at 9:16, with its sound (made by hand,
// site/media/ig/<name>.mp4). Without that file it waits.
export const posterReel = (x) => (x.video ? join(IG_DIR, `${stem(x.image)}.mp4`) : null);
export const posterMedia = (x) => posterReel(x) || posterImage(x);
// Extras made with Claude's posters (experiments/claude-posters/lab/extras.py), when they exist:
//   <name>-zoom-2..5.jpg  the poster in quarters (top left, top right, bottom left, bottom right), so the poster goes
//                         out as a five-frame carousel
//   <name>-making-of.mp4  a making-of reel; Ben posts it by hand from the app so he can add music
export const posterZooms = (x) => [2, 3, 4, 5].map((n) => join(IG_DIR, `${stem(x.image)}-zoom-${n}.jpg`));
export const posterMakingOf = (x) => join(IG_DIR, `${stem(x.image)}-making-of.mp4`);
// Each poster's Instagram picture remembers which version of the poster it was made from
// (<name>.src next to it), so a poster replaced in the archive gets a fresh picture rather
// than going out as the old one.
export const posterHash = (x) => createHash("sha1").update(readFileSync(join(SITE, x.image))).digest("hex").slice(0, 16);
export const posterSrcFile = (x) => posterImage(x).replace(/\.jpg$/, ".src");
export function posterPictureStatus(x) {
  if (!existsSync(posterImage(x))) return "missing";
  if (!existsSync(posterSrcFile(x))) return "unknown";
  try { return readFileSync(posterSrcFile(x), "utf8").trim() === posterHash(x) ? "fresh" : "stale"; } catch { return "unknown"; }
}
// Today's brief is a three-picture carousel, one headline each.
export const briefImages = (date) => [1, 2, 3].map((n) => join(IG_DIR, `brief-${date}-${n}.jpg`));
// The morning brief also goes out as nine stories (9:16): each headline then its subline, then the palette, the typefaces and how to take part.
// From 2 January 2027, on trial, as three instead (Ben, 1 Jan: nine a day might be fatiguing followers): the headline, what you get, make yours
// (short-stories.mjs). To go back to nine, set SHORT_STORIES_FROM to null, or to a later date.
const SHORT_STORIES_FROM = "2027-01-02";
export const shortStories = (date) => !!SHORT_STORIES_FROM && date >= SHORT_STORIES_FROM;
export const briefStories = (date) => (shortStories(date) ? [1, 2, 3] : [1, 2, 3, 4, 5, 6, 7, 8, 9]).map((n) => join(IG_DIR, `brief-${date}-story-${n}.jpg`));
export const url = (abs) => `${SITE_URL}/${abs.slice(SITE.length + 1)}`;

export async function loadState() {
  const s = await readJSON(STATE, {});
  s.posted ??= {}; s.slots ??= {};
  return s;
}

// Posters from the archive that are due to go out: made from a brief on or after the day
// before posting began, not yet posted, oldest brief first (archive order within a day).
export async function pendingPosters(state, today = londonDate()) {
  const showcase = await readJSON(join(DATA, "showcase.json"), []);
  const first = state.start ? addDays(state.start, -1) : today;
  return showcase
    .map((x, i) => ({ ...x, order: i }))
    // postManually: posted by hand from the app (e.g. to pick a song from Instagram's music library,
    // which the publishing API can't do), so the auto-poster skips it.
    // archiveOnly (Ben, 1 Dec 2026): in the archive but never posted to Instagram (e.g. 060 2B, kept beside the one grid post).
    .filter((x) => x.date >= first && x.date < today && !x.postManually && !x.archiveOnly && !state.posted[`poster:${x.image}`])
    .sort((a, b) => a.date.localeCompare(b.date) || a.order - b.order);
}

