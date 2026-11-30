// No. 059 · Concept (moving) 3 · "Patience / beneath our feet" · Familjen Grotesk Medium, sentence case, BOTH LINES RUN UP AND DOWN
// THE SIDE EDGES: "Patience" rotated up the left edge from the bottom margin, "beneath our feet" rotated down the right
// edge, top margin to bottom margin (the widest line edge to edge, vertically). Small type in Newsreader along the
// top margin between them. Revised after Ben's notes (Round 40).
// Story: a quiet stone on a Surrey hilltop records Darwin's patient study of what earthworms do under the ground.
// Everyday thing: looking down at the soil through a magnifying glass.
// Visual idea (magnifying glass + worms = patient observation): the sheet is the ground seen from above, the dirt
//   thresholded full bleed; the brief's brass magnifying glass lies on it, and only through its glass do you see what
//   is down there: real worms, close up. The glass's rim is the one lime.
// Image: design-06 (dirt with small holes) thresholded; object-3 (the magnifying glass) smooth toned; ref-10 (worms in
//   soil, the day's reference photo) thresholded in two tones inside the glass only. No drawn worms.
// Finish and paper: machine-letterpress on rough: a heavier, field-notebook print on a toothy sheet.
// Moving: the lens searches. At rest (the still) it holds over the worms; then it drifts in a slow loop over the
//   ground, the worms sliding past under the glass, and comes back to rest.
// Mood check: curious and calm; the worms are only seen with care, through the glass.
// Render: FRAMES=48 K=1 node render.mjs posters/<name>.js, then python3 motion.py <name>. Seeds reset every frame.
const SETUP = async (C) => {
  const D = 'Familjen Grotesk', T = 'Newsreader';
  await fonts([`500 100px "${D}"`, `400 16px "${T}"`]);
  const dirt = await media('media/2026-11-30/design-06-2160.jpg');
  const mag = trim(await media('media/2026-11-30/object-3.png'));
  const worms = await img('/experiments/claude-posters/refs/2026-11-30/ref-10.jpg');
  seed(5931);
  const HS = inkSafe(['Patience', 'beneath our feet'], { font: D, weight: 500, size: 160, gap: 16, minGap: 8, word: 0.24 }, H - 2 * M, { preset: 'letterpress', wear: 0.4, spread: 0.4 });
  const [a, b] = HS.lines, head = canvas();
  // rotated: "Patience" reads upwards on the left edge (its cap tops on the left margin, its start on the bottom margin),
  // "beneath our feet" reads downwards on the right edge (its ascenders on the right margin, top margin to bottom margin)
  const R = [place(head, a, { cx: M + a.box.h / 2, cy: H - M - a.box.w / 2, rot: -Math.PI / 2 }), place(head, b, { cx: W - M - b.box.h / 2, cy: H / 2, rot: Math.PI / 2 })];
  const RR = [{ x: M, y: H - M - a.box.w, w: a.box.h, h: a.box.w }, { x: W - M - b.box.h, y: M, w: b.box.h, h: b.box.w }];
  // the ground: the dirt thresholded full bleed
  const dsrc = canvas(); cover(dsrc.g, dirt, { x: 0, y: 0, w: W, h: H }, { crop: [0.1, 0.05, 0.8, 0.9] });
  const DL = levels(dsrc, 0.03, 0.97), crumbs = lumMask(DL, pct(DL, 0.55), { blur: 0.6 });
  // seen through the glass: the worms photo, toned smooth
  const wsrc = canvas(); cover(wsrc.g, worms, { x: -60, y: 60, w: 1200, h: 1000 });
  const WL = levels(wsrc, 0.02, 0.98), wTone = canvas();   // thresholded in two tones (the worms' legs drop out)
  wTone.g.fillStyle = C.worm[0]; wTone.g.fillRect(0, 0, W, H);
  draw(wTone.g, tint(lumMask(WL, pct(WL, 0.4), { blur: 1.6 }), C.worm[1])); draw(wTone.g, tint(lumMask(WL, pct(WL, 0.66), { blur: 1.8 }), C.worm[2]));
  // the magnifying glass: its glass found by colour (bluish), filled row by row (the lens is convex)
  const mc = document.createElement('canvas'); mc.width = mag.width; mc.height = mag.height; const mg = mc.getContext('2d'); mg.drawImage(mag, 0, 0);
  const md = mg.getImageData(0, 0, mc.width, mc.height), gl = document.createElement('canvas'); gl.width = mc.width; gl.height = mc.height;
  const gid = gl.getContext('2d').createImageData(mc.width, mc.height); let gx = 0, gyy = 0, gn = 0, gx0 = 1e9, gx1 = -1;
  for (let y = 0; y < mc.height * 0.5; y++) {
    let x0 = -1, x1 = -1;
    for (let x = 0; x < mc.width; x++) { const i = (y * mc.width + x) * 4; if (md.data[i + 3] > 10 && md.data[i + 2] > md.data[i] + 8) { if (x0 < 0) x0 = x; x1 = x; } }
    if (x1 - x0 > 4) for (let x = x0; x <= x1; x++) { const i = (y * mc.width + x) * 4; gid.data[i] = gid.data[i + 1] = gid.data[i + 2] = gid.data[i + 3] = 255; gx += x; gyy += y; gn++; if (x < gx0) gx0 = x; if (x > gx1) gx1 = x; }
  }
  // the glass as a clean ellipse fitted to those pixels (a filled ellipse has variance a²/4 along each axis)
  const gcx = gx / gn, gcy = gyy / gn; let sxx = 0, syy = 0, sxy = 0;
  for (let p = 0; p < mc.width * mc.height; p++) if (gid.data[p * 4 + 3]) { const dx = p % mc.width - gcx, dy = ((p / mc.width) | 0) - gcy; sxx += dx * dx; syy += dy * dy; sxy += dx * dy; }
  sxx /= gn; syy /= gn; sxy /= gn;
  const tr = (sxx + syy) / 2, df = Math.sqrt(((sxx - syy) / 2) ** 2 + sxy * sxy), th = 0.5 * Math.atan2(2 * sxy, sxx - syy);
  const eg = gl.getContext('2d'); eg.fillStyle = '#fff'; eg.beginPath(); eg.ellipse(gcx, gcy, 2 * Math.sqrt(tr + df) * 1.03, 2 * Math.sqrt(tr - df) * 1.03, th, 0, 7); eg.fill();
  const sc = 470 / (gx1 - gx0), rot = -0.42;
  const put = (src, x, y) => { const c = canvas(); c.g.save(); c.g.translate(x, y); c.g.rotate(rot); c.g.scale(sc, sc); c.g.translate(-gcx, -gcy); c.g.drawImage(src, 0, 0); c.g.restore(); return c; };
  const t0 = { font: T, size: 16, weight: 400, lead: 1.1, color: C.text };
  const sub = balance('On a Surrey hilltop, one overlooked stone still marks a great naturalist’s study of the humblest creatures.', { ...t0, minW: 200, maxW: COL * 2.9, lines: [4, 4], strict: true });
  // small type along the top margin: furniture from the column-2 line, subline ending on the column-6 line
  const fx = M + COL * 2, sxR = M + COL * 6, blockH = 16 * 1.1 * 3 + 11;
  const small = canvas();
  block(small.g, ['(Daily Poster)', '(No. 059)', '(Monday 30 November)', '(BBC News)'], fx, M, { ...t0, color: '#fff' });
  block(small.g, sub.lines, sxR, M, { ...t0, color: '#fff', align: 'right' });

  return async (t) => {
    seed(5931);
    const k = smooth(0.54, 0.98, t), ang = k * Math.PI * 2;   // rests, then one slow loop over the ground
    const lx = 520 + Math.sin(ang) * 150, ly = 720 - (1 - Math.cos(ang)) * 110;
    const out = canvas(), g = out.g;
    g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
    snap('bg', out);
    if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, dsrc); snap('step-thr-1', p); const q = canvas(); draw(q.g, out); draw(q.g, tone(DL, [C.bg, C.soilInk])); snap('step-thr-2', q); }
    draw(g, tint(crumbs, C.soilInk));
    snap('step-thr-3', out);
    draw(g, tint(small, C.text));
    snap('text-small', out);
    const frame = put(mag, lx, ly), glass = put(gl, lx, ly), fM = cut(lumMask(frame, 0, { soft: 0.001 }), glass);
    const rim = cut(alphaThr(blurred(glass, 14), 0.12), glass);
    if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, frame); snap('place-lens', p); }
    draw(g, inter(wTone, glass));
    draw(g, inter(tone(levels(frame, 0.02, 0.98), C.lens), fM));
    draw(g, tint(inter(rim, fM), C.hl));
    snap('step-tone-1', out);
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
