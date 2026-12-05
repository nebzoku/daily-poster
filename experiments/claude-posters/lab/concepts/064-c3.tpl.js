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
// Motion (.motion.tpl.js; reworked Ben 5 Dec, Round 59: more dynamic, eased, overlapping): rest; the diamond dips,
//   then shoots up through the hundred miles (accelerating, settling at the surface), spinning twice on its turntable
//   as it goes; the lines bow away round it as it pushes through and ripple in its wake, settling behind it; the blue
//   reading counts down 100 to 0; as it arrives the headline above takes the knock, MILES DOWN then ONE HUNDRED
//   nudged up and springing back; a beat; it sinks back down, turning once, the lines rippling above it.
// Mood check: deep, patient, geological; the blue reading is the only spark.
const SETUP = async (C) => {
  const D = 'The Neue Black', T = 'Crimson Text', N = 6403;
  await fonts([`400 100px "${D}"`, `400 16px "${T}"`]);
  const turn = await spinFrames({ image: 'media/2026-12-05/object-1.png', spin: { frames: 24, path: 'media/2026-12-05/object-1-spin/', ext: 'webp' } });
  seed(N);
  const HS = inkSafe(['BORN', 'ONE HUNDRED', 'MILES DOWN'], { font: D, weight: 400, size: 240, gap: 12, minGap: 6, word: 0.2 }, W - 2 * M, { finish: C.finish });
  const R0 = pinBlocks(canvas(), HS.lines, ['L', 'L', 'L'], 3, 0.1);
  // small type on the row-2 line, under the headline: furniture from the left margin, the subline from the column-2 line
  const tx = { font: T, size: 16, weight: 400, color: '#fff' }, small = canvas(), yT = M + ROW * 2;
  block(small.g, ['(Daily Poster)', '(No. 064)', '(Saturday 5 December)', '(BBC News)'], M, yT, tx);
  const sub = balance('The 1,098-carat Botswana Star formed over 100 miles beneath the surface and is among the largest diamonds known.', { ...tx, minW: 200, maxW: COL * 3 - 24, lines: [4, 4], strict: true });
  block(small.g, sub.lines, M + COL * 2, yT, tx);
  // the hundred miles: from the row-3 line (the surface) to the bottom margin, each line heavier than the one above
  const y0 = M + ROW * 3, y1 = H - M, pitch = (y1 - y0) / 100;
  const lineY = (i) => y0 + pitch * (i + 1), weight = (i) => 0.8 + Math.pow((i + 1) / 100, 2) * (pitch * 0.72 - 0.8);
  // the strata, drawn each frame; disp(x, y) bends a line where the diamond pushes through (0 at rest: straight lines)
  const x1s = W - M - 40;   // stopping short of the depth marks on the right margin
  const strataAt = (disp, active) => {
    const c = canvas(); c.g.fillStyle = '#fff';
    for (let i = 0; i < 100; i++) {
      const w = weight(i), y = lineY(i);
      if (!active(y)) { c.g.fillRect(M, y - w, x1s - M, w); continue; }
      for (let x = M; x < x1s; x += 4) c.g.fillRect(x, y - w + disp(x + 2, y), Math.min(4.6, x1s - x), w);
    }
    return c;
  };
  // depth marks every ten miles on the right margin, above their line
  const marks = canvas();
  for (let i = 9; i < 100; i += 10) block(marks.g, [String(i + 1)], W - M, lineY(i), { ...tx, align: 'right', anchor: 'bottom' });
  const dw = COL * 2, cx = M + COL * 5;   // the diamond on the column-5 line, 2 columns wide

  // the timeline (a 4 s loop): rest at mile 100; dip and shoot up (back-eased: it pulls down before it goes, and
  // settles at the surface); a beat; sink back (eased); rest
  const inOutBack = (x, k = 1.2 * 1.525) => (x < 0.5 ? (Math.pow(2 * x, 2) * ((k + 1) * 2 * x - k)) / 2 : (Math.pow(2 * x - 2, 2) * ((k + 1) * (x * 2 - 2) + k) + 2) / 2);
  const upOf = (t) => seg(t, 0.26, 0.56, inOutBack) * (1 - seg(t, 0.7, 0.94, ease.inOutCubic));
  const spinOf = (t) => 2 * seg(t, 0.26, 0.56, ease.inOutCubic) + seg(t, 0.7, 0.94, ease.inOutCubic);   // three whole turns: back to frame 0
  const knock = (t, i) => Math.sin(Math.PI * clamp((t - (0.52 + (2 - i) * 0.03)) / 0.14)) * (1 - clamp((t - (0.52 + (2 - i) * 0.03)) / 0.14)) * 1.6;

  return async (t) => {
    seed(N);
    const up = upOf(t), v = (upOf(t) - upOf(Math.max(0, t - 1 / 48))) * (y1 - y0);   // design px per frame, + going up
    const spin = spinOf(t);
    const im = turn(spin), dh = dw * im.height / im.width;
    const yBot = y1 - 8 + (y0 + dh + 24 - (y1 - 8)) * up, d = { x: cx - dw / 2, y: yBot - dh, w: dw, h: dh };
    const dc = canvas(); dc.g.drawImage(im, d.x, d.y, d.w, d.h);
    const dm = alphaThr(dc, 0.5), clear = alphaThr(blurred(dm, 6), 0.05);   // the lines part round it, a few px clear
    // the bend: lines ahead of the diamond pushed away from it, a ripple trailing behind, both growing with its speed
    const dcx = d.x + d.w / 2, dcy = d.y + d.h / 2, sx = d.w * 0.75, amp = Math.min(26, Math.abs(v) * 0.5), dir = Math.sign(v) || 1;
    const disp = (x, y) => {
      const fx = Math.exp(-Math.pow((x - dcx) / sx, 2)), dy = y - dcy, ahead = -dy * dir;   // ahead > 0: in its path
      const push = Math.sign(dy) * Math.exp(-Math.pow(dy / 70, 2)) * amp;
      const wake = ahead < 0 ? Math.sin(-ahead / 16 - t * 60) * Math.exp(ahead / 140) * amp * 0.45 : 0;
      return fx * (push + wake);
    };
    const strata = amp > 0.2 ? strataAt(disp, (y) => Math.abs(y - dcy) < 420) : strataAt(null, () => false);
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
    const head = canvas(), R = HS.lines.map((q, i) => place(head, q, { left: R0[i].x, top: R0[i].y - 16 * knock(t, i) }));   // the knock: each line nudged up in turn from the bottom, springing back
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
