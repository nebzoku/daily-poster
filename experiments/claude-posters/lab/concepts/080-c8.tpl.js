// No. 080 · Concept 8 · "First seaside visitors" landscape · from a screenshot Ben sent (21 Dec): a landscape reduced to
//   grainy rectangular colour blocks with tiny marked labels wandering over it, some turned on end. grid: 32
// Taken: flat rectangles of many close tints with print grain, small caps labels each with a black square, scattered and
//   turned. Changed: the picture (Chase's beach of about 1892), the palette, and the labels, which say the headline and
//   the brief's own places and people.
// Image: image-03, William Merritt Chase, At the Seaside, ca. 1892 (The Met). Type: PP Telegraf Regular caps. Newsprint grain.
window.POSTER = async () => {
  const C = __CW__; seed(8081);
  const T = 'PPTelegraf-Bold'; await fonts([`30px "${T}"`]);
  const pic = await media('media/2026-12-21/image-03-2160.jpg');
  const out = canvas(), g = out.g;
  const nx = 26, ny = 66, cw = W / nx, ch = H / ny, s = document.createElement('canvas'); s.width = nx; s.height = ny; const sg = s.getContext('2d', { willReadFrequently: true }); sg.imageSmoothingQuality = 'high';
  const [cx, cy, w, h] = C.crop, mid = document.createElement('canvas'); mid.width = nx * 6; mid.height = ny * 6; mid.getContext('2d').drawImage(pic, cx * pic.width, cy * pic.height, w * pic.width, h * pic.height, 0, 0, mid.width, mid.height);
  sg.drawImage(mid, 0, 0, nx, ny); const d = sg.getImageData(0, 0, nx, ny).data;
  if (CAPTURE) { const p = canvas(); p.g.drawImage(pic, cx * pic.width, cy * pic.height, w * pic.width, h * pic.height, 0, 0, W, H); snap('place-photo', p); }
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), sky = C.sky, land = C.land;
  const lums = []; for (let i = 0; i < nx * ny; i++) lums.push((0.2126 * d[i * 4] + 0.7152 * d[i * 4 + 1] + 0.0722 * d[i * 4 + 2]) / 255); const so = [...lums].sort((a, b) => a - b), rank = (v) => so.findIndex((q) => q >= v) / so.length;
  // blocks: mostly one cell, some joined down or across so the rhythm is uneven; colour by the painting: its blues take one
  // family of tints, its warm sand and figures the other, by depth
  const used = new Uint8Array(nx * ny);
  for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) {
    if (used[y * nx + x]) continue; const q = y * nx + x, r = d[q * 4], gg = d[q * 4 + 1], b = d[q * 4 + 2];
    const tall = rand() < 0.16 ? 2 + Math.floor(rand() * 4) : 1, wide = tall === 1 && rand() < 0.35 ? 2 + Math.floor(rand() * 2) : 1;
    for (let j = 0; j < tall && y + j < ny; j++) for (let k = 0; k < wide && x + k < nx; k++) used[(y + j) * nx + x + k] = 1;
    const fam = b > r + 6 ? sky : land, v = clamp(rank(lums[q]) + (rand() - 0.5) * 0.26, 0, 0.999), c = r > b + 70 && r > gg + 50 ? C.hot : fam[Math.floor(v * fam.length)];
    g.fillStyle = c; g.fillRect(x * cw - 0.3, y * ch - 0.3, wide * cw + 0.6, tall * ch + 0.6);
  }
  C.limes.forEach(([x, y, a, b]) => { g.fillStyle = C.hl; g.fillRect(x * cw, y * ch, a * cw, b * ch); });
  snap('step-pixels-1', out);
  // grain over every block
  { const id = g.getImageData(0, 0, W * K, H * K), q = id.data; for (let y = 0; y < H * K; y += 2) for (let x = 0; x < W * K; x += 2) { const n = (rand() - 0.5) * C.grain; for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const p = ((y + b) * W * K + x + a) * 4; q[p] += n; q[p + 1] += n; q[p + 2] += n; } } g.putImageData(id, 0, 0); }
  const f = C.ts; g.font = `${f}px "${T}"`; g.letterSpacing = '-0.6px';
  C.labels.forEach(([t, c, r, v]) => { const x = M + c * GX32, y = M + r * GY32, q = f * 0.62; g.save(); g.translate(x, y); if (v) g.rotate(-Math.PI / 2); g.fillStyle = C.text; g.fillRect(0, -q - f * 0.04, q, q); g.fillText(t, q + f * 0.35, 0); g.restore(); });
  snap('text-labels', out);
  paperTexture(g, 'uncoated', 8082, { ink: 0.05 }); snap('final', out); return out;
};
