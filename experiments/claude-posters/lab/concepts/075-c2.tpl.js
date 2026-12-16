// No. 075 · Concept 2 · Mix (illustrated + classic) · "ONE / CELL / FINDS / THE / WAY" · Be Vietnam Pro ExtraBold, all caps.
// Composition: The drawing runs full bleed off the top, right and bottom: a one-point view down a tall maze corridor,
//   brick walls closing in towards a small rose doorway at the vanishing point, and a bright mint slime mould flowing
//   along the floor towards it, taking the right turn. Everything the mould has not reached is cut into big flat
//   pixels on the 32 grid, each the commonest colour under it, so the walls, the far turns and the dead ends are only
//   blocks of green and grey. Only the cells the mould has touched, its own trail and the doorway it is heading for,
//   stay as the drawing, crisp, with every brick and hatch: the way it found is the one part of the maze that is
//   resolved. The plain dark strip on the left holds ONE / CELL / FINDS / THE / WAY in pale caps, one word per line,
//   ranged left, stretched from the top margin to the bottom margin, FINDS filling the strip; the furniture and the
//   brief's first subline sit side by side in the gap between THE and WAY.
// Story in one line: a single cell with no brain threads its way through a maze to food.
// Everyday thing: a maze, and the moment you see the only route through it.
// Visual idea (maze + mould = the way found): resolution as knowledge. The cell does not see the maze; it explores it,
//   and only what it has explored comes into focus. Pixelated = unknown, drawn = found.
// Image: scamp 02 (one-point interior perspective down a maze corridor, low eye level), the boldest viewpoint of the
//   day's scamps after the straight-down dish, and the only one where the reader stands inside the maze with the cell.
// Mix: ILLUSTRATED (the scamp, full bleed, its plain strip left for the type) + CLASSIC (pixelation snapped to the
//   palette, here masked by the drawing's own content so the treatment carries the meaning).
// Type: the brief's text face Be Vietnam Pro swapped round to the headline, ExtraBold caps (the sans in all caps this
//   morning); small type Be Vietnam Pro Medium.
// Headline arrangement: the stretched one word per line (Round 46) inside a tall plain panel, ranged left (Round 56).
// Finish and paper: machine-letterpress on rough: a heavier, older press on a toothy sheet, the colour-ground concept.
// Highlight: the drawing's own rose doorway, the goal.
// Mood check: tense but hopeful; a corridor with a lit door at the end, not a horror maze.
window.POSTER = async () => {
  const C = __CW__;
  seed(7521);
  const D = 'Be Vietnam Pro', T = 'Be Vietnam Pro';
  await fonts([`800 100px "${D}"`, `500 16px "${T}"`]);
  const sc = await img(C.scamp);
  const out = canvas(), g = out.g;
  g.fillStyle = C.ground; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the drawing, slid right by C.inset (Round 55) so the plain strip is wide enough for the words, bleeding off the right
  const r = { x: C.inset, y: 0, w: W, h: H };
  const src = canvas(); src.g.filter = `blur(${C.soft * K / 2}px)`; cover(src.g, sc, r); src.g.filter = 'none';
  src.g.fillStyle = '#002619'; src.g.globalCompositeOperation = 'destination-over'; src.g.fillRect(0, 0, W, H); src.g.globalCompositeOperation = 'source-over';
  snapPalette(src, { x: 0, y: 0, w: W, h: H }, C.drawCols, C.remap || {});
  const sharp = canvas(); cover(sharp.g, sc, r);
  {
    const a = sharp.g.getImageData(0, 0, sharp.width, sharp.height), b = src.g.getImageData(0, 0, src.width, src.height), ad = a.data, bd = b.data;
    for (let p = 0; p < ad.length; p += 4) if (ad[p + 3] && 0.2126 * ad[p] + 0.7152 * ad[p + 1] + 0.0722 * ad[p + 2] < C.lineLum && ad[p + 2] < 45 && ad[p + 1] < 45) { bd[p] = bd[p + 1] = bd[p + 2] = 0; }
    src.g.putImageData(b, 0, 0);
  }
  // the drawing's left edge cropped square on a 32-grid column line (Round 48), the plain strip flat ground to its left
  const edge = M + C.col0 * GX32;
  src.g.fillStyle = '#002619'; src.g.fillRect(0, 0, edge, H); snapPalette(src, { x: 0, y: 0, w: edge, h: H }, C.drawCols, C.remap || {});
  draw(g, src); snap('place-illustration', out);

  // which 32-grid cells the mould has reached: any cell holding the mould's mint or the doorway's rose (read from the
  // drawing as drawn, before any colourway swap), grown by one cell so its trail keeps a little of the floor round it
  const sd = sharp.g.getImageData(0, 0, sharp.width, sharp.height).data, sw = sharp.width;
  const hit = (cell, test) => {
    let n = 0;
    for (let y = Math.round(cell.y * K); y < Math.round((cell.y + cell.h) * K); y += 2) for (let x = Math.max(0, Math.round(cell.x * K)); x < Math.min(sw, Math.round((cell.x + cell.w) * K)); x += 2) {
      const q = (y * sw + x) * 4; if (test(sd[q], sd[q + 1], sd[q + 2])) n++;
    }
    return n;
  };
  const isMould = (R, G, B) => Math.abs(R - 0x4C) + Math.abs(G - 0xF1) + Math.abs(B - 0xB7) < 110;
  const isDoor = (R, G, B) => Math.abs(R - 0xF3) + Math.abs(G - 0x34) + Math.abs(B - 0x96) < 140;
  const NC = 32, NR = 32, found = [];
  for (let rr = -1; rr <= NR; rr++) { found[rr] = []; for (let c = -1; c <= NC; c++) found[rr][c] = false; }
  const cellAt = (c, rr) => { const q = g32(c, rr); if (rr === 0) { q.h += q.y; q.y = 0; } if (rr === NR - 1) q.h = H - q.y; if (c === NC - 1) q.w = W - q.x; return q; };
  for (let rr = 0; rr < NR; rr++) for (let c = 0; c < NC; c++) { const q = cellAt(c, rr); if (c < C.col0) continue; if (hit(q, isMould) > C.minHit || hit(q, isDoor) > 2) found[rr][c] = true; }
  const grown = found.map((row, rr) => row.map((v, c) => v || (C.grow && [[0, 1], [0, -1], [1, 0], [-1, 0]].some(([a, b]) => found[rr + a] && found[rr + a][c + b]))));
  const keepMask = canvas(); keepMask.g.fillStyle = '#fff';
  for (let rr = 0; rr < NR; rr++) for (let c = 0; c < NC; c++) if (grown[rr][c]) { const q = cellAt(c, rr); keepMask.g.fillRect(q.x, q.y, q.w + 0.5, q.h + 0.5); }

  // the rest as pixels: cells cw x ch on the 32 grid, each the commonest colour in it (black line work left out)
  const pd = src.g.getImageData(0, 0, src.width, src.height).data;
  const mosaic = (cw, ch) => {
    const m = canvas();
    for (let rr = 0; rr < NR; rr += ch) for (let c = 0; c < NC; c += cw) {
      const q = cellAt(c, rr), e = cellAt(Math.min(NC - 1, c + cw - 1), Math.min(NR - 1, rr + ch - 1));
      const cell = { x: c === 0 ? 0 : q.x, y: q.y, w: e.x + e.w - (c === 0 ? 0 : q.x), h: e.y + e.h - q.y };
      if (c < C.col0) continue;
      const cnt = {};
      for (let y = Math.round(cell.y * K); y < Math.round((cell.y + cell.h) * K); y += 2) for (let x = Math.round(cell.x * K); x < Math.min(src.width, Math.round((cell.x + cell.w) * K)); x += 2) {
        const p = (y * src.width + x) * 4, k = (pd[p] << 16) | (pd[p + 1] << 8) | pd[p + 2]; cnt[k] = (cnt[k] || 0) + 1;
      }
      const top = Object.entries(cnt).filter(([k]) => +k !== 0).sort((a, b) => b[1] - a[1])[0];
      if (!top) continue;
      m.g.fillStyle = '#' + (+top[0]).toString(16).padStart(6, '0'); m.g.fillRect(cell.x, cell.y, cell.w + 0.5, cell.h + 0.5);
    }
    return cut(m, keepMask);
  };
  if (CAPTURE) {
    for (const [i, [cw, ch]] of [[4, 4], [2, 2], [8, 8], [1, 1]].entries()) { const p = canvas(); draw(p.g, out); draw(p.g, mosaic(cw, ch)); snap(`step-pixel-${i + 1}`, p); }
  }
  draw(g, mosaic(C.cell[0], C.cell[1]));
  snap('step-pixel-5', out);

  // the headline: one word per line, ranged left in the plain strip, stretched from the top margin to the bottom margin
  const strip = edge - 28 - M;   // the strip's width less a clear gap before the drawing
  const HS = inkSafe(C.lines, { font: D, weight: 800, size: 160, gap: 16, minGap: 6, word: 0.26 }, strip, { finish: C.finish });
  const head = canvas(), R = stretchStack(head, HS.lines, C.lines.map(() => 'L'));
  console.log('head', HS.size, Math.round(HS.gap), 'strip', strip, JSON.stringify(R.map((q) => [q.x, q.y, q.w, q.h].map(Math.round))));

  // small type in the gap between THE and WAY: furniture, then the brief's first subline, first caps on a 32-grid row
  const t = { font: T, size: 16, weight: 500, lead: 1.0, color: C.text };
  const gapTop = R[3].y + R[3].h, gapBot = R[4].y;
  const y0 = M + Math.ceil((gapTop + (gapBot - gapTop) / 2 - 30 - M) / GY32) * GY32;
  const sub = balance(C.subline, { ...t, minW: 200, maxW: 250, lines: [4, 4], strict: true });
  const fr = block(g, C.furniture, M, y0, t);
  const sx = M + Math.ceil((fr.w + 24) / GX32) * GX32;
  const sr = block(g, sub.lines, sx, y0, t);
  console.log('small', JSON.stringify(sub.lines), Math.round(y0), Math.round(sr.x + sr.w), 'gap', Math.round(gapTop), Math.round(gapBot));
  snap('text-small', out);

  snapLines(tint(head, C.type), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 7522, bg: C.ground, wear: 0.12 * k, spread: Math.min(0.85, 0.3 * k) });
    printHead(gg, head, C.type, C.finish, { bg: C.ground, seed: 7523, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 7524);
  snap('final', out);
  window.__info = { size: HS.size, R };
  return out;
};

// Snap every pixel inside r to the nearest of the day's colours, then apply the colourway's swap (remap: from → to).
function snapPalette(c, r, cols, remap) {
  const P = cols.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
  const to = cols.map((h, i) => (remap[h] ? [1, 3, 5].map((k) => parseInt(remap[h].slice(k, k + 2), 16)) : P[i]));
  const x0 = Math.max(0, Math.round(r.x * K)), y0 = Math.max(0, Math.round(r.y * K));
  const w = Math.min(c.width - x0, Math.round(r.w * K)), h = Math.min(c.height - y0, Math.round(r.h * K));
  const id = c.g.getImageData(x0, y0, w, h), d = id.data;
  for (let p = 0; p < d.length; p += 4) {
    if (!d[p + 3]) continue;
    let bi = 0, bd = 1e9;
    for (let i = 0; i < P.length; i++) { const q = P[i], v = (d[p] - q[0]) ** 2 + (d[p + 1] - q[1]) ** 2 + (d[p + 2] - q[2]) ** 2; if (v < bd) { bd = v; bi = i; } }
    d[p] = to[bi][0]; d[p + 1] = to[bi][1]; d[p + 2] = to[bi][2];
  }
  c.g.putImageData(id, x0, y0);
}
