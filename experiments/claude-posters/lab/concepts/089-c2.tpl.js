// No. 089 · Concept 2 · Combined · "Frost / at midnight" · PP Editorial Old Regular, sentence case, one interlocked
//   block on the top margin ranged left, "at midnight" to the right margin (19 px short:
//   opening the word space left a hole, so it stays ranged left, Round 50).
// grid: 64
// Composition: The drawing runs full bleed: a stone cottage kitchen at night in deep green, a stove and its pipe on the
//   left, a frosted window at the vanishing point with one frost-blue paper snowflake on the latch, and an older woman
//   in a red jumper standing in profile, looking out. Frost is growing over the picture from the bottom edge, thickest
//   in the bottom-left corner: there the drawing has turned to solid cells of white and pale, a crust of ice; above it
//   a ragged band where the cells still carry the room's colours, pixelated; then the drawing as drawn. The plain dark
//   ceiling holds "Frost / at midnight" in pale serif on the top margin, "at midnight" edge to edge. The furniture and
//   the second subline sit stacked in the plain wall to the right of the woman's head, ranged left on a column line.
// Story in one line: heavy snow and ice are forecast across Scotland as polar air arrives at the end of the year.
// Everyday thing: frost creeping across a window pane on a cold night, starting from the bottom of the glass.
// Visual idea: we look in through the glass as it freezes: the frost is a crust of cells over the drawing, the picture
//   crystallising from the edge, the woman at her own frosted window not yet reached. Coleridge's title (the brief's
//   headline, borrowed) reads for anyone as the hour and the cold.
// Image: scamp 02 (one-point into the kitchen; it failed the checker only on type space: the woman stands in the right
//   panel, so the headline goes in the plain ceiling instead; hands in pockets, two boots, nothing edited, Round 96).
// Combined, from Ben's last combined picks (073 3A, the band of cells that resolves into the drawing; 081 3B, the
//   drawing as drawn): the band of cells now grows from the bottom edge and turns to ice, rather than standing for a
//   bunch of balloons.
// Type: PP Editorial Old (Pangram Pangram; type-specimens.md, 21 Dec: an organic old-style serif, the lists mark Heavy,
//   Medium Italic, Thin and Regular, samples in sentence case, pairs well with Editorial New, Editorial Sans, Neue
//   Montreal, Fragment; its long flat serifs meet before the stems do, minGap 15): Regular in sentence case, a quiet
//   literary voice for a poem's title; small type Neue Montreal Text Bold (its pairing; Bold on the rough stock, Round 100).
// Finish and paper: pale ink, inked-deboss, pressed into rough paper; the whole sheet through printSheet.
// Mood check: hushed and cold but warm-hearted: a woman at a window at night, not a storm.
window.POSTER = async () => {
  const C = __CW__;
  seed(8921);
  const D = C.font, T = C.small;
  await fonts([`100px "${D}"`, `16px "${T}"`]);
  const sc = await img(C.scamp);
  const out = canvas(), g = out.g;
  g.fillStyle = C.ground; g.fillRect(0, 0, W, H);
  snap('bg', out);

  const src = canvas(); src.g.filter = `blur(${C.soft * K / 2}px)`; cover(src.g, sc, { x: 0, y: 0, w: W, h: H }, { fy: C.fy }); src.g.filter = 'none';
  snapPalette(src, C.cols, C.remap || {});
  const sharp = canvas(); cover(sharp.g, sc, { x: 0, y: 0, w: W, h: H }, { fy: C.fy });
  { const a = sharp.g.getImageData(0, 0, sharp.width, sharp.height), b = src.g.getImageData(0, 0, src.width, src.height), ad = a.data, bd = b.data, L = hexRGB(C.line);
    for (let p = 0; p < ad.length; p += 4) if (0.2126 * ad[p] + 0.7152 * ad[p + 1] + 0.0722 * ad[p + 2] < C.lineLum) { bd[p] = L[0]; bd[p + 1] = L[1]; bd[p + 2] = L[2]; }
    src.g.putImageData(b, 0, 0); }
  draw(g, src); snap('place-illustration', out);

  // the frost: 64 x 64 cells between the margins (the outer ones carried to the paper's edge), each frozen (a pale
  // facet), pixelated (the commonest colour under it) or left as drawn, by how far it is from the bottom edge and the
  // left, with a seeded wobble so the front is ragged
  const sd = src.g.getImageData(0, 0, src.width, src.height).data;
  const N = 64, cw = (W - 2 * M) / N, ch = (H - 2 * M) / N;
  const nz = noise(C.noiseScale), NW = W * K;
  const field = (cx, cy) => {
    const w = nz[Math.min(nz.length - 1, Math.floor(cy * K) * NW + Math.floor(cx * K))] - 0.5;
    return (1 - cy / H) * C.fy2 + (cx / W) * C.fx2 + w * C.wob;
  };
  const px2 = (v) => Math.round(v * K) / K;
  const cellRect = (i, j) => { const x0 = px2(M + i * cw), y0 = px2(M + j * ch), r = { x: x0, y: y0, w: px2(M + (i + 1) * cw) - x0, h: px2(M + (j + 1) * ch) - y0 }; if (i === 0) { r.w += r.x; r.x = 0; } if (i === N - 1) r.w = W - r.x; if (j === N - 1) r.h = H - r.y; if (j === 0) { r.h += r.y; r.y = 0; } return r; };
  const commonest = (r) => {
    const cnt = {};
    for (let y = Math.round(r.y * K); y < Math.round((r.y + r.h) * K); y += 2) for (let x = Math.round(r.x * K); x < Math.round((r.x + r.w) * K); x += 2) {
      const q = (y * src.width + x) * 4, k = (sd[q] << 16) | (sd[q + 1] << 8) | sd[q + 2]; if (k !== 0) cnt[k] = (cnt[k] || 0) + 1;
    }
    const e = Object.entries(cnt).sort((a, b) => b[1] - a[1])[0]; return e ? '#' + (+e[0]).toString(16).padStart(6, '0') : C.ground;
  };
  const ice = C.ice;
  const frost = (fz, px) => {
    const m = canvas(); seed(8925);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const r = cellRect(i, j), v = field(r.x + r.w / 2, r.y + r.h / 2);
      if (v < fz) { m.g.fillStyle = ice[Math.floor(rand() * ice.length)]; m.g.fillRect(r.x, r.y, r.w, r.h); }
      else if (v < px) { m.g.fillStyle = commonest(r); m.g.fillRect(r.x, r.y, r.w, r.h); }
    }
    return m;
  };
  if (CAPTURE) {
    for (const [k, [fz, px]] of [[0, C.fz * 0.4], [C.fz * 0.4, C.px * 0.7], [C.fz * 0.75, C.px * 0.9]].entries()) { const p = canvas(); draw(p.g, out); draw(p.g, frost(fz, px)); snap(`step-frost-${k + 1}`, p); }
  }
  draw(g, frost(C.fz, C.px));
  snap(`step-frost-4`, out);

  // the headline: one block on the top margin, ranged left, "at midnight" edge to edge, interlocked
  const HS = inkSafe(C.lines, { font: D, weight: 400, size: 200, gap: C.gap, minGap: C.minGap, word: 0.24, space: C.space }, W - 2 * M, { preset: 'letterpress', wear: 0.08, spread: 0.16, finish: C.finish });
  const L = HS.lines.slice(), base = (t) => t.base - t.box.y;
  // Ben, 30 Dec: F and r in Frost kerned together by hand (the F's arm leaves a hole over the r's shoulder)
  if (C.kern0) L[0] = setOptical(L[0].text, { ...L[0].o, kern: C.kern0 });
  const capH = setOptical('F', { ...L[0].o }).box.h;
  const head = canvas(), R = [];
  R[0] = place(head, L[0], { left: M, top: M + capH - base(L[0]) });
  const pitch = interlockPitch(L[0], 'L', L[1], 'L', C.lineGap);
  const b0 = R[0].y + base(L[0]);
  R[1] = place(head, L[1], { left: M, top: b0 + pitch - base(L[1]) });
  console.log('size', L[0].o.size, 'pitch', Math.round(pitch), 'R', JSON.stringify(R.map((r) => [r.x, r.y, r.w, r.h].map(Math.round))));

  // small type: the furniture and the second subline side by side in the plain ceiling right of "Frost", first caps on
  // the top margin, five lines each, the subline ranged right on the right margin
  const t = { font: T, size: 16, weight: 400, lead: 1.0, color: C.text };
  const sub = balance(C.subline, { ...t, minW: 180, maxW: 280, lines: [5, 5], strict: true });
  const small = canvas(), x0 = M + C.smallCol * COL;
  const r0 = block(small.g, C.furniture, x0, M, t);
  const r1 = block(small.g, sub.lines, W - M, M, { ...t, align: 'right' });
  console.log('small', JSON.stringify(sub.lines), 'gap', Math.round(r1.x - r0.x - r0.w), 'from Frost', Math.round(r0.x - R[0].x - R[0].w), 'above line 2', Math.round(R[1].y - r0.y - r0.h));
  draw(g, small);
  snap('text-small', out);

  snapLines(tint(head, C.type), R);
  inkTrials(out, (gg, k) => { printSheet(gg, C, { seed: 8922, bg: C.ground, wear: 0.18 * k, spread: Math.min(0.85, 0.45 * k), calm: C.calm }); printHead(gg, head, C.type, C.finish, { bg: C.ground, seed: 8923, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) }); });
  printSheet(g, C, { seed: 8922, bg: C.ground, calm: C.calm });
  printHead(g, head, C.type, C.finish, { bg: C.ground, seed: 8923, wear: HS.ink.wear, spread: HS.ink.spread });
  snap('printed', out);
  // C.hand (Ben, 30 Dec): a few lines of real 1840 handwriting (Fox Talbot's letter, the Met, CC0) in pen on the frost, bottom
  // left, laid on after the print like the tape
  if (C.hand) { const hi = await media(C.hand.src); handwriting(g, hi, { x: C.hand.at[0], y: C.hand.at[1], w: C.hand.at[2], h: C.hand.at[3] }, { rot: C.hand.rot * Math.PI / 180, colour: C.hand.colour, thr: C.hand.thr ?? 0.14, ...(C.hand.crop ? { crop: C.hand.crop } : {}) }); }
  // one strip of masking tape over an edge, on a grid line, clear of the type (Ben, 30 Dec: tape on every concept, Rounds 23 and 24)
  if (C.tape) { const [tx0, edge, len] = C.tape; tape(g, edge === 'right' ? { x: W - len + 20, y: tx0 - TAPE_W / 2, w: len, h: TAPE_W } : { x: tx0 - TAPE_W / 2, y: edge === 'top' ? -20 : H - len + 20, w: TAPE_W, h: len }, C.tapeCol, 8999); snap('place-tape', out); }
  stock(g, C.stock, 8924);
  crease(g);   // the folds (Ben, 30 Dec: on every concept, Rounds 90 and 97)
  snap('final', out);
  return out;
};

function hexRGB(h) { return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); }
function snapPalette(c, cols, remap) {
  const P = cols.map(hexRGB), to = cols.map((h, i) => (remap[h] ? hexRGB(remap[h]) : P[i]));
  const id = c.g.getImageData(0, 0, c.width, c.height), d = id.data;
  for (let p = 0; p < d.length; p += 4) {
    if (!d[p + 3]) continue;
    let bi = 0, bd = 1e9;
    for (let i = 0; i < P.length; i++) { const q = P[i], v = (d[p] - q[0]) ** 2 + (d[p + 1] - q[1]) ** 2 + (d[p + 2] - q[2]) ** 2; if (v < bd) { bd = v; bi = i; } }
    d[p] = to[bi][0]; d[p + 1] = to[bi][1]; d[p + 2] = to[bi][2];
  }
  c.g.putImageData(id, 0, 0);
}
