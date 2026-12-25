// No. 084 · Concept 2 · "Deck / the / island / in / red" · TYPE, SCANNED PAPER AND HANDWRITING (type day).
// Composition: One sheet of spruce-green stock, folded and scanned, printed like Christmas wrapping paper: a small
//   bronze crab repeated in dark red, row after row on the 32 grid, every other row stepped half a repeat, the rows
//   running off all four edges. Over the pattern, five words in a pale, wide wood-type sans, one word per line, centred
//   and stretched from the top margin to the bottom margin: Deck, the, island, in, red, island edge to edge. One crab
//   on the paper, just above "island", is printed in the violet hint: the odd one out. The furniture and the subline
//   sit in the gaps the short words leave, beside "the" and "in", on tight green strips. The letters knock the pattern
//   out where they print, as a printer would.
// Story in one line: around 100 million red crabs live on Christmas Island, where a Scottish scientist is working on
//   Christmas Day.
// Everyday thing: Deck the Halls, the carol everyone sings; Christmas wrapping paper with its repeated little motif.
// Visual idea: the island's crabs are its decorations: the carol's "deck" done by nature, the island wrapped in red.
//   Carol + crab = Christmas Island.
// Image: the Met's 6th-7th century bronze crab (image-09, CC0), seen from above with its legs spread: the clearest crab
//   silhouette in the brief, picked out by its patina's colour and cut as one solid mark, then repeated. (The swarm
//   photograph, design-01, was tried first: lifted out by colour, its crabs were too small to read as crabs, Round 39.)
//   The crabs are one ink on the ground; the type is a third colour, pale, for legibility over the pattern.
// Headline arrangement: the centred stretch, one word per line (Round 46).
// Type: PP Neue Corp Wide Black (Pangram Pangram), sentence case as its specimen sets it; its Black styles draw on
//   Hamilton wood types, so it reads like a carol-concert bill. Small type Neue Corp Normal Medium (no Text cut).
//   (PP Talisman, tried first, was too narrow to fit five stretched lines with island edge to edge.)
// Highlight: one crab, above "island".
// Finish and paper: letterpress on rough: a pressed, bitten pale ink on toothy green card, like a carol-service sheet.
// Colour: the one colour-ground concept of the morning (Round 83).
// Mood check: festive and playful; the crabs are a motif, not an invasion.
window.POSTER = async () => {
  const C = __CW__; const N = 8421; seed(N);
  const D = 'PPNeueCorp-WideBlack', T = 'PPNeueCorp-NormalMedium';
  await fonts([`100px "${D}"`, `16px "${T}"`]);
  const crabIm = await img('/experiments/claude-posters/lab/concepts/084-crab-09.png');   // image-09's crab picked out by its green patina (the grey backdrop and cast shadow are neutral), holes filled, edges smoothed
  const X32 = (c) => M + c * GX32, Y32 = (r) => M + r * GY32;
  const out = canvas(), g = out.g;
  sheet(g, C.bg, N, { fade: 0.6 });
  snap('bg', out);

  // the wrapping paper: one crab placed, then repeated in rows on the 32 grid, every other row stepped half a repeat,
  // the rows running off every edge; one crab in the hint
  const cw = C.rep.w * GX32, ch = cw / C.rep.aspect, crabs = canvas(), hl = canvas();
  const one = (dst, x, y) => dst.g.drawImage(crabIm, x, y, cw, ch);
  let n = 0;
  for (let r = -1, j = 0; Y32(r) < H; r += C.rep.dy, j++) {
    for (let c = (j % 2 ? -C.rep.dx / 2 : 0) - C.rep.dx, k = 0; X32(c) < W; c += C.rep.dx, k++) {
      const x = X32(c), y = Y32(r), isHl = j === C.hlAt[1] && k === C.hlAt[0];
      one(isHl ? hl : crabs, x, y);
      if (CAPTURE && n++ === 0) { const p = canvas(); draw(p.g, out); draw(p.g, tint(alphaThr(crabs, 0.5), C.ink)); snap('place-crab', p); }
    }
    if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, tint(alphaThr(crabs, 0.5), C.ink)); draw(p.g, tint(alphaThr(hl, 0.5), C.hl)); snap(`place-row-${String(j).padStart(2, '0')}`, p); }
  }
  draw(g, tint(alphaThr(crabs, 0.5), C.ink)); draw(g, tint(alphaThr(hl, 0.5), C.hl));
  snap('step-pattern-1', out);

  // the headline: one word per line, the centred stretch, island edge to edge
  const words = ['Deck', 'the', 'island', 'in', 'red'];
  const HS = inkSafe(words, { font: D, weight: 400, size: 240, gap: C.gap, minGap: 4, word: 0.25 }, W - 2 * M, { finish: C.finish });
  const head = canvas(), R = stretchStack(head, HS.lines, ['C', 'C', 'C', 'C', 'C']);
  console.log('head', HS.size, JSON.stringify(R.map((r) => [r.x, r.y, r.w, r.h].map(Math.round))), JSON.stringify(HS.ink));

  // small type: furniture beside "the" (left), the subline beside "in" (right), each on tight strips in the ground
  const t = { font: T, size: 16, weight: 400, color: C.text };
  const sm = canvas();
  const furn = C.furniture;
  const sub = balance(C.subline, { ...t, minW: 180, maxW: 300, lines: [furn.length, furn.length], strict: true });
  const fy = R[1].y + R[1].h - (furn.length - 1) * 16 * TEXT.lead;   // last baseline on "the"'s baseline
  const fb = block(sm.g, furn, M, R[1].y + R[1].h, { ...t, anchor: 'bottom' });
  const sb = block(sm.g, sub.lines, W - M, R[3].y + R[3].h, { ...t, align: 'right', anchor: 'bottom' });
  console.log('sub', JSON.stringify(sub.lines), JSON.stringify(fb), JSON.stringify(sb), 'busy', busyBehind(out, fb).toFixed(2), busyBehind(out, sb).toFixed(2));
  snap('text-small', (() => { const p = canvas(); draw(p.g, out); draw(p.g, sm); return p; })());
  // the fix after the problem (Round 47): tight strips in the ground colour, one per line
  const strips = canvas(); strips.g.fillStyle = '#fff';
  const stripFor = (lines, x, yb, align) => { const gg = canvas(10, 10).g; gg.font = `16px "${T}"`; gg.letterSpacing = `${-0.32}px`;
    lines.forEach((l, i) => { const m = gg.measureText(l), w = m.actualBoundingBoxRight + m.actualBoundingBoxLeft, by = yb - (lines.length - 1 - i) * 16 * TEXT.lead;
      strips.g.fillRect(align === 'right' ? x - w - 3 : x - 3, by - 13, w + 6, 16); }); };
  stripFor(furn, M, R[1].y + R[1].h, 'left'); stripFor(sub.lines, W - M, R[3].y + R[3].h, 'right');
  draw(g, tint(strips, C.bg));
  draw(g, sm);
  snap('step-shadow-1', out);

  snapLines(tint(head, C.type), R);
  const pr = (gg, k) => {
    draw(gg, tint(head, C.bg));   // the letters knock the pattern out, as a printer would
    printAll(gg, C, { seed: N + 2, bg: C.bg, wear: 0.1 * k, spread: Math.min(0.85, 0.16 * k) });
    printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: N + 3, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, N);
  scan(g, N, { amount: 1.0 });
  snap('final', out);
  window.__info = { size: HS.size, R };
  return out;
};

