// No. 080 · Concept 5 · "Once upon / a townscape" · MOODBOARD-LED (Ben, 21 Dec)
// grid: 32
// Pin: a photo cut into strips and rebuilt like a brick wall, tight at the foot, tilting and drifting apart as it rises
//   (https://www.pinterest.com/pin/450219294023875043/).
// Composition: A photograph of a brick terrace, coarse and grainy in one dark ink, cut into real brick courses on the 32
//   grid with thin paper joints. At the foot the wall is whole; from the roofline up the bricks tilt, slip and float off
//   into the bare paper. A few bricks are flat red and one is lime. The headline is set huge and packed over the top,
//   the loose bricks passing in front of it.
// Idea: the town is coming apart brick by brick, or being put back together from old pictures.
// Image: design-04 (a brick terrace), cropped to wall and chimneys and too coarse to show its modern fittings.
// Type: PP Agrandir Tight Black, sentence case. Finish and paper: copy on photocopy.
window.POSTER = async () => {
  const C = __CW__;
  seed(8051);
  const D = 'PPAgrandir-TightBlack', T = 'PPAgrandir-Bold';
  await fonts([`100px "${D}"`, `16px "${T}"`]);
  const pic = await media('media/2026-12-21/design-04-2160.jpg');
  const out = canvas(), g = out.g; g.fillStyle = C.bg; g.fillRect(0, 0, W, H); snap('bg', out);
  const [x, y, w] = C.crop, top = C.top, s = canvas(); s.g.imageSmoothingQuality = 'high'; s.g.drawImage(pic, x, y, w, w * (H - top) / W, 0, top, W, H - top);
  const ink = tint(stipple(s, C.cell ?? 1.4, C.gam ?? 1.0, C.lo ?? 0.1, C.hi ?? 0.75, 85), C.ink);
  const HS = inkSafe(['Once upon', 'a townscape'], { font: D, weight: 400, size: 200, gap: 14, minGap: 7, word: 0.2 }, W - 2 * M, { finish: 'crisp', preset: 'clean', wear: 0.1, spread: 0.1 });
  const head = canvas(), R = pinInterlock(head, HS.lines, ['L', 'L'], 2, 8);
  // bricks: courses one row tall, bond staggered by half a brick; looseness grows upwards from C.solid
  const rh = GY32, bw = GX32 * 5, bricks = [];
  for (let r = Math.floor((top - M) / rh); r < 33; r++) for (let k = -1; k < 8; k++) {
    const yy = M + r * rh, xx = M - GX32 * 0.5 + k * bw - (r % 2 ? bw / 2 : 0), t = clamp((C.solid - yy) / (C.solid - top));   // 0 in the wall, 1 at the very top
    const e = t * t; if (rand() < e * 0.62) continue;
    bricks.push({ xx, yy, t, dx: (rand() - 0.5) * 90 * e, dy: -rand() * C.lift * e, a: (rand() - 0.5) * 0.9 * e, c: rand() < 0.05 + 0.1 * t ? C.flat : null });
  }
  // bricks laid over the photo's satellite dishes are flat; none float over the small type
  const px = (q) => [(q[0] - x) * W / w, (q[1] - y) * W / w + top];
  (C.dishes || []).map(px).forEach(([a, b]) => bricks.forEach((q) => { if (q.t === 0 && a + 34 > q.xx && a - 34 < q.xx + bw && b + 34 > q.yy && b - 34 < q.yy + rh) q.c = C.flat; }));
  const yT = M + C.smallRow * GY32, T2 = [[M, 190], [M + 20 * GX32, 270]];
  for (let i = bricks.length - 1; i >= 0; i--) { const q = bricks[i], a = q.xx + q.dx, b = q.yy + q.dy; if (q.t > 0 && T2.some(([p, l]) => a < p + l + 14 && a + bw > p - 14 && b < yT + 80 && b + rh > yT - 26)) bricks.splice(i, 1); }
  const loose = bricks.filter((b) => b.t > 0.35 && b.xx > 200 && b.xx < 800); if (loose.length) loose[Math.floor(loose.length * 0.55)].c = C.hl;
  const wall = canvas(), front = canvas();
  bricks.forEach((b) => { const q = (b.t > 0.55 ? front : wall).g, j = 2.2; q.save(); q.translate(b.xx + bw / 2 + b.dx, b.yy + rh / 2 + b.dy); q.rotate(b.a); q.beginPath(); q.rect(-bw / 2 + j, -rh / 2 + j, bw - 2 * j, rh - 2 * j); q.clip(); q.fillStyle = b.c || C.brick; q.fillRect(-bw, -rh, 2 * bw, 2 * rh); if (!b.c) q.drawImage(ink, -(b.xx + bw / 2), -(b.yy + rh / 2), W, H); q.restore(); });
  draw(g, wall); snap('place-wall', out); const base = canvas(); draw(base.g, out);
  draw(g, tint(head, C.type)); draw(g, front);
  const tx = { font: T, size: 16, weight: 400, lead: 1.1, color: C.text };
  const furn = ['(Daily Poster)', '(No. 080)', '(Monday 21 December)', '(The Guardian)'], s1 = balance(C.sublines[0], { ...tx, minW: 200, maxW: 420, lines: [4, 4], strict: true });
  const sm = canvas(); block(sm.g, furn, M, yT, tx); block(sm.g, s1.lines, M + 20 * GX32, yT, tx);
  { const p = canvas(); draw(p.g, base); draw(p.g, sm); snap('text-small', p); }
  snapLines(tint(head, C.type), R);
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H); draw(g, wall);
  printHead(g, head, C.type, C.finish, { bg: C.bg, seed: 8053 }); draw(g, front); draw(g, sm);
  snap('printed', out);
  stock(g, C.stock, 8054); if (C.crease !== false) crease(g); snap('final', out);
  return out;
};
