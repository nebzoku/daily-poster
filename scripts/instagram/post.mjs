// Posts to Instagram, at most once a run (the workflow runs it hourly). See common.mjs for the
// rhythm. Uses Instagram's official API (Instagram Login or Meta's Unified login); needs INSTAGRAM_TOKEN and
// INSTAGRAM_USER_ID. DRY_RUN=1 says what it would post without posting.
//
// Unified login (system-user) tokens never expire. Instagram Login tokens are renewed once a week;
// if GH_SECRETS_TOKEN is set the workflow saves the renewed token back to the repo's secrets,
// otherwise it warns when the token is close to expiring.
import { writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { tagHandles } from "../lib/type-handles.mjs";
import { designerOf } from "../lib/type-designers.mjs";
import { tagSource } from "../lib/source-handles.mjs";   // Ben, 8 Dec 2026: @ the news source too
import { withLine } from "../lib/mention-handles.mjs";   // Ben, 11 Dec 2026: and the people and places the story names
import { join } from "node:path";
import { SITE, DATA, STATE, BACKFILL, SLOTS, WINDOW_MS, readJSON, writeJSON, loadState, londonDate, londonToUtc, addDays,
  pendingPosters, posterImage, posterReel, posterMedia, posterZooms, posterMakingOf, briefImages, briefStories, url, posterPictureStatus } from "./common.mjs";

const TOKEN = process.env.INSTAGRAM_TOKEN, USER = process.env.INSTAGRAM_USER_ID;
// Instagram Login tokens (IGAA…) go to graph.instagram.com and last 60 days, renewed weekly.
// Meta's newer "Unified login" gives a system-user token (EAA…) that goes to graph.facebook.com
// and never expires, so there's nothing to renew.
const FB_TOKEN = /^EAA/.test(TOKEN || "");
const API = FB_TOKEN ? "https://graph.facebook.com/v26.0" : "https://graph.instagram.com/v26.0";
const DRY = !!process.env.DRY_RUN;
const pad = (n) => String(n).padStart(3, "0");
const longDate = (d) => new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(d + "T12:00:00Z"));

// Captions, in plain words, no emoji.
// Instagram allows at most five hashtags a post. extra replaces the last one (e.g. #makingof on a reel caption).
const TAGS = (issue, type, extra) => `#dailyposter #dailyposter${pad(issue)} #posterdesign #typography ${extra || (type?.libre?.foundry === "Velvetyne" ? "#velvetyne_type_foundry" : "#graphicdesign")}`;
// Libre faces are credited to their designer and foundry, as their licences ask.
// Posters the machine makes are credited to Daily Poster, curated by Ben (Ben, 26 Nov 2026: so it's clear the machine
// writes the brief and makes the posters, with a human in the loop setting the direction).
const creditLine = (p) => (p.designer === "Daily Poster" ? "Made by Daily Poster, curated by @benjamin_harwood" : `Poster by ${p.instagram ? "@" + p.instagram.replace(/^@/, "") : p.designer}`);
// Ben, 7 Dec 2026: designers and foundries are @-tagged where their handle is known (scripts/lib/type-handles.mjs).
// Ben, 10 Dec 2026: Google faces credited to their designers too (and Google Fonts), so they can be tagged
const gface = (f, via = "") => { const d = designerOf(f); return d ? `${f} (${d}${via})` : `${f}${via ? ` (${via.slice(2)})` : ""}`; };
const typeLine = (t) => tagHandles(t.libre
  ? `${t.display} (${t.libre.designer}, ${t.libre.foundry}) and ${gface(t.text, ", Google Fonts")}`
  : `${gface(t.display)} and ${gface(t.text)}, from Google Fonts`);
