// Renders the pictures the Instagram account posts, as 1080 × 1350 JPEGs in site/media/ig:
//   brief-<date>-1..3.jpg   today's brief as a carousel, one headline per card
//   <poster>.jpg       each waiting poster, centred on black
// Instagram's API only takes JPEGs between 4:5 and 1.91:1, so these are 4:5 rather than 3:4.
//
//   node scripts/instagram/images.mjs --list   prints how many pictures are missing
//   node scripts/instagram/images.mjs          renders them (needs Playwright's Chromium)
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { DATA, IG_DIR, BACKFILL, readJSON, loadState, writeJSON, STATE, londonDate, pendingPosters, posterImage, briefImages, briefStories, shortStories, SITE, posterHash, posterSrcFile, posterPictureStatus } from "./common.mjs";

import { three } from "./short-stories.mjs";

const W = 1080, H = 1350;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const pad = (n) => String(n).padStart(3, "0");
const lum = (hex) => { const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };

// Fonts: Google's by default; IG_FONTS_CSS can point at local copies (for previews offline).
// A libre pairing's stylesheet lives on the site ("/fonts/libre/…"); these pages render from a
// local file, so point it at the live site.
const cssUrl = (css) => (css.startsWith("/") ? "https://dailyposter.design" + css : css).replace("display=swap", "display=block");
const FONTS = process.env.IG_FONTS_CSS || "https://fonts.googleapis.com/css2?family=EB+Garamond:wght@400&family=Geist:wght@400&family=Geist+Mono:wght@400;500&display=block";

// Today's brief as a carousel: three cards, one headline each, laid out like the homepage on a
// phone. The pictures are placed across one long strip (three cards wide) and some cross the
// joins, so they carry on from one card to the next as you swipe.
// Fixed frames (pictures are cropped to fill them), along the top and bottom of the strip.
// Two cross the first join and one the second, so the strip reads as one piece when swiped.
const STRIP = [
  { x: 70, w: 220, h: 290, top: 1 }, { x: 880, w: 330, h: 330, top: 1, obj: 1 }, { x: 1520, w: 260, h: 200, top: 1 },
  { x: 2040, w: 240, h: 310, top: 1 }, { x: 2860, w: 300, h: 230, top: 1 },
  { x: 120, w: 260, h: 330, top: 0 }, { x: 980, w: 240, h: 200, top: 0 }, { x: 1600, w: 300, h: 300, top: 0 },
  { x: 2560, w: 230, h: 300, top: 0 },
];
// Today's brief as stories (9:16): three frames, one headline each. Stories are tapped through
// rather than swiped, so pictures stay inside their own frame. Instagram covers the top ~250 px
// (profile bar) and bottom ~300 px (reply bar), so pictures sit just inside those and the text
// in the middle.
// Six frames: each headline, then its subline on a plain frame (the story's byline, in effect).
const F = 1080;   // one story frame
// Picture frames per story frame, as [x, w, h, top?, object number], x within the frame.
const HEAD = [[70, 300, 380, 1], [680, 330, 330, 1, 1], [160, 280, 300, 0], [640, 300, 380, 0]];
const SUBL = [[600, 380, 300, 1], [90, 280, 340, 1], [110, 300, 360, 0], [700, 290, 300, 0]];
const PLAIN = [[90, 300, 360, 1], [660, 320, 280, 1], [120, 340, 300, 0], [700, 300, 360, 0]];
const STORY = { H: 1920, top: 230, bottom: 260, secTop: 640, secBottom: 640, url: true, pairs: true,
  strip: [HEAD, SUBL, HEAD, SUBL, HEAD, SUBL, PLAIN, PLAIN, []].flatMap(   // four on every frame; none on the closing one
    (slots, f) => slots.map(([x, w, h, top, obj], k) => ({
    x: f * F + (f === 7 ? 1080 - x - w : x), w, h, top, obj: obj ? Math.floor(f / 2) + 1 : 0 }))) };
const CAROUSEL = { H, top: 40, bottom: 40, secTop: 370, secBottom: 370, url: false, strip: STRIP };

