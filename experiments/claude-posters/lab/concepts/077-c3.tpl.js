// No. 077 · Concept 3 · Grid 32 · "The long / shortening // of years" · PP Eiko Heavy, sentence case.
// grid: 32
// Composition: The whole sheet is the 32 x 32 grid filled cell by cell, in reading order, with the years of an
//   eighty-year life, alternating lime and off-white paper. Each year gets cells in proportion to how long it feels:
//   one over its age. So the first year is a lime band six rows deep across the full width, the second a paper band
//   three rows deep, and the years step shorter and shorter down the sheet until the last rows are a chatter of tiny
//   two- and three-cell years; the eightieth, in the bottom right corner, is indigo. Over it, a heavy high-contrast
//   serif in sentence case: The long / shortening ranged right on the top margin, shortening edge to edge, and of years
//   ranged left on the bottom margin. A few ages are tagged at text size where their year begins; the furniture and
//   the brief's first subline sit on a tight paper strip in the clear above of years.
// Story in one line: Jim Al-Khalili, giving this year's Royal Institution Christmas lectures on time, explains why the
//   years seem to speed up as we age.
// Everyday thing: a life calendar, the years drawn as boxes, the way people picture a lifetime.
// Visual idea (eighty years + each one felt as a share of the life so far = the long shortening): the sheet is a whole
//   life, and you can see the years getting shorter as you read down it.
// Image: none; the mosaic is the image (data-driven, STYLE Ideas 11).
// Grid 32 move: the stepped pixel mosaic through the headline (style7-refs 5), every year a run of 32-grid cells, its
//   ends stepping wherever a year ends mid-row. Different from 069 and from today's c1 (bars) and c2 (a ruler).
// Type: PP Eiko (Pangram Pangram, Caio Kondo), Heavy. Its page features Thin, Regular, Heavy and Medium Italic and
//   sets its taglines in sentence case ("A tribute in type."), so: sentence case, Heavy for weight over the mosaic,
//   tight tracking and interlocked lines. Small type in PP Neue Montreal Text Book, from its "pairs well with" list.
// Headline arrangement: split top and bottom: a top block ranged right, a bottom line ranged left.
// Finish and paper: foil-satin (graphite) on board: a heavy, quiet graphite foil for the serif; board under a foil.
// Highlight: the eightieth year, bottom right.
// Mood check: gentle and wistful, not morbid: the bright lime years at the top carry it.
window.POSTER = async () => {
  const C = __CW__; const N = 7731; seed(N);
  const D = C.face ?? 'PPEiko-Heavy', T = 'PPNeueMontrealText-Book';
  await fonts([`400 200px "${D}"`, `400 16px "${T}"`]);
  const gy = (r) => M + r * GY32, gx = (c) => M + c * GX32;
  const out = canvas(), g = out.g;
  g.fillStyle = C.paper; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the years: year n gets 1024 / H(80) / n cells (rounded on the running total), filled in reading order
  const Y = C.years, Hn = []; let acc = 0; for (let n = 1; n <= Y; n++) { acc += 1 / n; Hn.push(acc); }
  const ends = Hn.map((h) => Math.round(1024 * h / acc));
  const starts = ends.map((e, i) => (i ? ends[i - 1] : 0));
  const ink = canvas(), last = canvas(); ink.g.fillStyle = last.g.fillStyle = '#fff';
  // cells are drawn as row runs, so a year that wraps is two or three rectangles (stepped, Round 89)
  const runs = (a, b, fn) => { for (let i = a; i < b;) { const r = Math.floor(i / 32), c0 = i % 32, c1 = Math.min(32, c0 + (b - i)); fn(r, c0, c1); i += c1 - c0; } };
  const R0 = (r) => (r === 0 ? 0 : gy(r)), R1 = (r) => (r === 31 ? H : gy(r + 1));
  const C0 = (c) => (c === 0 ? 0 : gx(c)), C1 = (c) => (c === 32 ? W : gx(c));
  for (let n = 0; n < Y; n++) {
    const tgt = n === Y - 1 ? last : n % 2 === 0 ? ink : null; if (!tgt) continue;
    runs(starts[n], ends[n], (r, c0, c1) => tgt.g.fillRect(C0(c0), R0(r), C1(c1) - C0(c0), R1(r) - R0(r)));
  }
  draw(g, tint(ink, C.years1));
  snap('shape-years', out);
  draw(g, tint(last, C.hl));
  snap('place-last-year', out);
  console.log('years', JSON.stringify(ends.slice(0, 12)), JSON.stringify(ends.slice(-4)), 'last', ends[Y - 1] - starts[Y - 1]);

  // the headline
  const HS = inkSafe(C.lines, { font: D, weight: 400, size: 200, gap: C.gap ?? 20, minGap: 8, word: 0.24 }, W - 2 * M, { finish: C.finish });
  const head = canvas(), R = pinInterlock(head, HS.lines, ['R', 'R', 'L'], 2, 4);
  console.log('head', HS.size, Math.round(HS.gap), JSON.stringify(R.map((r) => [r.x, r.y, r.w, r.h].map(Math.round))), JSON.stringify(HS.ink));

  // age tags at text size where their year begins, clear of the headline
  const t = { font: T, size: 16, weight: 400, color: C.text };
  const tagged = [];
  for (const a of C.tags) {
    const i = starts[a - 1], r = Math.floor(i / 32), c = i % 32, x = gx(c) + 6, y = gy(r) + 6;
    const box = { x: x - 2, y: y - 2, w: 40, h: 18 };
    if (R.some((q) => box.x < q.x + q.w + 8 && box.x + box.w > q.x - 8 && box.y < q.y + q.h + 8 && box.y + box.h > q.y - 8)) continue;
    block(g, [`(${a})`], x, y, t); tagged.push(a);
  }
  snap('text-tags', out);

  // furniture and subline 1: two four-line blocks, last baselines on a row line above "of years", on tight strips
  const sub = balance(C.subline, { ...t, minW: 140, maxW: 260, lines: [4, 4], strict: true });
  const by = gy(C.smallRow);
  const tmp = canvas();
  const fr = block(tmp.g, C.furniture, gx(C.furnCol), by, { ...t, anchor: 'bottom' });
  const sr = block(tmp.g, sub.lines, gx(C.subCol), by, { ...t, anchor: 'bottom' });
  if (C.strips) {
    const strip = canvas(); strip.g.fillStyle = '#fff';
    for (const [q, L] of [[fr, C.furniture], [sr, sub.lines]]) {
      const mc = canvas(10, 10).g; mc.font = `400 16px "${T}"`; mc.letterSpacing = '-0.32px';
      L.forEach((l, i) => { const w = mc.measureText(l).width, b = q.y + 11.5 + i * 16 * 0.9 + 0; strip.g.fillRect(q.x - 3, b - 13, w + 6, 16.4); });
    }
    draw(g, tint(strip, C.strip));
  }
  draw(g, tmp);
  console.log('small', JSON.stringify(sub.lines), JSON.stringify([fr, sr].map((q) => [q.x, q.y, q.w, q.h].map(Math.round))), 'tags', JSON.stringify(tagged));
  snap('text-small', out);

  snapLines(tint(head, C.type), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: N + 1, bg: C.paper, wear: 0.08 * k, spread: Math.min(0.85, 0.15 * k) });
    printHead(gg, head, C.type, C.finish, { bg: C.paper, seed: N + 2, wear: (HS.ink.wear ?? 0.3) * k, spread: Math.min(0.85, (HS.ink.spread ?? 0.3) * k), light: 0.5 });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, N + 3);
  snap('final', out);
  window.__info = { size: HS.size, R, ends };
  return out;
};
