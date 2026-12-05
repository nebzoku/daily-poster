// No. 064 · Concept 2 · "A diamond / in the rough" · MOVING (style day 3) · EDITORIAL (Round 41: all three sublines).
// Story in one line: the Botswana Star, one of the largest diamonds ever found, tours the world uncut, and then it will
//   be cut into smaller stones and sold off at auction.
// Everyday thing: the saying itself, and an auction catalogue page: a picture of the lot, numbered columns of notes.
// Visual idea (rough stone + the auction grid = its fate): one block of rough green stone sits square on the grid, in
//   one strong field of colour on a paper ground (Round 42), cut along the grid lines into six lots. On the still the
//   cuts are only hairlines you might miss; in motion the lots slide apart, one with a blue sold dot, and close again.
// Image: design-01 (Aleksandr Buynitskiy, a pile of jagged translucent green rocks), zoomed in to a few chunks and
//   thresholded into the dark: rough, faceted, uncut.
// Headline arrangement: one interlocked block on the bottom margin, ranged left, "in the rough" edge to edge. The page
//   above it is editorial: furniture and the brief's three sublines as four text columns on the top margin.
// Type: Crimson Text Bold, sentence case (the pairing swapped: the text face as the headline), tight leading and
//   tracking; Crimson Text small type.
// Finish and paper: foil-colour on smooth: a hot-foiled catalogue cover in one of the stone's greens, the stone flat
//   printed beside it.
// Motion (.motion.tpl.js): the lots part. Rest on the finished poster, then the six pieces slide apart along the grid
//   (half a column, a quarter row), the sold dot riding on lot 02, a beat held, and they close back into one stone.
// Mood check: cool, precise, a little bittersweet: a whole thing about to become parts.
const SETUP = async (C) => {
  const D = 'Crimson Text', T = 'Crimson Text', N = 6402;
  await fonts([`700 100px "${D}"`, `400 16px "${T}"`]);
  const rock = await media('media/2026-12-05/design-01-2160.jpg');
  seed(N);
  // the headline: an interlocked block on the bottom margin, ranged left
  const HS = inkSafe(['A diamond', 'in the rough'], { font: D, weight: 700, size: 240, gap: 10, minGap: 6, word: 0.22 }, W - 2 * M, { finish: C.finish });
  const head = canvas(), R = pinInterlock(head, HS.lines, ['L', 'L'], 0, 8);
  const headTop = Math.min(...R.map((r) => r.y));

  // furniture and the three sublines on the top margin: four columns sharing one top line
  const tx = { font: T, size: 16, weight: 400, color: '#fff' }, small = canvas();
  block(small.g, ['(Daily Poster)', '(No. 064)', '(Saturday 5 December)', '(BBC News)'], M, M, tx);
  const SUBS = ['The 1,098-carat Botswana Star formed over 100 miles beneath the surface and is among the largest diamonds known.',
    'The uncut stone will travel the world on tour before it is cut up and auctioned.',
    'Formed deep in the mantle, a gem of rare size will soon be cut into smaller stones.'];
  SUBS.forEach((s, i) => { const b = balance(s, { ...tx, minW: 140, maxW: COL * 2 - 24, lines: [4, 4], strict: true }); block(small.g, b.lines, M + COL * (2 + 2 * i), M, tx); });

  // the stone: columns 1 to 7, from the row-1 line down to the last row line clear of the headline
  const rows = Math.floor((headTop - 48 - M) / ROW) - 1, box = cell(1, 1, 6, rows);
  const src = boxed(rock, box, { crop: C.crop });
  const Lv = levels(src, 0.02, 0.98);
  const ink = inter(lumMask(Lv, 1 - pct(Lv, C.thr), { invert: true, blur: 1.4 }), rectMask(box));            // the crevices
  const half = cut(inter(lumMask(Lv, 1 - pct(Lv, C.thr2), { invert: true, blur: 1.4 }), rectMask(box)), ink);  // the shaded facets
  // six lots: three across, two down, cut on the grid lines
  const lots = [];
  for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) lots.push({ c, r, rect: { x: box.x + c * box.w / 3, y: box.y + r * box.h / 2, w: box.w / 3, h: box.h / 2 } });
  const piece = (q) => { const f = canvas(); f.g.fillStyle = C.field; f.g.fillRect(q.rect.x, q.rect.y, q.rect.w, q.rect.h); draw(f.g, tint(inter(half, rectMask(q.rect)), C.rockMid)); draw(f.g, tint(inter(ink, rectMask(q.rect)), C.rock)); return f; };
  const P = lots.map(piece);
  const SOLD = 1;   // lot 02: the sold dot, on its top-right corner, a square of the grid's own step

  return async (t) => {
    seed(N);
    const u = t < 0.4 ? 0 : t < 0.6 ? smooth(0.4, 0.6, t) : t < 0.72 ? 1 : 1 - smooth(0.72, 0.96, t);
    const dx = COL / 2 * u, dy = ROW / 4 * u, off = (q) => [(q.c - 1) * dx, (q.r - 0.5) * 2 * dy];
    const out = canvas(), g = out.g;
    g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
    snap('bg', out);
    if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, src); snap('place-stone', p); const q = canvas(); draw(q.g, out); const gr = canvas(); draw(gr.g, Lv); gr.g.globalCompositeOperation = 'saturation'; gr.g.fillStyle = '#000'; gr.g.fillRect(0, 0, W, H); draw(q.g, inter(gr, rectMask(box))); snap('step-thr-1', q); }
    lots.forEach((q, i) => { const [ox, oy] = off(q); g.save(); g.translate(ox, oy); draw(g, P[i]); g.restore(); });
    snap('step-thr-2', out);
    // the cuts: hairlines in the ground colour along the grid lines inside the stone (they open into gaps in motion)
    g.fillStyle = C.bg;
    if (!u) { [1, 2].forEach((k) => g.fillRect(box.x + k * box.w / 3 - 0.75, box.y, 1.5, box.h)); g.fillRect(box.x, box.y + box.h / 2 - 0.75, box.w, 1.5); }
    snap('shape-cuts', out);
    { const q = lots[SOLD], [ox, oy] = off(q); g.fillStyle = C.hl; g.fillRect(q.rect.x + q.rect.w - 32 + ox, q.rect.y + 16 + oy, 16, 16); }
    snap('place-dot', out);
    draw(g, tint(small, C.text));
    snap('text-small', out);
    snapLines(tint(head, C.type), R);
    const pr = (gg, kk) => {
      printAll(gg, C, { seed: 642, wear: 0.3 * kk, spread: 0.4 * kk });
      printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: 66 });
    };
    inkTrials(out, pr);
    pr(g, 1);
    snap('printed', out);
    stock(g, C.stock, 642);
    snap('final', out);
    return out;
  };
};
window.POSTER = async () => (await SETUP(__CW__))(0);
