// TEST tdxC · Concept 5 · DESCRIBED (ben-13) on brief 2026-12-01 (No. 060) · "a key / without a door_"
// grid: 32
// Composition: A pale lilac sheet divided into two columns and four rows by hairline rules, with a regular field of
//   small navy dots on the fine grid. In four of the cells, zigzagging down the sheet, one huge thin letter each in
//   Major Mono Display: a, k, e, y, so "a key" reads cell by cell; the k is the face's solid alternate, the one heavy
//   letter. The other cells are compartments of small text (furniture and two sublines). Along the bottom margin,
//   "without a door_" runs edge to edge in the same face, ending on a cursor. One dot of the grid, beside the k, is
//   the highlight.
// Description ben-13 (display drawn letters + typewriter mono): taken: one huge letter per cell of a ruled grid with
//   a regular dot field, alternating with compartments of small text. Changed: the letters are a real typeface
//   (Major Mono, Round 44: lowercase, hairline, open spacing, one solid alternate as an accent, a code cursor), not
//   hand-stretched strokes; the grid is 2 x 4, not 2 x 4 with text in the top band; the rest of the headline gets its
//   own edge-to-edge line.
// Type class: display mono, matched to the brief's Major Mono Display; Public Sans for the small type.
// Story: a theoretical method to break post-quantum encryption: a key, but no door it opens in practice.
// Everyday thing: a key, a grid of boxes like a keypad or a form.
// Visual idea (a key spelt out cell by cell on a lock's grid + "without a door" = the method with nothing to open).
// Image: none (type-only, Round 19).
// Finish and paper: crisp on smooth (keeps the hairline strokes at the specimen's weight). Mood: dry, cerebral, wry.
window.POSTER = async () => {
  const C = __CW__;
  seed(9501);
  const D = 'Major Mono Display', T = 'Public Sans';
  await fonts([`400 100px "${D}"`, `400 16px "${T}"`]);
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the bottom line: without a door_ edge to edge, open spacing (Round 44)
  const HS = inkSafe(['without a door_'], { font: D, weight: 400, size: 120, gap: C.gap ?? 150, minGap: 110, word: 0.7 }, W - 2 * M, { finish: C.finish });
  const head = canvas(); const Rl = pinInterlock(head, HS.lines, ['L'], 0, 8);
  console.log(HS.lines[0].text, Math.round(HS.lines[0].box.w), HS.size);

  // the grid: two columns, four rows above the line (row lines on the fine grid)
  const gridB = M + Math.floor((Rl[0].y - 40 - M) / GY32) * GY32, rowsH = (gridB - M) / 4, colW = (W - 2 * M) / 2;
  const cellR = (c, r) => ({ x: M + c * colW, y: M + r * rowsH, w: colW, h: rowsH });
  const ln = canvas(), lg = ln.g; lg.fillStyle = C.rule;
  lg.fillRect(W / 2 - 0.5, M, 1, gridB - M);
  for (let r = 1; r <= 4; r++) lg.fillRect(M, M + r * rowsH - 0.5, W - 2 * M, 1);
  lg.fillStyle = C.ink;
  let hlDot = null;
  for (let c = 0; c <= 32; c += 2) for (let r = 0; r <= 32; r += 2) {
    const x = M + c * GX32, y = M + r * GY32; if (y > gridB + 1) continue;
    lg.beginPath(); lg.arc(x, y, 2.4, 0, Math.PI * 2); lg.fill();
  }
  draw(g, ln);
  snap('shape-grid', out);

  // the letters, one per cell, zigzag: a (right, row 0), k (left, row 1), e (right, row 2), y (left, row 3)
  const letters = [['a', 1, 0], ['K', 0, 1], ['e', 1, 2], ['y', 0, 3]];
  const L = canvas();
  letters.forEach(([ch, c, r]) => {
    const cell = cellR(c, r); let t = setLine(ch, { font: D, size: 400 });
    const s = Math.min((cell.h - 2 * GY32) / t.box.h, (cell.w - 4 * GX32) / t.box.w) * 400; t = setLine(ch, { font: D, size: Math.floor(s / 8) * 8 });
    place(L, t, { cx: cell.x + cell.w / 2, cy: cell.y + cell.h / 2 });
  });
  // the highlight: the grid dot nearest the k's top right
  { const ck = cellR(0, 1); const x = M + Math.round((ck.x + ck.w - M) / (2 * GX32)) * 2 * GX32 - 2 * GX32, y = M + Math.round((ck.y + GY32 * 2 - M) / (2 * GY32)) * 2 * GY32; hlDot = [x, y]; }

  // small type in the empty cells: furniture (top left), sublines 1 and 2 (rows 1 and 2, the other side)
  const tx = { font: T, size: 16, weight: 400, lead: 1.15, color: C.text };
  const sm = canvas();
  const inCell = (c, r, lines) => { const cl = cellR(c, r); block(sm.g, lines, cl.x + 2 * GX32, cl.y + GY32, tx); };
  inCell(0, 0, ['(Daily Poster)', '(No. 060)', '(Tuesday 1 December)', '(Al Jazeera)']);
  inCell(1, 1, balance(C.sublines[0], { ...tx, minW: GX32 * 10, maxW: GX32 * 12, lines: [4, 5] }).lines);
  inCell(0, 2, balance(C.sublines[1], { ...tx, minW: GX32 * 10, maxW: GX32 * 12, lines: [4, 4] }).lines);
  inCell(1, 3, balance(C.sublines[2], { ...tx, minW: GX32 * 10, maxW: GX32 * 12, lines: [4, 5] }).lines);
  draw(g, sm);
  snap('text-small', out);
  window.__info = { size: HS.size, Rl, gridB, rowsH };

  const all = union(L, head);
  snapLines(tint(all, C.type), [Rl[0]]);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 9502, wear: 0.1 * k, spread: Math.min(0.85, 0.15 * k) });
    printHead(gg, all, C.type, C.finish, { bg: C.bg, seed: 9503 });
    gg.fillStyle = C.hl; gg.beginPath(); gg.arc(hlDot[0], hlDot[1], 7, 0, Math.PI * 2); gg.fill();
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 9504);
  snap('final', out);
  return out;
};
