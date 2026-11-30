// No. 059 · Concept (moving) 4 · EDITORIAL (Round 41) · all three of the brief's headlines in Familjen Grotesk Medium, sentence
// case, at two sizes: ours ("Patience / beneath our feet") bigger on the row-1 line, the other two small and ghosted,
// stepping one column at a time under it; all three sublines set as three columns of text stepping across the grid,
// like an editorial page. About 60% of the sheet is clean flat colour.
// Story: a stone on Leith Hill records Darwin's patient study of earthworms moving the soil.
// Everyday thing: a rocky hillside, the kind of ground Darwin dug into.
// Visual idea (three ways to tell it + one plate = a page from a naturalist's notebook): the three headlines and three
//   sublines read as one quiet page of notes; one plate below them, the Met's 1850s photograph of a rocky hillside,
//   smooth and toned, sits in a box from the column-2 line to the right margin. A small lime square marks the headline
//   being read.
// Image: image-05 (The Met, [Rocky Hillside], 1850s), smooth toned in a grid box. No drawn worms.
// Finish and paper: copy (photocopy) on photocopy: a page of notes run off on the office copier.
// Moving: the reading moves. At rest ours is lit and the lime square sits beside it; then the light steps down to the
//   second headline, then the third (each lit in turn while the others ghost), the square stepping with it, and back.
// Mood check: quiet, studious, a little dry; the clean space keeps it calm.
// Render: FRAMES=48 K=1 node render.mjs posters/<name>.js, then python3 motion.py <name>. Seeds reset every frame.
const SETUP = async (C) => {
  const D = 'Familjen Grotesk', T = 'Newsreader';
  await fonts([`500 100px "${D}"`, `400 16px "${T}"`]);
  const hill = await media('media/2026-11-30/image-05-2160.jpg');
  seed(5941);
  const ink = { preset: 'copy', wear: 0.35, spread: 0.3 };
  const big = inkSafe(['Patience', 'beneath our feet'], { font: D, weight: 500, size: 120, gap: 16, minGap: 8, word: 0.24 }, COL * 7 - 8, ink);
  const sm = inkSafe(['Worms moved the earth', 'A slow proof in stone'], { font: D, weight: 500, size: 48, gap: 18, minGap: 10, word: 0.26 }, COL * 5, ink);
  const base = (q) => q.base - q.box.y;
  const capOf = (o) => { const t = setOptical('H', o); return t.base - t.box.y; };
  const yH = M + ROW;                                             // ours: first cap height on the row-1 line
  const P1 = interlockPitch(big.lines[0], 'L', big.lines[1], 'L', 10);
  const L = [], add = (t, x, capTop, capH) => { const c = canvas(); const r = place(c, t, { left: x, top: capTop + capH - base(t) }); L.push({ c, r }); };
  const cb = capOf(big.o), cs = capOf(sm.o);
  add(big.lines[0], M, yH, cb);
  add(big.lines[1], M, yH + P1, cb);
  const yS = yH + P1 + cb + 40;
  add(sm.lines[0], M + COL, yS, cs);
  add(sm.lines[1], M + COL * 2, yS + cs * 1.5, cs);
  const groups = [[0, 1], [2], [3]];                               // which layers belong to which headline
  // the three sublines as three columns, stepping: cap heights on the row-3 line, columns from the column 2, 4, 6 lines
  const t0 = { font: T, size: 16, weight: 400, lead: 1.1, color: '#fff' };
  const subs = ['On a Surrey hilltop, one overlooked stone still marks a great naturalist’s study of the humblest creatures.',
    'A hidden stone on Leith Hill in Surrey helped Charles Darwin prove his theory about earthworms.',
    'Darwin turned to quiet, patient observation of soil to understand what earthworms do to the ground.'];
  const small = canvas(), yC = M + ROW * 3;
  subs.forEach((s, i) => { const b = balance(s, { ...t0, minW: 180, maxW: COL * 2 - 16, lines: [5, 5], strict: true }); block(small.g, b.lines, M + COL * (2 + 2 * i), yC + i * 16 * 1.1, t0); });
  block(small.g, ['(Daily Poster)', '(No. 059)', '(Monday 30 November)', '(BBC News)'], M, yC, t0);
  // the plate: column 2 to the right margin, row 5 to the bottom margin
  const box = { x: M + COL * 2, y: M + ROW * 5, w: COL * 6, h: H - M - (M + ROW * 5) };
  const plate = tone(levels(boxed(hill, box, { crop: [0.05, 0.2, 0.9, 0.7] }), 0.02, 0.98), C.tones);
  const lab = canvas(); block(lab.g, ['(01)'], M, box.y, t0);
  const mark = (k) => { const r = L[groups[k][0]].r; return [r.x + r.w + 24, r.y + r.h / 2]; };   // just after the headline's first line

  return async (t) => {
    seed(5941);
    const lit = t < 0.5 ? 0 : t < 0.64 ? 1 : t < 0.78 ? 2 : 0;    // which headline is being read this frame
    const out = canvas(), g = out.g;
    g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
    snap('bg', out);
    g.fillStyle = C.boxBg; g.fillRect(box.x, box.y, box.w, box.h);
    snap('shape-box', out);
    if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, boxed(hill, box, { crop: [0.05, 0.2, 0.9, 0.7] })); snap('place-plate', p); }
    draw(g, plate);
    snap('step-tone-1', out);
    draw(g, tint(small, C.text)); draw(g, tint(lab, C.text));
    snap('text-columns', out);
    const [mx, my] = mark(lit);
    g.fillStyle = C.hl; g.fillRect(mx, my - 8, 16, 16);   // the lime square beside the headline being read
    snap('place-mark', out);
    const strong = canvas(), ghost = canvas();
    groups.forEach((gr, k) => gr.forEach((i) => draw((k === lit ? strong : ghost).g, L[i].c)));
    snapLines(union(tint(strong, C.type), tint(ghost, C.ghost)), L.map((q) => q.r));
    const pr = (gg, kk) => {
      printAll(gg, C, { seed: 594, boxes: [box], wear: 0.35 * kk, spread: Math.min(0.85, 0.4 * kk) });
      printHead(gg, ghost, C.ghost, C.finish, { bg: C.bg, seed: 95, wear: sm.ink.wear * kk, spread: Math.min(0.85, sm.ink.spread * kk) });
      printHead(gg, strong, C.type, C.finish, { bg: C.bg, seed: 94, wear: big.ink.wear * kk, spread: Math.min(0.85, big.ink.spread * kk) });
    };
    inkTrials(out, pr);
    pr(g, 1);
    snap('printed', out);
    stock(g, C.stock, 594);
    snap('final', out);
    return out;
  };
};
window.MOTION = async () => SETUP(__CW__);
