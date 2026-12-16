// No. 075 · Concept 3 · Mix (described + illustrated) · "The blob / that maps" · PP Hatton Medium, sentence case.
// Composition: A pale sheet ruled into a loose grid by faint lines, with small grey dots on a regular lattice across
//   it, like oat flakes set out on an experiment's grid. In the middle, centred, a round petri dish seen from straight
//   above: inside it a pale map of a coastline, and a bright mint slime mould at its centre sending branching veins
//   out to the little food dots, tracing a network along the old rail lines. One station dot at the heart of the
//   network is rose. The dish's rim is a single ruled line. "The blob" spans the top margin, its two words in the corners, and
//   "that maps" on the bottom margin, centred, in a soft high-contrast serif, the dish held between them. Three
//   compartments of small mono text sit in a row under the dish, each ranged left on a column line: the furniture,
//   the brief's first subline, then its second. The lattice dots stop where the dish and the letters are.
// Story in one line: grown across oat flakes, a slime mould redrew the layout of a rail network, with no brain at all.
// Everyday thing: a map of a railway network, and a petri dish.
// Visual idea (mould + map = the network it drew): the dish IS the map, and the lattice of dots around it is the
//   experiment carrying on past its edge: the same food points the mould has already joined up inside.
// Image: scamp 03 (a map table seen from a high angle, the slime mould networking its stations), the round interior
//   of its dish only; a dish is round, so the circle crop is the subject's own shape (Round 79).
// Mix: DESCRIBED (ben-13 from inspiration/described: "a white sheet divided into a loose grid by faint lines and a
//   regular pattern of small dots ... huge black letters drawn as irregular stretched strokes with blobby joins, one
//   letter per cell, alternating with compartments of small monospaced text"). Taken: the faint grid, the dot lattice
//   as anchor points, and the compartments of small mono text. Changed: no drawn letters, one per cell; the blobby
//   strokes pulled between dots become the mould's own veins in the dish, the dots become food, and the type is our
//   headline at one size top and bottom. Type class: expressive drawn display + typewriter mono; matched with the
//   library's softest display serif (Hatton's rounded terminals) and Air Mono, its pairing.
//   + ILLUSTRATED (the scamp, printed in the day's palette).
// Type: PP Hatton (Pangram Pangram). Its specimen sets it in sentence case ("A jewel of a serif. Cut in London.") and
//   pairs it with Air, Mori, Neue Montreal and Pangram Sans: Medium for the headline, tight; PP Air Regular Mono for
//   the small type (the description's typewriter compartments, from Hatton's own pairing list).
// Headline arrangement: top and bottom round a centred image, one line each, The blob's words pushed into the top
//   corners (spreadWords) and that maps edge to edge on the bottom margin.
// Finish and paper: foil-flat on board: a black hot-foil serif on a thick white sheet, like a lab's printed cover.
// Highlight: the rose station dot at the centre of the network (the scamp's own).
// Mood check: precise, curious, a little elegant; the mould looks clever, not creepy.
window.POSTER = async () => {
  const C = __CW__;
  seed(7531);
  const D = 'PPHatton-Medium', T = 'PPAir-RegularMono';
  await fonts([`400 200px "${D}"`, `400 16px "${T}"`]);
  const sc = await img(C.scamp);
  const out = canvas(), g = out.g;
  g.fillStyle = C.paper; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the headline first (for the room it leaves): The blob on the top margin, that maps on the bottom margin, centred
  const HS = inkSafe(C.lines, { font: D, weight: 400, size: 240, gap: C.gap ?? 16, minGap: 5, word: 0.22 }, W - 2 * M, { finish: C.finish });
  const L = spreadWords(HS.lines, W - 2 * M, { maxShort: 0.16 });   // The blob's two words in the top corners (Round 14)
  const head = canvas(), R = pinInterlock(head, L, ['C', 'C'], 1, 6);
  console.log('head', HS.size, Math.round(HS.gap), JSON.stringify(R.map((q) => [q.x, q.y, q.w, q.h].map(Math.round))));

  // the small-type band under the dish: three compartments, last baselines on a doubled-grid line above that maps
  const t = { font: T, size: 16, weight: 400, lead: 1.15, color: C.text };
  const capY = R[1].y - 36;                                   // keep clear of the ascenders of that maps
  const bandH = 16 + 3 * 16 * t.lead;
  const bandTop = capY - bandH;

  // the dish: centred on the sheet's centre line, as big as fits between The blob and the band (40 px clear of each)
  const top = R[0].y + R[0].h + C.gapD, bot = bandTop - C.gapD;
  const dr = Math.min((bot - top) / 2, (W - 2 * M) / 2 - COL), dcx = W / 2, dcy = (top + bot) / 2;

  // the grid and the dots (ben-13): faint brief-grid lines, and small dots on every doubled-grid crossing, dropped
  // whole where they would touch the dish or the letters
  const grid = canvas(); grid.g.strokeStyle = '#fff'; grid.g.lineWidth = 1;
  for (let i = 0; i <= 8; i++) { const x = M + i * COL, y = M + i * ROW; grid.g.beginPath(); grid.g.moveTo(x, 0); grid.g.lineTo(x, H); grid.g.moveTo(0, y); grid.g.lineTo(W, y); grid.g.stroke(); }
  draw(g, tint(grid, C.rule));
  snap('shape-grid', out);
  const hd = head.g.getImageData(0, 0, head.width, head.height).data, hw = head.width;
  const nearInk = (x, y, rr) => { for (let j = -rr; j <= rr; j += 2) for (let i = -rr; i <= rr; i += 2) { const px = Math.round((x + i) * K), py = Math.round((y + j) * K); if (px < 0 || py < 0 || px >= hw || py >= head.height) continue; if (hd[(py * hw + px) * 4 + 3] > 20) return true; } return false; };
  const dots = canvas(); dots.g.fillStyle = '#fff';
  for (let j = 0; j <= 16; j++) for (let i = 0; i <= 16; i++) {
    const x = M + i * COL2, y = M + j * ROW2;
    if (Math.hypot(x - dcx, y - dcy) < dr + 18) continue;
    if (y > bandTop - 14 && y < capY + 10) continue;
    if (nearInk(x, y, 14)) continue;
    dots.g.beginPath(); dots.g.arc(x, y, C.dot, 0, Math.PI * 2); dots.g.fill();
  }
  draw(g, tint(dots, C.dotCol));
  snap('place-dots', out);

  // the dish's contents from the scamp, snapped to the palette, in a circle; its rim one ruled line
  const sx = dcx - C.sc[0] * (dr / C.sc[2]), sy = dcy - C.sc[1] * (dr / C.sc[2]), s = dr / C.sc[2];
  const dish = canvas(); dish.g.save(); dish.g.beginPath(); dish.g.arc(dcx, dcy, dr, 0, Math.PI * 2); dish.g.clip();
  dish.g.drawImage(sc, sx, sy, sc.width * s, sc.height * s); dish.g.restore();
  snapPalette(dish, { x: dcx - dr, y: dcy - dr, w: 2 * dr, h: 2 * dr }, C.drawCols, C.remap || {});
  draw(g, dish);
  snap('place-illustration', out);
  g.save(); g.strokeStyle = C.type; g.lineWidth = 2; g.beginPath(); g.arc(dcx, dcy, dr + 0.5, 0, Math.PI * 2); g.stroke(); g.restore();
  snap('shape-rim', out);

  // the three compartments: furniture left, subline 1 centred, subline 2 right (Round 85: the rail line needs the first)
  const s1 = balance(C.subline1, { ...t, minW: 220, maxW: 3 * COL - 40, lines: [4, 4], strict: true });
  const s2 = balance(C.subline2, { ...t, minW: 180, maxW: 2 * COL - 6, lines: [4, 4], strict: true });
  const rF = block(g, C.furniture, M, bandTop, t);
  const r1 = block(g, s1.lines, M + 3 * COL, bandTop, t);
  const r2 = block(g, s2.lines, M + 6 * COL, bandTop, t);
  console.log('small', JSON.stringify(s1.lines), JSON.stringify(s2.lines), 'band', Math.round(bandTop), 'dish', Math.round(dr), Math.round(dcy), 'gaps', Math.round(r1.x - rF.x - rF.w), Math.round(r2.x - r1.x - r1.w));
  snap('text-small', out);

  snapLines(tint(head, C.type), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 7532, bg: C.paper, wear: 0.06 * k, spread: Math.min(0.85, 0.12 * k) });
    printHead(gg, head, C.type, C.finish, { bg: C.paper, seed: 7533, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 7534);
  snap('final', out);
  window.__info = { size: HS.size, R, dr };
  return out;
};

// Snap every pixel inside r to the nearest of the day's colours, then apply the colourway's swap (remap: from → to).
function snapPalette(c, r, cols, remap) {
  const P = cols.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
  const to = cols.map((h, i) => (remap[h] ? [1, 3, 5].map((k) => parseInt(remap[h].slice(k, k + 2), 16)) : P[i]));
  const x0 = Math.max(0, Math.round(r.x * K)), y0 = Math.max(0, Math.round(r.y * K));
  const w = Math.min(c.width - x0, Math.round(r.w * K)), h = Math.min(c.height - y0, Math.round(r.h * K));
  const id = c.g.getImageData(x0, y0, w, h), d = id.data;
  for (let p = 0; p < d.length; p += 4) {
    if (!d[p + 3]) continue;
    let bi = 0, bd = 1e9;
    for (let i = 0; i < P.length; i++) { const q = P[i], v = (d[p] - q[0]) ** 2 + (d[p + 1] - q[1]) ** 2 + (d[p + 2] - q[2]) ** 2; if (v < bd) { bd = v; bi = i; } }
    d[p] = to[bi][0]; d[p + 1] = to[bi][1]; d[p + 2] = to[bi][2];
  }
  c.g.putImageData(id, x0, y0);
}