export function briefStrip(brief, pictures, L = CAROUSEL) {
  const d = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(brief.date + "T12:00:00Z"));
  // A picture is never used twice. Stories have more picture slots than a brief has pictures, so the
  // pictures are spread evenly across the slots and the rest are left empty.
  const free = L.strip.map((sl, i) => (sl.obj ? -1 : i)).filter((i) => i >= 0), n = Math.min(pictures.images.length, free.length);
  const use = new Map(L.pairs ? [...Array(n)].map((_, k) => [free[Math.floor((k * free.length) / n)], pictures.images[k]]) : []);
  const imgs = L.strip.map((s, i) => {
    const src = s.obj ? (pictures.objects?.[s.obj - 1] || (s.obj === 1 && pictures.object))
      : L.pairs ? use.get(i) : pictures.images.shift();
    if (!src) return "";
    const x = s.x;
    return `<img class="${s.obj ? "obj" : ""}" src="${esc(src)}" style="left:${x}px;${s.top ? `top:${L.top}` : `bottom:${L.bottom}`}px;width:${s.w}px;height:${s.h}px">`;
  }).join("\n");
  const count = (i) => `<div class="m count">${[1, 2, 3].map((n) => `<span${n === i + 1 ? ' class="on"' : ""}>0${n}</span>`).join("")}</div>`;
  const subFrame = (i) => !L.pairs ? "" : `
<section class="subf" style="left:${(2 * i + 1) * W}px">
  <div class="m k"><i class="dot"></i>Today's headlines</div>
  <div class="m meta">No. ${pad(brief.issue)} · ${esc(d)} · ${esc(brief.story.source)}</div>
  <p class="subline">${esc((brief.sublines || [])[i] || brief.story.summary)}</p>
  ${count(i)}
  <div class="m url">dailyposter.design</div>
</section>`;
  // Stories end with the rest of the brief: the palette, then the typefaces.
  // During the Twelve Posters of Christmas the palette frame names the festive palette (Holly…), as the site does, not the wheel colour.
  const pal = brief.palette.colours, ty = brief.type || {};
  const extra = !L.pairs ? "" : `
<section class="subf" style="left:${6 * W}px">
  <div class="m k"><i class="dot"></i>Today's palette</div>
  <div class="m meta">No. ${pad(brief.issue)} · ${esc(d)}</div>
  <p class="big">${esc(brief.festive?.name || brief.colour.name)}</p>
  <div class="sw">${pal.map((c) => `<figure><i style="background:${esc(c)}"></i><figcaption class="m">${esc(c)}</figcaption></figure>`).join("")}</div>
  <div class="m url">dailyposter.design</div>
</section>
<section class="subf" style="left:${7 * W}px">
  <div class="m k"><i class="dot"></i>Today's typefaces</div>
  <div class="m meta">No. ${pad(brief.issue)} · ${esc(d)}</div>
  <div class="m tl">Typeface 01</div><p class="t1" style="font-family:'${esc(ty.display)}'">${esc(ty.display)}</p>
  <div class="m tl">Typeface 02</div><p class="t2" style="font-family:'${esc(ty.text)}'">${esc(ty.text)}</p>
  <div class="m url">dailyposter.design</div>
</section>
<div class="ctabg" style="left:${8 * W}px;background:${esc(pal[3])}"></div>
<section class="subf cta" style="left:${8 * W}px;color:${esc(pal[1])}">
  <div class="m k"><i class="dot"></i>Make yours</div>
  <div class="m meta" style="color:${esc(pal[1])}">No. ${pad(brief.issue)} · ${esc(d)}</div>
  <p class="ctah" style="color:${esc(pal[0])}">Make a poster, then tag @dailyposter.design</p>
  <p class="subline">Use today's brief, tag us on the photo and add #dailyposter${pad(brief.issue)}. We share our favourites.</p>
  <div class="m url" style="color:${esc(pal[1])}">dailyposter.design</div>
</section>`;
  const frames = L.pairs ? 9 : 3;
  // During the Twelve Posters of Christmas the first story frame says which day it is (Ben, 24 Dec 2026).
  const first = L.pairs && brief.festive ? `Day ${brief.festive.day} of 12 · The Twelve Posters of Christmas` : "Today's headlines";
  const cards = brief.headlines.slice(0, 3).map((h, i) => `
<section style="left:${(L.pairs ? 2 * i : i) * W}px">
  <div class="m k"><i class="dot"></i>${esc(i === 0 ? first : "Today's headlines")}</div>
  <div class="m meta">No. ${pad(brief.issue)} · ${esc(d)} · ${esc(brief.story.source)}</div>
  <h1 class="fit">${esc(h)}</h1>
  <div class="m count">${[1, 2, 3].map((n) => `<span${n === i + 1 ? ' class="on"' : ""}>0${n}</span>`).join("")}</div>
  ${L.url ? '<div class="m url">dailyposter.design</div>' : ""}
</section>${subFrame(i)}`).join("") + extra;
  return `<!doctype html><html><head><link rel="stylesheet" href="${esc(FONTS)}">${L.pairs && ty.css ? `<link rel="stylesheet" href="${esc(cssUrl(ty.css))}">` : ""}
<style>
html,body{margin:0;width:${W * frames}px;height:${L.H}px;background:#fff;color:#111;overflow:hidden}
img{position:absolute;display:block;object-fit:cover}
img.obj{background:#f2f2f0;object-fit:contain}
section{position:absolute;top:${L.secTop}px;bottom:${L.secBottom}px;width:${W}px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.m{font-family:'Geist Mono',monospace;font-size:22px;font-weight:500;letter-spacing:.02em;text-transform:uppercase}
.k{display:inline-flex;align-items:center;gap:12px}
.dot{width:13px;height:13px;border-radius:50%;background:${brief.palette.colours[0]}}
.meta{color:#8a8a86;margin-top:12px;line-height:1.2}
h1{font-family:'EB Garamond',serif;font-weight:400;font-size:132px;line-height:1.02;letter-spacing:-.015em;margin:34px 0 0;max-width:900px;text-wrap:balance}
.count{line-height:1.2;display:flex;gap:18px;color:#c9c9c5}
.count .on{color:#111}
.url{margin-top:22px;color:#8a8a86;text-transform:none}
.subline{font-family:'Geist',sans-serif;font-size:50px;line-height:1.25;letter-spacing:-.015em;margin:40px 0 0;max-width:840px;text-wrap:balance}
.subf .count{margin-top:48px}
.big{font-family:'EB Garamond',serif;font-size:132px;line-height:1;margin:34px 0 0}
.sw{display:flex;gap:0;margin-top:40px}.sw figure{margin:0;text-align:left}.sw i{display:block;width:225px;height:200px}
.sw figcaption{margin-top:14px;padding-left:2px;color:#8a8a86;text-transform:uppercase;font-size:20px}
.tl{margin-top:56px;color:#8a8a86}.t1{font-size:120px;line-height:1.05;margin:14px 0 0}.t2{font-size:64px;line-height:1.1;margin:14px 0 0}
.subf .url{margin-top:56px}
.ctabg{position:absolute;top:0;width:${W}px;height:100%}
.ctah{font-family:'EB Garamond',serif;font-size:118px;line-height:1.02;letter-spacing:-.015em;margin:34px 0 0;max-width:900px;text-wrap:balance}
.cta .subline{opacity:.9}
</style></head><body>
${cards}
${imgs}
<script>
// One size for all three headlines, set by the longest. Two lines where possible; if any
// needs three, all go to three. Then the counter sits as far below the headline as the
// labels sit above it (measured on the letters, not the boxes).
Promise.all([document.fonts.ready, ...[...document.images].map(i => i.complete ? 1 : new Promise(r => i.onload = i.onerror = r))]).then(() => {
  [...document.images].forEach(i => { if (!i.naturalWidth) i.remove(); });
  const hs = [...document.querySelectorAll('h1.fit')], LH = 1.02, MAXW = 900, OPTICAL = 18; // extra space below, so the gaps look equal
  const lines = (h) => Math.round(h.getBoundingClientRect().height / (parseFloat(h.style.fontSize) * LH));
  const fits = (h) => h.parentElement.scrollHeight <= h.parentElement.clientHeight && h.scrollWidth <= h.clientWidth;
  const setAll = (px) => hs.forEach(h => { h.style.fontSize = px + 'px'; h.style.maxWidth = MAXW + 'px'; });
  let size = 0, n = 2;
  for (n of [2, 3]) {
    for (let px = 132; px >= (n === 2 ? 84 : 56); px -= 2) { setAll(px); if (hs.every(h => lines(h) <= n && fits(h))) { size = px; break; } }
    if (size) break;
  }
  if (!size) { size = 56; setAll(size); }
  const most = Math.max(...hs.map(lines));
  hs.forEach(h => { let w = MAXW; while (lines(h) < most && w > 360) { w -= 10; h.style.maxWidth = w + 'px'; } });
  const m = document.createElement('canvas').getContext('2d');
  const metric = (font) => { m.font = font; const t = m.measureText('H'); return { a: t.fontBoundingBoxAscent, d: t.fontBoundingBoxDescent, cap: t.actualBoundingBoxAscent }; };
  const g = metric("400 " + size + "px 'EB Garamond'"), mono = metric("500 22px 'Geist Mono'");
  const lead = (lh, f) => (lh - (f.a + f.d)) / 2;
  const glh = size * LH, mlh = parseFloat(getComputedStyle(document.querySelector('.meta')).lineHeight) || 22 * 1.2;
  document.querySelectorAll('section:not(.subf)').forEach(sec => {
    const meta = sec.querySelector('.meta').getBoundingClientRect(), h = sec.querySelector('h1').getBoundingClientRect(), c = sec.querySelector('.count');
    const metaBase = meta.bottom - lead(mlh, mono) - mono.d;
    const capTop = h.top + lead(glh, g) + g.a - g.cap;
    const base = h.bottom - lead(glh, g) - g.d;
    const gap = capTop - metaBase;
    const countInk = lead(mlh, mono) + mono.a - mono.cap;
    c.style.marginTop = Math.round(gap - (h.bottom - base) - countInk + OPTICAL) + 'px';
  });
  // Typeface names: as big as fits the frame.
  document.querySelectorAll('.t1, .t2').forEach(t => { t.style.whiteSpace = 'nowrap'; let px = parseFloat(getComputedStyle(t).fontSize); while (t.scrollWidth > 940 && px > 30) { px -= 2; t.style.fontSize = px + 'px'; } });
  document.body.dataset.ready = 1; });
</script></body></html>`;
}

