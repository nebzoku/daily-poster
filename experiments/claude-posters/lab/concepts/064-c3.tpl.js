// No. 064 · Concept 3 · "BORN / ONE HUNDRED / MILES DOWN" · MOVING (style day 3).
// Story in one line: the Botswana Star formed more than 100 miles beneath the surface, came up, and now tours the world.
// Everyday thing: a depth gauge, a ruler of rock layers; a diamond.
// Visual idea (100 miles of rock + the stone = where it was born): under the headline, the sheet is one hundred ruled
//   lines, one per mile, each heavier than the one above, so the pressure builds into near solid rock at the foot. The
//   brief's diamond sits down there at mile 100, the lines parting round it, its depth read off in blue beside it.
// Image: object-1, the brief's 3D diamond (its turntable for the motion), toned smooth into the palette: the one smooth
//   thing among the ruled lines (Round 7). The strata are data, not a picture.
// Headline arrangement: one tight block of three lines on the top margin, ranged left, ONE HUNDRED edge to edge, the
//   strata hanging below it (Round 41: the clean top field used for a bigger, three-line headline). Furniture and
//   subline on the row-2 line, between the headline and the first mile. Breaks at the spoken pauses.
// Type: The Neue Black, all caps (its lowercase is a squared display cut that reads poorly big), tight; Crimson Text.
// Finish and paper: copy on newsprint: a geological survey sheet run off on the copier, the lines a little broken.
// Motion (.motion.tpl.js): the climb. Rest on the finished poster, then the diamond rises up through the hundred miles
//   to the surface, turning on its turntable, the lines parting round it and the blue reading counting down from 100
//   to 0, a beat at the surface, and it sinks back down to where it was born.
// Mood check: deep, patient, geological; the blue reading is the only spark.
const SETUP = async (C) => {
  const D = 'The Neue Black', T = 'Crimson Text', N = 6403;
  await fonts([`400 100px "${D}"`, `400 16px "${T}"`]);
  const turn = await spinFrames({ image: 'media/2026-12-05/object-1.png', spin: { frames: 24, path: 'media/2026-12-05/object-1-spin/', ext: 'webp' } });
  seed(N);
  const HS = inkSafe(['BORN', 'ONE HUNDRED', 'MILES DOWN'], { font: D, weight: 400, size: 240, gap: 12, minGap: 6, word: 0.2 }, W - 2 * M, { finish: C.finish });
  const head = canvas(), R = pinBlocks(head, HS.lines, ['L', 'L', 'L'], 3, 0.1);
  // small type on the row-2 line, under the headline: furniture from the left margin, the subline from the column-2 line
  const tx = { font: T, size: 16, weight: 400, color: '#fff' }, small = canvas(), yT = M + ROW * 2;
  block(small.g, ['(Daily Poster)', '(No. 064)', '(Saturday 5 December)', '(BBC News)'], M, yT, tx);
  const sub = balance('The 1,098-carat Botswana Star formed over 100 miles beneath the surface and is among the largest diamonds known.', { ...tx, minW: 200, maxW: COL * 3 - 24, lines: [4, 4], strict: true });
  block(small.g, sub.lines, M + COL * 2, yT, tx);
  // the hundred miles: from the row-3 line (the surface) to the bottom margin, each line heavier than the one above
  const y0 = M + ROW * 3, y1 = H - M, pitch = (y1 - y0) / 100;
  const lineY = (i) => y0 + pitch * (i + 1), weight = (i) => 0.8 + Math.pow((i + 1) / 100, 2) * (pitch * 0.72 - 0.8);
  const strata = canvas(); strata.g.fillStyle = '#fff';
  for (let i = 0; i < 100; i++) { const w = weight(i); strata.g.fillRect(M, lineY(i) - w, W - 2 * M - 40, w); }   // stopping short of the depth marks on the right margin
  // depth marks every ten miles on the right margin, above their line
  const marks = canvas();
  for (let i = 9; i < 100; i += 10) block(marks.g, [String(i + 1)], W - M, lineY(i), { ...tx, align: 'right', anchor: 'bottom' });
  const dw = COL * 2, cx = M + COL * 5;   // the diamond on the column-5 line, 2 columns wide

  return async (t) => {
    seed(N);
    // rest at mile 100; rise to the surface; a beat; sink back
    const up = t < 0.4 ? 0 : t < 0.68 ? smooth(0.4, 0.68, t) : t < 0.76 ? 1 : 1 - smooth(0.76, 1, t);
    const spin = t < 0.4 ? 0 : t < 0.68 ? smooth(0.4, 0.68, t) : t < 0.76 ? 0 : smooth(0.76, 1, t);   // one whole turn up, one down
    const im = turn(spin), dh = dw * im.height / im.width;
    const yBot = y1 - 8 + (y0 + dh + 24 - (y1 - 8)) * up, d = { x: cx - dw / 2, y: yBot - dh, w: dw, h: dh };
    const dc = canvas(); dc.g.drawImage(im, d.x, d.y, d.w, d.h);
    const dm = alphaThr(dc, 0.5), clear = alphaThr(blurred(dm, 6), 0.05);   // the lines part round it, a few px clear
    const depth = Math.round(100 * (1 - up));
    // the reading: the depth in blue, beside the diamond on its girdle line, the lines knocked out tight round its letters
    const rd = canvas(); block(rd.g, [`${depth} miles`], d.x + d.w + 16, d.y + d.h * 0.32, { ...tx, anchor: 'bottom' });
    const clearAll = union(clear, alphaThr(blurred(rd, 10), 0.03));
    const out = canvas(), g = out.g;
    g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
    snap('bg', out);
    draw(g, tint(cut(strata, clearAll), C.lines));
    snap('shape-strata', out);
    if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, dc); snap('place-diamond', p); }
    draw(g, inter(tone(levels(dc, 0.02, 0.99), C.tones), dm));
    snap('step-tone-1', out);
    draw(g, tint(rd, C.hl));
    snap('place-reading', out);
    draw(g, tint(union(small, cut(marks, clear)), C.text));
    snap('text-small', out);
    snapLines(tint(head, C.type), R);
    const pr = (gg, kk) => {
      printAll(gg, C, { seed: 643, wear: 0.22 * kk, spread: 0.3 * kk, shapes: [dm] });
      printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: 67, wear: 0.3 * kk, spread: Math.min(0.85, 0.3 * kk) });
    };
    inkTrials(out, pr);
    pr(g, 1);
    snap('printed', out);
    stock(g, C.stock, 643);
    snap('final', out);
    return out;
  };
};
window.POSTER = async () => (await SETUP(__CW__))(0);
