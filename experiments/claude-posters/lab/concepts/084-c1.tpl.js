// No. 084 · Concept 1 · "When / the / crabs / come / marching" · TYPE, SCANNED PAPER AND HANDWRITING (type day).
// grid: 32
// Composition: One faded sheet of pale paper, folded in four and scanned. Five short words in a heavy, slightly wild
//   serif, all one size, are dropped down the sheet at uneven heights and indents, so the eye zigzags from side to side
//   the way a crab walks: When on the top margin at the left, the a little way in on the right, crabs on the right
//   margin, come stepped in from the left, and marching edge to edge on the bottom margin. Everything is one ink that
//   fades across the sheet. In the open space beside "come" one small bronze crab, the only colour, walks sideways
//   the same way as the words. A line of a real 1840 letter in brown pen ("J'ai le plaisir de vous envoyer", "I have
//   the pleasure of sending you") sits under "When" like a note sent home. The furniture sits under "the" and the
//   subline under "crabs", both on 32-grid rows; one strip of tape holds the top edge. About a third of the sheet is
//   bare paper.
// Story in one line: a Scotland-based scientist is spending Christmas Day working on Christmas Island, among an
//   estimated 100 million red crabs.
// Everyday thing: When the Saints Go Marching In, the tune everyone knows; a crab scuttling sideways; a letter home.
// Visual idea: the headline walks like a crab, sideways and in fits and starts, down to its last word; one crab marches
//   with it. Words + crab's gait = the march.
// Image: the Met's 6th-7th century crab (image-03, CC0), seen from above with every leg spread: the clearest crab
//   silhouette in the brief, picked out by the colour of its patina and cut as one solid mark. Fox Talbot's 1840 letter to Antonio Bertoloni
//   (hand-04, the Met, CC0), the opening line, real handwriting, not faked.
// Moodboard move: digest 2026-w52, Typography, "A sentence scattered as hesitation" (five short lines dropped at
//   different heights and indents down the sheet, a slow zigzag, the paper's fold as the divider), on the 32 grid.
// Headline arrangement: scattered zigzag cascade, top margin to bottom margin, marching edge to edge at the foot.
// Type: PP Woodland Heavy (Pangram Pangram, Mat Desjardins), sentence case: the specimen features Heavy, Ultralight,
//   Bold and Regular, with sentence-case samples ("Elegant, expressive, and just a little bit wild"): an organic serif
//   that suits a slightly comic march. The serif sentence-case headline of the morning. No Text cut: small type in
//   PP Neue Montreal (on its "pairs well with" list) Medium.
// Highlight: the crab.
// Finish and paper: riso on newsprint: one drum of ink on cheap grey stock, like a parish newsletter at Christmas.
// Mood check: cheerful and a little absurd, as the story is; the crab is a character, not a threat.
window.POSTER = async () => {
  const C = __CW__; const N = 8411; seed(N);
  const D = 'PPWoodland-Heavy', T = 'PPNeueMontreal-Medium';
  await fonts([`100px "${D}"`, `16px "${T}"`]);
  const crabIm = await img('/experiments/claude-posters/lab/concepts/084-crab-03.png');   // image-03's crab picked out by its green patina (the grey backdrop and cast shadow are neutral), holes filled, edges smoothed
  const hand = await media('media/2026-12-25/hand-04.jpg');
  const X32 = (c) => M + c * GX32, Y32 = (r) => M + r * GY32;
  const out = canvas(), g = out.g;
  sheet(g, C.paper, N);
  snap('bg', out);
  const shown = [];
  const sofar = (...ls) => { const p = canvas(); draw(p.g, out); ls.forEach((l) => draw(p.g, tint(l, C.ink))); shown.forEach((s) => draw(p.g, s)); return p; };

  // the headline: five words at one size, the widest (marching) edge to edge; then each dropped at its own height
  const words = ['When', 'the', 'crabs', 'come', 'marching'];
  const HS = inkSafe(words, { font: D, weight: 400, size: 240, gap: C.gap, minGap: 4, word: 0.25 }, W - 2 * M, { finish: C.finish });
  const L = HS.lines, base = (t) => t.base - t.box.y;
  const capH = (() => { const h = setOptical('H', { ...L[0].o }); return h.base - h.box.y; })();
  const head = canvas(), R = [];
  const bl = [M + capH, ...C.rows.map(Y32), H - M - (L[4].box.h - base(L[4]))];   // baselines: top margin, 32-grid rows, bottom margin
  L.forEach((t, i) => {
    const s = C.sides[i], a = s === 'R' ? { right: W - M } : s === 'L' ? { left: M } : { left: X32(s) };
    R[i] = place(head, t, { ...a, top: bl[i] - base(t) });
  });
  console.log('head', HS.size, JSON.stringify(R.map((r) => [r.x, r.y, r.w, r.h].map(Math.round))), JSON.stringify(HS.ink), 'bl', JSON.stringify(bl.map(Math.round)));

  // the crab: the bronze from above as one solid mark in the hint, walking sideways beside "come"
  const cw = C.crab.w * GX32, ch = cw / C.crab.aspect;
  const cb = { x: X32(C.crab.col), y: bl[2] - ch + C.crab.dy, w: cw, h: ch };
  const crab = (() => { const m = canvas(); m.g.drawImage(crabIm, cb.x, cb.y, cb.w, cb.h); return alphaThr(m, 0.5); })();
  shown.push(tint(crab, C.hl));
  snap('place-crab', sofar());

  // small type: furniture under "the", the subline under "crabs", first caps on 32-grid rows, ranged on the words' edges
  const txt = canvas();
  const t = { font: T, size: 16, weight: 400, color: '#fff' };
  const fb = block(txt.g, C.furniture, W - M, Y32(C.furnRow), { ...t, align: 'right' });
  snap('text-furniture', sofar(txt));
  const sub = balance(C.subline, { ...t, weight: 400, minW: 180, maxW: 280, lines: [C.furniture.length, C.furniture.length], strict: true });
  const sb = block(txt.g, sub.lines, W - M, bl[3], { ...t, align: 'right', anchor: 'bottom' });
  console.log('sub', JSON.stringify(sub.lines), 'furn', JSON.stringify(fb), 'subb', JSON.stringify(sb), 'crab', JSON.stringify(cb));
  snap('text-sub', sofar(txt));

  const [preset, w0, sp0] = sheetProcess(C.finish) || ['crisp'];
  const fade = { from: [0.15, 0.05], to: [0.85, 0.95], min: 0.74 };
  const pr = (gg, k) => {
    draw(gg, tint(crab, C.hl));
    draw(gg, fadedInk(lightInk(txt, 0.1, N + 2), C.ink, N, fade));
    printAll(gg, C, { seed: N + 5, bg: C.paper, wear: w0 * 0.25 * k, spread: Math.min(0.85, sp0 * 0.2 * k), keep: [txt] });   // the whole sheet inked like the headline (Round 107); the faded small type kept as printed
    printHead(gg, fadedInk(head, '#ffffff', N, fade), C.ink, C.finish, { bg: C.paper, seed: N + 4, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  snapLines(tint(head, C.ink), R);
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, N);
  vtape(g, X32(C.tapeCol), 'top', C.tape, N, 150);
  snap('place-tape', out);
  const ha = { x: C.handAt.x, y: Y32(C.handAt.row), w: C.handAt.w, h: C.handAt.w * C.handAspect };
  handwriting(g, hand, ha, { crop: C.handCrop, rot: C.handRot ?? 0, thr: C.handThr, colour: C.hand });
  snap('place-hand', out);
  scan(g, N, { amount: 1.1 });
  snap('final', out);
  window.__info = { size: HS.size, R, cb, fb, sb };
  return out;
};

