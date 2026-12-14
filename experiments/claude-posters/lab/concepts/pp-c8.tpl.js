// TEST (14 Dec 2026, STYLE Round 87): No. 072 concept 1C re-set in Editorial New Ultralight Italic from Ben's library, the way its specimen sets it.
// No. 072 · Concept 1 · "The smallest / tree twinkles" · CLASSIC (a described day with no descriptions left: the
//   @grapharchive account couldn't be read and descriptions.json has none unused, so classic concepts fill the day).
// Composition: A towering fir, black against a dusk sky that runs from violet at the top to burning orange low down,
//   fills the whole sheet exactly as it was photographed, printed as a riso with the plates a hair out of register.
//   The smallest is one line across the top margin, edge to edge, in pale Outfit SemiBold sentence case, crossing the
//   tree's tip; tree twinkles answers it on the bottom margin over the black ground, centred, so the two lines frame
//   the tree like an hourglass. The furniture and the third subline sit in the calm violet sky on either side of the
//   tip, just under the top line, each block centred on its own columns. Nothing else: the giant tree and two lines of
//   type.
// Story in one line: chemists built a fir-tree-shaped molecule from 56 atoms, the world's tiniest Christmas tree.
// Everyday thing: the town's big Christmas tree, the tallest one everyone competes over.
// Visual idea (the tallest kind of tree + "the smallest tree" = the scale joke the story is): the poster shows the
//   grandest fir imaginable and calls it the smallest, so the sentence does the shrinking; the subline (cities raise the
//   tallest tree, scientists went the other way) closes the loop.
// Image: design-05 (Bernd Dittrich, Unsplash), a lone fir silhouetted against a colourful sunset: the clearest fir
//   outline in the brief, and it can carry the story on its own.
// Treatment: a photograph as shot (STYLE Round 77), its own colours, through photoPrint 'riso' (mis 2): it is riso's
//   turn after 071's matte. The highlight is left out: the sunset is the focal colour.
// Headline arrangement: centred top and bottom (hourglass, one line each), round a centred subject.
// Type: Outfit SemiBold, sentence case (the text face as the headline).
// Finish and paper: riso headline on uncoated stock (Round 77's riso pairing); the riso photo print gentler after Ben's
//   note (mis 1, grain 6), so the enlarged photo doesn't read as pixels.
// Revised 13 Dec (Ben): the tree centred horizontally, the photo enlarged cleanly.
// Mood check: warm, quiet, a little wry; festive dusk, not gloomy.
window.POSTER = async () => {
  const C = __CW__;
  const D = 'PPEditorialNew-UltralightItalic', T = 'PPNeueMontrealText-Book';
  await fonts([`600 100px "${D}"`, `400 16px "${T}"`]);
  // Ben, 13 Dec ("centre the tree horizontally"; the photo "looks kind of pixelated"): design-05 is only a 1600 px copy,
  // so the crop centred on the tree is enlarged once, properly; then (Ben, 13 Dec: "rotate it so the trunk goes
  // vertically upwards, directly on the central grid line") the photo is turned 0.94 degrees clockwise about the trunk
  // (it leaned about 26 px over its height) and cropped with the trunk on x = 540 from tip to base,
  // (soft 0.6 px blur to clear the JPEG blocks, Lanczos to 2160 x 3056, light unsharp), saved beside this template
  const pic = C.photo ? await img(C.photo) : await media('media/2026-12-13/design-05-2160.jpg');
  seed(7201);
  const out = canvas(), g = out.g;
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  snap('bg', out);
  const ph = canvas(); ph.g.imageSmoothingQuality = 'high'; cover(ph.g, pic, { x: 0, y: 0, w: W, h: H }, C.photo ? {} : { crop: C.crop });
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, ph); snap('place-photo', p); }
  draw(g, photoPrint(ph, C.photoFx, C));
  snap('step-print-1', out);

  // headline: one line on the top margin, one on the bottom margin, centred, the wider edge to edge
  const HS = inkSafe(['The smallest', 'tree twinkles'], { font: D, weight: 600, size: 200, gap: C.gap ?? 2, minGap: 3, word: 0.2 }, W - 2 * M, { finish: C.finish });
  const head = canvas(), R = pinInterlock(head, HS.lines, ['C', 'C'], 1, 10);
  HS.lines.forEach((l) => console.log(l.text, Math.round(l.box.w), HS.size));

  // small type: furniture and subline 3 in the violet sky either side of the tip, first caps on the doubled-grid line
  // under the top line (at least 40 px clear), mirrored on the two margins so the pair stays symmetrical round the tree
  // (centred on the column lines, the subline touched a branch tip)
  const tx = { font: T, size: 16, weight: 400, lead: 1.15 };
  const furn = ['(Daily Poster)', '(No. 072)', '(Sunday 13 December)', '(The Guardian)'];
  const sub = balance(C.sublines[2], { ...tx, minW: COL * 1.6, maxW: COL * 2 - 8, lines: [4, 4], strict: true });
  const r0 = R[0], yTop = M + Math.ceil((r0.y + r0.h + 40 - M) / ROW2) * ROW2;
  const sm = canvas();
  block(sm.g, furn, M, yTop, { ...tx, align: 'left' });
  block(sm.g, sub.lines, W - M, yTop, { ...tx, align: 'right' });
  window.__info = { size: HS.size, R, yTop, sub: sub.lines, busy: busyBehind(out, { x: M, y: yTop, w: COL * 3, h: 80 }) };
  draw(g, tint(sm, C.text));
  snap('text-small', out);

  snapLines(tint(head, C.type), R);
  const pr = (gg, k) => printHead(gg, head, C.type, C.finish, { bg: '#2a1a40', seed: 7202, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 7203);
  snap('final', out);
  return out;
};
