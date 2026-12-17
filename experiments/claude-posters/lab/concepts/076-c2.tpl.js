// No. 076 · Concept 2 · "Millions arrive / on paper wings" · TYPE, SCANNED PAPER AND HANDWRITING (type day).
// grid: 32
// Composition: A pale sheet, scanned, printed in one dark green ink. A rubber stamp cut to the outline of a butterfly
//   has been pressed again and again, dozens of times, each impression a little crooked and unevenly inked: they
//   gather thickly in the top right and bottom left corners and thin out along the diagonal towards the middle, like
//   a roost settling on two trees. Between them a wide empty field of paper holds the headline, two lines in a
//   calligraphic serif, centred, "on paper wings" edge to edge. One impression, a straggler at the edge of the top
//   gathering, is stamped in the blue highlight. The furniture sits in the clean top left corner and the subline in
//   the clean bottom right corner, four lines each.
// Story in one line: millions of monarch butterflies have reached their winter forests in Mexico after two months
//   flying south from Canada.
// Everyday thing: a rubber stamp pressed over and over on a sheet of paper; a crowd gathering in the corners of a room.
// Visual idea: stamp + butterfly = millions arriving on paper wings. Each impression is one butterfly landing on the
//   paper, and the paper is the forest.
// Image: the Met's 18th-century Chinese jade butterfly (image-06, CC0), its outline only, cut as a rubber stamp: a
//   solid silhouette with every pierced hole filled and the openwork crest above the head cut away as a V, so the two
//   wings read. (The same jade gives concept 1 its tiny dot; here it is a field of stamped outlines.) The Mexica clay
//   butterfly stamp (image-04) was tried first and read as coins or wheels at this size.
// Moodboard: digest 2026-w51, Layout and grid, "Shapes gathered in the corners, a rest area for the words" (forms
//   bleed off the edges and cluster at two corners along one diagonal, leaving a large empty field for the headline);
//   laid out on the 32 x 32 grid (Round 82): every impression centred on a 32-grid intersection.
// Headline arrangement: the headline in the middle band, centred, the image owning the corners.
// Type: OT Pergamon Rough Semibold (Off Type), sentence case: Off Type shows Pergamon in sentence case with its
//   "parchment nib contrast"; the Rough cut's soft, inky edges belong with stamped impressions. Small type in the
//   brief's Hanken Grotesk.
// Finish and paper: screen on smooth: a flat, even screen-printed ink for the type so the stamped corners carry all the
//   texture.
// Mood check: busy and glad in the corners, calm in the middle; an arrival, not an infestation (the field stays open).
window.POSTER = async () => {
  const C = __CW__; const N = 7621; seed(N);
  const D = 'OTPergamon-RoughSemibold', T = 'Hanken Grotesk';
  await fonts([`100px "${D}"`, `500 16px "${T}"`]);
  const stampIm = await media('media/2026-12-17/image-06-2160.jpg');
  const out = canvas(), g = out.g;
  sheet(g, C.paper, N);
  snap('bg', out);

  // the headline first: two lines centred in the middle band, interlocked, the wider line edge to edge
  const HS = inkSafe(['Millions arrive', 'on paper wings'], { font: D, weight: 400, size: 160, gap: C.gap, minGap: 4, word: 0.25 }, W - 2 * M, { finish: C.finish });
  const head = canvas(), R = pinInterlock(head, HS.lines, ['C', 'C'], 0, C.lead);
  const bh = R[1].y + R[1].h - R[0].y, top = M + C.headRow * GY32 - (bh / 2);
  // move the block so its middle sits on the chosen 32-grid row
  const dy = Math.round(top - R[0].y); { const t2 = canvas(); draw(t2.g, head); head.g.clearRect(0, 0, W, H); head.g.drawImage(t2, 0, dy, W, H); R.forEach((r) => { r.y += dy; }); }
  console.log('head', HS.size, JSON.stringify(R.map((r) => [r.x, r.y, r.w, r.h].map(Math.round))));
  const keepOut = { x: M - 40, y: R[0].y - C.clear, w: W, h: R[1].y + R[1].h - R[0].y + 2 * C.clear };

  // the stamp's face: the jade butterfly's own outline cut as a rubber stamp (a solid silhouette, its pierced holes
  // filled, the openwork crest cut away as a V so the two wings read), S wide
  const S = C.stampD, face = silFace(stampIm, Math.round(S * 1.0 * K), Math.round(S / C.aspect * K), C.stampCrop, C.stampThr, C.notch);
  // where the impressions land: 32-grid intersections, thick at the top-right and bottom-left corners, thinning along
  // the diagonal, none in the headline's field or the small-type corners
  const pts = [];
  for (let r = 0; r <= 32; r++) for (let c = 0; c <= 32; c++) {
    const x = M + c * GX32, y = M + r * GY32;
    const dA = Math.hypot((W - x) / W, y / H), dB = Math.hypot(x / W, (H - y) / H), dd = Math.min(dA, dB);
    const p = Math.exp(-((dd / C.spread) ** 2)) * C.dens;
    if (rand() > p) continue;
    if (y + S / 2 > keepOut.y && y - S / 2 < keepOut.y + keepOut.h) continue;
    if ((x < 300 + S / 2 && y < 120 + S / 2) || (x > W - 340 - S / 2 && y > H - 120 - S / 2)) continue;
    if (pts.some((q) => Math.hypot(q.x - x, q.y - y) < S * C.minD)) continue;
    pts.push({ x: x + (rand() - 0.5) * 6, y: y + (rand() - 0.5) * 6, a: (rand() - 0.5) * C.tilt, k: 0.55 + rand() * 0.45, sd: Math.floor(rand() * 1e6), corner: dA < dB ? 0 : 1, dd });
  }
  // the blue one: the impression closest to the headline field, at the leading edge of the top-right gathering
  const lead = pts.filter((p) => p.corner === 0 && p.y < keepOut.y).sort((a, b) => b.dd - a.dd)[0];
  console.log('stamps', pts.length);
  const stamps = canvas(), blue = canvas();
  const nzAll = noise(3); const NZ = nzAll.length;
  const press = (dst, p) => {
    // one impression on its own small canvas (device px), then laid onto the sheet
    const n = Math.ceil(S * 1.5 * K), one = document.createElement('canvas'); one.width = one.height = n;
    const og = one.getContext('2d'); og.translate(n / 2, n / 2); og.rotate(p.a); og.drawImage(face, -face.width / 2, -face.height / 2);
    // uneven inking: a broad noise across the face, one side pressed harder
    seed(p.sd); const id = og.getImageData(0, 0, n, n), d = id.data, off = Math.floor(rand() * NZ);
    const ang = rand() * Math.PI * 2, ca = Math.cos(ang), sa = Math.sin(ang);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = y * n + x; if (!d[i * 4 + 3]) continue;
      const side = ((x - n / 2) * ca + (y - n / 2) * sa) / (S * K); const v = p.k + 0.35 * side + 0.5 * (nzAll[(off + y * W * K + x) % NZ] - 0.5);
      d[i * 4 + 3] = v > 0.35 ? 255 : 0; }
    og.putImageData(id, 0, 0); dst.g.drawImage(one, p.x - n / K / 2, p.y - n / K / 2, n / K, n / K);
  };
  seed(N + 9);
  const order = pts.filter((p) => p !== lead).sort((a, b) => a.dd - b.dd);
  order.forEach((p, i) => { press(stamps, p); if (CAPTURE && (i + 1) % Math.ceil(order.length / 6) === 0) { const q = canvas(); draw(q.g, out); draw(q.g, tint(stamps, C.ink)); snap(`place-stamps-${(i + 1) / Math.ceil(order.length / 6)}`, q); } });
  press(blue, lead);
  draw(g, tint(stamps, C.ink));
  draw(g, tint(blue, C.hl));
  snap('place-stamp-blue', out);

  // small type: furniture in the clean top-left corner, the subline in the clean bottom-right corner
  const t = { font: T, size: 16, weight: 500, color: C.ink };
  block(g, C.furniture, M, M, t);
  const sub = balance(C.subline, { ...t, minW: 200, maxW: 300, lines: [4, 4], strict: true });
  block(g, sub.lines, W - M, H - M, { ...t, align: 'right', anchor: 'bottom' });
  console.log('sub', JSON.stringify(sub.lines));
  snap('text-small', out);

  snapLines(tint(head, C.ink), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: N + 2, bg: C.paper, wear: 0.12 * k, spread: Math.min(0.85, 0.2 * k) });
    printHead(gg, head, C.ink, C.finish, { bg: C.paper, seed: N + 3, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, N);
  scan(g, N, { amount: 0.9 });
  snap('final', out);
  window.__info = { size: HS.size, R, n: pts.length };
  return out;
};

