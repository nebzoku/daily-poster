// No. 073 · Concept 3 · Combined · "A HOUSE / LEARNS TO FLY" · Tilt Warp, all caps, one tight block on the bottom
//   margin ranged left, the small type tucked beside A HOUSE.
// Composition: The drawing runs full bleed: from far below, a clapboard house hangs in a sky of stepped blue bands,
//   its strings rising to the bunch of balloons that fills the top of the sheet. The bunch is no longer drawn
//   balloon by balloon: the whole top band, down to the row-9 line of the 32 grid, is cut into big square-ish pixels
//   (four columns by three rows of the 32 grid), each the commonest colour under it, so the sky cells stay sky and the
//   bunch steps out as a block of blues and greys. Below the line the last row of balloons, where the strings gather,
//   is still drawn, so the pixels resolve into the drawing just above the house.
//   The red front door is the one hint of colour. The plain navy ground at the foot holds A HOUSE / LEARNS TO FLY
//   in pale caps, LEARNS TO FLY edge to edge on the bottom margin; the brief's first and second sublines sit beside A HOUSE, the furniture in the top-left corner.
// Story in one line: 609 balloons carried a real house for eight hours, a cartoon turned into a working object.
// Everyday thing: a bunch of balloons on strings, and a house with its front door.
// Visual idea: the many become one shape. Six hundred balloons are too many to count, so they read as a mass of
//   pixels, a rough count of colour; the house they carry stays fully drawn (object + subject = story: the drawn
//   house + the counted-out balloons = the lift).
// Image: scamp 01 (worm's-eye straight up at the house and balloons), the boldest perspective of the four, its
//   plain navy foot left for the type by the machine.
// Combined, from Ben's last pick (066 2B, a treated drawing with one part kept as drawn) and 066 1C (the ruin
//   pixelated on the box's own grid): here the pixels take the top of the drawing, full bleed, on the 32 grid's
//   cells, and nothing is stuck on; the one colour accent is the drawing's own door.
// Finish and paper: letterpress on rough: pale ink pressed into a heavy toothy sheet, a celebratory print.
// Mood check: bright, airy, a little wondrous; the dark foot is ground, not gloom.
window.POSTER = async () => {
  const C = __CW__;
  seed(7331);
  const D = 'Tilt Warp', T = 'Atkinson Hyperlegible';
  await fonts([`400 100px "${D}"`, `400 16px "${T}"`]);
  const sc = await img(C.scamp);
  const out = canvas(), g = out.g;
  g.fillStyle = C.ground; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the drawing, full bleed, snapped to the day's colours (and the colourway's swap)
  // softened a touch first, so the scamp's printed grain in the sky bands doesn't snap into dark speckle
  const src = canvas(); src.g.filter = `blur(${C.soft * K / 2}px)`; cover(src.g, sc, { x: 0, y: 0, w: W, h: H }, { fy: 1 }); src.g.filter = 'none';
  snapPalette(src, { x: 0, y: 0, w: W, h: H }, C.drawCols, C.remap || {});
  // the line work from the unsoftened drawing, so strings and outlines stay crisp black
  const sharp = canvas(); cover(sharp.g, sc, { x: 0, y: 0, w: W, h: H }, { fy: 1 });
  {
    const a = sharp.g.getImageData(0, 0, sharp.width, sharp.height), b = src.g.getImageData(0, 0, src.width, src.height), ad = a.data, bd = b.data;
    for (let p = 0; p < ad.length; p += 4) if (0.2126 * ad[p] + 0.7152 * ad[p + 1] + 0.0722 * ad[p + 2] < C.lineLum && ad[p + 2] < 45) { bd[p] = bd[p + 1] = bd[p + 2] = 0; }
    src.g.putImageData(b, 0, 0);
  }
  draw(g, src); snap('place-illustration', out);

  // the bunch as pixels: the whole band above the row-C.band line of the 32 grid (top edge bled) cut into cells cw x ch,
  // each the commonest colour in it (the black line work left out), so sky cells stay sky and the bunch steps out
  const sd = src.g.getImageData(0, 0, src.width, src.height).data;
  const mosaic = (cw, ch) => {
    const m = canvas();
    for (let r = 0; r < C.band; r += ch) for (let c = 0; c < 32; c += cw) {
      const cell = g32(c, r, Math.min(cw, 32 - c), Math.min(ch, C.band - r));
      if (r === 0) { cell.h += cell.y; cell.y = 0; }
      if (c === 0) { cell.w += cell.x; cell.x = 0; }
      if (c + cw >= 32) cell.w = W - cell.x;
      const cnt = {};
      for (let y = Math.round(cell.y * K); y < Math.round((cell.y + cell.h) * K); y += 2) for (let x = Math.round(cell.x * K); x < Math.round((cell.x + cell.w) * K); x += 2) {
        const q = (y * src.width + x) * 4, k = (sd[q] << 16) | (sd[q + 1] << 8) | sd[q + 2]; cnt[k] = (cnt[k] || 0) + 1;
      }
      const top = Object.entries(cnt).filter(([k]) => +k !== 0).sort((a, b) => b[1] - a[1])[0][0];
      m.g.fillStyle = '#' + (+top).toString(16).padStart(6, '0'); m.g.fillRect(cell.x, cell.y, cell.w, cell.h);
    }
    return m;
  };
  if (CAPTURE) {
    for (const [i, [cw, ch]] of [[1, 1], [2, 2], [8, 9], [4, 3]].entries()) { const p = canvas(); draw(p.g, out); draw(p.g, mosaic(cw, ch)); snap(`step-pixel-${i + 1}`, p); }
  }
  const mos = mosaic(C.cell[0], C.cell[1]);
  draw(g, mos);
  snap('step-pixel-5', out);

  // the headline: one tight block on the bottom margin, ranged left, LEARNS TO FLY edge to edge
  const HS = inkSafe(C.lines, { font: D, weight: 400, size: 120, gap: 10, minGap: 5, word: 0.26 }, W - 2 * M, { preset: 'letterpress', wear: 0.07, spread: 0.15, finish: C.finish });
  const L = HS.lines, base = (t) => t.base - t.box.y;
  const pitch = interlockPitch(L[0], 'L', L[1], 'L', 12);
  const head = canvas(), R = [];
  R[1] = place(head, L[1], { left: M, bottom: H - M });
  R[0] = place(head, L[0], { left: M, top: R[1].y + base(L[1]) - pitch - base(L[0]) });
  console.log('size', L[0].o.size, 'head top', Math.round(R[0].y), 'pitch', Math.round(pitch));

  // small type (Ben, 14 Dec: the subline needs its context, Round 43): the brief's first subline (what happened) and
  // then the second, two five-line blocks beside A HOUSE in the brief's order (four lines don't fit the space), first caps on its cap line; the furniture in the
  // top-left corner on the top margin, on the flat sky cell of the pixel band
  const t = { font: T, size: 16, weight: 400, lead: 0.9, color: C.text };
  const fx = M + Math.ceil((R[0].x + R[0].w + 28 - M) / GX32) * GX32;
  const sub = balance(C.subline, { ...t, minW: 120, maxW: 172, lines: [5, 5], strict: true });
  const s0 = balance(C.subline0, { ...t, minW: 150, maxW: Math.min(240, W - M - sub.w - 28 - GX32 - fx), lines: [5, 5], strict: true });
  // both blocks ranged left (Ben, 14 Dec, on 3A): the second from the first 32-grid column clear of the first
  const r0 = block(g, s0.lines, fx, R[0].y, t);
  const x1 = M + Math.ceil((fx + s0.w + 28 - M) / GX32) * GX32;
  const sr = block(g, sub.lines, x1, R[0].y, t);
  if (sr.x + sr.w > W - M) console.log('WARN subline past the margin', Math.round(sr.x + sr.w));
  // on its own layer, laid on after printAll (as 070 did), so its soft edge over the pale cell isn't snapped into a
  // ring of other palette colours; the reel's snap shows it in place
  const furnL = canvas(); block(furnL.g, C.furniture, M, M, { ...t, color: C.furn });
  console.log('small', JSON.stringify(s0.lines), JSON.stringify(sub.lines), 'gap', Math.round(sr.x - r0.x - r0.w), 'fx', Math.round(fx), 'headR', Math.round(R[0].x + R[0].w), 'subw', sub.w);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, furnL); snap('text-small', p); }

  snapLines(tint(head, C.type), R);
  inkTrials(out, (gg, k) => { printAll(gg, C, { seed: 7333, bg: C.ground, wear: 0.12 * k, spread: Math.min(0.85, 0.3 * k) }); draw(gg, furnL); printHead(gg, head, C.type, C.finish, { bg: C.ground, seed: 7334, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) }); });
  printAll(g, C, { seed: 7333, bg: C.ground });
  draw(g, furnL);
  printHead(g, head, C.type, C.finish, { bg: C.ground, seed: 7334, wear: HS.ink.wear, spread: HS.ink.spread });
  snap('printed', out);
  stock(g, C.stock, 7335);
  snap('final', out);
  return out;
};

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