// Posters on plain black, nothing else: the poster may carry its own date and number.
export function mockup(posterUrl, bg = "#000") {
  const ph = H - 88, pw = Math.round(ph / 1.41481), px = Math.round((W - pw) / 2);   // 44 px above and below
  return `<!doctype html><html><head><style>
html,body{margin:0;width:${W}px;height:${H}px;background:${bg};overflow:hidden}
img{position:absolute;left:${px}px;top:44px;width:${pw}px;height:${ph}px;object-fit:cover;object-position:50% 0}
</style></head><body><img src="${esc(posterUrl)}">
<script>const i = document.images[0]; (i.complete ? Promise.resolve() : new Promise(r => i.onload = i.onerror = r)).then(() => document.body.dataset.ready = 1);</script>
</body></html>`;
}

// The day's pictures for the brief card: local copies where we have them, else the thumbnails.
export function picturesFor(brief) {
  const images = [...new Set([...(brief.images || []), ...(brief.textures || [])].map((im) => (im.local ? "file://" + join(SITE, im.local)
    : im.design && existsSync(join(SITE, im.design)) ? "file://" + join(SITE, im.design) : im.thumb)   // our own copy first, so a slow Unsplash can't leave a gap
  ).filter(Boolean))];
  const objs = brief.objects || [];
  const o = objs.length ? objs[(brief.issue || 0) % objs.length] : null;
  return { images, object: o ? "file://" + join(SITE, o.thumb) : null, objects: objs.map((x) => "file://" + join(SITE, x.thumb)) };
}

