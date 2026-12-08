// TEST (Ben, 8 Dec 2026): a concept made from a written description of someone else's poster, reinterpreted for the
// day's brief. Description 1 (@grapharchive): large serif words in the narrow spaces along alternating sides of the page,
// breaking at the outer edges; one continuous fine outline bends round them, forming broad rounded rectangles that reach
// in from both margins; the interlocking white shapes leave the centre open; monochrome; compression and release.
// Reinterpretation for No. 067 (the bank calendars that ran out): the fine line is the queue. It snakes round the words
// like a queue barrier round a bank hall, tabs reaching in from both walls, and the open middle is where the taped-up
// apology note sits (the furniture and subline). "The year / everyone / wanted" one word per row, alternating sides.
// The one blue thing: a small square, like the ringed date on a calendar, by the note.
// Finish and paper: letterpress on uncoated. Ink and paper only (monochrome, as described).
window.POSTER = async () => {
  const C = __CW__;
  seed(6701);
  const D = 'Young Serif', T = 'Instrument Sans';
  await fonts([`400 100px "${D}"`, `500 16px "${T}"`]);
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the words, one per row, alternating sides, stretched from the top margin to the bottom margin
  const HS = inkSafe(C.lines, { font: D, weight: 400, size: 224, gap: 18, minGap: 6, word: 0.25 }, W - 2 * M, { preset: 'letterpress', wear: 0.07, spread: 0.15, finish: C.finish });
  const head = canvas(), R = stretchStack(head, HS.lines, C.sides);

  // the queue line: the outline of rounded tabs that reach in from the walls round each word
  const pad = 28, rad = 56, tabs = canvas();
  tabs.g.fillStyle = '#fff';
  R.forEach((r, i) => {
    const left = C.sides[i] === 'L', x0 = left ? -rad : r.x - pad, x1 = left ? r.x + r.w + pad : W + rad;
    tabs.g.beginPath(); tabs.g.roundRect(x0, r.y - pad, x1 - x0, r.h + 2 * pad, rad); tabs.g.fill();
  });
  // closed round the sheet's margins too, so the line is one continuous loop round the open middle
  tabs.g.beginPath(); tabs.g.rect(-50, -50, W + 100, H + 100); tabs.g.roundRect(M, M, W - 2 * M, H - 2 * M, rad); tabs.g.fill('evenodd');
  const line = cut(alphaThr(blurred(tabs, 3.2), 0.04), alphaThr(blurred(tabs, 3.2), 0.62));
  // the fine line is drawn after the sheet is printed: through the press it broke into dashes (too thin for the plates)
  const queue = tint(line, C.ink);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, queue); snap('shape-queue', p); }

  // the note in the open middle: furniture and subline side by side, centred on the sheet, first caps on a row line
  const t = { font: T, size: 16, weight: 500, lead: 0.9, color: C.ink };
  const sub = balance(C.subline, { ...t, minW: 160, maxW: 260, lines: [4, 4], strict: true });
  const mc = canvas(10, 10).g; mc.font = `500 16px "${T}"`; mc.letterSpacing = '-0.32px';
  const fw = Math.ceil(Math.max(...C.furniture.map((l) => mc.measureText(l).width)));
  const gap = 32, total = fw + gap + sub.w, x0 = Math.round(W / 2 - total / 2);
  // the open middle: the row line nearest the sheet's centre that both blocks clear
  const clear = (y) => R.every((r, i) => { const inner = C.sides[i] === 'L' ? r.x + r.w + pad : r.x - pad; const hit = y + 60 > r.y - pad && y < r.y + r.h + pad; return !hit || (C.sides[i] === 'L' ? x0 > inner + 24 : x0 + total < inner - 24); });
  let y = null; for (const rr of [4, 3.5, 4.5, 3, 5, 2.5, 5.5, 2, 6]) if (clear(M + rr * ROW)) { y = M + rr * ROW; break; }
  if (y == null) y = M + 4 * ROW;
  block(g, C.furniture, x0, y, t);
  block(g, sub.lines, x0 + fw + gap, y, t);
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
