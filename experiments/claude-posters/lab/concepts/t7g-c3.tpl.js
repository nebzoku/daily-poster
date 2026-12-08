// STYLE 7 TEST (Ben, 8 Dec 2026): the 32 x 32 grid, a pixel mosaic over type. Old brief No. 059 (Darwin's worm stone;
// Familjen Grotesk / Newsreader, purple). Move borrowed (style7-refs.md, 5): a mosaic of stepped square cells growing
// across a big capital headline, the letters switching colour inside it, a few cells solid black. Changed: the mosaic is
// the soil itself, the brief's photo of earth full of worm holes quantised to the 32 x 32 grid, so the ground eats
// through the words the way the worms turn it; one cell lime.
// Finish and paper: screen on rough.
window.POSTER = async () => {
  const C = __CW__;
  seed(5901);
  const D = 'Familjen Grotesk', T = 'Newsreader';
  await fonts([`700 100px "${D}"`, `500 16px "${T}"`]);
  const GX = (W - 2 * M) / 32, GY = (H - 2 * M) / 32;
  const soil = await media(C.img);
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);
  // the headline: four lines, one size, ranged left, tight, filling the sheet from the top margin
  const HS = inkSafe(C.lines, { font: D, weight: 700, size: 240, gap: 16, minGap: 6, word: 0.25 }, W - 2 * M, { finish: C.finish });
  const head = canvas(); const R = stretchStack(head, HS.lines, C.lines.map(() => 'L'));
  // the mosaic: the soil photo averaged into the 32 x 32 cells; a cell is on where the earth is dark enough
  const s = document.createElement('canvas'); s.width = 32; s.height = 32; const sg = s.getContext('2d');
  const sw = soil.naturalWidth, sh = soil.naturalHeight, cw = sw * C.crop[2], ch = sh * C.crop[3];
  sg.filter = `blur(${C.blur}px)`; sg.drawImage(soil, sw * C.crop[0], sh * C.crop[1], cw, ch, 0, 0, 32, 32);
  const d = sg.getImageData(0, 0, 32, 32).data, lum = [];
  for (let i = 0; i < 1024; i++) lum.push(0.2126 * d[i * 4] + 0.7152 * d[i * 4 + 1] + 0.0722 * d[i * 4 + 2]);
  const sorted = [...lum].sort((a, b) => a - b), cut0 = sorted[Math.floor(1024 * C.cover)], cutDark = sorted[Math.floor(1024 * C.dark)];
  const mos = canvas(), blk = canvas(), hl = canvas();
  for (const c of [mos, blk, hl]) c.g.fillStyle = '#fff';
  let lime = null;
  for (let j = 0; j < 32; j++) for (let i = 0; i < 32; i++) {
    const v = lum[j * 32 + i]; if (v > cut0) continue;
    const x = M + i * GX, y = M + j * GY;
    if (v <= cutDark) blk.g.fillRect(x, y, GX + 0.5, GY + 0.5); else mos.g.fillRect(x, y, GX + 0.5, GY + 0.5);
    if (!lime && j > 12 && v <= cutDark) { lime = [x, y]; }
  }
  if (lime) hl.g.fillRect(lime[0], lime[1], GX + 0.5, GY + 0.5);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, tint(head, C.ink)); snap('text-head', p); }
  draw(g, tint(mos, C.field)); draw(g, tint(blk, C.ink));
  snap('place-mosaic', out);
  // small type: furniture and subline at the foot, last baselines on the bottom margin, on the grid
  const tt = { font: T, size: 16, weight: 500, lead: 0.9, color: C.ink, anchor: 'bottom' };
  const sm = canvas();
  const sub = balance(C.subline, { ...tt, minW: 160, maxW: Math.min(W - M - (M + (Math.ceil((R[2].x + R[2].w - M) / GX) + 2) * GX), 9 * GX), lines: [4, 4], strict: true });
  // the small type sits in the clear space beside THE (the shortest line), the mosaic stepping aside on whole cells
  const r2 = R[2], c0 = Math.ceil((r2.x + r2.w - M) / GX) + 2, fx = M + c0 * GX, sx = fx + 9 * GX;
  const rT = Math.floor((r2.y - M) / GY), rB = Math.ceil((r2.y + r2.h - M) / GY);
  const clear = rectMask({ x: fx - GX, y: M + rT * GY, w: W - (fx - GX), h: (rB - rT) * GY });
  g.save(); g.fillStyle = C.bg; g.fillRect(fx - GX, M + rT * GY, W - (fx - GX), (rB - rT) * GY); g.restore();
  const tB = { ...tt, anchor: 'top' };
  const fb = block(sm.g, C.furniture, fx, M + rT * GY + 8, tB); block(sm.g, sub.lines, fx, M + (rT + 2) * GY + 8, tB);   // stacked, furniture over subline
  draw(g, sm);
  snap('text-small', out);
  const field = cut(union(mos, blk), clear);
  const over = inter(head, field), rest = cut(head, field);
  printAll(g, C, { seed: 5902, bg: C.bg });
  printHead(g, rest, C.ink, C.finish, { bg: C.bg, seed: 5903 });
  printHead(g, inter(over, cut(mos, clear)), C.bg, C.finish, { bg: C.field, seed: 5904 });
  printHead(g, inter(over, blk), C.field, C.finish, { bg: C.ink, seed: 5905 });
  draw(g, tint(hl, C.hl));
  snap('printed', out);
  stock(g, C.stock, 5906);
  snap('final', out);
  return out;
};
