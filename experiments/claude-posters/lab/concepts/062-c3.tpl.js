// No. 062 · Concept 3 · "The dark between / the stars" · Apfel Grotezk Mittel, sentence case, interlocked tight, in the
// MIDDLE BAND (first cap on the row-3 line), the first line ranged left edge to edge, "the stars" ranged right; the
// star plate owns the top and the bottom. Where the headline crosses a grid box it flips colour.
// Story: Gaia has found dozens of dormant black holes, the nearest yet, in the dark between the stars it maps.
// Everyday thing: a photograph of the night sky, stars on black.
// Visual idea: zoom into the dark until something is there. The 1885 photographic plate of a section of Cygnus (the
//   constellation home of the first black hole ever found) is the whole ground, only its stars printed. Three grid boxes
//   step down the sheet, two columns across and two rows down each time, each a closer look at the same patch of dark:
//   the first the plate three times closer, smooth toned; the second nine times, thresholded, the grain turning into shapes;
//   the third twenty-seven times, pixelated into big cells, and the brightest cell is magenta: the hidden thing, found.
//   Object + subject = story: a star field + a zoom into its dark = the dark between the stars isn't empty.
// Image: image-02 (Paul Henry, A Section of the Constellation Cygnus, 1885, The Met), thresholded, toned, pixelated:
//   one image repeated in boxes with different treatments (Round 7), one kept smooth.
// Finish and paper: stamp on newsprint: a rubber-stamped, slightly uneven print on thin grey-ish news stock, like an
//   observatory's working sheet.
// Arrangement: the middle band over the image (c1 stretched top and bottom, c2 a centred block on the bottom margin).
// Mood check: curious, searching, quiet; dark but not threatening.
window.POSTER = async () => {
  const C = __CW__;
  seed(6221);
  const D = 'Apfel Grotezk', T = 'EB Garamond';
  await fonts([`500 100px "${D}"`, `500 16px "${T}"`]);
  const plate = await media('media/2026-12-03/image-02-2160.jpg');
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the plate, inside its mount, covering the sheet; only the stars printed
  const crop = [0.05, 0.04, 0.9, 0.92], iw = plate.naturalWidth, ih = plate.naturalHeight;
  const cw = crop[2] * iw, ch = crop[3] * ih, s = Math.max(W / cw, H / ch), ox = (W - cw * s) / 2, oy = (H - ch * s) / 2;
  const toImg = (x, y) => [crop[0] * iw + (x - ox) / s, crop[1] * ih + (y - oy) / s];
  const src = canvas(); cover(src.g, plate, { x: 0, y: 0, w: W, h: H }, { crop });
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, src); snap('place-plate', p); }
  const Lv = levels(src, 0.02, 0.999);
  const stars = lumMask(Lv, pct(Lv, C.starPct), { blur: 0.6 });
  const clear = rectMask({ x: 0, y: 0, w: W, h: M + ROW * 0.5 });   // a clearing squared to the grid (the half-row line) for the small type
  draw(g, tint(cut(stars, clear), C.star));
  snap('step-thr-1', out);

  // three boxes stepping down: two columns across and two and a half rows down each time
  const B = [cell(5, 0.5, 2, 2), cell(3, 3, 2, 2), cell(1, 5.5, 2, 2)];   // steps of two columns and two and a half rows (the doubled grid)
  const P = [B[0].x + B[0].w / 2, B[0].y + B[0].h / 2 + C.dy];   // the patch of dark they all look into (box 01's centre)
  const zoomed = (z, r) => { const [px, py] = toImg(...P), w = r.w / (s * z), h = r.h / (s * z); return boxed(plate, r, { crop: [(px - w / 2) / iw, (py - h / 2) / ih, w / iw, h / ih] }); };
  // (01) three times closer, smooth toned
  const z1 = zoomed(3, B[0]);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, z1); snap('place-box1', p); }
  draw(g, tone(levels(z1, 0.01, 0.995), C.tones));
  snap('step-tone-1', out);
  // (02) nine times closer, thresholded in two levels: the grain becomes shapes
  const z2 = levels(zoomed(9, B[1]), 0.02, 0.98);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, z2); snap('place-box2', p); }
  g.fillStyle = C.boxBg; g.fillRect(B[1].x, B[1].y, B[1].w, B[1].h);
  draw(g, tint(inter(lumMask(z2, C.t2a, { blur: 1.5 }), rectMask(B[1])), C.boxMid));   // (in negative on the dark colourways: the plate read the way astronomers read them)
  draw(g, tint(inter(lumMask(z2, C.t2b, { blur: 1.5 }), rectMask(B[1])), C.boxHi));
  snap('step-thr-2', out);
  // (03) twenty-seven times closer, pixelated big (cells dividing the box evenly), the brightest cell in the magenta
  const z3 = zoomed(27, B[2]), nx = 6, cs = B[2].w / nx, ny = Math.round(B[2].h / cs), csy = B[2].h / ny;
  const z3d = z3.g.getImageData(0, 0, W * K, H * K).data, cells = [];
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const x = B[2].x + i * cs, y = B[2].y + j * csy; let v = 0, n = 0;
    for (let yy = Math.round(y * K); yy < Math.round((y + csy) * K); yy += 2) for (let xx = Math.round(x * K); xx < Math.round((x + cs) * K); xx += 2) { const q = (yy * W * K + xx) * 4; v += 0.2126 * z3d[q] + 0.7152 * z3d[q + 1] + 0.0722 * z3d[q + 2]; n++; }
    cells.push({ x, y, v: v / n });
  }
  const vs = cells.map((q) => q.v).sort((a, b) => a - b), rank = (v) => vs.indexOf(v) / (vs.length - 1);
  const top = cells.reduce((a, b) => (b.v > a.v ? b : a));
  const paintCells = (gg, sz) => {
    if (sz) { const p = pixelate(z3, sz, C.tones); draw(gg, inter(p, rectMask(B[2]))); return; }
    for (const q of cells) { const k = Math.min(C.tones.length - 1, Math.floor(rank(q.v) * C.tones.length)); gg.fillStyle = q === top ? C.hl : C.tones[k]; gg.fillRect(q.x, q.y, cs + 0.5, csy + 0.5); }
  };
  if (CAPTURE) for (const [k, sz] of [[1, 8], [2, 64], [3, 20]]) { const p = canvas(); draw(p.g, out); paintCells(p.g, sz); snap(`step-pix-${k}`, p); }
  paintCells(g, 0);
  snap('step-pix-4', out);
  const boxesM = union(...B.map(rectMask));

  // the headline in the middle band
  const TX = ['The dark', 'between', 'the stars'], sides = ['L', 'R', 'L'];
  const HS = inkSafe(TX, { font: D, weight: 500, size: 240, gap: 4, minGap: 3, word: 0.22 }, W - 2 * M, { preset: 'stamp', wear: 0.1, spread: 0.15 });
  const base = (q) => q.base - q.box.y, capH = HS.lines[1].box.h - 0;   // "between" has no descender: its ink is ascender to baseline
  const head = canvas(), R = [];
  let bl = M + ROW * 3 + base(HS.lines[0]);   // the first line's ink top on the row-3 line
  HS.lines.forEach((q, i) => { if (i) bl += interlockPitch(HS.lines[i - 1], sides[i - 1], q, sides[i], 10); R.push(place(head, q, { ...(sides[i] === 'R' ? { right: W - M } : { left: M }), top: bl - base(q) })); });
  // small type: furniture top left, the subline top right, both on the top margin (no labels: the headline crosses
  // every spot one could go, and the steps already read as a sequence)
  const t = { font: T, size: 16, weight: 500, lead: 0.9, color: C.text };
  const sm = canvas();
  block(sm.g, ['(Daily Poster)', '(No. 062)', '(Thursday 3 December)', '(The Guardian)'], M, M, t);
  const sub = balance('Gaia’s trillion observations of the Milky Way reveal dozens of dormant black holes and thousands of potential planets.', { ...t, minW: COL * 1.2, maxW: COL * 3, lines: [4, 4], strict: true });
  block(sm.g, sub.lines, W - M, M, { ...t, align: 'right' });
  draw(g, sm);
  snap('text-small', out);

  const cross = inter(head, boxesM), rest = cut(head, boxesM);
  snapLines(union(tint(rest, C.type), tint(cross, C.cross)), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 6222, boxes: [B[0]], wear: 0.25 * k, spread: Math.min(0.85, 0.35 * k) });
    printHead(gg, rest, C.type, C.finish, { bg: C.bg, seed: 6223, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
    printHead(gg, cross, C.cross, C.finish, { bg: C.boxBg, seed: 6224, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 6225);
  snap('final', out);
  return out;
};
