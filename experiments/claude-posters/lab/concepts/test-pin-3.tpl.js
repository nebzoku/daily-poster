// Pinterest test 3 (30 Nov 2026), on No. 058's brief (the first hippo calf at Longleat in 40 years). The move, from Ben's
// board (inspiration/pinterest/2026-w49.md, pin 450219294023875053): "a face crushed to a hard three-colour threshold so
// only the eye and a horizon line stay readable, like a screenprint; dense blocks of tiny justified text in grey boxes,
// mirrored at the top and bottom edges; the title set big at the bottom."
// Here: hippos lying in the water, only eyes, ears and nostrils above the surface (the reference photo), thresholded
// into three flat colours (dark, magenta, pale) across the middle of the sheet, so you read an eye and a waterline;
// the one highlight yellow on the nearest eye. All three sublines as tiny justified text in grey boxes on grid lines,
// mirrored: one box at the top, two at the bottom. BORN INTO / WARM WATER in Ribes Black caps above the bottom boxes.
// Stamp on photocopy.
window.POSTER = async () => {
  const C = { bg: '#FCD7F8', dark: '#31102F', mid: '#F43BEC', pale: '#FCD7F8', box: '#796E77', boxText: '#FCD7F8', type: '#31102F', hl: '#F1CF43', finish: 'stamp', stock: 'photocopy' };
  seed(1581);
  const D = 'Ribes', T = 'Fragment Mono';
  await fonts([`900 100px "${D}"`, `400 16px "${T}"`]);
  const hippo = await img('/experiments/claude-posters/refs/2026-11-29/ref-03.jpg');
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  // the image band: row 1 to row 5, full width, the hippos' heads at the waterline
  const band = { x: 0, y: M + ROW, w: W, h: ROW * 4 };
  const src = boxed(hippo, band), bm = rectMask(band);
  // the hippo is red-brown on blue-green water, so it is lifted out by colour (red well above blue), then its darks
  // (eye, ear, shadow) by luminance; the water keeps only its brightest ripples. Three flat colours.
  const id = src.getContext('2d').getImageData(0, 0, src.width, src.height), dd = id.data, hm = canvas(), hd = hm.g.createImageData(src.width, src.height);
  for (let i = 0; i < dd.length; i += 4) if (dd[i + 3] && dd[i] - dd[i + 2] > 38) { hd.data[i] = hd.data[i + 1] = hd.data[i + 2] = 255; hd.data[i + 3] = 255; }
  hm.g.putImageData(hd, 0, 0);
  const body = alphaThr(blurred(alphaThr(blurred(hm, 3), 0.5), 2), 0.5), L = levels(src, 0.02, 0.98);
  const inB = inter(L, body), darks = inter(lumMask(L, pct(inB, 0.3), { invert: true, blur: 1 }), body), ripples = cut(inter(lumMask(L, pct(L, 0.96), { blur: 1 }), bm), body);   // darks: the darkest third of the hippo itself
  g.fillStyle = C.pale; g.fillRect(band.x, band.y, band.w, band.h);
  draw(g, tint(ripples, C.mid)); draw(g, tint(body, C.mid)); draw(g, tint(darks, C.dark));
  // the one highlight: the near eye, in the yellow (the eye's dark pupil shape, from the darks round its centre)
  const ex = band.x + 1122 * 0.3525 - 21, ey = band.y + band.h * 0.59;
  draw(g, tint(inter(darks, circleMask(ex, ey, 34)), C.hl));
  // tiny justified text in grey boxes, mirrored: one at the top (row 0 to 1), two at the bottom (row 7 to 8)
  const subs = ['Longleat Safari Park welcomes its first hippo calf in over forty years, part of a European breeding programme.',
    'The calf\u2019s arrival at the Wiltshire park marks the first hippo birth there in more than four decades.',
    'Zoos across Europe coordinate breeding to protect the species; this newborn is a result of that shared planning.'];   // the brief's own three sublines
  const t0 = { font: T, size: 16, weight: 400, lead: 1.25, color: C.boxText, align: 'justify', track: -20 };
  const boxes = [{ x: M + COL * 4, y: M, w: COL * 4, h: ROW - M }, { x: M, y: M + ROW * 7, w: COL * 4, h: ROW - 16 }, { x: M + COL * 4, y: M + ROW * 7, w: COL * 4, h: ROW - 16 }];
  boxes.forEach((b, i) => { g.fillStyle = C.box; g.fillRect(b.x, b.y, b.w, b.h); para(g, `${subs[i]} (Daily Poster) (No. 058) (Sunday 29 November) (BBC News)`, b.x + 16, b.y + 12, b.w - 32, t0); });
  // the title, big, between the image and the bottom boxes: one line each, edge to edge, last baseline on the row-7 line
  const HS = inkSafe(['BORN INTO', 'WARM WATER'], { font: D, weight: 900, size: 160, gap: 12, minGap: 6, word: 0.24 }, W - 2 * M, { preset: 'stamp', wear: 0.25, spread: 0.25 });
  const base = (q) => q.base - q.box.y, capH = (() => { const t = setOptical('H', HS.o); return t.base - t.box.y; })();
  const head = canvas(), yb = M + ROW * 7 - 24, pitch = capH * 1.1;
  place(head, HS.lines[0], { cx: W / 2, top: yb - pitch - base(HS.lines[0]) });
  place(head, HS.lines[1], { cx: W / 2, top: yb - base(HS.lines[1]) });
  printAll(g, C, { seed: 158, boxes: [] });
  printHead(g, head, C.type, C.finish, { bg: C.bg, seed: 58, wear: HS.ink.wear, spread: HS.ink.spread });
  stock(g, C.stock, 158);
  return out;
};
