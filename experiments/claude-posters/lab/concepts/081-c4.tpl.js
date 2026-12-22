// No. 081 · Concept 4 · Combined · "Lessons / set / in / stone" · PP Altera Carve Bold, sentence case, one word per line
//   in the centred stretch (Round 46), Lessons edge to edge, every letter laid in stones on the mosaic's own grid.
// grid: 64
// Ben, 22 Dec, on concept 1: "can we try large centred stretch type and build the type out of the mosaics? It's ok if it
//   appears pixelated". So concept 1's picture stays (scamp 01 laid as a floor mosaic on the 64 x 64 grid, finer stones
//   on the 128 grid where the drawing is busy), and the headline is no longer set over it: it is laid INTO it.
// Composition: The whole sheet is the mosaic of the dig, seen straight down: the pale ground at the top, the pit, the
//   three diggers and the round floor with its lion below. Down the middle, four huge words, one per line, from the top
//   margin to the bottom margin, centred: Lessons, set, in, stone, each letter made of the same square stones and grout
//   as the picture, a whole 64-grid stone where the letter fills it and four smaller stones along its curves, so the
//   type steps like the mosaic does. A letter's stone is the dark plum, and turns pale wherever the picture under it is
//   dark, so every letter reads all the way down. The furniture and the subline sit either side of the short word set,
//   on tight pale strips. The green stone in the conservator's fingers stays the one hint.
// Idea: the words are set in stone, literally: laid in the same floor as the picture of the find.
// Type: PP Altera Carve Bold (Pangram Pangram; specimens in sentence case), as concept 1, at the size where Lessons runs
//   edge to edge; small type Altera Text. The letters are made of stones, so no ink finish: the sheet is drawn crisp and
//   finished with paperTexture on rough (Rounds 102 to 104).
// Mood check: bold and playful, still warm.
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

  // the headline: one word per line, centred, stretched from the top margin to the bottom margin (Round 46)
  const HS = sameOptical8(C.lines, { font: D, weight: 400, size: 300, gap: C.gap, minGap: 6, word: 0.24 }, W - 2 * M);
  const L = HS.lines, head = canvas();
  const R = stretchStack(head, L, L.map(() => 'C'));
  console.log('size', HS.size, 'gap', HS.gap.toFixed(1), JSON.stringify(R.map((r) => [r.x, r.y, r.w, r.h].map(Math.round))));

  // the letters laid in stones: a 64-grid cell the letter fills is one stone; a cell on its edge is split into four on
  //   the 128 grid and each quarter judged on its own (so the curves step finer); each letter stone is the type colour,
  //   or the pale one where the picture under it is dark
  const hd = head.g.getImageData(0, 0, head.width, head.height).data, hw = head.width;
  const cov = (x0, y0, x1, y1) => { let a = 0, n = 0; const st = Math.max(1, Math.round(K)); for (let y = Math.round(y0 * K); y < Math.round(y1 * K); y += st) for (let x = Math.round(x0 * K); x < Math.round(x1 * K); x += st) { if (x >= hw || y >= head.height) continue; a += hd[(y * hw + x) * 4 + 3] / 255; n++; } return n ? a / n : 0; };
  const L2 = (hex) => lum(hex);
  const under = (a, b, c, d) => OUT[judge(a, b, c, d).c];
  const letter = [];
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x0 = XS[i], x1 = XS[i + 1], y0 = YS[j], y1 = YS[j + 1], f = cov(x0, y0, x1, y1);
    if (f >= C.full) letter.push([x0, y0, x1, y1, 0]);
    else if (f > 0.06) {
      const xm = M + (W - 2 * M) * (2 * i + 1) / (2 * N), ym = M + (H - 2 * M) * (2 * j + 1) / (2 * N);
      for (const q of [[x0, y0, xm, ym], [xm, y0, x1, ym], [x0, ym, xm, y1], [xm, ym, x1, y1]]) if (cov(...q) >= C.half) letter.push([...q, 1]);
    }
  }
  const letters = canvas();
  for (const [a, b, c, d, f] of letter) {
    const u = under(a, b, c, d), gr = C.groutW * (f ? 0.6 : 1);
    letters.g.fillStyle = C.grout; letters.g.fillRect(a, b, c - a, d - b);
    letters.g.fillStyle = L2(u) < C.flipBelow ? C.typeAlt : C.type; letters.g.fillRect(a + gr / 2, b + gr / 2, c - a - gr, d - b - gr);
  }
  console.log('letter stones', letter.length, 'quarters', letter.filter((t) => t[4]).length);
  snapLines(letters, R);
  draw(g, letters);
  snap('step-letters-1', out);

  // small type either side of set, first caps on one 64-grid row level with set's x-height, four lines each, on tight
  //   pale strips over the mosaic (Round 68)
  const t = { font: T, size: 16, weight: 400, lead: 1.15, color: C.text };
  const gy = (H - 2 * M) / 64, k1 = L[1], xTop = R[1].y + (k1.base - k1.box.y) - k1.o.size * C.xh;
  const ty = M + Math.round((xTop - M) / gy) * gy;
  const room = R[1].x - M - C.clear;
  const sub = balance(C.subline, { ...t, minW: Math.min(200, room - 10), maxW: room, lines: [4, 4], strict: true });
  const small = canvas();
  const r0 = block(small.g, C.furniture, M, ty, { ...t, color: '#fff' });
  const r1 = block(small.g, sub.lines, W - M, ty, { ...t, color: '#fff', align: 'right' });
  console.log('small', JSON.stringify(sub.lines), 'room', Math.round(room), 'clear', Math.round(R[1].x - r0.x - r0.w), Math.round(r1.x - R[1].x - R[1].w), 'busy', busyBehind(out, r0).toFixed(3), busyBehind(out, r1).toFixed(3));
  draw(g, tint(small, C.text));
  snap('text-small', out);
  const strips = canvas(); strips.g.fillStyle = '#fff';
  const mg = canvas(10, 10).g; mg.font = `16px "${T}"`; mg.letterSpacing = '-0.32px'; const cap = mg.measureText('H').actualBoundingBoxAscent;
  for (const [ls, x, al] of [[C.furniture, M, 'left'], [sub.lines, W - M, 'right']]) ls.forEach((l, i) => { const mm = mg.measureText(l), w = mm.actualBoundingBoxRight + mm.actualBoundingBoxLeft, base = ty + cap + i * 16 * 1.15; strips.g.fillRect((al === 'right' ? x - w : x) - 3, base - cap - 3, w + 6, cap + 7); });
  draw(g, tint(strips, C.strip)); draw(g, tint(small, C.text));
  snap('step-shadow-1', out);

  inkTrials(out, (gg, k) => paperTexture(gg, C.stock, 8105, { ink: 0.1 * k }));
  snap('printed', out);
  paperTexture(g, C.stock, 8105, { ink: 0.1 });
  snap('final', out);
  return out;
};
