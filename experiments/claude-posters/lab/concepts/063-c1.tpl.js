// No. 063 · Concept 1 (remade, Ben 4 Dec: the first version's cut-out deer on a thresholded road felt forced, the road
// unrelated in style to the ground, too busy; STYLE Round 57) · "Bridge over / troubled traffic" · TYPE, SCANNED PAPER
// AND HANDWRITING (style day 2).
// Story in one line: the world's largest wildlife crossing has opened over the 101 near Los Angeles, so animals cross
//   above ten lanes of traffic instead of through them.
// Everyday thing: lanes of traffic seen from an overpass; the song everyone half knows (Bridge Over Troubled Water).
// Visual idea: everything is type, in one ink. The second line of the headline, "troubled traffic", repeats in rows
//   down the sheet like lanes of cars, ghosted tone on tone and shunted left and right as if moving. One flat band of
//   colour crosses the lanes on two row lines: the bridge, carrying "Bridge over". Directly under it the one lane that
//   is printed in full ink is the headline's own second line. A deer stands on the bridge, a flat silhouette in the
//   highlight printed like everything else (no photographic texture), the lanes of traffic passing behind it
//   (traffic + deer + bridge = the crossing).
// Image: the Met's bronze deer (late 15th century, CC0), used only as a silhouette mask: the clearest profile with
//   antlers in the brief.
// Headline arrangement: the headline in the middle band, over and through the lanes (Round 33), ranged left.
// Type: Bricolage Grotesque Bold, sentence case, tight; Geist small type on the clean top band.
// Finish and paper: riso on uncoated: two-colour riso, the ghost rows a tint of the ink, one strip of tape at the foot,
//   a Fox Talbot letterhead in the top band.
// Mood check: calm, quietly witty: rows of traffic as texture, the bright deer the only thing that moves the eye.
window.POSTER = async () => {
  const C = __CW__; const N = 6311; seed(N);
  const D = 'Bricolage Grotesque', T = 'Geist';
  await fonts([`700 100px "${D}"`, `400 16px "${T}"`]);
  const deerIm = await media('media/2026-12-04/image-03-2160.jpg');
  const hand = await media(C.handSrc);
  const gx = (c) => M + c * COL, gy = (r) => M + r * ROW;
  const out = canvas(), g = out.g;
  sheet(g, C.paper, N);
  snap('bg', out);
  pencilGrid(g, [0, 8], [0, 1, C.bandRow, C.bandRow + 1, 8], N, 0.22);
  const txt = canvas();
  let shown = [];
  const sofar = (...ls) => { const p = canvas(); draw(p.g, out); shown.forEach((s) => draw(p.g, s)); ls.forEach((l) => draw(p.g, tint(l, C.ink))); return p; };

  // the headline: both lines at one size, the widest ("troubled traffic") edge to edge
  const HS = inkSafe(['Bridge over', 'troubled traffic'], { font: D, weight: 700, size: 136, gap: 14, minGap: 7, word: 0.2 }, W - 2 * M, { finish: 'riso' });
  const [L1, L2] = HS.lines, base = (t) => t.base - t.box.y;
  const bandR = { x: 0, y: gy(C.bandRow), w: W, h: ROW };
  // line 2: its ink top just under the bridge; line 1: centred in the bridge
  const head = canvas();
  const R1 = place(head, L1, { left: M, cy: bandR.y + bandR.h / 2 + (L1.box.h - base(L1)) / 2 - 4 });
  const top2 = bandR.y + bandR.h + C.gap2, b2 = top2 + base(L2);
  const R2 = place(head, L2, { left: M, top: top2 });

  // the lanes: "troubled traffic" repeated in rows at the headline's size, on one pitch from line 2's baseline, each row
  // shunted a little left or right and cropped by the edges; none inside the bridge or the top band
  const pitch = Math.ceil(interlockPitch(L2, 'L', L2, 'L', 10));
  const run = setOptical('troubled traffic troubled traffic troubled traffic troubled traffic', { ...HS.o, size: HS.size });
  const rows = canvas(); let k0 = -Math.floor((b2 - gy(1)) / pitch);
  const runStart = place(canvas(), L2, { left: M, top: top2 }).x;   // where line 2's ink starts, so the lanes line up with it
  const L2adv = setOptical('troubled traffic ', { ...HS.o, size: HS.size });
  const period = L2adv.box.w + HS.size * (HS.o.word ?? 0.2);
  for (let k = k0; ; k++) {
    const bl = b2 + k * pitch, inkTop = bl - base(L2), inkBot = bl + (L2.box.h - base(L2));
    if (inkTop > H) break;
    if (inkTop < gy(1) + 8) continue;
    if (k === 0) continue;                                            // line 2 itself is the headline
    if (inkBot > bandR.y - 10 && inkTop < bandR.y + bandR.h + 10) continue;
    const shift = ((k * 0.37 + (k % 2 ? 0.5 : 0)) % 1) * period;      // lanes moving at different offsets
    place(rows, run, { left: runStart - period * 2 + shift, top: inkTop });
  }
  const lanes = cut(rows, rectMask(bandR));
  shown.push(tint(lanes, C.ghost));
  snap('place-lanes', sofar());
  shown.push(tint(rectMask(bandR), C.field));
  snap('shape-bridge', sofar());

  // the deer on the bridge, made of the lanes: a silhouette in the highlight with the rows running through it as paper
  const dh = C.deerH, dw = dh * C.deerAspect, dx = gx(C.deerCol), dy = bandR.y - dh;
  const dsrc = canvas(dw, dh); cover(dsrc.g, deerIm, { x: 0, y: 0, w: dw, h: dh }, { crop: C.deerCrop });
  const dm0 = alphaThr(blurred(alphaThr(blurred(lumMask(levels(dsrc, 0.02, 0.98), C.deerThr, { blur: 0.5, invert: true }), 7), 0.3), 2), 0.5);   // closed hard: the bronze's highlights don't break the silhouette
  const deerS = canvas(); offset(deerS.g, cut(dm0, rectMask({ x: 0, y: 0, w: dw, h: 8 })), dx, dy);   // the backdrop's edge row dropped
  const deerSil = cut(deerS, rectMask({ x: 0, y: bandR.y, w: W, h: H }));
  const deer = deerSil;   // solid: the lanes run behind it (Ben's note: one flat print, nothing photographic pasted on)
  const lanesOut = cut(lanes, deerSil);
  shown = [tint(lanesOut, C.ghost), tint(rectMask(bandR), C.field), tint(deer, C.hl)];
  snap('place-deer', sofar());

  // small type in the clean top band: furniture and subline, four lines each, first caps on the top margin
  const t = { font: T, size: 16, weight: 400, color: '#fff' };
  block(txt.g, ['(Daily Poster)', '(No. 063)', '(Friday 4 December)', '(BBC News)'], gx(0), M, t);
  snap('text-furniture', sofar(txt));
  const sub = balance('It took more than four years and $114 million to build a safe passage for animals above the traffic.', { ...t, minW: 200, maxW: COL * 3 - 16, lines: [4, 4], strict: true });
  block(txt.g, sub.lines, gx(2), M, t);
  snap('text-sub', sofar(txt));

  const [preset, w0, sp0] = sheetProcess(C.finish) || ['crisp'];
  const fade = { from: [0.85, 0.05], to: [0.15, 1.0], min: 0.72 };
  const pr = (gg, k) => {
    draw(gg, fadedInk(IM.print(lanesOut, preset, { wear: w0 * 0.5 * k, spread: Math.min(0.85, sp0 * 0.4 * k), seed: N + 1 }), C.ghost, N + 9, fade));
    draw(gg, tint(IM.print(rectMask(bandR), preset, { wear: w0 * 0.6 * k, spread: Math.min(0.85, sp0 * 0.4 * k), seed: N + 3 }), C.field));
    draw(gg, tint(IM.print(deer, preset, { wear: w0 * 0.3 * k, spread: Math.min(0.85, sp0 * 0.3 * k), seed: N + 5 }), C.hl));
    draw(gg, fadedInk(lightInk(txt, 0.12, N + 2), C.ink, N, fade));
    printHead(gg, fadedInk(head, '#ffffff', N, fade), C.ink, C.finish, { bg: C.field, seed: N + 4 });
  };
  snapLines(tint(head, C.ink), [R1, R2]);
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, N);
  vtape(g, gx(C.tapeCol), 'bottom', C.tape, N, 160);
  snap('place-tape', out);
  handwriting(g, hand, { x: gx(5), y: M + 4, w: COL * 3 - 8, h: ROW * 0.62 }, { crop: C.handCrop, rot: -0.03, thr: 0.13, colour: C.hand, op: C.handOp || 'multiply' });
  snap('place-hand', out);
  scan(g, N, { amount: 1.2 });
  snap('final', out);
  return out;
};
