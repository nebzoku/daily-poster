// No. 068 · Concept 1 · "A horse / of another / fuel" · TYPE, SCANNED PAPER AND HANDWRITING (type day).
// Composition: A big serif headline in sentence case fills the bottom of a single faded sheet, three lines interlocked
//   and ranged left, "of another" running margin to margin. Above it, ranged on the left margin, Giambologna's bronze
//   trotting horse is printed into the same one ink, plinth and all, walking towards the open paper on the right; the
//   bronze's polished highlights drop out to paper so it still reads as a sculpture. At the end of the short last
//   line, sitting on the baseline right after "fuel", is the brief's sulfur crystal in the lime highlight, the only
//   colour. The furniture and subline sit in two small blocks on the top margin, a line of Fox Talbot's 1840
//   handwriting runs across the paper top right, and one strip of tape holds the bottom edge.
// Story in one line: horses carry a genetic quirk that lets their cells make energy from hydrogen sulfide, the gas
//   better known for its smell, which may help explain their endurance.
// Everyday thing: "a horse of a different colour", the saying everyone knows; a horse statue; a yellow crystal of
//   sulfur from the school chemistry cupboard.
// Visual idea: horse + sulfur = the other fuel. The saying is bent by one word, and the object that word now means sits
//   right after it, like a full stop.
// Image: the Met's Giambologna Trotting horse (image-06, CC0): the clearest side profile of a horse in the brief,
//   mid-stride, a classic sculpture of equine power. Cut from its grey backdrop against a per-row backdrop estimate,
//   so the silhouette is the bronze's own. The 3D sulfur crystal (object-3) as the fuel.
// Headline arrangement: one block on the bottom margin, the space above left to the image (Round 33).
// Type: Fraunces Regular, sentence case, interlocked tight (the serif sentence-case headline of the morning);
//   Manrope small type.
// Finish and paper: inked-deboss on rough: pressed into a thick sheet, like a racecourse programme cover.
// Mood check: wry and elegant, the joke carried by one word and one small crystal, never crude.
window.POSTER = async () => {
  const C = __CW__; const N = 6801; seed(N);
  const D = 'Fraunces', T = 'Manrope';
  await fonts([`400 100px "${D}"`, `400 16px "${T}"`]);
  const horseIm = await media('media/2026-12-09/image-06-2160.jpg');
  const crystalIm = await media('media/2026-12-09/object-3.png');
  const hand = await media(C.handSrc);
  const gx = (c) => M + c * COL, gy = (r) => M + r * ROW;
  const out = canvas(), g = out.g;
  sheet(g, C.paper, N);
  snap('bg', out);
  pencilGrid(g, [0, 6, 8], [0, 1, 8], N, 0.22);
  const txt = canvas(), shown = [];
  const sofar = (...ls) => { const p = canvas(); draw(p.g, out); ls.forEach((l) => draw(p.g, tint(l, C.ink))); shown.forEach((s) => draw(p.g, s)); return p; };

  // the headline first (it decides how much room the horse has): one block on the bottom margin, ranged left
  const HS = inkSafe(['A horse', 'of another', 'fuel'], { font: D, weight: 400, size: 240, gap: 8, minGap: 4, word: 0.22 }, W - 2 * M, { finish: C.finish });
  const head = canvas(), R = pinInterlock(head, HS.lines, ['L', 'L', 'L'], 0, C.gap);

  // the horse: the bronze cut from its backdrop (each row's backdrop estimated from the plain strips at both sides)
  const iw = horseIm.naturalWidth, ih = horseIm.naturalHeight;
  const mk = document.createElement('canvas'); mk.width = iw; mk.height = ih;
  { const mg = mk.getContext('2d'); mg.drawImage(horseIm, 0, 0); const id = mg.getImageData(0, 0, iw, ih), d = id.data;
    const lum = (i) => (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255;
    for (let y = 0; y < ih; y++) {
      let l = 0, r = 0, nl = 0, nr = 0;
      for (let x = 20; x < 200; x += 3) { l += lum((y * iw + x) * 4); nl++; }
      for (let x = iw - 210; x < iw - 20; x += 3) { r += lum((y * iw + x) * 4); nr++; }
      l /= nl; r /= nr;
      for (let x = 0; x < iw; x++) { const i = (y * iw + x) * 4, f = x / iw, bg = l * (1 - f) + r * f, on = lum(i) < bg - C.thr; d[i] = d[i + 1] = d[i + 2] = 255; d[i + 3] = on ? 255 : 0; }
    }
    mg.putImageData(id, 0, 0); }
  const hw = C.horseW, hh = hw / (C.crop[2] * iw / (C.crop[3] * ih));
  const hy = Math.min(gy(1) + 24, R[0].y - C.horseGap - hh);
  const hbox = { x: M, y: hy, w: hw, h: hh };
  if (CAPTURE) { const p = canvas(); draw(p.g, out); clip(p.g, hbox, () => cover(p.g, horseIm, hbox, { crop: C.crop })); snap('place-horse', p); }
  const horse = canvas(); clip(horse.g, hbox, () => cover(horse.g, mk, hbox, { crop: C.crop }));
  const horseInk = alphaThr(blurred(horse, 0.6), 0.5);
  snap('step-thr-1', sofar(horseInk));

  // the crystal on the last line's baseline, right after "fuel", about a cap height and a half tall, in the highlight
  const capH = (() => { const t = setOptical('H', { ...HS.o, size: HS.size }); return t.base - t.box.y; })();
  const baseY = R[2].y + (HS.lines[2].base - HS.lines[2].box.y);
  const ch = capH * C.crystalH, cw = ch * C.crystalAspect;
  const cbox = { x: R[2].x + R[2].w + C.crystalGap, y: baseY - ch, w: cw, h: ch };
  const cr = canvas(); clip(cr.g, cbox, () => cover(cr.g, crystalIm, cbox, { crop: C.crystalCrop }));
  const crystal = alphaThr(cr, 0.5);
  const facets = inter(lumMask(levels(cr, 0.02, 0.98), C.facetThr, { blur: 0.5, invert: true }), crystal);
  shown.push(tint(crystal, C.hl), tint(facets, C.ink));
  snap('place-crystal', sofar(horseInk));

  // small type on the top margin: furniture at the left margin, the subline from column 2, four lines each
  const t = { font: T, size: 16, weight: 400, color: '#fff' };
  block(txt.g, ['(Daily Poster)', '(No. 068)', '(Wednesday 9 December)', '(The Guardian)'], gx(0), M, t);
  snap('text-furniture', sofar(horseInk, txt));
  const sub = balance('A new study finds horses can use hydrogen sulfide to make energy, thanks to a genetic quirk.', { ...t, minW: 160, maxW: 200, lines: [4, 4], strict: true });
  block(txt.g, sub.lines, gx(2), M, t);
  snap('text-sub', sofar(horseInk, txt));

  const [preset, w0, sp0] = sheetProcess(C.finish) || ['crisp'];
  const fade = { from: [0.15, 0.0], to: [0.85, 1.0], min: 0.74 };
  const pr = (gg, k) => {
    draw(gg, fadedInk(IM.print(horseInk, preset, { wear: w0 * 0.5 * k, spread: Math.min(0.85, sp0 * 0.4 * k), seed: N + 1 }), C.ink, N, fade));
    draw(gg, tint(IM.print(crystal, preset, { wear: w0 * 0.3 * k, spread: sp0 * 0.3 * k, seed: N + 5 }), C.hl));
    draw(gg, tint(lightInk(facets, 0.1 * k, N + 7), C.ink));
    draw(gg, fadedInk(lightInk(txt, 0.1, N + 2), C.ink, N, fade));
    printHead(gg, fadedInk(head, '#ffffff', N, fade), C.ink, C.finish, { bg: C.paper, seed: N + 4 });
  };
  snapLines(tint(head, C.ink), R);
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, N);
  vtape(g, gx(C.tapeCol), 'bottom', C.tape, N, 150);
  snap('place-tape', out);
  handwriting(g, hand, C.handAt, { crop: C.handCrop, rot: -0.035, thr: 0.13, colour: C.hand, op: C.handOp || 'multiply' });
  snap('place-hand', out);
  scan(g, N, { amount: 1.2 });
  snap('final', out);
  return out;
};
