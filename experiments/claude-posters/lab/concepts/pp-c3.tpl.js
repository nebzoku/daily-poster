// TEST (14 Dec 2026, STYLE Round 87): No. 070 concept 1B re-set in Neue World Condensed Bold from Ben's library, the way its specimen sets it.
// No. 070 · Concept 1 · "AN HOUR OF / HEADLIGHTS" · CLASSIC (the illustration machine failed this morning, so the
//   illustrated day falls back to classic, as the rotation says).
// Composition (second version, Ben 11 Dec: "better with the visuals full bled rather than contained to a rectangle"):
//   The M62 at night fills the whole sheet, edge to edge: the dark moor at the top and foot, the motorway sweeping
//   up across the middle, printed in three inks (the moor in the ground colour, the verge and glow in the mid, the
//   tail lights in the vivid and the pale). From the column-5 line rightwards the picture is slit-scanned: every row
//   repeats its pixel at that line, so the light trails run on as dead-straight streaks off the right edge, the drive
//   drawn out mile after mile. One streak, a single headlight, is the highlight. AN HOUR OF / HEADLIGHTS sits as a
//   tight block on the top margin over the dark moor in Terminal Grotesque caps, AN HOUR OF edge to edge; the
//   furniture and two sublines run along the bottom margin, ranged left on column lines (a tight pale strip per line
//   if the ground under them is busy, Round 68).
// Story in one line: a spoken-word piece built on one night drive along the M62 has won the Turner Prize.
// Everyday thing: tail lights strung along a motorway at night, seen from a bridge or a hillside.
// Visual idea (motorway photo + slit-scan = an hour compressed into a picture): the long exposure already turns minutes
//   into lines; the slit-scan takes it further, one moment of the road stretched into an hour of light.
// Image: design-01 (David Smart, long exposure of a motorway over the moors at night): it is the M62's own landscape,
//   the Pennine moor and the curve of lights, recognisable at a glance.
// Headline arrangement: one block on the top margin, ranged left, over the full-bleed picture (C.headTop).
// Type: Terminal Grotesque, all caps (the day's sans in caps); Martian Mono small type.
// Finish and paper: screen on rough: a screenprinted gig poster on a rough sheet, ink sitting flat and dense.
// Inspiration digest 2026-w50: none on this concept (c3 borrows "list rows that slice the image").
// Mood check: nocturnal and a little elegiac, but warm with the lights; not menacing (no deep vignette).
window.POSTER = async () => {
  const C = __CW__;
  seed(7011);
  const D = 'PPNeueWorld-CondensedBold', T = 'PPNeueMontrealText-Book';
  await fonts([`400 100px "${D}"`, `400 16px "${T}"`]);
  const pic = await media('media/2026-12-11/design-01-2160.jpg');
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the picture: full bleed (Ben, 11 Dec: better full bled than held in a band); C.band [y0, y1] in rows keeps the old
  // band for comparison
  const band = C.band ? { x: 0, y: M + ROW * C.band[0], w: W, h: ROW * (C.band[1] - C.band[0]) } : { x: 0, y: 0, w: W, h: H };
  const src = boxed(pic, band, { crop: C.crop, fy: 0.5 });
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, src); snap('place-motorway', p); }
  // slit-scan from the column-5 line (C.slit) to the right edge: every row repeats the pixel on that line
  const sx = M + COL * C.slit;
  const st = stretch(src, { x: sx, y: band.y, w: W - sx, h: band.h }, 'x');
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, st); snap('step-slit-1', p); }
  // three inks by luminance: the moor stays the ground, the sky the mid, the lights the vivid, the brightest the pale
  const Lv = levels(st, 0.02, 0.98);
  const m1 = inter(lumMask(Lv, pct(Lv, C.p1), { blur: 0.6 }), rectMask(band));
  const m2 = inter(lumMask(Lv, pct(Lv, C.p2), { blur: 0.6 }), rectMask(band));
  const m3 = inter(lumMask(Lv, pct(Lv, C.p3), { blur: 0.6 }), rectMask(band));
  if (CAPTURE) { const p = canvas(); draw(p.g, out); const gr = canvas(); draw(gr.g, Lv); gr.g.globalCompositeOperation = 'saturation'; gr.g.fillStyle = '#000'; gr.g.fillRect(0, 0, W, H); draw(p.g, inter(gr, rectMask(band))); snap('step-thr-1', p); }
  draw(g, tint(m1, C.mid)); draw(g, tint(m2, C.vivid)); draw(g, tint(m3, C.pale));
  snap('step-thr-2', out);
  // the one headlight: the brightest single row of the streaks, as a thin line in the highlight
  {
    const d = Lv.g.getImageData(Math.round((sx + 8) * K), Math.round(band.y * K), 1, Math.round(band.h * K)).data;
    let best = 0, by = 0;
    for (let y = 0; y < d.length / 4; y++) { const l = 0.2126 * d[y * 4] + 0.7152 * d[y * 4 + 1] + 0.0722 * d[y * 4 + 2]; if (l > best) { best = l; by = y; } }
    const y = band.y + by / K + (C.hlDy ?? 0);
    g.fillStyle = C.hl; g.fillRect(sx, Math.round(y) - 3, W - sx, 6);
    window.__hl = { y, best };
  }
  snap('place-headlight', out);

  // small type on the top margin, all ranged left, the same four lines (Round 43: the second subline says what the
  // first leaves out, the prize): furniture on the left margin, subline 1 from the column-3 line, subline 2 from the
  // column-6 line
  const t = { font: T, size: 16, weight: 400, lead: 1.2, color: C.text };   // 1.2: each line its own strip, a hair between (Round 74)
  const furn = ['(Daily Poster)', '(No. 070)', '(Friday 11 December)', '(BBC News)'];
  const sub = balance(C.subline, { ...t, minW: COL * 2, maxW: COL * 3 - 32, lines: [4, 4], strict: true });
  const sub2 = balance(C.subline2, { ...t, minW: COL * 1.4, maxW: COL * 2 - 16, lines: [4, 4], strict: true });
  const sm = canvas();
  // C.headTop: the headline on the top margin over the dark moor, the small type on the bottom margin (its last
  // baseline group's ink on the margin); otherwise the small type on the top margin
  const sy = C.headTop ? Math.round(H - M - block(canvas().g, furn, M, 0, t).h) : M;
  const fb = block(sm.g, furn, M, sy, t);
  const sb = block(sm.g, sub.lines, M + COL * 3, sy, t);
  const sb2 = block(sm.g, sub2.lines, M + COL * 6, sy, t);
  // Round 68: small type over a busy ground gets a TIGHT fill per line (just above the ink top to just under the
  // baseline, 0.1 em out at the sides) in a quiet pale tint, the type on it in the dark; on a quiet ground, none
  const lineBoxes = [];
  [[furn, M], [sub.lines, M + COL * 3], [sub2.lines, M + COL * 6]].forEach(([ls, x]) => ls.forEach((l, i) => {
    const c = canvas(); block(c.g, [l], x, sy + i * 16 * 1.2, t); const b = inkBox(c); if (b.w) lineBoxes.push(b);
  }));
  const busy = Math.max(...lineBoxes.map((b) => busyBehind(out, b)));
  window.__busy = busy;
  const useFill = C.fillAlways || busy > (C.busyAt ?? 0.2),   // C.fillAlways (Ben, 11 Dec, 1B: a box behind it like 1A)
    fill = canvas(); fill.g.fillStyle = '#fff';
  if (useFill) lineBoxes.forEach((b) => fill.g.fillRect(Math.round(b.x - 2), Math.round(b.y - 2), Math.round(b.w + 4), Math.round(b.h + 3)));
  // laid on after printAll (in pr below), so the screen process can't ghost the small type; the reel sees the type
  // first, then its strips (Round 47: the fix after the problem)
  const smallOn = (gg) => { if (useFill) { draw(gg, tint(fill, C.fill)); draw(gg, tint(sm, C.onFill)); } else draw(gg, tint(sm, C.text)); };
  { const p = canvas(); draw(p.g, out); draw(p.g, tint(sm, C.text)); snap('text-small', p); }
  if (useFill) { const p = canvas(); draw(p.g, out); smallOn(p.g); snap('step-shadow-1', p); }

  // the headline: a tight block on the bottom margin, HEADLIGHTS edge to edge
  const HS = inkSafe(['An hour of', 'headlights'], { font: D, weight: 400, size: 240, gap: C.gap ?? 12, minGap: 6, word: 0.25 }, W - 2 * M, { finish: C.finish, preset: 'screen', wear: 0.1, spread: 0.18 });
  HS.lines.forEach((l) => console.log(l.text, Math.round(l.box.w), HS.size));
  const head = canvas();
  const R = pinInterlock(head, HS.lines, ['L', 'L'], C.headTop ? 2 : 0, 10);
  window.__info = { size: HS.size, R, fb, sb, sb2, sub: sub.lines, sub2: sub2.lines, bandBottom: band.y + band.h };
  snapLines(tint(head, C.type), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 7012, wear: 0.16 * k, spread: Math.min(0.85, 0.3 * k) });
    smallOn(gg);
    printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: 7013, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 7014);
  snap('final', out);
  return out;
};