async function todo(state) {
  const latest = await readJSON(join(DATA, "latest.json"), null);
  const jobs = [];
  if (latest && latest.date === londonDate()) {
    if (!briefStories(latest.date).every((f) => existsSync(f))) jobs.push({ kind: "story", brief: latest, out: briefStories(latest.date) });
  }
  // Earlier briefs in the catch-up queue that haven't gone out yet.
  const { queue = [] } = await readJSON(BACKFILL, {});
  for (const k of queue.filter((q) => typeof q === "string")) {   // one-off posts bring their own pictures
    const date = k.startsWith("brief:") && k.slice(6);
    if (!date || state.posted[k] || date === latest?.date || briefImages(date).every((f) => existsSync(f))) continue;
    const b = await readJSON(join(DATA, `${date}.json`), null);
    if (b) jobs.push({ kind: "brief", brief: b, out: briefImages(date) });
  }
  const showcase = await readJSON(join(DATA, "showcase.json"), []);
  for (const k of queue.filter((q) => typeof q === "string")) {
    const p = k.startsWith("poster:") && !state.posted[k] && showcase.find((x) => `poster:${x.image}` === k);
    if (p && posterPictureStatus(p) !== "fresh") jobs.push({ kind: "poster", poster: p, out: posterImage(p) });
  }
  // Posters waiting now, plus today's (they go out tomorrow).
  const waiting = [...await pendingPosters(state, "9999-12-31")];
  for (const p of waiting) {
    if (posterPictureStatus(p) === "fresh" || jobs.some((j) => j.out === posterImage(p))) continue;
    jobs.push({ kind: "poster", poster: p, out: posterImage(p) });
  }
  return jobs;
}

