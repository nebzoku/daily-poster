// grid: 32
// TEST (moodboard-led, STYLE Round 82) · brief No. 065 (6 Dec, Scottish cashmere goats) · "The softest / comeback"
// Style: grid 32 (tiled), on the 32 x 32 grid.
// Moodboard move (2026-w50, Layout and grid): "Tall narrow cells, a few left flat".
// Composition: A pale green sheet. The top third is clean paper holding the headline, The softest / comeback in Sprat
//   Regular sentence case, The softest edge to edge on the top margin and comeback stepped to the right edge under it,
//   tight. Below, the sheet is cut into staggered rows of tall narrow cells, three 32-grid columns wide and six rows tall,
//   each row shifted one column from the last, the cells separated by thin paper gutters. Through them shows one
//   photograph of three white goats on a rock, the cells printed solid in the dark ink with the white goats knocked out to the paper, so the herd reads across the cells. Two
//   pairs of cells are left flat paper and carry the furniture and the subline; one cell is the blue highlight.
// Story: goats on an Angus farm are reviving cashmere grown in Scotland.
// Image: design-02 (three white goats on a rocky cliff): the herd is the comeback.
// Two colours: the pale green ground and the dark green ink; one blue cell.
// Finish and paper: stamp on uncoated.
// Mood: gentle, crafted, hopeful.
window.POSTER = async () => {
  const C = __CW__;
  seed(9301);
  const D = 'Sprat', T = 'Epilogue';
  await fonts([`400 100px "${D}"`, `400 16px "${T}"`]);
  const pic = await media('media/2026-12-06/design-02-2160.jpg');
  const out = canvas(), g = out.g;
  g.fillStyle = C.paper; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // headline: The softest edge to edge on the top margin, comeback under it ranged right, one interlocked pitch
  const HS = inkSafe(['The softest', 'comeback'], { font: D, weight: 400, size: 200, gap: 6, minGap: 4, word: 0.2 }, W - 2 * M, { finish: C.finish });
  const head = canvas(), L = HS.lines;
  const base = (t) => t.base - t.box.y, pitch = interlockPitch(L[0], 'L', L[1], 'R', 6);
  const R = [place(head, L[0], { left: M, top: M }), null];
  R[1] = place(head, L[1], { right: W - M, top: M + base(L[0]) + pitch - base(L[1]) });
  console.log(HS.size, L.map((l) => Math.round(l.box.w)), Math.round(R[1].y + R[1].h));

  // the cells: from the 32-grid row under the headline to the bottom margin, rows of 6, cells 2 wide with 1-col gaps?
  // no: cells 2 wide, butted, with a 4 px paper gutter; each row shifted one column
  const r0 = Math.ceil((R[1].y + R[1].h + 40 - M) / GY32), rowsH = 6, gut = 4;
  const cells = [];
  for (let r = r0, k = 0; r + rowsH <= 32; r += rowsH, k++) {
    for (let c = (k % 2) ? -1 : 0; c < 32; c += 3) {
      const a = Math.max(0, c), b = Math.min(32, c + 3); if (b - a < 1) continue;
      cells.push({ ...g32(a, r, b - a, rowsH), key: `${a},${r}` });
    }
  }
  const lastRow = cells.filter((q) => q.y === Math.max(...cells.map((z) => z.y)));
  const firstRow = cells.filter((q) => q.y === Math.min(...cells.map((z) => z.y)));
  // two neighbouring cells left flat for the furniture, two for the subline (a narrow cell is too small for type)
  const flat = new Set([firstRow[0].key, firstRow[1].key, firstRow[firstRow.length - 3].key, firstRow[firstRow.length - 2].key]);
  const blue = lastRow[Math.floor(lastRow.length / 2) + 2].key;
  const reg = { x: M, y: M + r0 * GY32, w: W - 2 * M, h: H - M - (M + r0 * GY32) };
  const src = boxed(pic, reg, { crop: C.crop });
  const goats = lumMask(levels(src, 0.03, 0.97), C.t ?? 0.78, { soft: 0.01 });   // the white goats
  const ink = canvas(); ink.g.fillStyle = '#fff';
  const mask = canvas(); mask.g.fillStyle = '#fff';
  cells.forEach((q) => { if (!flat.has(q.key) && q.key !== blue) mask.g.fillRect(q.x + gut / 2, q.y + gut / 2, q.w - gut, q.h - gut); });
  draw(ink.g, cut(mask, goats));
  draw(g, tint(ink, C.ink));
  const bq = cells.find((q) => q.key === blue); g.fillStyle = C.hl; g.fillRect(bq.x + gut / 2, bq.y + gut / 2, bq.w - gut, bq.h - gut);
  snap('place-cells', out);

  // small type in the two flat cells, 4 lines each, ranged left on the cell's edge, from its top
  const tx = { font: T, size: 16, weight: 400, lead: 1.15 };
  const fl = cells.filter((q) => flat.has(q.key));
  const fq = [{ x: fl[0].x, y: fl[0].y, w: fl[1].x + fl[1].w - fl[0].x }, { x: fl[2].x, y: fl[2].y, w: fl[3].x + fl[3].w - fl[2].x }];
  const sm = canvas();
  const furn = ['(Daily Poster)', '(No. 065)', '(Sunday 6 December)', '(BBC News)'];
  block(sm.g, furn, fq[0].x + 6, fq[0].y + 10, { ...tx });
  const sub = balance(C.sublines[0], { ...tx, minW: 120, maxW: fq[1].w - 12, lines: [4, 7] });
  block(sm.g, sub.lines, fq[1].x + 6, fq[1].y + 10, { ...tx });
  window.__info = { sub: sub.lines, cw: fq[1].w };
  draw(g, tint(sm, C.ink));
  snap('text-small', out);

  snapLines(tint(head, C.ink), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 9302, wear: 0.14 * k, spread: Math.min(0.85, 0.25 * k), bg: C.paper });
    printHead(gg, head, C.ink, C.finish, { bg: C.paper, seed: 9303, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 9304);
  snap('final', out);
  return out;
};