export function posterCaption(p, brief, others = []) {
  return [
    p.title,
    "",
    // one post a day (Ben, 27 Nov): his other picks from the same brief ride along as the next slides
    ...(others.length ? [`Swipe for ${others.length === 1 ? "another poster" : `${others.length} more posters`} from the same brief: ${others.map((o) => o.title).join(", ")}.`, ""] : []),
    `Daily Poster No. ${pad(brief.issue)}, made from the brief for ${longDate(brief.date)}.`,
    "",
    brief.story.summary,
    "",
    `Source: ${tagSource(brief.story.source)}`,
    ...(withLine(brief.story.mentions) ? [withLine(brief.story.mentions)] : []),
    `Type: ${p.typeUsed ? tagHandles(p.typeUsed) : typeLine(brief.type)}`,   // typeUsed: when a poster sets its own
    creditLine(p),
    "",
    // A line on how it was made, when the archive entry has one (handy for moving posters).
    ...(p.made ? [`How it was made: ${p.made}`, ""] : []),
    "Today's brief is live at dailyposter.design",
    "",
    TAGS(brief.issue, brief.type),
  ].join("\n");
}
// past: for briefs posted after their day (catching the feed up).
export function makingOfCaption(p, brief) {
  return [
    `The making of ${p.title}`,
    "",
    `How Daily Poster No. ${pad(brief.issue)} came together, from an empty artboard to the print.`,
    "",
    // Ben, 4 Dec 2026: people ask which typeface it is, so the reel names it like the poster captions do
    `Source: ${tagSource(brief.story.source)}`,
    ...(withLine(brief.story.mentions) ? [withLine(brief.story.mentions)] : []),
    `Type: ${p.typeUsed ? tagHandles(p.typeUsed) : typeLine(brief.type)}`,
    creditLine(p),
    "",
    "Today's brief is live at dailyposter.design",
    "",
    TAGS(brief.issue, brief.type, "#makingof"),
  ].join("\n");
}
export function briefCaption(brief, past = false) {
  return [
    past ? `The brief for ${longDate(brief.date)}, No. ${pad(brief.issue)}. Swipe for all three headlines.`
      : `Today's brief, No. ${pad(brief.issue)}. Swipe for all three headlines.`,
    "",
    brief.story.summary,
    `Source: ${tagSource(brief.story.source)}`,
    ...(withLine(brief.story.mentions) ? [withLine(brief.story.mentions)] : []),
    "",
    past ? `A new brief goes up every morning at dailyposter.design: three headlines to choose from, the day's palette, a typeface pairing, images and 3D renders. Make a poster, tag @dailyposter.design and add the day's number, like #dailyposter${pad(brief.issue)}.`
      : `Three headlines to choose from, today's palette, a typeface pairing, images and 3D renders, all at dailyposter.design. Make a poster, tag @dailyposter.design and add #dailyposter${pad(brief.issue)}.`,
    "",
    // A libre face gets its own line: who made it, and that it's free to download from the brief.
    ...(brief.type?.libre ? [tagHandles(`Today's headline face is ${brief.type.display} by ${brief.type.libre.designer}, from ${brief.type.libre.foundry}: free and open source, and you can download it from the brief.`), ""] : []),
    TAGS(brief.issue, brief.type),
  ].join("\n");
}

async function api(path, params, method = "POST") {
  const q = new URLSearchParams({ ...params, access_token: TOKEN });
  const res = await fetch(`${API}/${path}${method === "GET" ? "?" + q : ""}`, method === "GET" ? {} : { method, body: q });
  const body = await res.json().catch(() => ({}));
  if (!res.ok || body.error) throw new Error(`Instagram ${res.status}: ${body.error?.message || JSON.stringify(body)}`);
  return body;
}

// Wait for Instagram to fetch and process a container.
async function ready(id) {
  for (let i = 0; i < 40; i++) {
    const { status_code } = await api(id, { fields: "status_code" }, "GET");
    if (status_code === "FINISHED") return;
    if (status_code === "ERROR" || status_code === "EXPIRED") throw new Error(`container ${status_code}`);
    await new Promise((r) => setTimeout(r, 3000));
  }
  throw new Error("Instagram was still processing a picture after two minutes");
}
// Publishing straight after FINISHED sometimes fails with "Media ID is not available"; try again shortly.
async function publishContainer(id) {
  for (let i = 0; ; i++) {
    try { return (await api(`${USER}/media_publish`, { creation_id: id })).id; }
    catch (e) { if (i >= 3 || !/not available|not ready/i.test(e.message)) throw e; await new Promise((r) => setTimeout(r, 10e3)); }
  }
}

// One picture, or several as a carousel.
async function publish(images, caption, alt) {
  for (const u of images) {
    const head = await fetch(u, { method: "HEAD" });
    if (!head.ok) throw new Error(`picture isn't online yet (${head.status}): ${u}`);
  }
  let id;
  if (images.length === 1) {
    ({ id } = await api(`${USER}/media`, { image_url: images[0], caption, alt_text: alt }));
  } else {
    const children = [];
    for (const u of images) { const c = await api(`${USER}/media`, { image_url: u, is_carousel_item: "true" }); await ready(c.id); children.push(c.id); }
    ({ id } = await api(`${USER}/media`, { media_type: "CAROUSEL", children: children.join(","), caption }));
  }
  await ready(id);
  return publishContainer(id);
}

