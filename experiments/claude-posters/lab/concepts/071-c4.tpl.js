// No. 071 · Concept 4 (Ben, 12 Dec: "do the photography version of 3") · "Make a wish / on Gemini" · the photo as shot.
// Composition: The same night photograph as concept 3, run full bleed exactly as it was taken, in its own colours: the
//   blue-white head-torch beam, the warm band of the Milky Way, the lone figure on the dark ridge. Nothing is
//   thresholded or recoloured; only the type is ours. Make a wish / on Gemini sits as a tight two-line block on the top
//   margin in Inter Tight SemiBold sentence case, in one palette colour, over the dark sky; the furniture and two sublines
//   stand in three ranged-left blocks on the black ridge along the bottom margin.
// Why: Ben asked why we never use a photograph as it is (STYLE.md rules 8-9, Rounds 12, 14 and 57 steer every image into
//   the palette and the print). This is the comparison: the photo as the photographer made it, crisp type in the day's
//   colours. No lime: the photo's own colour is the focal point (the beam), so a highlight would fight it.
// Image: design-03 (Josh Gordon, Unsplash), the same crop as concept 3.
// Finish and paper: crisp type on smooth stock, light enough that the photograph stays a photograph.
// Mood check: quiet, cold, a little awed; the real colours make it feel like a night you could stand in.
// photoPrint() lives in lib.js (STYLE.md Round 77).
window.POSTER = async () => {
  const C = __CW__;
  const D = 'Inter Tight', T = 'Inter Tight';
  await fonts([`600 100px "${D}"`, `400 16px "${T}"`]);
  const pic = await media('media/2026-12-12/design-03-2160.jpg');
  seed(7141);
  const out = canvas(), g = out.g;
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  snap('bg', out);
  const ph = boxed(pic, { x: 0, y: 0, w: W, h: H }, { crop: C.crop });
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, ph); snap('place-photo', p); }
  draw(g, C.photoFx && C.photoFx !== 'none' ? photoPrint(ph, C.photoFx, C) : ph);
  snap('step-print-1', out);

  const tx = { font: T, size: 16, weight: 400, lead: 1.15 };
  const furn = ['(Daily Poster)', '(No. 071)', '(Saturday 12 December)', '(BBC News)'];
  const sub1 = balance(C.sublines[0], { ...tx, minW: COL * 1.1, maxW: COL * 3 - 32, lines: [4, 4], strict: true });
  const sub2 = balance(C.sublines[1], { ...tx, minW: COL * 1.4, maxW: COL * 2 - 16, lines: [4, 4], strict: true });
  const sm = canvas(), yb = H - M - Math.round(3 * 16 * tx.lead + 16 * 0.73);
  [[furn, M], [sub1.lines, M + COL * 3], [sub2.lines, M + COL * 6]].forEach(([ls, x]) => block(sm.g, ls, x, yb, tx));
  draw(g, tint(sm, C.text));
  snap('text-small', out);

  const HS = inkSafe(['Make a wish', 'on Gemini'], { font: D, weight: 600, size: 200, gap: C.gap ?? 4, minGap: 4, word: 0.18 }, W - 2 * M, { finish: C.finish });
  const lines = spreadWords(HS.lines, W - 2 * M, { maxShort: 0.14 });
  const head = canvas(), R = pinInterlock(head, lines, ['L', 'L'], 2, 10);
  snapLines(tint(head, C.type), R);
  const pr = (gg, k) => printHead(gg, head, C.type, C.finish, { bg: '#000000', seed: 7142, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 7143);
  snap('final', out);
  return out;
};
