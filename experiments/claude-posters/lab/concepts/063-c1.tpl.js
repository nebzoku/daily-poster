// No. 063 · Concept 1 (remade, Ben 4 Dec: the first version's cut-out deer on a thresholded road felt forced, the road
// unrelated in style to the ground, too busy; STYLE Round 57) · "Bridge over / troubled traffic" · TYPE, SCANNED PAPER
// AND HANDWRITING (style day 2).
// Story in one line: the world's largest wildlife crossing has opened over the 101 near Los Angeles, so animals cross
//   above ten lanes of traffic instead of through them.
// Everyday thing: lanes of traffic seen from an overpass; the song everyone half knows (Bridge Over Troubled Water).
// Visual idea (revised again with Ben, 4 Dec): everything is type, in one ink. The whole headline repeats in rows down
//   the sheet like lanes of traffic, one size and one leading throughout, each row staggered along so the lines don't
//   stack, ghosted tone on tone. Two masks cut across the pattern: a strip of colour on two row lines (the bridge),
//   inside which the type prints in full ink, one row reading the headline edge to edge from the left margin; and the
//   bronze deer's silhouette standing on it, in the highlight, the type running through it in ink. The deer and the
//   bridge are made of the same printed pattern as the rest of the sheet (traffic + deer + bridge = the crossing).
// Image: the Met's bronze deer (late 15th century, CC0), used only as a silhouette mask: the clearest profile with
//   antlers in the brief.
// Headline arrangement: the headline repeated as an all-over pattern, read in the middle band through the strip mask.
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
  pencilGrid(g, [0, 8], [0, 1, C.bandRow, 8], N, 0.22);
  const txt = canvas();

  // the headline as a pattern (Ben, 4 Dec): the whole headline runs on and on through every row at the large size
  // (the first remake's), one leading everywhere, each row staggered so they never stack and cropped by the edges, so
  // any two rows read as fragments (Bridge over troubled / troubled traffic ...). Only the highlighted pair reads clean.
  const HS = inkSafe(['troubled traffic'], { font: D, weight: 700, size: 136, gap: 14, minGap: 7, word: 0.2 }, W - 2 * M, { finish: 'riso' });
  const o = { ...HS.o, size: HS.size }, base = (t) => t.base - t.box.y;
  const run = setOptical(Array(6).fill('Bridge over troubled traffic').join(' '), o);
  const at = (i) => run.xs[i] - run.xs[0];                                 // a letter's position along the run
  const period = at(25), wBO = setOptical('Bridge over', o).box.w;
  const pitch = ROW2 * 1.5;                                                // one leading: the strip's two rows sit on doubled-grid lines
  const Bh = setOptical('Bh', o), asc = base(Bh), lineH = asc + (setOptical('gy', o).box.h - base(setOptical('gy', o)));
  const y0 = gy(C.bandRow), rowY = (n) => y0 + n * pitch, rbase = (n) => rowY(n) + (pitch - lineH) / 2 + asc;
  const rows = canvas(), placeRow = (n, xB) => { const k = Math.ceil((xB + 40) / period) + 1; place(rows, run, { left: xB - k * period, top: rbase(n) - base(run) }); };
  // the highlighted pair: "Bridge over" ranged right on the right margin, "troubled traffic" from the left margin under it
  const x1 = W - M - wBO, x2 = M - at(10);
  for (let n = -4; rowY(n) < H; n++) {
    if (n === 0) placeRow(n, x1); else if (n === 1) placeRow(n, x2);
    else placeRow(n, x1 + (((n * C.stagger) % 1 + 1) % 1) * period);
  }
  snap('place-pattern', (() => { const p = canvas(); draw(p.g, out); draw(p.g, tint(rows, C.ghost)); return p; })());
  // the bridge: a stepped strip on doubled-grid lines, the upper step under "Bridge over" only (from the half-column line
  // in the word gap before it), the lower step right across; inside it the type prints in full ink on the field
  const gapL = x1 - (period - at(18) - setOptical('traffic', o).box.w);   // where the "traffic" before it ends
  let cx = x1 - 4; for (let c = 0; c <= 16; c++) { const lx = M + c * COL2; if (lx > gapL + 2 && lx < x1 - 2) cx = lx; }
  const band = union(rectMask({ x: cx, y: rowY(0), w: W - cx, h: pitch }), rectMask({ x: 0, y: rowY(1), w: W, h: pitch }));
  const bandR = { x: 0, y: rowY(0), w: W, h: 2 * pitch };
  // the deer: the bronze's silhouette as a second mask, standing on the strip, the highlight with the type in ink
  const dh = C.deerH, dw = dh * C.deerAspect, dx = gx(C.deerCol), dy = rowY(0) - dh;
  const dsrc = canvas(dw, dh); cover(dsrc.g, deerIm, { x: 0, y: 0, w: dw, h: dh }, { crop: C.deerCrop });
  const dm0 = alphaThr(blurred(alphaThr(blurred(lumMask(levels(dsrc, 0.02, 0.98), C.deerThr, { blur: 0.5, invert: true }), 7), 0.3), 2), 0.5);   // closed: the bronze's highlights don't break the silhouette
  const deerS = canvas(); offset(deerS.g, cut(dm0, rectMask({ x: 0, y: 0, w: dw, h: 8 })), dx, dy);
  // only the deer's one main shape: stray antler tips the threshold cut loose are dropped
  const largest = (c) => {
    const w = c.width, h = c.height, d = c.getContext('2d').getImageData(0, 0, w, h), a = d.data, lab = new Int32Array(w * h); let best = 0, bestN = 0, id = 0;
    for (let i = 0; i < w * h; i++) { if (lab[i] || a[i * 4 + 3] < 128) continue; id++; let n = 0; const st = [i]; lab[i] = id;
      while (st.length) { const q = st.pop(); n++; const x = q % w; for (const r of [q - 1, q + 1, q - w, q + w]) { if (r < 0 || r >= w * h || lab[r] || a[r * 4 + 3] < 128) continue; if ((r === q - 1 && x === 0) || (r === q + 1 && x === w - 1)) continue; lab[r] = id; st.push(r); } }
      if (n > bestN) { bestN = n; best = id; } }
    for (let i = 0; i < w * h; i++) if (lab[i] !== best) a[i * 4 + 3] = 0;
    const o = canvas(w / K, h / K); o.g.putImageData(d, 0, 0); return o;
  };
  const deer = largest(cut(deerS, rectMask({ x: 0, y: rowY(0), w: W, h: H })));
  const masks = union(band, deer);
  const head = inter(rows, masks), ghost = cut(rows, masks);
  const R = [{ x: x1, y: rowY(0), w: wBO, h: pitch }, { x: M, y: rowY(1), w: W - 2 * M, h: pitch }];
  const shown = [tint(ghost, C.ghost), tint(band, C.field), tint(deer, C.hl)];
  const sofar = (...ls) => { const p = canvas(); draw(p.g, out); shown.forEach((q) => draw(p.g, q)); ls.forEach((l) => draw(p.g, tint(l, C.ink))); return p; };
  snap('shape-bridge', (() => { const p = canvas(); draw(p.g, out); draw(p.g, tint(ghost, C.ghost)); draw(p.g, tint(band, C.field)); return p; })());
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
    draw(gg, fadedInk(IM.print(ghost, preset, { wear: w0 * 0.5 * k, spread: Math.min(0.85, sp0 * 0.4 * k), seed: N + 1 }), C.ghost, N + 9, fade));
    draw(gg, tint(IM.print(band, preset, { wear: w0 * 0.6 * k, spread: Math.min(0.85, sp0 * 0.4 * k), seed: N + 3 }), C.field));
    draw(gg, tint(IM.print(deer, preset, { wear: w0 * 0.3 * k, spread: Math.min(0.85, sp0 * 0.3 * k), seed: N + 5 }), C.hl));
    draw(gg, fadedInk(lightInk(txt, 0.12, N + 2), C.ink, N, fade));
    printHead(gg, fadedInk(head, '#ffffff', N, fade), C.ink, C.finish, { bg: C.field, seed: N + 4 });
  };
  snapLines(tint(head, C.ink), R);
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
