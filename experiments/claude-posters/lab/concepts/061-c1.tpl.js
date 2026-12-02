// No. 061 · Concept 1 · Combined (style day 5) · "RARE / RIVERS / RUN / CLEAR / AGAIN" · Onest Bold, all caps.
// Story in one line: chalk streams, clear spring-fed rivers found in only a few places on Earth, are being restored.
// Everyday thing: looking straight down a clear stream from the water's edge, weed waving, a trout's shadow under the
//   surface, someone fishing on the far bank.
// Visual idea: the river runs down the poster and so do the words: one word per line, stretched from the top margin to
//   the bottom margin, centred on the stream's own vanishing line (Round 46, the centred stretch; yesterday's was
//   alternating). Clear water + the run of the words = rare rivers running again.
// Image: scamp 02 (water-level, one-point perspective down the stream; its strong viewpoint), printed full bleed under
//   the type as one ink family (four flat tones of the day's blue, like a riso pull), the angler's red hat kept as the one
//   focal point. Combined pieces: the trout's patch of water pixelated big in a grid box, and the brief's clear-stream
//   photo (design-03, water running over stones) thresholded in a second grid box: real water beside drawn water.
// What changed from the last combined concept (056 c4): the illustration bleeds under the type instead of sitting in a
//   box, printed in one ink family; no card or tape: the textural pieces are printed grid boxes on the same sheet.
// Headline arrangement: the stretched one-word-per-line headline, centred.
// Finish and paper: riso on rough, scanned: the drawing and the type share one blue riso pull on a toothy stock.
// Mood check: bright, clear and moving; the dark weed at the foot keeps it grounded, nothing murky.
window.POSTER = async () => {
  const C = __CW__;
  seed(6111);
  const D = 'Onest', T = 'Onest';
  await fonts([`700 100px "${D}"`, `500 16px "${T}"`]);
  const sc = await img('/experiments/claude-posters/scamps/2026-12-02/scamp-02.png');
  const photo = await media('media/2026-12-02/design-03-2160.jpg');
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the scamp full bleed, then toned into four flat tones of one ink, the red hat kept
  const src = canvas(); cover(src.g, sc, { x: 0, y: 0, w: W, h: H }, { fy: 0.6 });
  draw(g, src);
  snap('place-illustration', out);
  const tones = C.tone.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
  const hl = [1, 3, 5].map((i) => parseInt(C.hl.slice(i, i + 2), 16));
  const toneIt = (levelsN) => {
    const c = canvas(); draw(c.g, src);
    const id = c.g.getImageData(0, 0, c.width, c.height), d = id.data;
    for (let p = 0; p < d.length; p += 4) {
      const r = d[p], gg = d[p + 1], b = d[p + 2];
      if (r > 170 && r - gg > 90 && r - b > 70) { d[p] = hl[0]; d[p + 1] = hl[1]; d[p + 2] = hl[2]; continue; }
      const l = (0.2126 * r + 0.7152 * gg + 0.0722 * b) / 255, k = Math.min(levelsN - 1, Math.floor(Math.pow(l, 1.1) * levelsN));
      const c2 = tones[Math.round(k * (tones.length - 1) / (levelsN - 1))]; d[p] = c2[0]; d[p + 1] = c2[1]; d[p + 2] = c2[2];
    }
    c.g.putImageData(id, 0, 0); return c;
  };
  if (CAPTURE) { const p = canvas(); draw(p.g, toneIt(2)); snap('step-tone-1', p); }
  draw(g, toneIt(4));
  snap('step-tone-2', out);
  const toned = canvas(); draw(toned.g, out);

  // (01) the trout's water, pixelated big in a grid box (cols 2-6, rows 5.5-7), cells dividing the box evenly
  const b1 = cell(2, 5.5, 4, 1.5);
  const pix = (n) => {
    // sampled on the box's own grid, so the cells start on its edge and divide its width evenly
    const s = b1.w / n, o = canvas(); const sw = n, sh = Math.round(b1.h / s);
    const t = document.createElement('canvas'); t.width = sw; t.height = sh; const tg = t.getContext('2d'); tg.imageSmoothingQuality = 'high';
    tg.drawImage(toned, b1.x * K, b1.y * K, b1.w * K, b1.h * K, 0, 0, sw, sh);
    const id = tg.getImageData(0, 0, sw, sh), d = id.data, P2 = C.pix.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
    const lm = (q) => 0.2126 * q[0] + 0.7152 * q[1] + 0.0722 * q[2];
    for (let i = 0; i < d.length; i += 4) { const l = lm([d[i], d[i + 1], d[i + 2]]); let bi = 0; P2.forEach((q, k) => { if (Math.abs(lm(q) - l) < Math.abs(lm(P2[bi]) - l)) bi = k; }); [d[i], d[i + 1], d[i + 2]] = P2[bi]; d[i + 3] = 255; }
    tg.putImageData(id, 0, 0);
    o.g.imageSmoothingEnabled = false; o.g.drawImage(t, b1.x, b1.y, b1.w, sh * s);
    return inter(o, rectMask(b1));
  };
  if (CAPTURE) for (const [n, k] of [[1, 32], [2, 6], [3, 16]]) { const p = canvas(); draw(p.g, out); draw(p.g, pix(k)); snap(`step-pix-${n}`, p); }
  draw(g, pix(10));
  snap('step-pix-4', out);

  // (02) the real stream, thresholded in a grid box (cols 6-8, rows 6-8, bleeding off the right edge and the foot)
  const b2 = { x: M + 6 * COL, y: M + 6 * ROW, w: W - (M + 6 * COL), h: H - (M + 6 * ROW) };
  const pc = canvas(); pc.g.fillStyle = C.photo[0]; pc.g.fillRect(b2.x, b2.y, b2.w, b2.h);
  const ph = canvas(); clip(ph.g, b2, () => cover(ph.g, photo, b2, { crop: [0.35, 0.45, 0.5, 0.5] }));
  const PL = levels(ph, 0.03, 0.97);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, ph); snap('step-thr-1', p); }
  draw(pc.g, tint(inter(lumMask(PL, pct(PL, 0.6), { blur: 0.4 }), rectMask(b2)), C.photo[1]));
  draw(g, pc);
  snap('step-thr-2', out);

  // the headline: one word per line, centred, first cap height on the top margin, last ink on the bottom margin
  const HS = inkSafe(C.lines, { font: D, weight: 700, size: 240, gap: 30, minGap: 10, word: 0.3 }, W - 2 * M, { preset: 'riso', wear: 0.12, spread: 0.18 });
  const head = canvas(), R = stretchStack(head, HS.lines, C.lines.map(() => 'C'));

  // the small type beside the shortest lines, first cap on a row line, clear of the headline by 32
  const t = { font: T, size: 16, weight: 500, lead: 0.9, color: C.type };
  // five lines each (the date split over two), so both blocks fit the gaps beside RUN
  const furn = C.furniture5;
  const sub = balance(C.subline, { ...t, minW: 140, maxW: 200, lines: [furn.length, furn.length], strict: true });
  const fits = (r) => R.every((q) => r.x > q.x + q.w + 28 || r.x + r.w < q.x - 28 || r.y > q.y + q.h + 28 || r.y + r.h < q.y - 28);
  const spot = (w, side) => { for (const row of [3, 3.5, 2.5, 4, 2, 4.5, 5, 1.5, 1, 5.5, 6]) { const r = { x: side === 'L' ? M : W - M - w, y: M + row * ROW, w, h: 72 }; if (fits(r)) return r; } throw new Error('no room for the small type'); };
  const mc = canvas(10, 10).g; mc.font = `500 16px "${T}"`; mc.letterSpacing = '-0.32px';
  const fw = Math.max(...furn.map((l) => mc.measureText(l).width));
  // both blocks on the same row line (Round 31): the first row where both sides are clear
  let row = null; for (const rr of [3, 3.5, 2.5, 4, 2, 4.5, 5, 1.5, 1, 5.5, 6]) { const a = { x: M, y: M + rr * ROW, w: fw, h: 72 }, b = { x: W - M - sub.w, y: M + rr * ROW, w: sub.w, h: 72 }; if (fits(a) && fits(b)) { row = rr; break; } }
  if (row == null) throw new Error('no shared row ' + JSON.stringify(R.map((q) => [q.x, q.y, q.w, q.h].map(Math.round))) + ' fw ' + fw + ' sw ' + sub.w + ' size ' + HS.size);
  const sm = canvas();
  block(sm.g, furn, M, M + row * ROW, t);
  block(sm.g, sub.lines, W - M, M + row * ROW, { ...t, align: 'right' });
  if (CAPTURE) { const pre = canvas(); draw(pre.g, out); draw(pre.g, sm); snap('text-small', pre); }
  draw(g, tint(alphaThr(blurred(sm, 3), 0.12), C.clear));   // a tight knockout round each letter, after the type (Round 47)
  draw(g, sm);
  snap('step-shadow-1', out);
  snapLines(tint(head, C.type), R);
  const boxes = [b1, b2];
  inkTrials(out, (gg, k) => { printAll(gg, C, { seed: 6112, bg: C.bg, boxes, wear: 0.3 * k, spread: Math.min(0.85, 0.5 * k) }); printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: 6113, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) }); });
  printAll(g, C, { seed: 6112, bg: C.bg, boxes });
  printHead(g, head, C.type, C.finish, { bg: C.bg, seed: 6113, wear: HS.ink.wear, spread: HS.ink.spread });
  snap('printed', out);
  stock(g, C.stock, 6114);
  scan(g, 6115);
  snap('final', out);
  return out;
};
