// No. 066 · Concept 2 · Combined (style day 5) · "A FORGOTTEN / PALACE WAKES" · Archivo Narrow Bold, all caps.
// Story in one line: a palace nobody could enter for decades has its front door open again.
// Everyday thing: the front door of a grand old house standing open, people climbing the steps to go in.
// Visual idea: the palace is still asleep, the door is awake. Scamp 01 (worm's-eye up the facade) runs full bleed as a
//   tired grey photocopy, the forgotten building; over it, square on the grid, the same drawing in full colour round the
//   open teal door and the two visitors, printed on a card and taped down exactly in register, like a fresh proof pasted
//   over an old one. Photocopy + colour proof in register = the palace waking from its door outwards.
// Image: scamp 01, the boldest perspective of the four (straight up the steps and the facade), and the one whose limbs
//   pass the check; the teal door its one focal point.
// What changed from the last combined concept Ben chose (061 3C): the scamp is full bleed rather than a band, and the
//   stuck-on piece is part of the same drawing (a card in register) instead of a second image; the photocopy is the
//   drawing itself.
// Headline arrangement: one tight block on the top margin in the drawing's plain sky, both lines edge to edge, the
//   image falling below it; small type ranged left under it.
// Finish and paper: screen on rough, scanned: flat, slightly coarse ink, like a poster pulled for the reopening.
// Mood check: hopeful and calm; the grey is dust, not gloom, and the colour starts exactly where people walk in.
window.POSTER = async () => {
  const C = __CW__;
  seed(6621);
  const D = 'Archivo Narrow', T = 'Archivo Narrow';
  await fonts([`700 100px "${D}"`, `500 16px "${T}"`]);
  const sc = await img('/experiments/claude-posters/scamps/2026-12-07/scamp-01.png');
  const out = canvas(), g = out.g;
  const full = { x: 0, y: 0, w: W, h: H };
  g.fillStyle = C.tones[3]; g.fillRect(0, 0, W, H);
  snap('bg', out);
  // the drawing lowered so its plain sky holds the headline and the small type (the sky continued above it)
  const src = canvas(); src.g.fillStyle = C.sky; src.g.fillRect(0, 0, W, H);
  cover(src.g, sc, { x: 0, y: C.top, w: W, h: H - C.top }, { fy: 0 });
  draw(g, src); snap('place-illustration', out);

  // the forgotten palace: the whole drawing as a worn photocopy in four tones
  const tones = C.tones.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
  const copy = (n, grit) => {
    const c = canvas(); draw(c.g, src);
    const id = c.g.getImageData(0, 0, c.width, c.height), d = id.data, w = c.width;
    seed(6622);
    for (let p = 0; p < d.length; p += 4) {
      let l = (0.2126 * d[p] + 0.7152 * d[p + 1] + 0.0722 * d[p + 2]) / 255;
      l = clamp(Math.pow(l, C.gamma) + (rand() - 0.5) * grit);
      const k = Math.min(n - 1, Math.floor(l * n * 0.999)), q = tones[Math.round(k * (tones.length - 1) / (n - 1))];
      d[p] = q[0]; d[p + 1] = q[1]; d[p + 2] = q[2];
    }
    c.g.putImageData(id, 0, 0); return c;
  };
  if (CAPTURE) { const p = canvas(); draw(p.g, copy(2, 0.05)); snap('step-copy-1', p); }
  draw(g, copy(4, 0.09));
  snap('step-copy-2', out);

  // the waking: a card in register over the door and the visitors (cols 2-6, from the row-4 line off the foot),
  // carrying the same drawing in the day's colours, one strip of tape at its top
  const b = { x: M + 2 * COL, y: M + C.wakeRow * ROW, w: 4 * COL, h: H - (M + C.wakeRow * ROW) + 4 };
  const cardM = card(g, b, C.tones[3], 6623);
  snap('place-card', out);
  const col = canvas(); draw(col.g, src); snapPalette(col, b, C.cols, C.remap || {});
  draw(g, inter(col, cardM));
  snap('step-wake-1', out);

  // the headline: one tight block on the top margin, both lines edge to edge (word space opened on the shorter)
  const HS = inkSafe(C.lines, { font: D, weight: 700, size: 200, gap: 14, minGap: 5, word: 0.28 }, W - 2 * M, { preset: 'screen', wear: 0.07, spread: 0.15, finish: C.finish });
  const L = spreadWords(HS.lines, W - 2 * M, { maxShort: 0.2 }), base = (t) => t.base - t.box.y;
  const pitch = interlockPitch(L[0], 'L', L[1], 'L', 14);
  const head = canvas();
  const R = [place(head, L[0], { left: M, top: M })];
  R.push(place(head, L[1], { left: M, top: R[0].y + base(L[0]) + pitch - base(L[1]) }));

  // small type under the block, in the sky either side of the dome: furniture on the left margin, the subline on the
  // right margin, first caps on the first doubled-grid row line at least 24 below the headline's ink
  const t = { font: T, size: 16, weight: 500, lead: 0.9, color: C.text };
  const sub = balance(C.subline, { ...t, minW: 150, maxW: 260, lines: [4, 4], strict: true });
  const yb = R[1].y + R[1].h + 24, row = Math.ceil((yb - M) / ROW2) * ROW2 + M;
  block(g, C.furniture, M, row, t);
  block(g, sub.lines, W - M, row, { ...t, align: 'right' });
  console.log('head bottom', Math.round(R[1].y + R[1].h), 'small row', Math.round(row));
  snap('text-small', out);
  snapLines(tint(head, C.type), R);
  const boxes = [b];
  inkTrials(out, (gg, k) => { printAll(gg, C, { seed: 6624, bg: C.tones[3], boxes, wear: 0.12 * k, spread: Math.min(0.85, 0.3 * k) }); printHead(gg, head, C.type, C.finish, { bg: C.tones[3], seed: 6625, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) }); });
  printAll(g, C, { seed: 6624, bg: C.tones[3], boxes });
  // the tape goes on after the print, like the card it holds
  tape(g, { x: b.x + b.w / 2 - 60, y: b.y - 40, w: 120, h: 84 }, C.tape, 6626);
  snap('place-tape', out);
  printHead(g, head, C.type, C.finish, { bg: C.tones[3], seed: 6627, wear: HS.ink.wear, spread: HS.ink.spread });
  snap('printed', out);
  stock(g, C.stock, 6628);
  scan(g, 6629);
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
