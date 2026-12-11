// No. 070 · Concept 3 · "The road / well taken" · CLASSIC (illustrated day without scamps) · EDITORIAL (Round 41: all
//   three sublines).
// Composition: The Met's watercolour of a long country road, cropped to the bend of the lane and its two big trees, is
//   thresholded into one ink (the vivid) on a dark ground and fills the sheet from the doubled-grid row 3 to row 13,
//   full width, a clear gap of dark above and below it. Four paper-pale strips cut straight across it on the doubled grid, like the rows of a running order:
//   the furniture on the first, then the brief's three sublines, one per strip, each with its number (01) (02) (03)
//   flush right, so the picture only shows between the rows. The headline is split: "The road" ranged left on the top
//   margin, "well taken" ranged right on the bottom margin, in Martian Mono sentence case. One small square in the
//   highlight sits where the lane disappears over the rise.
// Story in one line: the hour-long ode to a night drive on the M62 has won the Turner Prize.
// Everyday thing: a road you have driven so often you know every bend; Frost's "The Road Not Taken", turned round.
// Visual idea (an old painted road + a list of what happened = the road well taken): the familiar road read like a
//   programme, line by line.
// Image: image-02 (The Long Road, Argilla Road, Ipswich, ca. 1898-1912, The Met): a road bending away over a rise, the
//   same feeling of a road home as the M62 drive, in a picture old enough to carry "well taken".
// Headline arrangement: split top and bottom, ranged left / right (the one split today); the editorial rows in between.
// Inspiration digest 2026-w50: "List rows that slice the image" (the details as thin strips across the photo, numbers
//   flush right, the photo only between the rows).
// Type: Martian Mono Medium, sentence case (the pairing swapped: the text face as the headline), tight tracking.
// Finish and paper: copy on smooth: a photocopied running order, the kind handed out at a reading (a flat foil read
//   as silver; inked-deboss ghosted the small type in the strips).
// Mood check: calm, a little proud; the vivid ink keeps it warm rather than nostalgic.
window.POSTER = async () => {
  const C = __CW__;
  seed(7031);
  const D = 'Martian Mono', T = 'Martian Mono';
  await fonts([`500 100px "${D}"`, `400 16px "${T}"`]);
  const pic = await media('media/2026-12-11/image-02-2160.jpg');
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the headline, split: "The road" on the top margin ranged left, "well taken" on the bottom margin ranged right
  const HS = inkSafe(['The road', 'well taken'], { font: D, weight: 500, size: 160, gap: C.gap ?? 6, minGap: 4, word: 0.2 }, W - 2 * M, { finish: C.finish });
  HS.lines.forEach((l) => console.log(l.text, Math.round(l.box.w), HS.size));
  const head = canvas();
  const L2 = spreadWords(HS.lines, W - 2 * M);   // well taken: the word space opened so it runs margin to margin (Round 14)
  const R = pinInterlock(head, L2, ['L', 'R'], 1, 8);

  // the painting: doubled-grid rows 3 to 13 (clear of both headline lines), full width, one ink
  const band = { x: 0, y: M + ROW2 * (C.r0 ?? 3), w: W, h: ROW2 * ((C.r1 ?? 13) - (C.r0 ?? 3)) };
  const src = boxed(pic, band, { crop: C.crop });
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, src); snap('place-painting', p); }
  const Lv = levels(src, 0.02, 0.98);
  const ink = inter(lumMask(Lv, pct(Lv, C.p), { blur: 0.8 }), rectMask(band));
  if (CAPTURE) { const p = canvas(); draw(p.g, out); const gr = canvas(); draw(gr.g, Lv); gr.g.globalCompositeOperation = 'saturation'; gr.g.fillStyle = '#000'; gr.g.fillRect(0, 0, W, H); draw(p.g, inter(gr, rectMask(band))); snap('step-thr-1', p); }
  draw(g, tint(ink, C.ink));
  snap('step-thr-2', out);
  // where the lane goes over the rise: one square of the highlight
  { const s = 16, x = band.x + C.hlAt[0] * band.w, y = band.y + C.hlAt[1] * band.h; g.fillStyle = C.hl; g.fillRect(Math.round(x - s / 2), Math.round(y - s / 2), s, s); }
  snap('place-rise', out);

  // the rows: four strips on the doubled grid, each one doubled-grid row tall, the text centred in it
  const t = { font: T, size: 16, weight: 400, lead: 0.9, color: C.text };
  const furn = '(Daily Poster)  (No. 070)  (Friday 11 December)  (BBC News)';
  const SUBS = C.sublines;
  const rowsAt = C.rows ?? [4, 6, 8, 10];   // doubled-grid row indices
  const strips = canvas(), sm = canvas();
  const textW = COL * 6 - 24;
  rowsAt.forEach((k, i) => {
    const y = M + ROW2 * k;
    strips.g.fillStyle = '#fff'; strips.g.fillRect(0, y, W, ROW2);
    if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, tint(strips, C.strip)); snap(`shape-row-${i + 1}`, p); }
  });
  draw(g, tint(strips, C.strip));
  rowsAt.forEach((k, i) => {
    const y = M + ROW2 * k;
    const lines = i === 0 ? [furn] : balance(SUBS[i - 1], { ...t, minW: COL * 3, maxW: textW, lines: [2, 2], strict: true }).lines;
    const probe = block(canvas().g, lines, M, 0, t);
    block(sm.g, lines, M, Math.round(y + ROW2 / 2 - probe.h / 2), t);
    if (i > 0) { const lb = `(0${i})`, pb = block(canvas().g, [lb], 0, 0, t); block(sm.g, [lb], W - M, Math.round(y + ROW2 / 2 - pb.h / 2), { ...t, align: 'right' }); }
  });
  { const p = canvas(); draw(p.g, out); draw(p.g, tint(sm, C.text)); snap('text-small', p); }   // drawn after printAll (below), so the photocopy can't double it
  window.__info = { size: HS.size, R };

  snapLines(tint(head, C.type), R);
  const foil = /^(foil|varnish)/.test(C.finish);
  // inkSafe gives no usable wear or spread for the Ink Machine finishes (copy, crisp, bleed: NaN), so defaults
  const inkW = Number.isFinite(HS.ink.wear) ? HS.ink.wear : 0.3, inkS = Number.isFinite(HS.ink.spread) ? HS.ink.spread : 0.3;
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 7032, wear: 0.16 * k, spread: Math.min(0.85, 0.3 * k) });
    draw(gg, tint(sm, C.text));   // the small type on the strips: clean (Round 42: small type must read)
    printHead(gg, head, C.type, C.finish, foil ? { bg: C.bg, seed: 7033, light: 0.3 + 0.25 * k } : { bg: C.bg, seed: 7033, wear: inkW * k, spread: Math.min(0.85, inkS * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 7034);
  snap('final', out);
  return out;
};
