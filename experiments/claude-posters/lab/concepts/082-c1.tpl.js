// No. 082 · Concept 1 · "Both / halves / come / home" · CLASSIC · PP Gatwick Jet Bold, sentence case
// grid: 32
// Composition: A sheet of pale grey board, two thirds of it bare. Down the left half stand two tall solid shapes run
//   into each other side by side, the two rockets from a 17th-century fireworks design (one with a pointed cap, one
//   wrapped and blunt), reduced to flat silhouettes with no inside detail and pressed into the card in magenta foil,
//   the pointed one from the top margin to the bottom margin, the blunt one standing on the bottom margin beside it, a
//   hairline of card between them, so the pair reads as one object in two halves. To the right, in its own column from 32-grid column 18 to the right
//   margin, the headline one word per line, Both / halves / come / home, stretched from the top margin to the bottom
//   margin in PP Gatwick Jet Bold sentence case, plain dark ink, halves running the full width of the column. Under
//   Both, on a 32-grid row, the two sublines side by side; under halves the furniture; one small
//   yellow square ends the furniture. Nothing is printed under the foil.
// Story in one line: SpaceX's Starship came back from orbit on Flight 16 and the launch tower's arms caught the upper
//   stage after the booster: the first time both stages of an orbital rocket have been recovered.
// Everyday thing: a rocket in two parts, the booster and the ship, both coming back to the pad instead of falling into
//   the sea.
// Visual idea (two rocket halves + pressed side by side into one shape = both halves home, together again): the two
//   silhouettes are the two stages, joined back into one solid thing on the card.
// Image: image-01, the Met's "Design of fireworks: two views of a rocket" (Italian, 1650 to 1750, CC0): two rockets
//   drawn side by side, one pointed and one blunt, so the pair reads as two stages without being the stock rocket
//   icon (Round 92); cut out by colour against the paper, holes filled, edges smoothed, nothing redrawn.
// Type: PP Gatwick (Pangram Pangram; type-specimens.md, 23 Dec: Valerio Monopoli's calligraphic sans with three
//   optical families named after aircraft, Glider, Jet and Jumbo; specimen sentences in sentence case). So the
//   headline is Jet Bold, the middle of the optical axis, in sentence case, tight; the small type in Jumbo (the
//   low-contrast cut "for body text and subtitles") Bold, as a sans on board (Round 100).
// MOODBOARD: digest 2026-w52, Try this week 3, "One shape, pressed into card" (Walk A Thought for Gob): the story's
//   subject as one solid silhouette, two of them set together as one large shape, foil-colour in the vivid on
//   board with nothing printed under it, the headline beside it in plain ink, the small type Bold. Changed: the
//   source's three ovals become the two rocket halves (the fact: two stages came home). On the 32 x 32 grid.
// Finish and paper: the shapes foil-colour (magenta) and the headline letterpress in the dark, on board (Round 76: a
//   foil goes on heavy board; Round 94: on flat stock).
// Headline arrangement: the stretched one word per line, ranged left in a column beside the shape (Round 46).
// Mood check: proud and quiet, a crafted object on card, not a cartoon rocket.
const SETUP = async (C) => {
  const D = 'PPGatwick-JetBold', T = C.textFont ?? 'PPGatwick-JumboBold', N = 8211;
  await fonts([`400 100px "${D}"`, `400 16px "${T}"`]);
  const ship = await img('/experiments/claude-posters/lab/concepts/082-c1-rocket-b.png');
  const boost = await img('/experiments/claude-posters/lab/concepts/082-c1-rocket-a.png');
  seed(N);

  // the two silhouettes at ONE scale (the same size, as drawn): the pointed one fills the top margin to the bottom
  // margin; the blunt one stands on the bottom margin, its right edge on 32-grid column C.boostCol, merging into the first
  const s = (H - 2 * M) / ship.height;
  const sw = ship.width * s, bw = boost.width * s, bh = boost.height * s;
  const bx = M + sw - C.overlap, by = H - M - bh;
  const shipR = { x: M, y: M, w: sw, h: H - 2 * M }, boostR = { x: bx, y: by, w: bw, h: bh };
  const shp = canvas(); shp.g.imageSmoothingQuality = 'high'; shp.g.drawImage(ship, shipR.x, shipR.y, shipR.w, shipR.h);
  const bst = canvas(); bst.g.imageSmoothingQuality = 'high'; bst.g.drawImage(boost, boostR.x, boostR.y, boostR.w, boostR.h);
  const shape = alphaThr(union(shp, bst), 0.5);

  // the headline: one word per line in the column from 32-grid column C.headCol to the right margin, halves edge to edge
  const x0 = g32(C.headCol, 0).x, colW = W - M - x0;
  const words = ['Both', 'halves', 'come', 'home'];
  const HS = inkSafe(words, { font: D, weight: 400, size: 150, gap: C.gap ?? 16, minGap: 7, word: 0.3 }, colW, { finish: C.finish });
  const L = HS.lines, base = (t) => t.base - t.box.y;
  const b0 = M + base(L[0]), bN = H - M - (L[3].box.h - base(L[3]));
  const head = canvas();
  const R = L.map((t, i) => place(head, t, { left: x0, top: b0 + (bN - b0) * i / 3 - base(t) }));

  // small type, Jumbo Bold on board: the furniture under halves' line, the two sublines (the what-happened line first,
  // Round 85) side by side under Both, first caps on 32-grid rows
  const tx = { font: T, size: 16, weight: 400, lead: 1.15 };
  const furn = ['(Daily Poster)', '(No. 082)', '(Wednesday 23 December)', '(BBC News)'];
  const halfW = (colW - 2 * GX32) / 2;
  const s1 = balance(C.sublines[0], { ...tx, minW: 150, maxW: halfW, lines: [8, 8], strict: true });
  const s2 = balance(C.sublines[1], { ...tx, minW: 150, maxW: halfW, lines: [8, 8], strict: true });
  const rowUnder = (r) => Math.ceil((r.y + r.h + 40 - M) / GY32);
  const yS = g32(0, rowUnder(R[0])).y, yF = g32(0, rowUnder(R[1])).y;
  const sm = canvas();
  const xs2 = g32(C.headCol + Math.round((colW / 2 + GX32) / GX32), 0).x;
  const b1 = block(sm.g, s1.lines, x0, yS, { ...tx, color: '#fff' });
  const b2 = block(sm.g, s2.lines, xs2, yS, { ...tx, color: '#fff' });
  const fb = block(sm.g, furn, x0, yF, { ...tx, color: '#fff' });
  // the one yellow: a small square after the furniture's last line, on its baseline
  const hl = canvas(); { const g = hl.g; g.font = `400 16px "${T}"`; g.letterSpacing = '-0.32px'; const lw = g.measureText(furn[3]).width; g.fillStyle = '#fff'; g.fillRect(x0 + lw + 8, fb.y + fb.h - 11, 11, 11); }

  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);
  { const p = canvas(); draw(p.g, out); draw(p.g, tint(shp, C.shape)); snap('shape-ship', p); }
  { const p = canvas(); draw(p.g, out); draw(p.g, tint(shape, C.shape)); snap('shape-booster', p); }
  draw(g, tint(sm, C.text));
  { const p = canvas(); draw(p.g, out); draw(p.g, tint(shape, C.shape)); snap('text-small', p); }
  draw(g, tint(hl, C.hl));
  { const p = canvas(); draw(p.g, out); draw(p.g, tint(shape, C.shape)); snap('place-square', p); }
  snapLines(tint(head, C.type), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 8212, wear: 0.3 * k, spread: Math.min(0.85, 0.5 * k) });
    printHead(gg, shape, C.shape, C.shapeFinish, { bg: C.bg, seed: 8213, light: 0.45 });
    const ink = { wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) };
    printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: 8214, ...ink });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 8215);
  snap('final', out);
  window.__info = { size: HS.size, gap: HS.o.gap, R, shipR, boostR, b1, b2, fb, s1: s1.lines, s2: s2.lines };
  return out;
};
window.POSTER = async () => SETUP(__CW__);
