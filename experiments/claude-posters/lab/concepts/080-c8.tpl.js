// No. 080 · Concept 8 · "First seaside visitors" landscape · from a screenshot Ben sent (21 Dec): a landscape reduced to
//   grainy rectangular colour blocks with tiny marked labels wandering over it, some turned on end. grid: 64
// Taken: flat rectangles of many close tints with print grain, small caps labels each with a black square, scattered and
//   turned. Changed: the picture (Chase's beach of about 1892), the palette, and the labels, which say the headline and
//   the brief's own places and people.
// Image: image-03, William Merritt Chase, At the Seaside, ca. 1892 (The Met). Type: PP Telegraf Regular caps. Newsprint grain.
window.POSTER = async () => {
  const C = __CW__; seed(8081);
  const T = 'PPTelegraf-Bold'; await fonts([`30px "${T}"`]);
  const pic = await media('media/2026-12-21/image-03-2160.jpg');
  const out = canvas(), g = out.g;
  // the blocks ARE the grid (Ben, 21 Dec: "remake the pixelated one but instead using the grid ... we can use a 64x64"):
  // C.nx x C.ny cells between the margins (64 = each 32-grid cell halved), and the outside ones run on to the paper edge
  const nx = C.nx ?? 32, ny = C.ny ?? 64, cw = (W - 2 * M) / nx, ch = (H - 2 * M) / ny, X = (i) => (i <= 0 ? 0 : i >= nx ? W : M + i * cw), Y = (i) => (i <= 0 ? 0 : i >= ny ? H : M + i * ch);
  const block = (c, x, y, a, b) => { const l = Math.round(X(x) * K) / K, u = Math.round(Y(y) * K) / K; g.fillStyle = c; g.fillRect(l, u, Math.round(X(x + a) * K) / K - l, Math.round(Y(y + b) * K) / K - u); };
  const s = document.createElement('canvas'); s.width = nx; s.height = ny; const sg = s.getContext('2d', { willReadFrequently: true }); sg.imageSmoothingQuality = 'high';
  const [cx, cy, w, h] = C.crop, mid = document.createElement('canvas'); mid.width = nx * 6; mid.height = ny * 6; mid.getContext('2d').drawImage(pic, cx * pic.width, cy * pic.height, w * pic.width, h * pic.height, 0, 0, mid.width, mid.height);
  sg.drawImage(mid, 0, 0, nx, ny); const d = sg.getImageData(0, 0, nx, ny).data;
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), sky = C.sky, land = C.land;
  const lums = []; for (let i = 0; i < nx * ny; i++) lums.push((0.2126 * d[i * 4] + 0.7152 * d[i * 4 + 1] + 0.0722 * d[i * 4 + 2]) / 255); const so = [...lums].sort((a, b) => a - b), rank = (v) => so.findIndex((q) => q >= v) / so.length;
  // blocks: mostly one cell, some joined down or across so the rhythm is uneven; colour by the painting: its blues take one
  // family of tints, its warm sand and figures the other, by depth
  const joins = [], marks = [], used = new Uint8Array(nx * ny), cols = new Array(nx * ny);
  for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) {
    if (used[y * nx + x]) continue; const q = y * nx + x, r = d[q * 4], gg = d[q * 4 + 1], b = d[q * 4 + 2];
    const tall = rand() < 0.16 ? 2 + Math.floor(rand() * 4) : 1, wide = tall === 1 && rand() < (C.join ?? 0.35) ? 2 + Math.floor(rand() * (C.wide ?? 2)) : 1;
    for (let j = 0; j < tall && y + j < ny; j++) for (let k = 0; k < wide && x + k < nx; k++) used[(y + j) * nx + x + k] = 1;
    const fam = b > r + 6 ? sky : land, v = clamp(rank(lums[q]) + (rand() - 0.5) * 0.26, 0, 0.999), c = r > b + 70 && r > gg + 50 ? C.hot : fam[Math.floor(v * fam.length)];
    for (let j = 0; j < tall && y + j < ny; j++) for (let k = 0; k < wide && x + k < nx; k++) cols[(y + j) * nx + x + k] = c;
    joins.push([c, x, y, Math.min(wide, nx - x), Math.min(tall, ny - y)]); block(...joins[joins.length - 1]);
  }
  C.limes.forEach(([x, y, a, b]) => { for (let j = 0; j < b; j++) for (let k = 0; k < a; k++) cols[(y + j) * nx + x + k] = C.hl; block(C.hl, x, y, a, b); });
  // grain over every block
  const flat = CAPTURE ? canvas() : null, grainN = CAPTURE ? new Float32Array(W * K * H * K) : null; if (flat) draw(flat.g, out);
  { const id = g.getImageData(0, 0, W * K, H * K), q = id.data; for (let y = 0; y < H * K; y += 2) for (let x = 0; x < W * K; x += 2) { const n = (rand() - 0.5) * C.grain; for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const p = ((y + b) * W * K + x + a) * 4; if (grainN) grainN[p / 4] = n; q[p] += n; q[p + 1] += n; q[p + 2] += n; } } g.putImageData(id, 0, 0); }
  // the labels: each black square sits flush in the corner of a colour block and its words follow on from it (Ben, 21 Dec).
  // C.labels' column and row are only where to look: each one snaps to the nearest block corner whose two outer neighbours
  // are a visibly different colour (top left corner for a level label, bottom left for one on end)
  // square and cap height are exactly one 64-grid column, the gap after the square half of one
  const cap = GX32 / 2, sp = cap / 2; g.font = `100px "${T}"`; const f = cap / g.measureText('H').actualBoundingBoxAscent * 100; g.font = `${f}px "${T}"`; g.letterSpacing = '-0.6px'; const taken = [];
  // C.pixel: the marker fills one whole pixel, a rectangle, and the type stands on its bottom edge (Ben, 21 Dec, 8B); on end, the
  // pixel is exactly a cap height wide, so the type runs flush with both its sides
  const mw = C.pixel ? cw : cap, mh = C.pixel ? ch : cap;
  const at = (x, y) => (x < 0 || y < 0 || x >= nx || y >= ny ? null : cols[y * nx + x]), differs = (p, q) => { if (!p || !q) return false; const A = hex(p), B = hex(q); return Math.abs(A[0] - B[0]) + Math.abs(A[1] - B[1]) + Math.abs(A[2] - B[2]) > 36; };
  C.labels.forEach(([t, c, r, v]) => {
    const X0 = c * GX32 / cw, Y0 = r * GY32 / ch - (v ? 0 : 0.7), len = (v ? mh : mw) + sp + g.measureText(t).width, deep = v ? mw : mh; let best = null;
    for (let y = 1; y < ny - 1; y++) for (let x = 1; x < nx; x++) {
      const me = at(x, y); if (!differs(me, at(x - 1, y)) || !differs(me, at(x, v ? y + 1 : y - 1))) continue;
      const px = X(x), py = Y(v ? y + 1 : y), box = v ? [px, py - len, deep, len] : [px, py, len, deep]; if (box[0] + box[2] > W - M || box[1] < M) continue;
      if (taken.some((q) => box[0] < q[0] + q[2] + 24 && box[0] + box[2] + 24 > q[0] && box[1] < q[1] + q[3] + 24 && box[1] + box[3] + 24 > q[1])) continue;
      const lumOf = (h) => { const z = hex(h); return 0.2126 * z[0] + 0.7152 * z[1] + 0.0722 * z[2]; }, under = (() => { let n = 0, k = 0; for (let yy = box[1] + 2; yy < box[1] + box[3]; yy += ch / 2) for (let xx = box[0] + 2; xx < box[0] + box[2]; xx += cw / 2) { const h = at(Math.floor((xx - M) / cw), Math.floor((yy - M) / ch)); if (h) { n++; k += h === C.hl ? 3 : lumOf(h) < 100; } } return k / n; })(), dark = 9 * under, dd = Math.hypot((x - X0) * cw, ((v ? y + 1 : y) - Y0) * ch) / 40 + dark; if (!best || dd < best.dd) best = { dd, px, py, box };
    }
    taken.push(best.box); const { px, py } = best; marks.push([t, px, py, v]); g.save(); g.translate(px, py); if (v) g.rotate(-Math.PI / 2); g.fillStyle = C.text; g.fillRect(0, 0, v ? mh : mw, deep); g.fillText(t, (v ? mh : mw) + sp, deep); g.restore(); });
  // the making-of: the painting, pixelated on the grid finer and finer, greys, the reds, the rest of the palette, cells
  // joined into longer blocks, the lime and black pixels filled, the labels typed (kept clear of the poster's own drawing)
  if (CAPTURE) {
    const at = (c) => { const p = canvas(); if (c) draw(p.g, c); return p; }, cell = (p, c, x, y, a = 1, b = 1) => { const l = Math.round(X(x) * K) / K, u = Math.round(Y(y) * K) / K; p.g.fillStyle = c; p.g.fillRect(l, u, Math.round(X(x + a) * K) / K - l, Math.round(Y(y + b) * K) / K - u); };
    let p = canvas(); p.g.fillStyle = C.sky[1]; p.g.fillRect(0, 0, W, H); snap('bg', p);
    p = canvas(); p.g.imageSmoothingQuality = 'high'; p.g.drawImage(pic, cx * pic.width, cy * pic.height, w * pic.width, h * pic.height, 0, 0, W, H); snap('place-photo', p);
    [8, 4, 2, 4, 1].forEach((n, i) => { p = canvas(); for (let y = 0; y < ny; y += n) for (let x = 0; x < nx; x += n) { let r = [0, 0, 0]; for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) for (let m = 0; m < 3; m++) r[m] += d[((y + j) * nx + x + k) * 4 + m] / (n * n); cell(p, `rgb(${r.map(Math.round)})`, x, y, n, n); } snap(`step-pix-${i + 1}`, p); });
    const isSky = (q) => d[q * 4 + 2] > d[q * 4] + 6, pal = (q) => (d[q * 4] > d[q * 4 + 2] + 70 && d[q * 4] > d[q * 4 + 1] + 50 ? C.hot : (isSky(q) ? sky : land)[Math.floor(Math.min(0.999, rank(lums[q])) * (isSky(q) ? sky : land).length)]);
    for (let i = 0; i < 3; i++) { p = canvas(); for (let q = 0; q < nx * ny; q++) { const v = Math.round(60 + 195 * rank(lums[q])); cell(p, i === 2 || (i === 1 && isSky(q)) ? pal(q) : `rgb(${v},${v},${v})`, q % nx, Math.floor(q / nx)); } snap(`step-ink-${i + 1}`, p); }
    [0.25, 0.6, 1.01].forEach((lim, i) => { p = at(p); joins.forEach((b, k) => { if ((k * 0.618034) % 1 < lim) cell(p, ...b); }); snap(`step-join-${i + 1}`, p); });
    C.limes.forEach((b, i) => { p = at(p); cell(p, C.hl, ...b); snap(`shape-lime${i}`, p); });
    p = at(p); marks.forEach(([, x, y, v]) => { p.g.fillStyle = C.text; const u = v ? y - mh : y; p.g.fillRect(x, u, mw, mh); }); snap('shape-marks', p);
    marks.forEach(([s, x, y, v], i) => { p = at(p); p.g.font = g.font; p.g.letterSpacing = g.letterSpacing; p.g.translate(x, y); if (v) p.g.rotate(-Math.PI / 2); p.g.fillStyle = C.text; p.g.fillText(s, (v ? mh : mw) + sp, v ? mw : mh); snap(`text-label-${String(i + 1).padStart(2, '0')}`, p); });
    // the print up close: the same grain tried light, too heavy, eased back, then the poster's own (Ben, 21 Dec: "the hit where
    // we zoom in and show texture being added and tweaked")
    for (const [nm, k] of [['ink-light', 0.4], ['ink-heavy', 2.6], ['ink-mid', 1.6]]) {
      const c = at(flat), id = c.g.getImageData(0, 0, W * K, H * K), q = id.data; for (let i = 0; i < grainN.length; i++) for (let m = 0; m < 3; m++) q[i * 4 + m] += grainN[i] * k; c.g.putImageData(id, 0, 0);
      marks.forEach(([s, x, y, v]) => { c.g.save(); c.g.font = g.font; c.g.letterSpacing = g.letterSpacing; c.g.translate(x, y); if (v) c.g.rotate(-Math.PI / 2); c.g.fillStyle = C.text; c.g.fillRect(0, 0, v ? mh : mw, v ? mw : mh); c.g.fillText(s, (v ? mh : mw) + sp, v ? mw : mh); c.g.restore(); }); snap(nm, c);
    }
    snap('printed', out);
  }
  paperTexture(g, 'uncoated', 8082, { ink: 0.05 }); snap('final', out); return out;
};
