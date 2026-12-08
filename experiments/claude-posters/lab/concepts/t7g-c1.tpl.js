// STYLE 7 TEST (Ben, 8 Dec 2026): the 32 x 32 grid, tiled layouts. Old brief No. 063 (the Wallis Annenberg Wildlife
// Crossing; Bricolage Grotesque / Geist, green). Move borrowed (style7-refs.md, 3): sliding-puzzle tiles, the type cut
// at the tile edges, tiny dots where tile corners meet, one gap. Changed: the tiles are the brief grid's cells (4 x 4
// of the 32 grid) with a few split into quarters, the type is our stretched headline, and the gap is the story: one
// piece missing from a habitat split in two, filled in pink as the bridge.
// Finish and paper: letterpress on uncoated.
window.POSTER = async () => {
  const C = __CW__;
  seed(6301);
  const D = 'Bricolage Grotesque', T = 'Geist';
  await fonts([`700 100px "${D}"`, `500 16px "${T}"`]);
  const GX = (W - 2 * M) / 32, GY = (H - 2 * M) / 32;
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);
  // the headline, one word per line, stretched top margin to bottom margin, alternating
  const HS = inkSafe(C.lines, { font: D, weight: 700, size: 320, gap: 14, minGap: 6, word: 0.25 }, W - 2 * M, { finish: C.finish });
  const head = canvas(); stretchStack(head, HS.lines, C.sides);
  const src = canvas(); draw(src.g, tint(head, C.ink));
  // tiles: 8 x 8 of 4 x 4 grid units; some split into quarters (2 x 2 units)
  const tiles = [];
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    if (C.split.some(([a, b]) => a === r && b === c)) { for (let i = 0; i < 4; i++) tiles.push({ c: c * 4 + (i % 2) * 2, r: r * 4 + Math.floor(i / 2) * 2, w: 2, h: 2 }); }
    else tiles.push({ c: c * 4, r: r * 4, w: 4, h: 4 });
  }
  const rect = (t) => ({ x: M + t.c * GX, y: M + t.r * GY, w: t.w * GX, h: t.h * GY });
  // shuffle: a few same-size tiles swap places; a few go blank; one is the gap
  const key = (t) => `${t.c},${t.r},${t.w}`;
  const from = new Map(tiles.map((t) => [key(t), t]));
  for (const [a, b] of C.swaps) { const ta = tiles.find((t) => t.c === a[0] && t.r === a[1] && t.w === a[2]), tb = tiles.find((t) => t.c === b[0] && t.r === b[1] && t.w === b[2]); if (ta && tb) { from.set(key(ta), tb); from.set(key(tb), ta); } }
  const blank = new Set(C.blank.map((b) => b.join(','))), gapK = C.gap.join(',');
  const sheet = canvas(), sg = sheet.g;
  for (const t of tiles) {
    const k3 = `${t.c},${t.r},${t.w}`, R0 = rect(t);
    if (k3 === gapK) { sg.fillStyle = C.hl; sg.fillRect(R0.x, R0.y, R0.w, R0.h); continue; }
    if (blank.has(k3)) continue;
    const s = rect(from.get(key(t)));
    sg.drawImage(src, s.x * K, s.y * K, s.w * K, s.h * K, R0.x, R0.y, R0.w, R0.h);
  }
  // hairline tile edges and the corner dots
  const lines = canvas(), lg = lines.g; lg.fillStyle = '#fff';
  for (const t of tiles) { const R0 = rect(t); lg.fillRect(R0.x, R0.y, R0.w, 1); lg.fillRect(R0.x, R0.y, 1, R0.h); }
  lg.fillRect(M, H - M - 1, W - 2 * M, 1); lg.fillRect(W - M - 1, M, 1, H - 2 * M);
  draw(g, tint(lines, C.line));
  const dots = canvas(); dots.g.fillStyle = '#fff';
  for (const t of tiles) for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const R0 = rect(t); dots.g.fillRect(R0.x + dx * R0.w - 3, R0.y + dy * R0.h - 3, 6, 6); }
  snap('shape-tiles', out);
  // small type in two blank tiles, ranged left inside them on the grid
  const tt = { font: T, size: 16, weight: 500, lead: 0.9, color: C.ink };
  const sm = canvas();
  const [fc, fr] = C.note; const fx = M + fc * GX + 12, fy = M + fr * GY + 12;
  const fb = block(sm.g, C.furniture, fx, fy, tt);
  const sub = balance(C.subline, { ...tt, minW: 160, maxW: 4 * GX * 2 - 32, lines: [4, 4], strict: true });
  block(sm.g, sub.lines, M + (fc + 8) * GX + 12, fy, tt);
  draw(g, sheet); draw(g, tint(dots, C.ink)); draw(g, sm);
  snap('text-small', out);
  printAll(g, C, { seed: 6302, bg: C.bg });
  stock(g, C.stock, 6303);
  snap('final', out);
  return out;
};
