// No. 059 · Concept (moving) 1 · "A slow proof / in stone" · Newsreader Medium, sentence case, tight: "A slow proof" edge to edge
// on the top margin, "in stone" centred on the bottom margin, and the stone itself huge between them, SUNK INTO THE
// WORDS "in stone" (it lies over their tops, as if they were the soil). Small type in Newsreader on the row-2 line.
// Revised after Ben's notes (Round 40): no drawn worms, no ground line, the stone and the type do the work.
// Story: a stone on Leith Hill helped Darwin show how earthworms slowly bury what lies on the ground.
// Everyday thing: a big boulder half sunk in a field.
// Visual idea (stone + its own word = a slow proof): the brief's boulder fills the sheet's middle and settles into the
//   words "in stone" as if they were the soil, hiding the tops of the letters. The tittle of the i in
//   "in" is the one lime: the small mark Darwin measured from.
// Image: object-1 (the brief's 3D boulder), smooth toned. No drawn worms.
// Finish and paper: letterpress on uncoated: pressed into the sheet, like letters cut in stone.
// Moving: the stone sinks. The poster rests with the stone settled into "in stone" (the still); then it lifts clear
//   of the words quickly, like a rewound time-lapse, and settles slowly back down into them.
// Mood check: calm, monumental, a little wry.
// Render: FRAMES=48 K=1 node render.mjs posters/<name>.js, then python3 motion.py <name>. Seeds reset every frame.
const SETUP = async (C) => {
  const D = 'Newsreader', T = 'Newsreader';
  await fonts([`500 100px "${D}"`, `400 16px "${T}"`]);
  const stone = trim(await media('media/2026-11-30/object-1.png'));
  seed(5911);
  const HS = inkSafe(['A slow proof', 'in stone'], { font: D, weight: 500, size: 200, gap: 22, minGap: 10, word: 0.24 }, W - 2 * M, { preset: 'letterpress', wear: 0.1, spread: 0.12 });
  const [a, b] = HS.lines, base = (q) => q.base - q.box.y;
  const capH = (() => { const t = setOptical('H', HS.o); return t.base - t.box.y; })();
  const head = canvas();
  const R = [place(head, a, { left: M, top: M + capH - base(a) }), place(head, b, { cx: W / 2, bottom: H - M })];
  // the i's tittle: the smallest piece of ink at the start of "in stone"
  const tittle = (() => {
    const m = canvas(); place(m, b, { cx: W / 2, bottom: H - M });
    const w = m.width, h = m.height, d = m.g.getImageData(0, 0, w, h).data, seen = new Uint8Array(w * h); let best = null;
    const x1 = Math.round((R[1].x + R[1].w * 0.12) * K);
    for (let y = 0; y < h; y++) for (let x = 0; x < x1; x++) {
      const i = y * w + x; if (seen[i] || d[i * 4 + 3] < 128) continue;
      const st = [i], comp = []; seen[i] = 1;
      while (st.length) { const p = st.pop(); comp.push(p); const px = p % w; for (const q of [p - 1, p + 1, p - w, p + w]) { if (q < 0 || q >= w * h || seen[q] || d[q * 4 + 3] < 128) continue; if ((q === p - 1 && px === 0) || (q === p + 1 && px === w - 1)) continue; seen[q] = 1; st.push(q); } }
      if (!best || comp.length < best.length) best = comp;
    }
    const c = canvas(), o = c.g.createImageData(w, h); for (const p of best) { o.data[p * 4] = o.data[p * 4 + 1] = o.data[p * 4 + 2] = 255; o.data[p * 4 + 3] = d[p * 4 + 3]; } c.g.putImageData(o, 0, 0); return c;
  })();
  const headRest = cut(head, tittle);
  // the stone: wider than the sheet's measure, cropped a little by the edges, settled into the bottom line
  const sw = W * 1.36, sh = sw * stone.height / stone.width, sx = W / 2 - sw / 2;
  const sunkBottom = R[1].y + R[1].h * 0.42, upBottom = R[1].y - 70;
  const t0 = { font: T, size: 16, weight: 400, lead: 1.1, color: C.text };
  const sub = balance('A hidden stone on Leith Hill in Surrey helped Charles Darwin prove his theory about earthworms.', { ...t0, minW: 200, maxW: COL * 3.2, lines: [4, 4], strict: true });
  const yT = M + ROW * 2;                                      // small type: cap heights on the row-2 line

  return async (t) => {
    seed(5911);
    const k = t < 0.56 ? 1 : t < 0.66 ? 1 - smooth(0.56, 0.66, t) : smooth(0.68, 1, t);
    const sy = upBottom + (sunkBottom - upBottom) * k - sh;
    const out = canvas(), g = out.g;
    g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
    snap('bg', out);
    block(g, ['(Daily Poster)', '(No. 059)', '(Monday 30 November)', '(BBC News)'], M, yT, t0);
    snap('text-furniture', out);
    block(g, sub.lines, W - M, yT, { ...t0, align: 'right' });
    snap('text-sub', out);
    const sc = canvas(); sc.g.drawImage(stone, sx, sy, sw, sh);
    const sM = lumMask(sc, 0, { soft: 0.001 }), toned = inter(tone(levels(sc, 0.02, 0.98), C.tones), sM);
    snapLines(union(tint(headRest, C.type), tint(tittle, C.hl)), R);
    if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, tint(headRest, C.type)); draw(p.g, sc); snap('place-stone', p); }
    // the headline is printed first and the stone laid over it: the stone sits in the words
    const pr = (gg, kk) => {
      printAll(gg, C, { seed: 591, wear: 0.3 * kk, spread: Math.min(0.85, 0.5 * kk) });
      printHead(gg, headRest, C.type, C.finish, { bg: C.bg, seed: 91, wear: HS.ink.wear * kk, spread: Math.min(0.85, HS.ink.spread * kk) });
      const ed = sheetProcess(C.finish), edge = ed && ed[0] !== 'crisp' ? IM.print(sM, ed[0], { wear: 0.3 * kk, spread: Math.min(0.85, 0.5 * kk), seed: 594 }) : sM;
      draw(gg, inter(toned, edge));
      printHead(gg, tittle, C.hl, C.finish, { bg: C.tones[2], seed: 93, wear: HS.ink.wear * kk, spread: Math.min(0.85, HS.ink.spread * kk) });   // the i's dot sits on the stone: the mark it is measured from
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
