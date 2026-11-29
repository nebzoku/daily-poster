// No. 058 · Concept 3 · "The long wait / ends." · TYPE, SCANNED PAPER AND HANDWRITING (style day 2).
// Story in one line: after more than forty years without one, a hippo calf is born at Longleat.
// Everyday thing: an hourglass, the egg timer on the kitchen windowsill: waiting, measured out.
// Visual idea: hourglass + hippo = the long wait for a new calf (Ben, 29 Nov). The brief's brass hourglass, zoomed in
//   on its waist, thresholded into the ink in a tall grid box hanging from the top margin; the sand that has run
//   through into the lower bulb is a hippo's head, masked into the glass in the highlight. The headline ends on a
//   full stop: the wait has a definite end.
// Images: the brief's 3D hourglass (polished brass), cropped to the waist; a hippo's face and ears above the water
//   (Jonathan Göhner, Unsplash, from the day's illustration references), thresholded into the lower bulb.
// Headline arrangement: one block on the bottom margin, ranged left, the open paper above it (with the handwriting).
// Type: Ribes Light, sentence case, interlocked; Fragment Mono small.
// Finish and paper: screen on smooth: a flat, even screenprint, the quietest of the three; the sheet printed with it.
// Mood check: calm relief; light weight type, lots of air, nothing heavy.
window.POSTER = async () => {
  const C = __CW__; const N = 5803; seed(N);
  const D = 'Ribes', T = 'Fragment Mono';
  await fonts([`200 100px "${D}"`, `400 16px "${T}"`]);
  const glass = trim(await media('media/2026-11-29/object-1.png')), hippoIm = await img('/experiments/claude-posters/refs/2026-11-29/ref-07.jpg');   // Jonathan Göhner, Unsplash (illustration references)
  const hand = await media(C.handSrc);
  const gx = (c) => M + c * COL, gy = (r) => M + r * ROW;
  const out = canvas(), g = out.g;
  sheet(g, C.paper, N);
  snap('bg', out);
  pencilGrid(g, [0, 5, 8], [0, 5, 8], N, 0.26);
  snap('shape-grid', out);
  const art = canvas(), txt = canvas();
  let shown = null;   // what's already in the highlight (the hippo), so every later snap keeps it
  const sofar = (...ls) => { const p = canvas(); draw(p.g, out); ls.forEach((l) => draw(p.g, tint(l, C.ink))); if (shown) draw(p.g, shown); return p; };

  // the hourglass's waist in a tall box: column 5 to the right margin, top margin to the row-5 line
  const box = { x: gx(5), y: gy(0), w: COL * 3, h: ROW * 5 };
  const src = canvas(); src.g.fillStyle = '#000'; src.g.fillRect(box.x, box.y, box.w, box.h);
  clip(src.g, box, () => cover(src.g, glass, box, { crop: C.crop }));
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, src); snap('place-glass', p); }
  const L = levels(src, 0.02, 0.98);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); const gr = canvas(); draw(gr.g, L); gr.g.globalCompositeOperation = 'saturation'; gr.g.fillStyle = '#000'; gr.g.fillRect(0, 0, W, H); draw(p.g, inter(gr, rectMask(box))); snap('step-thr-1', p); }
  const glassInk = inter(lumMask(L, C.thr, { blur: 0.6, invert: C.invert }), rectMask(box));
  // the hippo in the hourglass (Ben, 29 Nov: hourglass + hippo = the long wait for a new calf): the sand that has run
  // through is a hippo's head, thresholded and masked into the lower bulb, in the highlight
  const gd = glassInk.g.getImageData(0, 0, glassInk.width, glassInk.height).data, gw = glassInk.width, rowW = (y) => { let n = 0; const yy = Math.round(y * K); for (let x = Math.round(box.x * K); x < Math.round((box.x + box.w) * K); x++) n += gd[(yy * gw + x) * 4 + 3] > 128; return n; };
  let neck = box.y + box.h / 2, best = 1e9; for (let y = box.y + box.h * 0.3; y < box.y + box.h * 0.7; y += 2) { const n = rowW(y); if (n > 0 && n < best) { best = n; neck = y; } }
  const lower = inter(glassInk, rectMask({ x: box.x, y: neck + 24, w: box.w, h: box.y + box.h - neck - 24 })), lb = inkBox(lower);
  const hc = subjectTones(hippoIm, C.hippoCrop, lb.w, lb.h, { body: C.hippoThr, feat: C.hippoFeat });
  if (CAPTURE) { const p = sofar(glassInk); offset(p.g, hc.img, lb.x, lb.y); snap('place-hippo', p); }
  const hipF = canvas(); offset(hipF.g, hc.body, lb.x, lb.y);
  const detF = canvas(); offset(detF.g, hc.feat, lb.x, lb.y);
  const det = inter(detF, lower), hippo = cut(inter(hipF, lower), det);
  draw(art.g, cut(glassInk, hippo));
  shown = tint(hippo, C.hl);
  snap('step-hippo-1', sofar(art));


  // headline: one block on the bottom margin, ranged left, the widest line edge to edge
  const HS = inkSafe(['The long wait', 'ends'], { font: D, weight: 200, size: 200, gap: 8, minGap: 5, word: 0.2 }, W - 2 * M, { preset: 'screen', wear: 0.08, spread: 0.12 });
  const head = canvas(), R = pinInterlock(head, HS.lines, ['L', 'L'], 0, 6);
  // the full stop after "ends", in the highlight: a dot of the same face, set at the headline's size
  const stop = setOptical('.', { ...HS.o, size: HS.size });
  const dot = canvas(); const bl = R[1].y + (HS.lines[1].base - HS.lines[1].box.y);   // the baseline of "ends"
  place(dot, stop, { left: R[1].x + R[1].w + Math.round(HS.size * 0.04), bottom: R[1].y + R[1].h });   // its ink on the bottom margin with the letters'

  // furniture top left and the subline beside it, four lines each, first caps on the top margin
  const t = { font: T, size: 16, weight: 400, lead: 1.0, color: '#fff' };
  block(txt.g, ['(Daily Poster)', '(No. 058)', '(Sunday 29 November)', '(BBC News)'], gx(0), M, t);
  snap('text-furniture', sofar(art, txt));
  const sub = balance('Zoos across Europe coordinate breeding to protect the species; this newborn is a result of that shared planning.', { ...t, minW: 240, maxW: gx(5) - 32 - gx(2), lines: [4, 4], strict: true });
  block(txt.g, sub.lines, gx(2), M, t);
  snap('text-sub', sofar(art, txt));

  const [preset, w0, sp0] = sheetProcess(C.finish) || ['crisp'];
  const fade = { from: C.fadeFrom || [0.8, 0.0], to: C.fadeTo || [0.2, 1.0], min: 0.66 };
  const pr = (gg, k) => {
    const a = preset === 'crisp' ? lightInk(art, 0.12 * k, N) : IM.print(art, preset, { wear: w0 * 0.6 * k, spread: Math.min(0.85, sp0 * 0.6 * k), seed: N + 1 });
    draw(gg, fadedInk(union(a, lightInk(txt, 0.12, N + 2)), C.ink, N, fade));
    printHead(gg, fadedInk(head, '#ffffff', N, fade), C.ink, C.finish, { bg: C.paper, seed: N + 4, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
    draw(gg, tint(preset === 'crisp' ? lightInk(hippo, 0.1, N + 5) : IM.print(hippo, preset, { wear: w0 * 0.4 * k, spread: sp0 * 0.3 * k, seed: N + 5 }), C.hl));
    draw(gg, tint(lightInk(det, 0.12, N + 6), C.ink));
    printHead(gg, fadedInk(dot, '#ffffff', N, fade), C.ink, C.finish, { bg: C.paper, seed: N + 7, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  snapLines(tint(head, C.ink), R);
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, N);
  // one strip of tape over the top edge, on the column-5 line where the box starts
  vtape(g, gx(5), 'top', C.tape, N, 170);
  snap('place-tape', out);
  handwriting(g, hand, { x: gx(0), y: gy(5) - ROW * 1.6, w: COL * 4.4, h: ROW * 0.9 }, { rot: -0.03, thr: 0.13, colour: C.hand, op: C.handOp || 'multiply' });
  snap('place-hand', out);
  scan(g, N, { amount: 1.2 });
  snap('final', out);
  return out;
};
