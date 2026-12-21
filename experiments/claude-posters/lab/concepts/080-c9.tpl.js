// No. 080 · Concept 9 · "Before the / traffic came" · started from a screenshot Ben sent (21 Dec): a field of shapes cut by
//   nested bands, three columns of big tight type over it, some lines flipping colour as they cross. grid: 32
// Changed from the reference: flat squares on the grid, not circles (Ben, 21 Dec), checkerboarded, with nested rectangular masks
//   square to the page and the pattern inside them turned 45 degrees, 0, 45 in turn; the colours are grey, black and red with lime; the columns are the three sublines.
// Type: PP Neue Gstaad Bold, sentence case. Drawn sharp; then paperTexture() (STYLE Round 103).
window.POSTER = async () => {
  const C = __CW__; seed(8091);
  const D = 'PPNeueGstaad-Bold'; await fonts([`100px "${D}"`]);
  const out = canvas(), g = out.g; g.fillStyle = C.bg; g.fillRect(0, 0, W, H); snap('bg', out);
  // a checkerboard with nested rectangular masks. The masks never turn: they sit square on the grid's lines. Only the
  // checkerboard inside each one turns, 45 degrees, 0, 45, going in (Ben, 21 Dec). C.masks: [half width in columns, half
  // height in rows, turned?]; C.tile: [w, h] of a tile in design px
  const art = canvas(), cx = M + 4 * COL, cy = M + 4 * ROW, [tw, th] = C.tile;
  const board = (q, turned) => { q.save(); q.translate(cx, cy); if (turned) q.rotate(Math.PI / 4); q.fillStyle = '#fff'; for (let y = -16; y < 16; y++) for (let x = -16; x < 16; x++) if ((x + y) & 1) q.fillRect(x * tw, y * th, tw, th); q.restore(); };
  board(art.g, false);
  C.masks.forEach(([hw, hh, turned]) => { const q = art.g, r = [cx - hw * COL, cy - hh * ROW, 2 * hw * COL, 2 * hh * ROW]; q.clearRect(r[0] - C.gapw / 2, r[1] - C.gapw / 2, r[2] + C.gapw, r[3] + C.gapw); q.save(); q.beginPath(); q.rect(r[0] + C.gapw / 2, r[1] + C.gapw / 2, r[2] - C.gapw, r[3] - C.gapw); q.clip(); board(q, turned); q.restore(); });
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
  paperTexture(g, 'uncoated', 8093, { ink: 0.08 }); snap('final', out); return out;
};
