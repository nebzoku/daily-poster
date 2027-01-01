// No. 091 · Concept 2 · "Thousands meet the winter sea" · MIX: moodboard (Ben's screenshot moodboard/088/01.png, the wall of
//   names) + grid 32 (every row, dot and block on the 32 x 32 grid) · PP Pier Sans Medium, sentence case
// grid: 32
// crisp route: a flat graphic, type-led sheet where every row of type crosses and flips over the dots (Rounds 102 to 104,
//   107): the type is printed whole with typePrint() and clipped where it flips; paperTexture() over everything.
// Composition: The whole sheet, edge to edge, is a wall of pale type on deep winter green: sixteen rows of one size,
//   the headline "Thousands meet the winter sea" set again and again along every row, each entry followed by a small life
//   ring mark, the rows staggered so they run off both edges like a memorial wall of names. Over the wall, dots of every
//   size in ruby, a few big ones near the edges and a crowd of small ones thickening towards the lower middle, like heads
//   bobbing in the surf seen from the dunes; where a dot crosses a letter the letter flips to the green. One dot, a
//   middling one, is frost blue: one swimmer's woolly hat. A strip of plain green along the foot holds the furniture at
//   the left and the subline at the right, in small pale type.
// Story in one line: thousands gathered at Sondervig on Denmark's west coast to wade into the North Sea together at New
//   Year.
// Everyday thing: the crowd of bobbing heads at a sea swim; a wall of names (finishers, donors, a memorial board).
// Visual idea (a wall of names + heads in the water = thousands meeting the sea): every entry on the wall is the headline,
//   so the wall reads as thousands of people; the dots are those people, in the water.
// Moodboard screenshot: 088/01 (Pinterest, PAM PAM: a black wall of white grotesque names in rows with a small symbol between
//   each, neon-green dots of every size scattered over it). Taken: its system, one size of type throughout in rows that run
//   off both edges, a symbol between entries, dots of every size over the type, the density (the whole sheet). Changed:
//   the names became the headline repeated (Round 57's repeated headline as one pattern), the symbol a life ring, the
//   neon dots ruby heads in the surf with one frost hat, the dots locked to the 32-grid rows and columns (Round 112), the
//   letters flipping where dots cross them (the screenshot just covers them), the pointing hand and the photo left out.
// Mix pairing: moodboard + grid 32 (new; the earlier mix days never used the moodboard style).
// Type: PP Pier Sans (Pangram Pangram; page fetched today: Light to Black with italics, samples in sentence case,
//   "Everyday type, elevated", for headlines and text): Medium, sentence case, like the screenshot's plain grotesque; small
//   type in Pier Sans Regular.
// Finish and paper: screen on smooth: flat screenprinted solids, the way a dense wall graphic is pulled.
// Headline arrangement: the headline repeated as a wall, edge to edge, top margin to the foot strip (no other concept
//   repeats it).
// Mood check: crowded, cold and festive; the dots read as people, not bubbles or disease.
window.POSTER = async () => {
  const C = __CW__; const N = 9121; seed(N);
  const D = 'PPPierSans-Medium', T = 'PPPierSans-Regular';
  await fonts([`${C.size}px "${D}"`, `16px "${T}"`]);
  const X32 = (c) => M + c * GX32, Y32 = (r) => M + r * GY32;
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the wall: rows C.pitch 32-grid rows apart (2 first, 1.5 tighter from 1 Jan), first cap height on the top margin, as many as
  // fit above the foot strip
  const S = C.size, wall = canvas(), wg = wall.g;
  wg.font = `${S}px "${D}"`; wg.letterSpacing = `${C.track * S / 1000}px`; wg.fillStyle = '#fff'; wg.strokeStyle = '#fff';
  const cap = wg.measureText('H').actualBoundingBoxAscent, xh = wg.measureText('x').actualBoundingBoxAscent;
  const rows = [], footY = M + C.footRow * GY32;
  for (let b = M + cap; b + S * 0.24 < footY - 8; b += C.pitch * GY32) rows.push(b);
  if (C.copy) {
    // Ben, 1 Jan (as on 089's Polar Express): all the day's words as one running text, row on into row, cropped by both edges;
    // the first row starts on the left margin with the headline, so it reads whole
    const txt = C.copy + ' ', lead = S * 0.4; let i = 0;
    rows.forEach((base, k) => {
      let t = '', x0 = k ? -lead : M;
      while (x0 + wg.measureText(t).width < W + lead) { t += txt[i % txt.length]; i++; }
      wg.fillText(t, x0, base);
    });
  } else {
    // the headline repeated, each entry followed by a mark: C.mark 'ring' (the first set), 'dot' (a small solid dot at the
    // x-height's middle, Ben 1 Jan: the rings were too big and distracting)
    const entry = C.entry, ew = wg.measureText(entry).width, mk = C.mark === 'dot' ? S * 0.16 : S * 0.52, gap = C.mark === 'dot' ? S * 0.3 : S * 0.42, unit = ew + gap + mk + gap;
    rows.forEach((base, i) => {
      let x = -((C.stagger * i * unit) % unit) - unit * 0.15;
      while (x < W) {
        wg.fillText(entry, x, base);
        const cx = x + ew + gap + mk / 2, cy = base - xh / 2;
        if (C.mark === 'dot') { wg.beginPath(); wg.arc(cx, cy, mk / 2, 0, Math.PI * 2); wg.fill(); }
        else { wg.lineWidth = mk * 0.28; wg.beginPath(); wg.arc(cx, cy, mk / 2 - wg.lineWidth / 2, 0, Math.PI * 2); wg.stroke(); }
        x += unit;
      }
    });
  }
  console.log('wall', S, 'cap', cap.toFixed(1), 'rows', rows.length, 'last base', rows[rows.length - 1].toFixed(1));

  // the dots: every size, centred on 32-grid crossings, diameters in whole 32-grid rows; kept off the foot strip
  const footTop = Y32(C.footRow);
  const dots = [];
  const add = (c, r, d, hl = false) => { dots.push({ x: X32(c), y: Y32(r), r: d * GY32 / 2, hl }); };
  for (const [c, r, d] of C.big) add(c, r, d);
  seed(N + 5);
  for (let i = 0; i < C.crowd; i++) {
    // a crowd thickening towards the lower middle (the surf line)
    const u = rand(), v = rand(), a = rand() * Math.PI * 2, rr = Math.sqrt(-2 * Math.log(1 - u * 0.999)) * 0.5;
    const c = Math.round(C.centre[0] + Math.cos(a) * rr * C.spread[0]), r = Math.round(C.centre[1] + Math.sin(a) * rr * C.spread[1]);
    const d = v < 0.55 ? 0.5 : v < 0.85 ? 1 : v < 0.96 ? 1.5 : 2;
    if (c < -1 || c > 33 || r < 0) continue;
    add(c, r, d);
  }
  add(C.hat[0], C.hat[1], C.hat[2], true);
  const dotM = canvas(), hlM = canvas();
  for (const q of dots) {
    if (q.y + q.r > footTop - 6) continue;
    const m = q.hl ? hlM : dotM; m.g.fillStyle = '#fff'; m.g.beginPath(); m.g.arc(q.x, q.y, q.r, 0, Math.PI * 2); m.g.fill();
  }
  const dotOnly = cut(dotM, hlM);   // nothing of the crowd over the frost hat
  const allDots = union(dotOnly, hlM);
  // the foot strip stays plain
  const foot = rectMask({ x: 0, y: footTop, w: W, h: H - footTop });
  const wallC = cut(wall, foot);

  // the making-of: the first row typed, the rest alt-dragged copies; the first dot, then each copy
  if (CAPTURE) {
    const acc = canvas(); draw(acc.g, out);
    rows.forEach((b, i) => { const p = canvas(); draw(p.g, acc); draw(p.g, tint(inter(wallC, rectMask({ x: 0, y: rows[0] - cap - 20, w: W, h: b - rows[0] + cap + 40 })), C.type)); snap(i ? `dup-row-${String(i).padStart(2, '0')}` : 'text-row', p); });
  }
  draw(g, tint(wallC, C.type));
  if (CAPTURE) {
    const acc = canvas(); draw(acc.g, out); let n = 0;
    for (const q of dots) {
      if (q.y + q.r > footTop - 6) continue;
      acc.g.fillStyle = q.hl ? C.hl : C.dot; acc.g.beginPath(); acc.g.arc(q.x, q.y, q.r, 0, Math.PI * 2); acc.g.fill();
      // the first few dots copied one at a time, then a jump cut to the whole crowd (Ben, 1 Jan: the copies speeding up
      // became intense to watch; once the idea is set, skip forward)
      if (n <= (C.dupDots ?? 6)) { const p = canvas(); draw(p.g, acc); snap(n ? `dup-dot-${String(n).padStart(3, '0')}` : 'shape-dot', p); }
      n++;
    }
  }
  draw(g, tint(dotOnly, C.dot));
  if (CAPTURE) snap('jump-dots', out);   // the crowd of green (or ruby) dots, all at once after the first few copies
  draw(g, tint(hlM, C.hl));
  snap('shape-hat', out);   // the frost hat drawn in by hand, the one different dot (Ben, 1 Jan)
  // the letters flip to the ground where a dot crosses them
  draw(g, tint(inter(wallC, allDots), C.bg));
  snap('step-flip-1', out);

  // small type on the plain foot strip: furniture left, subline right, last baselines on the bottom margin
  const tt = { font: T, size: 16, weight: 400, color: '#fff', lead: 1.15 };
  const sm = canvas();
  const fb = block(sm.g, C.furniture, M, H - M, { ...tt, anchor: 'bottom' });
  const sub = balance(C.subline, { ...tt, minW: 100, maxW: 200, lines: [C.furniture.length, C.furniture.length], strict: true });
  const sb = block(sm.g, sub.lines, W - M, H - M, { ...tt, align: 'right', anchor: 'bottom' });
  draw(g, tint(sm, C.text));
  snap('text-small', out);
  console.log('small', JSON.stringify(sub.lines), JSON.stringify([fb, sb].map((b) => [b.x, b.y, b.w, b.h].map(Math.round))), 'footTop', footTop.toFixed(1));

  // print: the wall whole in each colour, clipped where it flips; the dots with a light edge; the small type as drawn
  const pr = (gg, k) => {
    gg.fillStyle = C.bg; gg.fillRect(0, 0, W, H);
    draw(gg, tint(inkEdge(dotOnly, 0.35 * k, N + 7), C.dot));
    draw(gg, tint(inkEdge(hlM, 0.35 * k, N + 8), C.hl));
    const pd = alphaThr(inkEdge(allDots, 0.35 * k, N + 9), 0.5);
    const A = typePrint(wallC, S, C.type, { finish: C.finish, bg: C.bg, seed: N + 2 });
    const B = typePrint(wallC, S, C.bg, { finish: C.finish, bg: C.dot, seed: N + 2 });
    draw(gg, cut(A, pd)); draw(gg, inter(B, pd));
    draw(gg, tint(sm, C.text));
    paperTexture(gg, C.stock, N + 3, { ink: 0 });   // flat ground, the paper's own surface only (Ben, 1 Jan: no cloudy mottle)
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  if (C.creases) crease(g);   // folded in four and opened again (Ben, 1 Jan, on 2B: add fold lines; Rounds 90 and 97)
  snap('final', out);
  window.__info = { S, rows, footTop, fb, sb };
  return out;
};
