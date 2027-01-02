// No. 092 · Concept 3 · "THE FLOATS / WAIT // FOR / SUNSHINE" · TYPE, SCANNED PAPER AND HANDWRITING (type day).
// Composition: One sheet of warm off-white paper, folded in four and scanned, printed in a single dusty-rose ink like an
//   old festival programme. Classical Garamond capitals, one size, in an hourglass: THE FLOATS / WAIT centred on the top
//   margin, FOR / SUNSHINE centred on the bottom margin, the widest lines on the outside. In the middle, a small
//   engraving of a 1616 festival float, its little temple draped in hanging garlands, printed in the same ink inside a
//   plain rectangle on the grid, like the one picture in a programme; the figure of Thetis on its summit in sugarplum.
//   Under the picture, a line of a real 1839 letter in brown-black pen, "di semenze ma di semenze di molto interesse"
//   ("seeds, but seeds of great interest", from a botanist's packet of seeds). The furniture and the subline flank the picture at mid height, ranged to its edges. Half
//   the sheet is bare paper.
// Story in one line: the Rose Parade's floats, covered by volunteers in petals, seeds and bark, stand waiting after the
//   first postponement in 137 years.
// Everyday thing: a parade programme; a float parked and waiting; a packet of seeds posted to a friend.
// Visual idea: the poster is the programme of a parade that didn't happen: the float in its box, waiting, the caption
//   a hand-written note about seeds, the stuff the floats are made of. Old float + note about seeds = the floats wait.
// Image: Jacques Callot's The Chariot of Thetis (1616, the Met, CC0, image-03), a festival float in Florence: the
//   clearest float in the brief, cropped to its garlanded temple (the figures who pull it are left out); thresholded
//   into the one ink (Round 22). Handwriting: William Fox-Strangways's 1839 letter to the botanist Antonio Bertoloni
//   (hand-01, the Met, CC0), the second line, about the packet of seeds it came with.
// Headline arrangement: centred top and bottom as an hourglass (Round 15), the picture centred between.
// Type: Cormorant Garamond Bold (the brief's text face, Christian Thalmann) in ALL CAPS: the pair swapped round (Cinzel
//   Decorative was tried first: its swash N opened a hole in SUNSHINE); a serif "only works big in all caps", and its
//   Garamond capitals read like a festival programme. Small type in Cormorant Garamond SemiBold.
// Highlight: Thetis, the figure on the float's summit.
// Finish and paper: inked-deboss on rough: the capitals pressed into a toothy programme card; scanned and folded.
// Mood check: patient and a little wistful, the parade put off, not cancelled.
window.POSTER = async () => {
  const C = __CW__; const N = 9231; seed(N);
  const D = 'Cormorant Garamond', T = 'Cormorant Garamond';
  await fonts([`700 100px "${D}"`, `600 16px "${T}"`]);
  const eng = await media('media/2027-01-02/image-03-2160.jpg');
  const hand = await media('media/2027-01-02/hand-01.jpg');
  const out = canvas(), g = out.g;
  sheet(g, C.paper, N, { fade: 0.8 });
  snap('bg', out);
  pencilGrid(g, [0, 8], [0, 8], N, 0.16);

  // the headline: four lines at one size, an hourglass, THE FLOATS and SUNSHINE (the widest) edge to edge
  const words = ['THE FLOATS', 'WAIT', 'FOR', 'SUNSHINE'];
  const HS = inkSafe(words, { font: D, weight: 700, size: 160, gap: C.gap, minGap: 4, word: 0.3 }, W - 2 * M, { finish: C.finish });
  const L = HS.lines, base = (t) => t.base - t.box.y;
  const capH = (() => { const h = setOptical('H', { ...L[0].o }); return h.base - h.box.y; })();
  const pitch = HS.size * C.lead;
  const b0 = M + capH, b1 = b0 + pitch, b3 = H - M - (L[3].box.h - base(L[3])), b2 = b3 - pitch;
  const head = canvas(), R = [b0, b1, b2, b3].map((b, i) => place(head, L[i], { cx: W / 2, top: b - base(L[i]) }));
  console.log('head', HS.size, JSON.stringify(R.map((r) => [r.x, r.y, r.w, r.h].map(Math.round))), JSON.stringify(HS.ink));

  // the picture: the float's temple in a rectangle on the grid, centred, thresholded into the one ink
  const pb = g32(C.pic.col, C.pic.row, C.pic.w, C.pic.h);
  const ph = canvas(); clip(ph.g, pb, () => cover(ph.g, eng, pb, { crop: C.crop }));
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, ph); snap('place-float', p); }
  const lines = inter(lumMask(levels(ph, 0.1, 0.9), C.thr, { invert: true, soft: 0.03, blur: 0.5 }), rectMask(pb));
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, tint(lines, C.ink)); snap('step-thr-1', p); }
  const frame = cut(rectMask(pb), rectMask({ x: pb.x + C.rule, y: pb.y + C.rule, w: pb.w - 2 * C.rule, h: pb.h - 2 * C.rule }));
  // Thetis on the summit: the ink inside her outline's box, in the highlight
  const tb = { x: pb.x + pb.w * C.thetis[0], y: pb.y + pb.h * C.thetis[1], w: pb.w * C.thetis[2], h: pb.h * C.thetis[3] };
  const thetis = inter(lines, (() => { const m = canvas(); m.g.fillStyle = '#fff'; m.g.beginPath(); m.g.ellipse(tb.x + tb.w / 2, tb.y + tb.h / 2, tb.w / 2, tb.h / 2, 0, 0, 7); m.g.fill(); return m; })());
  const img = cut(union(lines, frame), thetis);
  draw(g, tint(img, C.ink)); draw(g, tint(thetis, C.hl));
  snap('shape-frame', out);
  checkCentred(union(lines, frame), 'float box', {});

  // small type flanking the picture at its mid height: furniture ranged left on the margin, the subline ranged right
  const t = { font: T, size: 16, weight: 600, color: C.ink };
  const n = C.furniture.length, mid = pb.y + pb.h / 2, lead = 16 * TEXT.lead, blockH = (n - 1) * lead;
  const fb = block(g, C.furniture, M, mid + blockH / 2, { ...t, anchor: 'bottom' });
  const sub = balance(C.subline, { ...t, minW: 110, maxW: Math.floor(pb.x - M - 48), lines: [n, n], strict: true });
  const sb = block(g, sub.lines, W - M, mid + blockH / 2, { ...t, align: 'right', anchor: 'bottom' });
  console.log('sub', JSON.stringify(sub.lines), JSON.stringify([fb, sb, pb].map((r) => [r.x, r.y, r.w, r.h].map(Math.round))));
  snap('text-small', out);

  snapLines(tint(head, C.ink), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: N + 2, bg: C.paper, wear: 0.08 * k, spread: Math.min(0.85, 0.12 * k) });
    printHead(gg, head, C.ink, C.finish, { bg: C.paper, seed: N + 3, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, N);
  // Ben, 2 Jan (3D): masking tape: two short strips holding the picture's top corners to the sheet, straight, over its top edge
  if (C.tapes) { for (const x of [pb.x, pb.x + pb.w]) tape(g, { x: x - C.tapes.w / 2, y: pb.y - C.tapes.h / 2, w: C.tapes.w, h: C.tapes.h }, C.tape, N + Math.round(x)); snap('place-tape', out); }
  const ha = { x: pb.x, y: pb.y + pb.h + C.handGap, w: pb.w, h: pb.w * C.handAspect };
  handwriting(g, hand, ha, { crop: C.handCrop, rot: C.handRot, thr: C.handThr, colour: C.hand });
  snap('place-hand', out);
  scan(g, N, { amount: 1.0 });
  snap('final', out);
  window.__info = { size: HS.size, R, pb };
  return out;
};
