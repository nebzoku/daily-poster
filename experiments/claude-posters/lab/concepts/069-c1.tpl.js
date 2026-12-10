// No. 069 · Concept 1 · "The bedroom / behind the rope" · GRID 32 (contact sheet with one bright line).
// Composition: The headline sits in a tight two-line block on the top margin, ranged left, in a plain sans in sentence
//   case, "behind the rope" running margin to margin. Below it the sheet becomes a contact sheet of rooms: three bands
//   of small photo cells of different widths on the 32 grid, each a close crop of a chair in a sunlit corner, an open
//   door, a window seat, a painted bedroom, printed in one ink like a photocopy from an archive, with a tiny number
//   under each. One thick vivid line hangs across the whole sheet in two swags from three points on grid crossings,
//   like the velvet rope in front of a period room, so every room sits behind it. The furniture and subline take the
//   last cell on the bottom right. The one green mark is the square beside the number of the bedroom cell.
// Story in one line: museums rebuild real rooms (a poet's bedroom, a kitchen) so visitors can look in, and a new book
//   asks why we are so drawn to them.
// Everyday thing: the velvet rope across a doorway in a stately home or museum, and peering past it into the room.
// Visual idea: nosiness as a contact sheet: many rooms to peer into at once, all held back by one rope.
// Images: every room photo and drawing in the brief (the Unsplash chairs, windows and doors, the Met's bedroom
//   interiors), cropped in close so they read as rooms, not furniture adverts. The rope is a single hung line (a
//   graphic mark, like the bright traced line in the reference), not a drawing of a stanchion.
// Move borrowed (style7-refs.md, 1): the contact sheet of many cells with one bright line over it. Changed: the line
//   is the rope, hung in swags, and the type block sits above the sheet instead of a date block among the cells.
// Headline arrangement: one block on the top margin, the cells hanging below it.
// Type: Libre Franklin SemiBold, sentence case (the brief's text face as the headline); Libre Franklin small type.
// Finish and paper: riso on uncoated: a photocopy-and-riso archive sheet, the rope a second drum.
// Mood check: curious and a little voyeuristic, warm, not creepy: the rooms are sunny and empty.
window.POSTER = async () => {
  const C = __CW__; const N = 6901; seed(N);
  const D = 'Libre Franklin', T = 'Libre Franklin';
  await fonts([`600 100px "${D}"`, `500 16px "${T}"`]);
  const GX = GX32, GY = GY32, R32 = (c, r, w, h) => g32(c, r, w, h);
  const ims = await Promise.all(C.images.map((p) => media(p)));
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the headline: two lines, interlocked, one block on the top margin, ranged left
  const HS = inkSafe(['The bedroom', 'behind the rope'], { font: D, weight: 600, size: 152, gap: 9, minGap: 5, word: 0.22 }, W - 2 * M, { finish: C.finish });
  const head = canvas(); const R = pinInterlock(head, HS.lines, ['L', 'L'], 2, 8);
  const headBot = Math.max(...R.map((r) => r.y + r.h));
  // the contact sheet: three bands of cells from the first grid line a full unit below the headline
  const r0 = Math.ceil((headBot - M) / GY) + 1;
  const cells = [];
  let r = r0;
  C.bands.forEach((ws, bi) => {
    const lastBand = bi === C.bands.length - 1, h = lastBand ? 32 - r : C.bandH;
    let c = 0;
    ws.forEach((w, i) => {
      const last = i === ws.length - 1;
      cells.push({ c, r, w: last ? 32 - c : w - 1, h: h - 1, text: lastBand && last });
      c += w;
    });
    r += h;
  });
  // fill the cells: each a close crop of one room, in greys first, then cut into the one ink at its own median
  const greys = canvas(), ink = canvas(), labels = canvas(), marks = canvas();
  const tt = { font: T, size: 16, weight: 500, lead: 0.9, color: '#fff' };
  let n = 0, bedroomLabel = null;
  const qcut = (s, box, q) => {
    const x = Math.round(box.x * K), y = Math.round(box.y * K), w = Math.round(box.w * K), h = Math.round(box.h * K);
    const d = s.g.getImageData(x, y, w, h).data, L = [];
    for (let i = 0; i < d.length; i += 4 * 7) L.push((0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255);
    L.sort((a, b) => a - b); return L[Math.floor(L.length * q)];
  };
  cells.forEach((cl) => {
    if (cl.text) return;
    const box = R32(cl.c, cl.r, cl.w, cl.h), pick = C.cells[n % C.cells.length]; n++;   // [image, fx, fy, zoom]
    const im = ims[pick[0]];
    const s = boxed(im, box, { fx: pick[1], fy: pick[2], zoom: pick[3] });
    const Lv = levels(s, 0.02, 0.98);   // ink where darker than the cell's q-quantile (invert), so every cell carries about the same ink
    draw(greys.g, Lv);
    const m = C.lightInk ? lumMask(Lv, qcut(Lv, box, 1 - C.q), { blur: 0.5 }) : lumMask(Lv, 1 - qcut(Lv, box, C.q), { invert: true, blur: 0.5 });   // a pale ink on a dark ground prints the light parts, so the photo stays positive
    draw(ink.g, inter(rectMask(box), alphaThr(m, 0.5)));
    const lb = block(labels.g, [`(${String(n).padStart(2, '0')})`], box.x, box.y + box.h + 10, tt);
    if (pick[0] === C.bedroom && !bedroomLabel) bedroomLabel = { x: lb.x + lb.w + 6, base: lb.y + lb.h };
    // the reel (Ben, 10 Dec): each photo dropped in on its own and sized into its cell on the grid, then its own number
    // set in its own text box under it, before the next photo
    if (CAPTURE) {
      const p = canvas(); draw(p.g, out); draw(p.g, greys); draw(p.g, tint(labels, C.ink), 'source-over');
      const q = canvas(); draw(q.g, out); draw(q.g, greys);
      const prev = canvas(); draw(prev.g, labels); prev.g.clearRect(lb.x - 4, lb.y - 4, lb.w + 8, lb.h + 10);
      draw(q.g, tint(prev, C.ink));
      snap(`place-cell-${String(n).padStart(2, '0')}`, q);
      snap(`text-label-${String(n).padStart(2, '0')}`, p);
    }
  });
  const lab = tint(labels, C.ink);
  if (CAPTURE) {   // then the photos all go to greys, and are cut into the one ink (Round 38: show the conversion)
    const p = canvas(); draw(p.g, out); p.g.filter = 'grayscale(1)'; draw(p.g, greys); p.g.filter = 'none'; draw(p.g, lab); snap('step-thr-1', p);
  }
  draw(g, tint(ink, C.ink)); draw(g, lab);
  snap('step-thr-2', out);
  // the green square beside the bedroom's number, sat on its baseline
  if (bedroomLabel) { marks.g.fillStyle = '#fff'; marks.g.fillRect(bedroomLabel.x, bedroomLabel.base - 11, 11, 11); }
  draw(g, tint(marks, C.hl));
  snap('place-mark', out);

  // the rope: one thick line hung in two swags from three grid crossings, across the first two bands
  const rope = canvas(), rg = rope.g;
  const hy = M + (r0 + C.ropeRow) * GY, pts = [M, W / 2, W - M];
  rg.strokeStyle = '#fff'; rg.lineWidth = C.ropeW; rg.lineCap = 'round'; rg.beginPath();
  for (let i = 0; i < 2; i++) {
    const x0 = pts[i], x1 = pts[i + 1], sag = C.ropeSag * GY;
    for (let k = 0; k <= 60; k++) {
      const t = k / 60, x = x0 + (x1 - x0) * t, u = (t - 0.5) * 2, y = hy + sag * (1 - (Math.cosh(u * 1.2) - 1) / (Math.cosh(1.2) - 1));
      if (i === 0 && k === 0) rg.moveTo(x, y); else rg.lineTo(x, y);
    }
  }
  rg.stroke();
  draw(g, tint(rope, C.rope));
  snap('shape-rope', out);

  // small type in the last cell: furniture on its left edge, the subline beside it, four lines each, first caps on
  // the top line of the last band
  const tc = cells.find((c) => c.text), tb = R32(tc.c, tc.r, tc.w, tc.h);
  const t2 = { ...tt, color: C.ink };
  const sm = canvas();
  const fb = block(sm.g, C.furniture, tb.x, tb.y, t2);   // first caps on the band's top line, level with the cells beside it
  const sx = tb.x + Math.ceil((fb.w + 24) / GX) * GX;
  const sub = balance(C.subline, { ...t2, minW: 160, maxW: W - M - sx, lines: [4, 4], strict: true });
  block(sm.g, sub.lines, sx, tb.y, t2);
  draw(g, sm);
  snap('text-small', out);
  window.__info = { size: HS.o.size, R, r0, cells: cells.length, sub: sub.lines, busy: R.map((q) => busyBehind(out, q)) };

  snapLines(tint(head, C.type), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: N + 1, wear: 0.2 * k, spread: Math.min(0.85, 0.25 * k) });   // a lighter drum than the default, so the small photo cells keep their detail
    printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: N + 2, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, N + 3);
  snap('final', out);
  return out;
};
