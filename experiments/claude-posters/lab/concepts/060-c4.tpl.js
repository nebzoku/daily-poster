// No. 060 · Concept 4 · "→CRACKS / IN / THE / PERFECT / LOCK_" · Major Mono Display (STYLE Round 44: lowercase input for
// the thin 400 capitals, the K's typed as capitals for the half-solid alternate, open spacing, arrow and cursor underscore).
// Ben, 1 Dec: one word per line, the leading stretched so the lines run from the top margin to the bottom margin, the
// words alternating left and right; the illustration full bleed behind, with masks on the grid that duplicate it and
// pixelate, zoom or slit-scan it into long lines. More of the sheet is busy than Round 41 allows: Ben's call for this one.
// Legibility (Ben): the whole drawing is pulled down towards the navy so the thin white type reads; the masks keep more
// of their brightness so they stand out as treated squares. The small type sits in clearings squared to the grid.
// Story: Anthropic describes a way that could, in theory, break the encryption built to survive quantum computers.
// Visual idea: the perfect lock breaking down into code; the vault (scamp 01, worm's-eye) glitched in grid squares.
// The rose keyhole glint stays the one focal point (the zoom mask takes the crack, not the keyhole).
// Finish and paper: screen on newsprint, the whole sheet scanned (Ben, 1 Dec: picked over flat inked-deboss on smooth).
window.POSTER = async () => {
  const C = __CW__;
  seed(7101);
  await fonts([`400 100px "${C.font}"`, `500 16px "${C.text_font}"`]);
  const sc = await img(C.scamp);
  const out = canvas(), g = out.g;
  g.fillStyle = C.palette[3]; g.fillRect(0, 0, W, H);
  snap('bg', out);
  cover(g, sc, { x: 0, y: 0, w: W, h: H });
  const WK = W * K, HK = H * K;
  const P = C.cols.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
  const near = (r, gg, b) => { let bi = 0, bd = 1e9; for (let i = 0; i < P.length; i++) { const c = P[i], v = (r - c[0]) ** 2 + (gg - c[1]) ** 2 + (b - c[2]) ** 2; if (v < bd) { bd = v; bi = i; } } return bi; };
  const to = C.cols.map((h, i) => { const m = (C.remap || {})[h]; return m ? [1, 3, 5].map((k) => parseInt(m.slice(k, k + 2), 16)) : P[i]; });
  // snap to the day's colours, then the colourway's swap
  { const id = g.getImageData(0, 0, WK, HK), d = id.data; for (let p = 0; p < d.length; p += 4) { const c = to[near(d[p], d[p + 1], d[p + 2])]; d[p] = c[0]; d[p + 1] = c[1]; d[p + 2] = c[2]; } g.putImageData(id, 0, 0); }
  snap('place-illustration', out);
  const base = canvas(); draw(base.g, out);              // the undarkened drawing the masks duplicate
  const dark = [1, 3, 5].map((i) => parseInt((C.remap?.[C.palette[3]] ?? C.palette[3]).slice(i, i + 2), 16));
  const hlI = C.cols.indexOf(C.highlight);
  const isHl = (d, p) => hlI >= 0 && near(d[p], d[p + 1], d[p + 2]) === hlI;   // the rose glint is never darkened
  const darken = (d, p, a) => { if (isHl(d, p)) return; for (let k = 0; k < 3; k++) d[p + k] = d[p + k] * (1 - a) + dark[k] * a; };
  const resnap = (d, p) => { const c = P[near(d[p], d[p + 1], d[p + 2])]; d[p] = c[0]; d[p + 1] = c[1]; d[p + 2] = c[2]; };
  // the whole drawing pulled down towards the navy, snapped back to the palette's shades
  { const id = g.getImageData(0, 0, WK, HK), d = id.data; for (let p = 0; p < d.length; p += 4) { darken(d, p, C.darken); resnap(d, p); } g.putImageData(id, 0, 0); }
  snap('step-glitch-1', out);
  // masks: duplicates of the drawing in grid boxes, pixelated in place, zoomed in, or slit-scanned into long lines
  const boxes = []; let step = 1;
  const bd = base.g.getImageData(0, 0, WK, HK).data;
  for (const m of C.masks) {
    const r = cell(...m.box); if (r.x + r.w > W - M - 1) r.w = W - r.x; if (r.y + r.h > H - M - 1) r.h = H - r.y;   // run to the sheet edge
    if (r.x <= M + 1) { r.w += r.x; r.x = 0; }
    boxes.push(r);
    const xa = Math.round(r.x * K), ya = Math.round(r.y * K), xb = Math.round((r.x + r.w) * K), yb = Math.round((r.y + r.h) * K);
    const id = g.getImageData(0, 0, WK, HK), d = id.data;
    if (m.kind === 'pixel') {
      const nx = m.n * m.box[2], sx = (xb - xa) / nx, ny = Math.max(1, Math.round((yb - ya) / sx)), sy = (yb - ya) / ny;
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const x0 = Math.round(xa + i * sx), x1 = Math.round(xa + (i + 1) * sx), y0 = Math.round(ya + j * sy), y1 = Math.round(ya + (j + 1) * sy);
        let R = 0, G = 0, B = 0, N = 0;
        for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const q = (y * WK + x) * 4; R += bd[q]; G += bd[q + 1]; B += bd[q + 2]; N++; }
        const c = [R / N, G / N, B / N]; const tmp = [...c, 255]; darken(tmp, 0, C.maskDarken); const s = P[near(tmp[0], tmp[1], tmp[2])];
        for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const q = (y * WK + x) * 4; d[q] = s[0]; d[q + 1] = s[1]; d[q + 2] = s[2]; }
      }
    } else if (m.kind === 'zoom') {
      const z = m.zoom, cx = m.at[0] * K, cy = m.at[1] * K, sw = (xb - xa) / z, sh = (yb - ya) / z;
      for (let y = ya; y < yb; y++) for (let x = xa; x < xb; x++) {
        const sx = Math.min(WK - 1, Math.max(0, Math.round(cx - sw / 2 + (x - xa) / z))), sy = Math.min(HK - 1, Math.max(0, Math.round(cy - sh / 2 + (y - ya) / z)));
        const s = (sy * WK + sx) * 4, q = (y * WK + x) * 4; d[q] = bd[s]; d[q + 1] = bd[s + 1]; d[q + 2] = bd[s + 2]; darken(d, q, C.maskDarken); resnap(d, q);
      }
    } else if (m.kind === 'stretch') {
      for (let y = ya; y < yb; y++) for (let x = xa; x < xb; x++) {
        const s = m.dir === 'x' ? (y * WK + xa) * 4 : (ya * WK + x) * 4, q = (y * WK + x) * 4;
        d[q] = bd[s]; d[q + 1] = bd[s + 1]; d[q + 2] = bd[s + 2]; darken(d, q, C.maskDarken); resnap(d, q);
      }
    }
    g.putImageData(id, 0, 0);
    snap(`step-glitch-${++step}`, out);
  }
  // Ben, 1 Dec (4B): a 20% black (first 10%) over the mask rectangles behind PERFECT, to darken them on purpose (exactly the boxes)
  for (const [i, a] of C.shade || []) {
    const r = boxes[i]; g.save(); g.globalAlpha = a; g.fillStyle = '#000000'; g.fillRect(r.x, r.y, r.w, r.h); g.restore();
  }
  if ((C.shade || []).length) snap('shape-shade', out);
  // the headline: one word per line, alternating sides, the first line's cap height on the top margin, the last line's
  // ink on the bottom margin, the baselines evenly spaced between
  const HS = inkSafe(C.lines, { font: C.font, weight: 400, size: 200, gap: 150, minGap: 110, word: 0.7 }, W - 2 * M, { preset: 'riso', wear: 0.12, spread: 0.18 });
  const L = HS.lines, base0 = (t) => t.base - t.box.y;
  const b0 = M + base0(L[0]), bN = H - M - (L[L.length - 1].box.h - base0(L[L.length - 1]));
  const head = canvas(), R = L.map((t, i) => {
    const b = b0 + (bN - b0) * i / (L.length - 1);
    return place(head, t, { ...(C.sides[i] === 'R' ? { right: W - M } : { left: M }), top: b - base0(t) });
  });
  // the small type: furniture beside a short line on the left, the subline beside one on the right, first cap on a row
  // line, straight onto the darkened drawing with a tight knockout round each letter (Round 35), never a box
  const t = { font: C.text_font, size: 16, weight: 500, lead: 0.9, color: C.type };
  const sub = balance(C.subline, { ...t, minW: COL * 1.6, maxW: COL * 3, lines: [C.furniture.length, C.furniture.length], strict: true });
  const fits = (r) => R.every((q) => r.x > q.x + q.w + 24 || r.x + r.w < q.x - 24 || r.y > q.y + q.h + 24 || r.y + r.h < q.y - 24);
  const spot = (w, side) => { for (let row = 1; row < 8; row++) { const r = { x: side === 'L' ? M : W - M - w, y: M + row * ROW, w, h: 64 }; if (fits(r)) return r; } throw new Error('no room for the small type'); };
  const fw = Math.max(...C.furniture.map((l) => { const c = canvas(10, 10).g; c.font = `500 16px "${C.text_font}"`; return c.measureText(l).width; }));
  const fBox = spot(fw, 'L'), sBox = spot(sub.w, 'R');
  const sm = canvas();
  block(sm.g, C.furniture, fBox.x, fBox.y, { ...t, anchor: 'top' });
  block(sm.g, sub.lines, W - M, sBox.y, { ...t, align: 'right', anchor: 'top' });
  // Ben, 1 Dec: in the reel the type goes in first and the shadow behind it after, once it's seen not to read (as a
  // designer would), never the shadow waiting for the type
  if (CAPTURE) { const pre = canvas(); draw(pre.g, out); draw(pre.g, sm); snap('text-small', pre); }
  draw(g, tint(alphaThr(blurred(sm, 3), 0.12), C.clear));
  draw(g, sm);
  snap('step-shadow-1', out);
  snapLines(tint(head, C.type), R);
  inkTrials(out, (gg, k) => { printAll(gg, { ...C, bg: C.clear }, { seed: 7101, wear: 0.14 * k, spread: Math.min(0.85, 0.45 * k), bg: C.clear, boxes }); printHead(gg, head, C.type, C.finish, { bg: C.clear, seed: 7102, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) }); });
  printAll(g, { ...C, bg: C.clear }, { seed: 7101, wear: 0.14, spread: 0.45, bg: C.clear, boxes });
  printHead(g, head, C.type, C.finish, { bg: C.clear, seed: 7102, wear: HS.ink.wear, spread: HS.ink.spread });
  snap('printed', out);
  stock(g, C.stock, 7103);
  if (C.scan) scan(g, 7104);   // the whole sheet scanned (Round 20): light falling off, a lifted edge, banding, dust
  snap('final', out);
  return out;
};
