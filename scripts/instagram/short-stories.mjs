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

// One small system for every slide (Ben, 1 Jan: one size for the capitals labels, fewer type sizes and gaps):
//   type   XL serif (the headline), M (the list of headlines and the typeface names, one size together), S sans (sublines), XS mono (every label)
//   gaps   A between a label and what it labels, B between groups, both measured from cap height to baseline, not from the line boxes
//   sides  two pieces of type side by side keep at least gap B between them (Ben, 1 Jan: a long typeface name ran up to the next one);
//          the type gets smaller before the gap does; they also share one baseline. Every page is measured after it is set: data-tight lists what's off
//   edges  70 px margins; pictures are one square, its rows on the same two lines on every slide (clear of Instagram's own bars)
const XL = 140, M = 64, S = 46, XS = 24, A = 24, B = 64, EDGE = 70, PIC = 300, TOP = 230, END = 1660, WIDE = 1080 - 2 * EDGE, RIGHT = 1080 - EDGE - PIC;

function page(brief, { body, pics = [], bg = "#fff", css = "" }) {
  const ty = brief.type || {};
  return `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="${esc(FONTS)}">${ty.css ? `<link rel="stylesheet" href="${esc(cssUrl(ty.css))}">` : ""}<style>
html,body{margin:0;width:1080px;height:1920px;background:${bg};color:#111;overflow:hidden}
img{display:block;object-fit:cover;width:${PIC}px;height:${PIC}px;flex:none}img.obj{background:#f2f2f0;object-fit:contain}.at{position:absolute}
.all{position:absolute;left:${EDGE}px;width:${WIDE}px;top:${TOP}px;height:${END - TOP}px;display:flex;flex-direction:column;gap:${B}px}
.mid{justify-content:center;align-items:center;text-align:center}.g{display:flex;flex-direction:column;gap:${A}px}.fill{flex:1;min-height:0}
p,h1{margin:0;font-weight:400}.m{font:500 ${XS}px/1.5 'Geist Mono',monospace;letter-spacing:.02em;text-transform:uppercase}.soft{color:#8a8a86}.url{text-transform:none}
.dot{display:inline-block;width:13px;height:13px;border-radius:50%;background:${brief.palette.colours[0]};margin-right:12px;vertical-align:1px}
h1{font:400 ${XL}px/.94 'EB Garamond',serif;letter-spacing:-.015em;text-wrap:balance}
.s{font:400 ${S}px/1.25 'Geist',sans-serif;letter-spacing:-.015em;max-width:820px;text-wrap:balance}
.hl{font:400 ${M}px/1.1 'EB Garamond',serif;letter-spacing:-.015em;white-space:nowrap}.ty{width:calc(100% - var(--gap));white-space:nowrap;line-height:1.1;font-size:${M}px}
.row{display:flex}.row>*{width:var(--col)}.row>:last-child{width:calc(100% - var(--col))}.pics{display:flex;justify-content:space-between}
.sw{display:flex}.sw i{flex:1}.cap{display:flex}.cap span{flex:1}${css}</style></head><body>
${pics.map(([src, x, y, obj]) => (src ? `<img class="at ${obj ? "obj" : ""}" src="${esc(src)}" style="left:${x}px;top:${y}px">` : "")).join("")}${body}
<script>Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.complete ? 1 : new Promise((r) => i.onload = i.onerror = r))]).then(() => {
  const $ = (q) => [...document.querySelectorAll(q)], size = (t) => parseFloat(getComputedStyle(t).fontSize);
  $('img').forEach((i) => { if (!i.naturalWidth) i.style.visibility = 'hidden'; });
  const lines = (h) => Math.round(h.getBoundingClientRect().height / (size(h) * .94));
  $('h1').forEach((h) => { for (let px = ${XL}; (lines(h) > (+h.dataset.lines || 2) || h.scrollWidth > ${WIDE}) && px > 76; px -= 2) h.style.fontSize = px + 'px'; });
  // the headlines and the typeface names share one size, set by whichever is longest for its space
  const mid = $('.hl,.ty'); for (let px = ${M}; px > 34 && mid.some((t) => t.scrollWidth > t.clientWidth); px -= 1) mid.forEach((t) => t.style.fontSize = px + 'px');
  // trim every piece of type to its cap height and baseline, so the gaps are the gaps you see
  const c = document.createElement('canvas').getContext('2d');
  $('.m,h1,.s,.hl,.ty').forEach((t) => { const st = getComputedStyle(t), px = size(t); c.font = st.fontWeight + ' ' + px + 'px ' + st.fontFamily; const f = c.measureText('H'), pad = (parseFloat(st.lineHeight) - f.fontBoundingBoxAscent - f.fontBoundingBoxDescent) / 2;
    t.style.marginTop = -(pad + f.fontBoundingBoxAscent - f.actualBoundingBoxAscent) + 'px'; t.style.marginBottom = -(pad + f.fontBoundingBoxDescent) + 'px'; t.cap = f.actualBoundingBoxAscent; });
  // names side by side stand on one baseline, whatever their faces' capitals (the taller one sets the gap to the label above)
  const base = (t) => { const m = document.createElement('i'); m.style.cssText = 'display:inline-block;width:0;height:0'; t.append(m); const y = m.getBoundingClientRect().bottom; m.remove(); return y; };
  $('.row').forEach((r) => { const ts = [...r.querySelectorAll('.ty')], top = Math.max(...ts.map((t) => t.cap)); ts.forEach((t) => { t.style.marginTop = parseFloat(t.style.marginTop) + top - t.cap + 'px'; }); });
  // the check: any two pieces of type on the same line closer than gap B, or names side by side off each other's baseline
  const ink = $('.m,h1,.s,.hl,.ty,.cap span').filter((t) => !t.matches('.cap')).map((t) => { const r = document.createRange(); r.selectNodeContents(t); const q = r.getBoundingClientRect(); return { t: t.textContent.trim(), l: q.left, r: q.right, y: q.top, b: q.bottom }; }), tight = [];
  ink.forEach((p, i) => ink.slice(i + 1).forEach((q) => { const over = Math.min(p.b, q.b) - Math.max(p.y, q.y); if (over > .6 * Math.min(p.b - p.y, q.b - q.y)) { const gap = Math.max(q.l - p.r, p.l - q.r); if (gap < ${B} - 1) tight.push(p.t + ' | ' + q.t + ': ' + Math.round(gap) + ' px'); } }));
  $('.row').forEach((r) => { const ys = [...r.querySelectorAll('.ty')].map(base), d = Math.max(...ys) - Math.min(...ys); if (d > .6) tight.push('baselines ' + d.toFixed(1) + ' px apart'); });
  if (tight.length) document.body.dataset.tight = tight.join('; ');
  document.body.dataset.ready = 1; });</script></body></html>`;
}
const day = (b) => new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(b.date + "T12:00:00Z"));
const kicker = (b) => (b.festive ? `Day ${b.festive.day} of 12 · The Twelve Posters of Christmas` : "Today's brief");
const head = (b, k = kicker(b)) => `<div class="m" style="text-align:center"><i class="dot"></i>${esc(k)}<br><span class="soft">No. ${pad(b.issue)} · ${esc(day(b))} · ${esc(b.story.source)}</span></div>`;
const label = (t) => `<div class="m soft">${esc(t)}</div>`, url = (t) => `<div class="m url">${esc(t)}</div>`;
// the highlight is one more block in the strip, not a band of its own (Ben, 1 Jan: separating it "just makes the slide more busy")
const strip = (b) => [...b.palette.colours, ...(b.highlight ? [b.highlight.hex] : [])];
// h: the blocks' height; without one they fill what the page leaves
const palette = (b, h) => `<div class="g ${h ? "" : "fill"}">${label(`${b.festive?.name || b.colour.name} palette`)}<div class="sw ${h ? "" : "fill"}"${h ? ` style="height:${h}px"` : ""}>${strip(b).map((c) => `<i style="background:${esc(c)}"></i>`).join("")}</div><div class="m soft cap">${strip(b).map((c) => `<span>${esc(c)}</span>`).join("")}</div></div>`;
// the second typeface starts on the edge of a colour block: the third of four, the fourth of five
const faces = (b) => `<div class="row" style="--col:${WIDE * (strip(b).length === 5 ? .6 : .5)}px">${[b.type.display, b.type.text].map((f, i) => `<div class="g" style="--gap:${i ? 0 : B}px">${label(`Typeface 0${i + 1}`)}<p class="ty" style="font-family:'${esc(f)}'">${esc(f)}</p></div>`).join("")}</div>`;
// pictures spread over the set (a photo, an old print, ...), never the festive fairy lights
const pick = (p, k, n) => p.images[Math.floor((k * Math.min(p.images.length, 9)) / n)];
const corners = (p, n) => [[pick(p, 0, n), EDGE, TOP], [p.objects[0], RIGHT, TOP, 1], [pick(p, 1, n), EDGE, END - PIC], [pick(p, 2, n), RIGHT, END - PIC]];
const lead = (b, foot = "") => `${head(b)}<h1>${esc(b.headlines[0])}</h1><p class="s soft">${esc(b.sublines[0])}</p>${foot}`;

