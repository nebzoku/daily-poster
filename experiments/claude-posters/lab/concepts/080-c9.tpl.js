// No. 080 · Concept 9 · "Before the / traffic came" · from a screenshot Ben sent (21 Dec): a red and black field of circles cut
//   by rings, three columns of big tight type over it, some lines flipping colour as they cross the shapes. grid: 32
// Taken: the circle field sliced by concentric rings, one line of headline solid and one flipping, big text in columns.
//   Changed: the circles are wheels and the rings a roundabout, so it says traffic; the columns are the brief's three
//   sublines set as large type instead of listings.
// Type: PP Neue Gstaad Bold, sentence case. Finish and paper: screen on smooth.
window.POSTER = async () => {
  const C = __CW__; seed(8091);
  const D = 'PPNeueGstaad-Bold'; await fonts([`100px "${D}"`]);
  const out = canvas(), g = out.g; g.fillStyle = C.bg; g.fillRect(0, 0, W, H); snap('bg', out);
  // wheels: a grid of circles, every other ring band using the grid shifted by half a circle; thin gaps along the rings
  const d = W / 5, disc = (ox, oy) => { const c = canvas(); c.g.fillStyle = '#fff'; for (let y = -1; y < 9; y++) for (let x = -1; x < 7; x++) { c.g.beginPath(); c.g.arc(ox + (x + 0.5) * d, oy + (y + 0.5) * d, d / 2 - 5, 0, 7); c.g.fill(); } return c; };
  const cy = H / 2, oy = cy - 3.5 * d, A = disc(0, oy), B = disc(d / 2, oy + d / 2), rr = [1, 2, 3, 4].map((k) => k * d * 0.98), art = canvas();
  const band = (r0, r1) => { const c = canvas(); c.g.fillStyle = '#fff'; c.g.beginPath(); c.g.arc(W / 2, cy, r1 - 5, 0, 7); if (r0) c.g.arc(W / 2, cy, r0 + 5, 0, 7, true); c.g.fill(); return c; };
  [0, ...rr].forEach((r0, i, a) => draw(art.g, inter(i % 2 ? B : A, band(r0, a[i + 1] ?? 1400))));
  const shapes = alphaThr(art, 0.5); draw(g, tint(shapes, C.ink)); snap('shape-wheels', out);
  const o = { font: D, weight: 400, gap: 22, minGap: 9, word: 0.22 };
  const HS = inkSafe(['traffic came'], { ...o, size: 190 }, W - 2 * M, { finish: 'screen' }), l1 = setOptical('Before the', { ...HS.o, size: HS.size, gap: HS.gap });
  const h1 = canvas(), h2 = canvas(), base = (t) => t.base - t.box.y, b1 = M + base(l1), R = [place(h1, l1, { left: M, top: M }), place(h2, HS.lines[0], { right: W - M, top: b1 + HS.size * 0.86 - base(HS.lines[0]) })];
  // columns: the three sublines, large and tight, ragged; every other one flips
  const solidM = canvas(), flipM = canvas(), S = C.cs, colW = (W - 2 * M - 2 * 20) / 3; C.info = [];
  const lines = (t) => { const m = canvas(10, 10).g; m.font = `${S}px "${D}"`; m.letterSpacing = `${-0.02 * S}px`; return breakLines(m, t, colW); };
  C.cols.forEach((col, i) => { let y = M + C.top * GY32; const x = M + i * (colW + 20); col.forEach(([t, kind]) => { const m = kind === 'flip' ? flipM : solidM, sz = kind === 'tag' ? 20 : S, L = kind === 'tag' ? [t] : lines(t); const mk = m; const b = block(mk.g, L, x, y, { font: D, size: sz, weight: 400, lead: 0.98, color: '#fff' }); y = b.y + b.h + (kind === 'tag' ? 16 : 44); }); });
  const lay = (q, mask, c1, c2) => { draw(q, tint(cut(mask, shapes), c1)); draw(q, tint(inter(mask, shapes), c2)); };
  lay(g, flipM, C.ink, C.bg); draw(g, tint(solidM, C.text)); snap('text-columns', out);
  snapLines(union(tint(h1, C.hl), tint(h2, C.text)), R);
  lay(g, h2, C.ink, C.bg); draw(g, tint(h1, C.hl));
  printAll(g, C, { style: 'screen', seed: 8092, wear: 0.1, spread: 0.2 }); snap('printed', out);
  stock(g, C.stock, 8093); snap('final', out); return out;
};
