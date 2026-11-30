// No. 059 · Concept (moving) 1 · "A slow proof / in stone" · Newsreader Medium, sentence case, interlocked, ONE BLOCK ON THE TOP
// MARGIN ranged left, the stone hanging below it. Small type in Newsreader. Moving day (style day 3).
// Story: a stone on Leith Hill in Surrey helped Darwin show how earthworms slowly bury things by moving the soil.
// Everyday thing: a big stone lying in a field, half sunk into the ground, and the worms you turn up when you dig.
// Visual idea (stone + worms = the slow proof): the brief's boulder sits on a hard ground line on the row-5 line,
//   smooth and real above it; below the line the sheet is a cross-section of the soil: the dirt thresholded, worms
//   drawn through it, one lime worm right under the stone doing the work, and the stone's buried part only a dotted
//   outline, the way Darwin's trench showed how far it had gone down.
// Image: object-1 (the brief's mossy boulder) smooth toned; design-06 (dirt with small holes: worm burrows)
//   thresholded as the soil; the worms drawn as the subject (no usable earthworm photo in the brief).
// Finish and paper: letterpress on uncoated: pressed into the sheet like letters cut in stone; a calm, natural-history print.
// Moving: the stone sinks. The poster rests with the stone sunk (the still); then it lifts back to the surface
//   quickly, as if the time-lapse were rewound, and settles slowly back down into the soil.
// Mood check: quiet, patient, a little wry; the lime worm is the punchline, not a threat.
// Render: FRAMES=48 K=1 node render.mjs posters/<name>.js, then python3 motion.py <name>. Seeds reset every frame.
// A drawn earthworm (the subject, Round 39: a smooth segmented tube with its saddle, the clitellum, a third along):
// wormMasks(pts, r) → { body, saddle, rings, hi } masks. pts run head first; the path is a Catmull-Rom curve
// through them, sampled evenly by length. The head is round, the tail tapers to a blunt point.
function wormPath(pts, step = 2) {
  const P = [pts[0], ...pts, pts[pts.length - 1]], raw = [];
  for (let i = 1; i < P.length - 2; i++) for (let k = 0; k < 40; k++) {
    const t = k / 40, [p0, p1, p2, p3] = [P[i - 1], P[i], P[i + 1], P[i + 2]], t2 = t * t, t3 = t2 * t;
    const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
    raw.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
  }
  raw.push(pts[pts.length - 1]);
  const out = [raw[0]]; let acc = 0;
  for (let i = 1; i < raw.length; i++) { const d = Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1]); acc += d; if (acc >= step) { out.push(raw[i]); acc = 0; } }
  return out.map((p, i) => { const a = out[Math.max(0, i - 2)], b = out[Math.min(out.length - 1, i + 2)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return { x: p[0], y: p[1], tx: dx / l, ty: dy / l }; });
}
function wormMasks(pts, r, { saddle = [0.24, 0.34], ringGap = 0.95, ringW = 0.07 } = {}) {
  const path = wormPath(pts), n = path.length;
  const rad = (s) => r * Math.min(1, 0.62 + s * 9) * (0.38 + 0.62 * smooth(0, 0.5, 1 - s)) * (s > saddle[0] && s < saddle[1] ? 1.12 : 1);
  const body = canvas(), sad = canvas(), rings = canvas(), hi = canvas();
  [body, sad, hi].forEach((c) => { c.g.fillStyle = '#fff'; });
  path.forEach((p, i) => {
    const s = i / (n - 1), rr = rad(s);
    body.g.beginPath(); body.g.arc(p.x, p.y, rr, 0, 7); body.g.fill();
    if (s > saddle[0] && s < saddle[1] && i < n - 1) {   // the saddle: a band across the body with square ends
      const q = path[i + 1], R2 = r * 2, a1 = [-p.ty, p.tx], a2 = [-q.ty, q.tx];
      sad.g.beginPath(); sad.g.moveTo(p.x + a1[0] * R2, p.y + a1[1] * R2); sad.g.lineTo(q.x + a2[0] * R2, q.y + a2[1] * R2); sad.g.lineTo(q.x - a2[0] * R2, q.y - a2[1] * R2); sad.g.lineTo(p.x - a1[0] * R2, p.y - a1[1] * R2); sad.g.closePath(); sad.g.fill();
    }
    let nx = -p.ty, ny = p.tx; if (ny > 0) { nx = -nx; ny = -ny; }   // the upper side catches the light
    hi.g.beginPath(); hi.g.arc(p.x + nx * rr * 0.42, p.y + ny * rr * 0.42, rr * 0.2, 0, 7); hi.g.fill();
  });
  rings.g.strokeStyle = '#fff'; rings.g.lineWidth = Math.max(2, r * ringW); rings.g.lineCap = 'butt';
  for (let i = Math.round(r * 0.35); i < n - 4; i += Math.max(3, Math.round(r * ringGap / 2))) {
    const p = path[i], rr = rad(i / (n - 1)) * 1.3, nx = -p.ty, ny = p.tx;
    rings.g.beginPath(); rings.g.moveTo(p.x - nx * rr, p.y - ny * rr); rings.g.quadraticCurveTo(p.x + p.tx * rr * 0.25, p.y + p.ty * rr * 0.25, p.x + nx * rr, p.y + ny * rr); rings.g.stroke();
  }
  const saddleM = inter(sad, body);
  return { body, saddle: saddleM, rings: inter(cut(rings, saddleM), body), hi: cut(inter(hi, body), saddleM) };
}
const SETUP = async (C) => {
  const D = 'Newsreader', T = 'Newsreader';
  await fonts([`500 100px "${D}"`, `400 16px "${T}"`]);
  const stone = trim(await media('media/2026-11-30/object-1.png'));
  const dirt = await media('media/2026-11-30/design-06-2160.jpg');
  seed(5911);
  const HS = inkSafe(['A slow proof', 'in stone'], { font: D, weight: 500, size: 200, gap: 22, minGap: 10, word: 0.24 }, W - 2 * M, { preset: 'letterpress', wear: 0.1, spread: 0.12 });
  const head = canvas(), R = pinInterlock(head, HS.lines, ['L', 'L'], 2, 8);
  const gy = M + ROW * 5;                                     // the ground: the row-5 line
  const sw = COL * 6.2, sh = sw * stone.height / stone.width, sx = W / 2 - sw / 2 + COL * 0.5;
  const sunk = 0.3, up = 0.04;                                // how much of the stone is under the ground
  // the soil: the dirt photo thresholded below the ground line
  const soilR = { x: 0, y: gy, w: W, h: H - gy };
  const src = canvas(); cover(src.g, dirt, soilR, { crop: [0.1, 0.25, 0.8, 0.75] });
  const L = levels(src, 0.03, 0.97);
  const crumbs = inter(lumMask(L, pct(L, 0.6), { blur: 0.6 }), rectMask(soilR));
  // the worms in the soil (head first), the lime one right under the stone
  const worms = [
    [[[-40, gy + 250], [110, gy + 210], [230, gy + 300], [300, gy + 420]], 18],
    [[[1120, gy + 420], [960, gy + 470], [860, gy + 400], [740, gy + 470], [660, gy + 430]], 17],
    [[[80, gy + 520], [210, gy + 470], [330, gy + 530], [470, gy + 500]], 15],
    [[[960, gy + 150], [1010, gy + 260], [940, gy + 330], [1000, gy + 400]], 15],
  ].map(([p, r]) => wormMasks(p, r));
  const limeW = wormMasks([[sx + sw * 0.28, gy + 300], [sx + sw * 0.4, gy + 262], [sx + sw * 0.52, gy + 296], [sx + sw * 0.66, gy + 252]], 18);
  const t0 = { font: T, size: 16, weight: 400, lead: 1.1, color: C.text };
  const sub = balance('A hidden stone on Leith Hill in Surrey helped Charles Darwin prove his theory about earthworms.', { ...t0, minW: 200, maxW: COL * 3.2, lines: [4, 4], strict: true });
  const yT = M + ROW * 2;                                     // small type: cap heights on the row-2 line

  return async (t) => {
    seed(5911);
    // how far the stone has sunk this frame: rests sunk (the still), lifts back quickly, settles slowly
    const k = t < 0.56 ? 1 : t < 0.66 ? 1 - smooth(0.56, 0.66, t) : smooth(0.68, 1, t);
    const sy = gy - sh * (1 - (up + (sunk - up) * k));
    const out = canvas(), g = out.g;
    g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
    snap('bg', out);
    g.fillStyle = C.soil; g.fillRect(soilR.x, soilR.y, soilR.w, soilR.h);
    snap('shape-soil', out);
    if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, src); snap('place-dirt', p); const q = canvas(); draw(q.g, out); draw(q.g, inter(tone(L, [C.soil, C.text]), rectMask(soilR))); snap('step-thr-1', q); }
    draw(g, tint(crumbs, C.soilInk));
    snap('step-thr-2', out);
    for (const wm of worms) { draw(g, tint(wm.body, C.worm)); draw(g, tint(wm.saddle, C.saddle)); draw(g, tint(wm.rings, C.ring)); }
    snap('place-worms', out);
    // the stone: smooth toned above the ground, its buried part a dotted outline
    const sc = canvas(); sc.g.drawImage(stone, sx, sy, sw, sh);
    const sM = lumMask(sc, 0, { soft: 0.001 }), above = rectMask({ x: 0, y: 0, w: W, h: gy });
    const upM = inter(sM, above), toned = inter(tone(levels(sc, 0.02, 0.98), C.tones), upM);
    if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, inter(sc, above)); snap('place-stone', p); }
    draw(g, toned);
    snap('step-tone-1', out);
    // the dotted outline of the buried part, traced round the stone's edge below the line
    const dots = canvas(), w2 = sM.width, h2 = sM.height, dd = sM.getContext('2d').getImageData(0, 0, w2, h2).data;
    const pts = [];
    for (let x = 0; x < w2; x += 2) { let y1 = -1; for (let y = h2 - 1; y >= Math.round(gy * K); y--) if (dd[(y * w2 + x) * 4 + 3] > 127) { y1 = y; break; } if (y1 > 0) pts.push([x / K, y1 / K]); }
    dots.g.fillStyle = '#fff'; let acc = 999;
    for (let i = 1; i < pts.length; i++) { acc += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (acc >= 14) { dots.g.fillRect(pts[i][0] - 2, pts[i][1] - 2, 4, 4); acc = 0; } }
    const buried = inter(sM, rectMask(soilR));
    draw(g, tint(buried, C.soil)); draw(g, tint(dots, C.text));
    snap('place-outline', out);
    draw(g, tint(limeW.body, C.hl)); draw(g, tint(limeW.saddle, C.hlSaddle)); draw(g, tint(limeW.rings, C.soil));
    snap('place-lime', out);
    block(g, ['(Daily Poster)', '(No. 059)', '(Monday 30 November)', '(BBC News)'], M, yT, t0);
    snap('text-furniture', out);
    block(g, sub.lines, W - M, yT, { ...t0, align: 'right' });
    snap('text-sub', out);
    snapLines(tint(head, C.type), R);
    const pr = (gg, kk) => {
      printAll(gg, C, { seed: 591, shapes: [upM], wear: 0.3 * kk, spread: Math.min(0.85, 0.5 * kk) });
      printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: 91, wear: HS.ink.wear * kk, spread: Math.min(0.85, HS.ink.spread * kk) });
    };
    inkTrials(out, pr);
    pr(g, 1);
    snap('printed', out);
    stock(g, C.stock, 591);
    snap('final', out);
    return out;
  };
};
window.MOTION = async () => SETUP(__CW__);
