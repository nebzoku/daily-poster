// No. 073 · Concept 2 · Combined · "NO / PLACE / LIKE / SKY" · Atkinson Hyperlegible Bold, all caps, the stretched
//   one-word-per-line headline alternating left and right (Round 46).
// Composition: An off-white sheet with a tall panel of drawing down its middle, columns 5 to 27 of the 32 grid,
//   bleeding off the top and the foot: a living room seen straight on, printed as a tired grey photocopy in four
//   tones, the ceiling fading into the paper. Only the open window at the far end is in colour: a card cut to the
//   window on the grid and laid in exactly in register (no tape: it would hide under PLACE), carrying the same
//   drawing in the day's blue, the sky and the balloons outside, one balloon red. NO / PLACE / LIKE / SKY runs one word per line from the top margin to the
//   bottom margin, alternating left and right, PLACE edge to edge across the window; letters flip to the paper where
//   they cross the darkest ink. The first and third sublines sit beside NO on the top margin, in the plain ceiling; the furniture in the bottom-left corner.
// Story in one line: a real house was flown on balloons, so its living room now looks out on open sky.
// Everyday thing: your own front room, armchair, lamp and bookshelf, with the window open.
// Visual idea: home + sky = the story. The room is ordinary and grey (home); the only colour is what's outside
//   the window (sky, balloons): the house has taken off. Borrowed and twisted: there's no place like home.
// Image: scamp 04 (inside the house, one-point, the window at its vanishing point). Not the boldest camera of the
//   four, but the only one that puts you inside the flying house, and the one this headline needs.
// Combined, from Ben's last pick (066 2B, the photocopy with a colour card in register over the door): the same
//   move, two things changed: the colour is now the view out (not the way in), and the headline is the stretched
//   one-word-per-line run over the drawing rather than a block above it.
// Finish and paper: the headline in photocopy toner ('copy') on photocopy stock, scanned: the whole sheet is a
//   copy, so the one card of colour reads as the real thing.
// Mood check: warm and a little wistful, the armchair in grey; the blue window lifts it.
window.POSTER = async () => {
  const C = __CW__;
  seed(7321);
  const D = 'Atkinson Hyperlegible', T = 'Atkinson Hyperlegible';
  await fonts([`700 100px "${D}"`, `400 16px "${T}"`]);
  const sc = await img(C.scamp);
  const out = canvas(), g = out.g;
  g.fillStyle = C.paper; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the room, drawn to cover the sheet; only the panel (cols 5-27 of the 32 grid, bleeding top and foot) is printed
  const panel = { x: g32(5, 0).x, y: 0, w: 22 * GX32, h: H };
  const src = canvas(); src.g.fillStyle = C.ceiling; src.g.fillRect(0, 0, W, H); cover(src.g, sc, { x: 0, y: C.dy, w: W, h: H }, { fy: 0.5 });
  const room = canvas(); clip(room.g, panel, () => draw(room.g, src));
  draw(g, room); snap('place-illustration', out);

  // the photocopy: four tones from the drawing's luminance, the palest one the paper itself
  const tones = C.tones.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
  const copy = (n, grit) => {
    const c = canvas(); draw(c.g, room);
    const id = c.g.getImageData(0, 0, c.width, c.height), d = id.data;
    seed(7322);
    // each pixel first snapped to the nearest of the drawing's own colours, so the soft edge between a line and a
    // fill (the armchair's red against its black outline) lands on one or the other, never a pale in-between tone
    // that prints as a broken, fringed line (Ben, 14 Dec, on 073 2: the armchair's edges and lines)
    const PP = C.cols.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
    for (let p = 0; p < d.length; p += 4) {
      if (!d[p + 3]) continue;
      let bi = 0, bd = 1e9;
      for (let i = 0; i < PP.length; i++) { const q = PP[i], v = (d[p] - q[0]) ** 2 + (d[p + 1] - q[1]) ** 2 + (d[p + 2] - q[2]) ** 2; if (v < bd) { bd = v; bi = i; } }
      const s = PP[bi];
      let l = (0.2126 * s[0] + 0.7152 * s[1] + 0.0722 * s[2]) / 255;
      l = clamp(Math.pow(l, C.gamma) + (rand() - 0.5) * grit);
      const k = Math.min(n - 1, Math.floor(l * n * 0.999)), q = tones[Math.round(k * (tones.length - 1) / (n - 1))];
      d[p] = q[0]; d[p + 1] = q[1]; d[p + 2] = q[2];
    }
    c.g.putImageData(id, 0, 0); return c;
  };
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, copy(2, 0.05)); snap('step-copy-1', p); }
  const cp = copy(4, C.grit);
  g.fillStyle = C.paper; g.fillRect(0, 0, W, H); draw(g, cp);
  snap('step-copy-2', out);
  // where the darkest toner sits, the headline will flip to the paper
  const darkM = (() => { const c = canvas(), id = cp.g.getImageData(0, 0, cp.width, cp.height), d = id.data, t = tones[0]; for (let p = 0; p < d.length; p += 4) d[p + 3] = (d[p + 3] && d[p] === t[0] && d[p + 1] === t[1] && d[p + 2] === t[2]) ? 255 : 0; c.g.putImageData(id, 0, 0); return c; })();

  // the window: a card cut to it on the grid, the same drawing in colour, in register
  const b = g32(C.win[0], C.win[1], C.win[2], C.win[3]);
  const cardM = card(g, b, C.paper, 7323);
  snap('place-card', out);
  const col = canvas(); draw(col.g, src); snapPalette(col, b, C.winCols, C.remap || {});
  fill1(col, b, C.redAt, C.hl);   // one balloon, filled whole, is the red
  draw(g, inter(col, cardM));
  snap('step-window-1', out);

  // the headline: NO / PLACE / LIKE / SKY, one word per line, stretched top margin to bottom margin, L R L R
  const HS = inkSafe(C.lines, { font: D, weight: 700, size: 300, gap: 12, minGap: 5, word: 0.28 }, W - 2 * M, { preset: 'copy', wear: 0.45, spread: 0.4, finish: C.finish });
  const L = HS.lines, head = canvas();
  const R = stretchStack(head, L, ['L', 'R', 'L', 'R']);
  console.log('size', L[0].o.size, R.map((r) => [r.x, r.y, r.w, r.h].map(Math.round)));
  const notCard = cut(darkM, cardM);
  const headFlip = inter(head, notCard), headInk = cut(head, notCard);

  // small type (Ben, 14 Dec: the subline needs its context, Round 43): the brief's first subline (what happened)
  // and then the third, two blocks beside NO on the top margin in the brief's order, in the plain ceiling; the
  // furniture in the bottom-left corner on the bottom margin, in the paper strip left of the drawing
  const t = { font: T, size: 16, weight: 400, lead: 0.9, color: C.text };
  const fx = M + Math.ceil((R[0].x + R[0].w + 40 - M) / GX32) * GX32;
  const sub = balance(C.subline, { ...t, minW: 180, maxW: 250, lines: [4, 4], strict: true });
  const s0 = balance(C.subline0, { ...t, minW: 160, maxW: Math.min(240, W - M - sub.w - 28 - GX32 - fx), lines: [4, 4], strict: true });
  // both blocks ranged right (Ben, 14 Dec, on 2D): the second on the right margin, the first's right edge on the
  // last 32-grid column line clear of it
  const r1 = block(g, sub.lines, W - M, M, { ...t, align: 'right' });
  const xr0 = M + Math.floor((r1.x - 28 - M) / GX32) * GX32;
  const r0 = block(g, s0.lines, xr0, M, { ...t, align: 'right' });
  if (r0.x < fx - 8) console.log('WARN first subline into NO', Math.round(r0.x), Math.round(fx));
  const rf = block(g, C.furniture, M, H - M, { ...t, anchor: 'bottom' });
  console.log('small', JSON.stringify(s0.lines), JSON.stringify(sub.lines), 'gap', Math.round(r1.x - r0.x - r0.w), 'furn right', Math.round(rf.x + rf.w));
  snap('text-small', out);

  const lay = canvas(); draw(lay.g, tint(headInk, C.type)); draw(lay.g, tint(headFlip, C.paper));
  snapLines(lay, R);
  const boxes = [b];
  const printType = (gg, k, sd) => {
    printHead(gg, headInk, C.type, C.finish, { bg: C.paper, seed: sd, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
    printHead(gg, headFlip, C.paper, C.finish, { bg: C.tones[0], seed: sd + 1, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, (gg, k) => { printAll(gg, C, { seed: 7324, bg: C.paper, boxes, wear: 0.4 * k, spread: Math.min(0.85, 0.5 * k) }); printType(gg, k, 7325); });
  printAll(g, C, { seed: 7324, bg: C.paper, boxes });
  printType(g, 1, 7325);
  snap('printed', out);
  stock(g, C.stock, 7327);
  scan(g, 7328, { amount: 0.6 });
  snap('final', out);
  return out;
};

// Flood-fill the flat region under (x, y) (one balloon of the snapped drawing) with a colour, inside r.
function fill1(c, r, at, hex) {
  const x0 = Math.round(r.x * K), y0 = Math.round(r.y * K), w = Math.round(r.w * K), h = Math.round(r.h * K);
  const id = c.g.getImageData(x0, y0, w, h), d = id.data, sx = Math.round(at[0] * K) - x0, sy = Math.round(at[1] * K) - y0;
  const s0 = (sy * w + sx) * 4, ref = [d[s0], d[s0 + 1], d[s0 + 2]], to = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const seen = new Uint8Array(w * h), st = [sy * w + sx]; seen[sy * w + sx] = 1; let n = 0;
  while (st.length) {
    const q = st.pop(), x = q % w, y = (q / w) | 0; d[q * 4] = to[0]; d[q * 4 + 1] = to[1]; d[q * 4 + 2] = to[2]; n++;
    for (const [nx, ny] of [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]]) {
      if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue; const k = ny * w + nx; if (seen[k]) continue; seen[k] = 1;
      if (Math.abs(d[k * 4] - ref[0]) + Math.abs(d[k * 4 + 1] - ref[1]) + Math.abs(d[k * 4 + 2] - ref[2]) < 6) st.push(k);
    }
  }
  console.log('red fill px', n);
  c.g.putImageData(id, x0, y0);
}
// Snap every pixel inside r to the nearest of the day's colours, then apply the colourway's swap (remap: from → to).
function snapPalette(c, r, cols, remap) {
  const P = cols.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
  const to = cols.map((h, i) => (remap[h] ? [1, 3, 5].map((k) => parseInt(remap[h].slice(k, k + 2), 16)) : P[i]));
  const x0 = Math.max(0, Math.round(r.x * K)), y0 = Math.max(0, Math.round(r.y * K));
  const w = Math.min(c.width - x0, Math.round(r.w * K)), h = Math.min(c.height - y0, Math.round(r.h * K));
  const id = c.g.getImageData(x0, y0, w, h), d = id.data;
  for (let p = 0; p < d.length; p += 4) {
    if (!d[p + 3]) continue;
    let bi = 0, bd = 1e9;
    for (let i = 0; i < P.length; i++) { const q = P[i], v = (d[p] - q[0]) ** 2 + (d[p + 1] - q[1]) ** 2 + (d[p + 2] - q[2]) ** 2; if (v < bd) { bd = v; bi = i; } }
    d[p] = to[bi][0]; d[p + 1] = to[bi][1]; d[p + 2] = to[bi][2];
  }
  c.g.putImageData(id, x0, y0);
}