// The rubber stamp's face, w x h device px: a solid silhouette of the jade butterfly, bright jade against the dark
// backdrop, every enclosed hole filled (none of the pierced symbols show), the openwork crest above the head cut away
// as a V (notch: [x0, x1] at the top edge, closing to a point at y1).
function silFace(im, w, h, crop, thr = 0.45, notch = [0.27, 0.73, 0.5]) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const cg = c.getContext('2d'); cg.drawImage(im, crop[0] * im.width, crop[1] * im.height, crop[2] * im.width, crop[3] * im.height, 0, 0, w, h);
  const id = cg.getImageData(0, 0, w, h), d = id.data, on = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) on[i] = (0.2126 * d[i * 4] + 0.7152 * d[i * 4 + 1] + 0.0722 * d[i * 4 + 2]) / 255 > thr ? 1 : 0;
  const out = new Uint8Array(w * h), st = [];
  for (let x = 0; x < w; x++) st.push(x, (h - 1) * w + x);
  for (let y = 0; y < h; y++) st.push(y * w, y * w + w - 1);
  while (st.length) { const q = st.pop(); if (out[q] || on[q]) continue; out[q] = 1; const x = q % w; if (x > 0) st.push(q - 1); if (x < w - 1) st.push(q + 1); if (q >= w) st.push(q - w); if (q < w * (h - 1)) st.push(q + w); }
  for (let i = 0; i < w * h; i++) {
    const fx = (i % w) / w, fy = ((i / w) | 0) / h, half = (notch[1] - notch[0]) / 2 * Math.max(0, 1 - fy / notch[2]);
    const inNotch = Math.abs(fx - (notch[0] + notch[1]) / 2) < half;
    d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = 255; d[i * 4 + 3] = !out[i] && !inNotch ? 255 : 0;
  }
  cg.putImageData(id, 0, 0); return c;
}
