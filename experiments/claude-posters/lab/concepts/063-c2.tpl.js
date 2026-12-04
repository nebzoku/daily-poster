// No. 063 · Concept 2 · "A / BRIDGE / FOR / THE / WILD" · TYPE, SCANNED PAPER AND HANDWRITING (style day 2).
// Story in one line: a planted bridge over ten lanes of the 101 gives mountain lions a way across the road that has
//   hemmed them in (the crossing was campaigned for after P-22, the lion who crossed two freeways to Griffith Park).
// Everyday thing: a big cat looking straight at you; the word BRIDGE running across a road sign.
// Visual idea: mountain lion + bridge = the crossing is for him. The lion fills the sheet, looking out; the word BRIDGE
//   runs straight across him from margin to margin like the span, and the short words step down either side of him.
//   Where a letter crosses the lion it flips to the paper, so the type and the animal share one ink and one sheet.
//   His nose is the one spot of the highlight (a lion's nose is that colour in life).
// Image: design-02, a mountain lion sitting alert, face on (Sam, Unsplash): the clearest face in the brief: ears,
//   eyes, muzzle and whiskers survive a hard threshold. The dark forest behind him becomes one flat field of ink.
// Headline arrangement: the stretched one word per line (Round 46), alternating left and right, BRIDGE edge to edge,
//   first cap on the top margin, last ink on the bottom margin. Small type beside the short first word, on the top
//   margin.
// Type: Geist Black, all caps (the pairing swapped: the text face as the headline), tight; Geist small type.
// Finish and paper: letterpress on photocopy: a hard black-and-white copy of a photo with type pressed over it, like a
//   campaign flyer for the crossing. One strip of tape; a line of real handwriting.
// Mood check: alert, dignified, not snarling: the lion's level gaze, calm stacked words.
window.POSTER = async () => {
  const C = __CW__; const N = 6302; seed(N);
  const D = 'Geist', T = 'Geist';
  await fonts([`900 100px "${D}"`, `400 16px "${T}"`]);
  const lion = await media('media/2026-12-04/design-02-2160.jpg');
  const hand = await media(C.handSrc);
  const gx = (c) => M + c * COL, gy = (r) => M + r * ROW;
  const out = canvas(), g = out.g;
  sheet(g, C.paper, N);
  snap('bg', out);
  pencilGrid(g, [0, 8], [0, 8], N, 0.22);
  const art = canvas(), txt = canvas();
  let shown = [];
  const sofar = (...ls) => { const p = canvas(); draw(p.g, out); ls.forEach((l) => draw(p.g, tint(l, C.ink))); shown.forEach((s) => draw(p.g, s)); return p; };

  // the lion: the photo dropped so his eyes sit under BRIDGE, bleeding off the bottom and both sides; above the photo
  // the sheet is the same flat ink as the forest behind him
  const box = { x: 0, y: C.top, w: W, h: H - C.top };
  const src = canvas(); clip(src.g, box, () => cover(src.g, lion, box, { crop: C.crop }));
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, src); snap('place-lion', p); }
  const L = levels(src, 0.02, 0.98);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); const gr = canvas(); draw(gr.g, L); gr.g.globalCompositeOperation = 'saturation'; gr.g.fillStyle = '#000'; gr.g.fillRect(0, 0, W, H); draw(p.g, inter(gr, rectMask(box))); snap('step-thr-1', p); }
  // the lion by colour (warm fur against the green forest), opened wide, so bright spots in the forest go to ink
  const warm = canvas(); { draw(warm.g, src); const id = warm.g.getImageData(0, 0, warm.width, warm.height), d = id.data; for (let i = 0; i < d.length; i += 4) { const on = d[i + 3] > 0 && d[i] - d[i + 1] > 5; d[i] = d[i + 1] = d[i + 2] = 255; d[i + 3] = on ? 255 : 0; } warm.g.putImageData(id, 0, 0); }
  const near = alphaThr(blurred(alphaThr(blurred(warm, 6), 0.5), 40), 0.08);
  const dark = lumMask(L, C.thr, { blur: 0.7, invert: true });
  const ink = union(cut(rectMask({ x: 0, y: 0, w: W, h: H }), near), inter(dark, near));
  draw(art.g, ink);
  snap('step-thr-2', sofar(art));
  // the nose in the highlight: the nose leather's triangle, cut on the threshold's own edge
  const nz = canvas(); { const [ax, ay, bx, by, cx, cy] = C.nose; const tx = (fx) => box.x + (fx - C.crop[0]) / C.crop[2] * box.w, ty = (fy) => box.y + (fy - C.crop[1]) / C.crop[3] * box.h; nz.g.fillStyle = '#fff'; nz.g.beginPath(); nz.g.moveTo(tx(ax), ty(ay)); nz.g.lineTo(tx(bx), ty(by)); nz.g.lineTo(tx(cx), ty(cy)); nz.g.closePath(); nz.g.fill(); }
  const nose = inter(alphaThr(blurred(nz, 12), 0.5), ink);
  const lionInk = cut(ink, nose);
  shown.push(tint(nose, C.hl));
  snap('place-nose', sofar(lionInk));

  // the headline: one word per line, stretched from the top margin to the bottom margin, alternating sides
  const words = ['A', 'BRIDGE', 'FOR', 'THE', 'WILD'];
  const HS = inkSafe(words, { font: D, weight: 900, size: 240, gap: 16, minGap: 8, word: 0.2 }, W - 2 * M, { finish: 'letterpress' });
  const head = canvas(), R = stretchStack(head, HS.lines, ['L', 'R', 'L', 'R', 'L']);
  // where a letter crosses the ink it flips to the paper
  const onInk = inter(head, lionInk), onPaper = cut(head, lionInk);

  // small type on the top margin beside the A: furniture ranged right on the right margin, the subline before it
  const t = { font: T, size: 16, weight: 400, color: '#fff' };
  const fur = block(txt.g, ['(Daily Poster)', '(No. 063)', '(Friday 4 December)', '(BBC News)'], W - M, M, { ...t, align: 'right' });
  snap('text-furniture', sofar(lionInk, txt));
  const sub = balance('The Wallis Annenberg Wildlife Crossing near Los Angeles is now open, the largest of its kind anywhere.', { ...t, minW: 220, maxW: COL * 3, lines: [4, 4], strict: true });
  block(txt.g, sub.lines, gx(C.subCol), M, t);
  snap('text-sub', sofar(lionInk, txt));

  const [preset, w0, sp0] = sheetProcess(C.finish) || ['crisp'];
  const fade = { from: C.fadeFrom || [0.2, 0.0], to: C.fadeTo || [0.8, 1.0], min: 0.74 };
  const pr = (gg, k) => {
    draw(gg, fadedInk(IM.print(lionInk, preset, { wear: w0 * 0.5 * k, spread: Math.min(0.85, sp0 * 0.4 * k), seed: N + 1 }), C.ink, N, fade));
    draw(gg, tint(IM.print(nose, preset, { wear: w0 * 0.3 * k, spread: sp0 * 0.3 * k, seed: N + 5 }), C.hl));
    draw(gg, tint(lightInk(txt, 0.1, N + 2), C.paperType || C.paper));   // small type sits on the flat ink: printed in the paper colour
    printHead(gg, fadedInk(onPaper, '#ffffff', N, fade), C.ink, C.finish, { bg: C.paper, seed: N + 4 });
    printHead(gg, onInk, C.paperType || C.paper, C.finish, { bg: C.ink, seed: N + 6 });
  };
  snapLines(tint(head, C.ink), R);
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, N);
  vtape(g, gx(C.tapeCol), 'bottom', C.tape, N, 160);
  snap('place-tape', out);
  handwriting(g, hand, C.handAt, { crop: C.handCrop, rot: -0.04, thr: 0.13, colour: C.hand, op: C.handOp || 'multiply' });
  snap('place-hand', out);
  scan(g, N, { amount: 1.2 });
  snap('final', out);
  return out;
};