export function one(b, p, kind = "hook") {
  if (kind === "hook") return page(b, { pics: corners(p, 3), body: `<div class="all mid">${lead(b, url("Make yours at dailyposter.design"))}</div>` });
  return page(b, { pics: corners(p, 3).slice(0, 2), body: `<div class="all" style="top:${TOP + PIC + B}px;height:${END - TOP - PIC - B}px"><div class="mid" style="display:flex;flex-direction:column;gap:${B}px">${lead(b)}</div>${palette(b)}${faces(b)}<div style="text-align:center">${url("Make yours at dailyposter.design")}</div></div>` });
}

export function three(b, p) {
  const c = b.palette.colours;
  return [
    page(b, { pics: corners(p, 5), body: `<div class="all mid">${lead(b)}</div>` }),
    // the palette as tall as the pictures (Ben, 1 Jan); the room that leaves is shared equally between the groups, never less than B
    page(b, { body: `<div class="all" style="justify-content:space-between">${head(b, "What you get")}<div class="g">${label("Headlines")}<p class="hl">${b.headlines.map(esc).join("<br>")}</p></div>${palette(b, PIC)}${faces(b)}
<div class="g">${label("Pictures and objects")}<div class="pics"><img src="${esc(pick(p, 3, 5))}"><img class="obj" src="${esc(p.objects[1] || p.objects[0] || pick(p, 2, 5))}"><img src="${esc(pick(p, 4, 5))}"></div></div></div>` }),
    page(b, { bg: c[3], css: `.all,.soft{color:${c[1]}}h1{color:${c[0]}}`,
      body: `<div class="all mid">${head(b, "Make yours")}<h1 data-lines="3">Make a poster, then tag @dailyposter.design</h1><p class="s">Use today's brief, tag us on the photo and add #dailyposter${pad(b.issue)}. We share our favourites.</p>${url("dailyposter.design")}</div>` }),
  ];
}

