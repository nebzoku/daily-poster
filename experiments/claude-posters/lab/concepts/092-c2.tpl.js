// No. 092 · Concept 2 · "A / thousand / roses / hold / their / breath" · TYPE, SCANNED PAPER AND HANDWRITING (type day).
// Composition: A flat sheet of mint-green card, folded and scanned. Six words in a tall, heavy condensed sans, one word to
//   a line at one size, stretched from the top margin to the bottom margin and stepping left, right, left, right, so the
//   sheet reads as a slow column of words; thousand runs edge to edge. Every letter is solid maroon except three: the o
//   of thousand, of roses and of hold are each a rose head seen close, cut to the o's own shape, the petals' folds in
//   maroon and their lit, rain-wet faces in a dusty rose, a different rose in each. You read the words first and find
//   the roses on a second look. The dot of the i in their is the one sugarplum mark. The small type sits in the gaps the
//   short words leave: the furniture top right beside A, the two sublines side by side to the left of hold. About a
//   third of the sheet is bare green.
// Story in one line: volunteers spent weeks covering the Rose Parade's floats in flowers, and now the floats, and the
//   roses on them, wait out the first postponement in the parade's 137 years.
// Everyday thing: a red rose after rain; the O a mouth makes when it holds its breath.
// Visual idea: the round letters hold the roses, as a held breath holds the word: letters + roses = a thousand roses
//   holding their breath. Objects in the type (STYLE rule 13), one subtle change (Round 19).
// Image: three of the brief's photographs of wet red roses (design-04 Arkadiy, design-07, design-02 ameenfahmy, all
//   Unsplash), each cropped to its head; a round subject, so the round crop is earned (Round 79). Two tones, the
//   rose's own: folds in the ink, lit petals in the dusty rose.
// Headline arrangement: the stretched one word per line, alternating left and right (Round 46).
// Type: PP Neue York Condensed Black (Pangram Pangram), sentence case: the width cards are set in sentence case and the
//   page calls Condensed "taller and tighter for headlines"; the Black gives the o's room to hold a rose.
//   Small type in Neue York Normal Medium, as the page suggests for text.
// Highlight: the dot of the i in their.
// Finish and paper: screen on uncoated: flat, dense screen ink on a soft green card; scanned and folded.
// Mood check: hushed and hopeful; the roses are fresh and wet, waiting, not wilting.
window.POSTER = async () => {
  const C = __CW__; const N = 9221; seed(N);
  const D = 'PPNeueYork-CondensedBlack', T = 'PPNeueYork-NormalMedium';
  await fonts([`100px "${D}"`, `16px "${T}"`]);
  const rose = await media('media/2027-01-02/design-04-2160.jpg');
  const out = canvas(), g = out.g;
  g.fillStyle = C.ground; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the headline: one word per line, one size, thousand edge to edge, stretched top margin to bottom margin
  const words = ['A', 'thousand', 'roses', 'hold', 'their', 'breath'];
  const HS = inkSafe(words, { font: D, weight: 400, size: 280, gap: C.gap, minGap: 4, word: 0.25 }, W - 2 * M, { finish: C.finish });
  const L = HS.lines;
  const head = canvas(), R = stretchStack(head, L, ['L', 'R', 'L', 'R', 'L', 'R']);
  console.log('head', HS.size, JSON.stringify(R.map((r) => [r.x, r.y, r.w, r.h].map(Math.round))), JSON.stringify(HS.ink));

  // the i's dot in "their" (line 4, third letter): ink of that glyph above the x-height
  const xH = (() => { const h = setOptical('x', { ...L[0].o }); return h.base - h.box.y; })();
  const bl4 = R[4].y + (L[4].base - L[4].box.y);
  const t4 = L[4], gx = R[4]._o[0] + (t4.pad ?? 0) + (t4.xs ? t4.xs[2] : 0), gx1 = R[4]._o[0] + (t4.pad ?? 0) + (t4.xs ? t4.xs[3] : 0);
  const dot = dotsOf(head, R[4], bl4 - xH * 1.04), body = cut(head, dot);

  // the roses: the o of thousand, roses and hold each becomes a rose head seen close, cut to the o's own outer shape
  // (counter filled), a different rose in each; the petals' lit faces (red channel) in the dusty rose, the folds in the
  // ink, the raindrops pale
  const roseIms = await Promise.all(C.roses.map((r) => media(`media/2027-01-02/${r.im}`)));
  const oShape = canvas(), petal = canvas(), roseSnaps = [];
  C.roses.forEach((rs, k) => {
    const comp = nthPiece(head, R[rs.line], rs.piece), sh = filled(comp.mask, comp.box);
    const ph = canvas(); cover(ph.g, roseIms[k], comp.box, { crop: rs.crop });
    draw(oShape.g, sh);
    draw(petal.g, inter(chanMask(ph, (r, gg, b) => (r > rs.thr * 255 && gg < r * 0.8) || Math.min(r, gg, b) > rs.drop * 255), sh));   // lit petal faces and the bright drops on them
    roseSnaps.push(inter(ph, sh));
  });
  // no specks: the petal shapes opened a little (a speck under the plates' opening would leave a hole), and the ink laid
  // a hair under their edges
  const soft = (m, px, t) => { const c = canvas(); c.g.filter = `blur(${px * K}px)`; draw(c.g, m); c.g.filter = 'none'; return alphaThr(c, t); };
  const petalS = inter(soft(soft(petal, 1.2, 0.62), 1.2, 0.38), oShape), petalIn = soft(petalS, 0.8, 0.8);
  // the reel (Ben's order, Round 39: nothing shown before it's made): each rose photo dropped into where its o will go, then
  // the three cut to two tones; the headline is typed after, round them (the o's are left out of the typed lines)
  if (CAPTURE) {
    const acc = canvas(); draw(acc.g, out);
    roseSnaps.forEach((r, k) => { draw(acc.g, r); snap(`place-rose-${k + 1}`, acc); });
    const t2 = canvas(); draw(t2.g, out); draw(t2.g, tint(cut(oShape, petalS), C.roseDark ?? C.ink)); snap('step-rose-1', t2);
  }
  // small type: the furniture top right beside A; sublines 1 and 2 side by side to the left of "hold", their first caps
  // on the line of hold's cap height (sub 2 names no parade read cold, so sub 1 goes with it: Round 85)
  const txt = canvas(), t = { font: T, size: 16, weight: 400, color: '#fff' };
  const fb = block(txt.g, C.furniture, W - M, M, { ...t, align: 'right' });
  const n = C.furniture.length;
  const s1 = balance(C.sub1, { ...t, minW: 110, maxW: 240, lines: [n, n], strict: true });
  const s2 = balance(C.sub2, { ...t, minW: 110, maxW: 240, lines: [n, n], strict: true });
  const capTop = R[3].y + (L[3].base - L[3].box.y) - (() => { const h = setOptical('H', { ...L[0].o }); return h.base - h.box.y; })();
  const y0 = capTop;
  const b1 = block(txt.g, s1.lines, M, y0, t);
  const b2 = block(txt.g, s2.lines, M + C.sub2Col * GX32, y0, t);
  console.log('sub1', JSON.stringify(s1.lines), 'sub2', JSON.stringify(s2.lines), JSON.stringify([fb, b1, b2].map((r) => [r.x, r.y, r.w, r.h].map(Math.round))), 'hold x', Math.round(R[3].x));
  snap('text-small', (() => { const p = canvas(); draw(p.g, out); if (CAPTURE) draw(p.g, tint(cut(oShape, petalS), C.roseDark ?? C.ink)); draw(p.g, tint(txt, C.small)); return p; })());
  draw(g, tint(txt, C.small));

  snapLines(tint(cut(head, oShape), C.ink), R);
  const tex = (m) => m;
  const pr = (gg, k) => {
    if (!C.knock) draw(gg, tint(petalS, C.petal));   // Ben, 2 Jan: the lit petals let the ground through instead of a lighter red
    printAll(gg, C, { seed: N + 2, bg: C.ground, wear: 0.08 * k, spread: Math.min(0.85, 0.12 * k), keep: [txt] });
    printHead(gg, tex(cut(body, oShape), N + 11), C.ink, C.finish, { bg: C.ground, seed: N + 3, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
    printHead(gg, tex(cut(oShape, petalIn), N + 11), C.roseDark ?? C.ink, C.finish, { bg: C.ground, seed: N + 5, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
    printHead(gg, dot, C.hl, C.finish, { bg: C.ground, seed: N + 4, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  // Ben, 2 Jan: the ink shouldn't print perfectly; some of the print process shows through the type: the screen's pull
  // leaves the ink thinner in broad bands across the letters, and fine voids and pinholes let the ground through where
  // the mesh didn't fill. Inside the type only; the flat ground stays flat (Round 118).
  if (C.inkVoids) {
    const V = C.inkVoids; seed(N + 31);
    const fine = noise(0.55), clump = noise(3), wide = noise(60), c = canvas(), id = c.g.createImageData(c.width, c.height), d = id.data, w = c.width;
    const band = []; let acc = 0; for (let y = 0; y < c.height; y++) { acc = acc * 0.995 + (rand() - 0.5) * 0.08; band.push(acc); }
    const [gr, gg, gb] = [1, 3, 5].map((i) => parseInt(C.ground.slice(i, i + 2), 16));
    for (let p = 0; p < fine.length; p++) {
      const y = (p / w) | 0;
      const thin = clamp(V.thin * (0.45 + band[y] * 1.6 + (wide[p] - 0.5) * 1.1));            // the pull: lighter bands
      const hole = fine[p] + (clump[p] - 0.5) * 0.35 > V.hole ? V.holeA : 0;                 // unfilled mesh: voids and pinholes
      d[p * 4] = gr; d[p * 4 + 1] = gg; d[p * 4 + 2] = gb; d[p * 4 + 3] = clamp(Math.max(thin, hole)) * 255;
    }
    c.g.putImageData(id, 0, 0);
    draw(g, inter(c, cut(union(body, oShape), petalIn)));
  }
  snap('printed', out);
  stock(g, C.stock, N);
  scan(g, N, { amount: 0.9 });
  snap('final', out);
  window.__info = { size: HS.size, R };
  return out;
};

// A mask of the pixels of src where fn(r, g, b) holds, softened a touch and re-cut so edges stay clean.
function chanMask(src, fn) {
  const c = canvas(src.width / K, src.height / K); c.g.filter = `blur(${0.5 * K}px)`; draw(c.g, src); c.g.filter = 'none';
  const id = c.g.getImageData(0, 0, c.width, c.height), d = id.data;
  for (let i = 0; i < d.length; i += 4) { const on = d[i + 3] > 0 && fn(d[i], d[i + 1], d[i + 2]); d[i] = d[i + 1] = d[i + 2] = 255; d[i + 3] = on ? 255 : 0; }
  c.g.putImageData(id, 0, 0); return c;
}

// The dots of i and j in a placed line: pieces of ink in rect r that lie wholly above y (the x-height), found as
// connected pieces so ascenders (which run down into the x-height) are left out.
function dotsOf(head, r, y) {
  const w = head.width, h = head.height, d = head.g.getImageData(0, 0, w, h).data, out = canvas(), od = out.g.createImageData(w, h);
  const x0 = Math.floor(r.x * K), x1 = Math.ceil((r.x + r.w) * K), y0 = Math.floor((r.y - 4) * K), y1 = Math.ceil((r.y + r.h) * K), yc = y * K;
  const seen = new Uint8Array(w * h);
  for (let yy = y0; yy < yc; yy++) for (let xx = x0; xx < x1; xx++) {
    const i = yy * w + xx; if (seen[i] || d[i * 4 + 3] < 128) continue;
    const st = [i], comp = []; seen[i] = 1; let low = 0;
    while (st.length) { const q = st.pop(); comp.push(q); const qx = q % w, qy = (q / w) | 0; if (qy > low) low = qy;
      for (const n of [q - 1, q + 1, q - w, q + w]) { if (n < 0 || n >= w * h || seen[n] || d[n * 4 + 3] < 128) continue; seen[n] = 1; st.push(n); } }
    if (low < yc) comp.forEach((q) => { od.data[q * 4] = od.data[q * 4 + 1] = od.data[q * 4 + 2] = 255; od.data[q * 4 + 3] = d[q * 4 + 3]; });
  }
  out.g.putImageData(od, 0, 0); return out;
}

// The n-th separate piece of ink (left to right) in a placed line's rect: { mask, box }.
function nthPiece(head, r, n) {
  const w = head.width, h = head.height, d = head.g.getImageData(0, 0, w, h).data;
  const x0 = Math.max(0, Math.floor((r.x - 2) * K)), x1 = Math.min(w, Math.ceil((r.x + r.w + 2) * K)), y0 = Math.max(0, Math.floor((r.y - 2) * K)), y1 = Math.min(h, Math.ceil((r.y + r.h + 2) * K));
  const seen = new Uint8Array(w * h), comps = [];
  for (let xx = x0; xx < x1; xx++) for (let yy = y0; yy < y1; yy++) {
    const i = yy * w + xx; if (seen[i] || d[i * 4 + 3] < 128) continue;
    const st = [i], comp = []; seen[i] = 1; let bx0 = 1e9, bx1 = -1, by0 = 1e9, by1 = -1;
    while (st.length) { const q = st.pop(); comp.push(q); const qx = q % w, qy = (q / w) | 0; bx0 = Math.min(bx0, qx); bx1 = Math.max(bx1, qx); by0 = Math.min(by0, qy); by1 = Math.max(by1, qy);
      for (const m of [q - 1, q + 1, q - w, q + w]) { if (m < 0 || m >= w * h || seen[m] || d[m * 4 + 3] < 128) continue; seen[m] = 1; st.push(m); } }
    if (comp.length > 50) comps.push({ comp, bx0, bx1, by0, by1 });
  }
  comps.sort((a, b) => a.bx0 - b.bx0);
  const c = comps[n], mask = canvas(), id = mask.g.createImageData(w, h);
  c.comp.forEach((q) => { id.data[q * 4] = id.data[q * 4 + 1] = id.data[q * 4 + 2] = 255; id.data[q * 4 + 3] = d[q * 4 + 3]; });
  mask.g.putImageData(id, 0, 0);
  return { mask, box: { x: c.bx0 / K, y: c.by0 / K, w: (c.bx1 - c.bx0 + 1) / K, h: (c.by1 - c.by0 + 1) / K } };
}
// A piece of ink with its counters filled: everything in its box not reachable from the box's edge without crossing ink.
function filled(mask, b) {
  const w = mask.width, h = mask.height, d = mask.g.getImageData(0, 0, w, h).data;
  const x0 = Math.floor(b.x * K) - 1, x1 = Math.ceil((b.x + b.w) * K) + 1, y0 = Math.floor(b.y * K) - 1, y1 = Math.ceil((b.y + b.h) * K) + 1;
  const bw = x1 - x0 + 1, bh = y1 - y0 + 1, out = new Uint8Array(bw * bh), st = [];
  const ink = (x, y) => x >= 0 && y >= 0 && x < w && y < h && d[(y * w + x) * 4 + 3] > 100;
  for (let x = 0; x < bw; x++) { st.push([x, 0], [x, bh - 1]); } for (let y = 0; y < bh; y++) { st.push([0, y], [bw - 1, y]); }
  while (st.length) { const [x, y] = st.pop(); if (x < 0 || y < 0 || x >= bw || y >= bh || out[y * bw + x] || ink(x + x0, y + y0)) continue; out[y * bw + x] = 1; st.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]); }
  const c = canvas(), id = c.g.createImageData(w, h);
  for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) { if (out[y * bw + x]) continue; const X = x + x0, Y = y + y0; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; const p = (Y * w + X) * 4; id.data[p] = id.data[p + 1] = id.data[p + 2] = 255; id.data[p + 3] = 255; }
  c.g.putImageData(id, 0, 0); return c;
}
