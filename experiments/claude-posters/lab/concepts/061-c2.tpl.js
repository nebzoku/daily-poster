// No. 061 · Concept 2 · Combined (style day 5) · "Clear water / remembers its way" · Ortica Linear Regular, sentence case.
// Story in one line: a city council is putting £150,000 into restoring its chalk streams, so the rare spring-fed rivers
//   find their natural, winding course again.
// Everyday thing: a clear, shallow stream winding through a meadow, the gravel bed showing through the water.
// Visual idea: the river remembers its way: the meander, seen from straight above, is the memory; two people kneel at
//   its banks laying logs and gravel to help it back. Water meandering + hands restoring it = the restoration.
// Image: the illustration machine's scamp 01 (bird's-eye, the boldest viewpoint of the four), printed on the sheet square
//   in a grid box (cols 2-6, rows 1-7), snapped to the day's palette; the red wellington boot is the one focal point.
//   The stuck-on piece is textural (Round 31): a photocopied, thresholded scrap of the brief's clear-stream gravel photo
//   (design-05, the gravel bed the project restores), square to the grid on card, overlapping the box, one strip of tape.
// What changed from the last combined concept (056 c4, Where no road reaches): the drawing is a real scamp, not built in
//   code, and the sheet is a paper ground (Round 42) with one strong field (the stream) doing the work.
// Headline arrangement: centred top and bottom, the widest line ("remembers its way") edge to edge on the bottom margin,
//   "Clear water" centred on the top margin, mirroring the centred box (Round 9).
// Finish and paper: letterpress on uncoated, scanned: a calm, inky parish-notice feel; the serif bites into the paper.
// Mood check: hopeful and quiet, clean water and patient work; nothing murky (the scamp's grey bank stays light).
window.POSTER = async () => {
  const C = __CW__;
  seed(6121);
  const D = 'Ortica Linear', T = 'Onest';
  await fonts([`400 100px "${D}"`, `500 16px "${T}"`]);
  const sc = await img('/experiments/claude-posters/scamps/2026-12-02/scamp-01.png');
  const gravel = await media('media/2026-12-02/design-05-2160.jpg');
  const out = canvas(), g = out.g;
  sheet(g, C.paper, 6121); snap('bg', out);
  pencilGrid(g, [0, 2, 6, 8], [1, 7], 6121, 0.2);
  snap('place-pencil', out);

  // (01) the scamp, printed square in a box, snapped to the day's colours (and the colourway's swap)
  const b1 = cell(2, 1, 4, 6);
  const sc1 = canvas(); clip(sc1.g, b1, () => cover(sc1.g, sc, b1, { crop: [0, 0.18, 1, 0.82], fx: 0.02 }));
  snapPalette(sc1, b1, C.cols, C.remap || {});
  draw(g, sc1);
  snap('place-illo', out);

  // small type: furniture left of the box, subline right of it, the same first cap line (row 1) and line count
  const t = { font: T, size: 16, weight: 500, lead: 0.9, color: C.text };
  const fy = M + ROW;
  block(g, C.furniture, M, fy, t);
  const sub = balance(C.subline, { ...t, minW: 180, maxW: COL * 2 - 32, lines: [4, 4], strict: true });
  block(g, sub.lines, W - M, fy, { ...t, align: 'right' });
  snap('text-small', out);

  // the headline: the widest line edge to edge on the bottom margin, the first centred on the top margin
  const HS = inkSafe(C.lines, { font: D, weight: 400, size: 120, gap: 14, minGap: 2, word: 0.24 }, W - 2 * M, { preset: 'letterpress', wear: 0.07, spread: 0.15 });
  const head = canvas(); const R = pinInterlock(head, HS.lines, ['C', 'C'], 1);
  snapLines(tint(head, C.type), R);
  inkTrials(out, (gg, k) => { printAll(gg, C, { seed: 6122, bg: C.paper, boxes: [b1], wear: 0.3 * k, spread: Math.min(0.85, 0.5 * k) }); printHead(gg, head, C.type, C.finish, { bg: C.paper, seed: 6123, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) }); });
  printAll(g, C, { seed: 6122, bg: C.paper, boxes: [b1] });
  printHead(g, head, C.type, C.finish, { bg: C.paper, seed: 6123, wear: HS.ink.wear, spread: HS.ink.spread });
  snap('printed', out);

  // (02) the stuck-on scrap: the gravel bed, photocopied and thresholded, on card square to the grid, one tape strip
  const b3 = cell(5, 4.5, 2.5, 2);
  const cardM = card(g, b3, C.scrap, 6124);
  const wc = canvas(); clip(wc.g, b3, () => cover(wc.g, gravel, b3, { crop: [0.08, 0.05, 0.55, 0.62] }));
  const WL = levels(wc, 0.03, 0.97);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, wc); snap('step-copy-1', p); }
  draw(g, tint(inter(lumMask(WL, 1 - pct(WL, 0.34), { blur: 0.5, invert: true }), cardM), C.grain));
  snap('step-copy-2', out);
  tape(g, { x: b3.x + b3.w / 2 - 60, y: b3.y - 44, w: 120, h: 88 }, C.tape, 6125);
  snap('place-tape', out);
  stock(g, C.stock, 6126);
  scan(g, 6127);
  snap('final', out);
  return out;
};

// Snap every pixel inside r to the nearest of the day's colours, then apply the colourway's swap (remap: from → to).
function snapPalette(c, r, cols, remap) {
  const P = cols.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
  const to = cols.map((h, i) => (remap[h] ? [1, 3, 5].map((k) => parseInt(remap[h].slice(k, k + 2), 16)) : P[i]));
  const x0 = Math.round(r.x * K), y0 = Math.round(r.y * K), w = Math.round(r.w * K), h = Math.round(r.h * K);
  const id = c.g.getImageData(x0, y0, w, h), d = id.data;
  for (let p = 0; p < d.length; p += 4) {
    if (!d[p + 3]) continue;
    let bi = 0, bd = 1e9;
    for (let i = 0; i < P.length; i++) { const q = P[i], v = (d[p] - q[0]) ** 2 + (d[p + 1] - q[1]) ** 2 + (d[p + 2] - q[2]) ** 2; if (v < bd) { bd = v; bi = i; } }
    d[p] = to[bi][0]; d[p + 1] = to[bi][1]; d[p + 2] = to[bi][2];
  }
  c.g.putImageData(id, x0, y0);
}
