// No. 059 · Concept (moving) 2 · "WORMS / MOVED / THE / EARTH" · Familjen Grotesk Bold, all caps, ONE WORD PER LINE, CENTRED AND
// STACKED DOWN THE WHOLE SHEET (first cap height on the top margin, last baseline on the bottom margin, the gaps even),
// the small type tucked into the middle gap. Small type in Newsreader. Revised after Ben's notes (Round 40).
// Story: Darwin used a stone on Leith Hill to show that earthworms, over years, carry the soil up and bury what lies on it.
// Everyday thing: a handful of soil full of worms.
// Visual idea (the words + the worms = worms moved the earth): a real macro photo of worms tangled in the soil,
//   thresholded full bleed, the worms the bright middle; the four words stacked over it like layers of earth. The O of
//   WORMS is a burrow, its counter the one lime. Small type sits in two clearings squared to the grid in the middle gap.
// Image: the day's illustration reference ref-10 (worms in soil, Unsplash), thresholded full bleed. No drawn worms.
// Finish and paper: machine-riso on newsprint: earthy, rough and direct.
// Moving: the earth is turned over. The poster rests; then the four lines slide sideways in alternate directions
//   like layers of soil being shifted over the worms, and slide
//   back into the stack.
// Mood check: bold, cheerful, a little squirmy; the worms read as texture first, then as worms.
// Render: FRAMES=48 K=1 node render.mjs posters/<name>.js, then python3 motion.py <name>. Seeds reset every frame.
const SETUP = async (C) => {
  const D = 'Familjen Grotesk', T = 'Newsreader';
  await fonts([`700 100px "${D}"`, `400 16px "${T}"`]);
  const worms = await img('/experiments/claude-posters/refs/2026-11-30/ref-10.jpg');
  seed(5921);
  const TX = ['WORMS', 'MOVED', 'THE', 'EARTH'];
  const HS = inkSafe(TX, { font: D, weight: 700, size: 320, gap: 14, minGap: 8, word: 0.24 }, W - 2 * M, { preset: 'riso', wear: 0.4, spread: 0.45 });
  const capH = (() => { const t = setOptical('H', HS.o); return t.base - t.box.y; })();
  const base = (q) => q.base - q.box.y, b0 = M + capH, b3 = H - M, pitch = (b3 - b0) / 3;
  const lineMask = (i, dx) => { const c = canvas(); return [c, place(c, HS.lines[i], { cx: W / 2 + dx, top: b0 + pitch * i - base(HS.lines[i]) })]; };
  // the worms photo over the whole sheet, thresholded (the light worms and crumbs)
  const ph = canvas(); cover(ph.g, worms, { x: 0, y: 0, w: W, h: H }, { crop: [0.0, 0.0, 0.62, 1] });
  const PL = levels(ph, 0.02, 0.98), wormsM = lumMask(PL, pct(PL, 0.6), { blur: 1.4 });
  // the O of WORMS: its counter, the one lime (found as the biggest hole in the first line)
  const counterOf = (m) => {
    const holes = cut(solid(m), m), w = holes.width, h = holes.height, d = holes.getContext('2d').getImageData(0, 0, w, h).data, lab = new Int32Array(w * h).fill(-1);
    let best = [], id = 0;
    for (let i = 0; i < w * h; i++) {
      if (lab[i] >= 0 || d[i * 4 + 3] < 128) continue;
      const st = [i], comp = []; lab[i] = id;
      while (st.length) { const p = st.pop(); comp.push(p); const x = p % w; for (const q of [p - 1, p + 1, p - w, p + w]) { if (q < 0 || q >= w * h || lab[q] >= 0 || d[q * 4 + 3] < 128) continue; if ((q === p - 1 && x === 0) || (q === p + 1 && x === w - 1)) continue; lab[q] = id; st.push(q); } }
      if (comp.length > best.length) best = comp; id++;
    }
    const c = canvas(), o = c.g.createImageData(w, h); for (const p of best) { o.data[p * 4] = o.data[p * 4 + 1] = o.data[p * 4 + 2] = o.data[p * 4 + 3] = 255; } c.g.putImageData(o, 0, 0); return c;
  };
  const [l0] = lineMask(0, 0), counter0 = counterOf(l0);
  const t0 = { font: T, size: 16, weight: 400, lead: 1.1, color: C.text };
  const sub = balance('Darwin turned to quiet, patient observation of soil to understand what earthworms do to the ground.', { ...t0, minW: 200, maxW: COL * 3.2, lines: [4, 4], strict: true });
  const gapMid = (b0 + pitch * 1 + b0 + pitch * 2 - capH) / 2;   // halfway between MOVED's baseline and THE's cap height
  const small = canvas(), yT = gapMid - (16 * 1.1 * 3 + 11) / 2;
  block(small.g, ['(Daily Poster)', '(No. 059)', '(Monday 30 November)', '(BBC News)'], M, yT, { ...t0, color: '#fff' });
  block(small.g, sub.lines, W - M, yT, { ...t0, color: '#fff', align: 'right' });
  const clear = union(rectMask({ x: 0, y: yT - 16, w: M + COL * 2, h: 16 * 1.1 * 3 + 11 + 32 }), rectMask({ x: M + COL * 5, y: yT - 16, w: W - M - COL * 5, h: 16 * 1.1 * 3 + 11 + 32 }));

  return async (t) => {
    seed(5921);
    const k = smooth(0.52, 0.7, t) * (1 - smooth(0.76, 0.96, t)), A = COL * 1.5;
    const head = canvas(), R = [], dxs = [1, -1, 1, -1].map((s) => s * A * k);
    let counter = counter0;
    TX.forEach((_, i) => { const [m, r] = lineMask(i, dxs[i]); draw(head.g, m); R.push(r); });
    if (dxs[0]) { counter = canvas(); offset(counter.g, counter0, dxs[0], 0); }
        const out = canvas(), g = out.g;
    g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
    snap('bg', out);
    if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, ph); snap('place-worms', p); const q = canvas(); draw(q.g, out); draw(q.g, tone(PL, [C.bg, C.worms])); snap('step-thr-1', q); }
    draw(g, tint(wormsM, C.worms));
    snap('step-thr-2', out);
    draw(g, tint(clear, C.bg));
    snap('shape-clear', out);
    draw(g, tint(small, C.text));
    snap('text-small', out);
    snapLines(tint(head, C.type), R);
    draw(g, tint(counter, C.hl));
    const pr = (gg, kk) => {
      printAll(gg, C, { seed: 592, wear: 0.4 * kk, spread: Math.min(0.85, 0.5 * kk) });
      printHead(gg, cut(head, counter), C.type, C.finish, { bg: C.bg, seed: 92, wear: HS.ink.wear * kk, spread: Math.min(0.85, HS.ink.spread * kk) });
    };
    inkTrials(out, pr);
    pr(g, 1);
    snap('printed', out);
    stock(g, C.stock, 592);
    snap('final', out);
    return out;
  };
};
window.MOTION = async () => SETUP(__CW__);
