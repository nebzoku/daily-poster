// No. 063 · Concept 1 · "Bridge over / troubled traffic" · TYPE, SCANNED PAPER AND HANDWRITING (style day 2).
// Story in one line: the world's largest wildlife crossing has opened over the 101 near Los Angeles, so animals can
//   cross above ten lanes of traffic instead of through them.
// Everyday thing: being stuck in freeway traffic looking up at an overpass; the song everyone half knows (Bridge Over
//   Troubled Water), bent to the story.
// Visual idea: freeway + deer = the crossing. The brief's photo of the 101 at Liberty Canyon (the crossing being built
//   in it) is thresholded into the one ink: hills, lanes and tail-lit cars streaming towards the bottom edge. A flat
//   field of the vivid, square on two row lines, runs right across it: the planted bridge. On its top edge one small
//   deer walks across, in the highlight, the only colour that isn't paper, ink or bridge. The headline sits above in
//   the open sky, the way the bridge sits above the cars.
// Images: design-01, cars on the 101 under the green Santa Monica hills (Christine Zhang, Unsplash): it IS the place,
//   with the crossing under construction on the horizon. The Met's bronze deer (late 15th century, CC0), lifted off its
//   grey backdrop by luminance: a clean profile with antlers, the clearest silhouette of an animal in today's brief.
// Headline arrangement: one block on the top margin, ranged left, the image falling below it (Round 33).
// Type: Bricolage Grotesque Bold, sentence case, interlocked, tight; Geist small type.
// Finish and paper: riso on uncoated: a two-colour riso print of a road, soft and a little uneven, on a paper ground
//   (Round 42: paper-white sheet, dark ink, one strong field of colour doing the work). One strip of tape.
// Mood check: hopeful, a little wry (the borrowed song title), nothing menacing: traffic in the ink, the deer bright.
window.POSTER = async () => {
  const C = __CW__; const N = 6301; seed(N);
  const D = 'Bricolage Grotesque', T = 'Geist';
  await fonts([`700 100px "${D}"`, `400 16px "${T}"`]);
  const road = await media('media/2026-12-04/design-01-2160.jpg');
  const deerIm = await media('media/2026-12-04/image-03-2160.jpg');
  const hand = await media(C.handSrc);
  const gx = (c) => M + c * COL, gy = (r) => M + r * ROW;
  const out = canvas(), g = out.g;
  sheet(g, C.paper, N);
  snap('bg', out);
  pencilGrid(g, [0, 8], [0, 2, C.bandRow, C.bandRow + 1, 8], N, 0.24);

  const art = canvas(), txt = canvas();
  let shown = [];
  const sofar = (...ls) => { const p = canvas(); draw(p.g, out); ls.forEach((l) => draw(p.g, tint(l, C.ink))); shown.forEach((s) => draw(p.g, s)); return p; };

  // the freeway, from the row-2 line to the bottom edge (bleeds off three sides); the sky in it is paper
  const box = { x: 0, y: gy(2), w: W, h: H - gy(2) };
  const src = canvas(); clip(src.g, box, () => cover(src.g, road, box, { crop: C.crop }));
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, src); snap('place-road', p); }
  const L = levels(src, 0.02, 0.98);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); const gr = canvas(); draw(gr.g, L); gr.g.globalCompositeOperation = 'saturation'; gr.g.fillStyle = '#000'; gr.g.fillRect(0, 0, W, H); draw(p.g, inter(gr, rectMask(box))); snap('step-thr-1', p); }
  const roadInk = inter(lumMask(L, C.thr, { blur: 0.6, invert: true }), rectMask(box));
  // the bridge: a flat field of colour, square on two row lines, right across the sheet
  const bandR = { x: 0, y: gy(C.bandRow), w: W, h: ROW };
  const band = rectMask(bandR);
  draw(art.g, cut(roadInk, band));
  snap('step-thr-2', sofar(art));
  shown.push(tint(band, C.field));
  snap('shape-bridge', sofar(art));

  // the deer walking across on the bridge's top edge, in the highlight
  const dh = C.deerH, dw = dh * C.deerAspect, dx = gx(C.deerCol), dy = bandR.y - dh;
  const dsrc = canvas(dw, dh); cover(dsrc.g, deerIm, { x: 0, y: 0, w: dw, h: dh }, { crop: C.deerCrop });
  // closed so the bronze's bright highlights don't punch holes in the silhouette
  const dmask0 = alphaThr(blurred(lumMask(levels(dsrc, 0.02, 0.98), C.deerThr, { blur: 0.5, invert: true }), 3), 0.42);
  const deer = canvas(); offset(deer.g, dmask0, dx, dy);
  // keep only what stands on the deck: nothing below the band's top edge (the bronze's base is cropped away)
  const deerM = cut(deer, rectMask({ x: 0, y: bandR.y, w: W, h: H }));
  shown.push(tint(deerM, C.hl));
  snap('place-deer', sofar(art));

  // headline: one block on the top margin, ranged left, the widest line edge to edge
  const HS = inkSafe(['Bridge over', 'troubled traffic'], { font: D, weight: 700, size: 136, gap: 14, minGap: 7, word: 0.2 }, W - 2 * M, { finish: 'riso' });
  const head = canvas(), R = pinInterlock(head, HS.lines, ['L', 'L'], 2, 6);
  const hBot = Math.max(...R.map((q) => q.y + q.h));

  // furniture and subline: four lines each, first caps on the half-row line under the headline
  const t = { font: T, size: 16, weight: 400, color: '#fff' };
  const ty = Math.ceil((hBot + 32 - M) / (ROW / 2)) * (ROW / 2) + M;
  block(txt.g, ['(Daily Poster)', '(No. 063)', '(Friday 4 December)', '(BBC News)'], gx(0), ty, t);
  snap('text-furniture', sofar(art, txt));
  const sub = balance('It took more than four years and $114 million to build a safe passage for animals above the traffic.', { ...t, minW: 200, maxW: COL * 3 - 16, lines: [4, 4], strict: true });
  block(txt.g, sub.lines, gx(2), ty, t);
  snap('text-sub', sofar(art, txt));

  const [preset, w0, sp0] = sheetProcess(C.finish) || ['crisp'];
  const fade = { from: C.fadeFrom || [0.85, 0.05], to: C.fadeTo || [0.15, 1.0], min: 0.7 };
  const pr = (gg, k) => {
    const a = IM.print(art, preset, { wear: w0 * 0.6 * k, spread: Math.min(0.85, sp0 * 0.6 * k), seed: N + 1 });
    draw(gg, fadedInk(union(a, lightInk(txt, 0.12, N + 2)), C.ink, N, fade));
    draw(gg, tint(IM.print(band, preset, { wear: w0 * 0.7 * k, spread: Math.min(0.85, sp0 * 0.5 * k), seed: N + 3 }), C.field));
    draw(gg, tint(IM.print(deerM, preset, { wear: w0 * 0.3 * k, spread: Math.min(0.85, sp0 * 0.3 * k), seed: N + 5 }), C.hl));
    printHead(gg, fadedInk(head, '#ffffff', N, fade), C.ink, C.finish, { bg: C.paper, seed: N + 4 });
  };
  snapLines(tint(head, C.ink), R);
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, N);
  // one strip of tape over the bottom edge, on a column line, over the road
  vtape(g, gx(C.tapeCol), 'bottom', C.tape, N, 170);
  snap('place-tape', out);
  // handwriting in the open sky, beside the small type, like a note jotted on the proof
  handwriting(g, hand, { x: gx(5), y: ty - 8, w: COL * 3 - 8, h: ROW * 0.62 }, { crop: C.handCrop, rot: -0.03, thr: 0.13, colour: C.hand, op: C.handOp || 'multiply' });
  snap('place-hand', out);
  scan(g, N, { amount: 1.2 });
  snap('final', out);
  return out;
};
