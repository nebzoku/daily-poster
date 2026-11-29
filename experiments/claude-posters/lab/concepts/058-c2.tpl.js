// No. 058 · Concept 2 · "BORN INTO / WARM WATER" · TYPE, SCANNED PAPER AND HANDWRITING (style day 2).
// Story in one line: a hippo calf born at Longleat, the first there in forty years; hippos are born in water.
// Everyday thing: a pond on a day out at a zoo or park, the water you lean over the rail to look into.
// Visual idea: the Vinho Verde "top and bottom words with a small picture between" move: BORN INTO edge to edge on the
//   top margin, WARM WATER on the bottom, and between them, centred in a grid box, the pool at the heart of a 1783
//   plan for a menagerie: its water and round basin thresholded into the same ink, flanked at mid height by the species' name, HIPPOPOTAMUS | AMPHIBIUS ("of both
//   lives", land and water). Wading into it, the Met's standing faience hippo (ca. 1981–1650 B.C.), lifted off its
//   backdrop by colour: head and back above the waterline in the highlight, the rest under the water. The calf's
//   first world is that pool in the middle of the sheet (Ben, 29 Nov: show the hippo clearly).
// Image: the Met's Plan for a Menagerie (ca. 1783), close on the central pool: the water is drawn as texture.
// Headline arrangement: centred top and bottom (two lines, one per block), the picture owning the middle.
// Type: Ribes Black, all caps, tight; the flanking names in Ribes Regular caps; Fragment Mono small.
// Finish and paper: stamp on photocopy: a rubber-stamped zoo register, photocopied; the whole sheet stamped with it.
// Mood check: warm and matter-of-fact; the pond reads as calm water, not a void.
window.POSTER = async () => {
  const C = __CW__; const N = 5802; seed(N);
  const D = 'Ribes', T = 'Fragment Mono';
  await fonts([`900 100px "${D}"`, `400 100px "${D}"`, `400 16px "${T}"`]);
  const plan = await media('media/2026-11-29/image-10-2160.jpg'), hippoIm = await media('media/2026-11-29/image-02-2160.jpg');
  const hand = await media(C.handSrc);
  const gx = (c) => M + c * COL, gy = (r) => M + r * ROW;
  const out = canvas(), g = out.g;
  sheet(g, C.paper, N);
  snap('bg', out);
  pencilGrid(g, [0, 8], [0, 4, 8], N, 0.26);
  snap('shape-grid', out);
  const art = canvas(), txt = canvas();
  const sofar = (...ls) => { const p = canvas(); draw(p.g, out); ls.forEach((l) => draw(p.g, tint(l, C.ink))); return p; };

  // the pool: a grid box from the column-2 to the column-6 line, row 3 (the waterline) to row 5, holding the plan's central basin
  const box = { x: gx(2), y: gy(3), w: COL * 4, h: ROW * 2 };
  const pc = canvas(box.w, box.h); cover(pc.g, plan, { x: 0, y: 0, w: box.w, h: box.h }, { crop: C.crop });
  if (CAPTURE) { const p = canvas(); draw(p.g, out); offset(p.g, pc, box.x, box.y); snap('place-pool', p); }
  const PL = levels(pc, 0.02, 0.98);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); const gr = canvas(box.w, box.h); draw(gr.g, PL); gr.g.globalCompositeOperation = 'saturation'; gr.g.fillStyle = '#000'; gr.g.fillRect(0, 0, box.w, box.h); offset(p.g, gr, box.x, box.y); snap('step-thr-1', p); }
  // the water fills the box to its edges (on grid lines); the pale streaks of the plan's painted water are the ripples
  { const rip = canvas(); offset(rip.g, lumMask(PL, C.thr, { blur: 0.6 }), box.x, box.y); draw(art.g, cut(rectMask(box), rip)); }
  snap('step-thr-2', sofar(art));

  // the hippo wading in: lifted off its backdrop by colour (cutout), head and back above the waterline (the row-3
  // line, the pool's top edge) in the highlight, the rest of it under the water: the calf born into the pool
  const hw = COL * 3, hh = hw / C.hippoAspect, hr = { x: W / 2 - hw / 2, y: gy(3) - hh * C.above, w: hw, h: hh };
  const hc = cutout(hippoIm, C.hippoCrop, hw, hh);
  const hippoFull = canvas(); offset(hippoFull.g, hc.mask, hr.x, hr.y);
  const hippo = inter(hippoFull, rectMask({ x: 0, y: 0, w: W, h: gy(3) }));
  const HL = levels(hc.img, 0.02, 0.98), detF = canvas(); offset(detF.g, inter(alphaThr(blurred(lineMask(HL, C.hippoDark, { radius: 6 }), 0.6), 0.5), alphaThr(blurred(hc.mask, 4), 0.98)), hr.x, hr.y);
  const det = inter(detF, hippo);
  if (CAPTURE) { const p = sofar(art); offset(p.g, hc.img, hr.x, hr.y); snap('place-hippo', p); }
  snap('step-hippo-1', (() => { const p = sofar(art); draw(p.g, tint(hippo, C.hl)); return p; })());

  // the species, flanking the pool, baselines on the box's bottom edge (the row-5 line)
  const fl = { font: D, size: 24, weight: 400, lead: 1, color: '#fff', track: 0 };
  block(txt.g, ['HIPPOPOTAMUS'], gx(0), gy(5), { ...fl, anchor: 'bottom' });
  const am = block(txt.g, ['AMPHIBIUS'], gx(8), gy(5), { ...fl, align: 'right', anchor: 'bottom' });
  snap('text-names', sofar(art, txt));

  // headline: BORN INTO on the top margin, WARM WATER on the bottom, both edge to edge
  const HS = inkSafe(['BORN INTO', 'WARM WATER'], { font: D, weight: 900, size: 176, gap: 12, minGap: 6, word: 0.26 }, W - 2 * M, { preset: 'stamp', wear: 0.08, spread: 0.12 });
  const lines = spreadWords(HS.lines, W - 2 * M);
  const head = canvas(), R = pinBlocks(head, lines, ['C', 'C'], 1, 0.1);
  // furniture bottom left and the subline bottom right, four lines each, last baselines 40 px above WARM WATER
  const t = { font: T, size: 16, weight: 400, lead: 1.0, color: '#fff' };
  const by = R[1].y - 40;
  block(txt.g, ['(Daily Poster)', '(No. 058)', '(Sunday 29 November)', '(BBC News)'], gx(0), by, { ...t, anchor: 'bottom' });
  snap('text-furniture', sofar(art, txt));
  const sub = balance('Longleat Safari Park welcomes its first hippo calf in over forty years, part of a European breeding programme.', { ...t, minW: 240, maxW: COL * 3, lines: [4, 4], strict: true });
  block(txt.g, sub.lines, gx(8), by, { ...t, align: 'right', anchor: 'bottom' });
  snap('text-sub', sofar(art, txt));

  const [preset, w0, sp0] = sheetProcess(C.finish) || ['crisp'];
  const fade = { from: C.fadeFrom || [0.1, 0.0], to: C.fadeTo || [0.9, 1.0], min: 0.62 };
  const pr = (gg, k) => {
    const a = preset === 'crisp' ? lightInk(art, 0.12, N) : IM.print(art, preset, { wear: w0 * 0.35 * k, spread: Math.min(0.85, sp0 * 0.2 * k), seed: N + 1 });   // lighter, so the water's texture and the plan's hairlines survive the stamp
    draw(gg, fadedInk(union(a, lightInk(txt, 0.12, N + 2)), C.ink, N, fade));
    draw(gg, tint(preset === 'crisp' ? hippo : IM.print(hippo, preset, { wear: w0 * 0.3 * k, spread: sp0 * 0.25 * k, seed: N + 3 }), C.hl));
    draw(gg, tint(lightInk(det, 0.12, N + 6), C.ink));
    printHead(gg, fadedInk(head, '#ffffff', N, fade), C.ink, C.finish, { bg: C.paper, seed: N + 4, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  snapLines(tint(head, C.ink), R);
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, N);
  // one short strip of tape over the top edge on the column-6 line, ending on the top margin (clear of the letters)
  vtape(g, gx(6), 'top', C.tape, N, 56);
  snap('place-tape', out);
  handwriting(g, hand, { x: gx(0), y: gy(5) + ROW * 0.45, w: COL * 3.4, h: ROW * 0.75 }, { rot: 0.03, thr: 0.13, colour: C.hand, op: C.handOp || 'multiply' });
  snap('place-hand', out);
  scan(g, N, { amount: 1.2 });
  snap('final', out);
  return out;
};