if (process.argv[1]?.endsWith("short-stories.mjs")) {
  const [date, out] = process.argv.slice(2), { readFile, writeFile, mkdir } = await import("node:fs/promises"), { createRequire } = await import("node:module");
  const SITE = join(import.meta.dirname, "..", "..", "site"), b = JSON.parse(await readFile(join(SITE, "data", `${date}.json`), "utf8"));
  const f = (x) => "file://" + join(SITE, x), p = { images: b.images.map((i) => i.local || i.design).filter(Boolean).map(f), objects: (b.objects || []).map((o) => f(o.thumb)) };
  const { chromium } = createRequire(import.meta.url)("playwright"), br = await chromium.launch(), g = await br.newPage({ viewport: { width: 1080, height: 1920 } });
  await mkdir(out, { recursive: true });
  const t = three(b, p);
  for (const [n, html] of [["one-hook", one(b, p, "hook")], ["one-brief", one(b, p, "brief")], ["three-1", t[0]], ["three-2", t[1]], ["three-3", t[2]]]) {
    await writeFile(join(out, n + ".html"), html); await g.goto("file://" + join(out, n + ".html")); await g.waitForFunction(() => document.body.dataset.ready); const tight = await g.evaluate(() => document.body.dataset.tight); if (tight) console.log(`TOO CLOSE ${n}: ${tight}`); await g.screenshot({ path: join(out, `${date}-${n}.jpg`), type: "jpeg", quality: 92 }); }
  await br.close();
}
