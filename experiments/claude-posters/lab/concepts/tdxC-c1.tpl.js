// TEST tdxC · Concept 1 · DESCRIBED (ben-09) on brief 2026-12-04 (No. 063) · "THE WILD GETS / RIGHT OF WAY"
// grid: 32
// Composition: A pale mint sheet. THE WILD GETS / RIGHT OF WAY sits as a tight two-line block on the top margin in
//   Bricolage Grotesque ExtraBold caps, RIGHT OF WAY edge to edge. Under it two narrow columns of small text, each
//   opening on a solid dot, one ranged from the left margin and one from the column-20 line of the fine grid. The
//   lower half is one large dashed circle laid out like a clock face, the hours 00 to 23 set tiny round its rim, and
//   inside it the Met's bronze deer stands, cut into the dark ink, as if walking across the dial. One hour mark, 05,
//   is the highlight: dawn, when deer move. Paper and one ink, nothing else.
// Description ben-09 (sans; grotesque caps heading, sans text): taken: the big dashed circle with tiny rotated
//   labels round its rim, and the small solid dots that open the text columns. Changed: no two-page spread or fold,
//   the circle becomes a 24-hour dial with the subject standing in it, the heading becomes the poster's headline at
//   display size, and the labels are hours, not pictograms.
// Type class: grotesque sans caps, matched to the brief's Bricolage Grotesque (display) and Geist (text).
// Story: the world's largest wildlife crossing has opened over a Los Angeles freeway.
// Everyday thing: a clock, a deer at the roadside.
// Visual idea (a 24-hour dial + a deer walking across it = a crossing open to the wild at every hour).
// Image: image-03, the Met's bronze Deer (late 15th century): the clearest standing silhouette in the brief.
// Treatment: two-colour threshold (STYLE Round 79), dashed circle and labels drawn as rules and type.
// Finish and paper: screen on uncoated. Mood: calm, orderly, quietly hopeful.
window.POSTER = async () => {
  const C = __CW__;
  seed(9101);
  const D = 'Bricolage Grotesque', T = 'Geist';
  await fonts([`800 100px "${D}"`, `400 16px "${T}"`, `500 16px "${T}"`]);
  const deer = await media('media/2026-12-04/image-03-2160.jpg');
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // headline: two lines on the top margin, ranged left
  const HS = inkSafe(['THE WILD GETS', 'RIGHT OF WAY'], { font: D, weight: 800, size: 160, gap: C.gap ?? 10, minGap: 6, word: 0.24 }, W - 2 * M, { finish: C.finish });
  const head = canvas(), R = pinInterlock(head, HS.lines, ['L', 'L'], 2, 8);
  HS.lines.forEach((l) => console.log(l.text, Math.round(l.box.w), HS.size));

  // two text columns, first caps on the fine-grid row line 40 px or more under the headline
  const tx = { font: T, size: 16, weight: 400, lead: 1.15, color: C.ink };
  const rowTop = Math.ceil((R[1].y + R[1].h + 40 - M) / GY32);
  const yT = M + rowTop * GY32;
  const s1 = balance(C.sublines[0], { ...tx, minW: GX32 * 9, maxW: GX32 * 11, lines: [4, 5] });
  const s3 = balance(C.sublines[2], { ...tx, minW: GX32 * 9, maxW: GX32 * 11, lines: [4, 5] });
  const furn = ['(Daily Poster)', '(No. 063)', '(Friday 4 December)', '(BBC News)'];
  const sm = canvas();
  const dotX = (x) => x + 6;
  [[s1.lines, M + GX32], [s3.lines, M + 12 * GX32 + GX32]].forEach(([ls, x]) => {
    block(sm.g, ls, x, yT, tx);
    sm.g.fillStyle = C.ink; sm.g.beginPath(); sm.g.arc(dotX(x - GX32), yT + 5.5, 6, 0, Math.PI * 2); sm.g.fill();
  });
  block(sm.g, furn, W - M, yT, { ...tx, align: 'right' });
  draw(g, sm);
  snap('text-small', out);

  // the dial: a dashed circle on the fine grid, 26 columns wide, its foot 2 rows above the bottom margin
  const r = 13 * GX32, cx = W / 2, cy = H - M - 2 * GY32 - r;
  const dial = canvas(), dg = dial.g;
  dg.strokeStyle = C.ink; dg.lineWidth = 2; dg.setLineDash([10, 9]);
  dg.beginPath(); dg.arc(cx, cy, r, 0, Math.PI * 2); dg.stroke(); dg.setLineDash([]);
  dg.font = `500 16px "${T}"`; dg.textAlign = 'center'; dg.textBaseline = 'middle';
  for (let h = 0; h < 24; h++) {
    const a = -Math.PI / 2 + h / 24 * Math.PI * 2, lx = cx + Math.cos(a) * (r + 22), ly = cy + Math.sin(a) * (r + 22);
    dg.save(); dg.translate(lx, ly); dg.rotate(a + Math.PI / 2); dg.fillStyle = h === 5 ? C.hl : C.ink; dg.fillText(String(h).padStart(2, '0'), 0, 0); dg.restore();
    dg.fillStyle = C.ink; dg.fillRect(cx + Math.cos(a) * r - 1.5, cy + Math.sin(a) * r - 1.5, 3, 3);
  }
  { const a = -Math.PI / 2 + 5 / 24 * Math.PI * 2; dg.fillStyle = C.hl; dg.beginPath(); dg.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 9, 0, Math.PI * 2); dg.fill(); }
  draw(g, dial);
  snap('shape-dial', out);

  // the deer: cropped above its plinth, two colours (dark bronze to ink), standing on the dial's horizontal diameter + 2 rows
  const dh = r * 1.32, dw = dh * (C.crop[2] * deer.naturalWidth) / (C.crop[3] * deer.naturalHeight);
  const dr = { x: cx - dw / 2, y: cy + r * 0.62 - dh, w: dw, h: dh };
  const src = canvas(); cover(src.g, deer, dr, { crop: C.crop });
  const m = lumMask(src, 1 - (C.thr ?? 0.3), { invert: true, soft: 0.01 });   // invert flips luminance: darker than thr
  draw(g, tint(m, C.ink));
  snap('place-deer', out);
  window.__info = { R, size: HS.size, yT, cy, r, dr };

  snapLines(tint(head, C.type), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 9102, wear: 0.14 * k, spread: Math.min(0.85, 0.25 * k) });
    printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: 9103, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 9104);
  snap('final', out);
  return out;
};
