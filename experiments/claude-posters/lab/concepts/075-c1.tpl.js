// No. 075 · Concept 1 · Mix (type + grid 32) · "Mind / over / mould" · PP Formula Narrow Bold, sentence case.
// grid: 32
// Composition: A creased off-white sheet, scanned. The top two thirds are one heavy black headline, Mind / over /
//   mould, stacked flush left in tight interlocking lines, mould running edge to edge. Three flat blocks of jade, their
//   edges stepped on the 32 grid like something that grows cell by cell, creep in from the right edge across the ends of
//   the words: never more than a third of a word, never its first letter. Where a block crosses a letter the letter
//   flips to the paper, so the word still reads through the growth. One letter the mould has swallowed, the d of Mind,
//   has been pulled out into a small ruled box on the block's edge, in rose. The lower third is plain creased paper:
//   the furniture and the brief's first subline sit there as two small blocks on the bottom margin.
// Story in one line: a single cell with no brain solves mazes, and scientists argue about whether that is intelligence.
// Everyday thing: mould spreading across something left out, a patch that grows a little further each day.
// Visual idea (mould + mind = the debate): the mould literally grows over the word Mind, cell by stepped cell, yet the
//   word still reads through it. Who is over whom is the question the story asks.
// Image: none; the growth is the image. A type-led sheet (Round 19), the subject carried by the stepped jade growth.
// Mix: TYPE (a type-led scanned one-sheet, the creased paper) + GRID 32 (the stepped pixel blocks through the headline
//   on the 32 grid, letters flipping where they cross).
// Moodboard: digest 2026-w51, Try this week 1, the pieced-together headline (the one move still untried this week).
// Type: PP Formula (Pangram Pangram), Narrow Bold. Its specimens set it in sentence case across six widths; the Narrow
//   width lets three heavy words fill two thirds of the sheet edge to edge (Neue Machina, tried first, was so wide that
//   the block filled only 40%). Small type in the brief's Be Vietnam Pro (Formula has no Text cut).
// Headline arrangement: one heavy block on the top margin, flush left, the lower third left open.
// Finish and paper: stamp on uncoated, creased and scanned: a rubber-stamped lab sheet that has been folded into a
//   pocket (the digest's stamped, printed and rescanned pieces); the bleed finish was tried first and printed streaky.
// Highlight: the pulled-out d.
// Mood check: curious and a little funny, not slimy or gross; clean paper keeps it light.
window.POSTER = async () => {
  const C = __CW__;
  seed(7511);
  const D = C.face, T = 'Be Vietnam Pro';
  await fonts([`400 200px "${D}"`, `400 16px "${T}"`, `500 16px "${T}"`]);
  const out = canvas(), g = out.g;
  g.fillStyle = C.paper; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the headline, flush left on the top margin, interlocked, mould edge to edge
  const HS = inkSafe(C.lines, { font: D, weight: 400, size: 300, gap: C.gap ?? 14, minGap: 6, word: 0.25 }, W - 2 * M, { finish: C.finish });
  const head = canvas(), R = pinInterlock(head, HS.lines, ['L', 'L', 'L'], 3, 4);
  console.log('head', HS.size, Math.round(HS.gap), JSON.stringify(R.map((r) => [r.x, r.y, r.w, r.h].map(Math.round))), 'ink', JSON.stringify(HS.ink));

  // the blocks: stepped on the 32 grid, bleeding off the right edge. Each block is a run of 32-grid rows; in every row
  // its left edge sits on a column line. Over a word it may cover at most the last third and never the first letter.
  const cx = (x) => (x - M) / GX32, cy = (y) => (y - M) / GY32;
  const blocks = canvas(); blocks.g.fillStyle = '#fff';
  const cells = [];
  for (const b of C.blocks) {
    const L = R[b.line];
    const minCol = Math.ceil(cx(L.x + L.w * (2 / 3)));           // never more than a third of the word
    b.rows.forEach((dc, j) => {
      const r = b.r0 + j;
      const rr = g32(0, r, 1, 1);
      const overWord = R.some((Q) => rr.y + rr.h > Q.y + 4 && rr.y < Q.y + Q.h - 4);
      let c0 = b.c0 + dc;
      if (overWord) { const q = R.find((Q) => rr.y + rr.h > Q.y + 4 && rr.y < Q.y + Q.h - 4); c0 = Math.max(c0, Math.ceil(cx(q.x + q.w * (2 / 3)))); }
      if (b.line === 0) c0 = Math.max(c0, minCol);
      const x = M + c0 * GX32; cells.push([c0, r]);
      blocks.g.fillRect(x, rr.y, W - x, rr.h + 0.5);
    });
  }
  draw(g, tint(blocks, C.block));
  snap('shape-blocks', out);

  // the pulled-out letter: a small ruled box on the edge of the block over Mind, the d inside it in rose
  const pb = g32(C.pull[0], C.pull[1], 2, 2);
  const pull = canvas(); pull.g.fillStyle = C.paper; pull.g.fillRect(pb.x, pb.y, pb.w, pb.h);
  pull.g.strokeStyle = C.type; pull.g.lineWidth = 1.5; pull.g.strokeRect(pb.x + 0.75, pb.y + 0.75, pb.w - 1.5, pb.h - 1.5);
  const dl = setLine(C.pullChar, { font: D, size: 64 });
  const dm = canvas(); place(dm, dl, { cx: pb.x + pb.w / 2, cy: pb.y + pb.h / 2 });
  draw(g, pull); draw(g, tint(dm, C.hl));
  snap('place-pulled', out);

  // small type in the open lower third: furniture and the brief's first subline, last baselines on the bottom margin
  const t = { font: T, size: 16, weight: 500, lead: 1.0, color: C.text };
  const sub = balance(C.subline, { ...t, minW: 200, maxW: 320, lines: [4, 4], strict: true });
  const fr = block(g, C.furniture, M, H - M, { ...t, anchor: 'bottom' });
  const sx = M + C.subCol * GX32;
  const sr = block(g, sub.lines, sx, H - M, { ...t, anchor: 'bottom' });
  console.log('small', JSON.stringify(sub.lines), Math.round(fr.w), Math.round(sr.x), Math.round(sr.w));
  snap('text-small', out);

  // the headline: off the blocks in the ink, over the blocks flipped to the paper
  const over = inter(head, blocks), off = cut(head, blocks);
  snapLines(tint(head, C.type), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 7512, bg: C.paper, wear: 0.1 * k, spread: Math.min(0.85, 0.2 * k) });
    printHead(gg, off, C.type, C.finish, { bg: C.paper, seed: 7513, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
    printHead(gg, over, C.paper, C.finish, { bg: C.block, seed: 7514, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 7515);
  crease(g, C.creases);
  scan(g, 7516, { amount: 0.8 });
  snap('final', out);
  window.__info = { size: HS.size, R, cells };
  return out;
};

// Fold lines in a sheet that was folded and opened again: along each line a soft ridge, lighter on one side and darker
// on the other, laid on as luminance (soft-light) so the palette holds. creases: [[x0, y0, x1, y1], ...].
function crease(g, creases) {
  for (const [i, [x0, y0, x1, y1]] of creases.entries()) {
    const c = canvas(), cg = c.g, len = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0);
    cg.translate(x0, y0); cg.rotate(a);
    const gr = cg.createLinearGradient(0, -14, 0, 14);
    gr.addColorStop(0, 'rgba(128,128,128,0)'); gr.addColorStop(0.45, 'rgba(238,238,238,0.9)'); gr.addColorStop(0.5, 'rgba(70,70,70,0.9)');
    gr.addColorStop(0.62, 'rgba(110,110,110,0.5)'); gr.addColorStop(1, 'rgba(128,128,128,0)');
    cg.fillStyle = gr; cg.fillRect(-10, -14, len + 20, 28);
    draw(g, c, 'soft-light', 0.55 + 0.1 * i);
  }
}
