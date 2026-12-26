// No. 085 · Concept 1 · "Snow / falls / on the / southern / summer" · GRID 32 (a stepped mosaic through the headline).
// grid: 32
// Composition: A deep spruce-green sheet. Five words in a wide, heavy machine-cut sans, sentence case, one word per line,
//   stretched from the top margin to the bottom margin and alternating left and right, southern edge to edge. Snow has
//   settled on the type: every upward-facing edge of every letter, the tops of the ascenders, the flat of each x-height,
//   the cups of the u and the arch tops, carries a stepped drift of white cells on the 64 grid, one cell deep on a thin
//   stroke and mounding to three on a long flat top. Single cells fall through the open green between the lines, one of
//   them frost blue. The furniture sits in the gap left of "falls", the first subline in the gap right of "on the".
// Story in one line: cold Antarctic air turned rain to snow on the high ground of New South Wales on Christmas Day, in
//   the middle of the Australian summer.
// Everyday thing: snow lying along the top of a wall, a shop sign or a fence rail; a snow day.
// Visual idea (summer's headline + snow settling on it = snow falling on the southern summer): the headline is the
//   landscape, and the snow lands on it the way it lands on anything left out.
// Image: none; the snow is data-driven from the letters themselves (STYLE Ideas 11): each drift is computed from the
//   glyphs' own top edges on the 64 x 64 grid (Round 106), reachable only from open air, so closed counters stay clear.
// Grid 32 move: the stepped pixel mosaic growing through the headline (style7-refs 5), turned into snow. Different from
//   077's year mosaic (it filled the whole sheet) and from today's c2 (contact sheet) and c3 (sliding tiles).
// Type: PP Neue Machina Plain Ultrabold (Pangram Pangram, Mat Desjardins). Its specimens mark Black, Thin and Regular and
//   set the samples in sentence case, so sentence case here, at the heaviest cut in the library, tight; the flat,
//   engineered tops give the snow somewhere to sit. Small type in Neue Machina Plain Regular (no Text cut).
// Headline arrangement: the stretched one word per line, alternating left and right (Round 46).
// Finish and paper: screen on uncoated: a flat pulled ink with the paper showing through, like a winter gig poster
//   (machine-screen tried first: its streaks broke up the snow and the letters).
// Colour: the one colour-ground concept of the morning (Round 83). Snow white, the type in cranberry, one flake frost.
// Mood check: light and a little comic, a summer that woke up white; never a storm.
window.POSTER = async () => {
  const C = __CW__; const N = 8511; seed(N);
  const D = 'PPNeueMachina-PlainUltrabold', T = 'PPNeueMachina-PlainRegular';
  await fonts([`400 100px "${D}"`, `400 16px "${T}"`]);
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the headline: one word per line, stretched, alternating
  const words = ['Snow', 'falls', 'on the', 'southern', 'summer'], sides = ['L', 'R', 'L', 'R', 'L'];
  const HS = inkSafe(words, { font: D, weight: 400, size: 240, gap: C.gap, minGap: 5, word: 0.26 }, W - 2 * M, { finish: C.finish });
  const head = canvas(), R = stretchStack(head, HS.lines, sides);
  console.log('head', HS.size, Math.round(HS.gap), JSON.stringify(R.map((r) => [r.x, r.y, r.w, r.h].map(Math.round))), JSON.stringify(HS.ink));

  // small type: furniture in the gap left of "falls", subline 1 right of "on the", last baselines on the words' baselines
  const t = { font: T, size: 16, weight: 400, color: C.text };
  const base = (i) => R[i].y + (HS.lines[i].base - HS.lines[i].box.y);
  const sm = canvas();
  const furn = C.furniture;
  const sub = balance(C.subline, { ...t, minW: 200, maxW: 340, lines: [furn.length, furn.length], strict: true });
  const fb = block(sm.g, furn, M, base(1), { ...t, anchor: 'bottom' });
  const sb = block(sm.g, sub.lines, W - M, base(2), { ...t, align: 'right', anchor: 'bottom' });
  const clearOf = [fb, sb].map((b) => ({ x: b.x - 24, y: b.y - 24, w: b.w + 48, h: b.h + 48 }));
  console.log('sub', JSON.stringify(sub.lines), JSON.stringify([fb, sb].map((b) => [b.x, b.y, b.w, b.h].map(Math.round))));

  // the snow, on the 64 x 64 grid between the margins (Round 106)
  const NC = 64, NR = 64, gx = (W - 2 * M) / NC, gy = (H - 2 * M) / NR, X = (c) => M + c * gx, Y = (r) => M + r * gy;
  const hd = head.g.getImageData(0, 0, head.width, head.height).data, hw = head.width;
  const frac = (c, r) => { let n = 0, s = 0; for (let j = 0.1; j < 1; j += 0.2) for (let i = 0.1; i < 1; i += 0.2) { const px = Math.round((X(c) + i * gx) * K), py = Math.round((Y(r) + j * gy) * K); s += hd[(py * hw + px) * 4 + 3] > 127 ? 1 : 0; n++; } return s / n; };
  const occ = [...Array(NR)].map((_, r) => [...Array(NC)].map((_, c) => frac(c, r) > 0.42));
  // open air: empty cells reachable from the sheet's edge (closed counters stay clear)
  const air = [...Array(NR)].map(() => Array(NC).fill(false)), st = [];
  for (let c = 0; c < NC; c++) for (const r of [0, NR - 1]) if (!occ[r][c]) { air[r][c] = true; st.push([c, r]); }
  for (let r = 0; r < NR; r++) for (const c of [0, NC - 1]) if (!occ[r][c] && !air[r][c]) { air[r][c] = true; st.push([c, r]); }
  while (st.length) { const [c, r] = st.pop(); for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const a = c + dc, b = r + dr; if (a < 0 || b < 0 || a >= NC || b >= NR || occ[b][a] || air[b][a]) continue; air[b][a] = true; st.push([a, b]); } }
  // top surfaces: a letter cell with open air above; drifts mound along each run
  const snow = canvas(), sg = snow.g; sg.fillStyle = '#fff';
  const snowCells = new Set();
  for (let r = 1; r < NR; r++) {
    let c = 0;
    while (c < NC) {
      if (!(occ[r][c] && air[r - 1][c])) { c++; continue; }
      let e = c; while (e + 1 < NC && occ[r][e + 1] && air[r - 1][e + 1]) e++;
      const L = e - c + 1;
      for (let i = 0; i < L; i++) {
        const cc = c + i, d = Math.min(C.maxDepth, 1 + Math.floor(Math.min(i + 1, L - i) / C.mound));
        let top = r - d; while (top < r && !air[top][cc]) top++;   // never through a letter above
        sg.fillRect(X(cc) - 0.4, Y(top), gx + 0.8, Y(r + 1) - Y(top));   // overlapping a hair, so a drift is one shape with no seams
        for (let q = top; q < r; q++) snowCells.add(`${cc},${q}`);
      }
      c = e + 1;
    }
  }
  // falling flakes: single cells in the open air, clear of the drifts, the letters and the small type
  const flakes = canvas(), fg = flakes.g, hlC = canvas(); fg.fillStyle = hlC.g.fillStyle = '#fff';
  const near = (c, r) => { for (let b = r - 1; b <= r + 2; b++) for (let a = c - 1; a <= c + 1; a++) { if (a < 0 || b < 0 || a >= NC || b >= NR) continue; if (occ[b][a] || snowCells.has(`${a},${b}`)) return true; } return false; };
  const inSmall = (c, r) => clearOf.some((q) => X(c + 1) > q.x && X(c) < q.x + q.w && Y(r + 1) > q.y && Y(r) < q.y + q.h);
  let nF = 0; const cand = [];
  for (let r = 0; r < NR; r++) for (let c = 0; c < NC; c++) if (air[r][c] && !near(c, r) && !inSmall(c, r) && rand() < C.flakes) cand.push([c, r]);
  const hlI = cand.reduce((best, p, i) => (Math.abs(p[0] - C.hlAt[0]) + Math.abs(p[1] - C.hlAt[1]) < Math.abs(cand[best][0] - C.hlAt[0]) + Math.abs(cand[best][1] - C.hlAt[1]) ? i : best), 0);
  cand.forEach(([c, r], i) => { (i === hlI ? hlC.g : fg).fillRect(X(c), Y(r), gx, gy); nF++; });
  console.log('snow cells', snowCells.size, 'flakes', nF, 'hl at', JSON.stringify(cand[hlI]));
  draw(g, tint(flakes, C.snow)); draw(g, tint(hlC, C.hl));
  snap('place-flakes', out);
  draw(g, tint(snow, C.snow));
  snap('shape-snow', out);

  draw(g, sm);
  snap('text-small', out);

  snapLines(tint(head, C.type), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: N + 1, bg: C.bg, wear: 0.1 * k, spread: Math.min(0.85, 0.2 * k) });
    printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: N + 2, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, N + 3);
  snap('final', out);
  window.__info = { size: HS.size, R };
  return out;
};
