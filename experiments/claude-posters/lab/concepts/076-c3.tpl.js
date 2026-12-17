// No. 076 · Concept 3 · "‘THEY GIVE / US JOY’" · TYPE, SCANNED PAPER AND HANDWRITING (type day).
// Composition: One sheet of bright green paper, scanned, printed in a single dark green ink. The locals' words from the
//   story run in heavy grotesque capitals, "‘THEY GIVE" edge to edge on the top margin and "US JOY’" centred on the
//   bottom margin, the two quotation marks the only blue on the sheet. Between them, small and centred, a carved jade
//   butterfly is printed as a line engraving in the same ink: its wings, segmented body and curled antennae drawn by
//   the grooves and shading of the carving, nearly margin to margin. Two small blocks of text sit under the top line,
//   the story on the left and the locals' welcome on the right, and the furniture runs in one thin centred row above
//   the bottom line.
// Story in one line: millions of monarch butterflies have reached their winter forests in Mexico, and the people who
//   live there say the arrival brings them joy.
// Everyday thing: a quotation on a poster; a small treasured ornament held up between two words.
// Visual idea: the quote is the poster; the butterfly is what they mean by "they", held between the words like a
//   treasured thing. Quote + butterfly = the joy of the arrival.
// Image: the Met's 17th-century Chinese jade butterfly (image-02, CC0): the clearest drawing of a butterfly in the
//   brief (wings, body, antennae all carved in), and an object people keep for joy. Its grooves are pulled out by local
//   contrast (lineMask) into the one ink, its outline kept, two colours only.
// Headline arrangement: centred top and bottom with the picture between (after Round 19's Vinho Verde move).
// Type: Hanken Grotesk ExtraBold, ALL CAPS: the brief's text face swapped to the headline (the sans in caps of the
//   morning), the brief's display face Cormorant Garamond kept out (two serifs already). Small type Hanken Grotesk.
// Highlight: the two quotation marks. (Ben, 17 Dec, on 3C: the quotation marks removed, so THEY GIVE runs the full
//   width on the top margin; C.quotes false.)
// Finish and paper: riso on rough: a one-drum risograph on a toothy coloured sheet, like a community notice.
// Colour: the one colour-ground concept (Round 83): the day's vivid as the sheet, the dark as the ink.
// Mood check: warm and plain-spoken; the quote carries the joy, the small butterfly keeps it gentle.
window.POSTER = async () => {
  const C = __CW__; const N = 7641; seed(N);
  const D = 'Hanken Grotesk', T = 'Hanken Grotesk';
  await fonts([`800 100px "${D}"`, `500 16px "${T}"`]);
  const jade = await media('media/2026-12-17/image-02-2160.jpg');
  const gx = (c) => M + c * COL, gy = (r) => M + r * ROW;
  const out = canvas(), g = out.g;
  sheet(g, C.paper, N);
  snap('bg', out);

  // the headline: top line edge to edge on the top margin, bottom line centred on the bottom margin, one size
  const HS = inkSafe(C.lines, { font: D, weight: 800, size: 200, gap: C.gap, minGap: 4, word: 0.28 }, W - 2 * M, { finish: C.finish });
  const head = canvas(), R = pinBlocks(head, HS.lines, ['C', 'C'], 1);
  console.log('head', HS.size, JSON.stringify(R.map((r) => [r.x, r.y, r.w, r.h].map(Math.round))), JSON.stringify(HS.ink));
  // the quotation marks: the pieces of ink left of THEY's T and right of JOY's Y (each line's first / last component)
  const marks = canvas();
  for (const [i, side] of (C.quotes === false ? [] : [[0, 'L'], [1, 'R']])) {
    const r = R[i], qw = C.quoteW * HS.size, box = side === 'L' ? { x: r.x - 2, y: r.y - 2, w: qw, h: r.h * 0.5 } : { x: r.x + r.w - qw + 2, y: r.y - 2, w: qw, h: r.h * 0.5 };
    draw(marks.g, inter(head, rectMask(box)));
  }
  const headInk = cut(head, marks);

  // the jade, small and centred between the lines, as a line engraving: grooves by local contrast, inside its outline
  const ib = { x: gx(C.imgCol), y: 0, w: (8 - 2 * C.imgCol) * COL, h: 0 }; ib.h = ib.w / C.aspect; ib.y = Math.round(H / 2 - ib.h / 2 + C.imgDy);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); clip(p.g, ib, () => cover(p.g, jade, ib, { crop: C.crop })); snap('place-jade', p); }
  const jc = canvas(); clip(jc.g, ib, () => cover(jc.g, jade, ib, { crop: C.crop }));
  const sil = alphaThr(blurred(lumMask(jc, C.silThr), 0.8), 0.5);
  const inner = cut(sil, alphaThr(blurred(cut(rectMask(ib), sil), C.inset), 0.02));
  const lv = levels(jc, 0.02, 0.995);
  const grooves = union(inter(lineMask(jc, C.delta, { radius: C.radius }), inner), inter(lumMask(lv, C.shade, { invert: true, blur: 0.6 }), inner));
  const outline = cut(alphaThr(blurred(sil, 1.4), 0.08), sil);
  const holes = inter(cut(rectMask(ib), sil), alphaThr(blurred(sil, 6), 0.6));
  const jadeInk = alphaThr(blurred(union(grooves, outline, holes), C.thick ?? 1.2), 0.3);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, tint(jc, '#000'), 'luminosity'); snap('step-engrave-1', p); }
  draw(g, tint(jadeInk, C.ink));
  snap('step-engrave-2', out);

  // small type: the story left of the jade, the locals' welcome right of it, both centred on its middle; the furniture
  // as one row under it
  const t = { font: T, size: 16, weight: 500, color: C.ink };
  const s1 = balance(C.sub1, { ...t, minW: 180, maxW: 230, lines: [4, 4], strict: true });
  const s3 = balance(C.sub3, { ...t, minW: 180, maxW: 230, lines: [4, 4], strict: true });
  const by = gy(C.subRow);
  block(g, s1.lines, M, by, t);
  block(g, s3.lines, W - M, by, { ...t, align: 'right' });
  const fr = C.furniture.join(' ');
  g.save(); g.font = `500 16px "${T}"`; g.letterSpacing = `${-20 * 16 / 1000}px`; const fw = g.measureText(fr).width; g.restore();
  block(g, [fr], W / 2 - fw / 2, gy(C.furnRow), { ...t, anchor: 'bottom' });
  console.log('subs', JSON.stringify(s1.lines), JSON.stringify(s3.lines), 'img', JSON.stringify(ib));
  snap('text-small', out);

  snapLines(tint(head, C.ink), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: N + 2, bg: C.paper, wear: 0.1 * k, spread: Math.min(0.85, 0.18 * k) });
    printHead(gg, headInk, C.ink, C.finish, { bg: C.paper, seed: N + 3, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
    printHead(gg, marks, C.hl, C.finish, { bg: C.paper, seed: N + 4, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, N);
  scan(g, N, { amount: 1.0 });
  snap('final', out);
  window.__info = { size: HS.size, R, ib };
  return out;
};
