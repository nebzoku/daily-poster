// No. 063 · Concept 3 · "THE WILD / GETS // RIGHT / OF WAY" · TYPE, SCANNED PAPER AND HANDWRITING (style day 2).
// Story in one line: on the 101 near Los Angeles, the animals now have their own way over the road.
// Everyday thing: the diamond deer-crossing sign at the roadside, a deer in silhouette on a bright diamond; and "right
//   of way", the phrase from the driving test.
// Visual idea: road sign + deer = the wild gets right of way. The warning sign drivers know is turned round: the deer
//   is no longer a hazard on the road, it has the right of way, and the headline reads like the sign's own wording.
//   The diamond is the one spot of the highlight in the middle of the sheet, the deer printed into it.
// Image: Suzuki Kiitsu's Deer (19th century, the Met, CC0), thresholded: a stag with full antlers looking back over
//   its shoulder, the silhouette every crossing sign simplifies. A painted deer, not a photo, so it reads as a sign's
//   emblem drawn by hand.
// Headline arrangement: centred top and bottom as an hourglass (Round 15): THE WILD edge to edge on the top margin,
//   GETS under it; RIGHT over OF WAY, edge to edge on the bottom margin. The sign in the middle, the furniture and the
//   subline flanking it at mid height (Vinho Verde's Quinta / Dourada move, Round 19).
// Type: Bricolage Grotesque ExtraBold, all caps, tight; Geist small type.
// Finish and paper: foil-colour on rough: the headline foiled in a palette colour, like reflective sign lettering, on a
//   thick rough sheet. No tape: the headline runs across both edges where a strip would sit.
// Mood check: confident and a little playful, the sign's language turned round.
window.POSTER = async () => {
  const C = __CW__; const N = 6303; seed(N);
  const D = 'Bricolage Grotesque', T = 'Geist';
  await fonts([`800 100px "${D}"`, `400 16px "${T}"`]);
  const deerIm = await media('media/2026-12-04/image-08-2160.jpg');
  const hand = await media(C.handSrc);
  const gx = (c) => M + c * COL, gy = (r) => M + r * ROW;
  const out = canvas(), g = out.g;
  sheet(g, C.paper, N);
  snap('bg', out);
  pencilGrid(g, [0, 4, 8], [0, 4, 8], N, 0.24);
  const txt = canvas();
  let shown = [];
  const sofar = (...ls) => { const p = canvas(); draw(p.g, out); shown.forEach((s) => draw(p.g, s)); ls.forEach((l) => draw(p.g, tint(l, C.ink))); return p; };

  // the sign: a diamond centred on the sheet's centre lines, its points on grid lines
  const s = C.signW, cx = W / 2, cy = gy(4);
  const dia = canvas(); dia.g.fillStyle = '#fff'; dia.g.beginPath(); dia.g.moveTo(cx, cy - s / 2); dia.g.lineTo(cx + s / 2, cy); dia.g.lineTo(cx, cy + s / 2); dia.g.lineTo(cx - s / 2, cy); dia.g.closePath(); dia.g.fill();
  shown.push(tint(dia, C.hl));
  snap('shape-sign', sofar());
  // the deer in it, thresholded, fitted inside the diamond with its antlers to the top point
  const dh = s * C.deerFill, dw = dh * C.deerAspect;
  const r = { x: cx - dw / 2 + C.deerDx * s, y: cy - dh / 2 + C.deerDy * s, w: dw, h: dh };
  const dsrc = canvas(); clip(dsrc.g, r, () => cover(dsrc.g, deerIm, r, { crop: C.deerCrop }));
  if (CAPTURE) { const p = sofar(); draw(p.g, inter(dsrc, dia)); snap('place-deer', p); }
  const deer = inter(inter(lumMask(levels(dsrc, 0.02, 0.98), C.deerThr, { blur: 0.5, invert: true }), rectMask(r)), dia);
  snap('step-thr-1', (() => { const p = sofar(); draw(p.g, tint(deer, C.deer)); return p; })());
  shown.push(tint(deer, C.deer));   // the deer stays in every later snap (Round 39: never taken away once it's there)

  // the headline, centred top and bottom as an hourglass
  const HS = inkSafe(['THE WILD', 'GETS', 'RIGHT', 'OF WAY'], { font: D, weight: 800, size: 200, gap: 22, minGap: 9, word: 0.24 }, W - 2 * M, { finish: C.finish });
  const head = canvas(), R = pinBlocks(head, HS.lines, ['C', 'C', 'C', 'C'], 2, C.lead);

  // furniture left and subline right of the sign, four lines each, centred on the row-4 line
  const t = { font: T, size: 16, weight: 400, color: '#fff' }, ty = cy - 22;
  block(txt.g, ['(Daily Poster)', '(No. 063)', '(Friday 4 December)', '(BBC News)'], gx(0), ty, t);
  snap('text-furniture', sofar(txt));
  const sub = balance('Planted with native vegetation, the span reconnects habitat that a busy highway had split in two.', { ...t, minW: 180, maxW: cx - s / 2 - 40 - M, lines: [4, 4], strict: true });
  block(txt.g, sub.lines, W - M, ty, { ...t, align: 'right' });
  snap('text-sub', sofar(txt));

  const [preset, w0, sp0] = sheetProcess(C.finish) || ['crisp'];
  const fade = { from: [0.5, 0.0], to: [0.5, 1.0], min: 0.78 };
  const pr = (gg, k) => {
    draw(gg, tint(preset === 'crisp' ? lightInk(dia, 0.1 * k, N + 1) : IM.print(dia, preset, { wear: w0 * 0.5 * k, spread: sp0 * 0.4 * k, seed: N + 1 }), C.hl));
    draw(gg, fadedInk(lightInk(deer, 0.14 * k, N + 3), C.deer, N, fade));
    draw(gg, tint(lightInk(txt, 0.1, N + 2), C.ink));
    printHead(gg, head, C.ink, C.finish, { bg: C.paper, seed: N + 4, light: 0.5 * k });
  };
  snapLines(tint(head, C.ink), R);
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, N);
  // a line of handwriting under the sign, like a note scrawled on the proof
  handwriting(g, hand, { x: cx - 170, y: cy + s / 2 + 14, w: 340, h: 70 }, { crop: C.handCrop, rot: -0.03, thr: 0.13, colour: C.hand, op: C.handOp || 'multiply' });
  snap('place-hand', out);
  scan(g, N, { amount: 1.2 });
  snap('final', out);
  return out;
};
