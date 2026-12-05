// No. 064 · Concept 2 · "A diamond / in the rough" · MOVING (style day 3) · EDITORIAL (Round 41: all three sublines).
// Story in one line: the Botswana Star, one of the largest diamonds ever found, tours the world uncut, and then it will
//   be cut into smaller stones and sold off at auction.
// Everyday thing: the saying itself, and an auction catalogue page: a picture of the lot, numbered columns of notes.
// Visual idea (rough stone + the auction grid = its fate): one block of rough green stone sits square on the grid, in
//   one strong field of colour on a paper ground (Round 42), cut along the grid lines into six lots. On the still the
//   cuts are only hairlines you might miss; in motion the lots slide apart, one with a blue sold dot, and close again.
// Image: design-01 (Aleksandr Buynitskiy, a pile of jagged translucent green rocks), zoomed in to a few chunks and
//   thresholded into the dark: rough, faceted, uncut.
// Headline arrangement (re-set, Ben 5 Dec, STYLE Round 59: the type follows the focal point's alignment): C.align 'C'
//   (default): the stone box centred on the grid (columns 1 to 7) and the headline centred with it, an interlocked
//   block on the bottom margin; furniture and the three sublines spread across the full grid as four two-column
//   blocks on the top margin. C.align 'L': the box ranged left on the left margin (columns 0 to 6) and everything
//   else ranged left on that same edge, the last baseline on a doubled-grid line (C.baseGrid). Ben chose 'L' (5 Dec):
//   the subline blocks' uneven lengths look purposeful ranged left and unbalanced centred.
// Type: Crimson Text Bold, sentence case (the pairing swapped: the text face as the headline), tight leading and
//   tracking (tightened further on Ben's pick, 5 Dec: C.gap / C.minGap); Crimson Text small type.
// Finish and paper: foil-colour on smooth: a hot-foiled catalogue cover in one of the stone's greens, the stone flat
//   printed beside it.
// Motion (.motion.tpl.js; reworked Ben 5 Dec, Round 59: more dynamic, eased, overlapping): rest; the six lots break
//   away one after another (staggered, fast out and settling), lifting towards us as they part (rigid pieces: nothing
//   inside the still photo is faked into moving, Round 60); lot 02 lifts
//   furthest and its blue sold dot pops up to twice its size; at the same time the headline's first line lifts off the
//   second, a cut opening in the type. A beat; then the lots snap back in the reverse order, overshooting into each other by a
//   hair and settling, the dot shrinking, the lines closing.
// Mood check: cool, precise, a little bittersweet: a whole thing about to become parts.
const SETUP = async (C) => {
  const D = 'Crimson Text', T = 'Crimson Text', N = 6402;
  await fonts([`700 100px "${D}"`, `400 16px "${T}"`]);
  const rock = await media('media/2026-12-05/design-01-2160.jpg');
  seed(N);
  // the headline: an interlocked block on the bottom margin, ranged left
  const HS = inkSafe(['A diamond', 'in the rough'], { font: D, weight: 700, size: 240, gap: C.gap ?? 10, minGap: C.minGap ?? 6, word: 0.22 }, W - 2 * M, { finish: C.finish });
  const AL = C.align || 'C', side = AL === 'C' ? 'C' : 'L';
  const R0 = pinInterlock(canvas(), HS.lines, [side, side], 0, 8);
  // C.baseGrid (Ben, 5 Dec, Round 60, the ranged-left version): the last BASELINE on a line of the doubled grid (the
  // lowest one that keeps the descenders inside the bottom margin), not the descender on the margin, so the headline
  // lines up with the box and the small type on the grid; the descenders hang into the space below
  if (C.baseGrid) {
    const last = HS.lines[HS.lines.length - 1], base = (q) => q.base - q.box.y, desc = last.box.h - base(last);
    const bl = R0[R0.length - 1].y + base(last), k = Math.floor((H - M - desc - M) / ROW2), dy = M + k * ROW2 - bl;
    R0.forEach((r) => { r.y += dy; });
  }
  const headTop = Math.min(...R0.map((r) => r.y));
  const lineAt = (dst, i, dy) => { const r = R0[i], t = HS.lines[i]; return place(dst, t, { left: r.x, top: r.y + dy }); };

  // furniture and the three sublines on the top margin: four columns sharing one top line
  const tx = { font: T, size: 16, weight: 400, color: '#fff' }, small = canvas();
  // centred: each block centred on its own two columns (centres on the column 1, 3, 5 and 7 lines), symmetrical about
  // the sheet's centre line like the box and headline; left: each block ranged left on the column 0, 2, 4, 6 line
  const colX = (k) => (AL === 'C' ? M + COL * (2 * k + 1) : M + COL * 2 * k), sa = { ...tx, align: AL === 'C' ? 'center' : 'left' };
  block(small.g, ['(Daily Poster)', '(No. 064)', '(Saturday 5 December)', '(BBC News)'], colX(0), M, sa);
  const SUBS = ['The 1,098-carat Botswana Star formed over 100 miles beneath the surface and is among the largest diamonds known.',
    'The uncut stone will travel the world on tour before it is cut up and auctioned.',
    'Formed deep in the mantle, a gem of rare size will soon be cut into smaller stones.'];
  SUBS.forEach((s, i) => { const b = balance(s, { ...tx, minW: COL * 2 - 72, maxW: COL * 2 - 24, lines: [4, 4], strict: true }); block(small.g, b.lines, colX(i + 1), M, sa); });

  // the stone: columns 1 to 7, from the row-1 line down to the last row line clear of the headline
  const rows = Math.floor((headTop - 48 - M) / ROW) - 1, box = AL === 'C' ? cell(1, 1, 6, rows) : cell(0, 1, 6, rows);
  const src = boxed(rock, box, { crop: C.crop });
  const Lv = levels(src, 0.02, 0.98);
  const ink = inter(lumMask(Lv, 1 - pct(Lv, C.thr), { invert: true, blur: 1.4 }), rectMask(box));            // the crevices
  const half = cut(inter(lumMask(Lv, 1 - pct(Lv, C.thr2), { invert: true, blur: 1.4 }), rectMask(box)), ink);  // the shaded facets
  // six lots: three across, two down, cut on the grid lines
  const lots = [];
  for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) lots.push({ c, r, rect: { x: box.x + c * box.w / 3, y: box.y + r * box.h / 2, w: box.w / 3, h: box.h / 2 } });
  const HALF = tint(half, C.rockMid), INK = tint(ink, C.rock);
  // one lot at an offset (ox, oy), scaled s about its centre, the stone inside panned (px, py), the mid plate slipped (rx, ry)
  const piece = (g, q, ox, oy, s, px, py, rx, ry) => {
    const r = q.rect, cx = r.x + r.w / 2 + ox, cy = r.y + r.h / 2 + oy;
    g.save(); g.translate(cx, cy); g.scale(s, s); g.translate(-r.x - r.w / 2, -r.y - r.h / 2);
    g.beginPath(); g.rect(r.x, r.y, r.w, r.h); g.clip();
    g.fillStyle = C.field; g.fillRect(r.x, r.y, r.w, r.h);
    g.drawImage(HALF, px + rx, py + ry, W, H); g.drawImage(INK, px, py, W, H);
    g.restore();
  };
  const SOLD = 1;   // lot 02: the sold dot, on its top-right corner, a square of the grid's own step

  // the timeline (a 4 s loop): rest, break away (staggered), hold, snap back (reverse stagger, overshoot), rest
  const outOf = (t, i) => stagger(t, i, 0.3, 0.5, 0.024, ease.outExpo);
  const backOf = (t, i) => stagger(t, 5 - i, 0.64, 0.78, 0.02, ease.inOutCubic);
  // home a hair early: the lot runs 4% past home into its neighbours, then settles back (a click into place)
  const lotU = (t, i) => outOf(t, i) * (1 - backOf(t, i)) - 0.04 * Math.sin(Math.PI * clamp((t - (0.78 + (5 - i) * 0.02)) / 0.06));
  const pose = (t, q, i) => {
    const u = lotU(t, i), sold = i === SOLD;
    return { ox: (AL === 'C' ? (q.c - 1) * COL * 0.62 : q.c * COL * 0.4) * u,   // ranged left: the left column holds the margin, the others part to the right
       oy: (sold ? -ROW * 0.55 : (q.r - 0.5) * ROW * 0.7) * u, s: 1 + (sold ? 0.1 : 0.06) * u, u };
  };
  const splitU = (t) => seg(t, 0.33, 0.52, ease.inOutExpo) * (1 - seg(t, 0.66, 0.84, ease.inOutExpo));
  const dotS = (t) => 1 + seg(t, 0.42, 0.54, ease.outBack) * (1 - seg(t, 0.6, 0.68, ease.inOutCubic));

  return async (t) => {
    seed(N);
    const u = Math.max(...lots.map((q, i) => Math.abs(lotU(t, i))));
    const out = canvas(), g = out.g;
    g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
    snap('bg', out);
    if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, src); snap('place-stone', p); const q = canvas(); draw(q.g, out); const gr = canvas(); draw(gr.g, Lv); gr.g.globalCompositeOperation = 'saturation'; gr.g.fillStyle = '#000'; gr.g.fillRect(0, 0, W, H); draw(q.g, inter(gr, rectMask(box))); snap('step-thr-1', q); }
    lots.forEach((q, i) => {
      const p = pose(t, q, i), p2 = pose(Math.max(0, t - 1 / 48), q, i);        // velocity from the frame before
      const vx = p.ox - p2.ox, vy = p.oy - p2.oy;
      piece(g, q, p.ox, p.oy, p.s, 0, 0, 0, 0);   // rigid pieces: no faked movement inside the still (Round 60)
    });
    snap('step-thr-2', out);
    // the cuts: hairlines in the ground colour along the grid lines inside the stone (they open into gaps in motion)
    g.fillStyle = C.bg;
    if (u < 0.002) { [1, 2].forEach((k) => g.fillRect(box.x + k * box.w / 3 - 0.75, box.y, 1.5, box.h)); g.fillRect(box.x, box.y + box.h / 2 - 0.75, box.w, 1.5); }
    snap('shape-cuts', out);
    { const q = lots[SOLD], p = pose(t, q, SOLD), r = q.rect, sz = 16 * dotS(t), cx = r.x + r.w / 2 + p.ox, cy = r.y + r.h / 2 + p.oy;
      const dx = (r.x + r.w - 24 - (r.x + r.w / 2)) * p.s, dy = (r.y + 24 - (r.y + r.h / 2)) * p.s;   // the dot's centre on the lot's top-right, 24 in
      g.fillStyle = C.hl; g.fillRect(cx + dx - sz / 2, cy + dy - sz / 2, sz, sz); }
    snap('place-dot', out);
    draw(g, tint(small, C.text));
    snap('text-small', out);
    const su = splitU(t), head = canvas(), R = [lineAt(head, 0, -ROW * 0.3 * su), lineAt(head, 1, 0)];   // the first line lifts off the second, a cut opening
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
