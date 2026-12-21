// No. 080 · Concept 1 · "Once upon / a townscape" · DESCRIBED (ben-01) · PP Editorial Old Regular, sentence case
// grid: 32
// Composition: A pale sheet ruled with the 32 x 32 hairline grid, like surveyor's paper, its top two rows left clean for
//   the small mono type. Across it one long roofline steps down from left to right over a row of eight chimney stacks,
//   and everything under it is one flat field of red running off the foot of the sheet. A few whole cells of the grid
//   are left as paper in it, shrinking down the street: the upstairs windows; the one front door is lime. Once upon / a
//   townscape sits as a tight block on the bottom margin in a big, soft, old-style serif, a townscape edge to edge,
//   so the words are the ground floor. Sky, wall, words: nothing else.
// Story in one line: a collection of early 20th-century photographs shows British towns just before everything changed.
// Everyday thing: a brick terrace with its chimneys.
// Visual idea (a storybook opening + a terrace cut from one sheet of colour = a town remembered).
// Description ben-01 (serif headings, mono figures). Taken: the fine ruled technical sheet, and one line crossing it with
//   big flat shapes as the only solid colour. Changed: the line now draws something (a real roofline) and its underside
//   is filled; the tables, the strip of squares and the circles are gone; the squares become windows, on whole and half
//   cells; the small serif heading becomes a very large headline.
// Type class: serif + mono. PP Editorial Old (type-specimens.md, 21 Dec: sentence case; for text with enough personality
//   for titles), with the brief's DM Mono for every small line.
// Image: design-04 (a brick terrace): its roof edge and chimneys are traced from the photo and its upstairs windows
//   snapped to the nearest half cells. The photo itself has satellite dishes and plastic windows, so it isn't shown.
// Moodboard: digest 2026-w52, Layout and grid, "Colour in a few cells of a visible grid".
// Finish and paper: letterpress on uncoated. Headline arrangement: one block on the bottom margin, ranged left.
// Mood check: warm, storybook, a little wistful.
window.POSTER = async () => {
  const C = __CW__;
  seed(8001);
  const D = C.face || 'PPEditorialOld-Regular', T = 'DM Mono';
  await fonts([`100px "${D}"`, `400 16px "${T}"`]);
  const pic = await media('media/2026-12-21/design-04-2160.jpg');
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);
  // the 32 grid as hairlines
  const grid = canvas(); grid.g.fillStyle = C.rule;
  for (let i = 0; i <= 32; i++) { grid.g.fillRect(M + i * GX32 - 0.5, M + 2 * GY32, 1, H); if (i >= 2) grid.g.fillRect(0, M + i * GY32 - 0.5, W, 1); }   // the top two rows stay clean for the small type
  draw(g, grid);
  snap('place-grid', out);

  // the photo's crop, placed margin to margin: sx = design px per photo px
  const px0 = C.crop[0], sx = W / (C.crop[1] - C.crop[0]), oy = M + C.row * GY32 - C.top * sx;
  const src = canvas(); src.g.imageSmoothingQuality = 'high'; src.g.drawImage(pic, -px0 * sx, oy, pic.width * sx, pic.height * sx);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, src); snap('place-photo', p); }
  // the roofline: traced by eye along the photo's own roof edge and chimney stacks (photo px), straight runs like brick
  const line = C.roof.map(([x, y]) => [(x - px0) * sx, y * sx + oy]);
  const f = canvas(); f.g.fillStyle = '#fff'; f.g.beginPath(); f.g.moveTo(-20, H + 20); f.g.lineTo(-20, line[0][1]); line.forEach((p) => f.g.lineTo(...p)); f.g.lineTo(W + 20, line[line.length - 1][1]); f.g.lineTo(W + 20, H + 20); f.g.fill();
  draw(g, tint(f, C.fill)); snap('shape-terrace', out);

  // windows: the photo's own, each snapped to whole cells of the 32 grid ([x0, y0, x1, y1] in photo px)
  const h2 = (v) => Math.round(v * 2) / 2;   // half cells of the 32 grid
  const box = ([a, b, c, d]) => { const c0 = h2(((a - px0) * sx - M) / GX32), r0 = h2((b * sx + oy - M) / GY32), cw = Math.max(0.5, h2((c - a) * sx / GX32)), rh = Math.max(0.5, h2((d - b) * sx / GY32)); return g32(c0, r0, cw, rh); };
  const wins = C.wins.map(box), door = box(C.door);
  g.fillStyle = C.win; wins.forEach((r) => g.fillRect(r.x, r.y, r.w, r.h));
  snap('shape-windows', out);
  g.fillStyle = C.hl; g.fillRect(door.x, door.y, door.w, door.h);
  snap('shape-door', out);

  // the headline: a tight block on the bottom margin, a townscape edge to edge
  const HS = inkSafe(['Once upon', 'a townscape'], { font: D, weight: 400, size: 220, gap: C.gap ?? 22, minGap: 15, kern: C.kern, word: 0.24 }, W - 2 * M, { finish: C.finish });
  const head = canvas(), R = pinInterlock(head, HS.lines, ['L', 'L'], 0, 15);
  HS.lines.forEach((l) => console.log(l.text, Math.round(l.box.w), HS.size, pairGaps(l)));

  // small type in the open sky, first caps on the top margin
  const tx = { font: T, size: 16, weight: 400, lead: 1.1, color: C.text };
  const furn = ['(Daily Poster)', '(No. 080)', '(Monday 21 December)', '(The Guardian)'];
  const sub = balance(C.sublines[0], { ...tx, minW: 200, maxW: 420, lines: [4, 4], strict: true });
    const sm = canvas(), fx = M, sbx = M + 16 * GX32;
  const fb = block(sm.g, furn, fx, M, tx), sb = block(sm.g, sub.lines, sbx, M, tx);
  draw(g, sm);
  snap('text-small', out);
  window.__info = { R, size: HS.size, fb, sb, sub: sub.lines, wins, door };

  snapLines(tint(head, C.type), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 8002, wear: 0.16 * k, spread: Math.min(0.85, 0.3 * k) });
    printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: 8003, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 8004);
  snap('final', out);
  return out;
};
