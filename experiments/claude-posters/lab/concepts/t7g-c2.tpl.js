// STYLE 7 TEST (Ben, 8 Dec 2026): the 32 x 32 grid, a mosaic of image cells. Old brief No. 061 (chalk streams; Onest,
// blue). Move borrowed (style7-refs.md, 1): a contact sheet of many photo cells of different sizes on a fine grid, a big
// type block taking the place of several cells, one bright line crossing everything. Changed: the cells are crops of
// the brief's river photographs photocopied into one ink, numbered (01)...; the bright line is the stream's own edge,
// traced from a photo of water over stones, not a drawing; the headline is ours.
// Finish and paper: copy on photocopy.
window.POSTER = async () => {
  const C = __CW__;
  seed(6101);
  const D = 'Onest', T = 'Onest';
  await fonts([`700 100px "${D}"`, `500 16px "${T}"`]);
  const GX = (W - 2 * M) / 32, GY = (H - 2 * M) / 32;
  const ims = await Promise.all(C.images.map((p) => media(p)));
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);
  const R = (c, r, w, h) => ({ x: M + c * GX, y: M + r * GY, w: w * GX, h: h * GY });
  // the headline block: three lines on the top margin, ranged left, the widest line 20 units wide
  const HS = inkSafe(C.lines, { font: D, weight: 700, size: 120, gap: 20, minGap: 8, word: 0.25 }, 20 * GX, { finish: C.finish, preset: 'copy', wear: 0.3, spread: 0.25 });
  const head = canvas(); const RL = pinInterlock(head, HS.lines, C.lines.map(() => 'L'), C.lines.length, 8);
  const headBot = Math.max(...RL.map((r) => r.y + r.h));
  // the mosaic: bands of cells below the headline, widths drawn from the grid with one-unit gutters
  const r0 = Math.ceil((headBot - M) / GY) + 2, cells = [];
  let r = r0;
  for (const bh of C.bands) {
    let c = 0;
    while (c < 32) {
      let w = Math.min(32 - c, 3 + Math.floor(rand() * 6)); if (32 - c - w < 3) w = 32 - c;
      const h = bh - 1 - (rand() < 0.4 ? 1 : 0) - (rand() < 0.2 ? 1 : 0);
      cells.push({ c, r, w: w - (c + w < 32 ? 1 : 0), h }); c += w;
    }
    r += bh;
  }
  const ink = canvas(), labels = canvas();
  const tt = { font: T, size: 16, weight: 500, lead: 0.9, color: '#fff' };
  cells.forEach((cl, i) => {
    const box = R(cl.c, cl.r, cl.w, cl.h), im = ims[i % ims.length];
    const s = boxed(im, box, { fx: rand(), fy: rand(), zoom: 1 + rand() * 1.5 });
    const Lv = levels(s, 0.02, 0.98);
    draw(ink.g, inter(rectMask(box), lumMask(Lv, C.t, { invert: true, blur: 0.6 })));
    if (cl.h < C.bands[0] - 1 || true) block(labels.g, [`(${String(i + 1).padStart(2, '0')})`], box.x, box.y + box.h + 8, tt);
  });
  // cell frames
  const frames = canvas(); frames.g.strokeStyle = '#fff'; frames.g.lineWidth = 1.5;
  cells.forEach((cl) => { const b = R(cl.c, cl.r, cl.w, cl.h); frames.g.strokeRect(b.x, b.y, b.w, b.h); });
  draw(g, tint(ink, C.ink)); draw(g, tint(frames, C.ink));
  snap('place-cells', out);
  draw(g, tint(labels, C.ink));
  // small type: furniture and subline in the top-right corner, on grid lines, first caps on the top margin
  const sm = canvas(), t2 = { ...tt, color: C.ink };
  block(sm.g, C.furniture, M + 20 * GX, M, t2);
  const sub = balance(C.subline, { ...t2, minW: 160, maxW: 5 * GX + 20, lines: [4, 4], strict: true });
  block(sm.g, sub.lines, M + 27 * GX, M, t2);
  draw(g, sm);
  snap('text-small', out);
  // the bright line: the edge of the water, traced from the stream photo across the whole sheet
  const wsrc = canvas(); cover(wsrc.g, await media(C.lineImg), { x: 0, y: 0, w: W, h: H }, { zoom: C.lineZoom });
  const wm = alphaThr(blurred(alphaThr(blurred(lumMask(levels(wsrc, 0.02, 0.98), C.lineT, { blur: 6 }), 28), 0.5), 12), 0.5);   // calmed to a few broad shapes: one line, not specks
  const edge = cut(alphaThr(blurred(wm, 2), 0.08), alphaThr(blurred(wm, 2), 0.92));
  printAll(g, C, { seed: 6102, bg: C.bg });
  printHead(g, head, C.ink, C.finish, { bg: C.bg, seed: 6103, wear: HS.ink.wear, spread: HS.ink.spread });
  draw(g, tint(edge, C.line));
  snap('place-line', out);
  stock(g, C.stock, 6104);
  snap('final', out);
  return out;
};
