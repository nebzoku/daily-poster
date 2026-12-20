// No. 079 · Concept 2 · "Bright moon / rising" · MOVING · PP Neue York Condensed Black, sentence case
// Composition: A deep night-brown sheet, flat, with a big full moon centred on it, printed in one orange ink from a
//   photograph: the lit surface orange, the dark seas left as the ground, so the disc is a single threshold in two
//   colours, nearly margin to margin. It sits low, its lower third sunk behind the headline, which runs as one tight
//   centred block on the bottom margin in PP Neue York Condensed Black, Bright moon edge to edge and rising under it:
//   pale pink type that flips to the night brown wherever it crosses the moon, so the moon is rising through the words.
//   The tittle of the i in Bright is the one blue thing. The sky above the moon stays open; the furniture and the first
//   subline sit in it on the top margin, two small centred blocks, four lines each.
// Story in one line: the year's last full moon, a cold supermoon, rises just before Christmas Eve, closer than at any
//   time in eight years, so it will look larger and brighter.
// Everyday thing: the moon coming up huge and orange over the horizon early in the evening.
// Visual idea (the moon + a horizon of type = moonrise): the headline is the skyline; the moon is half risen above it
//   and seen through it.
// Image: design-04 (an orange full moon on a black sky, Unsplash): the clearest whole disc in the brief, already the
//   day's colour; two inks with no third tone. Round subject, so its own edge makes the circle.
// Type: PP Neue York Condensed Black (Pangram Pangram; type-specimens.md, 20 Dec: three widths, Condensed is "taller and
//   tighter for headlines", sample sentences in sentence case, which wins over the condensed-caps rule); small type in
//   Neue York Normal Regular (the specimen: Normal for text).
// Finish and paper: bleed on photocopy: soaked, spreading ink on cheap copier paper, a night-time flyer.
// Headline arrangement: one centred block on the bottom margin, the sky above it left open.
// Motion (.motion.tpl.js): rest; the moon gives a small lift (anticipation) and sinks fast below the bottom edge; a beat of
//   empty night with only the words; then it rises slowly up through rising and Bright moon, the letters flipping as it
//   passes, and each line takes the knock, lifted as the moon pushes up through it and springing back in turn; the moon
//   eases to a stop exactly home; the blue tittle stays lit throughout; a long rest.
// Mood check: a warm, big, slightly theatrical moonrise; festive rather than ominous (the brown is a warm night).
const SETUP = async (C) => {
  const D = 'PPNeueYork-CondensedBlack', T = 'PPNeueYork-NormalRegular', N = 7921;
  await fonts([`400 100px "${D}"`, `400 16px "${T}"`]);
  const ph = await media('media/2026-12-20/design-04-2160.jpg');
  seed(N);

  // the moon: design-04's disc (centre 757, 612, radius 586 in the 2160 px file), the lit surface as ink, built once and
  // moved as a rigid piece
  const R0 = C.moonR, cx0 = W / 2;
  const disc = canvas(); { const s = R0 / 586, g = disc.g; g.save(); g.beginPath(); g.arc(cx0, R0 + 40, R0, 0, Math.PI * 2); g.clip();
    g.imageSmoothingQuality = 'high'; g.drawImage(ph, cx0 - 757 * s, R0 + 40 - 612 * s, ph.width * s, ph.height * s); g.restore(); }
  const ink0 = inter(lumMask(disc, C.thr, { blur: 0.6 }), circleMask(cx0, R0 + 40, R0 - 1));
  const moonAt = (cy) => { const c = canvas(); draw(c.g, ink0); const o = canvas(); offset(o.g, c, 0, Math.round(cy - (R0 + 40))); return o; };   // whole pixels: no resampled in-between tones for printAll to snap

  // the headline: one centred block on the bottom margin, Bright moon edge to edge, interlocked
  const HS = inkSafe(['Bright moon', 'rising'], { font: D, weight: 400, size: 320, gap: C.gap ?? 22, minGap: 10, word: 0.22 }, W - 2 * M, { finish: C.finish });
  const rest = canvas(), R0s = pinInterlock(rest, HS.lines, ['C', 'C'], 0, 10);
  const xh = (() => { const g = canvas(10, 10).g; g.font = `400 ${HS.size}px "${D}"`; return g.measureText('x').actualBoundingBoxAscent; })();
  const L0 = HS.lines[0], base0 = R0s[0].y + (L0.base - L0.box.y);
  // the tittle of the i in Bright: the i's ink above its x-height
  const iX = R0s[0].x - L0.box.x + L0.pad + L0.xs[2], gI = glyphProfile('i', `normal 400 ${HS.size}px "${D}"`, HS.size);
  const tittleRect = { x: iX + gI.x0 - 4, y: R0s[0].y - 6, w: gI.x1 - gI.x0 + 8, h: base0 - xh - 4 - (R0s[0].y - 6) };
  const headAt = (dy) => { const h = canvas(); const R = HS.lines.map((q, i) => place(h, q, { left: R0s[i].x, top: R0s[i].y + dy[i] })); return { h, R }; };
  const moonY = C.moonY;   // the moon's centre at rest

  // small type on the top margin in the open sky: the furniture centred on columns 0-3, the first subline on columns 4-7
  const tx = { font: T, size: 16, weight: 400, lead: 1.15 };
  const furn = ['(Daily Poster)', '(No. 079)', '(Sunday 20 December)', '(The Guardian)'];
  const sub = balance(C.sublines[0], { ...tx, minW: 120, maxW: 300, lines: [4, 4], strict: true });
  const sm = canvas();
  const fb = block(sm.g, furn, M + COL * 2, M, { ...tx, align: 'center' }), sb = block(sm.g, sub.lines, M + COL * 6, M, { ...tx, align: 'center' });

  // the timeline (4 s): rest; a small lift, then it sinks fast; a beat of empty night; it rises slowly through the
  // words, which take the knock in turn; rest
  const below = H + R0 + 20;
  const cyOf = (t) => {
    if (t < 0.36) { const u = seg(t, 0.08, 0.34, (x) => ease.inBack(x, 2.2)); return moonY + (below - moonY) * u; }
    if (t < 0.44) return below;
    return below + (moonY - below) * seg(t, 0.44, 0.94, ease.outExpo);
  };
  // each line lifts while the moon's top passes up through it, then springs back
  const knock = (t, i) => {
    const cy = cyOf(t), top = cy - R0, mid = R0s[i].y + R0s[i].h / 2, rising = t > 0.44;
    if (!rising) return 0;
    const p = clamp((mid + 120 - top) / 420);   // 0 when the moon's top reaches the line, 1 once it is well past
    return -C.knock * Math.sin(Math.PI * p) * (p < 1 ? 1 : 0);
  };

  return async (t) => {
    seed(N);
    const out = canvas(), g = out.g;
    g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
    snap('bg', out);
    const mk = moonAt(cyOf(t));
    if (CAPTURE) { const p = canvas(); draw(p.g, out); const d2 = canvas(); offset(d2.g, disc, 0, moonY - (R0 + 40)); draw(p.g, d2); snap('place-moon', p); }
    draw(g, tint(mk, C.moon));
    snap('step-thr-1', out);
    { const p = canvas(); draw(p.g, out); draw(p.g, tint(sm, C.text)); snap('text-small', p); }
    // small type flips where the moon passes under it
    draw(g, tint(cut(sm, mk), C.text)); draw(g, tint(inter(sm, mk), C.bg));
    const { h: head, R } = headAt([knock(t, 0), knock(t, 1)]);
    const dy0 = R[0].y - R0s[0].y, tit = inter(head, rectMask({ ...tittleRect, y: tittleRect.y + dy0 }));
    const body = cut(head, tit);
    const onMoon = inter(body, mk), offMoon = cut(body, mk);
    snapLines(union(tint(offMoon, C.type), tint(onMoon, C.bg), tint(tit, C.hl)), R);
    const pr = (gg, k) => {
      printAll(gg, C, { seed: 7922, wear: 0.55 * k, spread: Math.min(0.85, 0.75 * k) });
      const ink = { wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) };
      printHead(gg, offMoon, C.type, C.finish, { bg: C.bg, seed: 7923, ...ink });
      printHead(gg, onMoon, C.bg, C.finish, { bg: C.moon, seed: 7924, ...ink });
      printHead(gg, tit, C.hl, C.finish, { bg: C.bg, seed: 7925, ...ink });
    };
    inkTrials(out, pr);
    pr(g, 1);
    snap('printed', out);
    stock(g, C.stock, 7926);
    // Ben, 20 Dec: the folded-sheet creases (Round 90) tried on this one too, like a flyer folded in four and opened
    if (C.creases) crease(g);
    snap('final', out);
    window.__info = { size: HS.size, gap: HS.o.gap, R, fb, sb, sub: sub.lines, tittleRect };
    return out;
  };
};
window.POSTER = async () => (await SETUP(__CW__))(0);
