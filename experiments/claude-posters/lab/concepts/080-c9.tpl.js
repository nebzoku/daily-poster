// No. 080 · Concept 9 · "Before the / traffic came" · started from a screenshot Ben sent (21 Dec): a field of shapes cut by
//   nested bands, three columns of big tight type over it, some lines flipping colour as they cross. grid: 32
// Changed from the reference: flat portrait rectangles on the brief's own grid, not circles (Ben, 21 Dec): the shape of a
//   photograph, checkerboarded, with bigger rectangles masking through; the colours are grey, black and red with lime; the columns are the three sublines.
// Type: PP Neue Gstaad Bold, sentence case. Drawn sharp; crispTexture() only (STYLE Round 102).
window.POSTER = async () => {
  const C = __CW__; seed(8091);
  const D = 'PPNeueGstaad-Bold'; await fonts([`100px "${D}"`]);
  const out = canvas(), g = out.g; g.fillStyle = C.bg; g.fillRect(0, 0, W, H); snap('bg', out);
  // flat rectangles only (Ben, 21 Dec: squares or rectangles in place of the circles, checkerboarded, on the grid; the shape
  // of photographs, never drawn as photographs): a checkerboard of the brief's grid cells, with bigger nested rectangles
  // masking through it, each band swapping the two colours (C.rings: half-widths in grid cells, on the doubled grid)
  const wk = W * K, hk = H * K, art = canvas(), id0 = art.g.createImageData(wk, hk), n = C.n ?? 1;
  for (let py = 0; py < hk; py++) for (let px = 0; px < wk; px++) { const u = (px / K - M) / COL, v = (py / K - M) / ROW, r = Math.max(Math.abs(u - 4), Math.abs(v - 4)); let s = (Math.floor(u / n + 40) + Math.floor(v / n + 40)) & 1; for (const q of C.rings) if (r < q) s ^= 1; if (s) { const i = (py * wk + px) * 4; id0.data[i] = id0.data[i + 1] = id0.data[i + 2] = id0.data[i + 3] = 255; } }
  art.g.putImageData(id0, 0, 0);
  const shapes = art; draw(g, tint(shapes, C.ink)); snap('shape-prints', out);
  const o = { font: D, weight: 400, gap: 22, minGap: 9, word: 0.22 };
  const HS = inkSafe(['traffic came'], { ...o, size: 190 }, W - 2 * M, { preset: 'clean', wear: 0.05, spread: 0.05 }), l1 = setOptical('Before the', { ...HS.o, size: HS.size, gap: HS.gap });
  const h1 = canvas(), h2 = canvas(), base = (t) => t.base - t.box.y, b1 = M + base(l1), R = [place(h1, l1, { left: M, top: M }), place(h2, HS.lines[0], { right: W - M, top: b1 + HS.size * 0.86 - base(HS.lines[0]) })];
  // columns: the three sublines, large and tight, ragged; every other one flips
  const solidM = canvas(), flipM = canvas(), S = C.cs, colW = (W - 2 * M - 2 * 20) / 3; C.info = [];
  const lines = (t) => { const m = canvas(10, 10).g; m.font = `${S}px "${D}"`; m.letterSpacing = `${-0.02 * S}px`; return breakLines(m, t, colW); };
  C.cols.forEach((col, i) => { let y = M + C.top * GY32; const x = M + i * (colW + 20); col.forEach(([t, kind]) => { const m = kind === 'flip' ? flipM : solidM, sz = kind === 'tag' ? 20 : S, L = kind === 'tag' ? [t] : lines(t); const mk = m; const b = block(mk.g, L, x, y, { font: D, size: sz, weight: 400, lead: 0.98, color: '#fff' }); y = b.y + b.h + (kind === 'tag' ? 16 : 44); }); });
  const lay = (q, mask, c1, c2) => { draw(q, tint(cut(mask, shapes), c1)); draw(q, tint(inter(mask, shapes), c2)); };
  lay(g, flipM, C.fb, C.fi); draw(g, tint(solidM, C.text)); snap('text-columns', out);
  snapLines(union(tint(h1, C.hl), tint(h2, C.text)), R);
  lay(g, h2, C.fb, C.fi); draw(g, tint(h1, C.hl)); snap('printed', out);
  crispTexture(g, 8093); snap('final', out); return out;
};
