// grid: 32
// No. 074 · Concept 2 · Classic · "A RIVER RUNS / THROUGH MONEY" · PP Fraktion Mono Bold caps, one face for everything.
// Composition: A pale paper sheet ruled all over with the faint hairlines of the 32 x 32 grid, like an engineer's
//   drawing sheet. Across the middle, margin to margin, a Victorian banknote design is laid in as the drawing: its
//   engraved column, scrollwork and numeral in the day's dark, its blank middle now holding a kingfisher flying low
//   over a river, thresholded in the day's teal, the one colour. A strip of tracing paper lies across the top of the
//   note, frosting the scrollwork, and the headline sits on it in heavy mono capitals, two lines, THROUGH MONEY edge to
//   edge. On the top margin the three sublines stand as three captioned text columns on one top line, (01) (02) (03),
//   each with a small graphic scale under it. In the bottom right corner a ruled title block holds the furniture, the
//   issue number stamped into it in the highlight. The top of the sheet and the bottom left stay open grid.
// Story in one line: the ECB has chosen wildlife for the euro's first big redesign: birds over Europe's waterways.
// Everyday thing: a banknote, and the river and kingfisher you might see from a towpath.
// Visual idea (an old note's design + a river through its middle = the new euro being drawn): the sheet is the
//   specification for the new note, the old engraving with the river running through the space where a value went.
// Image: the Met's Design for Banknote by Robert William Hume (image-03), an engraved frame with an empty middle, and
//   design-09 (a kingfisher in flight low over a river) set into that middle.
// Treatment (classic): grid boxes and labels; the engraving pulled off its paper with a local-contrast threshold
//   (lineMask) in the dark, the river photo thresholded in the teal: two inks on paper, the magenta stamp the hint.
// Inspiration digest 2026-w51, Try this week 2, "the technical sheet": one typeface for everything, the 32-grid
//   printed as faint hairlines, a ruled title block bottom right with the furniture, a photo in grid cells toned in the
//   day's ink, a translucent paper panel over part of it like tracing paper with the headline on it, the issue number
//   stamped. Changed: the drawing is an archive banknote design with the photo set INSIDE it, and the captions are the
//   brief's three sublines with graphic scales (the editorial small-type concept of a classic day, Round 41).
// Type: PP Fraktion Mono (Pangram Pangram), one face for everything: Bold for the headline in all caps (the
//   specimen's own words call its look industrial and all caps; its squared rounds give a steady cadence), Regular
//   for the captions and title block.
// Headline arrangement: in the middle band, over the image (on the tracing strip).
// Finish and paper: riso on newsprint: a cheap, fast print of a working drawing; the stamp printed with stamp ink.
// Mood check: methodical, curious, a little dry; a designer's working sheet for something new.
window.POSTER = async () => {
  const C = __CW__;
  seed(7421);
  const D = 'PPFraktionMono-Bold', T = 'PPFraktionMono-Regular';
  await fonts([`400 120px "${D}"`, `400 16px "${T}"`]);
  const note = await media('media/2026-12-15/image-03-2160.jpg');
  const river = await media('media/2026-12-15/design-09-2160.jpg');
  const out = canvas(), g = out.g;
  g.fillStyle = C.paper; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the technical grid, ruled hairlines on every 32-grid line, margins included
  const grid = canvas(); grid.g.fillStyle = '#fff';
  for (let i = 0; i <= 32; i++) { const x = M + i * GX32, y = M + i * GY32; grid.g.fillRect(x - 0.4, M, 0.8, H - 2 * M); grid.g.fillRect(M, y - 0.4, W - 2 * M, 0.8); }
  draw(g, tint(grid, C.grid));
  snap('shape-grid', out);

  // the banknote drawing, margin to margin
  const nb = g32(0, C.noteRow, 32, C.noteRows);
  const ns = canvas(); clip(ns.g, nb, () => cover(ns.g, note, nb, { crop: C.noteCrop }));
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, ns); snap('place-note', p); }
  const nm = inter(lineMask(ns, C.lineD ?? 0.07, { radius: 10 }), rectMask(nb));
  if (CAPTURE) { const p = canvas(); draw(p.g, out); const gr = canvas(); gr.g.filter = 'grayscale(1)'; draw(gr.g, ns); gr.g.filter = 'none'; draw(p.g, gr); snap('step-note-1', p); }
  draw(g, tint(nm, C.ink));
  snap('step-note-2', out);

  // the river and the kingfisher, set into the note's empty middle on the 32 grid
  const rb = g32(C.riverBox[0], C.noteRow + C.riverBox[1], C.riverBox[2], C.riverBox[3]);
  const rs = canvas(); clip(rs.g, rb, () => cover(rs.g, river, rb, { crop: C.riverCrop }));
  if (CAPTURE) { const p = canvas(); draw(p.g, out); p.g.fillStyle = C.paper; p.g.fillRect(rb.x, rb.y, rb.w, rb.h); draw(p.g, rs); snap('place-river', p); }
  const rm = inter(lumMask(rs, C.riverT ?? 0.42, { invert: true, blur: 0.8, soft: 0.03 }), rectMask(rb));
  g.fillStyle = C.paper; g.fillRect(rb.x, rb.y, rb.w, rb.h);
  draw(g, tint(rm, C.river));
  snap('step-river-1', out);

  // headline on a strip of tracing paper across the top of the note
  const HS = inkSafe(['A RIVER RUNS', 'THROUGH MONEY'], { font: D, weight: 400, size: 120, gap: C.gap ?? 30, minGap: 12, word: 0.5 }, W - 2 * M, { finish: C.finish });
  const lines = spreadWords(HS.lines, W - 2 * M, { maxShort: 0.2 });
  const cap = HS.lines[0].base - HS.lines[0].box.y;
  const pitch = interlockPitch(lines[0], 'L', lines[1], 'L', 10);
  const pTop = g32(0, C.panelRow).y, capTop = pTop + GY32;
  const head = canvas(), base = (t) => t.base - t.box.y;
  const R = [place(head, lines[0], { left: M, top: capTop + cap - base(lines[0]) }), place(head, lines[1], { left: M, top: capTop + cap + pitch - base(lines[1]) })];
  const pBot = M + Math.ceil((R[1].y + R[1].h + GY32 * 0.6 - M) / GY32) * GY32;
  const panel = { x: 0, y: pTop, w: W, h: pBot - pTop };
  const tp = canvas(); tp.g.fillStyle = C.paper; tp.g.globalAlpha = C.frost ?? 0.66; tp.g.fillRect(panel.x, panel.y, panel.w, panel.h);
  draw(g, tp);
  { const e = canvas(); e.g.fillStyle = '#fff'; e.g.fillRect(0, panel.y - 0.5, W, 1); e.g.fillRect(0, panel.y + panel.h - 0.5, W, 1); draw(g, tint(e, C.grid)); }
  snap('place-tracing', out);
  console.log('head', HS.size, Math.round(HS.gap), R.map((r) => [r.x, r.y, r.w, r.h].map(Math.round)), 'panel', panel.y, panel.h);

  // three captions on one top line, on the top margin, (01) (02) (03), each with a graphic scale
  const tx = { font: T, size: 16, weight: 400, lead: 1.15 };
  const capRow = C.capRow;
  const colX = [0, 11, 22], colW = 10 * GX32;
  const capL = canvas(), scl = canvas(); scl.g.fillStyle = '#fff';
  const cy0 = g32(0, capRow).y;
  const subs = C.sublines.map((s) => balance(s, { ...tx, minW: colW - 60, maxW: colW, lines: [3, 4] }));
  const nL = Math.max(...subs.map((s) => s.lines.length));
  const subsFix = C.sublines.map((s) => balance(s, { ...tx, minW: colW * 0.6, maxW: colW, lines: [nL, nL], strict: true }));
  const rC = subsFix.map((s, i) => {
    const x = g32(colX[i], 0).x;
    block(capL.g, [`(0${i + 1})`], x, cy0, tx);
    return block(capL.g, s.lines, x, cy0 + GY32, tx);
  });
  // graphic scale: five cells on the 32 grid's fine pitch, alternately filled and open, one row under the caption
  const sy = g32(0, capRow + 1 + Math.ceil((rC[0].h + 8) / GY32)).y;
  colX.forEach((c) => {
    const x = g32(c, 0).x, u = GX32 / 2;
    for (let k = 0; k < 8; k++) { if (k % 2 === 0) scl.g.fillRect(x + k * u, sy, u, 6); }
    scl.g.fillRect(x, sy + 6, 8 * u, 1); scl.g.fillRect(x, sy - 3, 1, 9); scl.g.fillRect(x + 8 * u - 1, sy - 3, 1, 9);
  });
  draw(g, tint(scl, C.ink));
  snap('place-scales', out);
  draw(g, tint(capL, C.text));
  snap('text-captions', out);

  // the title block, bottom right: cols 16-32, ruled rows, the furniture one item per row, the number stamped
  const tb = g32(16, 32 - C.tbRows, 16, C.tbRows);
  const rules = canvas(); rules.g.fillStyle = '#fff';
  rules.g.fillRect(tb.x, tb.y, tb.w, 1.5); rules.g.fillRect(tb.x, tb.y, 1.5, tb.h); rules.g.fillRect(tb.x + tb.w - 1.5, tb.y, 1.5, tb.h); rules.g.fillRect(tb.x, tb.y + tb.h - 1.5, tb.w, 1.5);
  const split = g32(24, 0).x; rules.g.fillRect(split, tb.y, 1, tb.h);
  const nR = C.tbFurniture.length; for (let r = 1; r < nR; r++) rules.g.fillRect(tb.x, tb.y + r * tb.h / nR, split - tb.x, 1);
  draw(g, tint(rules, C.ink));
  snap('shape-titleblock', out);
  const tl = canvas();
  C.tbFurniture.forEach((f, i) => block(tl.g, [f], tb.x + 10, tb.y + i * tb.h / nR + (tb.h / nR - 11.5) / 2, tx));
  block(tl.g, ['(No.)'], split + 10, tb.y + (tb.h / nR - 11.5) / 2, tx);
  draw(g, tint(tl, C.text));
  snap('text-titleblock', out);
  // the stamp: the issue number big in the right-hand cell under its (No.) label, stamped in the highlight
  const st = setLine('074', { font: D, size: C.stampSize ?? 96, track: 0 });
  const sm = canvas(); place(sm, st, { cx: (split + tb.x + tb.w) / 2, cy: tb.y + tb.h / 2 + 10 });
  window.__info = { size: HS.size, R, panel, rC, tb };

  snapLines(tint(head, C.type), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 7422, bg: C.paper, wear: 0.12 * k, spread: Math.min(0.85, 0.3 * k) });
    printHead(gg, head, C.type, C.finish, { bg: C.paper, seed: 7423, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
    printHead(gg, sm, C.hl, 'stamp', { bg: C.paper, seed: 7425 });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 7424);
  snap('final', out);
  return out;
};
