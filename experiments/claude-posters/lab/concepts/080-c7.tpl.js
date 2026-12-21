// No. 080 · Concept 7 · "HARBOURS / FULL OF / SAIL" · from a screenshot Ben sent (21 Dec): a heap of labels jammed over giant
//   capitals. Ben's notes, 21 Dec: the labels become Polaroids, squarer, with the word along the bottom, because the story
//   is photographs; SAIL sits on the bottom margin; the subline is ranged right in the bottom corner; everything crisp.
// grid: 32
// Idea: the harbour is crammed with photographs. They are flat cards, shape only: no pictures (Ben, 21 Dec).
// Type: PP Pangram Sans, Bold caps and Medium captions. Drawn sharp; then paperTexture().
window.POSTER = async () => {
  const C = __CW__; seed(8071);
  const D = 'PPPangramSans-Bold', T = 'PPPangramSans-Medium'; await fonts([`100px "${D}"`, `100px "${T}"`]);
  const out = canvas(), g = out.g; g.fillStyle = C.bg; g.fillRect(0, 0, W, H); snap('bg', out);
  const HS = sameOptical8(['HARBOURS'], { font: D, weight: 400, size: 208, gap: 44, minGap: 24, word: 0.3 }, W - 2 * M), o = { font: D, weight: 400, size: HS.size, gap: HS.gap, minGap: 24, word: 0.3 };
  const L = [HS.lines[0], setOptical('FULL OF', o), setOptical('SAIL', { ...o, kern: { 1: C.kernSA ?? -38 } })], head = canvas();
  const R = [place(head, L[0], { cx: W / 2, top: M }), place(head, L[1], { cx: W / 2, top: C.midY }), place(head, L[2], { cx: W / 2, bottom: H - M })];
  draw(g, C.edges ? typePrint(head, HS.size, C.type, { finish: 'riso', bg: C.bg, seed: 8074 }) : tint(head, C.type)); snapLines(tint(head, C.type), R); console.log('size', HS.size, R.map((r) => [r.y, r.y + r.h].map(Math.round)).join(' | '));
  // the cards: flat, a little taller than wide, the word along the bottom edge (Ben: evocative of a Polaroid by shape alone,
  // no pictures); filled with the ground so each hides what is under it. C.win: a plain flat square inside, or none
  const cw = C.cw, ch = Math.round(cw * 1.14), pad = Math.round(cw * 0.075);
  C.cards.forEach(([w, c, r, a, f], i) => {
    if (C.edges) {   // print edges by size (STYLE Round 104): the card, its line and its word each printed whole
      const x = -cw / 2, y = -ch / 2, on = (fn) => { const m = canvas(), q = m.g; q.translate(M + c * GX32, M + r * GY32); q.rotate(a * Math.PI / 180); q.fillStyle = q.strokeStyle = '#fff'; fn(q); return m; };
      draw(g, tint(on((q) => q.fillRect(x, y, cw, ch)), f ? C.hl : C.card)); if (C.win) draw(g, tint(inkEdge(on((q) => q.fillRect(x + pad, y + pad, cw - 2 * pad, cw - 2 * pad)), 0.45, 300 + i, 0), f ? C.hlText : C.win));
      draw(g, tint(inkEdge(on((q) => { q.lineWidth = C.lw; q.strokeRect(x, y, cw, ch); }), 0.2, 340 + i), C.edge));
      draw(g, typePrint(on((q) => { q.font = `${C.cs}px "${T}"`; q.letterSpacing = `${-0.02 * C.cs}px`; q.fillText(w, x + pad, y + ch - pad - (C.win ? 2 : 4)); }), C.cs, f ? C.hlText : C.cap, { seed: 380 + i }));
      if (i % 5 === 4) snap(`place-cards-${i}`, out); return;
    }
    g.save(); g.translate(M + c * GX32, M + r * GY32); g.rotate(a * Math.PI / 180); const x = -cw / 2, y = -ch / 2;
    g.fillStyle = f ? C.hl : C.card; g.fillRect(x, y, cw, ch); if (C.win) { g.fillStyle = f ? C.hlText : C.win; g.fillRect(x + pad, y + pad, cw - 2 * pad, cw - 2 * pad); }
    g.strokeStyle = C.edge; g.lineWidth = C.lw; g.strokeRect(x, y, cw, ch);
    g.fillStyle = f ? C.hlText : C.cap; g.font = `${C.cs}px "${T}"`; g.letterSpacing = `${-0.02 * C.cs}px`; g.fillText(w, x + pad, y + ch - pad - (C.win ? 2 : 4)); g.restore();
    if (i % 5 === 4) snap(`place-cards-${i}`, out);
  });
  const tx = { font: T, size: 16, weight: 400, lead: 1.1, color: C.type }, s1 = balance(C.sublines[0], { ...tx, minW: 200, maxW: 300, lines: [4, 4], strict: true });
  block(g, ['(Daily Poster)', '(No. 080)', '(Monday 21 December)', '(The Guardian)'], M, H - M, { ...tx, anchor: 'bottom' }); block(g, s1.lines, W - M, H - M, { ...tx, anchor: 'bottom', align: 'right' }); snap('text-small', out);
  snap('printed', out); paperTexture(g, 'uncoated', 8073, { ink: 0.11 }); snap('final', out); return out;
};
