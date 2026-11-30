// No. 059 · Concept (moving) 4 · EDITORIAL (Round 41) · all three of the brief's headlines in Familjen Grotesk Medium, sentence
// case, at ONE size, the hierarchy by colour alone (ours, "Patience beneath our feet", in the strong colour, the other
// two ghosted). They step purposefully: one column across and two grid rows down each time (cap heights on the row 1,
// 3 and 5 lines), travelling down the sheet and onto the plate. Only our subline, beside the furniture on the top
// margin (same top line). About a third of the sheet is clean flat colour.
// Story: a stone on Leith Hill records Darwin's patient study of earthworms moving the soil.
// Everyday thing: a rocky hillside, the kind of ground Darwin dug into.
// Visual idea (three ways to tell it + one plate = a page from a naturalist's notebook): the brief's three headlines
//   walk down the page like notes, onto the Met's 1850s photograph of a rocky hillside, printed dark and quiet so the
//   type reads over it. A small lime square marks ours.
// Image: image-05 (The Met, [Rocky Hillside], 1850s), smooth toned, low contrast, in a grid box. No drawn worms.
// Finish and paper: copy (photocopy) on photocopy: a page of notes run off on the office copier.
// Moving: the reading moves. At rest ours is lit; then the light steps down to the second headline and the third and
//   back up through the second to ours, like a boomerang (each in turn in the strong colour, the lime square beside it), while the hillside photograph in
//   the plate drifts slowly down and back, so the ground moves too.
// Mood check: quiet, studious, a little dry.
// Render: FRAMES=48 K=1 node render.mjs posters/<name>.js, then python3 motion.py <name>. Seeds reset every frame.
const SETUP = async (C) => {
  const D = 'Familjen Grotesk', T = 'Newsreader';
  await fonts([`500 100px "${D}"`, `400 16px "${T}"`]);
  const hill = await media('media/2026-11-30/image-05-2160.jpg');
  seed(5941);
  // one size for all three: the longest, from the column-2 line, ends on the right margin
  const TX = ['Patience beneath our feet', 'Worms moved the earth', 'A slow proof in stone'];
  const HS = inkSafe(TX, { font: D, weight: 500, size: 72, gap: 16, minGap: 8, word: 0.26 }, W - M - (M + COL * 2), { preset: 'copy', wear: 0.35, spread: 0.3 });
  const base = (q) => q.base - q.box.y, capH = (() => { const t = setOptical('H', HS.o); return t.base - t.box.y; })();
  const L = TX.map((_, i) => { const c = canvas(), t = HS.lines[i], bl = M + ROW * (1 + 2 * i) + capH; const r = place(c, t, { left: M + COL * i, top: bl - base(t) }); return { c, r, bl }; });   // bl: the baseline
  // furniture and our subline share the top margin
  const t0 = { font: T, size: 16, weight: 400, lead: 1.1, color: '#fff' };
  const sub = balance('On a Surrey hilltop, one overlooked stone still marks a great naturalist’s study of the humblest creatures.', { ...t0, minW: 200, maxW: COL * 3, lines: [4, 4], strict: true });
  const small = canvas();
  block(small.g, ['(Daily Poster)', '(No. 059)', '(Monday 30 November)', '(BBC News)'], M, M, t0);
  block(small.g, sub.lines, M + COL * 4, M, t0);
  // the plate: column 1 to the right margin, row 4 to the bottom margin, dark and quiet so the headlines read on it
  const box = { x: M + COL, y: M + ROW * 4, w: COL * 7, h: ROW * 4 };
  const plateAt = (dy) => boxed(hill, box, { crop: [0.1, 0.15 + dy, 0.8, 0.7] }), src = plateAt(0);
  const plate0 = tone(levels(src, 0.02, 0.98), C.tones);
  const lab = canvas(); block(lab.g, ['(01)'], M, box.y, t0);

  return async (t) => {
    seed(5941);
    // moving: the reading steps down the three headlines (each lit in turn, the lime square with it) and back to ours,
    // while the plate's photograph drifts slowly down the hillside and back (the ground moves too, Round 41)
    const lit = t < 0.45 ? 0 : t < 0.58 ? 1 : t < 0.71 ? 2 : t < 0.84 ? 1 : 0,   // a boomerang: out through every step and back
      u = smooth(0.45, 1, t);
    const plate = u ? tone(levels(plateAt(0.08 * Math.sin(Math.PI * u)), 0.02, 0.98), C.tones) : plate0;
    const strong = L[lit].c, ghost = union(...L.filter((_, i) => i !== lit).map((q) => q.c));
    const out = canvas(), g = out.g;
    g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
    snap('bg', out);
    g.fillStyle = C.boxBg; g.fillRect(box.x, box.y, box.w, box.h);
    snap('shape-box', out);
    if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, src); snap('place-plate', p); }
    draw(g, plate);
    snap('step-tone-1', out);
    draw(g, tint(small, C.text)); draw(g, tint(lab, C.text));
    snap('text-small', out);
    g.fillStyle = C.hl; g.fillRect(L[lit].r.x + L[lit].r.w + 24, L[lit].bl - 16, 16, 16);   // the lime square sits on the lit headline's baseline (not its ink bottom: the p of proof)
    snap('place-mark', out);
    snapLines(union(tint(strong, C.type), tint(ghost, C.ghost)), L.map((q) => q.r));
    const pr = (gg, kk) => {
      printAll(gg, C, { seed: 594, boxes: [box], wear: 0.35 * kk, spread: Math.min(0.85, 0.4 * kk) });
      printHead(gg, ghost, C.ghost, C.finish, { bg: C.bg, seed: 95, wear: HS.ink.wear * kk, spread: Math.min(0.85, HS.ink.spread * kk) });
      printHead(gg, strong, C.type, C.finish, { bg: C.bg, seed: 94, wear: HS.ink.wear * kk, spread: Math.min(0.85, HS.ink.spread * kk) });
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
