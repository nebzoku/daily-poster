// No. 067 · Concept 1 · "Twelve months / of luck" · CLASSIC (style day 1: (67 - 57) % 5 + 1 = 1).
// Story in one line: South Korean banks have run out of the free new-year calendars customers keep as charms for wealth.
// Everyday thing: the year-planner page, twelve little month grids of dates, and a gold coin for luck.
// Visual idea (the year + a gold coin = twelve months of luck): the whole of 2027 is typeset as a real calendar, twelve
//   month grids on the 8 x 8 grid, every day a numeral. A gold coin is overprinted on the year, thresholded into two
//   inks (its face and its relief: the bull, the ring of rays), and the days flip colour where they cross it (XOR), so
//   the coin and the year are one printed thing. Outside it the days stay ghosted. One day is blue: 6 February,
//   Seollal, the lunar new year.
// Image: image-09, the Met's gold coin dated 1028 AH / 1619 CE, a zodiac coin with a bull (Taurus): a coin that is
//   itself a month, round and clear, with a bold silhouette that survives being seen through type.
// Data-driven type (classic list): 2027's real dates (1 January is a Friday), Sunday-first weeks, labels as numbers
//   only (01)-(12) (Round 38).
// Headline arrangement: split top and bottom: "Twelve months" edge to edge on the top margin ranged left, "of luck"
//   ranged right on the bottom margin (the only split arrangement today); furniture and subline in the bottom-left
//   corner beside "of luck", last baselines on the bottom margin.
// Type: Young Serif sentence case, tight (the brief's display serif: today's serif-in-sentence-case option);
//   Instrument Sans for the numerals and small type.
// Finish and paper: foil-colour on smooth: a bright orange foil headline, like the stamped title on a bank's gift
//   calendar, on a clean smooth sheet (no gold: the foil is the palette's orange).
// Mood check: warm, hopeful, a little precious; the dark ground and glowing coin feel like a lucky charm, not a sale.
window.POSTER = async () => {
  const C = __CW__;
  seed(6701);
  const D = 'Young Serif', T = 'Instrument Sans';
  await fonts([`400 100px "${D}"`, `500 16px "${T}"`]);
  const coin = await media('media/2026-12-08/image-09-2160.jpg');
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the headline: "Twelve months" edge to edge on the top margin, "of luck" ranged right on the bottom margin
  // one size (168, a multiple of 8) and one tracking for both lines, solved so the top line runs margin to margin;
  // inkSafe only supplies the ink to print with (the finish's own test)
  const o = { font: D, weight: 400, size: C.size ?? 144, minGap: C.minGap ?? 2, word: 0.22 };
  let lo = -40, hi = 70;
  for (let i = 0; i < 20; i++) { const mid = (lo + hi) / 2; if (setOptical('Twelve months', { ...o, gap: mid, kern: { 11: 14 } }).box.w > W - 2 * M) hi = mid; else lo = mid; }
  o.gap = lo;
  const kern = { 'Twelve months': { 11: 14 } };   // t–h: the crossbar sits almost on the h's stem, opened by eye
  const HS = { lines: ['Twelve months', 'of luck'].map((tx) => setOptical(tx, { ...o, kern: kern[tx] || {} })), size: o.size, ink: inkSafe(['Twelve months'], { ...o }, W - 2 * M, { finish: C.finish }).ink };
  HS.lines.forEach((t) => console.log(t.text, Math.round(t.box.w), o.size, o.gap.toFixed(1), '|', pairGaps(t)));
  const head = canvas();
  const R = pinInterlock(head, HS.lines, ['L', 'R'], 1);

  // the year 2027: twelve month grids, four across (two grid columns each) and three down (two grid rows each), from
  // the row-1 line to the row-7 line
  const y0f = M + ROW, y1f = M + 7 * ROW;
  const nums = canvas(), labs = canvas(), hlM = canvas();
  const pad = 10, cw = (2 * COL - 2 * pad) / 7, rowH = (2 * ROW - 84) / 6;   // one pitch for the weekday row and the six weeks (Ben, 8 Dec: days matched with the numbers)
  for (const c of [nums, labs, hlM]) { c.g.fillStyle = '#fff'; c.g.textBaseline = 'alphabetic'; }
  const tf = { font: T, size: 16, weight: 500, color: '#fff' };
  for (let m = 0; m < 12; m++) {
    const xb = M + (m % 4) * 2 * COL, x0 = xb + pad, y0 = y0f + Math.floor(m / 4) * 2 * ROW;
    block(labs.g, [`(${String(m + 1).padStart(2, '0')})`], xb, y0, tf);   // the label on the column line
    labs.g.font = `500 16px "${T}"`; labs.g.textAlign = 'center';
    'SMTWTFS'.split('').forEach((d, k) => labs.g.fillText(d, x0 + cw * (k + 0.5), y0 + 44));
    const first = new Date(2027, m, 1).getDay(), days = new Date(2027, m + 1, 0).getDate();
    for (let d = 1; d <= days; d++) {
      const k = first + d - 1, col = k % 7, row = Math.floor(k / 7);
      const cx = x0 + cw * (col + 0.5), by = y0 + 44 + rowH * (row + 1);
      const tgt = (m === 1 && d === 6 && !C.hlEye) ? hlM : nums;   // 6 February 2027: Seollal (unless the highlight goes on the coin)
      tgt.g.font = `500 16px "${T}"`;   // the same size, weight and alignment as the subline and the weekday letters (Ben, 8 Dec)
       tgt.g.textAlign = 'center'; tgt.g.fillText(String(d), cx, by);
    }
  }

  // the coin, a disc centred in the field
  // C.circle (Ben, 8 Dec, 1A alt): the coin trimmed to a perfect circle whose edges sit on grid lines (left and right
  // on column lines c0 and c1, top on row line r)
  let dia = C.dia ?? 940, cx = W / 2, cy = (y0f + y1f) / 2 + 12;
  if (C.circle) { const [c0, c1, r] = C.circle; dia = (c1 - c0) * COL; cx = M + (c0 + c1) / 2 * COL; cy = M + r * ROW + dia / 2; }
  const cr = { x: cx - dia / 2, y: cy - dia / 2, w: dia, h: dia };
  const src = canvas();
  if (C.circle) { const k = C.circleZoom ?? 1.07, zr = { x: cx - dia * k / 2, y: cy - dia * k / 2, w: dia * k, h: dia * k }; clip(src.g, { ...cr, round: true }, () => cover(src.g, coin, zr, { crop: C.crop })); }
  else cover(src.g, coin, cr, { crop: C.crop });
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, src); snap('place-coin', p); }
  const Lv = levels(src, 0.03, 0.97);
  const disc = C.circle ? circleMask(cx, cy, dia / 2) : alphaThr(blurred(lumMask(Lv, C.tDisc, { blur: 2 }), 4), 0.5);
  const bright = inter(alphaThr(blurred(lumMask(Lv, C.tBright, { blur: 3 }), 2.5), 0.5), disc);   // calmed (Round 57): the relief as bold shapes, not specks
  const relief = cut(disc, bright);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, tint(disc, C.relief)); draw(p.g, tint(bright, C.coin)); snap('step-coin-1', p); }

  // the year first, ghosted; then the coin overprinted, the days flipping colour where they cross it
  const days = union(nums, labs);
  draw(g, tint(days, C.ghost)); draw(g, tint(hlM, C.ghost));
  snap('step-coin-2', out);
  let keepCoin = null;
  if (C.lumCoin) {
    // Ben, 8 Dec (1A alt): no threshold, the coin as a luminance mask: its brightness becomes the orange's opacity over
    // the ground, so the relief keeps every soft tone; the days darken in step with it
    const la = (() => { const c = canvas(), id = Lv.g.getImageData(0, 0, Lv.width, Lv.height), d = id.data;
      for (let i = 0; i < d.length; i += 4) { const l = (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255; d[i] = d[i + 1] = d[i + 2] = 255; d[i + 3] = Math.max(C.lumFloor ?? 0, Math.pow(Math.max(0, (l - (C.lumLo ?? 0.08)) / (1 - (C.lumLo ?? 0.08))), C.lumGamma ?? 0.8)) * d[i + 3]; }   // lumFloor: a floor inside a trimmed circle so its perfect edge reads
      c.g.putImageData(id, 0, 0); return inter(c, disc); })();
    draw(g, tint(la, C.coin));
    if (C.diffDays) {
      // Ben, 8 Dec (circle alt): the days read like a difference blend, kept inside the palette (Round 60): over the
      // coin's bright tones they print dark, over its dark tones pale, the switch following the coin's softened tone
      const lit = alphaThr(blurred(la, C.diffBlur ?? 5), C.diffT ?? 0.5);
      draw(g, tint(inter(days, lit), C.onCoin));
      draw(g, tint(cut(inter(days, disc), lit), C.onDark));
    } else draw(g, tint(inter(days, la), C.onCoin));
    keepCoin = disc;
  } else {
    draw(g, tint(relief, C.relief)); draw(g, tint(bright, C.coin));
    draw(g, tint(inter(days, bright), C.onCoin)); draw(g, tint(inter(days, relief), C.onRelief));
  }
  snap('step-coin-3', out);
  if (C.hlEye && C.lumCoin) {
    // Ben, 8 Dec: the blue goes on the coin itself, the bull's eye (measured on the photo as a fraction of the crop)
    const k = C.circle ? (C.circleZoom ?? 1.07) : 1, ex = cx + (C.hlEye[0] - 0.5) * dia * k, ey = cy + (C.hlEye[1] - 0.5) * dia * k;
    draw(g, tint(circleMask(ex, ey, C.hlR ?? 8), C.hl));
    window.__eye = [ex, ey];
    snap('place-eye', out);
  } else { draw(g, tint(hlM, C.hl)); snap('place-seollal', out); }

  // small type in the bottom-left corner beside "of luck": furniture on column 0, the subline on column 2, both four
  // lines, last baselines on the bottom margin
  const t = { font: T, size: 16, weight: 500, lead: 0.9, color: C.text, anchor: 'bottom' };
  const furn = ['(Daily Poster)', '(No. 067)', '(Tuesday 8 December)', '(The Guardian)'];
  const sub = balance('South Korean banks are running out of free new-year calendars that customers believe will bring them wealth.', { ...t, minW: 180, maxW: 2 * COL - 16, lines: [4, 4], strict: true });
  const sm = canvas();
  const base = H - M;
  block(sm.g, furn, M, base, t);
  const sb = block(sm.g, sub.lines, M + 2 * COL, base, t);
  draw(g, sm);
  snap('text-small', out);
  window.__info = { size: o.size, R, sub: sub.lines, sb, gapToHead: R[1].x - (sb.x + sb.w) };

  snapLines(tint(head, C.type), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 6711, wear: 0.15 * k, spread: Math.min(0.85, 0.25 * k), ...(keepCoin ? { shapes: [keepCoin] } : {}) });   // a smooth coin keeps its tones, its edge printed
    printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: 6712, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 6713);
  snap('final', out);
  return out;
};
