// TEST tdxB · Concept 4 · "ONE HAND / TWO WHEELS" · DESCRIBED (ben-08), brief 2026-11-26 (No. 055), on the 32 x 32 grid.
// grid: 32
// Composition: A pale peach sheet filled from the top margin down with rows of small, heavy orange capitals, the words
//   of all three brief headlines repeated over and over, three rows to each row of the 32 grid. Nowhere is anything
//   drawn: a motorbike and its rider, seen from behind, appear only as a big empty peach silhouette where the words
//   stop, the helmet, shoulders, mirror and the back wheel cut out of the type, letter by letter. Above the rider's raised hand, one
//   word is replaced by a small blue ball. At the foot, ONE HAND / TWO WHEELS stands in two tight lines of Anybody Black
//   caps in the dark, TWO WHEELS edge to edge, with the furniture and a subline in a clear row just above it.
// Description ben-08 (a dense field of small bold red caps words in rows, irregular white gaps that reveal big diagonal
//   and rounded shapes without any illustration, near-solid bands of stacked words down both edges, repeated phrases
//   in compact columns in the lower half). Taken: the field of small heavy caps and the empty shapes made only by gaps.
//   Changed: the gaps are the real silhouette of the rider from a photo (design-04) rather than abstract openings, the
//   edge bands and lower columns dropped, and the headline added big at the foot (the type's role changed: one word set
//   large once, the field as image).
// Type class: extended bold sans caps (ben-08 "extended bold sans caps") matched to the brief's display face Anybody,
//   Black (900). Anybody is loaded at its normal width only (fontsource has no wide cut), so it is its heaviest rather
//   than its widest. Azeret Mono not used.
// Story: a motorbike passenger caught a six one-handed outside the ground.
// Image: design-04, a rider from behind against a bright, dusty sky (a clear silhouette).
// Finish and paper: riso on smooth.
// Two colours: the paper and one ink (orange) in the field; the headline in the dark; blue on the ball.
// Mood check: loud, quick, a small miracle on a dusty road.
window.POSTER = async () => {
  const C = __CW__;
  seed(9401);
  const D = 'Anybody', T = 'Azeret Mono';
  await fonts([`900 100px "${D}"`, `900 16px "${D}"`, `400 16px "${T}"`]);
  const pic = await media('media/2026-11-26/design-04-2160.jpg');
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // headline: two lines interlocked on the bottom margin, ranged left
  const HS = inkSafe(['ONE HAND', 'TWO WHEELS'], { font: D, weight: 900, size: 160, gap: C.gap ?? 14, minGap: 8, word: 0.24 }, W - 2 * M, { finish: C.finish });
  const lines = spreadWords(HS.lines, W - 2 * M, { maxShort: 0.12 });
  const head = canvas(), R = pinInterlock(head, lines, ['L', 'L'], 0, 8);
  console.log('head', HS.size, R.map((r) => Math.round(r.w)));

  // small type: furniture and subline 3 on the 32-grid row line 32 px or more above the headline (last baselines aligned)
  const tx = { font: T, size: 16, weight: 400, lead: 1.15 };
  const furn = ['(Daily Poster)', '(No. 055)', '(Thursday 26 November)', '(BBC News)'];
  const sub = balance(C.sublines[2], { ...tx, minW: GX32 * 11, maxW: GX32 * 16, lines: [4, 4], strict: true });
  const smBase = M + Math.floor((R[0].y - 32 - M) / GY32) * GY32;
  const sm = canvas();
  const rF = block(sm.g, furn, M, smBase, { ...tx, anchor: 'bottom' });
  const rS = block(sm.g, sub.lines, M + GX32 * 16, smBase, { ...tx, anchor: 'bottom' });
  const smTop = Math.min(rF.y, rS.y);

  // the field: rows of small caps from the top margin to a full 32-grid row above the small type
  const fTop = M, fBot = M + Math.floor((smTop - GY32 * 0.6 - M) / (GY32 / 3)) * (GY32 / 3);
  const fr = { x: 0, y: 0, w: W, h: fBot + 8 };
  const src = canvas(); src.g.filter = 'grayscale(1)'; cover(src.g, pic, fr, { crop: C.crop }); src.g.filter = 'none';
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, src); snap('place-photo', p); }
  const shape = lumMask(src, 1 - (C.thr ?? 0.235), { invert: true, blur: C.blur ?? 5, soft: 0.02 });
  const sd = shape.getContext('2d').getImageData(0, 0, shape.width, shape.height).data;
  const inShape = (x, y) => { const px = Math.round(x * K), py = Math.round(y * K); if (px < 0 || py < 0 || px >= shape.width || py >= shape.height) return false; return sd[(py * shape.width + px) * 4 + 3] > 120; };
  const fs = 16, lp = GY32 / 3;
  const words = (C.headlines.join(' ').toUpperCase().replace(/,/g, '') + ' ').repeat(80).split(/\s+/).filter(Boolean);
  const field = canvas(), fg = field.g; fg.font = `900 ${fs}px "${D}"`; fg.fillStyle = '#fff';
  const sp = fs * 0.36; let wi = 0, n = 0, ballDone = false;
  const ball = C.ball;   // [x, y] design units: the gap left for the ball, then a blue circle in it
  for (let y = fTop + fs * 0.72; y <= fBot; y += lp) {
    let x = M;
    while (true) {
      const w = words[wi % words.length], ww = fg.measureText(w).width;
      if (x + ww > W - M) break;
      // letter by letter: a letter inside the rider is left out, so his outline is cut at letter size, not word size
      let lx = x;
      for (const ch of w) {
        const cw = fg.measureText(ch).width - 0.3;
        const hit = [0.2, 0.8].some((f) => inShape(lx + cw * f, y - fs * 0.36)) || inShape(lx + cw / 2, y - fs * 0.1) || inShape(lx + cw / 2, y - fs * 0.62);
        const atBall = ball && Math.hypot(lx + cw / 2 - ball[0], y - fs * 0.36 - ball[1]) < 16;
        if (!hit && !atBall) { fg.fillText(ch, lx, y); n++; }
        lx += cw;
      }
      x += ww + sp; wi++;
    }
  }
  console.log('field words', n);
  draw(g, tint(field, C.ink));
  if (ball) { g.fillStyle = C.hl; g.beginPath(); g.arc(ball[0], ball[1], 9, 0, Math.PI * 2); g.fill(); }
  snap('step-field-1', out);
  draw(g, tint(sm, C.text));
  snap('text-small', out);
  window.__info = { size: HS.size, R, fBot, smTop };

  snapLines(tint(head, C.type), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 9402, wear: 0.14 * k, spread: Math.min(0.85, 0.22 * k) });
    printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: 9403, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 9404);
  snap('final', out);
  return out;
};