async function main() {
  if (!process.env.INSTAGRAM_TOKEN && !process.env.FORCE_IG) { console.log(process.argv.includes("--list") ? 0 : "Instagram isn't set up; nothing to render."); return; }
  const state = await loadState();
  // The first time it runs, posting begins today: yesterday's posters onwards.
  const fresh = !state.start;
  state.start ??= londonDate();
  const jobs = await todo(state);
  if (process.argv.includes("--list")) { console.log(jobs.length); return; }
  if (fresh) { await mkdir(join(STATE, ".."), { recursive: true }); await writeJSON(STATE, state); }
  await mkdir(IG_DIR, { recursive: true });
  if (jobs.length) {
    const { chromium } = await import("playwright");
    const browser = await chromium.launch();
    const page = await browser.newPage({ viewport: { width: W, height: H } });
    for (const j of jobs) {
      // Three stories rather than nine: each is a page of its own.
      if (j.kind === "story" && shortStories(j.brief.date)) {
        await page.setViewportSize({ width: W, height: STORY.H });
        for (const [n, html] of three(j.brief, picturesFor(j.brief)).entries()) {
          const file = join("/tmp", `ig-${Date.now()}-${n}.html`);
          await writeFile(file, html);
          await page.goto("file://" + file);
          await page.waitForFunction(() => document.body.dataset.ready, null, { timeout: 30000 });
          const tight = await page.evaluate(() => document.body.dataset.tight);
          if (tight) console.log(`::warning::Story ${n + 1}: type spacing: ${tight}`);
          await page.screenshot({ path: j.out[n], type: "jpeg", quality: 92 });
          console.log(`Rendered ${j.out[n].slice(SITE.length + 1)}`);
        }
        continue;
      }
      const html = j.kind === "story" ? briefStrip(j.brief, picturesFor(j.brief), STORY)
        : j.kind === "brief" ? briefStrip(j.brief, picturesFor(j.brief)) : mockup("file://" + join(SITE, j.poster.image));
      const h = j.kind === "story" ? STORY.H : H;
      const file = join("/tmp", `ig-${Date.now()}.html`);
      await writeFile(file, html);
      await page.setViewportSize({ width: W * [].concat(j.out).length, height: h });
      await page.goto("file://" + file);
      await page.waitForFunction(() => document.body.dataset.ready, null, { timeout: 30000 });
      // The brief strip is cut into its three cards.
      const outs = [].concat(j.out);
      for (const [n, out] of outs.entries()) {
        await page.screenshot({ path: out, type: "jpeg", quality: 92, clip: { x: n * W, y: 0, width: W, height: h } });
        console.log(`Rendered ${out.slice(SITE.length + 1)}`);
      }
      if (j.kind === "poster") await writeFile(posterSrcFile(j.poster), posterHash(j.poster) + "\n");
    }
    await browser.close();
  }
  // Clear out pictures a week after they've gone out: briefs by date, posters once posted.
  const weekAgo = new Date(Date.now() - 7 * 864e5).toISOString();
  const done = new Set(Object.entries(state.posted).filter(([, v]) => v.at < weekAgo).map(([k]) => k));
  for (const f of await readdir(IG_DIR)) {
    const m = f.match(/^brief-(\d{4}-\d{2}-\d{2})-(story-)?\d\.jpg$/);
    const old = m ? m[1] < weekAgo.slice(0, 10) : [...done].some((k) => k.startsWith("poster:") && [".jpg", ".mp4", ".src"].some((e) => f === k.split("/").pop().replace(/\.[a-z]+$/i, "") + e));
    if (old) await rm(join(IG_DIR, f));
  }
}

if (import.meta.url === `file://${process.argv[1]}`) main().catch((e) => { console.error(e); process.exit(1); });
