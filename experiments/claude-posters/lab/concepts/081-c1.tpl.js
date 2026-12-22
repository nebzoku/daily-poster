// No. 081 · Concept 1 · Combined · "Lessons / set in stone" · PP Altera Carve Bold, sentence case, one centred block on the
//   top margin, set in stone edge to edge; small type in PP Altera Text.
// grid: 64
// Composition: A pale pink sheet. From about a quarter of the way down to the foot, the dig seen straight from above
//   (scamp 01: the pit, three people kneeling round a round floor mosaic with a lion in a wreath) is laid as a floor
//   mosaic itself: every cell of the 64 x 64 grid between the margins is one stone tessera in one flat palette colour, the
//   outer cells running on to the paper's edge, a hairline of pale grout between them, and where the drawing is busy
//   (the lion, the meander, faces) each cell is split into four smaller stones on the 128 grid, as a mosaicist would
//   for detail. The top quarter is the drawing's own plain ground, the same pale stones melting into one flat field, and
//   holds the headline as one centred block on the top margin, Lessons over set in stone, the second line edge to edge.
//   The furniture and the subline sit under it on the left and right margins, in the plain ground before the pit. The one green stone is
//   the tessera in the conservator's fingers.
// Story in one line: a large mosaic has been dug up where Aristotle taught the young Alexander.
// Everyday thing: a mosaic floor, small square stones and the lines of grout between them (a bathroom, a station).
// Visual idea: the excavation + mosaic = the story. The scene of finding the mosaic is itself set in stone: the dig,
//   the diggers and the floor they uncover are one mosaic, so the lesson is literally set in stone.
// Image: scamp 01 (very high, straight down into the pit: the boldest camera of the four). It failed the limb checker
//   on two hands; as tesserae the hands are a few stones each and nothing of the drawing is edited (Round 96).
// Combined, from Ben's last combined picks (073 3A, the scamp's sky stepping into cells; Round 106, pixel blocks sit on
//   the grid): changed: the whole drawing goes to cells this time, on the poster's own 64 grid, and the cells are
//   stones with grout and finer stones where there is detail (andamento), so it reads as mosaic, not as a screen.
// Type: PP Altera Carve (Pangram Pangram; page fetched 22 Dec: specimens in sentence case, Regular and Bold called out,
//   pairs well with Neue Montreal, Editorial New, Editorial Old, Frama). Carve's chiselled terminals for words cut in
//   stone; Bold for the headline, the family's Text cut for small type.
// Finish and paper: the mosaic drawn crisp; the headline printed for its size through screen ink (typePrint), the
//   whole sheet finished with paperTexture on rough stock (Rounds 102-104: graphic sheet, crisp edges).
// Mood check: calm, warm, a little wonder; the pink stones keep it light.
// a mosaicist's tray: few colours, so the stones read flat and bold (the four palette colours, one pink tint, one pale
//   grey, white, and the green)
const SNAP = ['#F33496', '#FFD9E6', '#7C6D72', '#370E21', '#F79ABE', '#B1ABAD', '#FFFFFF', '#4BF761'];
window.POSTER = async () => {
  const C = __CW__;
  seed(8101);
  const D = 'PPAlteraCarve-Bold', T = 'PPAlteraText-Regular';
  await fonts([`100px "${D}"`, `16px "${T}"`]);
  const sc = await img(C.scamp);
  const out = canvas(), g = out.g;
  g.fillStyle = C.ground; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the drawing, covering the sheet (pushed down by C.dy so the plain top holds the headline)
  const src = canvas(); src.g.fillStyle = '#FFD9E6'; src.g.fillRect(0, 0, W, H); cover(src.g, sc, { x: 0, y: C.dy, w: W, h: H + 82 }, { fy: 0 });
  draw(g, src); snap('place-illustration', out);

  // map from the scamp's own snapped colour to the colourway's
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const P = SNAP.map(rgb), OUT = SNAP.map((h) => (h === '#4BF761' ? C.hl : (C.map[h] || h)));
  const sd = src.g.getImageData(0, 0, src.width, src.height).data, sw = src.width;
  const near = (p) => { let bi = 0, bd = 1e9; for (let i = 0; i < P.length; i++) { const q = P[i], v = (sd[p] - q[0]) ** 2 + (sd[p + 1] - q[1]) ** 2 + (sd[p + 2] - q[2]) ** 2; if (v < bd) { bd = v; bi = i; } } return bi; };
  const GI = SNAP.indexOf('#4BF761');
  // one cell: the commonest snapped colour (green wins if it is a real part of the cell), and how mixed the cell is
  const judge = (x0, y0, x1, y1) => {
    const n = new Float32Array(P.length); let tot = 0;
    const st = Math.max(1, Math.round(K * 1.5));
    for (let y = Math.round(y0 * K); y < Math.round(y1 * K); y += st) for (let x = Math.round(x0 * K); x < Math.round(x1 * K); x += st) { if (x < 0 || y < 0 || x >= sw || y >= src.height) continue; n[near((y * sw + x) * 4)]++; tot++; }
    let bi = 0; for (let i = 1; i < n.length; i++) if (n[i] > n[bi]) bi = i;
    if (n[GI] / tot > 0.18) bi = GI;
    return { c: bi, share: n[bi] / Math.max(1, tot) };
  };
  // grid lines, the outer cells carried on to the paper's edge (Round 106)
  const lines = (n, full) => [...Array(n + 1)].map((_, i) => (i === 0 ? 0 : i === n ? full : M + ((full - 2 * M) * i) / n));
  const tiles = [];
  const N = 64, XS = lines(N, W), YS = lines(N, H);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x0 = XS[i], x1 = XS[i + 1], y0 = YS[j], y1 = YS[j + 1], r = judge(x0, y0, x1, y1);
    if (r.share < C.split && r.c !== GI) {   // a busy cell: four smaller stones on the 128 grid
      const xm = M + (W - 2 * M) * (2 * i + 1) / (2 * N), ym = M + (H - 2 * M) * (2 * j + 1) / (2 * N);
      for (const [a, b, c, d] of [[x0, y0, xm, ym], [xm, y0, x1, ym], [x0, ym, xm, y1], [xm, ym, x1, y1]]) tiles.push([a, b, c, d, judge(a, b, c, d).c, 1]);
    } else tiles.push([x0, y0, x1, y1, r.c, 0]);
  }
  const lay = (gg, list, grout) => {
    gg.fillStyle = C.grout; gg.fillRect(0, 0, W, H);
    for (const [a, b, c, d, k, f] of list) { const gr = grout * (f ? 0.6 : 1); gg.fillStyle = OUT[k]; gg.fillRect(a + gr / 2, b + gr / 2, c - a - gr, d - b - gr); }
  };
  // the reel: the drawing tried in coarse cells first, then the 64 grid, then the stones (Round 106)
  if (CAPTURE) {
    for (const [k, n] of [[1, 16], [2, 32], [3, 64]]) { const p = canvas(); const xs = lines(n, W), ys = lines(n, H), L = []; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) L.push([xs[i], ys[j], xs[i + 1], ys[j + 1], judge(xs[i], ys[j], xs[i + 1], ys[j + 1]).c, 0]); lay(p.g, L, 0); snap(`step-mosaic-${k}`, p); }
    const p = canvas(); lay(p.g, tiles, 0); snap('step-mosaic-4', p);
  }
  lay(g, tiles, C.groutW);
  snap('step-mosaic-5', out);
  console.log('tiles', tiles.length, 'split', tiles.filter((t) => t[5]).length / 4, 'green', tiles.filter((t) => t[4] === GI).length);

  // the headline: Lessons / set in stone, centred on the top margin, set in stone edge to edge
  const HS = sameOptical8(['Lessons', 'set in stone'], { font: D, weight: 400, size: 200, gap: C.gap, minGap: 6, word: 0.24 }, W - 2 * M);
  const L = HS.lines, head = canvas();
  const pitch = interlockPitch(L[0], 'C', L[1], 'C', C.lineGap);
  const base0 = M + (L[0].base - L[0].box.y);
  const R = [place(head, L[0], { cx: W / 2, top: M }), place(head, L[1], { cx: W / 2, top: base0 + pitch - (L[1].base - L[1].box.y) })];
  console.log('size', HS.size, 'gap', HS.gap.toFixed(1), JSON.stringify(R.map((r) => [r.x, r.y, r.w, r.h].map(Math.round))), 'busy behind line 2', busyBehind(out, R[1]).toFixed(3));

  // small type under the headline, in the plain ground before the pit: the furniture on the left margin, the subline
  //   ranged right on the right margin, four lines each, first caps on one line of the 64 grid (Round 91)
  const t = { font: T, size: 16, weight: 400, lead: 0.9, color: C.text };
  const row = Math.ceil((R[1].y + R[1].h + C.clear - M) / ((H - 2 * M) / 64)), ty = M + row * (H - 2 * M) / 64;
  const sub = balance(C.subline, { ...t, minW: 200, maxW: 300, lines: [4, 4], strict: true });
  const r0 = block(g, C.furniture, M, ty, t);
  const r1 = block(g, sub.lines, W - M, ty, { ...t, align: 'right' });
  console.log('small', JSON.stringify(sub.lines), 'row', row, 'top', ty.toFixed(1), 'foot', Math.round(r1.y + r1.h), 'busy', busyBehind(out, r0).toFixed(3), busyBehind(out, r1).toFixed(3));
  snap('text-small', out);

  snapLines(tint(head, C.type), R);
  inkTrials(out, (gg, k) => { const c = canvas(); printHead(c.g, inkEdge(head, 0.55 * k, 8104), C.type, C.finish, { bg: C.ground, seed: 8104 }); draw(gg, c); });
  draw(g, typePrint(head, HS.size, C.type, { finish: C.finish, bg: C.ground, seed: 8104 }));
  snap('printed', out);
  paperTexture(g, C.stock, 8105, { ink: 0.1 });
  snap('final', out);
  return out;
};
