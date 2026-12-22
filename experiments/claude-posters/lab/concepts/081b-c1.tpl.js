// grid: 32
// No. 081 (second set, 5.6) · Concept 1 · Combined · "Lessons / set / in stone" · PP Museum Ultrabold, sentence case.
// Composition: An off-white sheet. A colossal marble hand rises out of the bottom right corner on a long bare forearm
//   and holds up one sprig of olive, the only green thing there is, just under the first word. The fingers are cleanly
//   drawn in dark line with one flat shade; down past the wrist the drawing breaks into small square stones, tighter
//   and coarser towards the elbow, until the arm is a mosaic. Three lines in vivid pink, evenly spaced from
//   the top margin to the bottom one: Lessons and in stone run edge to edge, set stays short and leaves the arm its side
//   of the sheet, and the last word is printed straight over the mosaic arm, stone on stone. The rest is bare paper, with two small blocks of text level with the sprig.
// Story in one line: a floor made of small stones has come up at the school where Aristotle taught.
// Everyday thing: a teacher holding something up for the class to look at.
// Visual idea: object + subject = story. The teacher's raised hand (the lesson) turns into tesserae (the stone).
// Image: scamp 03 (passed the limb check): the statue's raised hand and forearm lifted out along the drawing's own outline
//   (081b-assets.py), nothing redrawn. The mosaic half samples the same drawing on the 64 x 64 grid (Round 106).
// Arrangement: three lines stretched top margin to bottom margin, all ranged left (Round 46).
// Type: PP Museum, a humanist sans with flared, cut-looking strokes; its specimen sets sentence case. Small type Spectral.
// Finish and paper: letterpress on rough. Highlight: the olive sprig only.
// Mood check: calm, a little grand, a teacher's gesture rather than a threat.
window.POSTER = async () => {
  const C = __CW__; seed(8111);
  const D = 'PPMuseum-Ultrabold', T = 'Spectral'; await fonts([`100px "${D}"`, `500 16px "${T}"`]);
  const hand = await img('/experiments/claude-posters/lab/concepts/081b-hand.png');
  const out = canvas(), g = out.g; g.fillStyle = C.paper; g.fillRect(0, 0, W, H); snap('bg', out);

  // the hand: four flat tones (line, shade, stone, sprig) from the cut-out, each tinted from the colourway
  const hs = C.hand, src = canvas(); src.g.imageSmoothingQuality = 'high'; src.g.drawImage(hand, hs.x, hs.y, hand.width * hs.s, hand.height * hs.s);
  const sd = src.g.getImageData(0, 0, src.width, src.height), px = sd.data, SW = src.width;
  const cls = (i) => (px[i + 3] < 128 ? -1 : px[i + 1] > px[i] + 90 ? 3 : px[i] < 64 ? 0 : px[i] < 192 ? 1 : 2);
  const names = ['line', 'shade', 'stone', 'hl'];
  const layer = (test) => { const c = canvas(), id = c.g.createImageData(c.width, c.height), d = id.data; for (let y = 0; y < c.height; y++) for (let x = 0; x < SW; x++) { const i = (y * SW + x) * 4, k = cls(i); if (k >= 0 && test(k, x / K, y / K)) d[i] = d[i + 1] = d[i + 2] = d[i + 3] = 255; } c.g.putImageData(id, 0, 0); return c; };
  if (CAPTURE) { const p = canvas(); draw(p.g, out); for (const k of [2, 1, 0, 3]) draw(p.g, tint(layer((q) => q === k), C[names[k]])); snap('place-illustration', p); }

  // tesserae: the 64 x 64 grid's cells below the wrist, joining the drawing along a loose stepped edge
  const n = 64, cw = (W - 2 * M) / n, ch = (H - 2 * M) / n, stones = [], laid = new Set();
  for (let r = 0; r < n + 1; r++) for (let c = 0; c < n + 1; c++) {
    const x = M + c * cw, y = M + r * ch, along = (r - C.edge.row) + (c - 32) * C.edge.slope; seed(c * 131 + r * 977 + 5);
    if (along < rand() * C.edge.loose) continue;
    const cnt = [0, 0, 0, 0]; let tot = 0;
    for (let v = 0; v < 8; v++) for (let u = 0; u < 6; u++) { const X = Math.round((x + (u + .5) / 6 * cw) * K), Y = Math.round((y + (v + .5) / 8 * ch) * K); if (X >= SW || Y >= src.height) continue; tot++; const k = cls((Y * SW + X) * 4); if (k >= 0) cnt[k]++; }
    laid.add(c + ',' + r);
    const on = cnt[0] + cnt[1] + cnt[2]; if (on < tot * 0.42) continue;
    let k = cnt[0] > on * 0.3 ? 0 : cnt[1] > cnt[2] ? 1 : 2; const q = rand();
    stones.push({ x, y, k, alt: q });
  }
  const inCell = (x, y) => laid.has(Math.floor((x - M) / cw) + ',' + Math.floor((y - M) / ch));
  for (const k of [2, 1, 0, 3]) draw(g, tint(inkEdge(layer((q, x, y) => q === k && !inCell(x, y)), k === 3 ? 0 : 0.3, 8113 + k), C[names[k]]));
  const J = C.joint;
  const lay = (gg) => stones.forEach((s, i) => { seed(9000 + i); const j = () => (rand() - .5) * 1.7; gg.fillStyle = s.k === 0 ? C.line : s.k === 1 ? (s.alt < .2 ? C.shade2 : C.shade) : (s.alt < .16 ? C.stone2 : C.stone);
    gg.beginPath(); gg.moveTo(s.x + J + j(), s.y + J + j()); gg.lineTo(s.x + cw - J + j(), s.y + J + j()); gg.lineTo(s.x + cw - J + j(), s.y + ch - J + j()); gg.lineTo(s.x + J + j(), s.y + ch - J + j()); gg.closePath(); gg.fill(); });
  const grout = canvas(); grout.g.fillStyle = '#fff'; stones.forEach((s) => grout.g.fillRect(s.x, s.y, cw + .3, ch + .3)); draw(g, tint(grout, C.grout)); lay(g);
  snap('step-pixel-1', out);

  // the headline
  const HS = inkSafe(C.lines, { font: D, weight: 400, size: 288, gap: 26, minGap: 14, word: 0.128 }, W - 2 * M, { preset: 'letterpress', wear: .07, spread: .15, finish: 'letterpress' });
  const head = canvas(), R = stretchStack(head, HS.lines, ['L', 'L', 'L']);
  console.log('size', HS.size, 'gap', HS.gap, R.map((r) => [r.x, r.y, r.x + r.w, r.y + r.h].map(Math.round)).join(' | ')); HS.lines.forEach((l) => console.log(pairGaps(l)));

  // small type: two blocks between the first two lines, first caps on a 32-grid row
  const t = { font: T, size: 16, weight: 500, lead: 0.98, color: C.text }, y = M + C.smallRow * GY32, sm = canvas();
  const s1 = balance(C.subline, { ...t, minW: 170, maxW: 330, lines: [4, 4], strict: true });
  block(sm.g, C.furniture, M, y, t); const r1 = block(sm.g, s1.lines, M, y + 3 * GY32, t); console.log(s1.lines, r1.x + r1.w);
  draw(g, sm); snap('text-small', out);
  snapLines(tint(head, C.type), R);
  const pr = (gg, f) => draw(gg, typePrint(head, HS.size * f, C.type, { finish: 'letterpress', bg: C.paper, seed: 8116 }));
  inkTrials(out, (gg, k) => pr(gg, k));
  pr(g, 1); snap('printed', out);
  paperTexture(g, 'rough', 8117, { ink: 0.11 }); snap('final', out); return out;
};