// A Reel: Instagram fetches the video and takes a while to process it.
async function publishReel(video, caption) {
  const head = await fetch(video, { method: "HEAD" });
  if (!head.ok) throw new Error(`video isn't online yet (${head.status}): ${video}`);
  const { id } = await api(`${USER}/media`, { media_type: "REELS", video_url: video, caption, share_to_feed: "true", thumb_offset: "9000" });
  for (let i = 0; i < 60; i++) {
    const { status_code, status } = await api(id, { fields: "status_code,status" }, "GET");
    if (status_code === "FINISHED") return (await api(`${USER}/media_publish`, { creation_id: id })).id;
    if (status_code === "ERROR" || status_code === "EXPIRED") throw new Error(`video ${status_code}: ${status || ""}`);
    await new Promise((r) => setTimeout(r, 10e3));
  }
  throw new Error("Instagram was still processing the video after ten minutes");
}
// A poster with close-ups goes out as a carousel: the poster, then its four quarters. Ben, 27 Nov: one grid post a
// day, so the other picks from the same brief (others) go in the same carousel, and every poster in it gets its
// close-ups, each set straight after its own poster. Instagram's limit is ten slides, so when four quarters each
// won't fit, each poster gets its top pair (which joins up across the full width), and a poster that still doesn't
// fit goes in on its own.
const carouselSlides = (posters, max = 10) => {
  const zooms = posters.map((q) => (posterZooms(q).every((f) => existsSync(f)) ? posterZooms(q) : []));
  for (const take of [4, 2]) {
    if (posters.reduce((n, _, i) => n + 1 + Math.min(take, zooms[i].length), 0) <= max) return posters.flatMap((q, i) => [posterImage(q), ...zooms[i].slice(0, take)]);
  }
  const out = []; let left = max;
  posters.forEach((q, i) => {
    const after = posters.length - i - 1;                       // keep room for every later poster's own picture
    const z = Math.min(2, zooms[i].length, Math.max(0, left - 1 - after)) >= 2 ? 2 : 0;
    out.push(posterImage(q), ...zooms[i].slice(0, z)); left -= 1 + z;
  });
  return out.slice(0, max);
};
const posterJob = (p, brief, others = []) => {
  // A pick with a moving version in the archive still goes into the carousel as its still (Ben, 12 Dec 2026: 071 1B's
  // moving version in the archive, the still in the carousel led by 4A); only the cover goes out as a Reel.
  const more = others.filter((o) => existsSync(posterImage(o)));
  const asReel = p.video && existsSync(posterReel(p));   // no Instagram video made for it: it goes out as its still
  return {
    ...(asReel ? { reel: url(posterReel(p)) } : { images: carouselSlides([p, ...more]).map(url) }),
    caption: posterCaption(p, brief, asReel ? [] : more), alt: `Poster: ${p.title}, by ${p.designer}, for Daily Poster No. ${pad(brief.issue)}.`,
    also: asReel ? [] : more.map((o) => `poster:${o.image}`),
  };
};
const send = (job) => (job.reel ? publishReel(job.reel, job.caption) : job.story ? publishStories(job.images) : publish(job.images, job.caption, job.alt));

// Stories, one after another (each is its own post; stories take no caption). Each one is noted as
// it goes out (in done), so if a run fails part-way the next run carries on from there.
async function publishStories(images, done = [], save = async () => {}) {
  for (const [i, u] of images.entries()) {
    if (done[i]) continue;
    const head = await fetch(u, { method: "HEAD" });
    if (!head.ok) throw new Error(`picture isn't online yet (${head.status}): ${u}`);
    const { id } = await api(`${USER}/media`, { image_url: u, media_type: "STORIES" });
    await ready(id);
    done[i] = await publishContainer(id);
    await save();
  }
  return done.join(",");
}

