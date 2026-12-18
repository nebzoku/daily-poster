// No. 077 · Concept 1 · Grid 32 · "TIME FLIES WHEN / YOU'RE OLDER" · PP Radio Grotesk Black, all caps.
// grid: 32
// Composition: An off-white technical sheet with faint crosshairs at every brief-grid crossing. The same heavy
//   two-line headline, TIME FLIES WHEN / YOU'RE OLDER, is set three times down the sheet at one size, ranged left, the
//   first on the top margin and the last on the bottom margin, the widest line edge to edge. Above each block runs a
//   thin info row: (Age 8), (Age 32), (Age 64), and what one year is at that age. Behind each block sits one flat lime
//   bar on the 32 grid, its length the share of a life one year is at that age: the full width at 8, eight cells at 32,
//   four cells at 64. The same words, the same size, on a shorter and shorter bar. The furniture and the brief's first
//   subline sit in the open gap under the first block, ranged on 32-grid column lines; the one indigo mark is the
//   square before (Age 64).
// Story in one line: Jim Al-Khalili, giving this year's Royal Institution Christmas lectures on time, explains why the
//   years seem to speed up as we age.
// Everyday thing: "where did this year go?", said every December, and said faster every year.
// Visual idea (the same year + a smaller share of a life = time flying): the proportional theory, drawn as data. Each
//   repeat of the headline is one year at a different age; its bar is that year as a share of the life lived so far.
// Image: none; the bars are the image (data as graphic, STYLE Ideas 11). Type-led, Ben's most-picked quality.
// Grid 32 move: the headline block repeated in bands on a technical grid (style7-refs 4), each band on its bar, info
//   rows above, crosshair dots; the bars stepped on 32-grid columns. Different from 069 (contact sheet, sliding tiles,
//   numbered tags). Round 68: the whole block repeated three times with info rows (repeatBlock's move, set by hand so
//   each info row sits on a 32-grid row line, Round 91).
// Type: PP Radio Grotesk (Pangram Pangram), Black. Its page features Black, Light Italic, Thin and Regular; a classic
//   grotesk, no sample sentences, so the general rule holds: a grotesque headline in all caps, the heavy weight the
//   style7 reference's "heavy grotesque lines" ask for. Small type in Radio Grotesk Regular (no Text cut).
// Headline arrangement: the whole block repeated three times, ranged left, top margin to bottom margin.
// Finish and paper: crisp on newsprint: a clean, cheap printed data sheet (machine-screen, tried first, ran the I and M of TIME together); newsprint keeps it everyday.
// Highlight: the small square before (Age 64), the shortest year.
// Mood check: wry and calm, a fact everybody feels; no clocks melting, no gloom.
window.POSTER = async () => {
  const C = __CW__; const N = 7711; seed(N);
  const D = 'PPRadioGrotesk-Black', T = 'PPRadioGrotesk-Regular';
  await fonts([`400 120px "${D}"`, `400 16px "${T}"`]);
  const gy = (r) => M + r * GY32, gx = (c) => M + c * GX32;
  const out = canvas(), g = out.g;
  g.fillStyle = C.paper; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the technical sheet: a small crosshair at every brief-grid crossing
  const marks = canvas(); marks.g.strokeStyle = C.marks; marks.g.lineWidth = 1;
  for (let i = 0; i <= 8; i++) for (let j = 0; j <= 8; j++) {
    const x = gx(i * 4), y = gy(j * 4), a = 5;
    marks.g.beginPath(); marks.g.moveTo(x - a, y); marks.g.lineTo(x + a, y); marks.g.moveTo(x, y - a); marks.g.lineTo(x, y + a); marks.g.stroke();
  }
  draw(g, marks);
  snap('place-crosshairs', out);

  // the headline block, two lines ranged left, the widest edge to edge
  const HS = inkSafe(C.lines, { font: D, weight: 400, size: 120, gap: C.gap ?? 30, minGap: 10, word: 0.26 }, W - 2 * M, { finish: C.finish });
  const L = HS.lines, base = (t) => t.base - t.box.y;
  const pitch = interlockPitch(L[0], 'L', L[1], 'L', HS.size * 0.07);
  const blockH = base(L[0]) + pitch + (L[1].box.h - base(L[1]));
  const tops = [gy(1), 0, H - M - blockH]; tops[1] = Math.round((tops[0] + tops[2]) / 2);
  const head = canvas(), R = [];
  tops.forEach((top) => { const b = top + base(L[0]); R.push(place(head, L[0], { left: M, top: b - base(L[0]) })); R.push(place(head, L[1], { left: M, top: b + pitch - base(L[1]) })); });
  console.log('head', HS.size, Math.round(HS.gap), Math.round(pitch), Math.round(blockH), JSON.stringify(tops.map(Math.round)), JSON.stringify(HS.ink));

  // the bars: one per block, its length the share of a life a year is at that age (age 8 = the whole width)
  const bars = canvas(); bars.g.fillStyle = '#fff'; const barR = [];
  C.ages.forEach((age, k) => {
    const r0 = Math.floor((tops[k] - M) / GY32 + 1e-6), r1 = Math.ceil((tops[k] + blockH - M) / GY32 - 1e-6);
    const cells = Math.round(32 * C.ages[0] / age);
    const x0 = 0, x1 = cells >= 32 ? W : gx(cells);
    const y0 = gy(r0), y1 = r1 >= 32 ? H : gy(r1);
    bars.g.fillRect(x0, y0, x1 - x0, y1 - y0); barR.push({ x: x0, y: y0, w: x1 - x0, h: y1 - y0, cells });
  });
  draw(g, tint(bars, C.bar));
  snap('shape-bars', out);

  // the info rows: one above each block, its cap height on a 32-grid row line
  const t = { font: T, size: 16, weight: 400, color: C.text };
  const info = [];
  C.ages.forEach((age, k) => {
    const r = Math.floor((tops[k] - 22 - M) / GY32);
    const y = gy(r);
    const sq = 10, withSq = k === C.ages.length - 1;
    const tx = withSq ? M + sq + 8 : M;
    const b = block(g, [`(Age ${age})`], tx, y, t);
    block(g, [C.info[k]], gx(C.infoCol), y, t);
    info.push({ r, y, sq: withSq ? { x: M, y: y, w: sq, h: b.h } : null });
  });
  snap('text-info', out);
  const sqm = canvas(); sqm.g.fillStyle = '#fff';
  info.forEach((q) => { if (q.sq) sqm.g.fillRect(q.sq.x, q.sq.y + q.sq.h / 2 - 5, 10, 10); });
  draw(g, tint(sqm, C.hl));
  snap('place-hint', out);

  // furniture and the brief's first subline: two four-line blocks in the open gap under the first block
  const sub = balance(C.subline, { ...t, minW: 120, maxW: 260, lines: [4, 4], strict: true });
  const fr = block(g, C.furniture, gx(C.furnCol), gy(C.smallRow), t);
  const sr = block(g, sub.lines, gx(C.subCol), gy(C.smallRow), t);
  console.log('small', JSON.stringify(sub.lines), JSON.stringify([fr, sr].map((q) => [q.x, q.y, q.w, q.h].map(Math.round))), 'rows', JSON.stringify(info.map((q) => q.r)), 'bars', JSON.stringify(barR.map((q) => q.cells)));
  snap('text-small', out);

  // the headline: in the ink off the bars, in C.typeOn over them (the same ink on paper colourways)
  const over = inter(head, bars), off = cut(head, bars);
  snapLines(tint(head, C.type), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: N + 1, bg: C.paper, wear: 0.1 * k, spread: Math.min(0.85, 0.2 * k) });
    printHead(gg, off, C.type, C.finish, { bg: C.paper, seed: N + 2, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
    printHead(gg, over, C.typeOn, C.finish, { bg: C.bar, seed: N + 3, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, N + 4);
  snap('final', out);
  window.__info = { size: HS.size, R, tops, barR };
  return out;
};
