// No. 081 (second set, 5.6) · Concept 3 · Combined · "Beneath Alexander's / classroom floor" · PP Right Gothic Tall Black.
// Composition: A flat vivid pink sheet. Two tall, heavy black lines, one on the top margin and one on the bottom margin, both
//   centred, and everything between them is a hole in the ground. The earth has been cut to a corner, seen from above and
//   bleeding off both sides, its layers drawn in dark line with one flat shade, and at the bottom of the cut lies the one
//   thing filled in: a white mosaic floor with a black key pattern and a single green leaf, almost as wide as the sheet.
//   The cut's lower edges run down to a point over the second line. Small type sits in the two empty corners beside it.
// Story in one line: a mosaic has been lying under the ground where Aristotle taught Alexander.
// Everyday thing: a hole in the ground, and not knowing what is under your feet.
// Visual idea: the headline is excavated. You read Beneath Alexander's, go down through the soil, and find classroom floor
//   at the bottom; the only bright thing on the sheet is what was buried.
// Image: scamp 02 (passed the limb check; the boldest view that passed), cropped right in to the cut itself, the hillside
//   and its two visitors left out (081b-assets.py); the floor is the drawing's own, printed as one flat plate.
// Compared, once designed, with the morning's set: its concept 2 had the same scamp whole, the same headline as one block at
//   the foot and only the floor in colour, so this was recropped to the cut and the headline split above and below it.
// Arrangement: centred top and bottom, round a centred image (Rounds 15 and 59).
// Type: PP Right Gothic Tall Black, sentence case as in its Tall specimen; small type Right Grotesk Text (its pairing list).
// Finish and paper: screen on smooth, folded in four (Round 97). The colour ground, the one of the three. Highlight: the leaf.
// Mood check: bright and curious; the pink keeps the dark layer from reading as a grave.
window.POSTER = async () => {
  const C = __CW__; seed(8131);
  const D = 'PPRightGothic-TallBlack', T = 'PPRightGroteskText-Regular'; await fonts([`100px "${D}"`, `16px "${T}"`]);
  const pit = await img('/experiments/claude-posters/lab/concepts/081b-pit.png');
  const out = canvas(), g = out.g; g.fillStyle = C.bg; g.fillRect(0, 0, W, H); snap('bg', out);
  const HS = inkSafe(C.lines, { font: D, weight: 400, size: 240, gap: 30, minGap: 12, word: 0.15 }, W - 2 * M, { preset: 'screen', wear: .07, spread: .15, finish: 'screen' });
  const L = HS.lines, head = canvas(), R = [];
  R[1] = place(head, L[1], { cx: W / 2, bottom: H - M }); R[0] = place(head, L[0], { cx: W / 2, top: M });
  console.log('size', HS.size, 'gap', HS.gap, R.map((r) => [r.x, r.y, r.x + r.w, r.y + r.h].map(Math.round)).join(' | ')); L.forEach((l) => console.log(pairGaps(l)));

  // the cut, its point on the centre line, the same gap from its top corner to the first line and from its point to the second
  const u = C.scale, src = canvas(); src.g.imageSmoothingEnabled = K !== 2; const y0 = 943 * u, y1 = 1645 * u, lo = R[0].y + R[0].h, oy = Math.round(((lo + R[1].y) / 2 - (y0 + y1) / 2) * K) / K, ox = Math.round((W / 2 - 673 * u) * K) / K;
  src.g.drawImage(pit, ox, oy, 1342 * u, pit.height / pit.width * 1342 * u); console.log('cut from', y0 + oy, 'to', y1 + oy, 'gap', y0 + oy - lo);
  const px = src.g.getImageData(0, 0, src.width, src.height).data, SW = src.width;
  const cls = (i) => (px[i + 3] < 128 ? -1 : px[i + 1] > px[i] + 90 ? 3 : px[i] < 32 ? 0 : px[i] < 96 ? 1 : 2);
  const layer = (k) => { const c = canvas(), id = c.g.createImageData(c.width, c.height), d = id.data; for (let i = 0; i < d.length; i += 4) if (cls(i) === k) d[i] = d[i + 1] = d[i + 2] = d[i + 3] = 255; c.g.putImageData(id, 0, 0); return c; };
  const line = layer(0), shade = layer(1), floor = layer(2), leaf = layer(3);
  if (C.shade) draw(g, tint(inkEdge(shade, .3, 8132), C.shade));
  draw(g, tint(line, C.line)); snap('place-illustration', out);
  draw(g, tint(floor, C.floor)); draw(g, tint(line, C.line)); draw(g, tint(leaf, C.hl)); snap('shape-floor', out);
  // small type in the two corners under the cut, last baselines on a half-row line of the grid
  const t = { font: T, size: 16, weight: 400, lead: 0.98, color: C.text }, y = M + C.smallRow * ROW, sm = canvas();
  const s1 = balance(C.subline, { ...t, minW: 170, maxW: 300, lines: [4, 4], strict: true });
  block(sm.g, C.furniture, M, y, { ...t, anchor: 'bottom' }); block(sm.g, s1.lines, W - M, y, { ...t, anchor: 'bottom', align: 'right' }); console.log(s1.lines, 'gap to head', Math.round(R[1].y - y));
  draw(g, sm); snap('text-small', out);
  snapLines(tint(head, C.type), R);
  const pr = (gg, f) => draw(gg, typePrint(head, HS.size * f, C.type, { finish: 'screen', bg: C.bg, seed: 8136 }));
  inkTrials(out, (gg, k) => pr(gg, k)); pr(g, 1); snap('printed', out);
  paperTexture(g, 'smooth', 8137, { ink: 0.1 }); crease(g); snap('final', out); return out;
};
