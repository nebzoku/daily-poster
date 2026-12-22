// No. 081 · Concept 3 · Combined · "STONES / THAT / REMEMBER / ARISTOTLE" · Tenor Sans (the brief's display face) in
//   capitals, one word per line stretched from the top margin to the bottom margin, ranged left in the plain column
//   (Rounds 46 and 56), ARISTOTLE filling the column; small type in Spectral (the brief's text face).
// grid: 32
// Composition: An off-white sheet split on a line of the 32 grid. The right part, bleeding off the top, the right and
//   the foot, is the illustration seen from the ground: a marble bust of a bearded philosopher towering on its plinth
//   between two leaning columns, raising a sprig of olive, two small visitors looking up at him. It is printed in one
//   pink ink as grain alone, no outlines: the sky is thick with dots, the marble almost bare paper, so the statue is lit
//   only by how dense the grain is. The sprig is the one green thing, solid. The left part is plain paper holding the
//   headline in carved capitals, one word per line, the first on the top margin and ARISTOTLE on the bottom margin,
//   the column's full width. The subline sits under THAT and the furniture under REMEMBER, ranged left on 32-grid rows.
// Story in one line: the mosaic was found at the school where Aristotle taught Alexander the Great.
// Everyday thing: a marble bust in a museum, looked up at from below.
// Visual idea: stone + memory = the story. The statue is made of nothing but grains (like a mosaic is made of nothing but
//   stones), and the words beside it are cut like an inscription: the stones remember him.
// Image: scamp 03 (a very low worm's-eye up the statue and columns; passed the limb checker; the drawing already leaves
//   the left column plain for the type). The bust is a generic bearded philosopher, not a portrait.
// Combined: a variation that goes the other way from 081 1 and 2: the drawing printed on the sheet as coarse grain
//   (stipple) in a single ink, not as cells or a copy; the scanned sheet with its folds.
// Moodboard move (digest 2026-w52, Imagery and treatment): "Letters lit by grain", no outlines, the depth only from how
//   dense the dots are, applied to the statue instead of letters; on the 32 grid.
// Type: Tenor Sans, the brief's display face ("the clean, carved-capital calm of classical inscriptions"), set as an
//   inscription in capitals with open, even tracking; Spectral for the small type.
// Finish and paper: riso on uncoated (the grain already reads as a riso pull; the headline sits on plain paper, so the
//   sheet is printed whole), scanned with the folds.
// Mood check: reverent and warm; the bust looks up, the visitors look up at him.
window.POSTER = async () => {
  const C = __CW__;
  seed(8301);
  const D = 'Tenor Sans', T = 'Spectral';
  await fonts([`400 100px "${D}"`, `400 16px "${T}"`]);
  const sc = await img(C.scamp);
  const out = canvas(), g = out.g;
  g.fillStyle = C.paper; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the drawing, slid right so its own plain column ends exactly on the 32-grid line C.col (Round 55: C.inset)
  const px = g32(C.col, 0).x, scale = W / sc.width * C.zoom, dx = px - C.edge * sc.width * scale;
  const src = canvas(); src.g.drawImage(sc, dx, C.dy, sc.width * scale, sc.height * scale);
  const panel = { x: px, y: 0, w: W - px, h: H };
  const pic = canvas(); clip(pic.g, panel, () => draw(pic.g, src));
  draw(g, pic); snap('place-illustration', out);

  // the sprig: the drawing's green, kept solid in the highlight
  const sprig = (() => { const c = canvas(); draw(c.g, pic); const id = c.g.getImageData(0, 0, c.width, c.height), d = id.data; for (let p = 0; p < d.length; p += 4) { const gr = d[p + 1] - Math.max(d[p], d[p + 2]); d[p] = d[p + 1] = d[p + 2] = 255; d[p + 3] = gr > 45 ? 255 : 0; } c.g.putImageData(id, 0, 0); return alphaThr(blurred(c, 0.8), 0.5); })();
  // grain: the drawing softened (so its outlines go), then each cell inked by its darkness
  const soft = canvas(); soft.g.filter = `blur(${C.soften * K}px)`; draw(soft.g, pic); soft.g.filter = 'none';
  const sp = canvas(); clip(sp.g, panel, () => draw(sp.g, soft));
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, tint(cut(stipple(sp, C.cell * 2.5, C.gamma, C.lo, C.hi, 3), sprig), C.ink)); snap('step-grain-1', p); }
  const grainM = cut(stipple(sp, C.cell, C.gamma, C.lo, C.hi, 3), sprig);
  g.fillStyle = C.paper; g.fillRect(0, 0, W, H);
  draw(g, tint(grainM, C.ink)); snap('step-grain-2', out);
  draw(g, tint(sprig, C.hl)); snap('place-sprig', out);

  // the headline: one word per line, stretched top margin to bottom margin, ranged left in the column, the widest
  //   word filling the column (M to one 32-grid column short of the panel)
  const colW = g32(C.col - 1, 0).x - M;
  const HS = inkSafe(C.lines, { font: D, weight: 400, size: 120, gap: C.gap, minGap: 10, word: 0.3 }, colW, { preset: 'riso', wear: 0.3, spread: 0.25, finish: C.finish });
  const L = HS.lines, head = canvas();
  const R = stretchStack(head, L, L.map(() => 'L'));
  console.log('size', HS.size, 'gap', HS.gap.toFixed(1), JSON.stringify(R.map((r) => [r.x, r.y, r.w, r.h].map(Math.round))), 'col', Math.round(colW));

  // small type, ranged left on the margin: the subline under THAT, the furniture under REMEMBER, first caps on 32-grid rows
  const t = { font: T, size: 16, weight: 400, lead: 0.9, color: C.text };
  const rowUnder = (r) => Math.ceil((r.y + r.h + C.clear - M) / GY32);
  const sub = balance(C.subline, { ...t, minW: 200, maxW: Math.min(300, colW), lines: [4, 4], strict: true });
  const r1 = block(g, sub.lines, M, g32(0, rowUnder(R[1])).y, t);
  const r2 = block(g, C.furniture, M, g32(0, rowUnder(R[2])).y, t);
  console.log('small', JSON.stringify(sub.lines), 'rows', rowUnder(R[1]), rowUnder(R[2]), 'room under', Math.round(R[2].y - r1.y - r1.h), Math.round(R[3].y - r2.y - r2.h));
  snap('text-small', out);

  snapLines(tint(head, C.type), R);
  inkTrials(out, (gg, k) => printHead(gg, head, C.type, C.finish, { bg: C.paper, seed: 8304, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) }));
  printHead(g, head, C.type, C.finish, { bg: C.paper, seed: 8304, wear: HS.ink.wear, spread: HS.ink.spread });
  snap('printed', out);
  stock(g, C.stock, 8305);
  scan(g, 8306, { amount: 0.55 });
  snap('final', out);
  return out;
};
