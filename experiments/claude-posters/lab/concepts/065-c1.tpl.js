// No. 065 · Concept 1 · "HAVE / YOU / ANY / CASHMERE?" · CLASSIC (style day 4 had no scamps: the illustration
//   machine's four scenes all failed on Gemini credits, so today is a classic day).
// Story in one line: a herd of goats on an Angus farm is being raised for cashmere, bringing Scottish-grown fibre back.
// Everyday thing: the nursery rhyme everyone knows (Baa baa black sheep, have you any wool? three bags full), and
//   white goats with long soft coats.
// Visual idea (rhyme + goats = Scottish cashmere): the brief's borrowed-and-twisted headline asked straight at three
//   shaggy white goats on a rock, the "three bags full" of the rhyme. The goats are the bright middle, thresholded out
//   of their busy mountain (the green hillside drops away into the dark), and every letter flips colour where it
//   crosses a goat, so the question and the herd are one picture. The question mark is the one indigo mark.
// Image: design-02 (Chirag Saini, three white goats on a rocky cliff): white coats read cleanly against the dark
//   slope, three of them like the rhyme's three bags; cropped in so the goats fill the middle of the sheet.
// Headline arrangement: the stretched one word per line, CENTRED (Round 46; 062 used top-and-bottom, 064 alternating).
//   CASHMERE? edge to edge; the furniture and subline sit either side of HAVE, each block centred on its own columns.
// Type: Epilogue Black, all caps (the pairing swapped round: the brief's text face as the sans headline); Epilogue
//   Medium small type.
// Finish and paper: riso on uncoated: a soft, slightly grainy two-colour print, the whole sheet riso'd.
// Mood check: light, curious, a little playful; bright goats on deep green read fresh and woolly, not stark.
window.POSTER = async () => {
  const C = __CW__;
  seed(6501);
  const D = 'Epilogue', T = 'Epilogue';
  await fonts([`900 100px "${D}"`, `500 16px "${T}"`]);
  const goats = await media('media/2026-12-06/design-02-2160.jpg');
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the goats, full bleed, cropped in so the three fill the middle
  const src = canvas(); cover(src.g, goats, { x: 0, y: 0, w: W, h: H }, { crop: C.crop });
  // calm (Round 57): the speckled rock under their hooves fades into the dark below the goats' feet, so the last line
  // sits on clean ground and the goats stand on the shadow
  const gr = src.g.createLinearGradient(0, C.fade[0], 0, C.fade[1]); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,1)');
  src.g.fillStyle = gr; src.g.fillRect(0, 0, W, H);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, src); snap('place-photo', p); }
  const Lv = levels(src, 0.02, 0.995);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, tone(Lv, [C.bg, C.shade, C.goat])); snap('step-thr-1', p); }
  // lone specks of the bright hillside drop out (kept only where the neighbourhood is mostly coat), so the dark stays calm
  const dense = (m) => inter(m, alphaThr(blurred(m, 12), 0.3));
  const lo = dense(lumMask(Lv, C.t1, { blur: 1.4 })), hi = inter(lumMask(Lv, C.t2, { blur: 1 }), lo);
  draw(g, tint(cut(lo, hi), C.shade));
  draw(g, tint(hi, C.goat));
  snap('step-thr-2', out);
  const goatM = alphaThr(blurred(alphaThr(blurred(lo, 6), 0.5), 3), 0.5);   // smoothed: the goats' whole body, not every speck   // the letters flip over the goats' bright coats

  // the headline: one word per line, one size, the leading stretched from the top margin to the bottom margin, centred
  const words = ['HAVE', 'YOU', 'ANY', 'CASHMERE?'];
  const HS = inkSafe(words, { font: D, weight: 900, size: 200, gap: C.gap ?? 12, minGap: 6, word: 0.25 }, W - 2 * M, { finish: C.finish, preset: 'riso', wear: 0.1, spread: 0.18 });
  const head = canvas();
  const R = stretchStack(head, HS.lines, ['C', 'C', 'C', 'C']);
  HS.lines.forEach((t) => console.log(t.text, Math.round(t.box.w), HS.o.size, '|', pairGaps(t)));
  // the question mark, cut from its line between the E's right edge and the ?'s left edge
  const L3 = HS.lines[3], f = `normal 900 ${HS.o.size}px "${D}"`;
  const eR = L3.xs[7] + glyphProfile('E', f, HS.o.size).x1, qL = L3.xs[8] + glyphProfile('?', f, HS.o.size).x0;
  const qx = R[3].x + ((eR + qL) / 2 - L3.xs[0] - glyphProfile('C', f, HS.o.size).x0);
  const qM = inter(head, rectMask({ x: qx, y: R[3].y - 20, w: W - qx, h: R[3].h + 40 }));
  const body = cut(head, qM);

  // small type either side of HAVE: the furniture centred on columns 0-2, the subline on columns 6-8, first caps on
  // the top margin
  const t = { font: T, size: 16, weight: 500, lead: 0.9, color: C.text };
  const furn = ['(Daily Poster)', '(No. 065)', '(Sunday 6 December)', '(BBC News)'];
  const sub = balance('A herd of goats on an Angus farm is helping revive cashmere grown in Scotland.', { ...t, minW: 150, maxW: COL * 2 - 16, lines: [4, 4], strict: true });
  const y0 = R[0].y + (C.smallDy || 0);   // beside HAVE, on the clean dark above the goats (Round 42: small type on a clean ground)
  const sm = canvas();
  const fw = Math.max(...furn.map((l) => { sm.g.font = `500 16px "${T}"`; return sm.g.measureText(l).width; }));
  const lx = M + COL * 1.5, rx = M + COL * 6.5;
  block(sm.g, furn, lx - fw / 2, y0, t);
  block(sm.g, sub.lines, rx - sub.w / 2, y0, t);
  draw(g, sm);
  snap('text-small', out);
  window.__info = { size: HS.o.size, R, y0, sub: sub.lines };

  const cross = inter(body, goatM), rest = cut(body, goatM);
  snapLines(union(tint(rest, C.type), tint(cross, C.cross), tint(qM, C.hl)), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 6511, wear: 0.25 * k, spread: Math.min(0.85, 0.45 * k) });
    printHead(gg, rest, C.type, C.finish, { bg: C.bg, seed: 6512, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
    printHead(gg, cross, C.cross, C.finish, { bg: C.goat, seed: 6513, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
    printHead(gg, qM, C.hl, C.finish, { bg: C.bg, seed: 6514, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 6515);
  snap('final', out);
  return out;
};
