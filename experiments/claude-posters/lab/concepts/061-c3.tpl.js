// No. 061 · Concept 3 · Combined (style day 5) · "Beneath the chalk / a current" · Onest SemiBold, sentence case.
// Story in one line: chalk streams are fed by springs filtered through chalk hills; the council's project brings that
//   natural flow back.
// Everyday thing: a lump of white chalk, and the clear stream running out of the ground beside it.
// Visual idea: the poster is the cutaway. Above the headline, the scamp's section through the hill: a surveyor with her
//   red flag on the meadow, the stream, and the blue veins of groundwater rising through the white chalk. Below it, the
//   current itself: a real brook thresholded in two flat inks. The headline sits on the line between them, where the
//   water comes up. Chalk + spring water = a chalk stream. A piece of chalk (the brief's 3D chalk boulder), photocopied
//   and thresholded on a card, is stuck on over the water like a specimen.
// Image: scamp 03 (the cutaway, an unusual diagram-like viewpoint), printed on the sheet bleeding off the top and sides;
//   Sargent's Brook and Meadow (the Met, image-04: clear water over stones) thresholded; object-1, the chalk boulder.
// What changed from the last combined concept (056 c4): the illustration is a band bleeding off three edges rather than
//   a box; the stuck-on piece is a photocopy of a 3D object rather than a texture.
// Headline arrangement: the middle band, the image owning top and bottom; "Beneath the chalk" edge to edge, "a current"
//   ranged right under it, interlocked, its baseline on the row-5 line; the small type tucked in beside "a current".
// Finish and paper: foil-colour on smooth, scanned: the type catches light like water against the flat inks.
// Mood check: curious, a little scientific, calm; the dark band is night-cool, not ominous (the water below is bright).
window.POSTER = async () => {
  const C = __CW__;
  seed(6131);
  const D = 'Onest', T = 'Onest';
  await fonts([`600 100px "${D}"`, `500 16px "${T}"`]);
  const sc = await img('/experiments/claude-posters/scamps/2026-12-02/scamp-03.png');
  const brook = await media('media/2026-12-02/image-04-2160.jpg');
  const chalk = trim(await media('media/2026-12-02/object-1.png'));
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);
  pencilGrid(g, [], [3.5, 5, 6], 6131, 0.18);

  // (01) the cutaway, printed on the sheet from the top edge to the row-3.5 line, bleeding off both sides
  const b1 = { x: 0, y: 0, w: W, h: M + 3.5 * ROW };
  const s1 = canvas(); clip(s1.g, b1, () => cover(s1.g, sc, b1, { crop: [0, 0.29, 1, 0.44], fy: 0.5 }));
  draw(g, s1); snap('place-illo', out);
  snapPalette(s1, b1, C.cols, C.remap || {});
  draw(g, s1); snap('step-snap-1', out);

  // (02) the current: Sargent's brook thresholded in two flat inks, from the row-6 line to the foot, bleeding
  const b2 = { x: 0, y: M + 6 * ROW, w: W, h: H - (M + 6 * ROW) };
  const bc = canvas(); clip(bc.g, b2, () => cover(bc.g, brook, b2, { crop: [0.05, 0.3, 0.9, 0.6] }));
  const BL = levels(bc, 0.03, 0.97);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, bc); snap('step-thr-1', p); }
  draw(g, tint(inter(lumMask(BL, pct(BL, 0.45), { blur: 0.5 }), rectMask(b2)), C.water[0]));
  if (CAPTURE) snap('step-thr-2', out);
  draw(g, tint(inter(lumMask(BL, pct(BL, 0.8), { blur: 0.5 }), rectMask(b2)), C.water[1]));
  snap('step-thr-3', out);

  // the headline in the middle band: "Beneath the chalk" edge to edge, "a current" ranged right, interlocked, its
  // baseline on the row-5 line
  const HS = inkSafe(C.lines, { font: D, weight: 600, size: 128, gap: 16, minGap: 6, word: 0.26 }, W - 2 * M, { preset: 'letterpress', wear: 0.07, spread: 0.15 });
  const [L0, L1] = HS.lines, base = (t) => t.base - t.box.y;
  const pitch = interlockPitch(L0, 'L', L1, 'R', 10);
  const bl1 = M + 5 * ROW, bl0 = bl1 - pitch;
  const head = canvas();
  const R = [place(head, L0, { left: M, top: bl0 - base(L0) }), place(head, L1, { right: W - M, top: bl1 - base(L1) })];

  // small type beside "a current": furniture on the left margin, subline after it, last baselines on the row-5 line
  const t = { font: T, size: 16, weight: 500, lead: 0.9, color: C.text };
  const room = R[1].x - 32 - M;
  const mc = canvas(10, 10).g; mc.font = `500 16px "${T}"`; mc.letterSpacing = '-0.32px';
  const fw = Math.ceil(Math.max(...C.furniture.map((l) => mc.measureText(l).width)));
  const sub = balance(C.subline, { ...t, minW: 180, maxW: Math.min(COL * 2.6, room - fw - 24), lines: [4, 4], strict: true });
  block(g, C.furniture, M, bl1, { ...t, anchor: 'bottom' });
  block(g, sub.lines, M + COL * 1.5, bl1, { ...t, anchor: 'bottom' });
  snap('text-small', out);
  snapLines(tint(head, C.type), R);
  const boxes = [b1];
  inkTrials(out, (gg, k) => { printAll(gg, C, { seed: 6132, bg: C.bg, boxes }); printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: 6133, light: 0.3 + 0.4 * k }); });
  printAll(g, C, { seed: 6132, bg: C.bg, boxes });
  printHead(g, head, C.type, C.finish, { bg: C.bg, seed: 6133, wear: HS.ink.wear, spread: HS.ink.spread });
  snap('printed', out);

  // (03) the stuck-on chalk: the boulder photocopied and thresholded on a white card over the water, one tape strip
  const b3 = cell(5.5, 6.5, 2, 1.25);
  const cardM = card(g, b3, C.scrap, 6134);
  const oc = canvas(); oc.g.fillStyle = '#fff'; oc.g.fillRect(b3.x, b3.y, b3.w, b3.h);
  clip(oc.g, b3, () => fit(oc.g, chalk, { x: b3.x + 8, y: b3.y + 8, w: b3.w - 16, h: b3.h - 16 }, { zoom: 0.9 }));
  const OL = levels(oc, 0.02, 0.98);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, inter(oc, cardM)); snap('step-copy-1', p); }
  // the chalk's shadows and pits in the ink, its white face left as the card
  draw(g, tint(inter(lumMask(OL, 1 - 0.56, { blur: 1.2, invert: true }), cardM), C.grain));
  snap('step-copy-2', out);
  tape(g, { x: b3.x + b3.w / 2 - 60, y: b3.y - 44, w: 120, h: 88 }, C.tape, 6135);
  snap('place-tape', out);
  stock(g, C.stock, 6136);
  scan(g, 6137);
  snap('final', out);
  return out;
};

// Snap every pixel inside r to the nearest of the day's colours, then apply the colourway's swap (remap: from → to).
function snapPalette(c, r, cols, remap) {
  const P = cols.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
  const to = cols.map((h, i) => (remap[h] ? [1, 3, 5].map((k) => parseInt(remap[h].slice(k, k + 2), 16)) : P[i]));
  const x0 = Math.round(r.x * K), y0 = Math.round(r.y * K), w = Math.round(r.w * K), h = Math.round(r.h * K);
  const id = c.g.getImageData(x0, y0, w, h), d = id.data;
  for (let p = 0; p < d.length; p += 4) {
    if (!d[p + 3]) continue;
    let bi = 0, bd = 1e9;
    for (let i = 0; i < P.length; i++) { const q = P[i], v = (d[p] - q[0]) ** 2 + (d[p + 1] - q[1]) ** 2 + (d[p + 2] - q[2]) ** 2; if (v < bd) { bd = v; bi = i; } }
    d[p] = to[bi][0]; d[p + 1] = to[bi][1]; d[p + 2] = to[bi][2];
  }
  c.g.putImageData(id, x0, y0);
}