async function renewToken(state) {
  if (FB_TOKEN) return;
  const week = 7 * 864e5;
  if (state.renewedAt && Date.now() - Date.parse(state.renewedAt) < week) return;
  try {
    const r = await (await fetch(`https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=${TOKEN}`)).json();
    if (!r.access_token) throw new Error(r.error?.message || "no token returned");
    state.renewedAt = new Date().toISOString();
    state.tokenExpires = new Date(Date.now() + r.expires_in * 1000).toISOString().slice(0, 10);
    if (r.access_token !== TOKEN) {
      await mkdir("/tmp/ig", { recursive: true });
      await writeFile("/tmp/ig/new-token", r.access_token, { mode: 0o600 });   // the workflow saves it, if it can
    }
    console.log(`Token renewed; it now lasts until ${state.tokenExpires}.`);
  } catch (e) { console.warn(`Couldn't renew the Instagram token: ${e.message}`); }
}

// Follower count, kept per day (the last reading of each day stands) in instagram/followers.json,
// so growth can be charted and forecast.
async function logFollowers(today) {
  try {
    const { followers_count } = await api(USER, { fields: "followers_count" }, "GET");
    if (typeof followers_count !== "number") return;
    const file = join(STATE, "..", "followers.json"), log = await readJSON(file, {});
    log[today] = followers_count;
    await writeJSON(file, Object.fromEntries(Object.entries(log).sort()));
    console.log(`Followers: ${followers_count}`);
  } catch (e) { console.warn(`Couldn't read the follower count: ${e.message}`); }
}

