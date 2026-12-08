// No. 067 · Concept 2 · EDITORIAL (Round 41: all three brief HEADLINES at one size, hierarchy by colour alone) ·
//   "The year / everyone wanted" (ours) with "Fortune / on the wall" and "Twelve months / of luck" ghosted · CLASSIC.
// Story in one line: bank branches have run out of the free calendars; apology notes are taped to the doors.
// Everyday thing: a tear-off wall calendar on its red string, and an empty display where the giveaways used to hang.
// Visual idea (calendar x 16 - 15 = sold out): the wall of giveaways. One photo of a tear-off calendar repeated in
//   sixteen tall cells on the grid, on one strong orange field (Round 42), the same image in every cell: in fifteen only
//   the binding bar and the string are left, the pad torn away; one calendar is still whole, its "28" the blue
//   highlight. Grid boxes on the grid, the photo photocopied into the ink like the notices on the doors.
// Image: design-02 (a tear-off day calendar on a white wall, red string, big 28 / 29): the everyday object itself, its
//   bar and string still read as "a calendar hung here" when the pages are gone.
// Inspiration digest 2026-w50: "Tall narrow cells" (the sheet cut into tall narrow cells of one treated image, the eye
//   zigzagging along them).
// Headline arrangement: all three brief headlines set together at ONE size, two lines each, stepping one column at a
//   time down the top half (h1 on column 0, h2 on column 1, ours on column 2), one leading for all six lines; ours in
//   the ink, the other two ghosted. "everyone wanted" runs from the column-2 line to the right margin.
// Type: Instrument Sans SemiBold, sentence case (the brief's text face as the headline sans); small type Instrument
//   Sans Medium in the top-right corner, beside "Fortune".
// Finish and paper: copy on photocopy: the photocopied sorry-we're-out notice, toner grain and streaks; paper ground.
// Mood check: wry, gently comic (everyone took one), with the one left over as a small hope; not a cold empty shop.
window.POSTER = async () => {
  const C = __CW__;
  seed(6721);
  const T = 'Instrument Sans';
  await fonts([`600 100px "${T}"`, `500 16px "${T}"`]);
  const cal = await media('media/2026-12-08/design-02-2160.jpg');
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the orange field: full bleed from the row-4 line down
  const fy = M + 4 * ROW;
  g.fillStyle = C.field; g.fillRect(0, fy, W, H - fy);
  snap('shape-field', out);

  // one calendar, built once at its cell size: page (pale), ink (photocopied darks), the orange numerals, the blue 28
  const crop = [360 / 1600, 440 / 2246, 900 / 1600, 1440 / 2246];
  const cw = C.calW ?? 104, ch = cw * 1440 / 900;
  const ref = canvas(); cover(ref.g, cal, { x: 0, y: 0, w: cw, h: ch }, { crop });
  const poly = (pts) => { const c = canvas(); c.g.fillStyle = '#fff'; c.g.beginPath(); pts.forEach(([x, y], i) => c.g[i ? 'lineTo' : 'moveTo'](x * cw, y * ch)); c.g.closePath(); c.g.fill(); return c; };
  const page = poly([[0.031, 0.083], [0.912, 0.108], [0.905, 0.972], [0.044, 0.979]]);
  const all = rectMask({ x: 0, y: 0, w: cw, h: ch });
  const hue = (fn) => { const c = canvas(), id = ref.g.getImageData(0, 0, ref.width, ref.height), d = id.data;
    for (let i = 0; i < d.length; i += 4) { const on = fn(d[i], d[i + 1], d[i + 2]); d[i] = d[i + 1] = d[i + 2] = 255; d[i + 3] = on ? 255 : 0; }
    c.g.putImageData(id, 0, 0); return c; };
  const blueM = inter(hue((r, gg, b) => b > 120 && b - r > 60), poly([[0.24, 0.16], [0.54, 0.16], [0.54, 0.37], [0.24, 0.37]]));   // the 28 only: the one focal mark
  const redM = hue((r, gg, b) => r > 150 && r - b > 70 && r - gg > 40);
  const inkM = cut(inter(lumMask(levels(ref, 0.02, 0.98), C.tInk, { invert: true, blur: 0.5 }), all), union(blueM, inter(redM, page)));   // the other blue print (the small kanji) photocopies into the ink
  const string = cut(redM, page);
  const whole = canvas(); draw(whole.g, tint(page, C.page)); draw(whole.g, tint(inkM, C.ink)); draw(whole.g, tint(string, C.string ?? C.ink)); draw(whole.g, tint(inter(redM, page), C.red)); draw(whole.g, tint(blueM, C.hl));
  // torn: only the binding bar and the string are left
  const barCut = rectMask({ x: 0, y: 0, w: cw, h: ch * 0.152 });
  const torn = inter(union(tint(inter(page, barCut), C.page), tint(inter(inkM, barCut), C.ink), tint(inter(string, barCut), C.string ?? C.ink)), barCut);

  // sixteen cells: eight columns by two (each a column wide and two rows tall), the calendar hanging in the middle of
  // its column with its string a third of a row below the cell's top line
  const keepAt = C.keep ?? [1, 5];
  for (let r = 0; r < 2; r++) for (let c = 0; c < 8; c++) {
    const x = M + c * COL + (COL - cw) / 2, y = fy + r * 2 * ROW + ROW / 3 - 0.035 * ch;
    const isWhole = r === keepAt[0] && c === keepAt[1];
    offset(g, isWhole ? whole : torn, x, y);
    if (isWhole) window.__whole = { x, y, w: cw, h: ch };
  }
  snap('place-calendars', out);

  // the three headlines: one size, two lines each, stepping one column; ours last. Size: "everyone wanted" from the
  // column-2 line to the right margin.
  const heads = [['Fortune', 'on the wall'], ['Twelve months', 'of luck'], ['The year', 'everyone wanted']];
  const o = { font: T, weight: 600, gap: C.gap ?? 30, minGap: 10, word: 0.24 };
  const span = W - M - (M + 2 * COL);
  const w100 = setOptical('everyone wanted', { ...o, size: 100 }).box.w;
  o.size = Math.floor(100 * span / w100 / 8) * 8;
  let lo = -20, hi = 80;
  for (let i = 0; i < 20; i++) { const mid = (lo + hi) / 2; if (setOptical('everyone wanted', { ...o, gap: mid }).box.w > span) hi = mid; else lo = mid; }
  o.gap = lo;
  const ink = inkSafe(['everyone wanted'], { ...o }, span, { finish: C.finish, preset: 'copy', wear: 0.3, spread: 0.25 }).ink;
  const pitch = Math.round(o.size * (C.lead ?? 0.98));
  const ours = canvas(), ghost = canvas(), R = [];
  let b = null;
  heads.forEach((hl, i) => hl.forEach((tx, j) => {
    const t = setOptical(tx, o);
    if (b === null) b = M + (t.base - t.box.y);   // first cap height on the top margin
    else b += pitch;
    R.push(place(i === 2 ? ours : ghost, t, { left: M + i * COL, top: b - (t.base - t.box.y) }));
    console.log(tx, Math.round(t.box.w), o.size, o.gap.toFixed(1), '|', pairGaps(t));
  }));

  // small type in the top-right corner: furniture on column 5, the subline on columns 6-8, first caps on the top margin
  const tt = { font: T, size: 16, weight: 500, lead: 0.9, color: C.text };
  const furn = ['(Daily Poster)', '(No. 067)', '(Tuesday 8 December)', '(The Guardian)'];
  const sub = balance('Branches have taped apologies to their doors as customers queue for a calendar that costs nothing.', { ...tt, minW: 150, maxW: 2 * COL - 8, lines: [4, 4], strict: true });
  const sm = canvas();
  const fb = block(sm.g, furn, M + 5 * COL, M, tt);
  const sb = block(sm.g, sub.lines, M + 6 * COL + COL / 2, M, tt);
  draw(g, sm);
  snap('text-small', out);
  window.__info = { size: o.size, gap: o.gap, pitch, R, fb, sb, sub: sub.lines, lastInk: R[5].y + R[5].h, fy };

  snapLines(union(tint(ghost, C.ghost), tint(ours, C.type)), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 6722, wear: 0.3 * k, spread: Math.min(0.85, 0.3 * k), shapes: [] });
    printHead(gg, ghost, C.ghost, C.finish, { bg: C.bg, seed: 6723, wear: ink.wear * k, spread: Math.min(0.85, ink.spread * k) });
    printHead(gg, ours, C.type, C.finish, { bg: C.bg, seed: 6724, wear: ink.wear * k, spread: Math.min(0.85, ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 6725);
  snap('final', out);
  return out;
};
