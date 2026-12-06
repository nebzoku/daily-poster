// No. 065 · Concept 2 · EDITORIAL (Round 41: all three SUBLINES as text columns, our headline the only headline) ·
//   "Soft gold / from Angus" · CLASSIC (style day 4 with no scamps).
// Story in one line: goats on an Angus farm are being raised for cashmere, fibre that hasn't been grown in Scotland in
//   any quantity for a long time.
// Everyday thing: a goat's long shaggy coat, and a ball of yarn: fleece pulled out into thread.
// Visual idea (goat + spinning = cashmere): the Met's Ralph Wood goat lies on the right in one strong field of lime,
//   its long coat drawn by its own glaze grooves in the ink; from its flank the fleece is pulled out sideways, an image
//   stretch (slit-scan) running to the left edge, so the coat becomes long parallel strands, the way fibre is drawn
//   out before it is spun. One strand is indigo: the thread, the "soft gold".
// Image: image-03 (Ralph Wood the Younger, Goat, ca. 1770-80, The Met): a British goat in clear side profile with a
//   long combed coat; lifted off its grey backdrop by colour (cutout), so it reads at a glance.
// Headline arrangement: the four words pushed into the four corners (SOFT / GOLD on the top margin, FROM / ANGUS on
//   the bottom margin, FROM ANGUS edge to edge and SOFT GOLD's word space opened to match), the furniture and the
//   three sublines as four text columns on one grid line above FROM ANGUS. Not used on 062 or 064.
// Type: Sprat Condensed Bold, all caps (the brief's display serif in its condensed cut: condensed is always caps),
//   tight; Epilogue Medium small type.
// Finish and paper: letterpress on smooth: a soft bite of ink into a clean, smooth sheet; paper ground (Round 42).
// Mood check: warm, calm, crafted; the pale paper and lime field feel soft and hopeful, like a wool label.
window.POSTER = async () => {
  const C = __CW__;
  seed(6521);
  const D = 'Sprat Condensed', T = 'Epilogue';
  await fonts([`${C.weight || 700} 100px "${D}"`, `500 16px "${T}"`]);
  const goat = await media('media/2026-12-06/image-03-2160.jpg');
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the headline: two lines, one size, FROM ANGUS edge to edge; SOFT GOLD falls a little short, so its word space opens
  // (never the letters) and the four words sit exactly in the four corners (Round 14). First cap height on the top
  // margin, the last line's ink on the bottom margin.
  const o = { font: D, weight: C.weight || 700, size: 200, gap: C.gap ?? 10, minGap: 5, word: 0.25 };
  const HS = inkSafe(['SOFT GOLD', 'FROM ANGUS'], o, W - 2 * M, { finish: C.finish });
  const Ls = spreadWords(HS.lines, W - 2 * M, { maxShort: 0.2 });
  HS.lines.forEach((t) => console.log(t.text, Math.round(t.box.w), HS.o.size, '|', pairGaps(t)));
  const head = canvas();
  const R = pinInterlock(head, Ls, ['L', 'L'], 1);
  const topInk = R[0].y + R[0].h, botInk = R[1].y;

  // the four text columns: furniture, then the three sublines in the brief's order, two grid columns each, ranged left,
  // first caps on one doubled-grid row line, the gap under them to the ascenders about matching the gap above
  const t = { font: T, size: 16, weight: 500, lead: 0.9, color: C.text };
  const furn = ['(Daily Poster)', '(No. 065)', '(Sunday 6 December)', '(BBC News)'];
  const subs = [
    'A herd of goats on an Angus farm is helping revive cashmere grown in Scotland.',
    'Fine undercoat fibre from the herd is being brought back to Scottish farming and textiles.',
    'From Highland weather to a finished fibre, the goats are testing whether Scotland can grow its own luxury wool.',
  ];
  const colH = 16 * 0.9 * 3 + 12, gapB = C.gapB || 72;
  const R2 = ROW / 2, colTop = M + Math.floor((botInk - gapB - colH - M) / R2) * R2;
  const sm = canvas(), cols = [block(sm.g, furn, M, colTop, t)];
  subs.forEach((s, i) => { const b = balance(s, { ...t, minW: 120, maxW: COL * 2 - 24, lines: [4, 4], strict: true }); cols.push(block(sm.g, b.lines, M + COL * 2 * (i + 1), colTop, t)); });
  const colBot = Math.max(...cols.map((c) => c.y + c.h)), gap = botInk - colBot;   // ink to ink

  // the goat, lifted off its backdrop by colour, on the right; its height fills the space between the top words and
  // the columns with the same gap above and below
  const fx0 = 230, fy0 = 360, fw = 1660, fh = 1680;                                   // the figure's bounds in the photo
  const gTop = topInk + gap, gBot = colTop - gap, gh = gBot - gTop, gw = gh * fw / fh, gx = W - M - gw;
  const cu = cutout(goat, [fx0 / 2160, fy0 / 2160, fw / 2160, fh / 2160], gw, gh, { sat: 0.11, bright: 0.88, above: 0.62, close: 4 });
  const pos = (c) => { const p = canvas(); offset(p.g, c, gx, gTop); return p; };
  const fig = pos(cu.img), mask = pos(cu.mask);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, inter(fig, mask)); snap('place-goat', p); }
  // three tones inside the figure: the field, a mid for the glaze's shading, the ink for the grooves, horns and hooves
  const Lv = levels(inter(fig, mask), 0.02, 0.99);
  // the glazed grass base is calmed (Round 57): only its deepest shadows print in the ink, the rest in the mid, so the
  // coat's grooves carry the detail. The base is found by its colour (the glaze's greens and browns are saturated, the
  // cream coat isn't).
  const baseM = (() => { const c = canvas(), id = fig.g.getImageData(0, 0, fig.width, fig.height), d = id.data;
    for (let i = 0; i < d.length; i += 4) { const mx = Math.max(d[i], d[i + 1], d[i + 2]), mn = Math.min(d[i], d[i + 1], d[i + 2]); const on = mx && (mx - mn) / mx > 0.3 && mx < 230; d[i] = d[i + 1] = d[i + 2] = 255; d[i + 3] = on ? 255 : 0; }
    c.g.putImageData(id, 0, 0); return alphaThr(blurred(alphaThr(blurred(c, 5), 0.4), 3), 0.5); })();
  const midM = inter(lumMask(Lv, C.tMid, { invert: true, blur: 0.8 }), mask);
  const inkM = cut(inter(lumMask(Lv, C.tInk, { invert: true, blur: 0.6 }), mask), cut(baseM, lumMask(Lv, 0.84, { invert: true, blur: 1 })));
  const goatL = canvas();
  draw(goatL.g, tint(mask, C.field)); draw(goatL.g, tint(midM, C.mid)); draw(goatL.g, tint(inkM, C.ink));
  draw(g, goatL);
  snap('step-thr-1', out);

  // the fleece pulled out: every row of a band repeats the pixel at the flank's column, running to the left edge
  const sx = gx + (C.flankX - fx0) / fw * gw;                                         // the column on the flank
  const sy0 = gTop + (C.fleece[0] - fy0) / fh * gh, sy1 = gTop + (C.fleece[1] - fy0) / fh * gh;
  const band = { x: 0, y: sy0, w: sx, h: sy1 - sy0 };
  // the stretch reads the column at the band's LEFT edge, so the layer is mirrored, stretched, mirrored back
  const flip = (c) => { const o2 = canvas(); o2.g.save(); o2.g.translate(W, 0); o2.g.scale(-1, 1); draw(o2.g, c); o2.g.restore(); return o2; };
  const pulled = inter(flip(stretch(flip(goatL), { x: W - sx, y: sy0, w: sx, h: sy1 - sy0 }, 'x')), rectMask(band));
  if (CAPTURE) for (const [k, f] of [[2, 0.35], [3, 0.7]]) { const p = canvas(); draw(p.g, out); draw(p.g, inter(pulled, rectMask({ x: sx * (1 - f), y: sy0, w: sx * f, h: sy1 - sy0 }))); snap(`step-stretch-${k}`, p); }
  draw(g, pulled);
  snap('step-stretch-4', out);
  // one strand in indigo: the ink run in the column nearest the band's middle
  const cd = goatL.g.getImageData(Math.round((sx + 1) * K), 0, 1, H * K).data, ink = [1, 3, 5].map((i) => parseInt(C.ink.slice(i, i + 2), 16));
  const runs = []; let r0 = -1;
  for (let y = Math.round(sy0 * K); y <= Math.round(sy1 * K); y++) {
    const i = y * 4, on = Math.abs(cd[i] - ink[0]) + Math.abs(cd[i + 1] - ink[1]) + Math.abs(cd[i + 2] - ink[2]) < 30 && cd[i + 3] > 200;
    if (on && r0 < 0) r0 = y; if (!on && r0 >= 0) { runs.push([r0 / K, y / K]); r0 = -1; }
  }
  const mid = (sy0 + sy1) / 2 + (C.strandDy || 0), good = runs.filter((q) => q[1] - q[0] >= 3 && q[1] - q[0] <= 16);
  const st = good.sort((a, b) => Math.abs((a[0] + a[1]) / 2 - mid) - Math.abs((b[0] + b[1]) / 2 - mid))[0];
  if (st) { g.fillStyle = C.hl; g.fillRect(0, st[0], sx - 2, st[1] - st[0]); }
  window.__info = { runs: runs.length, st, sx, sy0, sy1, gTop, gBot, colTop, gap };
  snap('place-strand', out);

  draw(g, sm);
  snap('text-small', out);

  snapLines(tint(head, C.type), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 6522, wear: 0.2 * k, spread: Math.min(0.85, 0.35 * k) });
    printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: 6523, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 6524);
  snap('final', out);
  return out;
};
