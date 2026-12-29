// grid: 32
// No. 088 · Concept 2 · "Let / it / glow" · MOODBOARD day (STYLE Rounds 101 to 105)
// From Ben's screenshot moodboard/088/02 (the SY3 Sleepwalker release-party flyer: small white type inside black, red and
//   blue pill-shaped bars stepped across an off-white sheet, the bars breaking up into rows of soft, blurred coloured dots).
// Taken: its energy and two moves: type that lives inside rounded bars, and bars that break up into rows of soft dots
//   (density at the ends of the bars, a big open field between them).
// Changed: the bars became meteors. Each is one long streak running in from the left edge, all parallel, as a shower's
//   trails are, with its head on the right margin and its tail breaking into blobs and then specks that trail off the
//   sheet, so the "glitch" of the reference becomes a fireball fragmenting. The type went from small to display size, one
//   word to a streak (the headline as three meteors), knocked out of the bar in the night colour. The sheet went from
//   off-white to the night (maroon), the reference's CMYK dots to the day's greens, pale and mauve, and the one sugarplum
//   point is the dot of the i: a single fireball. Words are the brief's.
// Composition: A deep maroon night. Three fat rounded streaks cross the sheet from the left edge to the right margin, one
//   on the top margin, one through the middle, one on the bottom margin, in lime, pale and pale green. Each carries one
//   word of the headline in PP Mori Extrabold sentence case, Let, it, glow, at one size, ranged right at the head of the
//   streak, the letters cut out in the night colour. Towards the left each streak breaks into a chain of round blobs that
//   shrink, then a scatter of soft specks in rows above and below, running off the left edge. The dot of the i glows
//   sugarplum. Between the streaks the night is open; the furniture and the subline sit in it as small pale type, each line
//   in its own small mauve pill, ranged left on 32-grid column 20, on the clear right half of the night between the streaks' heads.
// Story in one line: the Quadrantid shower, known for bright fireballs, is lighting up the sky as 2026 turns into 2027.
// Everyday thing: lying back on a cold night and catching a streak of light, then another, all from the same direction.
// Visual idea: the headline's words as the meteors themselves = the sky glowing; the three streaks parallel like a real
//   shower's trails.
// Image: none; the streaks are the picture.
// Type: PP Mori (Pangram Pangram; type-specimens.md, 20 Dec: taglines in sentence case, Black, Extrabold and Regular marked).
//   Extrabold, sentence case as the specimen sets it, ordinary tight tracking (the words sit alone in their bars). Small type
//   Mori Regular.
// Festive asset: none: the night and the glow carry the season (no fairy lights: the dots are the lights here, Round 108).
// crisp route: a flat graphic poster where the headline is knocked out of shapes and small type sits on shapes (Round 107):
//   drawn sharp, type printed whole with typePrint at its size, then paperTexture (Rounds 102 to 104). Finish screen, uncoated.
// Headline arrangement: the stretched one word per line, ranged right (Round 46), each word at the head of its streak.
// Sublines: 1 reads cold (it names the shower and says what is happening).
// Ground: the one colour ground today (maroon night).
// Mood check: joyful and quiet at once, a party in the sky; the dark ground keeps it a night, the soft dots keep it a glow.
window.POSTER = async () => {
  const C = __CW__; seed(8811);
  const D = 'PPMori-Extrabold', T = 'PPMori-Regular';
  await fonts([`400 100px "${D}"`, `400 16px "${T}"`]);
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H); snap('bg', out);

  // the words, one size; the streaks seven 32-grid rows tall, tops on rows 0, 12.5 and 25 (the last on the bottom margin)
  const words = ['Let', 'it', 'glow'], S = C.size ?? 280, ph = 7 * GY32, rows = [0, 12.5, 25];
  const mt = canvas(10, 10).g; mt.font = `400 ${S}px "${D}"`; const xh = mt.measureText('x').actualBoundingBoxAscent;
  const lines = words.map((w) => setOptical(w, { font: D, weight: 400, size: S, gap: C.gap ?? 30, minGap: 10 }));
  const head = canvas(), tittle = canvas(), pills = [], R = [];
  lines.forEach((t, i) => {
    const y0 = M + rows[i] * GY32, base = y0 + (ph + xh) / 2;   // optical centring: x-height top gap = baseline gap (Round 95)
    const r = place(head, t, { right: W - M - ph * 0.42, top: base - (t.base - t.box.y) }); R.push(r);
    pills.push({ y: y0, h: ph, x1: W - M, solid: r.x - S * (C.lead ?? 0.55), base });
  });
  // the dot of the i: the ink of 'it' above its x-height
  { const r = R[1], b = pills[1].base, q = tittle.g; draw(q, head); q.globalCompositeOperation = 'destination-in'; q.fillStyle = '#fff'; const iw = mt.measureText('i').actualBoundingBoxRight + 2; q.fillRect(r.x - 4, r.y - 4, iw + 4, b - xh - 6 - (r.y - 4)); }
  const headMain = cut(head, tittle);

  // the streaks: a solid rounded bar from `solid` to the right margin, then towards the left a chain of shrinking blobs and
  // rows of soft specks running off the left edge
  const bar = (q, p) => { q.beginPath(); q.roundRect(p.solid, p.y, p.x1 - p.solid, p.h, p.h / 2); q.fill(); };
  const barM = pills.map((p) => { const c = canvas(); c.g.fillStyle = '#fff'; bar(c.g, p); return c; });
  const dots = canvas(), pick = () => C.dots[Math.floor(rand() * C.dots.length)];
  const dotLayers = {}; const dot = (x, y, d, col) => { if (!dotLayers[col]) dotLayers[col] = canvas(); const q = dotLayers[col].g; q.fillStyle = '#fff'; q.beginPath(); q.arc(x, y, d / 2, 0, Math.PI * 2); q.fill(); };
  const chain = (p, i) => {
    const cy = p.y + p.h / 2; let edge = p.solid, d = p.h * (C.blob0 ?? 0.7), gap = 3;
    // blobs: each smaller than the last and a little further off, the first two in the bar's own colour, then mixed
    for (let k = 0; edge > -60 && d > 9; k++) { const cx = edge - gap - d / 2; dot(cx, cy + (rand() - 0.5) * Math.min(k, 4) * 5, d, k < 2 ? C.pill[i] : pick()); edge = cx - d / 2; d *= 0.86; gap += 3; }
    // specks in rows above and below the tail, smaller and sparser to the left, never over the solid bar
    [-2, -1, 1, 2].forEach((lane) => { const a = Math.abs(lane), ly = cy + Math.sign(lane) * p.h * [0, 0.38, 0.56, 0.7][a]; for (let k = 0; k < 56; k++) { const xx = p.solid + p.h * 0.25 - Math.pow(rand(), 1.4) * (p.solid + p.h * 0.25 + 30), f = clamp(xx / p.solid), dd = (7 + rand() * 30) * (0.25 + 0.75 * f) * [1, 1, 0.75, 0.5][a]; if (dd < 5 || rand() < 0.2) continue; dot(xx, ly + (rand() - 0.5) * 14, dd, pick()); } });
  };
  pills.forEach((p, i) => chain(p, i));
  const soft = (m) => { const c = canvas(), q = c.g; q.filter = `blur(${(C.soft ?? 1.6) * K}px)`; draw(q, m); q.filter = 'none'; return c; };

  if (CAPTURE) barM.forEach((m, i) => { const p = canvas(); draw(p.g, out); barM.slice(0, i + 1).forEach((mm, j) => draw(p.g, tint(mm, C.pill[j]))); snap(`shape-streak-${i + 1}`, p); });
  barM.forEach((m, i) => draw(g, tint(inkEdge(m, 0.3, 8812 + i), C.pill[i])));
  if (CAPTURE) { const p = canvas(); draw(p.g, out); Object.entries(dotLayers).forEach(([col, m]) => draw(p.g, tint(m, col))); snap('place-dots', p); }
  Object.entries(dotLayers).forEach(([col, m], k) => draw(g, tint(soft(inkEdge(m, 0.3, 8820 + k)), col)));
  snap('step-soft-1', out);

  // small type: the furniture and subline 1, each line in its own small pill (tight, Round 68), ranged left on 32-grid columns
  const tx = { font: T, size: 16, weight: 400, lead: 1.5 };
  const furn = ['(Daily Poster)', '(No. 088)', '(Tuesday 29 December)', '(BBC News)', '(Day 6 of 12)'];
  const sub = balance(C.sublines[0], { ...tx, minW: 180, maxW: 300, lines: [3, 5], strict: false }).lines;
  const smT = canvas(), smP = canvas(); smP.g.fillStyle = '#fff';
  const pillBlock = (ls, x, y) => { const b = block(smT.g, ls, x, y, { ...tx, color: '#fff' }), q = canvas(10, 10).g; q.font = `400 16px "${T}"`; q.letterSpacing = '-0.32px';
    ls.forEach((l, j) => { const m = q.measureText(l), cap = q.measureText('H').actualBoundingBoxAscent, by = b.y + cap + j * 16 * tx.lead, w = m.actualBoundingBoxRight + m.actualBoundingBoxLeft; smP.g.beginPath(); smP.g.roundRect(x - 7, by - cap - 4.5, w + 14, cap + 9, (cap + 9) / 2); smP.g.fill(); }); return b; };
  pillBlock(furn, M + 7 + (C.fx ?? 20) * GX32, M + (C.fr ?? 9) * GY32);
  pillBlock(sub, M + 7 + (C.sx ?? 20) * GX32, M + (C.sr ?? 21.5) * GY32);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, tint(smP, C.chip)); snap('shape-chips', p); }
  draw(g, tint(smP, C.chip)); draw(g, typePrint(smT, 16, C.small, { seed: 8831 })); snap('text-small', out);

  // the headline, knocked out of the streaks in the night colour; the dot of the i in the highlight
  snapLines(tint(headMain, C.bg), R);
  const pr = (q, k) => { lines.forEach(() => 0); draw(q, typePrint(headMain, S, C.bg, { finish: C.finish, bg: C.pill[0], seed: 8832 })); draw(q, typePrint(tittle, 60, C.hl, { seed: 8833 })); paperTexture(q, C.stock, 8834, { ink: 0.08 * k, paper: 0 }); };
  inkTrials(out, (q, k) => pr(q, k > 1.5 ? 3 : k > 1 ? 1.8 : 0.25));
  pr(g, 1); snap('printed', out);
  paperTexture(g, C.stock, 8834, { ink: 0 }); snap('final', out);
  window.__info = { R, S };
  return out;
};
