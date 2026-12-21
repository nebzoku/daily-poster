// No. 080 · Concept 6 · "Before the traffic came" · MOODBOARD-LED (Ben, 21 Dec)
// grid: 32
// Pin: "This / was / the / wor-st / times" (https://www.pinterest.com/pin/450219294023913638/): one sentence at huge scale in a
//   light, tight grotesque, broken across the whole sheet, over a hard rectangle of coarse picture and flat blocks.
// Composition: Be- / fore / the / traf- / fic / came fills the sheet, one piece a row, very large and light, stepping from
//   side to side like something swerving. Behind it a hard rectangle of an old engraving, blown up until its lines turn
//   to pattern and only a cart, its oxen and the wheels hold together, and one flat red block overlapping its corner.
// Image: image-05, Durand's banknote vignette of a main street (The Met), enlarged about eight times.
// Type: PP Fragment Sans Light. Finish and paper: screen on newsprint.
window.POSTER = async () => {
  const C = __CW__;
  seed(8061);
  const D = C.face || 'PPFragment-SansLight', T = 'PPFragment-SansRegular';
  await fonts([`100px "${D}"`, `16px "${T}"`]);
  const pic = await media('media/2026-12-21/image-05-2160.jpg');
  const out = canvas(), g = out.g; g.fillStyle = C.bg; g.fillRect(0, 0, W, H); snap('bg', out);
  const box = g32(...C.box), blk = g32(...C.block), full = (r) => ({ x: r.x <= M + 1 ? 0 : r.x, y: r.y <= M + 1 ? 0 : r.y, w: (r.x + r.w >= W - M - 1 ? W : r.x + r.w) - (r.x <= M + 1 ? 0 : r.x), h: (r.y + r.h >= H - M - 1 ? H : r.y + r.h) - (r.y <= M + 1 ? 0 : r.y) }), B = full(box), K2 = full(blk);
  const [x, y, w] = C.crop, s = canvas(); s.g.imageSmoothingQuality = 'high'; clip(s.g, B, () => s.g.drawImage(pic, x, y, w, w * B.h / B.w, B.x, B.y, B.w, B.h));
  g.fillStyle = C.boxG; g.fillRect(B.x, B.y, B.w, B.h);
  g.fillStyle = C.block_c; g.fillRect(K2.x, K2.y, K2.w, K2.h); snap('shape-block', out);
  const eng = inter(lumMask(levels(s, 0.02, 0.9), 1 - C.thr, { invert: true, soft: 0.04, blur: 1.2 }), rectMask(B));
  draw(g, tint(eng, C.ink)); snap('step-line-1', out);
  { const h = full(g32(...C.hlBox)); g.fillStyle = C.hl; g.fillRect(h.x, h.y, h.w, h.h); snap('shape-hl', out); }
  const L = C.rows.map((t) => setOptical(t, { font: D, size: C.size, weight: 400, gap: C.gap ?? 14, minGap: 6 }));
  const head = canvas(), n = L.length, cap = L[0].base - L[0].box.y, b0 = M + cap, bN = H - M - 2;
  const R = L.map((t, i) => place(head, t, { ...(C.sides[i] === 'R' ? { right: W - M } : typeof C.sides[i] === 'number' ? { left: M + C.sides[i] * GX32 } : { left: M }), top: b0 + (bN - b0) * i / (n - 1) - (t.base - t.box.y) }));
  L.forEach((t) => console.log(t.text, Math.round(t.box.w)));
  const tx = { font: T, size: 16, weight: 400, lead: 1.1, color: C.text }, sm = canvas();
  const furn = ['(Daily Poster)', '(No. 080)', '(Monday 21 December)', '(The Guardian)'], s1 = balance(C.sublines[0], { ...tx, minW: 200, maxW: 420, lines: [4, 4], strict: true });
  block(sm.g, furn, M + C.f[0] * GX32, M + C.f[1] * GY32, tx); block(sm.g, s1.lines, M + C.s[0] * GX32, M + C.s[1] * GY32, tx);
  draw(g, sm); snap('text-small', out); snapLines(tint(head, C.type), R);
  printAll(g, C, { style: 'screen', seed: 8062, wear: 0.15, spread: 0.25 });
  printHead(g, head, C.type, C.finish, { bg: C.bg, seed: 8063 }); snap('printed', out);
  stock(g, C.stock, 8064); snap('final', out);
  return out;
};
