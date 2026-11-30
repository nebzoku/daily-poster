// No. 059 · Concept (moving) 6 · "Patience / beneath our feet" · Newsreader Medium, sentence case, interlocked, ONE BLOCK CENTRED
// ON THE TOP MARGIN, the magnifying glass hanging below it on the centre line. Small type in Newsreader on the bottom
// margin either side of the handle. Round 41: the ground is a low-contrast pattern (tint on tint), so the sheet stays
// clean and the only full contrast is inside the glass.
// Story: a quiet stone on a Surrey hilltop records Darwin's patient study of what earthworms do under the ground.
// Everyday thing: holding a magnifying glass over the soil.
// Visual idea (magnifying glass + worms = patience): the dirt, barely there, dark on dark; the brief's brass
//   magnifying glass hangs from the headline; through its glass, and only there, the worms come up sharp and bright.
//   The glass's rim is the one lime.
// Image: design-06 (dirt with small holes) tint on tint; object-3 (the magnifying glass) smooth toned; ref-10 (worms in
//   soil, the day's reference photo) thresholded in two tones inside the glass. No drawn worms.
// Finish and paper: riso on uncoated: soft, slightly grainy, a field-guide print.
// Moving: a focus pull. At rest the worms are sharp; then the glass loses focus, the worms melting into blur, and finds
//   it again in a couple of searching steps, the way you do when you look closely.
// Mood check: hushed, curious, patient.
// Render: FRAMES=48 K=1 node render.mjs posters/<name>.js, then python3 motion.py <name>. Seeds reset every frame.
const SETUP = async (C) => {
  const D = 'Newsreader', T = 'Newsreader';
  await fonts([`500 100px "${D}"`, `400 16px "${T}"`]);
  const dirt = await media('media/2026-11-30/design-06-2160.jpg');
  const mag = trim(await media('media/2026-11-30/object-3.png'));
  const worms = await img('/experiments/claude-posters/refs/2026-11-30/ref-10.jpg');
  seed(5961);
  const HS = inkSafe(['Patience', 'beneath our feet'], { font: D, weight: 500, size: 160, gap: 20, minGap: 10, word: 0.24 }, W - 2 * M, { preset: 'riso', wear: 0.15, spread: 0.15 });
  const head = canvas(), R = pinInterlock(head, HS.lines, ['C', 'C'], 2, 8);
  // the ground, tint on tint
  const dsrc = canvas(); cover(dsrc.g, dirt, { x: 0, y: 0, w: W, h: H }, { crop: [0.1, 0.05, 0.8, 0.9] });
  const DL = levels(dsrc, 0.03, 0.97), crumbs = lumMask(DL, pct(DL, 0.5), { blur: 0.6 });
  // the glass: found by colour, then a clean ellipse fitted to it (moments)
  const mc = document.createElement('canvas'); mc.width = mag.width; mc.height = mag.height; mc.getContext('2d').drawImage(mag, 0, 0);
  const md = mc.getContext('2d').getImageData(0, 0, mc.width, mc.height).data, pts = [];
  for (let y = 0; y < mc.height * 0.5; y++) { let x0 = -1, x1 = -1; for (let x = 0; x < mc.width; x++) { const i = (y * mc.width + x) * 4; if (md[i + 3] > 10 && md[i + 2] > md[i] + 8) { if (x0 < 0) x0 = x; x1 = x; } } if (x1 - x0 > 4) for (let x = x0; x <= x1; x++) pts.push(x, y); }
  let gcx = 0, gcy = 0; const n = pts.length / 2; for (let i = 0; i < pts.length; i += 2) { gcx += pts[i]; gcy += pts[i + 1]; } gcx /= n; gcy /= n;
  let sxx = 0, syy = 0, sxy = 0; for (let i = 0; i < pts.length; i += 2) { const dx = pts[i] - gcx, dy = pts[i + 1] - gcy; sxx += dx * dx; syy += dy * dy; sxy += dx * dy; } sxx /= n; syy /= n; sxy /= n;
  const tr = (sxx + syy) / 2, df = Math.sqrt(((sxx - syy) / 2) ** 2 + sxy * sxy), th = 0.5 * Math.atan2(2 * sxy, sxx - syy), ea = 2 * Math.sqrt(tr + df) * 1.03, eb = 2 * Math.sqrt(tr - df) * 1.03;
  const gl = document.createElement('canvas'); gl.width = mc.width; gl.height = mc.height; const eg = gl.getContext('2d'); eg.fillStyle = '#fff'; eg.beginPath(); eg.ellipse(gcx, gcy, ea, eb, th, 0, 7); eg.fill();
  // hang it on the centre line, the top of its rim just under the headline
  const sc = 560 / (2 * Math.max(ea, eb)), lx = W / 2, ly = R[1].y + R[1].h + 64 + Math.max(ea, eb) * sc * 1.05;
  const put = (src) => { const c = canvas(); c.g.save(); c.g.translate(lx, ly); c.g.scale(sc, sc); c.g.translate(-gcx, -gcy); c.g.drawImage(src, 0, 0); c.g.restore(); return c; };
  const frame = put(mc), glass = put(gl), fM = cut(lumMask(frame, 0, { soft: 0.001 }), glass), rim = inter(cut(alphaThr(blurred(glass, 14), 0.12), glass), fM);
  const lensTone = inter(tone(levels(frame, 0.02, 0.98), C.lens), fM);
  // the worms in the glass, thresholded in two tones; blur is the focus
  const wsrc = canvas(); cover(wsrc.g, worms, { x: lx - 420, y: ly - 340, w: 840, h: 680 });
  const WL = levels(wsrc, 0.02, 0.98);
  const inGlass = (b) => { const c = canvas(); c.g.fillStyle = C.worm[0]; c.g.fillRect(0, 0, W, H); draw(c.g, tint(lumMask(WL, pct(WL, 0.4), { blur: 1.6 + b }), C.worm[1])); draw(c.g, tint(lumMask(WL, pct(WL, 0.66), { blur: 1.8 + b }), C.worm[2])); return inter(c, glass); };
  const sharp = inGlass(0);
  const t0 = { font: T, size: 16, weight: 400, lead: 1.1, color: '#fff' };
  const sub = balance('On a Surrey hilltop, one overlooked stone still marks a great naturalist’s study of the humblest creatures.', { ...t0, minW: 200, maxW: COL * 3, lines: [4, 4], strict: true });
  const small = canvas();
  block(small.g, ['(Daily Poster)', '(No. 059)', '(Monday 30 November)', '(BBC News)'], M, H - M, { ...t0, anchor: 'bottom' });
  block(small.g, sub.lines, W - M, H - M, { ...t0, align: 'right', anchor: 'bottom' });

  return async (t) => {
    seed(5961);
    // focus: sharp at rest; drifts out, hunts back (overshoots once), sharp again
    const b = t < 0.5 ? 0 : 14 * (smooth(0.5, 0.66, t) - smooth(0.68, 0.8, t)) + 5 * (smooth(0.8, 0.86, t) - smooth(0.86, 0.94, t));
    const out = canvas(), g = out.g;
    g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
    snap('bg', out);
    if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, dsrc); snap('step-thr-1', p); }
    draw(g, tint(crumbs, C.ground));
    snap('step-thr-2', out);
    if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, frame); snap('place-lens', p); }
    draw(g, b < 0.3 ? sharp : inGlass(b));
    draw(g, lensTone); draw(g, tint(rim, C.hl));
    snap('step-tone-1', out);
    draw(g, tint(small, C.text));
    snap('text-small', out);
    snapLines(tint(head, C.type), R);
    const pr = (gg, kk) => {
      printAll(gg, C, { seed: 596, shapes: [fM, glass], wear: 0.3 * kk, spread: Math.min(0.85, 0.5 * kk) });
      printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: 97, wear: HS.ink.wear * kk, spread: Math.min(0.85, HS.ink.spread * kk) });
    };
    inkTrials(out, pr);
    pr(g, 1);
    snap('printed', out);
    stock(g, C.stock, 596);
    snap('final', out);
    return out;
  };
};
window.MOTION = async () => SETUP(__CW__);
