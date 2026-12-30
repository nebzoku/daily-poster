// No. 089 · Concept 1 · Combined · "The Polar Express / arrives" · PP Right Grotesk Compact Black, sentence case,
//   "The Polar Express" edge to edge on the top margin, "arrives" docked on the window's lowest step, ranged right.
// grid: 32
// Composition: An off-white sheet. Up from the bottom edge rises a stepped window cut from whole cells of the 32 grid,
//   eight steps that come down from left to right the way the viaduct does, and through it, and only through it, the
//   drawing prints as drawn: snowy stone arches seen from the ground, bare pines, falling snow and, along the top of
//   the steps, a dark red train crossing the deck with one frost-blue headlamp. One row of loose cells above the
//   higher steps shows the dark night sky in a checker, as if the window were still being opened cell by cell. The
//   top band of paper carries "The Polar Express" edge to edge in dark green; "arrives" stands on the lowest steps at
//   the right, ranged right, just clear of the window's edge. The furniture and the first subline sit in the open paper
//   triangle between them, top right; the rest of that triangle stays clean.
// Story in one line: a polar air mass from Canada and Greenland is coming south and bringing heavy snow and ice to
//   Scotland, with travel disruption likely as 2026 ends.
// Everyday thing: a train on a Highland viaduct in snow (the line everyone knows from postcards), and the arrival
//   board's sense of something coming in.
// Visual idea: the cold arrives like a train: the window of cells steps down with the line, so the sheet itself is the
//   descent of the polar air, and the headline's last word waits on the platform the steps make.
// Image: scamp 01 (worm's-eye up at a stone viaduct, the train on the deck, the boldest camera of the four, passed the
//   limb checker), printed as drawn (Round 107), only snapped to the day's colours.
// Combined, from Ben's last combined picks (081 3B, the drawing kept as drawn, letterpress, scanned and folded; 073 3A,
//   a band of cells): one thing changed, the cells are now the drawing's frame rather than a treatment of it.
// MOODBOARD (digest 2026-w53, Try this week 3, "The picture through a window of cells", Niek Pronk for the From Motion
//   to Identity course): the picture shown only through a stepped window of whole 32-grid cells, the checker kept to one
//   row at the window's edge so the train and the arches stay whole, the headline docked on the window's outer edges.
// Type: PP Right Grotesk (Pangram Pangram; type-specimens.md, 14 Dec: seven display widths, samples in sentence case,
//   pairs well with Editorial New, Neue Montreal, Neue World, Eiko; Tall cuts collide in stacks, use Compact or Wide):
//   Compact Black in sentence case as the specimens set it, heavy like a locomotive's nameplate; small type Right
//   Grotesk Text Regular, the family's text cut.
// Finish and paper: the headline stamped (a station-office rubber stamp), on uncoated; the whole sheet through
//   printSheet, scanned and folded (the folds clear of the small type).
// Mood check: crisp and expectant, a winter journey rather than a storm warning.
window.POSTER = async () => {
  const C = __CW__;
  seed(8911);
  const D = C.font, T = C.small;
  await fonts([`100px "${D}"`, `16px "${T}"`]);
  const sc = await img(C.scamp);
  const out = canvas(), g = out.g;
  g.fillStyle = C.paper; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the drawing, snapped to the day's colours (softened first so the scamp's grain doesn't speckle), line work kept black
  const src = canvas(); src.g.filter = `blur(${C.soft * K / 2}px)`; cover(src.g, sc, { x: 0, y: 0, w: W, h: H }, { fy: C.fy }); src.g.filter = 'none';
  snapPalette(src, C.cols, C.remap || {});
  const sharp = canvas(); cover(sharp.g, sc, { x: 0, y: 0, w: W, h: H }, { fy: C.fy });
  { const a = sharp.g.getImageData(0, 0, sharp.width, sharp.height), b = src.g.getImageData(0, 0, src.width, src.height), ad = a.data, bd = b.data, L = hexRGB(C.line);
    for (let p = 0; p < ad.length; p += 4) if (0.2126 * ad[p] + 0.7152 * ad[p + 1] + 0.0722 * ad[p + 2] < C.lineLum) { bd[p] = L[0]; bd[p + 1] = L[1]; bd[p + 2] = L[2]; }
    src.g.putImageData(b, 0, 0); }
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, src); snap('place-illustration', p); }

  // the stepped window: one step per brief column, from the step's top row (32 grid) to the paper's bottom edge
  const win = canvas(); win.g.fillStyle = '#fff';
  const stepR = (c) => { const r = g32(c * 4, C.tops[c], 4, 32 - C.tops[c]); if (c === 0) { r.w += r.x; r.x = 0; } if (c === 7) r.w = W - r.x; r.h = H - r.y; return r; };
  // in the reel: the paper laid back over the drawing column by column, so the window appears step by step
  for (let c = 0; c < 8; c++) {
    win.g.fillRect(stepR(c).x, stepR(c).y, stepR(c).w, stepR(c).h);
    if (CAPTURE) { const p = canvas(); draw(p.g, out); const m = canvas(); m.g.fillStyle = '#fff'; for (let k = c + 1; k < 8; k++) m.g.fillRect(stepR(k).x, 0, stepR(k).w, H); draw(m.g, win); draw(p.g, inter(src, m)); snap(`shape-mask-${String(c + 1).padStart(2, '0')}`, p); }
  }
  // the loose cells above the higher steps, a checker, clear of the headline and the small type
  const cells = canvas(); cells.g.fillStyle = '#fff'; let nCell = 0;
  for (let c = C.checkFrom; c < C.checkCols; c++) for (let j = 0; j < 4; j++) {
    const cc = c * 4 + j, r = C.tops[c] - 1;
    if ((cc + r) % 2) continue;
    const b = g32(cc, r, 1, 1); if (cc === 0) { b.w += b.x; b.x = 0; }
    cells.g.fillRect(b.x, b.y, b.w, b.h); nCell++;
    if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, inter(src, union(win, cells))); snap(nCell === 1 ? 'shape-cell' : `dup-cell-${String(nCell).padStart(2, '0')}`, p); }
  }
  draw(g, inter(src, union(win, cells)));
  snap('step-window', out);

  // the headline: "The Polar Express" edge to edge, cap height on the top margin; "arrives" at the same size, ranged right,
  // standing a little above the highest step it spans
  const HS = inkSafe(C.lines, { font: D, weight: 400, size: 160, gap: C.gap, minGap: C.minGap, word: 0.24 }, W - 2 * M, { preset: 'letterpress', wear: 0.1, spread: 0.2, finish: C.finish });
  const L = HS.lines, base = (t) => t.base - t.box.y;
  const capH = setOptical('H', { ...L[0].o }).box.h;
  const head = canvas(), R = [];
  R[0] = place(head, L[0], { left: M, top: M + capH - base(L[0]) });
  const x1 = W - M - L[1].box.w;
  let stepTop = H; for (let c = 0; c < 8; c++) { const s = stepR(c); if (s.x + s.w > x1) stepTop = Math.min(stepTop, s.y); }
  R[1] = place(head, L[1], { right: W - M, top: stepTop - C.dock - base(L[1]) });
  console.log('size', L[0].o.size, 'cap', Math.round(capH), 'R', JSON.stringify(R.map((r) => [r.x, r.y, r.w, r.h].map(Math.round))), 'stepTop', Math.round(stepTop));

  // small type: the furniture and the first subline, five lines each, first caps on a 32-grid row in the open paper
  const t = { font: T, size: 16, weight: 400, lead: 1.0, color: C.text };
  const sub = balance(C.subline, { ...t, minW: 130, maxW: 220, lines: [5, 5], strict: true });
  const small = canvas();
  const yS = M + C.smallRow * GY32;
  const r0 = block(small.g, C.furniture, g32(C.furnCol, 0).x, yS, { ...t });
  const r1 = block(small.g, sub.lines, W - M, yS, { ...t, align: 'right' });
  console.log('small', JSON.stringify(sub.lines), 'gap', Math.round(r1.x - r0.x - r0.w), 'clear of head', Math.round(yS - (R[0].y + R[0].h)), 'above arrives', Math.round(R[1].y - (r1.y + r1.h)));
  draw(g, small);
  snap('text-small', out);

  snapLines(tint(head, C.type), R);
  inkTrials(out, (gg, k) => { printSheet(gg, C, { seed: 8912, bg: C.paper, wear: 0.18 * k, spread: Math.min(0.85, 0.45 * k), calm: C.calm }); printHead(gg, head, C.type, C.finish, { bg: C.paper, seed: 8913, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) }); });
  printSheet(g, C, { seed: 8912, bg: C.paper, calm: C.calm });
  printHead(g, head, C.type, C.finish, { bg: C.paper, seed: 8913, wear: HS.ink.wear, spread: HS.ink.spread });
  snap('printed', out);
  // one strip of masking tape over an edge, on a grid line, clear of the type (Ben, 30 Dec: tape on every concept, Rounds 23 and 24)
  if (C.tape) { const [tx0, edge, len] = C.tape; tape(g, { x: tx0 - TAPE_W / 2, y: edge === 'top' ? -20 : H - len + 20, w: TAPE_W, h: len }, C.tapeCol, 8999); snap('place-tape', out); }
  stock(g, C.stock, 8914);
  scan(g, 8915, { amount: 0.5 });
  snap('final', out);
  return out;
};

function hexRGB(h) { return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); }
// Snap every pixel to the nearest of the day's colours, then apply the colourway's swap (remap: from → to).
function snapPalette(c, cols, remap) {
  const P = cols.map(hexRGB), to = cols.map((h, i) => (remap[h] ? hexRGB(remap[h]) : P[i]));
  const id = c.g.getImageData(0, 0, c.width, c.height), d = id.data;
  for (let p = 0; p < d.length; p += 4) {
    if (!d[p + 3]) continue;
    let bi = 0, bd = 1e9;
    for (let i = 0; i < P.length; i++) { const q = P[i], v = (d[p] - q[0]) ** 2 + (d[p + 1] - q[1]) ** 2 + (d[p + 2] - q[2]) ** 2; if (v < bd) { bd = v; bi = i; } }
    d[p] = to[bi][0]; d[p + 1] = to[bi][1]; d[p + 2] = to[bi][2];
  }
  c.g.putImageData(id, 0, 0);
}
