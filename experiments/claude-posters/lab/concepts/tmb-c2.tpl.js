// grid: 32
// TEST (moodboard-led, STYLE Round 82) · brief No. 068 (9 Dec, horses run on hydrogen sulfide) · "Born to / RUN RUN RUN / on sulfur"
// Style: type (type-led, no scanned paper), on the 32 x 32 grid.
// Moodboard moves (2026-w50, Typography): "Three times, as a wall" (one short word stacked three times, edge to edge,
//   rows almost touching, a small framed photo over the middle row covering part of two letters), read in order with
//   "Scale jumps that read in order" (the small connecting words before and after the big word).
// Composition: A pale pink sheet. RUN is stacked three times in Manrope ExtraBold caps, each row edge to edge, the
//   three rows stretched evenly between a small "Born to" on the top margin and a small "on sulfur" on the bottom
//   margin, so it reads Born to / RUN RUN RUN / on sulfur. Over the middle RUN, a small framed photograph of a horse in
//   full stride, its silhouette in the same dark ink on the pink, covers the join of R and U. Furniture top right, subline bottom
//   left, both on the 32 grid. One lime square marks the frame's corner.
// Story: a genetic quirk lets horses make energy from hydrogen sulfide, which may help their stamina.
// Image: design-02 (a white horse cantering out of a dark wood), the white horse lifted out by its brightness and
//   printed as one dark silhouette in the frame (the chestnut in long grass, design-03, was tried first: too noisy).
// Two colours: the pale pink ground and the dark maroon ink; lime only on the one square.
// Finish and paper: letterpress on rough.
// Mood: energetic, a little funny, confident.
window.POSTER = async () => {
  const C = __CW__;
  seed(9201);
  const D = 'Manrope';
  await fonts([`800 100px "${D}"`, `500 100px "${D}"`, `400 16px "${D}"`]);
  const pic = await media('media/2026-12-09/design-02-2160.jpg');
  const out = canvas(), g = out.g;
  g.fillStyle = C.paper; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the small words first: Born to on the top margin, on sulfur on the bottom margin, 64 px, the same face
  const sw = { font: D, weight: 500, gap: 10, minGap: 6, word: 0.25 };
  const born = setOptical('Born to', { ...sw, size: 64 }), onS = setOptical('on sulfur', { ...sw, size: 64 });
  const small = canvas();
  const rB = place(small, born, { left: M, top: M + (born.base - born.box.y) - (born.base - born.box.y) });
  const rO = place(small, onS, { right: W - M, bottom: H - M });
  // RUN x3, edge to edge, stretched between them (first cap a 32-grid row under Born to, last ink a row above on sulfur)
  const HS = inkSafe(['RUN'], { font: D, weight: 800, size: 480, gap: 8, minGap: 5 }, W - 2 * M, { finish: C.finish });
  const t = HS.lines[0], base = t.base - t.box.y;
  const top = M + Math.ceil((rB.y + rB.h + 24 - M) / GY32) * GY32, bot = M + Math.floor((rO.y - 24 - M) / GY32) * GY32;
  const head = canvas(), R = [];
  for (let i = 0; i < 3; i++) {
    const b = top + base + (bot - top - t.box.h) * i / 2;
    R.push(place(head, t, { left: M, top: b - base }));
  }
  console.log('RUN', HS.size, Math.round(t.box.w), R.map((r) => Math.round(r.y)));

  // the framed photo over the middle row, covering the R-U join: 32-grid box
  const mid = R[1];
  const fr = g32(5, Math.round((mid.y + mid.h * 0.18 - M) / GY32), 9, Math.round(mid.h * 0.64 / GY32));
  const ph = boxed(pic, fr, { crop: C.crop });
  const horse = inter(lumMask(levels(ph, 0.04, 0.96), C.t ?? 0.7, { soft: 0.01 }), rectMask(fr));   // the white horse, printed as the dark ink
  const frame = canvas(); frame.g.fillStyle = '#fff'; frame.g.fillRect(fr.x, fr.y, fr.w, fr.h);
  const keyl = cut(frame, (() => { const c = canvas(); c.g.fillStyle = '#fff'; c.g.fillRect(fr.x + 3, fr.y + 3, fr.w - 6, fr.h - 6); return c; })());

  // small type: furniture top right, subline bottom left (4 lines each), on 32-grid lines
  const tx = { font: D, size: 16, weight: 400, lead: 1.15 };
  const furn = ['(Daily Poster)', '(No. 068)', '(Wednesday 9 December)', '(The Guardian)'];
  const sub = balance(C.sublines[1], { ...tx, minW: GX32 * 7, maxW: GX32 * 9, lines: [4, 4], strict: true });
  const sm = canvas();
  block(sm.g, furn, W - M, M, { ...tx, align: 'right' });
  block(sm.g, sub.lines, M, H - M, { ...tx, anchor: 'bottom' });

  draw(g, tint(sm, C.ink)); snap('text-small', out);
  const headOut = cut(head, frame);            // the frame covers the letters it sits on
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 9202, wear: 0.12 * k, spread: Math.min(0.85, 0.2 * k), bg: C.paper });
    printHead(gg, union(headOut, small), C.ink, C.finish, { bg: C.paper, seed: 9203, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
    gg.fillStyle = C.paper; gg.fillRect(fr.x, fr.y, fr.w, fr.h);
    printHead(gg, union(horse, keyl), C.ink, C.finish, { bg: C.paper, seed: 9204 });
    gg.fillStyle = C.hl; gg.fillRect(fr.x + fr.w - GX32 / 2, fr.y - GY32 / 2, GX32 / 2, GY32 / 2);
  };
  snapLines(tint(headOut, C.ink), R);
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 9205);
  snap('final', out);
  return out;
};
