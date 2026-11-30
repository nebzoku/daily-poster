// No. 059 · Concept (moving) 2 · "WORMS MOVED / THE EARTH" · Familjen Grotesk Bold, all caps, SPLIT TOP AND BOTTOM with the
// four words pushed into the four corners (spreadWords), one line on each margin. Small type in Newsreader.
// Story: Darwin used a stone on Leith Hill to show that earthworms, over years, carry the soil up and bury what lies on it.
// Everyday thing: an earthworm, pink and ringed, the thing everyone has picked up off a wet path.
// Visual idea (worm + the earth's layers = worms moved the earth): one giant worm curls across the middle of the sheet,
//   drawn as a line screen: the whole band (soil and worm) is horizontal bars, thick where it is light (the worm), thin
//   where it is dark (the soil), so the worm is made of the strata it moves. Its saddle is the only lime.
// Image: design-06 (the brief's dirt with small holes) as the soil under the screen; the worm drawn (the subject; the
//   brief has no usable earthworm photo), shaded as a tube with its rings and saddle.
// Finish and paper: machine-riso on newsprint: earthy, rough and direct, like a cheap field-guide plate.
// Moving: the bars climb. At rest (the still) the screen holds; then every bar rises through the worm and the soil,
//   eight lines up, the earth being carried up through the worm, and lands back exactly where it started.
// Mood check: bold and cheerful, a bit of a shout for a humble creature; the lime saddle keeps it warm, not creepy.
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
  const D = 'Familjen Grotesk', T = 'Newsreader';
  await fonts([`700 100px "${D}"`, `400 16px "${T}"`]);
  const dirt = await media('media/2026-11-30/design-06-2160.jpg');
  seed(5921);
  const HS = inkSafe(['WORMS MOVED', 'THE EARTH'], { font: D, weight: 700, size: 160, gap: 14, minGap: 8, word: 0.24 }, W - 2 * M, { preset: 'riso', wear: 0.4, spread: 0.5 });
  const lines = spreadWords(HS.lines, W - 2 * M, { maxShort: 0.4 });
  const head = canvas(), R = pinBlocks(head, lines, ['L', 'L'], 1, 0.1);
  const band = { x: 0, y: M + ROW * 2, w: W, h: ROW * 5 };      // the screen: row 2 to row 7, edge to edge
  const P = 16;                                                // one bar every 16 px
  // the picture under the screen, in greys: dim soil, the worm light, its rings darker, a highlight along its back
  const pic = canvas();
  cover(pic.g, dirt, band, { crop: [0.05, 0.2, 0.9, 0.7] });
  const soilG = tone(levels(pic, 0.03, 0.97), ['#0A0A0A', '#5C5C5C']);
  const wp = [[980, 600], [800, 550], [600, 620], [440, 760], [420, 930], [560, 1060], [780, 1110], [920, 1240], [880, 1420]];
  const wm = wormMasks(wp, 72, { saddle: [0.11, 0.155], ringGap: 0.62, ringW: 0.2 }), edge = wormMasks(wp, 84, { saddle: [0.11, 0.155] });
  const grey = canvas(); draw(grey.g, soilG);
  draw(grey.g, tint(edge.body, '#151515')); draw(grey.g, tint(wm.body, '#C8C8C8')); draw(grey.g, tint(wm.saddle, '#E2E2E2'));
  draw(grey.g, tint(wm.rings, '#3A3A3A')); draw(grey.g, tint(blurred(wm.hi, 6), '#FFFFFF'));
  const gd = grey.g.getImageData(0, 0, grey.width, grey.height).data;
  // the line screen: each bar as thick as the picture is light there
  const screen = (phase) => {
    const c = canvas(), id = c.g.createImageData(c.width, c.height), d = id.data, w = c.width;
    const y0 = Math.round(band.y * K), y1 = Math.round((band.y + band.h) * K);
    for (let y = y0; y < y1; y++) {
      const u = (((y / K - band.y + phase) % P) + P) % P, dist = Math.abs(u - P / 2);
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4, l = gd[i] / 255, th = P * (0.1 + 0.7 * l) / 2;
        const a = clamp(th - dist + 0.5);
        if (a > 0) { d[i] = d[i + 1] = d[i + 2] = 255; d[i + 3] = a * 255; }
      }
    }
    c.g.putImageData(id, 0, 0); return c;
  };
  const t0 = { font: T, size: 16, weight: 400, lead: 1.1, color: C.text };
  const sub = balance('Darwin turned to quiet, patient observation of soil to understand what earthworms do to the ground.', { ...t0, minW: 200, maxW: COL * 3.2, lines: [4, 4], strict: true });
  const yT = M + ROW;                                          // small type: cap heights on the row-1 line

  return async (t) => {
    seed(5921);
    const phase = P * 8 * smooth(0.56, 1, t);                  // rests, then climbs eight bars and lands on the start
    const out = canvas(), g = out.g;
    g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
    snap('bg', out);
    if (CAPTURE) {
      const p = canvas(); draw(p.g, out); draw(p.g, pic); snap('place-dirt', p);
      const q = canvas(); draw(q.g, out); draw(q.g, inter(grey, rectMask(band))); snap('place-worm', q);
      for (const [n, pp] of [[1, 48], [2, 8], [3, 24]]) { const s = canvas(); draw(s.g, out); draw(s.g, tint(screenAt(pp), C.bars)); snap(`step-screen-${n}`, s); }
    }
    const sc = screen(phase), lime = inter(sc, wm.saddle);
    draw(g, tint(cut(sc, wm.saddle), C.bars)); draw(g, tint(lime, C.hl));
    snap('step-screen-4', out);
    block(g, ['(Daily Poster)', '(No. 059)', '(Monday 30 November)', '(BBC News)'], M, yT, t0);
    snap('text-furniture', out);
    block(g, sub.lines, W - M, yT, { ...t0, align: 'right' });
    snap('text-sub', out);
    snapLines(tint(head, C.type), R);
    const pr = (gg, kk) => {
      printAll(gg, C, { seed: 592, wear: 0.4 * kk, spread: Math.min(0.85, 0.45 * kk) });
      printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: 92, wear: HS.ink.wear * kk, spread: Math.min(0.85, HS.ink.spread * kk) });
    };
    inkTrials(out, pr);
    pr(g, 1);
    snap('printed', out);
    stock(g, C.stock, 592);
    snap('final', out);
    return out;
  };
  // the screen tried at other bar pitches, for the making-of reel only
  function screenAt(pp) {
    const c = canvas(), id = c.g.createImageData(c.width, c.height), d = id.data, w = c.width;
    for (let y = Math.round(band.y * K); y < Math.round((band.y + band.h) * K); y++) {
      const u = ((y / K - band.y) % pp + pp) % pp, dist = Math.abs(u - pp / 2);
      for (let x = 0; x < w; x++) { const i = (y * w + x) * 4, a = clamp(pp * (0.1 + 0.7 * gd[i] / 255) / 2 - dist + 0.5); if (a > 0) { d[i] = d[i + 1] = d[i + 2] = 255; d[i + 3] = a * 255; } }
    }
    c.g.putImageData(id, 0, 0); return c;
  }
};
window.MOTION = async () => SETUP(__CW__);
