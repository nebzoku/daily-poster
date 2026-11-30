// No. 059 · Concept (moving) 3 · "Patience / beneath our feet" · Familjen Grotesk Medium, sentence case, interlocked and centred
// IN THE MIDDLE BAND: "Patience" stands on the ground line (row 4), "beneath our feet" hangs just under it, in the
// soil; the image owns the top (the hill) and the bottom (the ground). Small type in Newsreader.
// Story: a quiet stone on a Surrey hilltop records Darwin's patient study of what earthworms do under the ground.
// Everyday thing: a magnifying glass held over the ground, and the worm you only see when you look closely.
// Visual idea (magnifying glass + worm = patient observation): above the line, Leith Hill's heather as big palette
//   pixels, the view everyone walks past; below it the soil, thresholded. The brief's brass magnifying glass lies on
//   the soil and, inside its lens only, the ground is seen up close and smooth: a big earthworm, rings, saddle (the
//   lime) and all. Outside the lens there is just dirt.
// Image: design-01 (heather hillside) pixelated, design-06 (dirt with small holes) thresholded outside the lens and
//   smooth toned inside it, object-3 (the brief's magnifying glass) smooth toned; the worm drawn (the subject).
// Finish and paper: machine-letterpress on rough: a heavier, field-notebook print on a toothy sheet.
// Moving: the lens slides. At rest (the still) it holds over the worm's head and saddle; then it glides left along
//   the ground, the worm's body passing under the glass down to its tail, and glides back.
// Mood check: curious and calm, a Sunday-walk feeling; nothing creepy, the worm is seen with care.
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
  await fonts([`500 100px "${D}"`, `400 16px "${T}"`]);
  const hill = await media('media/2026-11-30/design-01-2160.jpg');
  const dirt = await media('media/2026-11-30/design-06-2160.jpg');
  const mag = trim(await media('media/2026-11-30/object-3.png'));
  seed(5931);
  const HS = inkSafe(['Patience', 'beneath our feet'], { font: D, weight: 500, size: 160, gap: 16, minGap: 8, word: 0.24 }, W - 2 * M, { preset: 'letterpress', wear: 0.4, spread: 0.4 });
  const [a, b] = HS.lines, base = (q) => q.base - q.box.y;
  const gy = M + ROW * 4;                                      // the ground line: "Patience" stands on it
  const pitch = interlockPitch(a, 'C', b, 'C', 10);
  const head = canvas(), R = [place(head, a, { cx: W / 2, top: gy - base(a) }), place(head, b, { cx: W / 2, top: gy + pitch - base(b) })];
  // the hill: row 1 to the ground line, big pixels in rows of a quarter of a grid row
  const hillR = { x: 0, y: M + ROW, w: W, h: gy - M - ROW }, cellS = ROW / 4;
  const hsrc = canvas(); cover(hsrc.g, hill, { x: 0, y: 0, w: W, h: hillR.h }, { crop: [0.0, 0.38, 1, 0.62] });
  const hlev = C.hillLevels ? levels(hsrc, 0.03, 0.97) : hsrc, hpix = canvas(); offset(hpix.g, pixelate(hlev, cellS, C.heath), 0, hillR.y); const hillPix = inter(hpix, rectMask(hillR));
  // the soil: below the ground line, thresholded
  const soilR = { x: 0, y: gy, w: W, h: H - gy };
  const dsrc = canvas(); cover(dsrc.g, dirt, soilR, { crop: [0.05, 0.1, 0.9, 0.85] });
  const DL = levels(dsrc, 0.03, 0.97), crumbs = inter(lumMask(DL, pct(DL, 0.58), { blur: 0.6 }), rectMask(soilR));
  // seen through the lens: the same soil, closer and smooth, with a big worm in it
  const zsrc = canvas(); cover(zsrc.g, dirt, soilR, { crop: [0.3, 0.35, 0.4, 0.4] });
  const zoomSoil = inter(tone(levels(zsrc, 0.02, 0.98), C.zoom), rectMask(soilR));
  const wm = wormMasks([[790, 1150], [700, 1205], [600, 1170], [500, 1230], [380, 1195], [250, 1250], [100, 1205], [-120, 1260]], 46, { saddle: [0.15, 0.21], ringGap: 0.6, ringW: 0.12 });
  const wEdge = wormMasks([[790, 1150], [700, 1205], [600, 1170], [500, 1230], [380, 1195], [250, 1250], [100, 1205], [-120, 1260]], 51, { saddle: [0.15, 0.21] });
  const zoom = canvas(); draw(zoom.g, zoomSoil);
  draw(zoom.g, tint(wEdge.body, C.zoom[0])); draw(zoom.g, tint(wm.body, C.worm[1])); draw(zoom.g, tint(blurred(wm.hi, 8), C.worm[2]));
  draw(zoom.g, tint(wm.rings, C.worm[0])); draw(zoom.g, tint(wm.saddle, C.hl));
  // the magnifying glass: its glass found by colour (bluish), filled row by row (the lens is convex)
  const mc = document.createElement('canvas'); mc.width = mag.width; mc.height = mag.height; const mg = mc.getContext('2d'); mg.drawImage(mag, 0, 0);
  const md = mg.getImageData(0, 0, mc.width, mc.height), gl = document.createElement('canvas'); gl.width = mc.width; gl.height = mc.height;
  const gid = gl.getContext('2d').createImageData(mc.width, mc.height); let gx = 0, gyy = 0, gn = 0, gx0 = 1e9, gx1 = -1;
  for (let y = 0; y < mc.height * 0.5; y++) {
    let x0 = -1, x1 = -1;
    for (let x = 0; x < mc.width; x++) { const i = (y * mc.width + x) * 4; if (md.data[i + 3] > 10 && md.data[i + 2] > md.data[i] + 8) { if (x0 < 0) x0 = x; x1 = x; } }
    if (x1 - x0 > 4) for (let x = x0; x <= x1; x++) { const i = (y * mc.width + x) * 4; gid.data[i] = gid.data[i + 1] = gid.data[i + 2] = gid.data[i + 3] = 255; gx += x; gyy += y; gn++; if (x < gx0) gx0 = x; if (x > gx1) gx1 = x; }
  }
  gl.getContext('2d').putImageData(gid, 0, 0);
  const gcx = gx / gn, gcy = gyy / gn, sc = 330 / (gx1 - gx0), rot = -0.5, ly = 1196;
  const put = (src, x) => { const c = canvas(); c.g.save(); c.g.translate(x, ly); c.g.rotate(rot); c.g.scale(sc, sc); c.g.translate(-gcx, -gcy); c.g.drawImage(src, 0, 0); c.g.restore(); return c; };
  const t0 = { font: T, size: 16, weight: 400, lead: 1.1, color: C.text };
  const sub = balance('On a Surrey hilltop, one overlooked stone still marks a great naturalist’s study of the humblest creatures.', { ...t0, minW: 200, maxW: COL * 3.4, lines: [4, 4], strict: true });

  return async (t) => {
    seed(5931);
    const lx = 700 - 380 * (smooth(0.56, 0.78, t) - smooth(0.78, 1, t));   // rests, glides left, glides back
    const out = canvas(), g = out.g;
    g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
    snap('bg', out);
    if (CAPTURE) { const q = canvas(); draw(q.g, out); clip(q.g, hillR, () => offset(q.g, hsrc, 0, hillR.y)); snap('place-hill', q); }
    if (CAPTURE) for (const [n, f] of [[1, 0.25], [2, 2], [3, 0.5]]) { const p = canvas(); draw(p.g, out); const hp = canvas(); offset(hp.g, pixelate(hlev, cellS * f, C.heath), 0, hillR.y); draw(p.g, inter(hp, rectMask(hillR))); snap(`step-pix-${n}`, p); }
    draw(g, hillPix);
    snap('step-pix-4', out);
    g.fillStyle = C.soil; g.fillRect(soilR.x, soilR.y, soilR.w, soilR.h);
    snap('shape-soil', out);
    if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, dsrc); snap('step-thr-1', p); const q = canvas(); draw(q.g, out); draw(q.g, inter(tone(DL, [C.soil, C.soilInk]), rectMask(soilR))); snap('step-thr-2', q); }
    draw(g, tint(crumbs, C.soilInk));
    snap('step-thr-3', out);
    const frame = put(mag, lx), glass = put(gl, lx), fM = cut(lumMask(frame, 0, { soft: 0.001 }), glass);
    if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, frame); snap('place-lens', p); }
    draw(g, inter(zoom, glass));
    draw(g, inter(tone(levels(frame, 0.02, 0.98), C.lens), fM));
    snap('step-tone-1', out);
    block(g, ['(Daily Poster)', '(No. 059)', '(Monday 30 November)', '(BBC News)'], M, M, t0);
    snap('text-furniture', out);
    block(g, sub.lines, W - M, M, { ...t0, align: 'right' });
    snap('text-sub', out);
    snapLines(tint(head, C.type), R);
    const pr = (gg, kk) => {
      printAll(gg, C, { seed: 593, shapes: [fM, glass], wear: 0.4 * kk, spread: Math.min(0.85, 0.5 * kk) });
      printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: 93, wear: HS.ink.wear * kk, spread: Math.min(0.85, HS.ink.spread * kk) });
    };
    inkTrials(out, pr);
    pr(g, 1);
    snap('printed', out);
    stock(g, C.stock, 593);
    snap('final', out);
    return out;
  };
};
window.MOTION = async () => SETUP(__CW__);
