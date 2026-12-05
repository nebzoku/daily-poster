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
//   else ranged left on that same edge, the last baseline on the bottom margin (C.baseMargin). Ben chose 'L' (5 Dec):
//   the subline blocks' uneven lengths look purposeful ranged left and unbalanced centred.
// Type: Crimson Text Bold, sentence case (the pairing swapped: the text face as the headline), tight leading and
//   tracking (tightened further on Ben's pick, 5 Dec: C.gap / C.minGap); Crimson Text small type.
// Finish and paper: foil-colour on smooth: a hot-foiled catalogue cover in one of the stone's greens, the stone flat
//   printed beside it.
// Motion (.motion.tpl.js; reworked Ben 5 Dec, Round 59: more dynamic, eased, overlapping): rest; the six lots break
//   away one after another (staggered, fast out and settling), lifting towards us as they part (rigid pieces: nothing
//   inside the still photo is faked into moving, Round 60); lot 02 lifts
//   (now, Ben 5 Dec: they burst much further, bleeding off the edges, at different depths, difference with the type:
//   see the timeline below); the headline holds still (Ben: it doesn't need to move). A beat; then the lots snap back in the reverse order, overshooting into each other by a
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
  // C.baseMargin (Ben, 5 Dec, Round 60): the last BASELINE on the bottom margin, not the descender, so the headline
  // sits on the same line as everything else; the descender of the g runs on past the margin and off the sheet
  if (C.baseMargin) {
    const last = HS.lines[HS.lines.length - 1], base = (q) => q.base - q.box.y;
    const dy = H - M - (R0[R0.length - 1].y + base(last));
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
    // the cut: each lot carries its own half of the hairline on its inner edges, so the lines are there at rest, in
    // flight and on landing (Ben, 5 Dec: drawn only at rest, they blinked in a frame late, like a glitch)
    g.fillStyle = C.bg;
    if (q.c > 0) g.fillRect(r.x, r.y, 0.75, r.h);
    if (q.c < 2) g.fillRect(r.x + r.w - 0.75, r.y, 0.75, r.h);
    if (q.r === 0) g.fillRect(r.x, r.y + r.h - 0.75, r.w, 0.75);
    if (q.r === 1) g.fillRect(r.x, r.y, r.w, 0.75);
    g.restore();
  };
  const SOLD = 1;   // lot 02: the sold dot, on its top-right corner, a square of the grid's own step

  // the timeline (a 4 s loop; Ben, 5 Dec: open much further, bleeding off the edges, with z movement and a difference
  // overlay with the type): rest; the lots burst out one after another to far-flung places, some off the sheet's
  // edges, some coming towards us (scaling up), some going away (scaling down), still drifting in depth while out;
  // they fly back in reverse order and land exactly home, no overshoot. Where a lot crosses the headline or the small type, the type flips
  // to the paper colour; where two lots overlap, they cancel to the paper (a difference look kept in the palette).
  // target per lot: [dx, dy, scale]
  const FAR = AL === 'C'
    ? [[-300, -260, 1.35], [0, -150, 0.78], [300, -230, 1.3], [-280, 380, 1.3], [60, 300, 0.74], [320, 420, 1.45]]
    : [[-170, -260, 1.35], [40, -130, 0.78], [420, -160, 1.25], [-120, 430, 1.3], [170, 270, 0.74], [400, 390, 1.45]];
  const outOf = (t, i) => stagger(t, [0, 3, 1, 4, 2, 5][i], 0.24, 0.44, 0.022, ease.outExpo);
  const backOf = (t, i) => stagger(t, [5, 2, 4, 1, 3, 0][i], 0.64, 0.8, 0.02, ease.inOutExpo);
  const lotU = (t, i) => outOf(t, i) * (1 - backOf(t, i));
  const drift = (t) => seg(t, 0.4, 0.66, ease.inOutCubic) * (1 - seg(t, 0.64, 0.8, ease.inOutCubic));   // depth keeps going while they're out
  const click = () => 0;   // no overshoot on the way home: the lots land exactly in place (Ben, 5 Dec: the wobble looked untidy)
  const pose = (t, q, i) => {
    const u = lotU(t, i), [dx, dy, sc] = FAR[i], z = sc + (sc - 1) * 0.25 * drift(t);   // drifting further along its own depth
    return { ox: dx * u + click(t, i) * (q.c - 1) * COL, oy: dy * u + click(t, i) * (q.r - 0.5) * ROW, s: 1 + (z - 1) * u, u };
  };
  const lotMask = (q, p) => { const m = canvas(), r = q.rect; m.g.translate(r.x + r.w / 2 + p.ox, r.y + r.h / 2 + p.oy); m.g.scale(p.s, p.s); m.g.fillStyle = '#fff'; m.g.fillRect(-r.w / 2, -r.h / 2, r.w, r.h); return m; };
  const dotS = (t) => 1 + seg(t, 0.36, 0.48, ease.outBack) * (1 - seg(t, 0.6, 0.68, ease.inOutCubic));

  return async (t) => {
    seed(N);
    const u = Math.max(...lots.map((q, i) => Math.abs(lotU(t, i))));
    const out = canvas(), g = out.g;
    g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
    snap('bg', out);
    if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, src); snap('place-stone', p); const q = canvas(); draw(q.g, out); const gr = canvas(); draw(gr.g, Lv); gr.g.globalCompositeOperation = 'saturation'; gr.g.fillStyle = '#000'; gr.g.fillRect(0, 0, W, H); draw(q.g, inter(gr, rectMask(box))); snap('step-thr-1', q); }
    const poses = lots.map((q, i) => pose(t, q, i));
    const order = lots.map((_, i) => i).sort((i, j) => poses[i].s - poses[j].s);   // far ones first, near ones on top
    order.forEach((i) => piece(g, lots[i], poses[i].ox, poses[i].oy, poses[i].s, 0, 0, 0, 0));   // rigid pieces (Round 60)
    // the difference: where two lots overlap they cancel to the paper
    let lotsM = null, overlap = null;
    if (u > 0.002) {
      const ms = lots.map((q, i) => lotMask(q, poses[i]));
      overlap = union(...ms.flatMap((m, i) => ms.slice(i + 1).map((n) => inter(m, n))));
      lotsM = cut(union(...ms), overlap);
      draw(g, tint(overlap, C.bg));
    }
    snap('step-thr-2', out);
    // the cuts: hairlines in the ground colour along the grid lines inside the stone, drawn with each lot (piece())
    snap('shape-cuts', out);
    { const q = lots[SOLD], p = poses[SOLD], r = q.rect, sz = 16 * dotS(t), cx = r.x + r.w / 2 + p.ox, cy = r.y + r.h / 2 + p.oy;
      const dx = (r.x + r.w - 24 - (r.x + r.w / 2)) * p.s, dy = (r.y + 24 - (r.y + r.h / 2)) * p.s;   // the dot's centre on the lot's top-right, 24 in
      g.fillStyle = C.hl; g.fillRect(cx + dx - sz / 2, cy + dy - sz / 2, sz, sz); }
    snap('place-dot', out);
    if (lotsM) { draw(g, tint(cut(small, lotsM), C.text)); draw(g, tint(inter(small, lotsM), C.bg)); } else draw(g, tint(small, C.text));
    snap('text-small', out);
    const head = canvas(), R = [lineAt(head, 0, 0), lineAt(head, 1, 0)];   // the headline holds still (Ben, 5 Dec: the type doesn't need to move)
    const headOn = lotsM ? inter(head, lotsM) : null, headOff = lotsM ? cut(head, lotsM) : head;   // over a lot it flips to the paper
    snapLines(tint(head, C.type), R);
    const pr = (gg, kk) => {
      printAll(gg, C, { seed: 642, wear: 0.3 * kk, spread: 0.4 * kk });
      printHead(gg, headOff, C.type, C.finish, { bg: C.bg, seed: 66 });
      if (headOn) printHead(gg, headOn, C.bg, C.finish, { bg: C.field, seed: 67 });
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
