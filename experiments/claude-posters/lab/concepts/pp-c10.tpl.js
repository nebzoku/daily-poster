// TEST (14 Dec 2026, STYLE Round 87): No. 073 concept 1C re-set in Agrandir Grand Heavy from Ben's library, the way its specimen sets it.
// grid: 32
// No. 073 · Concept 1 · Combined · "Six hundred / balloons / lift a home" · Tilt Warp sentence case, three lines far apart.
// Composition: An off-white sheet. Six hundred and nine round dots in the day's blue, one for every balloon, drift
//   down the sheet on a loose 32-grid lattice, a few scattered at the top and gathering thicker and thicker towards
//   a small square of drawing on the centre line in the lower third. In that square, printed on the sheet, the house
//   seen from high above, its bunch of balloons rising out of the square's top edge, where the drawn balloons stop
//   and the dots carry on. One balloon tied to the ridge is red. The headline is spread far apart at one size, each
//   line centred: Six hundred edge to edge on the top margin, balloons in the middle of the thickening field, lift a
//   home on the bottom margin under the square. Furniture and subline sit either side under the first line, in the
//   thin top of the field.
// Story in one line: a real house was lifted over California by 609 helium balloons, a cartoon made literal.
// Everyday thing: a bunch of balloons, and a house seen from a plane window.
// Visual idea: drawing + data. The illustration holds the house; the balloons above it turn into a counted field of
//   609 dots (object + subject = story: the drawn house + the counted balloons = the record attempt).
// Image: scamp 02 (bird's-eye, the boldest high view), cropped to the house and the red balloon on its ridge; the dot
//   sizes come from the luminance of the same drawing's balloon cloud, so darker balloons make bigger dots.
// Inspiration digest 2026-w51, Try this week 3, "a dot field that thickens down the sheet": the loose field of dots,
//   sparse at the top and dense at the foot, the words far apart down the sheet at one size, the top as the clean
//   part. Changed: the dots stop at the illustration rather than running to the foot, and the highlight is the drawn
//   balloon, not a dot.
// Combined, from Ben's last pick (066 2B, the photocopy and the colour card in register): the drawing and its
//   treatment are still one continuous picture, but now the treatment is data (counted dots) rather than a photocopy,
//   and the drawing is the small square, not the ground.
// Finish and paper: screen on uncoated: flat, even ink like a screen-printed dot field, the paper's tooth in the dots.
// Mood check: light, buoyant, a little playful; the house is small and safe at the bottom of all that lift.
window.POSTER = async () => {
  const C = __CW__;
  seed(7311);
  const D = 'PPAgrandir-GrandHeavy', T = 'PPNeueMontrealText-Book';
  await fonts([`400 100px "${D}"`, `400 16px "${T}"`]);
  const sc = await img(C.scamp);
  const out = canvas(), g = out.g;
  g.fillStyle = C.paper; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the headline first (as a layer), so the dots can keep clear of its letters
  const HS = inkSafe(C.lines, { font: D, weight: 400, size: 160, gap: 10, minGap: 5, word: 0.26 }, W - 2 * M, { preset: 'screen', wear: 0.07, spread: 0.15, finish: C.finish });
  const L = HS.lines, base = (t) => t.base - t.box.y;
  const box = g32(11, C.boxRow, 10, 8);
  const head = canvas(), R = [];
  R[0] = place(head, L[0], { cx: W / 2, top: M });
  R[2] = place(head, L[2], { cx: W / 2, bottom: H - M });
  const midY = (R[0].y + R[0].h + box.y) / 2 + C.midShift * GY32;
  R[1] = place(head, L[1], { cx: W / 2, cy: midY });
  console.log('sizes', L.map((t) => t.o.size), 'rects', R.map((r) => [r.x, r.y, r.w, r.h].map(Math.round)));

  // small type under the first line, either side, first caps on a 32-grid row line
  const t = { font: T, size: 16, weight: 400, lead: 0.9, color: C.text };
  const sub = balance(C.subline, { ...t, minW: 180, maxW: 300, lines: [4, 4], strict: true });
  const row = M + Math.ceil((R[0].y + R[0].h + 32 - M) / GY32) * GY32;
  // on its own layer, laid on at the text-small step (after the dots), so the making-of reel sets it in its turn
  const smallL = canvas();
  const fr = block(smallL.g, C.furniture, M, row, t);
  const sr = block(smallL.g, sub.lines, W - M, row, { ...t, align: 'right' });

  // the illustration, printed square on the grid: scamp 02 cropped to the house and its red balloon
  const ill = canvas();
  clip(ill.g, box, () => cover(ill.g, sc, box, { crop: C.crop, fx: 0.5, fy: 0.5 }));
  snapPalette(ill, box, C.cols, C.remap || {});
  draw(g, ill);
  snap('place-illustration', out);

  // the dot field: 609 dots, one per balloon, picked from a loose lattice on the 32 grid, weighted to thicken downwards
  const hd = head.g.getImageData(0, 0, head.width, head.height).data;
  const inkAt = (x, y) => { const X = Math.round(x * K), Y = Math.round(y * K); if (X < 0 || Y < 0 || X >= head.width || Y >= head.height) return false; return hd[(Y * head.width + X) * 4 + 3] > 20; };
  const scd = (() => { const c = document.createElement('canvas'); c.width = 400; c.height = 400; const cg = c.getContext('2d'); const s = C.cloud; cg.drawImage(sc, s[0] * sc.width, s[1] * sc.height, s[2] * sc.width, s[3] * sc.height, 0, 0, 400, 400); return cg.getImageData(0, 0, 400, 400).data; })();
  const yTop = M, yBot = box.y + box.h;
  const pad = (r, p) => ({ x: r.x - p, y: r.y - p, w: r.w + 2 * p, h: r.h + 2 * p });
  const inR = (x, y, r) => x > r.x && x < r.x + r.w && y > r.y && y < r.y + r.h;
  const avoid = [pad(box, 18), pad(fr, 14), pad(sr, 14)];
  const cand = [];
  seed(7312);
  const sx = GX32, sy = GY32 * 0.7;
  for (let j = 0; yTop + (j + 0.5) * sy < yBot; j++) for (let i = 0; i < 32; i++) {
    const x = M + (i + 0.5) * sx + (rand() - 0.5) * sx * 0.55, y = yTop + (j + 0.5) * sy + (rand() - 0.5) * sy * 0.55;
    const f = (y - yTop) / (yBot - yTop), ramp = Math.pow(f, C.pow);
    // size from the drawn balloon cloud's tone at the same place in the field
    const u = Math.floor(clamp((x - M) / (W - 2 * M), 0, 0.999) * 400), v = Math.floor(clamp(f, 0, 0.999) * 400), q = (v * 400 + u) * 4;
    const l = (0.2126 * scd[q] + 0.7152 * scd[q + 1] + 0.0722 * scd[q + 2]) / 255;
    const r = (C.rMin + (C.rMax - C.rMin) * (1 - l)) * (0.6 + 0.4 * f) * (0.85 + rand() * 0.3);
    if (avoid.some((a) => inR(x, y, pad(a, r)))) continue;
    let hit = false; for (let a = 0; a < 12 && !hit; a++) hit = inkAt(x + Math.cos(a * Math.PI / 6) * (r + 7), y + Math.sin(a * Math.PI / 6) * (r + 7));
    if (hit || inkAt(x, y)) continue;
    cand.push({ x, y, r, key: Math.pow(rand(), 1 / Math.max(0.004, ramp)) });
  }
  cand.sort((a, b) => b.key - a.key);
  const dots = cand.slice(0, 609);
  console.log('dot candidates', cand.length, 'used', dots.length);
  const dm = canvas(); dm.g.fillStyle = '#fff';
  for (const d of dots) { dm.g.beginPath(); dm.g.arc(d.x, d.y, d.r, 0, Math.PI * 2); dm.g.fill(); }
  draw(g, tint(dm, C.dot));
  snap('place-dots', out);
  draw(g, smallL);
  snap('text-small', out);

  snapLines(tint(head, C.type), R);
  const boxes = [box];
  inkTrials(out, (gg, k) => { printAll(gg, C, { seed: 7313, bg: C.paper, boxes, wear: 0.12 * k, spread: Math.min(0.85, 0.3 * k) }); printHead(gg, head, C.type, C.finish, { bg: C.paper, seed: 7314, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) }); });
  printAll(g, C, { seed: 7313, bg: C.paper, boxes });
  printHead(g, head, C.type, C.finish, { bg: C.paper, seed: 7314, wear: HS.ink.wear, spread: HS.ink.spread });
  snap('printed', out);
  stock(g, C.stock, 7315);
  snap('final', out);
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
