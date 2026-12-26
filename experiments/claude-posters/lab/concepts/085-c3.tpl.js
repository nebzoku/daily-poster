// No. 085 · Concept 3 · "Dreaming of a / white summer" · GRID 32 (sliding-puzzle tiles).
// grid: 32
// Composition: The whole sheet is a photograph of snow gums on the Snowy Mountains' high ground, printed in two colours:
//   the dark sky and the black branches in deep spruce green, the snow left as the paper. Across the dark sky at the
//   top, the headline in a heavy slab serif, sentence case, two tight lines ranged left on the top margin, white summer
//   edge to edge, the letters in the paper where they sit on the sky and in cranberry where they cross snow. Then the
//   sheet is cut into the brief grid's 64 tiles, hairline edges, a dot where four corners meet, like a sliding puzzle:
//   four tiles along the horizon are back in the wrong way up, so snow hangs over sky in them, two tiles are swapped,
//   and one tile is missing, its hole frost blue. The furniture and the first subline sit in two blank tiles in the
//   snow at the foot.
// Story in one line: in the middle of its summer, the Australian mainland had its first white Christmas in about twenty
//   years, snow on the high ground of New South Wales.
// Everyday thing: a sliding tile puzzle; the carol everyone knows (I'm dreaming of a white Christmas); gum trees.
// Visual idea (the southern hemisphere's season upside down + a scene put back the wrong way up = a white summer): a
//   down-under Christmas is the northern picture turned over, and this year the picture itself came out white.
// Image: design-02 (Matt Johnson, Unsplash): snow gums bent under rime and snow below a dark, cloudy summit, already
//   black and white, the clearest picture in the brief of Australian trees (eucalypts) under snow. Two colours only
//   (Round 79); the headline's paper and cranberry are the type's own masks for legibility over the sky (Round 50).
// Grid 32 move: sliding-puzzle tiles cutting the picture and the type (style7-refs 3, Round 71). Different from 069
//   (a drawn room, a slid row): here the wrong tiles are turned over to say the season is upside down.
// Type: PP Kyoto Extrabold (Pangram Pangram; Caio Kondo, Mat Desjardins, Francesca Bolognini), a slab serif its page
//   sets in sentence case ("Tradition meets precision.") and marks Extrabold among its featured weights: sentence case,
//   tight interlocked leading. Small type in Kyoto Regular (no Text cut; serif small type keeps its weight on board).
// Headline arrangement: one block on the top margin, ranged left, the picture falling below it.
// Borrowed and twisted: White Christmas's first line (Round 50); the brief's own headline.
// Finish and paper: stamp on board: a rubber-stamped ink pressed into thick card, the way puzzle pieces are cut from it.
// Mood check: calm, a little dreamlike; the snow gums read as a postcard, not a blizzard.
window.POSTER = async () => {
  const C = __CW__; const N = 8531; seed(N);
  const D = 'PPKyoto-Extrabold', T = 'PPKyoto-Regular';
  await fonts([`400 100px "${D}"`, `400 16px "${T}"`]);
  const photo = await media('media/2026-12-26/design-02-2160.jpg');
  const out = canvas(), g = out.g;
  g.fillStyle = C.paper; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the photograph, full bleed, greys then the two-colour cut (ink where darker than t)
  const src = canvas(); cover(src.g, photo, { x: 0, y: 0, w: W, h: H }, { crop: C.crop });
  const Lv = levels(src, 0.02, 0.98);
  const inkM = alphaThr(lumMask(Lv, 1 - C.t, { invert: true, blur: 0.5 }), 0.5);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, Lv); snap('place-photo', p); snap('step-thr-1', p); }
  const pic = tint(inkM, C.ink);

  // the headline, top block, ranged left; paper over the sky's ink, cranberry over snow
  // inkSafe's merge test gave 160 px on one run and 152 px on the next (the reel's capture), so the 160 px setting, checked at
  // 1:1 on the print with every pair clear, is pinned here: sameOptical8 alone is deterministic
  const HSo = { font: D, weight: 400, size: C.size ?? 160, gap: C.gap, minGap: 5, word: 0.25 };
  const HS = { ...sameOptical8(C.lines, HSo, W - 2 * M), o: HSo, ink: { finish: C.finish } };
  const head = canvas(), R = pinInterlock(head, HS.lines, ['L', 'L'], 2, 6);
  const headOn = inter(head, inkM), headOff = cut(head, inkM);
  console.log('head', HS.size, Math.round(HS.gap), JSON.stringify(R.map((r) => [r.x, r.y, r.w, r.h].map(Math.round))), 'on ink', JSON.stringify(HS.ink));

  // the tiles: the brief grid's 8 x 8, a few split into quarters on the doubled grid (units of COL2 x ROW2)
  const tiles = [];
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    if (C.split.some(([a, b]) => a === c && b === r)) { for (let i = 0; i < 4; i++) tiles.push([c * 2 + (i % 2), r * 2 + (i >> 1), 1]); }
    else tiles.push([c * 2, r * 2, 2]);
  }
  // outer tiles carry on to the paper's edge
  const rectB = ([c, r, w]) => { const x0 = c === 0 ? 0 : M + c * COL2, y0 = r === 0 ? 0 : M + r * ROW2, x1 = c + w === 16 ? W : M + (c + w) * COL2, y1 = r + w === 16 ? H : M + (r + w) * ROW2; return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 }; };
  const rect = ([c, r, w]) => ({ x: M + c * COL2, y: M + r * ROW2, w: w * COL2, h: w * ROW2 });
  const k = (t) => t.join(',');
  const from = new Map(tiles.map((t) => [k(t), t]));
  for (const [a, b] of C.swaps) { from.set(k(a), b); from.set(k(b), a); }
  const ops = new Map(C.ops.map(([c, r, w, op]) => [k([c, r, w]), op]));
  const skip = new Set([k(C.gapTile), ...C.blank.map(k)]);
  const cutTiles = (layer) => {
    const o = canvas();
    for (const t of tiles) {
      const key = k(t); if (skip.has(key)) continue;
      const D0 = rectB(t), sT = from.get(key), S0 = rectB(sT), op = ops.get(key);
      // a piece moved between an edge and the middle is cropped to the shared inner size
      const w = Math.min(D0.w, S0.w), h = Math.min(D0.h, S0.h);
      const dx = D0.x + (t[0] === 0 ? D0.w - w : 0), dy = D0.y + (t[1] === 0 ? D0.h - h : 0), sx = S0.x + (sT[0] === 0 ? S0.w - w : 0), sy = S0.y + (sT[1] === 0 ? S0.h - h : 0);
      o.g.save(); o.g.beginPath(); o.g.rect(D0.x, D0.y, D0.w, D0.h); o.g.clip();
      if (op === 'rot180') { o.g.translate(dx + w / 2, dy + h / 2); o.g.rotate(Math.PI); o.g.drawImage(layer, sx * K, sy * K, w * K, h * K, -w / 2, -h / 2, w, h); }
      else o.g.drawImage(layer, sx * K, sy * K, w * K, h * K, dx, dy, w, h);
      o.g.restore();
    }
    return o;
  };
  const picT = cutTiles(pic), onT = cutTiles(headOn), offT = cutTiles(headOff);
  // The making-of (Ben, 26 Dec): the whole cut photo first; later only the rectangles where the picture is actually
  // changed are drawn (STYLE Round 110, revised: drawing every tile over an unchanged picture felt incessant)
  let sheetOf = null;
  if (CAPTURE) {
    const piece = (o, layer, t, s, ang) => {
      const D0 = rectB(t), S0 = rectB(s), w = Math.min(D0.w, S0.w), h = Math.min(D0.h, S0.h);
      const dx = D0.x + (t[0] === 0 ? D0.w - w : 0), dy = D0.y + (t[1] === 0 ? D0.h - h : 0), sx = S0.x + (s[0] === 0 ? S0.w - w : 0), sy = S0.y + (s[1] === 0 ? S0.h - h : 0);
      o.g.save(); o.g.beginPath(); o.g.rect(D0.x, D0.y, D0.w, D0.h); o.g.clip();
      o.g.fillStyle = C.paper; o.g.fillRect(D0.x, D0.y, D0.w, D0.h);
      o.g.translate(dx + w / 2, dy + h / 2); o.g.rotate(ang); o.g.drawImage(layer, sx * K, sy * K, w * K, h * K, -w / 2, -h / 2, w, h); o.g.restore();
    };
    // turned: keys of the pieces turned so far; swapped: 0, 1 or 2; blank / gap: whether those tiles are cut out yet
    sheetOf = ({ turned = new Set(), swapped = 0, blank = false, gap = false } = {}) => {
      const o = canvas(); o.g.fillStyle = C.paper; o.g.fillRect(0, 0, W, H); draw(o.g, pic);
      for (const t of tiles) {
        const key = k(t), sw = C.swaps.findIndex((pr) => k(pr[0]) === key || k(pr[1]) === key);
        let s = t; if (sw >= 0 && swapped >= 1) { const pr = C.swaps[sw]; if (k(pr[0]) === key) s = pr[1]; else if (swapped >= 2) s = pr[0]; }
        if (turned.has(key) || s !== t) piece(o, pic, t, s, turned.has(key) ? Math.PI : 0);
        if ((blank && C.blank.some((q) => k(q) === key)) || (gap && k(C.gapTile) === key)) { const q = rectB(t); o.g.fillStyle = gap && k(C.gapTile) === key ? C.hl : C.paper; o.g.fillRect(q.x, q.y, q.w, q.h); }
      }
      return o;
    };
    snap('step-thr-2', (() => { const p = canvas(); draw(p.g, out); draw(p.g, pic); return p; })());
  }
  draw(g, picT);
  if (!CAPTURE) snap('step-thr-2', out);
  const gp = rectB(C.gapTile); g.fillStyle = C.hl; g.fillRect(gp.x, gp.y, gp.w, gp.h);
  // hairline tile edges and the corner dots
  const edges = canvas(), eg = edges.g; eg.fillStyle = '#fff';
  const dots = canvas(); dots.g.fillStyle = '#fff';
  for (const t of tiles) { const q = rect(t); if (t[0]) eg.fillRect(q.x - 0.5, q.y, 1, q.h); if (t[1]) eg.fillRect(q.x, q.y - 0.5, q.w, 1); if (t[0] && t[1]) dots.g.fillRect(q.x - 3, q.y - 3, 6, 6); }
  // no hairlines inside the run of blank tiles that holds the small type (only its outer edge stays)
  const bl = C.blank.map(rect), bx0 = Math.min(...bl.map((q) => q.x)), bx1 = Math.max(...bl.map((q) => q.x + q.w)), by0 = Math.min(...bl.map((q) => q.y));
  eg.clearRect(bx0 + 1, by0 + 1, bx1 - bx0 - 2, H); dots.g.clearRect(bx0 + 4, by0 + 4, bx1 - bx0 - 8, H);
  // light over the sky, dark over the snow (measured on the tiled sheet)
  const inkT = cutTiles(tint(inkM, '#fff'));
  const inkEdges = (m) => { const o = canvas(); draw(o.g, tint(inter(m, inkT), C.edgeOnInk)); draw(o.g, tint(cut(m, inkT), C.edgeOnPaper)); return o; };
  // the making-of (Ben, 26 Dec: "show the grid lines and little circles going in"): each hairline ruled in, top to
  // bottom then left to right, then the corner dots dropped in row by row
  if (CAPTURE) {
    const xs = [...new Set(tiles.filter((t) => t[0]).map((t) => rect(t).x))].sort((a, b) => a - b);
    const ys = [...new Set(tiles.filter((t) => t[1]).map((t) => rect(t).y))].sort((a, b) => a - b);
    // one canvas for the lines so far, one for the sheet under them (memory: the capture keeps every snap)
    const acc = canvas(); let n = 0, st = {}, base = sheetOf(st);
    const shot = (name, fresh) => { if (fresh) base = sheetOf(st); const p = canvas(); draw(p.g, base); draw(p.g, acc); snap(name, p); };
    const put = (m, name) => { draw(acc.g, inkEdges(m)); shot(name); };
    // the grid's hairlines ruled in over the whole picture, then the corner dots row by row
    for (const y of ys) put(inter(edges, rectMask({ x: 0, y: y - 2, w: W, h: 4 })), `pencil-${String(++n).padStart(2, '0')}`);
    for (const x of xs) put(inter(edges, rectMask({ x: x - 2, y: 0, w: 4, h: H })), `pencil-${String(++n).padStart(2, '0')}`);
    n = 0;
    for (const y of ys) put(inter(dots, rectMask({ x: 0, y: y - 4, w: W, h: 8 })), `place-dots-${String(++n).padStart(2, '0')}`);
    // only the rectangles that change: each piece masked and turned upside down, the two tiles swapped, the blank tiles
    // for the small type, the frost gap
    st = { turned: new Set() }; n = 0;   // (base is rebuilt from here on)
    for (const [c, r, w] of C.ops) { st.turned.add(k([c, r, w])); shot(`shape-mask-${String(++n).padStart(2, '0')}`, true); }
    st.swapped = 1; shot('place-swap-1', true); st.swapped = 2; shot('place-swap-2', true);
    st.blank = true; shot('shape-blank', true); st.gap = true; shot('shape-gap', true);
  }
  draw(g, inkEdges(union(edges, dots)));
  if (!CAPTURE) snap('shape-tiles', out);

  // small type in the two blank tiles at the foot: furniture in the left one, subline 1 in the right, last baselines
  // on the bottom margin
  const tt = { font: T, size: 16, weight: 400, color: C.text };
  const [b1, , b2] = C.blank.map(rect);   // first and third blank tiles
  const fb = block(g, C.furniture, b1.x + C.inset, H - M, { ...tt, anchor: 'bottom' });
  const sub = balance(C.subline, { ...tt, minW: 100, maxW: b2.w + COL - C.inset * 2, lines: [C.furniture.length, C.furniture.length], strict: true });
  const sb = block(g, sub.lines, b2.x + C.inset, H - M, { ...tt, anchor: 'bottom' });
  console.log('small', JSON.stringify(sub.lines), JSON.stringify([fb, sb].map((b) => [b.x, b.y, b.w, b.h].map(Math.round))));
  snap('text-small', out);

  snapLines(union(tint(onT, C.paper), tint(offT, C.type)), R);
  const pr = (gg, kk) => {
    printAll(gg, C, { seed: N + 1, bg: C.paper, wear: 0.1 * kk, spread: Math.min(0.85, 0.15 * kk) });
    printHead(gg, offT, C.type, C.finish, { bg: C.paper, seed: N + 2 });
    printHead(gg, onT, C.paper, C.finish, { bg: C.ink, seed: N + 4 });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, N + 3);
  snap('final', out);
  window.__info = { size: HS.size, R };
  return out;
};
