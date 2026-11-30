// Pinterest test 1 (30 Nov 2026), on No. 053's brief (Mercury). The move, from Ben's board (inspiration/pinterest/
// 2026-w49.md, pin 450219294023875100): "an oversized letter in flat fluorescent colour fills nearly the full height and
// bleeds close to the edges, its counter a thin slot; the headline runs rotated up the side, over the letter and the
// paper; small details tucked into the lower-left corner beside a vertical bar."
// Here: a giant Work Sans Black M (Mercury) in the lime rises from the bottom edge like a horizon; the planet is one
// small dark dot sitting in the M's middle notch, as if just above the skyline before sunrise. CATCH MERCURY BEFORE
// SUNRISE in Six Caps, one line, rotated, reading up the right margin from the bottom margin to the top margin; the
// colour changes from dark to grey at BEFORE, marking the shift (the pin switched colour mid-line). Furniture and
// subline small, bottom left, beside a dark vertical bar on the column-0 line. Riso on uncoated.
window.POSTER = async () => {
  const C = { bg: '#FFFFFF', m: '#B5E643', dot: '#192400', type: '#192400', type2: '#6F7467', text: '#192400', finish: 'riso', stock: 'uncoated' };
  seed(1531);
  const D = 'Six Caps', B = 'Work Sans';
  await fonts([`400 100px "${D}"`, `900 100px "${B}"`, `500 16px "${B}"`]);
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  // the giant M: cap height from the row-1 line to beyond the bottom edge, centred, bleeding off both sides a little
  const big = setOptical('M', { font: B, weight: 900, size: 1480, gap: 0, minGap: 0 });
  const Mm = canvas(); const mr = place(Mm, big, { left: -24, top: M + ROW * 2.5 });   // bleeding off the left edge and the bottom
  draw(g, tint(Mm, C.m));
  // Mercury: a small dark dot in the notch of the M (the lowest point of the gap between its two peaks, near centre)
  const d = Mm.getContext('2d').getImageData(0, 0, Mm.width, Mm.height).data, w = Mm.width;
  let ny = 0; const cx = Math.round((mr.x + mr.w / 2) * K);
  for (let y = Math.round(mr.y * K); y < Mm.height; y++) if (d[(y * w + cx) * 4 + 3] > 127) { ny = y / K; break; }
  g.fillStyle = C.dot; g.beginPath(); g.arc(mr.x + mr.w / 2, ny - 64, 14, 0, 7); g.fill();
  // the headline, rotated up the right margin, the whole sheet tall
  const HS = inkSafe(['CATCH MERCURY BEFORE SUNRISE'], { font: D, weight: 400, size: 200, gap: 30, minGap: 14, word: 0.3 }, H - 2 * M, { preset: 'riso', wear: 0.12, spread: 0.12 });
  const t = HS.lines[0], head = canvas();
  place(head, t, { cx: W - M - t.box.h / 2, cy: H / 2, rot: -Math.PI / 2 });
  // the colour change at BEFORE: the part of the line from BEFORE on (rotated, so it is the upper part of the column)
  const firstHalf = setOptical('CATCH MERCURY', { ...HS.o, size: HS.size, gap: HS.gap }).box.w + HS.size * 0.15;   // ink length of the first two words (plus the space)
  const split = H - M - firstHalf;
  const lower = inter(head, rectMask({ x: 0, y: split, w: W, h: H })), upper = cut(head, lower);
  // small type: bottom left, beside a dark bar on the margin
  const t0 = { font: B, size: 16, weight: 500, lead: 1.1, color: C.text };
  g.fillStyle = C.text; g.fillRect(M, H - M - ROW * 0.75, 8, ROW * 0.75);
  block(g, ['(Daily Poster)', '(No. 053)', '(Tuesday 24 November)', '(The Guardian)'], M + 24, H - M, { ...t0, anchor: 'bottom' });
  const sub = balance('Mercury reached greatest western elongation on 20 November, giving a rare window to spot the smallest planet.', { ...t0, minW: 200, maxW: COL * 2.6, lines: [4, 4], strict: true });
  block(g, sub.lines, M + COL * 2, H - M, { ...t0, anchor: 'bottom' });
  printAll(g, C, { seed: 153 });
  printHead(g, lower, C.type, C.finish, { bg: C.bg, seed: 15, wear: HS.ink.wear, spread: HS.ink.spread });
  printHead(g, upper, C.type2, C.finish, { bg: C.bg, seed: 16, wear: HS.ink.wear, spread: HS.ink.spread });
  stock(g, C.stock, 153);
  return out;
};
