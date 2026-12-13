// No. 072 · Concept 3 · "O molecular Christmas tree" (with the other two headlines) · CLASSIC, the EDITORIAL concept
//   (Round 41: all three brief headlines at one size, hierarchy by colour), filling a described day.
// Composition: A pale paper sheet with one large circle in the middle, the round field of view you see down a
//   microscope. Inside it, an 1854 photograph: a young woman bent over her microscope, framed by a wreath of fern
//   fronds that look like sprigs of fir, cut into two inks, the brown ground turned to a strong field of the vivid, the
//   shadowed vignette navy, the fronds and her blouse left as bare paper. On the microscope's stage, where the slide
//   goes, one tiny square of the highlight: the tree, too small to see. Below the circle, the three brief headlines sit
//   as a tight three-line stack on the bottom margin in Outfit Medium sentence case, one size, centred, O molecular
//   Christmas tree in navy and the other two ghosted grey. The furniture and the second subline stand in two small
//   centred blocks on the top margin, either side of the circle's top.
// Story in one line: a fir-tree-shaped molecule, 1/50,000th the width of a hair, visible only under a microscope.
// Everyday thing: looking down a microscope at school, and "O Christmas Tree" (O Tannenbaum), the carol everyone knows.
// Visual idea (a microscope's field of view + a wreath of fir-like fronds + one pink speck on the slide = the tree you
//   need a microscope to see): the poster is the view down the eyepiece, and the subject is the speck.
// Image: image-02, Thereza Dillwyn Llewelyn with her microscope (John Dillwyn Llewelyn, ca. 1854, The Met, CC0): a
//   scientist at a microscope inside a frond wreath, the story's two halves in one picture.
// Treatment: threshold into two inks on a paper ground (Round 42: one strong field of colour), housed in a circle.
// Headline arrangement: editorial stack, all three headlines one line each, centred on the bottom margin.
// Type: Outfit Medium sentence case (the text face as the headline), interlocked at one leading.
// Finish and paper: letterpress on smooth.
// Mood check: curious, gentle, Victorian wonder with a festive wink.
window.POSTER = async () => {
  const C = __CW__;
  seed(7221);
  const D = 'Outfit', T = 'Outfit';
  await fonts([`500 100px "${D}"`, `400 16px "${T}"`]);
  const pic = await media('media/2026-12-13/image-02-2160.jpg');
  const out = canvas(), g = out.g;
  g.fillStyle = C.paper; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the headline stack first: three lines, one leading (the largest any pair needs), last ink on the bottom margin
  const texts = ['O molecular Christmas tree', 'A fir built atom by atom', 'The smallest tree twinkles'];
  const HS = inkSafe(texts, { font: D, weight: 500, size: 96, gap: C.gap ?? 4, minGap: 3, word: 0.22 }, W - 2 * M, { finish: C.finish });
  const L = spreadWords(HS.lines, W - 2 * M, { maxShort: 0.03 }), base = (t) => t.base - t.box.y;
  const pitch = Math.max(interlockPitch(L[0], 'C', L[1], 'C', 6), interlockPitch(L[1], 'C', L[2], 'C', 6));
  const bLast = H - M - (L[2].box.h - base(L[2]));
  const heads = L.map((t, i) => { const c = canvas(); const r = place(c, t, { cx: W / 2, top: bLast - (2 - i) * pitch - base(t) }); return { c, r }; });
  const R = heads.map((h) => h.r);
  L.forEach((l) => console.log(l.text, Math.round(l.box.w), HS.size, Math.round(pitch)));

  // small type on the top margin: furniture and subline 2 centred on columns 0-3 and 5-8
  const tx = { font: T, size: 16, weight: 400, lead: 1.15 };
  const furn = ['(Daily Poster)', '(No. 072)', '(Sunday 13 December)', '(The Guardian)'];
  const sub = balance(C.sublines[1], { ...tx, minW: COL * 1.6, maxW: COL * 2.8, lines: [4, 4], strict: true });
  const sm = canvas();
  const rF = block(sm.g, furn, M + COL * 1.5, M, { ...tx, align: 'center' });
  const rS = block(sm.g, sub.lines, W - M - COL * 1.5, M, { ...tx, align: 'center' });
  const bandB = Math.max(rF.y + rF.h, rS.y + rS.h);

  // the circle: seven columns wide (half-column lines), centred, the same gap above and below it
  const D0 = COL * 7, gapC = (R[0].y - bandB - D0) / 2, cy = bandB + gapC + D0 / 2;
  const circ = { x: W / 2 - D0 / 2, y: cy - D0 / 2, w: D0, h: D0, round: true };
  const src = canvas(); clip(src.g, circ, () => cover(src.g, pic, circ, { crop: C.crop }));
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, src); snap('place-photo', p); }
  const Lv = C.raw ? src : levels(src, C.lo ?? 0.25, C.hi ?? 0.85);   // raw: the print's own tones (the sepia is already even)
  const disc = circleMask(W / 2, cy, D0 / 2);
  // (lumMask's invert flips the luminance, so 'darker than t' is 1 - t)
  const ink = canvas();
  draw(ink.g, tint(disc, C.paper));
  draw(ink.g, tint(inter(lumMask(Lv, 1 - (C.t2 ?? 0.62), { invert: true, soft: 0.01 }), disc), C.mid));
  draw(ink.g, tint(inter(lumMask(Lv, 1 - (C.t1 ?? 0.3), { invert: true, soft: 0.01 }), disc), C.dark));
  draw(g, ink);
  snap('step-thr-1', out);
  // the speck on the slide
  const cr = C.crop, hx = circ.x + (C.hlImg[0] - cr[0]) / cr[2] * D0, hy = circ.y + (C.hlImg[1] - cr[1]) / (cr[2] * pic.naturalWidth / pic.naturalHeight) * D0;
  g.fillStyle = C.hl; g.fillRect(Math.round(hx - 5), Math.round(hy - 5), 10, 10);
  snap('place-speck', out);

  draw(g, tint(sm, C.text));
  snap('text-small', out);
  window.__info = { size: HS.size, pitch, R, rF, rS, gapC, circ, sub: sub.lines, hx, hy };

  const headC = canvas(); heads.forEach((h, i) => draw(headC.g, tint(h.c, i ? C.ghost : C.type)));
  snapLines(headC, R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 7222, wear: 0.14 * k, spread: Math.min(0.85, 0.22 * k) });
    heads.forEach((h, i) => printHead(gg, h.c, i ? C.ghost : C.type, C.finish, { bg: C.paper, seed: 7223 + i, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) }));
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 7225);
  snap('final', out);
  return out;
};
