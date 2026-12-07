// No. 066 · Concept 1 · Combined (style day 5) · "Salons rise / from ruin" · Nyght Serif Regular, sentence case.
// Story in one line: Madrid's Palacio del Capricho, left to decay, has been rescued and opens to the public for the
//   first time; its salons, where Goya's paintings hung and the duchess's circle argued, are back.
// Everyday thing: a house cut open like a doll's house: a lit room upstairs, rubble in the cellar below.
// Visual idea: the poster is that section. Scamp 04's cutaway, printed on the sheet in a centred grid box: the restored
//   salon (the duchess's teal fan the one focal point) drawn clean above the floor line, and the same drawing below the
//   line, the ruined vaults, broken into big pixels, as if still crumbling. Smooth above, broken below = salons rising
//   from ruin. "Salons rise" sits over the salon, "from ruin" under the rubble.
// Image: scamp 04 (vertical cutaway section, the most diagram-like viewpoint of the four, and its people pass the limb
//   check); the cellar pixelated on the box's own grid, cells dividing its width evenly from its edge and the floor line
//   (Round 38).
// What changed from the last combined concept Ben chose (061 3C: the cutaway as a band bleeding off three edges, a
//   photocopied 3D object on a taped card, dark ground): the scamp sits square in a centred box on a paper ground
//   (Round 42), and the thresholded/pixelated treatment is part of the same drawing, not a second image. No card.
// Headline arrangement: centred top and bottom, one line each, the box between, everything centred (Round 59).
// Finish and paper: inked-deboss on uncoated, scanned: the serif pressed into a soft stock, like an invitation to the
//   salon.
// Mood check: warm, quietly proud, a little archaeological; the rubble reads as history, not disaster.
window.POSTER = async () => {
  const C = __CW__;
  seed(6611);
  const D = 'Nyght Serif', T = 'Archivo Narrow';
  await fonts([`400 100px "${D}"`, `500 16px "${T}"`]);
  const sc = await img('/experiments/claude-posters/scamps/2026-12-07/scamp-04.png');
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);
  pencilGrid(g, [1, 7], [C.split], 6611, 0.16);

  // the headline, measured first so the box can sit between its lines
  const HS = inkSafe(C.lines, { font: D, weight: 400, size: 200, gap: 18, minGap: 6, word: 0.24 }, W - 2 * M, { preset: 'inked-deboss', wear: 0.07, spread: 0.15, finish: C.finish });
  const [L0, L1] = HS.lines, base = (t) => t.base - t.box.y;
  const head = canvas();
  const R = [place(head, L0, { cx: W / 2, top: M }), place(head, L1, { cx: W / 2, bottom: H - M })];

  // (01) the cutaway in a centred grid box (cols 1-7), from the doubled-grid line under the small type to the one
  // above "from ruin"
  const top = M + C.boxRows[0] * ROW, bot = M + C.boxRows[1] * ROW;
  const b = { x: M + COL, y: top, w: 6 * COL, h: bot - top };
  const s1 = canvas(); clip(s1.g, b, () => cover(s1.g, sc, b, { crop: C.crop, fy: C.fy }));
  draw(g, s1); snap('place-illo', out);
  snapPalette(s1, b, C.cols, C.remap || {});
  draw(g, s1); snap('step-snap-1', out);

  // the ruin: below the floor line (a grid line), the same drawing in big cells snapped to the palette
  const ySplit = M + C.split * ROW;
  const rb = { x: b.x, y: ySplit, w: b.w, h: b.y + b.h - ySplit };
  const pix = (n) => {
    const s = rb.w / n, ny = Math.max(1, Math.round(rb.h / s)), sy = rb.h / ny;
    const o = canvas(); const src = s1.g.getImageData(rb.x * K, rb.y * K, rb.w * K, rb.h * K), d = src.data, wK = Math.round(rb.w * K);
    const P = C.cols.filter((h) => h !== C.hl).map((h) => [h, [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))]);
    for (let j = 0; j < ny; j++) for (let i = 0; i < n; i++) {
      const x0 = Math.round(i * s * K), x1 = Math.round((i + 1) * s * K), y0 = Math.round(j * sy * K), y1 = Math.min(Math.round(rb.h * K), Math.round((j + 1) * sy * K));
      let r = 0, gg = 0, bb = 0, N = 0;
      for (let y = y0; y < y1; y += 2) for (let x = x0; x < x1; x += 2) { const q = (y * wK + x) * 4; r += d[q]; gg += d[q + 1]; bb += d[q + 2]; N++; }
      r /= N; gg /= N; bb /= N;
      let best = P[0][0], bd = 1e9; for (const [h, q] of P) { const v = (r - q[0]) ** 2 + (gg - q[1]) ** 2 + (bb - q[2]) ** 2; if (v < bd) { bd = v; best = h; } }
      o.g.fillStyle = best; o.g.fillRect(rb.x + i * s, rb.y + j * sy, s + 0.5, sy + 0.5);
    }
    return inter(o, rectMask(rb));
  };
  if (CAPTURE) for (const [k, n] of [[1, 4], [2, 24], [3, 8]]) { const p = canvas(); draw(p.g, out); draw(p.g, pix(n)); snap(`step-pix-${k}`, p); }
  draw(g, pix(C.cells));
  snap('step-pix-4', out);

  // small type between "Salons rise" and the box, the gaps above and below matched ink to ink (Round 48), each block
  // centred on its own columns (furniture on cols 1-3, subline on cols 5-7)
  const t = { font: T, size: 16, weight: 500, lead: 0.9, color: C.text };
  const sub = balance(C.subline, { ...t, minW: 200, maxW: 300, lines: [4, 4], strict: true });
  const bh = 16 * 0.9 * 3 + 11.5;                 // four lines, cap to last baseline
  const y0 = R[0].y + R[0].h, yy = Math.round(y0 + (b.y - y0 - bh) / 2);
  block(g, C.furniture, M + 2 * COL, yy, { ...t, align: 'center' });
  block(g, sub.lines, M + 6 * COL, yy, { ...t, align: 'center' });
  snap('text-small', out);
  snapLines(tint(head, C.type), R);
  const boxes = [b];
  inkTrials(out, (gg, k) => { printAll(gg, C, { seed: 6612, bg: C.bg, boxes, wear: 0.1 * k, spread: Math.min(0.85, 0.3 * k) }); printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: 6613, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) }); });
  printAll(g, C, { seed: 6612, bg: C.bg, boxes });
  printHead(g, head, C.type, C.finish, { bg: C.bg, seed: 6613, wear: HS.ink.wear, spread: HS.ink.spread });
  snap('printed', out);
  stock(g, C.stock, 6614);
  scan(g, 6615);
  snap('final', out);
  return out;
};

// Snap every pixel inside r to the nearest of the day's colours, then apply the colourway's swap (remap: from → to).
function snapPalette(c, r, cols, remap) {
  const P = cols.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
  const to = cols.map((h, i) => (remap[h] ? [1, 3, 5].map((k) => parseInt(remap[h].slice(k, k + 2), 16)) : P[i]));
  const x0 = Math.round(r.x * K), y0 = Math.round(r.y * K), w = Math.round(r.w * K), h = Math.round(r.h * K);
  const id = c.g.getImageData(x0, y0, w, h), d = id.data;
  for (let p = 0; p < d.length; p += 4) {
    if (!d[p + 3]) continue;
    let bi = 0, bd = 1e9;
    for (let i = 0; i < P.length; i++) { const q = P[i], v = (d[p] - q[0]) ** 2 + (d[p + 1] - q[1]) ** 2 + (d[p + 2] - q[2]) ** 2; if (v < bd) { bd = v; bi = i; } }
    d[p] = to[bi][0]; d[p + 1] = to[bi][1]; d[p + 2] = to[bi][2];
  }
  c.g.putImageData(id, x0, y0);
}
