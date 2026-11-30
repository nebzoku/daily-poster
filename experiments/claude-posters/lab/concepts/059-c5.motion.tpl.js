// No. 059 · Concept (moving) 5 · "WORMS / MOVED / THE EARTH" · Familjen Grotesk Bold, all caps, big, ONE TIGHT BLOCK OF THREE LINES
// ON THE TOP MARGIN, ranged left, THE EARTH edge to edge (Round 41: a big clean field means a bigger headline). Small type in Newsreader set as one editorial line-up in the clean middle
// (furniture from the margin, subline from the column-2 line). Round 41: about a third of the sheet is one flat colour.
// Story: Darwin used a stone on Leith Hill to show that worms, over the years, carry the soil up and bury what lies on it.
// Everyday thing: a boulder half buried in a field.
// Visual idea (buried stone + the words = what the worms did): a wide clean field of colour; at the foot of the sheet
//   the brief's boulder, thresholded tone-on-tone and cut off by the bottom edge, already half under. The earth has
//   moved over it. The headline is foiled; a small lime square sits on the stone's crown, the point Darwin measured.
// Image: object-1 (the brief's 3D boulder), thresholded in two tones close to the field. No drawn worms.
// Finish and paper: foil-colour (the pale) on smooth: the one shiny thing on a quiet sheet.
// Moving (Ben, 30 Nov: "spinning stone and reflection moving across foil"): at rest the sheet is still; then a
//   reflection travels across the foiled letters from one side and off the other, the way a foiled sheet flashes when
//   it's tilted in the hand, while the buried stone makes one slow turn beneath it (the ground moves too, Round 41).
// Mood check: calm, confident, a little monumental; the buried stone gives it weight.
// Render: FRAMES=48 K=1 node render.mjs posters/<name>.js, then python3 motion.py <name>. Seeds reset every frame.
// The stone turns (the brief's turntable for this boulder came out as 24 identical frames, so the turn is made here):
// roll(src, mask, phase, yMax) rolls the stone's own surface across its silhouette like a globe turning, row by row:
// each row's pixels are mapped onto a sphere (asin) and scrolled around a loop made of the row and its mirror, so it
// wraps seamlessly; phase 0..1 is one full turn and phase 0 (or 1) gives back the stone exactly as drawn. Only rows
// above yMax roll (the scanned ground skirt round the base stays put), easing in over the 24 px above it.
function roll(src, mask, phase, yMax) {
  if (!phase || phase === 1) return src;
  const w = src.width, h = src.height, sd = src.getContext('2d').getImageData(0, 0, w, h), md = mask.getContext('2d').getImageData(0, 0, w, h).data;
  const out = new ImageData(new Uint8ClampedArray(sd.data), w, h), o = out.data, d = sd.data, yM = Math.round(yMax * K), fade = 24 * K;
  for (let y = 0; y < Math.min(h, yM); y++) {
    let x0 = -1, x1 = -1; for (let x = 0; x < w; x++) if (md[(y * w + x) * 4 + 3] > 127) { if (x0 < 0) x0 = x; x1 = x; }
    if (x1 - x0 < 4) continue;
    const n = x1 - x0, cx = (x0 + x1) / 2, hw = n / 2, Lp = 2 * n, a = Math.min(1, (yM - y) / fade), sh = phase * Lp * a;
    for (let x = x0; x <= x1; x++) {
      const s = Math.asin(Math.max(-1, Math.min(1, (x - cx) / hw))) / Math.PI + 0.5;
      let t = ((s * n + sh) % Lp + Lp) % Lp; const sx = t <= n ? x0 + Math.round(t) : x1 - Math.round(t - n);
      const i = (y * w + x) * 4, j = (y * w + sx) * 4; o[i] = d[j]; o[i + 1] = d[j + 1]; o[i + 2] = d[j + 2]; o[i + 3] = d[i + 3];
    }
  }
  const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').putImageData(out, 0, 0); return c;
}
const SETUP = async (C) => {
  const D = 'Familjen Grotesk', T = 'Newsreader';
  await fonts([`700 100px "${D}"`, `400 16px "${T}"`]);
  const stone = trim(await media('media/2026-11-30/object-1.png'));
  seed(5951);
  const HS = inkSafe(['WORMS', 'MOVED', 'THE EARTH'], { font: D, weight: 700, size: 240, gap: 14, minGap: 8, word: 0.24 }, W - 2 * M, { preset: 'letterpress', wear: 0.2, spread: 0.2 });
  const head = canvas(), R = pinBlocks(head, HS.lines, ['L', 'L', 'L'], 3, 0.08);
  // the stone: wide, its base cut off by the bottom edge, thresholded in two tones close to the field
  const sw = W * 1.3, sh = sw * stone.height / stone.width, sx = W / 2 - sw / 2, sy = H - sh * 0.62;
  const sc = canvas(); sc.g.drawImage(stone, sx, sy, sw, sh);
  const sM = lumMask(sc, 0, { soft: 0.001 }), SL = levels(sc, 0.02, 0.98);
  
  const crown = (() => { const d = sM.getContext('2d').getImageData(0, 0, sM.width, sM.height).data, w = sM.width; for (let y = 0; y < sM.height; y++) for (let x = Math.round(W * 0.42 * K); x < Math.round(W * 0.58 * K); x++) if (d[(y * w + x) * 4 + 3] > 127) return y / K; return sy; })();
  const t0 = { font: T, size: 16, weight: 400, lead: 1.1, color: '#fff' };
  const sub = balance('Darwin turned to quiet, patient observation of soil to understand what earthworms do to the ground.', { ...t0, minW: 200, maxW: COL * 3, lines: [4, 4], strict: true });
  const yT = M + ROW * 4, small = canvas();
  block(small.g, ['(Daily Poster)', '(No. 059)', '(Monday 30 November)', '(BBC News)'], M, yT, t0);
  block(small.g, sub.lines, M + COL * 2, yT, t0);

  return async (t) => {
    seed(5951);
    // rests; then the reflection travels right across the foil and off, while the stone turns once beneath it
    const u = smooth(0.45, 1, t), phase = u; let light = 0.5 + 4.2 * u; if (light > 2.6) light -= 4.2;   // off one side, back in from the other
    const rs = roll(SL, sM, phase, sy + sh * 0.55), dark = inter(lumMask(rs, 0.42, { invert: true, blur: 0.8 }), sM), mid = cut(sM, dark);
    const out = canvas(), g = out.g;
    g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
    snap('bg', out);
    if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, sc); snap('place-stone', p); const q = canvas(); draw(q.g, out); draw(q.g, inter(SL, sM)); snap('step-thr-1', q); }
    draw(g, tint(mid, C.stoneMid)); draw(g, tint(dark, C.stoneDark));
    snap('step-thr-2', out);
    g.fillStyle = C.hl; g.fillRect(W / 2 - 8, crown - 40, 16, 16);
    snap('place-mark', out);
    draw(g, tint(small, C.text));
    snap('text-small', out);
    snapLines(tint(head, C.type), R);
    const pr = (gg, kk) => {
      printAll(gg, C, { seed: 595, wear: 0.3 * kk, spread: Math.min(0.85, 0.4 * kk) });
      printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: 96, light, wear: HS.ink.wear * kk, spread: Math.min(0.85, HS.ink.spread * kk) });
      if (u > 0 && u < 1) {   // the reflection: a soft diagonal band of the foil's own light tint, travelling across the letters
        const cx = -0.35 * W + u * 1.7 * W, band = canvas(), gr = band.g.createLinearGradient(cx - 260, 0, cx + 260, 260);
        gr.addColorStop(0, hexA(C.shine, 0)); gr.addColorStop(0.5, hexA(C.shine, 0.85)); gr.addColorStop(1, hexA(C.shine, 0));
        band.g.fillStyle = gr; band.g.fillRect(0, 0, W, H); draw(gg, inter(band, head), 'screen');
      }
    };
    inkTrials(out, pr);
    pr(g, 1);
    snap('printed', out);
    stock(g, C.stock, 595);
    snap('final', out);
    return out;
  };
};
window.MOTION = async () => SETUP(__CW__);
