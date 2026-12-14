// TEST (14 Dec 2026, STYLE Round 87): No. 070 concept 3A re-set in Formula Condensed Black from Ben's library, the way its specimen sets it.
// No. 070 · Concept 3 (second version) · "The road / well / taken" · CLASSIC (illustrated day without scamps).
// Ben, 11 Dec, on the first version (list rows across the watercolour): the type in the strips looked junior, the
//   leading too tight and huge space above and below it; a complete revisit.
// Composition: The whole sheet is a field of small mono characters in the vivid on the dark ground, drawn from the
//   Met's watercolour of a long country road: the trees and fields are dense characters, while the lane itself and the
//   sky are left as clear dark ground, so the road shows as an empty path winding up through the text. The characters
//   are only M, 6, 2 and a few marks, so up close the field is the road's number. Over it, The / road / well / taken is
//   set as The road / well / taken, stretched from the top margin to the bottom margin, alternating left and right,
//   in Martian Mono sentence case in the pale, The road edge to edge. The furniture and both sublines sit in the gaps the short words
//   leave, each line on a tight pale strip because the field behind them is busy. One character, where the lane
//   disappears over the rise, is the highlight.
// Story in one line: the hour-long ode to a night drive on the M62 has won the Turner Prize.
// Everyday thing: a road you have driven so often you know every bend; Frost's "The Road Not Taken", turned round.
// Visual idea (a familiar road + the road's own number as the texture = the road well taken): the road traced out of
//   M62s, an hour of words making a landscape.
// Image: image-02 (The Long Road, Argilla Road, Ipswich, ca. 1898-1912, The Met), cropped to the bend of the lane.
// Treatment: ASCII (classic), characters chosen by darkness, the light lane and sky left as spaces.
// Headline arrangement: the stretched headline (Round 46), alternating L / R / L, short phrase per line.
// Small type: Round 68 tight fill per line (busyBehind over the field), in the palette's pale grey, the type dark on it.
// Type: Martian Mono Medium, sentence case (the pairing swapped: the text face as the headline).
// Finish and paper: copy on smooth: a photocopied script, mono type and characters (small type laid on clean after
//   printAll so the copy process can't double it).
// Mood check: patient and a little hypnotic, mile after mile; warm in the vivid, not bleak.
window.POSTER = async () => {
  const C = __CW__;
  seed(7031);
  const D = 'PPFormula-CondensedBlack', T = 'PPNeueMontrealText-Book';
  await fonts([`500 100px "${D}"`, `400 16px "${T}"`, `600 16px "${T}"`]);
  const pic = await media('media/2026-12-11/image-02-2160.jpg');
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the painting, full bleed, as a field of characters
  const src = boxed(pic, { x: 0, y: 0, w: W, h: H }, { crop: C.crop });
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, src); snap('place-painting', p); }
  const Lv = levels(src, C.lo ?? 0.05, C.hi ?? 0.9);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); const gr = canvas(); draw(gr.g, Lv); gr.g.globalCompositeOperation = 'saturation'; gr.g.fillStyle = '#000'; gr.g.fillRect(0, 0, W, H); draw(p.g, gr); snap('step-ascii-1', p); }
  const field = ascii(Lv, { x: 0, y: 0, w: W, h: H }, { size: C.cell ?? 16, chars: C.chars ?? '  .-=+26M', font: T, weight: 600, colour: '#fff', invert: true, lh: 1.0 });
  draw(g, tint(field, C.ink));
  snap('step-ascii-2', out);
  // where the lane goes over the rise: one character cell of the highlight
  { const s = C.cell ?? 16, x = Math.round(C.hlAt[0] * W / (s * 0.62)) * s * 0.62, y = Math.round(C.hlAt[1] * H / s) * s; g.fillStyle = C.hl; g.fillRect(Math.round(x), Math.round(y), Math.round(s * 0.62), s); }
  snap('place-rise', out);

  // the headline: The road / well / taken, stretched from the top margin to the bottom margin, alternating L / R / L,
  // The road edge to edge (the size it allows leaves the field room to show and the gaps room for the small type)
  const words = C.words ?? ['The road', 'well', 'taken'], sides = C.sides ?? ['L', 'R', 'L'];
  const HS = inkSafe(words, { font: D, weight: 500, size: 240, gap: C.gap ?? 6, minGap: 4, word: 0.2 }, W - 2 * M, { finish: C.finish });
  HS.lines.forEach((l) => console.log(l.text, Math.round(l.box.w), HS.size));
  const head = canvas();
  const R = stretchStack(head, HS.lines, sides);

  // small type: the furniture and subline 1 in the clear sky under "The road" (first caps on the first row line at
  // least 48 px under its ink), ranged left from the left margin and the column-2 line; subline 2 beside "taken" on
  // the right margin, its first cap on the doubled-grid line nearest taken's cap height. Leading opened to 1.15 (Ben,
  // 11 Dec: 0.9 in the strips looked cramped)
  const t = { font: T, size: 16, weight: 400, lead: 1.15, color: C.onFill };
  const furn = ['(Daily Poster)', '(No. 070)', '(Friday 11 December)', '(BBC News)'];
  const rH = R[0], rT = R[R.length - 1];
  const yTop = M + Math.ceil((rH.y + rH.h + 48 - M) / (ROW2 / 2)) * (ROW2 / 2);
  const yT = M + Math.round((rT.y - M) / (ROW2 / 2)) * (ROW2 / 2);
  const blocks = [
    { lines: furn, x: M, y: yTop, align: 'left' },
    { text: C.sublines[0], x: M + COL * 2, y: yTop, maxW: COL * 3 - 32, align: 'left' },
    { text: C.sublines[1], x: W - M, y: yT, maxW: W - M - (rT.x + rT.w + 48), align: 'right' },
  ];
  const sm = canvas(), smP = canvas(), fill = canvas(); fill.g.fillStyle = '#fff';
  const info = [];
  blocks.forEach((bk) => {
    const lines = bk.lines || balance(bk.text, { ...t, minW: Math.min(bk.maxW, COL * 1.6), maxW: bk.maxW, lines: [4, 4], strict: true }).lines;
    const y = bk.y, x = bk.x;
    // Round 68: a tight strip per line where the field behind is busy; one rule per block (070 3B: a line just under
    // the threshold lost its strip and read as a gap), so if any line of a block needs a strip, every line gets one
    const cs = lines.map((l, i) => { const c = canvas(); block(c.g, [l], x, y + i * 16 * t.lead, { ...t, align: bk.align }); return [c, inkBox(c)]; });
    const busy = cs.some(([, b]) => b.w && busyBehind(out, b) > (C.busyAt ?? 0.2));
    cs.forEach(([c, b]) => {
      if (busy && b.w) fill.g.fillRect(Math.round(b.x - 3), Math.round(b.y - 3), Math.round(b.w + 6), Math.round(b.h + 6));
      draw((busy ? sm : smP).g, c);   // on a strip: dark; on the clear ground: pale
    });
    info.push({ lines, x, y });
  });
  window.__info = { size: HS.size, R, info };
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, tint(sm, C.onFill)); draw(p.g, tint(smP, C.text)); snap('text-small', p); }
  draw(g, tint(fill, C.fill));
  snap('step-shadow-1', out);

  snapLines(tint(head, C.type), R);
  const foil = /^(foil|varnish)/.test(C.finish);
  // inkSafe gives no usable wear or spread for the Ink Machine finishes (copy, crisp, bleed: NaN), so defaults
  const inkW = Number.isFinite(HS.ink.wear) ? HS.ink.wear : 0.3, inkS = Number.isFinite(HS.ink.spread) ? HS.ink.spread : 0.3;
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 7032, wear: 0.16 * k, spread: Math.min(0.85, 0.3 * k) });
    draw(gg, tint(sm, C.onFill)); draw(gg, tint(smP, C.text));   // the small type on its strips: clean (Round 42: small type must read)
    printHead(gg, head, C.type, C.finish, foil ? { bg: C.bg, seed: 7033, light: 0.3 + 0.25 * k } : { bg: C.bg, seed: 7033, wear: inkW * k, spread: Math.min(0.85, inkS * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 7034);
  snap('final', out);
  return out;
};
