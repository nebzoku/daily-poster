// grid: 32
// No. 088 · Concept 1 · "FIREBALLS / RING IN / THE YEAR" · MOODBOARD day (STYLE Rounds 101 to 105)
// From Ben's screenshot moodboard/088/04 (the club line-up on a translucent grid sheet: big tight black grotesque names,
//   red day labels in boxes, rows of small coloured numbers filling the grid's cells round the names).
// Taken: its energy and two moves: a whole sheet of small coloured digits sitting in the cells of a visible fine grid, the
//   big tight black grotesque lines sitting among them with the digits running right up to the letters; and the day labels
//   in solid boxes.
// Changed: the digits mean something. The sheet is the shower's calendar: sixteen columns (two grid columns each) for the
//   sixteen nights from 28 December to 12 January, twenty-eight rows for the half hours from 18:00 to 08:00, each half hour two
//   cells (its two quarter hours), so every cell holds a digit as in the reference. Each digit is the
//   rate of meteors we modelled for that quarter hour, 1 to 9 (the Quadrantids' sharp peak before dawn on 4 January, the radiant
//   low in the north in the evening and high before dawn, so every column climbs towards morning). The digits' colours climb
//   with them in the day's palette (mauve, green, maroon), and the single 9, the best half hour of the shower, is the one
//   sugarplum digit. The day labels are the night dates along the top, the two peak nights boxed in maroon. Names became the
//   brief's headline; colours are today's palette, the translucent sheet is plain paper. Grid sheet, not a club flyer.
// Composition: Pale paper ruled with the 32 x 32 grid in hairlines. Across the top row, sixteen small dates; the 03 and 04 are
//   in maroon boxes. Below them the whole sheet down to the last three rows is filled with small bold digits, one in every
//   cell, mostly mauve 1s, warming to green 3s and 4s and maroon 7s and 8s in a hot patch in the lower right where
//   the peak night meets the small hours, one sugarplum 9 in it. Through the upper middle, over the evening hours, the
//   headline in three tight black lines, FIREBALLS edge to edge, RING IN ranged right, THE YEAR ranged left, the digits
//   stopping just short of the letters. Along the bottom margin, three small blocks: the furniture and the brief's first two
//   sublines.
// Story in one line: the Quadrantids, a shower known for bright fireballs, run from the last nights of 2026 to 12 January,
//   best on the nights of 3 and 4 January.
// Everyday thing: a calendar, a timetable of nights, the "when's the best time to look?" chart.
// Visual idea: the calendar of nights + the rates as digits = the year turning over into a burst of fireballs, readable as a
//   picture (the hot patch) before it's read as data.
// Image: none; the data is the picture (Round 92: one image or the data graphic, not both).
// Type: PP Radio Grotesk (Pangram Pangram; type-specimens.md, 18 Dec: no sample sentences, so the general rule holds and a
//   grotesque headline can go all caps; Black is marked in the specimen panels). Black caps, tight, the heavy grotesque of a
//   technical data sheet, like the reference's. Digits Radio Grotesk Bold at 24 px; small type Radio Grotesk Regular.
// Finish and paper: letterpress on smooth: a printed timetable on a clean sheet (stamp tried first: too mottled on the black), the whole sheet inked (Round 107).
// Headline arrangement: the middle band: three lines staggered L/R/L over the evening rows, the chart above and below.
// Sublines: 2 ("Peak viewing is expected...") doesn't name the shower read cold, so 1 is set beside it (Round 85).
// Ground: paper.
// Mood check: clear, exact and a little thrilling, a countdown to a night out; not cold.
window.POSTER = async () => {
  const C = __CW__; seed(8801);
  const D = 'PPRadioGrotesk-Black', B = 'PPRadioGrotesk-Bold', T = 'PPRadioGrotesk-Regular';
  await fonts([`400 100px "${D}"`, `400 24px "${B}"`, `400 16px "${B}"`, `400 16px "${T}"`]);
  const out = canvas(), g = out.g;
  g.fillStyle = C.paper; g.fillRect(0, 0, W, H); snap('bg', out);

  // the 32 grid, ruled in hairlines, edge to edge
  const grid = canvas(), gg = grid.g; gg.fillStyle = '#fff';
  const vx = [], hy = []; for (let i = 0; i <= 32; i++) { vx.push(M + i * GX32); hy.push(M + i * GY32); }
  const rule = (q, k) => { if (k < 33) q.fillRect(Math.round(vx[k] * 2) / 2 - 0.5, 0, 1, H); else q.fillRect(0, Math.round(hy[k - 33] * 2) / 2 - 0.5, W, 1); };
  if (CAPTURE) { const acc = canvas(); for (let k = 0; k < 66; k++) { rule(acc.g, k); if (k % 6 === 5 || k === 65) { const p = canvas(); draw(p.g, out); draw(p.g, tint(acc, C.grid)); snap(`pencil-${String(1 + Math.floor(k / 6)).padStart(2, '0')}`, p); } } }
  for (let k = 0; k < 66; k++) rule(gg, k);
  draw(g, tint(grid, C.grid));

  // the headline: three lines, FIREBALLS edge to edge, staggered L/R/L, the first cap top on 32-grid row 7, one tight pitch (1.1 x cap height)
  const texts = ['FIREBALLS', 'RING IN', 'THE YEAR'];
  const HS = inkSafe(texts, { font: D, weight: 400, size: 176, gap: C.gap ?? 14, minGap: 6, word: 0.26 }, W - 2 * M, { finish: C.finish });
  const head = canvas(), R0 = C.row0 ?? 7, sides = ['L', 'R', 'L'];
  const cap = Math.max(...HS.lines.map((t) => t.box.h)), pitch = Math.round(cap * (C.lead ?? 1.1));
  const R = HS.lines.map((t, i) => place(head, t, { ...(sides[i] === 'R' ? { right: W - M } : { left: M }), top: M + R0 * GY32 + i * pitch }));
  console.log('head', HS.size, HS.o.gap, R.map((r) => [Math.round(r.x), Math.round(r.y), Math.round(r.w), Math.round(r.h)]));
  const near = alphaThr(blurred(head, C.clear ?? 10), 0.02), nd = near.g.getImageData(0, 0, near.width, near.height).data;
  const cl = C.clear ?? 10, hits = (x, y, w, h) => R.some((r) => x < r.x + r.w + cl && x + w > r.x - cl && y < r.y + r.h + cl && y + h > r.y - cl);
  const hitsInk = (x, y, w, h) => { for (let yy = Math.round(y * K); yy < (y + h) * K; yy += 3) for (let xx = Math.round(x * K); xx < (x + w) * K; xx += 3) if (nd[(yy * near.width + xx) * 4 + 3] > 20) return true; return false; };

  // the model: nights from 28 Dec (n = 0) to 12 Jan (n = 15), quarter hours from 18:00 (s = 0) to 07:45 (s = 55), UK (52 N).
  // ZHR: a sharp peak before dawn on 4 Jan plus a broad shoulder; seen rate = ZHR x sin(radiant altitude) (RA 15h20, Dec +49.5)
  const tp = 7 + 3.5 / 24, lat = 52 * Math.PI / 180, dec = 49.5 * Math.PI / 180, ra = 15.33;
  const rate = (n, s) => { const hr = 18 + s / 4, t = n + hr / 24, z = 1.5 + 110 * Math.exp(-0.5 * ((t - tp) / 0.3) ** 2) + 14 * Math.exp(-0.5 * ((t - tp) / 1.6) ** 2);
    const lst = (6.43 + 0.0657 * n + 1.0027 * hr) % 24, Ha = (lst - ra) * Math.PI / 12, alt = Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(Ha); return z * Math.max(0.05, alt); };
  let mx = 0, arg = null; const val = []; for (let n = 0; n < 16; n++) { val.push([]); for (let s = 0; s < 56; s++) { const r = rate(n, s); val[n].push(r); if (r > mx) { mx = r; arg = [n, s]; } } }
  const digit = (n, s) => (n === arg[0] && s === arg[1] ? 9 : Math.min(8, Math.max(1, Math.ceil(9 * Math.pow(val[n][s] / mx, C.gamma ?? 0.5)))));
  console.log('peak', arg, mx.toFixed(1));

  // the dates along the top row; the two peak nights boxed
  const dates = ['28', '29', '30', '31', '01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'];
  const boxes = canvas(); boxes.g.fillStyle = '#fff'; [6, 7].forEach((n) => { const r = g32(2 * n, 0, 2, 1); boxes.g.fillRect(r.x, r.y, r.w, r.h); });
  draw(g, tint(boxes, C.box)); snap('shape-labels', out);
  const top = canvas(), boxT = canvas();
  dates.forEach((d, n) => { const r = g32(2 * n, 0, 2, 1), q = (n === 6 || n === 7 ? boxT : top).g; q.font = `400 16px "${B}"`; q.letterSpacing = '-0.32px'; q.fillStyle = '#fff'; q.textAlign = 'center'; const m = q.measureText('0'); q.fillText(d, r.x + r.w / 2, r.y + r.h / 2 + m.actualBoundingBoxAscent / 2); });
  draw(g, tint(top, C.date)); draw(g, tint(boxT, C.boxText)); snap('text-dates', out);

  // the digits, one per night in the middle of its two columns, coloured by value; none within C.clear px of a headline line's box (the reference's rows stop where a name starts)
  const dig = Array.from({ length: 10 }, () => canvas());
  for (let n = 0; n < 16; n++) {
    for (let s = 0; s < 56; s++) { const r = g32(2 * n + (s % 2), 1 + (s >> 1), 1, 1); if (hits(r.x + r.w / 2 - 9, r.y + 8, 18, r.h - 16)) continue;
      const v = digit(n, s), q = dig[v].g; q.font = `400 24px "${B}"`; q.fillStyle = '#fff'; q.textAlign = 'center'; const m = q.measureText(String(v)); q.fillText(String(v), r.x + r.w / 2, r.y + r.h / 2 + m.actualBoundingBoxAscent / 2); }
    if (CAPTURE) { const p = canvas(); draw(p.g, out); for (let v = 1; v <= 9; v++) draw(p.g, tint(dig[v], C.dc[v - 1])); snap(`text-night-${String(n + 1).padStart(2, '0')}`, p); }
  }
  for (let v = 1; v <= 9; v++) draw(g, tint(dig[v], C.dc[v - 1]));
  if (!CAPTURE) snap('text-digits', out);

  // small type: furniture and sublines 1 and 2, four lines each, last baselines on the bottom margin
  const tx = { font: T, size: 16, weight: 400, lead: 1.15 };
  const furn = ['(Daily Poster)', '(No. 088, Day 6 of 12)', '(Tuesday 29 December)', '(BBC News)'];
  const subs = C.sublines.map((s) => balance(s, { ...tx, minW: 150, maxW: 320, lines: [4, 4], strict: true }));
  const sm = canvas(); [[furn, 0], [subs[0].lines, 12], [subs[1].lines, 22]].forEach(([ls, c]) => block(sm.g, ls, M + c * GX32, H - M, { ...tx, anchor: 'bottom' }));
  draw(g, tint(sm, C.text)); snap('text-small', out);

  snapLines(tint(head, C.type), R);
  const pr = (q, k) => {
    printAll(q, C, { seed: 8802, wear: 0.2 * k, spread: Math.min(0.85, 0.25 * k) });
    printHead(q, head, C.type, C.finish, { bg: C.paper, seed: 8803, wear: (HS.ink.wear || 0.35) * k, spread: Math.min(0.85, (HS.ink.spread || 0.3) * k) });
  };
  inkTrials(out, pr);
  pr(g, 1); snap('printed', out);
  stock(g, C.stock, 8804); snap('final', out);
  window.__info = { size: HS.size, R, peak: arg };
  return out;
};
