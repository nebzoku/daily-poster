// Shorter versions of the morning brief's stories, on trial in place of the nine from 2 January 2027 as three() (Ben, 1 Jan: "being so many slides long might be
// fatiguing followers"). Same look as the nine in images.mjs. Each function returns one page of HTML per story, 1080 x 1920.
//   one(brief, pictures, "hook")    the lead headline, its subline and four pictures
//   one(brief, pictures, "brief")   the whole brief on one page: headline, subline, palette, typefaces
//   three(brief, pictures)          the headline; what you get to work with; make yours
// Preview: node scripts/instagram/short-stories.mjs <date> <outdir>
import { join } from "node:path";
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const pad = (n) => String(n).padStart(3, "0");
const cssUrl = (css) => (css.startsWith("/") ? "https://dailyposter.design" + css : css).replace("display=swap", "display=block");
const FONTS = process.env.IG_FONTS_CSS || "https://fonts.googleapis.com/css2?family=EB+Garamond:wght@400&family=Geist:wght@400&family=Geist+Mono:wght@400;500&display=block";

function page(brief, { body, pics = [], bg = "#fff", css = "", top = 640, bottom = 640 }) {
  const ty = brief.type || {};
  return `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="${esc(FONTS)}">${ty.css ? `<link rel="stylesheet" href="${esc(cssUrl(ty.css))}">` : ""}<style>
html,body{margin:0;width:1080px;height:1920px;background:${bg};color:#111;overflow:hidden}
img{position:absolute;display:block;object-fit:cover}img.obj{background:#f2f2f0;object-fit:contain}
section{position:absolute;left:0;top:${top}px;bottom:${bottom}px;width:1080px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.m{font-family:'Geist Mono',monospace;font-size:24px;font-weight:500;letter-spacing:.02em;text-transform:uppercase;line-height:1.2}
.k{display:inline-flex;align-items:center;gap:12px}.dot{width:13px;height:13px;border-radius:50%;background:${brief.palette.colours[0]}}
.meta{color:#8a8a86;margin-top:12px}.url{text-transform:none}
h1{font-family:'EB Garamond',serif;font-weight:400;font-size:140px;line-height:.94;letter-spacing:-.015em;margin:38px 0 0;max-width:940px;text-wrap:balance}
.sub{font-family:'Geist',sans-serif;font-size:46px;line-height:1.25;letter-spacing:-.015em;margin:44px 0 0;max-width:820px;text-wrap:balance}
.sw{display:flex;width:940px}.sw i{display:block;flex:1}.sw figure{margin:0;flex:1;text-align:left}.sw figcaption{margin-top:14px;color:#8a8a86;font-size:22px}
.ty{width:940px;display:grid;text-align:left}.ty p{margin:10px 0 0;white-space:nowrap;line-height:1.1}.lab{color:#8a8a86}
${css}</style></head><body>${body}${pics.map(([src, x, y, w, h, obj]) => (src ? `<img class="${obj ? "obj" : ""}" src="${esc(src)}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px">` : "")).join("")}
<script>Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.complete ? 1 : new Promise((r) => i.onload = i.onerror = r))]).then(() => {
  [...document.images].forEach((i) => { if (!i.naturalWidth) i.remove(); });
  const lines = (h) => Math.round(h.getBoundingClientRect().height / (parseFloat(getComputedStyle(h).fontSize) * .94));
  document.querySelectorAll('h1').forEach((h) => { const most = +h.dataset.lines || 2; let px = 140; while ((lines(h) > most || h.scrollWidth > h.clientWidth) && px > 76) { px -= 2; h.style.fontSize = px + 'px'; } });
  const hl = [...document.querySelectorAll('.hl')];   // the three headlines at one size, set by the longest
  for (let px = 78; px > 40 && hl.some((t) => t.scrollWidth > 940); px -= 2) hl.forEach((t) => t.style.fontSize = px + 'px');
  document.querySelectorAll('[data-fit]').forEach((t) => { let px = parseFloat(getComputedStyle(t).fontSize); while (t.scrollWidth > +t.dataset.fit && px > 26) { px -= 2; t.style.fontSize = px + 'px'; } });
  document.body.dataset.ready = 1; });</script></body></html>`;
}
const day = (b) => new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(b.date + "T12:00:00Z"));
const kicker = (b) => (b.festive ? `Day ${b.festive.day} of 12 · The Twelve Posters of Christmas` : "Today's brief");
const head = (b, k = kicker(b)) => `<div class="m k"><i class="dot"></i>${esc(k)}</div><div class="m meta">No. ${pad(b.issue)} · ${esc(day(b))} · ${esc(b.story.source)}</div>`;
const swatches = (b, h, caps = true) => `<div class="sw">${b.palette.colours.map((c) => `<figure><i style="height:${h}px;background:${esc(c)}"></i>${caps ? `<figcaption class="m">${esc(c)}</figcaption>` : ""}</figure>`).join("")}</div>`;
// pictures spread over the set (a photo, an old print, ...), never the festive fairy lights first
const pick = (p, k, n) => p.images[Math.floor((k * Math.min(p.images.length, 9)) / n)];

