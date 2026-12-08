// STYLE 6 TEST (Ben, 8 Dec 2026): a poster from a written description of someone else's poster (@grapharchive),
// reinterpreted for an OLD brief, No. 066 (Madrid's Palacio del Capricho opened after restoration; Nyght Serif / Archivo
// Narrow, yellow). Description 1: large serif words in the narrow spaces along alternating sides of the page, breaking at
// the outer edges; one continuous fine outline bends round them, forming broad rounded rectangles that reach in from
// both margins; the interlocking white shapes leave the centre open; monochrome; compression and release.
// Reinterpretation: "Salons / rise / from / ruin" one word per row, alternating sides, in Nyght Serif; the fine line is
// the plaster moulding of a restored salon, one continuous profile running round the room and bending round each word;
// the open middle is the bare wall where the note about the reopening sits; the one teal thing a small square by it.
// Finish and paper: letterpress on uncoated (ink and paper only, as described).
window.POSTER = async () => {
  const C = __CW__;
  seed(6701);
  const D = C.D, T = C.T;
  await fonts([`${C.w} 100px "${D}"`, `500 16px "${T}"`]);
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the words, one per row, alternating sides, stretched from the top margin to the bottom margin
  const HS = inkSafe(C.lines, { font: D, weight: C.w, size: 224, gap: 18, minGap: 6, word: 0.25 }, W - 2 * M, { preset: 'letterpress', wear: 0.07, spread: 0.15, finish: C.finish });
  const head = canvas(), R = stretchStack(head, HS.lines, C.sides);

  // the queue line: the outline of rounded tabs that reach in from the walls round each word
  const pad = 28, rad = 56, tabs = canvas();
  tabs.g.fillStyle = '#fff';
  // every band the same height round its baseline (the tallest ascent and deepest descent of all the words), so with the
  // baselines evenly spaced the gaps between the line's runs are all the same (Ben, 8 Dec: they grew and shrank)
  const L = HS.lines, asc = Math.max(...L.map((t) => t.base - t.box.y)), dsc = Math.max(...L.map((t) => t.box.y + t.box.h - t.base));
  const bl = R.map((r, i) => r.y + (L[i].base - L[i].box.y)), pitch = (bl[bl.length - 1] - bl[0]) / (bl.length - 1), gapV = C.gapV ?? 56;
  const bands = bl.map((b) => { const top = b - asc - pad; return { top, bot: Math.max(top + pitch - gapV, b + dsc + 12) }; });   // one height for every band, one gap between them
  R.forEach((r, i) => {
    const left = C.sides[i] === 'L', x0 = left ? -rad : r.x - pad, x1 = left ? r.x + r.w + pad : W + rad;
    tabs.g.beginPath(); tabs.g.roundRect(x0, bands[i].top, x1 - x0, bands[i].bot - bands[i].top, rad); tabs.g.fill();
  });
  // closed round the sheet's margins too, so the line is one continuous loop round the open middle
  tabs.g.beginPath(); tabs.g.rect(-50, -50, W + 100, H + 100); tabs.g.roundRect(M, M, W - 2 * M, H - 2 * M, rad); tabs.g.fill('evenodd');
  const line = cut(alphaThr(blurred(tabs, 3.2), 0.04), alphaThr(blurred(tabs, 3.2), 0.62));
  // the fine line is drawn after the sheet is printed: through the press it broke into dashes (too thin for the plates)
  const queue = tint(line, C.ink);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, queue); snap('shape-queue', p); }

  // the note in the clear space beside the second word (Ben, 8 Dec: stacked to the left of "rise"): furniture over the
  // subline, ranged left on the column-1 line, the stack centred on that word's band
  const t = { font: T, size: 16, weight: 500, lead: 0.9, color: C.ink };
  const k = C.noteRow ?? 1, r2 = R[k], room = r2.x - pad - 32 - (M + COL);
  const sub = balance(C.subline, { ...t, minW: 160, maxW: Math.min(room, 300), lines: [4, 4], strict: true });
  const lh = 16 * 0.9, blockH = (n) => 11.5 + (n - 1) * lh, gapN = 16;
  const stackH = blockH(4) + gapN + blockH(sub.lines.length);
  const x0 = M + COL, y = Math.round((bands[k].top + bands[k].bot) / 2 - stackH / 2);
  const fb = block(g, C.furniture, x0, y, t);
  block(g, sub.lines, x0, fb.y + fb.h + gapN, t);
  snap('text-small', out);
  g.fillStyle = C.hl; g.fillRect(x0 - 24, y, 12, 12);
  snap('place-mark', out);

  snapLines(tint(head, C.ink), R);
  inkTrials(out, (gg, k) => { printAll(gg, C, { seed: 6702, bg: C.bg, wear: 0.1 * k, spread: Math.min(0.85, 0.3 * k) }); draw(gg, queue); printHead(gg, head, C.ink, C.finish, { bg: C.bg, seed: 6703 }); });
  printAll(g, C, { seed: 6702, bg: C.bg });
  draw(g, lightInk(queue, 0.1, 6705));
  printHead(g, head, C.ink, C.finish, { bg: C.bg, seed: 6703, wear: HS.ink.wear, spread: HS.ink.spread });
  snap('printed', out);
  stock(g, C.stock, 6704);
  snap('final', out);
  return out;
};
