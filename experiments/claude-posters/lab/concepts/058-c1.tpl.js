// No. 058 · Concept 1 · "Forty years / then one calf" · TYPE, SCANNED PAPER AND HANDWRITING (style day 2).
// Story in one line: Longleat has its first hippo calf in more than forty years, born from a European breeding plan.
// Everyday thing: a number on a birthday card; a sleeping baby animal curled up.
// Visual idea: one giant "40" fills the sheet (forty years) and a hippo's face looks out of the 0's counter, as if the
//   whole wait was there to hold it. The numerals are the years; the one small living thing is the calf.
// Image: a hippo looking straight out of the water (Glen Michaelsen, Unsplash, from the day's illustration references),
//   thresholded into the counter: ears, eyes and nostrils say hippo at a glance (Ben, 29 Nov: the faience figure read
//   as an elephant). Its body in the highlight, its darkest features in the ink. Real handwriting from the day's scans doodled into the open
//   paper between the headline and the 40, like a keeper's note.
// Headline arrangement: one giant word (the number) with the headline small, centred over two lines on the top margin;
//   furniture top left and the subline top right, both four lines, first caps on the top margin (Round 23 move).
// Type: Ribes Regular sentence case for the headline (interlocked), Ribes Light for the giant 40, Fragment Mono small.
// Finish and paper: inked-deboss on rough: the numbers pressed into a thick, soft sheet, like a commemorative card.
//   One sheet, one ink (tone-on-tone), the ink fading across it; pencil on the grid; one strip of tape.
// Mood check: tender and quiet, not cute: big calm numerals, a small sleeping shape, warm paper.
window.POSTER = async () => {
  const C = __CW__; const N = 5801; seed(N);
  const D = 'Ribes', T = 'Fragment Mono';
  await fonts([`400 100px "${D}"`, `200 100px "${D}"`, `400 16px "${T}"`]);
  const calfIm = await img('/experiments/claude-posters/refs/2026-11-29/ref-10.jpg');   // Glen Michaelsen, Unsplash (illustration references)
  const hand = await media(C.handSrc);
  const gx = (c) => M + c * COL, gy = (r) => M + r * ROW;
  const out = canvas(), g = out.g;
  sheet(g, C.paper, N);
  snap('bg', out);
  pencilGrid(g, [0, 4, 8], [0, 1, 8], N, 0.26);
  snap('shape-grid', out);

  const art = canvas(), txt = canvas();
  // the giant 40: Ribes Light, the 4 on the left margin, the 0 on the right, its ink on the bottom margin
  const g4 = setOptical('4', { font: D, weight: 200, size: 1000, gap: 0, minGap: 0 }), g0 = setOptical('0', { font: D, weight: 200, size: 1000, gap: 0, minGap: 0 });
  const s1 = (W - 2 * M) / ((g4.box.w + g0.box.w) / 1000 + 0.035);
  const size = Math.floor(Math.min(s1, 1000 * (gy(8) - gy(2)) / Math.max(g4.box.h, g0.box.h)) / 8) * 8;
  const F = setOptical('4', { font: D, weight: 200, size, gap: 0, minGap: 0 }), Z = setOptical('0', { font: D, weight: 200, size, gap: 0, minGap: 0 });
  const big = canvas();
  place(big, F, { left: M, bottom: H - M });
  const RZ = place(big, Z, { right: W - M, bottom: H - M });
  draw(art.g, big);
  snap('place-40', (() => { const p = canvas(); draw(p.g, out); draw(p.g, tint(big, C.ink)); return p; })());
  // the 0's counter: scan its middle row for the inner edges
  const zc = canvas(); place(zc, Z, { right: W - M, bottom: H - M });
  const cy = Math.round(RZ.y + RZ.h / 2), row = zc.g.getImageData(0, cy * K, zc.width, 1).data;
  let inL = 0, inR = 0, x = Math.round(RZ.x * K);
  while (x < zc.width && row[x * 4 + 3] < 128) x++; while (x < zc.width && row[x * 4 + 3] >= 128) x++; inL = x / K;
  x = Math.round((RZ.x + RZ.w) * K) - 1;
  while (x > 0 && row[x * 4 + 3] < 128) x--; while (x > 0 && row[x * 4 + 3] >= 128) x--; inR = x / K;
  const ccx = (inL + inR) / 2, cw = inR - inL;
  // the counter's height too: scan its middle column
  const col = zc.g.getImageData(Math.round(ccx * K), 0, 1, zc.height).data; let y = Math.round(RZ.y * K);
  while (y < zc.height && col[y * 4 + 3] < 128) y++; while (y < zc.height && col[y * 4 + 3] >= 128) y++; const inT = y / K;
  y = Math.round((RZ.y + RZ.h) * K) - 1; while (y > 0 && col[y * 4 + 3] < 128) y--; while (y > 0 && col[y * 4 + 3] >= 128) y--; const inB = y / K;
  // the calf's face fills the counter, framed by the 0: a hippo looking straight out, ears, eyes and nostrils
  const ccy = (inT + inB) / 2, ch = inB - inT, r = { x: ccx - cw / 2, y: inT, w: cw, h: ch };
  const oval = canvas(); oval.g.fillStyle = '#fff'; oval.g.beginPath(); oval.g.ellipse(ccx, ccy, cw / 2 - 10, ch / 2 - 10, 0, 0, 7); oval.g.fill();
  const st = subjectTones(calfIm, C.calfCrop, r.w, r.h, { body: C.calfThr, feat: C.calfFold });
  const at = (m) => { const c = canvas(); offset(c.g, m, r.x, r.y); return inter(c, oval); };
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, tint(big, C.ink)); draw(p.g, inter((() => { const c = canvas(); offset(c.g, st.img, r.x, r.y); return c; })(), oval)); snap('place-calf', p); }
  const calf = cut(at(st.body), at(st.feat)), folds = at(st.feat);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, tint(big, C.ink)); const gr = canvas(r.w, r.h); draw(gr.g, levels(st.img, 0.02, 0.98)); gr.g.globalCompositeOperation = 'saturation'; gr.g.fillStyle = '#000'; gr.g.fillRect(0, 0, r.w, r.h); draw(p.g, at(gr)); snap('step-thr-1', p); }
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, tint(big, C.ink)); draw(p.g, tint(calf, C.calf)); draw(p.g, tint(folds, C.ink)); snap('step-thr-2', p); }

  // the headline, small, centred over two lines, its first cap on the top margin
  const HS = inkSafe(['Forty years', 'then one calf'], { font: D, weight: 400, size: 72, gap: 10, minGap: 5, word: 0.22 }, COL * 3.4, { preset: 'letterpress', wear: 0.08, spread: 0.12 });
  const head = canvas(), R = pinInterlock(head, HS.lines, ['C', 'C'], 2, 6);
  // furniture top left, subline top right: four lines each, first caps on the top margin
  const t = { font: T, size: 16, weight: 400, lead: 1.0, color: '#fff' };
  const hx0 = Math.min(...R.map((q) => q.x)), hx1 = Math.max(...R.map((q) => q.x + q.w));
  block(txt.g, ['(Daily Poster)', '(No. 058)', '(Sunday 29 November)', '(BBC News)'], gx(0), M, t);
  snap('text-furniture', (() => { const p = canvas(); draw(p.g, out); draw(p.g, tint(big, C.ink)); draw(p.g, tint(calf, C.calf)); draw(p.g, tint(folds, C.ink)); draw(p.g, tint(txt, C.ink)); return p; })());
  const sub = balance('The calf’s arrival at the Wiltshire park marks the first hippo birth there in more than four decades.', { ...t, minW: 200, maxW: W - M - hx1 - 32, lines: [4, 4], strict: true });
  block(txt.g, sub.lines, gx(8), M, { ...t, align: 'right' });
  snap('text-sub', (() => { const p = canvas(); draw(p.g, out); draw(p.g, tint(big, C.ink)); draw(p.g, tint(calf, C.calf)); draw(p.g, tint(folds, C.ink)); draw(p.g, tint(txt, C.ink)); return p; })());

  // print: the whole sheet like the headline (art through the sheet process, small type lightly), then faded
  const [preset, w0, sp0] = sheetProcess(C.finish) || ['crisp'];
  const fade = { from: C.fadeFrom || [0.9, 0.0], to: C.fadeTo || [0.1, 1.0], min: 0.6 };
  const pr = (gg, k) => {
    const a = preset === 'crisp' ? lightInk(art, 0.12, N) : IM.print(art, preset, { wear: w0 * 0.6 * k, spread: Math.min(0.85, sp0 * 0.6 * k), seed: N + 1 });
    draw(gg, fadedInk(union(a, lightInk(txt, 0.12, N + 2)), C.ink, N, fade));
    const cf = preset === 'crisp' ? calf : IM.print(calf, preset, { wear: w0 * 0.5 * k, spread: Math.min(0.85, sp0 * 0.5 * k), seed: N + 3 });
    draw(gg, tint(cf, C.calf));
    draw(gg, tint(lightInk(folds, 0.12, N + 6), C.ink));
    printHead(gg, fadedInk(head, '#ffffff', N, fade), C.ink, C.finish, { bg: C.paper, seed: N + 4, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  snapLines(tint(head, C.ink), R);
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, N);
  // one strip of tape over the bottom edge, on a grid line, clear of the numerals' letters; handwriting in the open paper
  vtape(g, gx(C.tapeCol ?? 4), 'bottom', C.tape, N, 150);
  snap('place-tape', out);
  handwriting(g, hand, { x: gx(1), y: gy(1) + 24, w: COL * 4.2, h: ROW * 0.8 }, { rot: -0.035, thr: 0.13, colour: C.hand, op: C.handOp || 'multiply' });
  snap('place-hand', out);
  scan(g, N, { amount: 1.2 });
  snap('final', out);
  return out;
};
