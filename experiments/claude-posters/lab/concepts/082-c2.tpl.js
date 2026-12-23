// No. 082 · Concept 2 · "Two hands / catch the sky" (with the other two) · CLASSIC, EDITORIAL · PP Writer Bold, sentence case
// Composition: A flat magenta sky fills the sheet. From just under the middle down to the foot, a steel roof frame seen
//   from below, struts and braces crossing at angles, printed as a two-colour threshold in the day's dark, so the lower
//   half is a web of black-plum lines on magenta and the top half is open sky. In that sky, all three of the brief's
//   headlines at one size in PP Writer Bold, sentence case, each over two tight lines and stepped one column across
//   and down from the last: Catch a falling / Starship on the top margin at the left, Both halves / come home a column
//   in, Two hands / catch the sky a column further, reaching the top of the frame. The first two are ghosted in a
//   pale tint of the magenta; Two hands / catch the sky is in the dark, the same ink as the struts, so it reads as
//   part of the steel. One small yellow square sits on a joint of the frame: the caught ship. Along the bottom margin,
//   over the struts, the furniture and two sublines in PP Writer Regular Text on tight pale strips, last baselines
//   on the bottom margin.
// Story in one line: SpaceX's Starship came back from orbit on Flight 16 and the launch tower's arms caught the upper
//   stage after the booster: the first time both stages of an orbital rocket have been recovered.
// Everyday thing: a steel lattice against an evening sky, the kind of frame a launch tower is made of.
// Visual idea (steel arms + the sky they reach into = two hands catch the sky): the frame's struts reach up into the
//   open sky the headlines fill; the strong headline is printed in the steel's own ink.
// Image: design-08 (Unsplash, "a metal structure with a blue sky in the background"): a lattice seen from below, the
//   bars reaching across the sky like arms. Thresholded by colour (the rust-red bars against the blue), two colours
//   only: the ground and one ink (Round 79).
// Type: PP Writer (Pangram Pangram; type-specimens.md, 23 Dec: Fred Wiltshire's flamboyant Renaissance serif, a display
//   cut with sharper strokes and a Text cut; no sample case on the page, and the family's serif character, so sentence
//   case, tight, as Round 11 asks of a serif headline). Headlines in Writer Bold, small type in Writer Regular Text.
// EDITORIAL (Round 41): all three brief headlines at one size, hierarchy by colour alone (ours strong, the two others
//   ghosted), stepping a column across each time (Round 7).
// Round 68 tight fill: the small type sits over the busy struts, so each line gets its own tight strip in a pale tint.
// Finish and paper: riso on smooth (a flat sky in one ink on a smooth sheet, like a riso print).
// Headline arrangement: all three headlines set together, stepping a column (Round 33).
// Mood check: an evening sky and steel, bright and confident, not menacing.
const SETUP = async (C) => {
  const D = 'PPWriter-Bold', T = 'PPWriter-RegularText', N = 8221;
  await fonts([`400 100px "${D}"`, `400 16px "${T}"`]);
  const st = await img('/experiments/claude-posters/lab/concepts/082-c2-struts.jpg');
  seed(N);

  // the frame: the colour-separated photo (dark = bar) covering the sheet, pushed down so the top is open sky
  const ph = canvas(); ph.g.fillStyle = '#fff'; ph.g.fillRect(0, 0, W, H);
  cover(ph.g, st, { x: 0, y: C.dy, w: W, h: H }, { zoom: C.zoom, fx: C.fx ?? 0.5, fy: 0 });
  const struts = lumMask(ph, C.thr, { invert: true, blur: 0.6 });

  // the headlines: three blocks of two lines at one size, stepped one column across and down
  const blocks = [['Catch a falling', 'Starship'], ['Both halves', 'come home'], ['Two hands', 'catch the sky']];
  const all = blocks.flat();
  const HS = inkSafe(all, { font: D, weight: 400, size: 110, gap: C.gap ?? 14, minGap: 6, word: 0.26 }, W - 2 * M - 2 * COL, { finish: C.finish });
  const L = HS.lines, base = (t) => t.base - t.box.y;
  const pitch = Math.max(...[0, 2, 4].map((i) => interlockPitch(L[i], 'L', L[i + 1], 'L', 7)));
  const blockGap = C.blockGap * HS.size;
  const heads = blocks.map(() => canvas()), R = [];
  let b = M + base(L[0]);
  blocks.forEach((_, k) => {
    const x = M + k * COL;
    R.push(place(heads[k], L[2 * k], { left: x, top: b - base(L[2 * k]) }));
    R.push(place(heads[k], L[2 * k + 1], { left: x, top: b + pitch - base(L[2 * k + 1]) }));
    b += 2 * pitch + blockGap;
  });

  // the small type along the bottom margin: furniture, the first subline (what happened) and the chosen third, four
  // lines each, last baselines on the bottom margin, left edges on column lines
  const tx = { font: T, size: 16, weight: 400, lead: 1.2 };
  const furn = ['(Daily Poster)', '(No. 082)', '(Wednesday 23 December)', '(BBC News)'];
  const sa = balance(C.sublines[0], { ...tx, minW: 200, maxW: 300, lines: [4, 4], strict: true });
  const sb = balance(C.sublines[1], { ...tx, minW: 200, maxW: 300, lines: [4, 4], strict: true });
  const cols = [0, C.subCols[0], C.subCols[1]], sets = [furn, sa.lines, sb.lines];
  const sm = canvas(), fill = canvas(); fill.g.fillStyle = '#fff';
  const meas = canvas(10, 10).g; meas.font = `400 16px "${T}"`; meas.letterSpacing = '-0.32px';
  const cap = meas.measureText('H').actualBoundingBoxAscent, lp = 16 * tx.lead;
  const blk = sets.map((lines, k) => {
    const x = M + cols[k] * COL;
    lines.forEach((l, i) => {
      const bl = H - M - (lines.length - 1 - i) * lp, m = meas.measureText(l);
      fill.g.fillRect(x - 3, bl - cap - 3, m.actualBoundingBoxRight + m.actualBoundingBoxLeft + 6, cap + 7);
    });
    return block(sm.g, lines, x, H - M, { ...tx, anchor: 'bottom', color: '#fff' });
  });
  const busy = busyBehind(ph, { x: M, y: blk[0].y, w: W - 2 * M, h: blk[0].h });

  // the one yellow: a square on a joint of the frame
  const hl = canvas(); { const [hx, hy] = C.node; hl.g.fillStyle = '#fff'; hl.g.fillRect(hx - C.nodeR, hy - C.nodeR, 2 * C.nodeR, 2 * C.nodeR); }

  const out = canvas(), g = out.g;
  g.fillStyle = C.sky; g.fillRect(0, 0, W, H);
  snap('bg', out);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, ph, 'multiply'); snap('place-frame', p); }
  draw(g, tint(struts, C.strut));
  snap('step-thr-1', out);
  // small type first over the struts, then the strips that make it read (Round 47)
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, tint(sm, C.text)); snap('text-small', p); }
  draw(g, tint(fill, C.fill));
  draw(g, tint(sm, C.text));
  snap('step-strips-1', out);
  draw(g, tint(hl, C.hl));
  snap('place-square', out);
  const ghost = union(heads[0], heads[1]), ours = heads[2];
  // ours flips to the sky where it crosses a strut, so the words stay whole
  const onSt = inter(ours, struts), offSt = cut(ours, struts);
  snapLines(union(tint(ghost, C.ghost), tint(offSt, C.ours), tint(onSt, C.sky)), R);
  const pr = (gg, k) => {
    printAll(gg, C, { bg: C.sky, seed: 8222, wear: 0.3 * k, spread: Math.min(0.85, 0.5 * k) });
    const ink = { wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) };
    printHead(gg, ghost, C.ghost, C.finish, { bg: C.sky, seed: 8223, ...ink });
    printHead(gg, offSt, C.ours, C.finish, { bg: C.sky, seed: 8224, ...ink });
    if (C.flip !== false) printHead(gg, onSt, C.sky, C.finish, { bg: C.strut, seed: 8225, ...ink });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 8226);
  snap('final', out);
  window.__info = { size: HS.size, gap: HS.o.gap, pitch, R, blk, busy, sa: sa.lines, sb: sb.lines };
  console.log('busyBehind small type', busy.toFixed(2), 'size', HS.size, 'pitch', pitch);
  return out;
};
window.POSTER = async () => SETUP(__CW__);