async function main() {
  if (!TOKEN || !USER) { console.log("Instagram isn't set up (INSTAGRAM_TOKEN, INSTAGRAM_USER_ID); nothing to post."); return; }
  const state = await loadState();
  state.start ??= londonDate();
  const now = process.env.NOW ? Date.parse(process.env.NOW) : Date.now();   // NOW is for testing
  const today = londonDate(new Date(now));
  const due = (time) => { const t = londonToUtc(today, time).getTime(); return now >= t && now < t + WINDOW_MS; };

  // Catching up first: anything left in the one-off queue goes out now, oldest first, a couple of
  // minutes apart. Stops at the first thing whose pictures aren't ready, to keep the order.
  const { queue = [] } = await readJSON(BACKFILL, {});
  // Items are keys ("brief:<date>", "poster:<image>") or one-off posts: { key, images, caption }
  // with images as paths under site/ (e.g. the pinned explainer).
  const left = queue.filter((k) => !state.posted[k.key || k]);
  if (left.length) {
    const showcase = await readJSON(join(DATA, "showcase.json"), []);
    for (const [n, item] of left.entries()) {
      const key = item.key || item;
      let job;
      if (item.key) {
        const files = item.images.map((f) => join(SITE, f));
        if (!files.every((f) => existsSync(f))) { console.log(`${key} isn't ready; trying again next hour.`); break; }
        job = { images: files.map(url), caption: item.caption, alt: item.alt, story: !!item.story };
      } else if (key.startsWith("brief:")) {
        const date = key.slice(6), brief = await readJSON(join(DATA, `${date}.json`), null);
        if (!brief || !briefImages(date).every((f) => existsSync(f))) { console.log(`${key} isn't ready; trying again next hour.`); break; }
        job = { images: briefImages(date).map(url), caption: briefCaption(brief, date !== today) };
      } else {
        const p = showcase.find((x) => `poster:${x.image}` === key), brief = p && await readJSON(join(DATA, `${p.date}.json`), null);
        if (!brief || !existsSync(posterMedia(p))) { console.log(`${key} isn't ready; trying again next hour.`); break; }
        job = posterJob(p, brief);
      }
      console.log(`${DRY ? "Would post" : "Posting"} ${key} (catching up):\n${job.reel || job.images.join("\n")}\n---\n${job.caption}\n---`);
      if (DRY) continue;
      try {
        const id = await send(job);
        state.posted[key] = { slot: "catch-up", at: new Date().toISOString(), id };
        await mkdir(join(STATE, ".."), { recursive: true }); await writeJSON(STATE, state);
        console.log(`Posted: ${id}`);
      } catch (e) { console.error(`Couldn't post ${key}: ${e.message}`); process.exitCode = 1; break; }
      if (n < left.length - 1) await new Promise((r) => setTimeout(r, 120e3));
    }
    if (!DRY) { await writeJSON(STATE, state); return; }
  }

  // What's due: the brief as stories in the morning (no grid post); posters at their times.
  let job = null;
  const storiesKey = `stories:${today}`, briefSlot = `${today} ${SLOTS.brief}`;
  if (due(SLOTS.brief) && !state.posted[storiesKey]) {
    const brief = await readJSON(join(DATA, "latest.json"), null);
    if (brief?.date === today && briefStories(today).every((f) => existsSync(f)))
      job = { key: storiesKey, slot: briefSlot, stories: briefStories(today).map(url) };
  }
  if (!job) {
    // A poster replaced since its picture was made waits for a fresh picture rather than going out as the old one.
    const waiting = (await pendingPosters(state, today)).filter((p) => (existsSync(posterMedia(p)) || existsSync(posterImage(p))) && (p.video || posterPictureStatus(p) !== "stale"));
    for (const p of await pendingPosters(state, today)) if (!p.video && posterPictureStatus(p) === "stale") console.log(`::warning::${p.image} was replaced; waiting for its Instagram picture to be remade.`);
    // one grid post a day (Ben, 27 Nov): the oldest brief's picks together, his favourite (first in the archive) as
    // the cover; the later slots are only back-ups if the first is missed
    const postedToday = SLOTS.posters.some(([time]) => state.slots[`${today} ${time}`]);
    for (const [time] of SLOTS.posters) {
      const slot = `${today} ${time}`;
      if (postedToday || !due(time) || state.slots[slot] || !waiting.length) continue;
      const p = waiting[0], brief = await readJSON(join(DATA, `${p.date}.json`), null);
      if (!brief) continue;
      job = { key: `poster:${p.image}`, slot, ...posterJob(p, brief, waiting.filter((o) => o !== p && o.date === p.date)) };
      break;
    }
  }

  // A making-of reel, once a day, for a poster that has already gone out. Off by default: Ben posts them by hand from
  // the app so he can add music from Instagram's library, which the API can't do. AUTO_MAKING_OF=1 turns it back on.
  if (!job && process.env.AUTO_MAKING_OF && due(SLOTS.makingOf) && !state.slots[`${today} ${SLOTS.makingOf}`]) {
    const showcase = await readJSON(join(DATA, "showcase.json"), []);
    const p = showcase.filter((x) => state.posted[`poster:${x.image}`] && !state.posted[`makingof:${x.image}`] && existsSync(posterMakingOf(x)))
      .sort((a, b) => a.date.localeCompare(b.date))[0];
    const brief = p && await readJSON(join(DATA, `${p.date}.json`), null);
    if (brief) job = { key: `makingof:${p.image}`, slot: `${today} ${SLOTS.makingOf}`, reel: url(posterMakingOf(p)), caption: makingOfCaption(p, brief) };
  }

  if (job) {
    console.log(`${DRY ? "Would post" : "Posting"} ${job.key} for the ${job.slot} slot:\n${job.reel || (job.images || job.stories).join("\n")}${job.caption ? `\n---\n${job.caption}\n---` : ""}`);
    if (!DRY) {
      try {
        let id;
        if (job.stories) {
          state.partial ??= {}; const done = (state.partial[job.key] ??= []);
          id = await publishStories(job.stories, done, () => writeJSON(STATE, state));
          delete state.partial[job.key];
        } else id = await send(job);
        state.posted[job.key] = { slot: job.slot, at: new Date().toISOString(), id };
        for (const k of job.also || []) state.posted[k] = { slot: job.slot, at: state.posted[job.key].at, id, in: job.key };   // went out as slides
        state.slots[job.slot] = job.key;
        console.log(`Posted: ${id}`);
      } catch (e) {
        console.error(`Couldn't post ${job.key}: ${e.message}`);
        process.exitCode = 1;
      }
    }
  } else console.log("Nothing due this hour.");

  if (!DRY) await renewToken(state);
  if (!DRY) await logFollowers(today);
  if (state.tokenExpires && !process.env.GH_SECRETS_TOKEN && state.tokenExpires < addDays(today, 10))
    console.log(`::warning::The Instagram token runs out on ${state.tokenExpires}. Make a new one and update INSTAGRAM_TOKEN.`);
  // Keep the slot log short.
  for (const k of Object.keys(state.slots)) if (k.slice(0, 10) < addDays(today, -14)) delete state.slots[k];
  if (!DRY) { await mkdir(join(STATE, ".."), { recursive: true }); await writeJSON(STATE, state); }
}

if (import.meta.url === `file://${process.argv[1]}`) main().catch((e) => { console.error(e); process.exit(1); });
