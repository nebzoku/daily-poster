// TEST (14 Dec 2026, STYLE Round 87): No. 072 concept 2C re-set in Supply Mono Bold from Ben's library, the way its specimen sets it.
// No. 072 · Concept 2 · "A FIR BUILT / ATOM BY ATOM" · CLASSIC (filling a described day: no descriptions left).
// Composition: On a deep navy sheet, a Christmas tree stands in the middle made entirely of small type: hundreds of
//   letters C and H at the subline's size, the brief's 3D fir sampled into a grid of characters, C wherever the tree is
//   solid and H all round its outline, the way hydrogen atoms sit on the rim of a carbon molecule. Its paper-layer
//   branches come through as two tones, the lit tiers pale and the shaded ones in the vivid. The single character at
//   the very top is the highlight, the twinkle. A FIR BUILT runs edge to edge on the top margin and ATOM BY ATOM on the
//   bottom margin, the words pushed into the four corners, set in Doto's dot-matrix caps so the headline itself is
//   built from points, printed as a colour foil that catches the light. The furniture and the first subline stand
//   either side of the tree at mid height, centred on the sheet's centre line.
// Story in one line: chemists built a fir-tree-shaped molecule from 39 carbon and 17 hydrogen atoms.
// Everyday thing: a Christmas tree, and the C and H of a chemistry formula from school.
// Visual idea (a Christmas tree + the molecule's own letters = a tree built atom by atom): the tree is typeset from
//   its formula; up close it is only Cs and Hs, from across the room it is a fir.
// Image: object-1, the brief's 3D fir (polished brass, paper-cut tiers), chosen for its clean outline and its layered
//   tiers, which give the character field two tones.
// Treatment: data-driven type / ASCII (classic): characters chosen by position (inside C, edge H) and coloured by the
//   render's luminance.
// Headline arrangement: words in the four corners (spreadWords), the tree between.
// Type: Doto Bold caps (the brief's display face; its dots read as atoms), Outfit for the characters and small type.
//   Doto's letters are dot grids: tracked to its own monospaced rhythm (gap 150, minGap 110), because at the usual tight
//   setting the gap between letters equals the gap between dots and neighbours fuse (the I and L of BUILT read as U).
// Finish and paper: foil-colour on board (Round 76: a foil goes on board): the dots catch the light like a twinkle.
// Mood check: crisp, clever, festive; a lab notebook at Christmas.
window.POSTER = async () => {
  const C = __CW__;
  seed(7211);
  const D = 'PPSupplyMono-Bold', T = 'PPSupplySans-Regular';
  await fonts([`700 100px "${D}"`, `400 16px "${T}"`, `500 16px "${T}"`]);
  const obj = trim(await media('media/2026-12-13/object-1.png'));
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // headline first (it decides the room the tree has): A FIR BUILT on the top margin, ATOM BY ATOM on the bottom
  const HS = inkSafe(['A fir built', 'atom by atom'], { font: D, weight: 700, size: 160, gap: C.gap ?? 200, minGap: C.minGap ?? 110, word: C.word ?? 0.35 }, W - 2 * M, { finish: C.finish });
  const lines = spreadWords(HS.lines, W - 2 * M, { maxShort: 0.25 });
  const head = canvas(), R = pinInterlock(head, lines, ['L', 'L'], 1, 10);
  HS.lines.forEach((l) => console.log(l.text, Math.round(l.box.w), HS.size, HS.gap));

  // the fir, as a field of C and H at the small-type size, centred between the two lines
  const cw = C.cw ?? 12, ch = 16, gapV = C.treeGap ?? 56;
  const top = R[0].y + R[0].h + gapV, bot = R[1].y - gapV;
  const thMax = Math.min(bot - top, (C.treeW ?? 600) * obj.height / obj.width), th = Math.floor(thMax / ch) * ch, tw = th * obj.width / obj.height;
  const cols = Math.floor(tw / cw), rows = th / ch, x0 = Math.round(W / 2 - cols * cw / 2), y0 = Math.round(top + (bot - top - th) / 2);
  const s = document.createElement('canvas'); s.width = cols; s.height = rows; const sg = s.getContext('2d'); sg.imageSmoothingQuality = 'high';
  sg.drawImage(obj, 0, 0, cols, rows);
  const d = sg.getImageData(0, 0, cols, rows).data, inside = (x, y) => x >= 0 && y >= 0 && x < cols && y < rows && d[(y * cols + x) * 4 + 3] > (C.alpha ?? 110);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); const o = canvas(); fit(o.g, obj, { x: x0, y: y0, w: cols * cw, h: th }); draw(p.g, tone(o, [C.bg, C.mid, C.light])); snap('place-tree', p); }
  const lit = canvas(), shade = canvas(); let nC = 0, nH = 0, tip = null;
  [lit, shade].forEach((c) => { c.g.font = `400 16px "${T}"`; c.g.textAlign = 'center'; c.g.textBaseline = 'alphabetic'; c.g.fillStyle = '#fff'; });
  const capH = 16 * 0.7;
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    if (!inside(x, y)) continue;
    const edge = !inside(x - 1, y) || !inside(x + 1, y) || !inside(x, y - 1) || !inside(x, y + 1);
    const i = (y * cols + x) * 4, l = (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255;
    const cx = x0 + x * cw + cw / 2, by = y0 + y * ch + ch / 2 + capH / 2;
    if (!tip) { tip = { cx, by, ch: edge ? 'H' : 'C' }; continue; }
    (l > (C.litAt ?? 0.62) ? lit : shade).g.fillText(edge ? 'H' : 'C', cx, by);
    edge ? nH++ : nC++;
  }
  console.log('C', nC, 'H', nH, 'grid', cols, rows);
  draw(g, tint(shade, C.mid)); draw(g, tint(lit, C.light));
  snap('step-ascii-1', out);
  // the twinkle: the top character in the highlight
  { const t = canvas(); t.g.font = `500 16px "${T}"`; t.g.textAlign = 'center'; t.g.fillStyle = C.hl; t.g.fillText(tip.ch, tip.cx, tip.by); draw(g, t); }
  snap('place-tip', out);

  // small type: furniture and subline 1 either side of the tree, their middles on the sheet's centre line, each block
  // centred on its column pair (cols 0-2 and 6-8), clear of the tree
  const tx = { font: T, size: 16, weight: 400, lead: 1.15 };
  const furn = ['(Daily Poster)', '(No. 072)', '(Sunday 13 December)', '(The Guardian)'];
  const sub = balance(C.sublines[0], { ...tx, minW: COL * 1.4, maxW: COL * 2 - 8, lines: [4, 4], strict: true });
  const bh = 3 * 16 * tx.lead + capH, yb = Math.round(H / 2 - bh / 2);
  const sm = canvas();
  const rF = block(sm.g, furn, M + COL, yb, { ...tx, align: 'center' });
  const rS = block(sm.g, sub.lines, W - M - COL, yb, { ...tx, align: 'center' });
  window.__info = { size: HS.size, R, tree: { x0, y0, cols, rows, cw }, nC, nH, rF, rS, sub: sub.lines };
  draw(g, tint(sm, C.text));
  snap('text-small', out);

  snapLines(tint(head, C.type), R);
  const foil = /^(foil|varnish)/.test(C.finish);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 7212, wear: 0.12 * k, spread: Math.min(0.85, 0.2 * k) });
    printHead(gg, head, C.type, C.finish, foil ? { bg: C.bg, seed: 7213, light: 0.3 + 0.25 * k } : { bg: C.bg, seed: 7213, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 7214);
  snap('final', out);
  return out;
};
