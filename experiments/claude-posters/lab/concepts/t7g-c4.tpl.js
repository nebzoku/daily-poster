// STYLE 7 TEST with Ben's two additions, as he meant them (8 Dec 2026, STYLE Round 68). Old brief No. 059 (Darwin's
// worm stone; Familjen Grotesk / Newsreader, purple), the soil mosaic of t7g-c3 made busier, plus:
// (1) the headline block REPEATED three times down the layout, identical, centred, each with a thin info row above it
//     (the Radioactive Man move), not a texture of many small rows;
// (2) a TIGHT box behind each line, just above the ink top to just under the baseline, in a quiet grey tint, because
//     the type is medium-sized and the mosaic behind it is busy (busyBehind is logged per line).
window.POSTER = async () => {
  const C = __CW__;
  seed(5911);
  const D = 'Familjen Grotesk', T = 'Familjen Grotesk';
  await fonts([`700 100px "${D}"`, `500 16px "${T}"`]);
  const GX = (W - 2 * M) / 32, GY = (H - 2 * M) / 32;
  const soil = await media(C.img);
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);
  // the mosaic: the soil photo averaged into the 32 x 32 cells
  const s = document.createElement('canvas'); s.width = 32; s.height = 32; const sg = s.getContext('2d');
  const sw = soil.naturalWidth, sh = soil.naturalHeight;
  sg.filter = `blur(${C.blur}px)`; sg.drawImage(soil, sw * C.crop[0], sh * C.crop[1], sw * C.crop[2], sh * C.crop[3], 0, 0, 32, 32);
  const d = sg.getImageData(0, 0, 32, 32).data, lum = [];
  for (let i = 0; i < 1024; i++) lum.push(0.2126 * d[i * 4] + 0.7152 * d[i * 4 + 1] + 0.0722 * d[i * 4 + 2]);
  const sorted = [...lum].sort((a, b) => a - b), cut0 = sorted[Math.floor(1024 * C.cover)], cutDark = sorted[Math.floor(1024 * C.dark)];
  const mos = canvas(), blk = canvas(); mos.g.fillStyle = blk.g.fillStyle = '#fff';
  for (let j = 0; j < 32; j++) for (let i = 0; i < 32; i++) {
    const v = lum[j * 32 + i]; if (v > cut0) continue;
    (v <= cutDark ? blk : mos).g.fillRect(M + i * GX, M + j * GY, GX + 0.5, GY + 0.5);
  }
  draw(g, tint(mos, C.field)); draw(g, tint(blk, C.ink));
  snap('place-mosaic', out);
  // the headline block, two lines centred, set to 26 grid units wide, repeated three times top margin to bottom margin
  const HS = inkSafe(C.lines, { font: D, weight: 700, size: 120, gap: 14, minGap: 6, word: 0.24 }, 26 * GX, { finish: C.finish });
  const head = canvas(), RB = repeatBlock(head, HS.lines, C.lines.map(() => 'C'), { n: 3 });
  const lines = [], R = [];
  RB.R.forEach((rs) => rs.forEach((r, i) => { R.push(r); lines.push(HS.lines[i]); }));
  R.forEach((r) => console.log('busy', busyBehind(out, r).toFixed(3)));
  // the tight boxes, quiet grey
  const fill = typeFill(head, R, { mode: 'box', lines });
  draw(g, tint(fill, C.fill));
  snap('shape-fill', out);
  // the info row above the 2nd and 3rd blocks, on its own tight strip; the subline under the first block, centred
  const tt = { font: T, size: 16, weight: 500, lead: 0.9, color: C.ink };
  const sm = canvas(), strip = canvas(); strip.g.fillStyle = '#fff';
  const info = C.furniture.join('   ');
  for (const k of [1, 2]) {
    const y = RB.tops[k] - 30, mc = canvas(10, 10).g; mc.font = `500 16px "${T}"`; mc.letterSpacing = '-0.32px';
    const w = mc.measureText(info).width, x = W / 2 - w / 2;
    strip.g.fillRect(x - 6, y - 4, w + 12, 20);
    block(sm.g, [info], x, y, tt);
  }
  const sub = balance(C.subline, { ...tt, minW: 300, maxW: 420, lines: [2, 2], strict: true });
  const y1 = RB.tops[0] + RB.blockH + 24, mc = canvas(10, 10).g; mc.font = `500 16px "${T}"`;
  sub.lines.forEach((l, i) => { const w = mc.measureText(l).width; strip.g.fillRect(W / 2 - w / 2 - 6, y1 + i * 14.4 - 4, w + 12, 18.4); });
  block(sm.g, sub.lines, W / 2, y1, { ...tt, align: 'center' });
  draw(g, tint(strip, C.fill)); draw(g, sm);
  snap('text-small', out);
  printAll(g, C, { seed: 5912, bg: C.bg });
  printHead(g, head, C.ink, C.finish, { bg: C.fill, seed: 5913 });
  stock(g, C.stock, 5914);
  snap('final', out);
  return out;
};