export function one(b, p, kind = "hook") {
  const ty = b.type, top = (h, w) => [[pick(p, 0, 3), 70, 230, w, h], [p.objects[0], 1010 - h, 230, h, h, 1]];
  if (kind === "hook") return page(b, { pics: [...top(330, 280), [pick(p, 1, 3), 130, 1350, 300, 310], [pick(p, 2, 3), 620, 1350, 330, 260]], top: 560, bottom: 570,
    body: `<section>${head(b)}<h1>${esc(b.headlines[0])}</h1><p class="sub">${esc(b.sublines[0])}</p><div class="m url" style="margin-top:48px">Make yours at dailyposter.design</div></section>` });
  return page(b, { pics: top(270, 340), top: 500, bottom: 700,
    body: `<section>${head(b)}<h1>${esc(b.headlines[0])}</h1><p class="sub" style="margin-top:36px;font-size:42px">${esc(b.sublines[0])}</p></section>
<div style="position:absolute;left:70px;top:1240px">${swatches(b, 130)}
<div class="ty" style="grid-template-columns:1fr 1fr;gap:0 30px;margin-top:44px"><div><div class="m lab">Typeface 01</div><p data-fit="455" style="font:400 62px '${esc(ty.display)}'">${esc(ty.display)}</p></div><div><div class="m lab">Typeface 02</div><p data-fit="455" style="font:400 62px '${esc(ty.text)}'">${esc(ty.text)}</p></div></div>
<div class="m url" style="text-align:center;margin-top:44px">Make yours at dailyposter.design</div></div>` });
}

export function three(b, p) {
  const ty = b.type, c = b.palette.colours;
  const s1 = page(b, { pics: [[pick(p, 0, 5), 70, 230, 280, 330], [p.objects[0], 680, 230, 330, 330, 1], [pick(p, 1, 5), 130, 1350, 300, 310], [pick(p, 2, 5), 620, 1350, 330, 260]], top: 560, bottom: 570,
    body: `<section>${head(b)}<h1>${esc(b.headlines[0])}</h1><p class="sub">${esc(b.sublines[0])}</p></section>` });
  const s2 = page(b, { pics: [[pick(p, 3, 5), 70, 1330, 300, 300], [p.objects[1] || p.objects[0], 390, 1330, 300, 300, 1], [pick(p, 4, 5), 710, 1330, 300, 300]],
    body: `<div style="position:absolute;left:70px;top:250px;width:940px"><div style="text-align:center">${head(b, "What you get")}</div>
<div class="m lab" style="margin-top:64px">Headlines</div>${b.headlines.map((h) => `<p class="hl" style="font:400 78px 'EB Garamond';letter-spacing:-.015em;line-height:1.08;margin:6px 0 0;white-space:nowrap">${esc(h)}</p>`).join("")}
<div class="m lab" style="margin:64px 0 18px">${esc(b.festive?.name || b.colour.name)} palette</div>${swatches(b, 200)}
<div class="ty" style="grid-template-columns:1fr 1fr;gap:0 30px;margin-top:64px"><div><div class="m lab">Typeface 01</div><p data-fit="455" style="font:400 62px '${esc(ty.display)}'">${esc(ty.display)}</p></div><div><div class="m lab">Typeface 02</div><p data-fit="455" style="font:400 62px '${esc(ty.text)}'">${esc(ty.text)}</p></div></div>
<div class="m lab" style="position:absolute;top:1036px;left:0">Pictures and objects</div></div>` });
  const s3 = page(b, { bg: c[3], css: `section,.meta{color:${c[1]}}h1{color:${c[0]}}`,
    body: `<section>${head(b, "Make yours")}<h1 data-lines="3">Make a poster, then tag @dailyposter.design</h1><p class="sub">Use today's brief, tag us on the photo and add #dailyposter${pad(b.issue)}. We share our favourites.</p><div class="m url" style="margin-top:56px">dailyposter.design</div></section>` });
  return [s1, s2, s3];
}

if (process.argv[1]?.endsWith("short-stories.mjs")) {
  const [date, out] = process.argv.slice(2), { readFile, writeFile, mkdir } = await import("node:fs/promises"), { createRequire } = await import("node:module");
  const SITE = join(import.meta.dirname, "..", "..", "site"), b = JSON.parse(await readFile(join(SITE, "data", `${date}.json`), "utf8"));
  const f = (x) => "file://" + join(SITE, x), p = { images: b.images.map((i) => i.local || i.design).filter(Boolean).map(f), objects: (b.objects || []).map((o) => f(o.thumb)) };
  const { chromium } = createRequire(import.meta.url)("playwright"), br = await chromium.launch(), g = await br.newPage({ viewport: { width: 1080, height: 1920 } });
  await mkdir(out, { recursive: true });
  const t = three(b, p);
  for (const [n, html] of [["one-hook", one(b, p, "hook")], ["one-brief", one(b, p, "brief")], ["three-1", t[0]], ["three-2", t[1]], ["three-3", t[2]]]) {
    await writeFile(join(out, n + ".html"), html); await g.goto("file://" + join(out, n + ".html")); await g.waitForFunction(() => document.body.dataset.ready); await g.screenshot({ path: join(out, `${date}-${n}.jpg`), type: "jpeg", quality: 92 }); }
  await br.close();
}
