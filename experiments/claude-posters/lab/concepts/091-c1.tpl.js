// No. 091 · Concept 1 · "Take the plunge / into 2027" · MIX: type (scanned, folded one-sheet, headline-led) + classic (two-colour
//   threshold of the brief's object, overprint where it crosses a flat field) · PP Migra Extrabold, sentence case
// grid: 32
// Composition (revised 1 Jan, Ben: a more symmetrical ladder that fills the space, bigger type, everything down the
//   middle, flat paper): one flat sheet of pale paper, folded in four and scanned. Everything is centred. The headline
//   in a sharp display serif, sentence case, at one size: "Take / the plunge" as a centred interlocked block on the top
//   margin, "the plunge" edge to edge, and "into 2027" centred on the bottom margin. From a straight waterline on a
//   32-grid row a little under the middle to the bottom edge, the sheet is one flat field of the winter sea in sage, and
//   "into 2027" sits in it in the paper colour. A steel bathing ladder seen straight on (both rails, the rungs flat),
//   a solid silhouette in the one dark ink, runs down the centre line from under the top block into the sea, its feet
//   behind "into 2027": above the water it
//   is dark ink, below it frost blue, the only spot of the highlight. The furniture and the subline sit in the sea either
//   side of the ladder, each centred on its own two columns.
// Story in one line: thousands gathered at Sondervig on Denmark's west coast to wade into the icy North Sea as 2026 turned
//   into 2027.
// Everyday thing: the steel ladder down into the water at a harbour or lido; "take the plunge"; a New Year's resolution.
// Visual idea (the ladder + the waterline = the plunge into the new year): the headline is the top rung; the ladder goes
//   down into a cold field and changes colour the moment it is under.
// Image: object-1, the brief's 3D bathing ladder (polished steel), frame 13 of its turntable (front on, symmetrical): the one object in the brief that is the act of getting
//   into cold water; its silhouette reads at a glance. Two colours on the paper (ink and paper), the sea as one flat field
//   (Round 83), the submerged part in the highlight (Round 79: the third colour is the idea, said here).
// Mix pairing: type (Rounds 19 to 24, 90: the headline-led scanned, folded one-sheet; the tape and the line of handwriting
//   were taken off on 1 Jan so nothing sits off the centre line) + classic (threshold, type flipping across a field). New pairing (075: type + grid 32;
//   083: illustrated + type; neither is type + classic).
// Type: PP Migra (Pangram Pangram, Valerio Monopoli; type-specimens.md 21 Dec: a sharp display serif, "grace in flight,
//   claws on landing", samples in sentence case, Extrabold among the weights shown): Extrabold, sentence case, the font's
//   own spacing tightened only -10 (Round 117's -40 merged
//   u-n and n-g in this heavy cut at 1:1, so it is opened until every pair keeps a gap). Its claw-like terminals suit a cold, bracing swim. Small type in PP Pangram Sans
//   Medium (on Migra's pairs-well-with list).
// Finish and paper: stamp on newsprint: a rubber-stamped notice on cheap grey stock, like a beach club's pinned sheet.
// Headline arrangement: centred top and bottom (Take / the plunge on the top margin, into 2027 on the bottom margin).
// Mood check: brisk and cheerful, a dare; the frost ladder is cold, not grim.
window.POSTER = async () => {
  const C = __CW__; const N = 9111; seed(N);
  const D = 'PPMigra-Extrabold', T = 'PPPangramSans-Medium';
  await fonts([`100px "${D}"`, `16px "${T}"`]);
  const latest = await (await fetch('/site/data/latest.json')).json();
  const lad = (await spinFrames(latest.objects[0]))(C.frame / 24);   // the turntable's front-on frame: both rails, rungs flat (Ben, 1 Jan)
  const X32 = (c) => M + c * GX32, Y32 = (r) => M + r * GY32;
  const out = canvas(), g = out.g;
  g.fillStyle = C.paper; g.fillRect(0, 0, W, H);   // flat paper (Ben, 1 Jan: no cloudy sheet)
  snap('bg', out);

  // the headline, centred down the middle: "Take / the plunge" on the top margin, "into 2027" on the bottom margin, in the sea
  const HS = inkSafe(C.lines, { font: D, weight: 400, size: 240, space: 'font', gap: C.gap ?? -40, minGap: 2, word: 0.25 }, W - 2 * M, { finish: C.finish });
  const head = canvas(), R = pinInterlock(head, HS.lines, ['C', 'C', 'C'], 2, 14);
  console.log('head', HS.size, JSON.stringify(R.map((r) => [r.x, r.y, r.w, r.h].map(Math.round))));

  // the sea: one flat field from the waterline (a 32-grid row) to the bottom edge
  const wy = Y32(C.waterRow);
  const seaR = { x: 0, y: wy, w: W, h: H - wy }, sea = rectMask(seaR);
  g.fillStyle = C.field; g.fillRect(0, wy, W, H - wy);
  snap('shape-sea', out);

  // the ladder, front on, centred: its top a whole 32-grid row under the top block, its feet on the bottom margin,
  // behind "into 2027" (the words in front of it, in the water)
  const rowUnder = (y) => Math.ceil((y - M) / GY32), rowOver = (y) => Math.floor((y - M) / GY32);
  const ly = Y32(rowUnder(R[1].y + R[1].h) + 1), lyb = H - M, lh = lyb - ly, lw = lad.width * lh / lad.height;
  const build = (dx) => {
    const ref = canvas(); ref.g.imageSmoothingQuality = 'high'; ref.g.drawImage(lad, W / 2 - lw / 2 + dx, ly, lw, lh);
    const sil = alphaThr(ref, 0.5);
    const ink = sil;   // the whole silhouette, solid: the turntable frame is small, and a threshold inside it broke the rails up
    return { ref, ink };
  };
  let L = build(0);
  const off = checkCentred(L.ink, 'ladder', { rows: [0.05, 0.95] });
  if (off && Math.abs(off) > 4) L = build(-off), checkCentred(L.ink, 'ladder', { rows: [0.05, 0.95] });
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, L.ref); snap('place-ladder', p); }
  // the ladder goes down into the words: nothing of it below the cap line of "into 2027" (no feet peeping between letters)
  const sunk = rectMask({ x: 0, y: R[2].y, w: W, h: H - R[2].y });
  const above = cut(L.ink, sea), below = cut(inter(L.ink, sea), sunk);
  draw(g, tint(above, C.ink));
  snap('step-thr-1', out);
  draw(g, tint(below, C.hl));
  snap('step-thr-2', out);

  // small type in the sea, symmetrical either side of the ladder: the furniture centred on the first two brief columns,
  // the subline centred on the last two, first caps on the same 32-grid row
  const base = canvas(); draw(base.g, out);
  const tt = { font: T, size: 16, weight: 500, color: '#fff', lead: 1.15 };
  const sm = canvas(), ty = Y32(C.smallRow);
  const fb = block(sm.g, C.furniture, M + COL, ty, { ...tt, align: 'center' });
  { const p = canvas(); draw(p.g, out); draw(p.g, tint(sm, C.text)); snap('text-furniture', p); }
  const sub = balance(C.subline, { ...tt, minW: 140, maxW: 230, lines: [C.furniture.length, C.furniture.length], strict: true });
  const sb = block(sm.g, sub.lines, W - M - COL, ty, { ...tt, align: 'center' });
  draw(g, tint(sm, C.text));
  snap('text-small', out);
  console.log('small', JSON.stringify(sub.lines), JSON.stringify([fb, sb].map((b) => [b.x, b.y, b.w, b.h].map(Math.round))), 'ladder', Math.round(lw), Math.round(ly), Math.round(lyb));

  // the headline in two colours: the type's colour on the paper, the paper's in the sea
  const headOut = cut(head, sea), headIn = inter(head, sea);
  snapLines(union(tint(headOut, C.type), tint(headIn, C.typeIn ?? C.paper)), R);
  const pr = (gg, k) => {
    draw(gg, base);
    // the sea is a flat field: kept flat inside, only its edge printed (Ben, 1 Jan: no blotchy mottle)
    printAll(gg, C, { seed: N + 1, bg: C.paper, wear: 0.1 * k, spread: Math.min(0.85, 0.15 * k), keep: [sea] });
    draw(gg, tint(lightInk(sm, 0.1, N + 6), C.text));
    const ink = { wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) };
    printHead(gg, headOut, C.type, C.finish, { bg: C.paper, seed: N + 2, ...ink });
    printHead(gg, headIn, C.typeIn ?? C.paper, C.finish, { bg: C.field, seed: N + 4, ...ink });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, N + 3);
  scan(g, N, { amount: 0.6 });   // the type style's scanned sheet, folded in four (Round 90)
  snap('final', out);
  window.__info = { size: HS.size, R, fb, sb, wy, lw, lh };
  return out;
};
