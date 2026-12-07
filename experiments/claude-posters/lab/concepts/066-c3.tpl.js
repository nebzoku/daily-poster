// No. 066 · Concept 3 · Combined (style day 5) · "ONCE / UPON / A / WHIM" · Nyght Serif Regular, all caps (big, once).
// Story in one line: El Capricho, "the whim", was the Duchess of Osuna's pleasure garden and palace, a folly built for
//   delight, now open to everyone.
// Everyday thing: a garden maze seen from above, the kind you get lost in on purpose.
// Visual idea: the garden is the whim. Scamp 02's bird's-eye view of the parterre (swirling box hedges, the palace at
//   the top, a little round temple, the pond) runs full bleed under the words, and grid squares glitch it the way a
//   whim changes its mind: one square pixelated big, one band slit-scanned into long streaks, one square zoomed in on
//   the hedges. The little temple, the folly in the folly, is the one teal cell. Maze + a whimsical glitch = once upon a
//   whim.
// Image: scamp 02 cropped to the garden and palace only (its people failed the limb check, so they are cropped out).
// What changed from the last combined concept Ben chose (061 3C): the drawing bleeds under the type in every direction
//   and the treated boxes are cut from the same drawing (060 4B's grid masks, which Ben liked), on a dark veil;
//   no card.
// Headline arrangement: the stretched one word per line, alternating left and right (Round 46), the longest word edge
//   to edge; the small type in the gap beside A.
// Finish and paper: riso on smooth, scanned: one soft flat ink over the veiled garden, like a storybook endpaper
//   (a white hot foil was tried first and read as silver).
// Mood check: playful and a little enchanted, not spooky: the veil is warm and the hedges stay bright through it.
window.POSTER = async () => {
  const C = __CW__;
  seed(6631);
  const D = 'Nyght Serif', T = 'Archivo Narrow';
  await fonts([`400 100px "${D}"`, `500 16px "${T}"`]);
  const sc = await img('/experiments/claude-posters/scamps/2026-12-07/scamp-02.png');
  const out = canvas(), g = out.g;
  g.fillStyle = C.veil; g.fillRect(0, 0, W, H);
  snap('bg', out);
  cover(g, sc, { x: 0, y: 0, w: W, h: H }, { crop: C.crop, fy: C.fy });
  const WK = W * K, HK = H * K;
  const P = C.cols.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
  const near = (r, gg, b) => { let bi = 0, bd = 1e9; for (let i = 0; i < P.length; i++) { const c = P[i], v = (r - c[0]) ** 2 + (gg - c[1]) ** 2 + (b - c[2]) ** 2; if (v < bd) { bd = v; bi = i; } } return bi; };
  const to = C.cols.map((h, i) => { const m = (C.remap || {})[h]; return m ? [1, 3, 5].map((k) => parseInt(m.slice(k, k + 2), 16)) : P[i]; });
  { const id = g.getImageData(0, 0, WK, HK), d = id.data; for (let p = 0; p < d.length; p += 4) { const c = to[near(d[p], d[p + 1], d[p + 2])]; d[p] = c[0]; d[p + 1] = c[1]; d[p + 2] = c[2]; } g.putImageData(id, 0, 0); }
  snap('place-illustration', out);
  const base = canvas(); draw(base.g, out);
  const veil = [1, 3, 5].map((i) => parseInt(C.veil.slice(i, i + 2), 16));
  const darken = (d, p, a) => { for (let k = 0; k < 3; k++) d[p + k] = d[p + k] * (1 - a) + veil[k] * a; };
  const resnap = (d, p) => { const c = P[near(d[p], d[p + 1], d[p + 2])]; d[p] = c[0]; d[p + 1] = c[1]; d[p + 2] = c[2]; };
  // the whole drawing veiled towards the ground colour so the foil reads, snapped back to the palette's tints and shades
  { const id = g.getImageData(0, 0, WK, HK), d = id.data; for (let p = 0; p < d.length; p += 4) { darken(d, p, C.amount); resnap(d, p); } g.putImageData(id, 0, 0); }
  snap('step-glitch-1', out);
  // the whims: duplicates of the drawing in grid boxes, pixelated in place, slit-scanned, zoomed
  const boxes = []; let step = 1;
  const bd = base.g.getImageData(0, 0, WK, HK).data;
  for (const m of C.masks) {
    const r = cell(...m.box); if (r.x + r.w > W - M - 1) r.w = W - r.x; if (r.y + r.h > H - M - 1) r.h = H - r.y;
    if (r.x <= M + 1) { r.w += r.x; r.x = 0; }
    boxes.push(r);
    const xa = Math.round(r.x * K), ya = Math.round(r.y * K), xb = Math.round((r.x + r.w) * K), yb = Math.round((r.y + r.h) * K);
    const id = g.getImageData(0, 0, WK, HK), d = id.data;
    if (m.kind === 'pixel') {
      const nx = m.n, sx = (xb - xa) / nx, ny = Math.max(1, Math.round((yb - ya) / sx)), sy = (yb - ya) / ny;
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const x0 = Math.round(xa + i * sx), x1 = Math.round(xa + (i + 1) * sx), y0 = Math.round(ya + j * sy), y1 = Math.round(ya + (j + 1) * sy);
        let R = 0, G = 0, B = 0, N = 0;
        for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const q = (y * WK + x) * 4; R += bd[q]; G += bd[q + 1]; B += bd[q + 2]; N++; }
        const tmp = [R / N, G / N, B / N, 255]; darken(tmp, 0, C.maskAmount);
        let s = P[near(tmp[0], tmp[1], tmp[2])];
        // the folly: the cell over the little temple is the one teal thing on the sheet
        if (m.hl && i === m.hl[0] && j === m.hl[1]) s = [1, 3, 5].map((k) => parseInt(C.hl.slice(k, k + 2), 16));
        for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const q = (y * WK + x) * 4; d[q] = s[0]; d[q + 1] = s[1]; d[q + 2] = s[2]; }
      }
    } else if (m.kind === 'zoom') {
      const z = m.zoom, cx = m.at[0] * K, cy = m.at[1] * K, sw = (xb - xa) / z, sh = (yb - ya) / z;
      for (let y = ya; y < yb; y++) for (let x = xa; x < xb; x++) {
        const sx = Math.min(WK - 1, Math.max(0, Math.round(cx - sw / 2 + (x - xa) / z))), sy = Math.min(HK - 1, Math.max(0, Math.round(cy - sh / 2 + (y - ya) / z)));
        const s = (sy * WK + sx) * 4, q = (y * WK + x) * 4; d[q] = bd[s]; d[q + 1] = bd[s + 1]; d[q + 2] = bd[s + 2]; darken(d, q, C.maskAmount); resnap(d, q);
      }
    } else if (m.kind === 'stretch') {
      const at = Math.round(m.at * K);
      for (let y = ya; y < yb; y++) for (let x = xa; x < xb; x++) {
        const s = m.dir === 'x' ? (y * WK + at) * 4 : (at * WK + x) * 4, q = (y * WK + x) * 4;
        d[q] = bd[s]; d[q + 1] = bd[s + 1]; d[q + 2] = bd[s + 2]; darken(d, q, C.maskAmount); resnap(d, q);
      }
    }
    g.putImageData(id, 0, 0);
    snap(`step-glitch-${++step}`, out);
  }
  // the headline: one word per line, alternating sides, first ink on the top margin, last ink on the bottom margin
  const HS = inkSafe(C.lines, { font: D, weight: 400, size: 320, gap: 22, minGap: 8, word: 0.25 }, W - 2 * M, { preset: 'riso', wear: 0.07, spread: 0.15, finish: C.finish });
  const head = canvas(), R = stretchStack(head, HS.lines, C.sides);

  // the small type beside A: furniture and subline side by side, first caps on A's cap line, in a clearing that starts on
  // the first column line 48 clear of A
  const t = { font: T, size: 16, weight: 500, lead: 0.9, color: C.text };
  const sub = balance(C.subline, { ...t, minW: 110, maxW: 320, lines: [4, 4], strict: true });
  console.log('sub', JSON.stringify(sub.lines));
  const a = R[2], xc = M + Math.ceil((a.x + a.w + 48 - M) / COL) * COL, x0 = xc + COL2 / 2;
  const sm = canvas();
  block(sm.g, C.furniture, x0, a.y, t);
  block(sm.g, sub.lines, x0 + COL * 1.5, a.y, t);
  if (CAPTURE) { const pre = canvas(); draw(pre.g, out); draw(pre.g, sm); snap('text-small', pre); }
  // the hedges are too busy behind 16 px type even with a knockout: a clearing in the ground colour, squared to the
  // grid (a column line to the sheet's edge, doubled-grid row lines round the block), after the type (Round 47)
  const yA = M + Math.floor((a.y - 24 - M) / ROW2) * ROW2, yB = M + Math.ceil((a.y + 16 * 0.9 * 3 + 12 + 24 - M) / ROW2) * ROW2;
  const clr = { x: xc, y: yA, w: W - xc, h: yB - yA };
  g.fillStyle = C.veil; g.fillRect(clr.x, clr.y, clr.w, clr.h);
  boxes.push(clr);
  draw(g, sm);
  snap('step-shadow-1', out);
  snapLines(tint(head, C.type), R);
  inkTrials(out, (gg, k) => { printAll(gg, { ...C, bg: C.veil }, { seed: 6632, wear: 0.1 * k, spread: Math.min(0.85, 0.3 * k), bg: C.veil, boxes }); printHead(gg, head, C.type, C.finish, { bg: C.veil, seed: 6633, light: 0.3 + 0.4 * k }); });
  printAll(g, { ...C, bg: C.veil }, { seed: 6632, bg: C.veil, boxes });
  printHead(g, head, C.type, C.finish, { bg: C.veil, seed: 6633, wear: HS.ink.wear, spread: HS.ink.spread });
  snap('printed', out);
  stock(g, C.stock, 6634);
  scan(g, 6635);
  snap('final', out);
  return out;
};
