// No. 085 · Concept 2 · "SUMMER / WEARS WHITE" · GRID 32 (a contact sheet with one bright line).
// grid: 32
// Composition: White paper. The top two thirds is a contact sheet: nine cells of different sizes on the 32 grid, in
//   three bands with a gutter between, each with its number at text size under it. All the cells are windows on ONE
//   photograph, snow trodden with boot prints seen from above, printed in three greys, so the sheet reads as one
//   picture cut into frames. Through it runs the only colour: a red scarf dropped in the snow, cranberry with its
//   folds in the deep shade, its fringe a tangle of red threads, crossing six cells on a diagonal like the one bright
//   traced line of a contact sheet. Under the sheet, on the bottom margin, the headline in ornamental classical
//   capitals, two lines ranged left, WEARS WHITE edge to edge; the first subline sits beside SUMMER and the furniture in the one
//   empty frame of the sheet.
//   One cell number has a frost-blue square.
// Story in one line: Christmas Day brought a rare white Christmas to mainland Australia in the middle of its summer.
// Everyday thing: a scarf dropped in the snow; footprints; the contact sheet of a roll of winter photographs.
// Visual idea (snow everywhere + one red thing someone wore = summer dressed in white, with Christmas red on): the
//   white is the season's outfit and the scarf the only warm thing in it.
// Image: design-07 (Eugene Chystiakov, Unsplash: a bright red scarf in the snow): the brief's one photograph where a
//   single hot colour sits in a grey-white field, so it can carry the whole move. The snow is toned into three greys
//   of the day's dark green; the scarf is lifted out by its own red and printed flat in the palette's cranberry.
// Grid 32 move: the contact sheet of many image cells with one bright traced line (style7-refs 1); the bright line is
//   the scarf itself, not a drawing. Different from 069's contact sheet (separate photographs, a drawn line).
// Moodboard move: digest 2026-w52, Colour and print: "One hot colour in a grey picture" (Unfound for Thredy).
// Type: Cinzel Decorative Bold caps (the brief's display; Natanael Gama), its swashed classical capitals set tight like
//   a Christmas card's lettering, at one size; small type Cormorant Garamond SemiBold (the brief's text face).
// Headline arrangement: one block on the bottom margin, ranged left, the picture above it.
// Finish and paper: machine-riso on photocopy: grainy, slightly off-register plates, like a contact sheet run off on a
//   copier.
// Mood check: quiet and bright; the scarf reads as dropped, not as anything sinister (no blood: the folds stay a clean
//   dark red, the snow stays clean grey).
window.POSTER = async () => {
  const C = __CW__; const N = 8521; seed(N);
  const D = 'Cinzel Decorative', T = 'Cormorant Garamond';
  await fonts([`700 100px "${D}"`, `600 16px "${T}"`]);
  const photo = await media('media/2026-12-26/design-07-2160.jpg');
  const X = (c) => M + c * GX32, Y = (r) => M + r * GY32;
  const out = canvas(), g = out.g;
  g.fillStyle = C.paper; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the photograph laid under the whole sheet area, then seen only through the cells
  const area = { x: M, y: M, w: W - 2 * M, h: Y(C.sheetRows) - M };
  const src = canvas(); cover(src.g, photo, area, { crop: C.crop });
  const Lv = levels(src, 0.03, 0.97);
  // the scarf, lifted out by its own red
  const sd = src.g.getImageData(0, 0, src.width, src.height).data, sc = canvas(), sid = sc.g.createImageData(src.width, src.height);
  for (let p = 0; p < sd.length; p += 4) { const r = sd[p], gg = sd[p + 1], b = sd[p + 2]; if (r > 55 && r > gg * 1.55 && r > b * 1.35) { sid.data[p] = sid.data[p + 1] = sid.data[p + 2] = 255; sid.data[p + 3] = 255; } }
  sc.g.putImageData(sid, 0, 0);
  const scarf = alphaThr(blurred(sc, 0.8), 0.5);
  const folds = inter(scarf, lumMask(src, C.foldT, { invert: true, blur: 1.2 }));
  // the snow in three greys (light snow, prints, the deepest shadows)
  const snowL = canvas(); snowL.g.fillStyle = '#fff'; snowL.g.fillRect(area.x, area.y, area.w, area.h);
  const near = alphaThr(blurred(scarf, 3), 0.02);   // the scarf's own shadow edge stays snow, so no dark rim hugs it
  const mid = cut(lumMask(Lv, C.t1, { invert: true, blur: 1.6 }), scarf), deep = cut(cut(lumMask(Lv, C.t2, { invert: true, blur: 1.6 }), near), scarf);
  const pic = canvas();
  draw(pic.g, tint(snowL, C.g1)); draw(pic.g, tint(mid, C.g2)); draw(pic.g, tint(deep, C.g3));
  draw(pic.g, tint(scarf, C.scarf)); draw(pic.g, tint(folds, C.fold));

  // the cells, one at a time, each with its own number (Round 72)
  const tt = { font: T, size: 16, weight: 600, color: C.text };
  const cellsM = canvas(); cellsM.g.fillStyle = '#fff';
  const labels = canvas();
  C.cells.forEach(([c, r, w, h], i) => {
    const b = { x: X(c), y: Y(r), w: X(c + w) - X(c), h: Y(r + h) - Y(r) };
    cellsM.g.fillRect(b.x, b.y, b.w, b.h);
    if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, inter(pic, cellsM)); draw(p.g, labels); snap(`place-cell-${String(i + 1).padStart(2, '0')}`, p); }
    const lb = block(labels.g, [`(${String(i + 1).padStart(2, '0')})`], b.x + (i === C.hlCell ? 16 : 0), Y(r + h + 0.5), tt);   // first cap on the 64-grid line half a row under the cell
    if (i === C.hlCell) { labels.g.fillStyle = C.hl; labels.g.fillRect(b.x, lb.y, 10, lb.h); }
    if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, inter(pic, cellsM)); draw(p.g, labels); snap(`text-label-${String(i + 1).padStart(2, '0')}`, p); }
  });
  draw(g, inter(pic, cellsM));
  draw(g, labels);

  // the headline: SUMMER / WEARS WHITE, one block on the bottom margin, ranged left
  const HS = inkSafe(['SUMMER', 'WEARS WHITE'], { font: D, weight: 700, size: 160, gap: C.gap, minGap: 4, word: 0.28 }, W - 2 * M, { finish: C.finish, preset: 'riso', wear: 0.45, spread: 0.4 });
  const head = canvas(), R = pinInterlock(head, HS.lines, ['L', 'L'], 0, 10);
  console.log('head', HS.size, Math.round(HS.gap), JSON.stringify(R.map((r) => [r.x, r.y, r.w, r.h].map(Math.round))));

  // small type: the furniture in the open slot of the last band (first cap on the band's top line), subline 1 beside
  // SUMMER, its last baseline on SUMMER's baseline, ranged right on the right margin
  const base0 = R[0].y + (HS.lines[0].base - HS.lines[0].box.y);
  const furn = C.furniture;
  const fb = block(g, furn, X(C.furnAt[0]), Y(C.furnAt[1]), tt);
  const room = W - M - X(Math.ceil((R[0].x + R[0].w + 32 - M) / GX32));
  const sub = balance(C.subline, { ...tt, minW: 160, maxW: room, lines: [3, 4] });
  const sb = block(g, sub.lines, W - M, base0, { ...tt, align: 'right', anchor: 'bottom' });
  console.log('small', JSON.stringify(sub.lines), JSON.stringify([fb, sb].map((b) => [b.x, b.y, b.w, b.h].map(Math.round))), 'room', Math.round(room), 'head top', Math.round(R[0].y));
  snap('text-small', out);

  snapLines(tint(head, C.type), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: N + 1, bg: C.paper, wear: 0.12 * k, spread: Math.min(0.85, 0.22 * k) });
    printHead(gg, head, C.type, C.finish, { bg: C.paper, seed: N + 2, wear: 0.45 * k, spread: Math.min(0.85, 0.4 * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, N + 3);
  snap('final', out);
  window.__info = { size: HS.size, R };
  return out;
};
