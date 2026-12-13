// grid: 32
// TEST (moodboard-led, STYLE Round 82) · brief No. 072 (13 Dec, the tiniest Christmas tree) · "The smallest / tree twinkles"
// Style: classic (grid boxes), on the 32 x 32 grid.
// Moodboard move (2026-w50, Try this week 1): "Four panels, one headline across the seams".
// Composition: The sheet is split into four equal panels on the 32 grid, two by two. Three of them hold the brief's
//   paper-cut fir caught at three moments of its turntable, cut to one ink: navy tree on pale paper top left and bottom
//   right, a navy panel with the tree reversed out in paper top right. The fourth panel, bottom left, is left as plain
//   paper: the clean space. The smallest runs edge to edge across the top margin over both top panels and tree twinkles
//   across the bottom margin, in Outfit SemiBold sentence case, letters flipping to paper over the navy and to navy
//   over the paper, so the headline crosses the seams as one line. The furniture and subline sit in a small clean patch
//   on the centre crossing. The very tip of the top-left tree is the pink twinkle.
// Story: chemists built a fir-tree-shaped molecule from 56 atoms, the world's tiniest Christmas tree.
// Everyday thing: a Christmas tree turned to see it from every side, like a specimen.
// Image: object-1 (the brief's 3D fir), three frames of its turntable: the same tiny tree studied from three angles.
// Treatment: two colours only (paper and navy), threshold of the render inside its silhouette.
// Finish and paper: screen on newsprint.
// Mood: clear, a little scientific, festive.
window.POSTER = async () => {
  const C = __CW__;
  seed(9101);
  const D = 'Outfit';
  await fonts([`600 100px "${D}"`, `400 16px "${D}"`]);
  const brief = await (await fetch('/site/data/2026-12-13.json')).json();
  const turn = await spinFrames(brief.objects[0]);
  const out = canvas(), g = out.g;
  g.fillStyle = C.paper; g.fillRect(0, 0, W, H);
  snap('bg', out);
  const P = [g32(0, 0, 16, 16), g32(16, 0, 16, 16), g32(0, 16, 16, 16), g32(16, 16, 16, 16)];
  const ink = canvas();
  // panel TR: a flat navy field
  ink.g.fillStyle = '#fff'; ink.g.fillRect(P[1].x, P[1].y, P[1].w, P[1].h);
  // the fir in TL, TR (reversed) and BR, three moments of the turn
  const tips = [];
  [[0, 0.0], [1, 0.33], [3, 0.66]].forEach(([k, t]) => {
    const im = turn(t), r = P[k], h = r.h * 0.62, w = h * im.width / im.height;
    const box = { x: r.x + (r.w - w) / 2, y: r.y + (r.h - h) / 2 + (k < 2 ? GY32 * 1.5 : -GY32 * 1.5), w, h };
    const c = canvas(); c.g.drawImage(im, box.x, box.y, box.w, box.h);
    const sil = alphaThr(lumMask(c, 0, { soft: 0 }), 0.5);               // the tree's silhouette
    const light = inter(lumMask(c, C.t ?? 0.6, { soft: 0.01 }), sil);     // its lit tier edges
    const tree = cut(sil, light);
    if (k === 1) draw(ink.g, tree, 'destination-out'); else draw(ink.g, tree);
    tips.push({ x: box.x + box.w / 2, y: box.y });
  });
  // the seams: one hairline on each 16 line, the panels read as four frames
  ink.g.fillStyle = '#fff'; ink.g.fillRect(M, M + GY32 * 16 - 0.75, W - 2 * M, 1.5); ink.g.fillRect(M + GX32 * 16 - 0.75, M, 1.5, H - 2 * M);
  draw(g, tint(ink, C.ink));
  snap('place-trees', out);

  // headline: two lines, the wider edge to edge, top margin and bottom margin
  const HS = inkSafe(['The smallest', 'tree twinkles'], { font: D, weight: 600, size: 200, gap: 2, minGap: 3, word: 0.2 }, W - 2 * M, { finish: C.finish });
  const L = spreadWords(HS.lines, W - 2 * M, { maxShort: 0.06 });
  const head = canvas(), R = pinInterlock(head, L, ['L', 'L'], 1, 10);
  console.log(L.map((l) => Math.round(l.box.w)), HS.size);

  // the twinkle: the tip of the top-left tree
  g.fillStyle = C.hl; g.fillRect(Math.round(tips[0].x - 6), Math.round(tips[0].y - 2), 12, 12);

  // small type on the centre crossing, a clean paper patch squared to the 32 grid
  const tx = { font: D, size: 16, weight: 400, lead: 1.15 };
  const furn = ['(Daily Poster)', '(No. 072)', '(Sunday 13 December)', '(The Guardian)'];
  const sub = balance(C.sublines[0], { ...tx, minW: GX32 * 6, maxW: GX32 * 7, lines: [4, 4], strict: true });
  const patch = g32(9, 14, 14, 4);
  g.fillStyle = C.paper; g.fillRect(patch.x, patch.y, patch.w, patch.h);
  draw(ink.g, (() => { const c = canvas(); c.g.fillStyle = '#fff'; c.g.fillRect(patch.x, patch.y, patch.w, patch.h); return c; })(), 'destination-out');
  const sm = canvas(), y0 = patch.y + GY32 * 0.6;
  block(sm.g, furn, patch.x + GX32, y0, { ...tx });
  block(sm.g, sub.lines, patch.x + GX32 * 6, y0, { ...tx });
  draw(g, tint(sm, C.ink));
  snap('text-small', out);

  const onInk = inter(head, ink), onPaper = cut(head, ink);
  snapLines(union(tint(onInk, C.paper), tint(onPaper, C.ink)), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 9102, wear: 0.16 * k, spread: Math.min(0.85, 0.3 * k), bg: C.paper });
    printHead(gg, onPaper, C.ink, C.finish, { bg: C.paper, seed: 9103, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
    printHead(gg, onInk, C.paper, C.finish, { bg: C.ink, seed: 9104, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 9105);
  snap('final', out);
  return out;
};
