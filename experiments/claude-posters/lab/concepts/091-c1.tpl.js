// No. 091 · Concept 1 · "Take the plunge / into 2027" · MIX: type (scanned, folded sheet, real handwriting) + classic (two-colour
//   threshold of the brief's object, overprint where it crosses a flat field) · PP Migra Extrabold, sentence case
// grid: 32
// Composition: One sheet of pale paper, folded in four and scanned. The headline in a sharp display serif, sentence case,
//   two tight interlocked lines ranged left on the top margin, "Take the plunge" edge to edge. Below it the paper stays
//   open down to a straight waterline on a 32-grid row a little under the middle; from there to the bottom edge the sheet
//   is one flat field of the winter sea in sage. Centred on the sheet, a steel bathing ladder (the brief's 3D render) in
//   the one dark ink, thresholded to two colours, hangs from high in the open paper down through the waterline: above the
//   water it is dark ink, below it the same ladder turns frost blue, the only spot of the highlight, the plunge itself.
//   One real line of an 1839 letter in pen sits on the paper to the right of the ladder, like a note of the date. The
//   furniture and the subline sit in the sea at the foot, either side of the ladder; one strip of tape holds the bottom.
// Story in one line: thousands gathered at Sondervig on Denmark's west coast to wade into the icy North Sea as 2026 turned
//   into 2027.
// Everyday thing: the steel ladder down into the water at a harbour or lido; "take the plunge"; a New Year's resolution.
// Visual idea (the ladder + the waterline = the plunge into the new year): the headline is the top rung; the ladder goes
//   down into a cold field and changes colour the moment it is under.
// Image: object-1, the brief's 3D bathing ladder (polished steel): the one object in the brief that is the act of getting
//   into cold water; its silhouette reads at a glance. Two colours on the paper (ink and paper), the sea as one flat field
//   (Round 83), the submerged part in the highlight (Round 79: the third colour is the idea, said here).
// Mix pairing: type (Rounds 19 to 24, 90: one scanned folded sheet, tape, real handwriting, hand-02, Fox Talbot to
//   Bertoloni, 1839, the Met, CC0) + classic (threshold, overprint across a field). New pairing (075: type + grid 32;
//   083: illustrated + type; neither is type + classic).
// Type: PP Migra (Pangram Pangram, Valerio Monopoli; type-specimens.md 21 Dec: a sharp display serif, "grace in flight,
//   claws on landing", samples in sentence case, Extrabold among the weights shown): Extrabold, sentence case, the font's
//   own spacing tightened only -10 (Round 117's -40 merged
//   u-n and n-g in this heavy cut at 1:1, so it is opened until every pair keeps a gap). Its claw-like terminals suit a cold, bracing swim. Small type in PP Pangram Sans
//   Medium (on Migra's pairs-well-with list).
// Finish and paper: stamp on newsprint: a rubber-stamped notice on cheap grey stock, like a beach club's pinned sheet.
// Headline arrangement: one block on the top margin, ranged left, the picture hanging below it.
// Mood check: brisk and cheerful, a dare; the frost ladder is cold, not grim.
window.POSTER = async () => {
  const C = __CW__; const N = 9111; seed(N);
  const D = 'PPMigra-Extrabold', T = 'PPPangramSans-Medium';
  await fonts([`100px "${D}"`, `16px "${T}"`]);
  const lad = trim(await media('media/2027-01-01/object-1.png'));
  const hand = await media('media/2027-01-01/hand-02.jpg');
  const X32 = (c) => M + c * GX32, Y32 = (r) => M + r * GY32;
  const out = canvas(), g = out.g;
  sheet(g, C.paper, N);
  snap('bg', out);

  // the headline: two lines, interlocked, ranged left on the top margin
  const HS = inkSafe(C.lines, { font: D, weight: 400, size: 200, space: 'font', gap: C.gap ?? -40, minGap: 2, word: 0.25 }, W - 2 * M, { finish: C.finish });
  const head = canvas(), R = pinInterlock(head, HS.lines, ['L', 'L'], 2, 14);
  console.log('head', HS.size, JSON.stringify(R.map((r) => [r.x, r.y, r.w, r.h].map(Math.round))));

  // the sea: one flat field from the waterline (a 32-grid row) to the bottom edge
  const wy = Y32(C.waterRow);
  const sea = rectMask({ x: 0, y: wy, w: W, h: H - wy });
  g.fillStyle = C.field; g.fillRect(0, wy, W, H - wy);
  snap('shape-sea', out);

  // the ladder: its top on a 32-grid row, its height in rows, centred by its printed mass
  const lh = C.ladRows * GY32, lw = lad.width * lh / lad.height, ly = Y32(C.ladRow);
  const build = (dx) => {
    const ref = canvas(); ref.g.imageSmoothingQuality = 'high'; ref.g.drawImage(lad, W / 2 - lw / 2 + dx, ly, lw, lh);
    const sil = alphaThr(ref, 0.5);
    const ink = inter(alphaThr(lumMask(ref, C.thr, { invert: true, blur: 0.8 }), 0.5), sil);
    return { ref, ink };
  };
  let L = build(0);
  const off = checkCentred(L.ink, 'ladder', { rows: [0.05, 0.95] });
  if (off && Math.abs(off) > 4) L = build(-off), checkCentred(L.ink, 'ladder', { rows: [0.05, 0.95] });
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, L.ref); snap('place-ladder', p); }
  const above = cut(L.ink, sea), below = inter(L.ink, sea);
  draw(g, tint(above, C.ink));
  snap('step-thr-1', out);
  draw(g, tint(below, C.hl));
  snap('step-thr-2', out);

  // small type in the sea at the foot: furniture left, subline right, last baselines on the bottom margin
  // (the sheet is printed without the small type and the type laid on after, so no plate rims form round it, Round 103)
  const base = canvas(); draw(base.g, out);
  const tt = { font: T, size: 16, weight: 500, color: '#fff', lead: 1.15 };
  const sm = canvas();
  const fb = block(sm.g, C.furniture, M, H - M, { ...tt, anchor: 'bottom' });
  { const p = canvas(); draw(p.g, out); draw(p.g, tint(sm, C.text)); snap('text-furniture', p); }
  const sub = balance(C.subline, { ...tt, minW: 140, maxW: 240, lines: [C.furniture.length, C.furniture.length], strict: true });
  const sb = block(sm.g, sub.lines, W - M, H - M, { ...tt, align: 'right', anchor: 'bottom' });
  draw(g, tint(sm, C.text));
  snap('text-small', out);
  console.log('small', JSON.stringify(sub.lines), JSON.stringify([fb, sb].map((b) => [b.x, b.y, b.w, b.h].map(Math.round))));

  snapLines(tint(head, C.type), R);
  const pr = (gg, k) => {
    draw(gg, base);
    printAll(gg, C, { seed: N + 1, bg: C.paper, wear: 0.1 * k, spread: Math.min(0.85, 0.15 * k) });
    draw(gg, tint(lightInk(sm, 0.1, N + 6), C.text));
    printHead(gg, head, C.type, C.finish, { bg: C.paper, seed: N + 2, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, N + 3);
  vtape(g, X32(C.tapeCol), 'bottom', C.tape, N, 150);
  snap('place-tape', out);
  const ha = { x: X32(C.handAt.col), y: Y32(C.handAt.row), w: C.handAt.w, h: C.handAt.w * C.handAt.aspect };
  handwriting(g, hand, ha, { crop: C.handCrop, rot: C.handRot ?? -0.01, thr: C.handThr ?? 0.16, colour: C.handInk });
  snap('place-hand', out);
  scan(g, N, { amount: 1.0 });
  snap('final', out);
  window.__info = { size: HS.size, R, fb, sb, wy, lw, lh };
  return out;
};
