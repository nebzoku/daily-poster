// No. 092 · Concept 1 · "Rain on the / Rose Parade" · TYPE, SCANNED PAPER AND HANDWRITING (type day).
// grid: 32
// Composition: One pale sheet of cheap paper, folded in four and scanned. The headline sits as one tight two-line block
//   on the top margin, ranged left, in a high-contrast Didone at one size, Rose Parade edge to edge. From the foot of
//   the second line the ink runs: every stem of Rose Parade carries on down the sheet as a fine vertical streak, some
//   long, some short, thinning and fading as they fall, so the lower half of the poster is a curtain of rain made of the
//   letters themselves. The streaks stop short of a clean strip of paper at the foot, where the furniture (bottom left)
//   and the subline (bottom right) sit on the bottom margin. The dot of the i in Rain is the one spot of sugarplum.
//   Everything else is one maroon ink on the paper.
// Story in one line: the Rose Parade in Pasadena, a New Year's Day fixture for 137 years, was postponed for the first
//   time ever because of a winter storm.
// Everyday thing: rain on a poster or a programme left out in the weather, the ink running down the page.
// Visual idea: the rain is made of the headline: the words of the parade run in the wet. Headline + running ink = rain on
//   the Rose Parade. Type-only, one change in the type carries the story (Round 19).
// Image: none; the type is the picture (the running ink is a slit-scan of the headline's own bottom row, Round 116).
// Moodboard move: digest 2026-w53, Imagery and treatment, "A picture smeared downward" (Euphoria: pixel-sort streaks
//   dripping down the sheet, the pale zone holding the title), re-cast so the smear is the headline's own ink running in
//   the rain, on the 32 grid.
// Headline arrangement: one interlocked block on the top margin, ranged left, the streaks falling below it.
// Type: PP Right Didone Bold (Pangram Pangram), sentence case: the specimen's samples are sentence case, the Didone's
//   fat stems and hairline joins give a streak for every stem and nothing for the hairlines, like ink that runs down the
//   thick strokes; set with the font's own spacing tracked -40 (Round 117). No Text cut: small type in PP Neue Montreal
//   Medium, on its "pairs well with" list.
// Highlight: the dot of the i in Rain.
// Finish and paper: letterpress on newsprint: a cheap parade programme left out in the storm; scanned and folded.
// Mood check: wistful, not a disaster: the rain spoils the day, nobody is hurt; the roses are still there.
window.POSTER = async () => {
  const C = __CW__; const N = 9211; seed(N);
  const D = 'PPRightDidone-Bold', T = 'PPNeueMontreal-Medium';
  await fonts([`100px "${D}"`, `16px "${T}"`]);
  const Y32 = (r) => M + r * GY32;
  const out = canvas(), g = out.g;
  sheet(g, C.paper, N, { fade: 0.6 });
  snap('bg', out);

  // the headline: two lines at one size, the wider edge to edge, font spacing tracked -40 (Round 117)
  const HS = inkSafe(['Rain on the', 'Rose Parade'], { font: D, weight: 400, size: 200, space: 'font', gap: -40, word: 0.25 }, W - 2 * M, { finish: C.finish });
  const L = HS.lines, base = (t) => t.base - t.box.y;
  const capH = (() => { const h = setOptical('H', { ...L[0].o }); return h.base - h.box.y; })();
  const xH = (() => { const h = setOptical('x', { ...L[0].o }); return h.base - h.box.y; })();
  const head = canvas(), R = [];
  const b0 = M + capH, b1 = b0 + HS.size * C.lead;
  R[0] = place(head, L[0], { left: M, top: b0 - base(L[0]) });
  R[1] = place(head, L[1], { left: M, top: b1 - base(L[1]) });
  console.log('head', HS.size, JSON.stringify(R.map((r) => [r.x, r.y, r.w, r.h].map(Math.round))), 'gap', Math.round(R[1].y - (R[0].y + R[0].h)));

  // the i's dot (Rain, the third letter): the ink of that glyph above the x-height
  const t0 = L[0], gx = R[0]._o[0] + t0.pad + t0.xs[2], gx1 = R[0]._o[0] + t0.pad + t0.xs[3];
  const dotBox = canvas(); dotBox.g.fillStyle = '#fff'; dotBox.g.fillRect(gx - 2, b0 - capH * 1.3, (gx1 - gx) - 2, capH * 1.3 - xH * 1.06);
  const dot = inter(head, dotBox), body = cut(head, dot);

  // the rain: the stems of Rose Parade carried down the sheet from a row just above the serifs (an image stretch of
  // that one row, column by column, each run of ink its own length, thinning as it falls)
  const ys = Math.round(b1 - HS.size * C.slice), yEnd = Y32(C.endRow);
  const w = head.width, row = head.g.getImageData(0, Math.round(ys * K), w, 1).data;
  const rain = canvas(), rg = rain.g; rg.fillStyle = '#fff';
  let x = 0; const runs = [];
  while (x < w) { if (row[x * 4 + 3] > 128) { const x0 = x; while (x < w && row[x * 4 + 3] > 128) x++; runs.push([x0, x]); } else x++; }
  seed(N + 7);
  // each stem breaks into hairlines: a share of its pixel columns run on, each its own length (a pixel-sort smear, not a drip)
  runs.forEach(([a, b]) => {
    const runLen = (yEnd - ys) * (C.minLen + (1 - C.minLen) * Math.pow(rand(), 0.8));
    for (let px = a; px < b; px += 1) {
      if (rand() > C.density / K) continue;
      const len = runLen * (0.25 + 0.75 * Math.pow(rand(), 0.6));
      const wd = rand() < 0.2 ? 1.4 : 0.75;
      rg.fillRect(px / K, ys, wd, len);
      if (rand() < 0.35) { const gy = ys + len * (0.3 + rand() * 0.6); rg.clearRect(px / K, gy, wd, 3 + rand() * 24); }   // a break where the run thins
    }
  });
  const thin = canvas();
  const streaks = cut(rain, thin);
  const sofar = (...ls) => { const p = canvas(); draw(p.g, out); ls.forEach((l) => draw(p.g, l)); return p; };

  // small type: furniture bottom left, the subline bottom right, last baselines on the bottom margin
  const txt = canvas();
  const t = { font: T, size: 16, weight: 400, color: '#fff' };
  const fb = block(txt.g, C.furniture, M, H - M, { ...t, anchor: 'bottom' });
  const sub = balance(C.subline, { ...t, minW: 110, maxW: 240, lines: [C.furniture.length, C.furniture.length], strict: true });
  const sb = block(txt.g, sub.lines, W - M, H - M, { ...t, align: 'right', anchor: 'bottom' });
  console.log('sub', JSON.stringify(sub.lines), 'furn', JSON.stringify(fb), 'subb', JSON.stringify(sb), 'yEnd', Math.round(yEnd));

  const fade = { from: [0.5, 0.0], to: [0.5, 0.95], min: 0.72, speckle: 0.1 };
  snapLines(tint(head, C.ink), R);
  if (CAPTURE) snap(`stretch-at-${ys}`, sofar(tint(head, C.ink), fadedInk(streaks, C.ink, N, fade)));
  draw(g, fadedInk(streaks, C.ink, N, fade));
  draw(g, tint(txt, C.ink));
  snap('text-small', sofar(tint(head, C.ink)));
  const pr = (gg, k) => {
    printAll(gg, C, { seed: N + 2, bg: C.paper, wear: 0.08 * k, spread: Math.min(0.85, 0.12 * k), keep: [txt] });
    printHead(gg, body, C.ink, C.finish, { bg: C.paper, seed: N + 3, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
    printHead(gg, dot, C.hl, C.finish, { bg: C.paper, seed: N + 4, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, N);
  scan(g, N, { amount: 1.0 });
  snap('final', out);
  window.__info = { size: HS.size, R, fb, sb };
  return out;
};
