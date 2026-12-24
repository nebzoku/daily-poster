// No. 083 · Concept 3 · "Ninety-four / billion letters // of mistletoe" · MIX: grid 32 + classic · PP Supply Sans Bold,
//   sentence case, the last word in UnifrakturMaguntia
// grid: 32
// Composition: An off-white sheet with a 64 x 64 grid running between the margins. The middle of the sheet is a genome
//   printout: in every grid cell where the brief's photograph has mistletoe, one letter, A, C, G or T, in the holly red,
//   so the clumps of mistletoe in the tree come back as dense red masses of letters, and wherever a pale branch crosses
//   them the letters stop, so the tree is drawn by the gaps. One letter is frost blue. The headline runs over it in
//   black: Ninety-four / billion letters on the top margin, ranged left, billion letters edge to edge, and of mistletoe on
//   the bottom margin, ranged right, where mistletoe alone is set in blackletter on the same baseline, sized so its
//   x-height matches the o of 'of' (Ben, 24 Dec: match faces by x-height, not point size).
//   The furniture and the two sublines sit on clean paper at the bottom left on 32-grid lines. About a third of the
//   sheet stays bare paper round the mass.
// Story in one line: European mistletoe holds the record for the largest genome ever assembled: about 94 billion DNA
//   letters, thirty times a human's.
// Everyday thing: the round green clumps of mistletoe you see in bare winter trees (and the code printout everyone
//   pictures when they hear "genome").
// Visual idea (the mistletoe in the tree + its own letters = the story): the plant is literally made of its letters.
// Image: design-01 (mistletoe growing in bare branches, Unsplash, James Wainscoat): the clearest picture of the clumps
//   as they grow; separated by colour (green clumps, pale branches, blue sky), never shown as a photo. The letters are a
//   random A, C, G, T field (seeded), not the real sequence. Festive asset: the white paper texture
//   (festive/textures/textures-01.jpg) as the sheet's own paper, laid as luminance under everything.
// Mix pairing: grid 32 (the stepped mosaic through the headline, on the 64 x 64 grid, Round 106) + classic (data-driven
//   type: the picture set as characters, Round 7's ASCII move).
// Moodboard move: digest 2026-w52, Typography, "The last word in another voice" (AREA 17 for Spellbook): a big
//   sentence-case sans with only its final word in blackletter, the same size, on the same baseline. Here the brief's
//   own blackletter, UnifrakturMaguntia, takes mistletoe: the old herbal's name for the plant, in the old herbal's hand.
//   Changed from the source: black on paper, not off-white on charcoal; the blackletter is ink, not lit metal; the
//   letters field is ours.
// Type: PP Supply Sans Bold (Pangram Pangram; type-specimens.md, 14 Dec: samples sentence case, "looks tight"), so
//   sentence case, tight; blackletter is never all caps (Round 49), so mistletoe is lowercase. Small type and the letter
//   field in PP Supply Mono (the family's mono: a sequencer's printout).
// Finish and paper: letterpress on smooth: a crisp specimen-sheet print; different from c1 (stamp, rough) and c2
//   (screen, uncoated) and from yesterday's c3 (screen, newsprint).
// Headline arrangement: split top and bottom, the top block ranged left on the top margin, the bottom line ranged right
//   on the bottom margin.
// Mood check: curious and a bit nerdy, festive through the red and the blackletter; not clinical.
window.POSTER = async () => {
  const C = __CW__;
  const D = 'PPSupplySans-Bold', B = 'UnifrakturMaguntia', T = 'PPSupplyMono-Regular', L = 'PPSupplyMono-Medium', N = 8331;
  await fonts([`400 100px "${D}"`, `400 100px "${B}"`, `400 16px "${T}"`, `400 24px "${L}"`]);
  const ph = await media('media/2026-12-24/design-01-2160.jpg');
  const paper = await img('/experiments/claude-posters/festive/textures/textures-01.jpg');
  seed(N);
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the mask: design-01 placed so its clumps fill the measure (C.cropX, C.cropW), its foot just above the bottom line, sampled per 64-grid cell
  const s = (W - 2 * M) / (2160 * C.cropW), pw = 2160 * s, phh = 1440 * s, px0 = M - 2160 * C.cropX * s, py0 = C.photoBottom - phh;
  const pc = canvas(); pc.g.drawImage(ph, px0, py0, pw, phh);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, pc); snap('place-photo', p); }
  const WK = W * K, HK = H * K, d = pc.g.getImageData(0, 0, WK, HK).data;
  const gm = canvas(), gmid = gm.g.createImageData(WK, HK), pm = new Uint8Array(WK * HK);
  for (let q = 0; q < WK * HK; q++) {
    const r = d[q * 4] / 255, gg = d[q * 4 + 1] / 255, b = d[q * 4 + 2] / 255, a = d[q * 4 + 3];
    if (!a) continue;
    const mx = Math.max(r, gg, b), mn = Math.min(r, gg, b), sat = (mx - mn) / (mx + 1e-6), dd = mx - mn + 1e-6;
    const hue = (mx === r ? ((gg - b) / dd + 6) % 6 : mx === gg ? (b - r) / dd + 2 : (r - gg) / dd + 4) * 60;
    if (hue > 45 && hue < 150 && sat > 0.25 && mx > 0.2) { gmid.data[q * 4] = gmid.data[q * 4 + 1] = gmid.data[q * 4 + 2] = gmid.data[q * 4 + 3] = 255; }
    if (sat < 0.22 && mx > 0.55) pm[q] = 1;
  }
  gm.g.putImageData(gmid, 0, 0);
  const gb = canvas(); gb.g.filter = `blur(${C.blur}px)`; gb.g.drawImage(gm, 0, 0, W, H); gb.g.filter = 'none';
  const gbd = gb.g.getImageData(0, 0, WK, HK).data;
  const NX = 64, NY = 64, cw = (W - 2 * M) / NX, ch = (H - 2 * M) / NY;
  const cells = [];
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
    const x0 = Math.round((M + i * cw) * K), y0 = Math.round((M + j * ch) * K), x1 = Math.round((M + (i + 1) * cw) * K), y1 = Math.round((M + (j + 1) * ch) * K);
    let gsum = 0, ps = 0, n = 0;
    for (let y = y0; y < y1; y += 2) for (let x = x0; x < x1; x += 2) { const q = y * WK + x; gsum += gbd[q * 4 + 3] / 255; ps += pm[q]; n++; }
    if (gsum / n > C.thr && ps / n < C.branch) cells.push([i, j]);
  }
  if (CAPTURE) { const p = canvas(); draw(p.g, out); p.g.fillStyle = C.ink; for (const [i, j] of cells) p.g.fillRect(M + i * cw, M + j * ch, cw, ch); snap('step-cells-1', p); }

  // the headline: Ninety-four / billion letters on the top margin, ranged left; of mistletoe on the bottom margin,
  // ranged right, mistletoe in the blackletter at the same size, on the same baseline
  const HS = inkSafe(['Ninety-four', 'billion letters'], { font: D, weight: 400, size: 200, gap: C.gap ?? 16, minGap: 7, word: 0.24 }, W - 2 * M, { finish: C.finish });
  const size = HS.size, head = canvas();
  const Rt = pinInterlock(head, HS.lines, ['L', 'L'], 2, 6);
  const of = setOptical('of', { font: D, size, weight: 400, gap: HS.o.gap, minGap: HS.o.minGap ?? 7 });
  // Ben, 24 Dec: a word in another face is matched by x-height, not point size: measure the o of 'of' in Supply and
  // the o of the blackletter, and size mistletoe so its o is the same height, so both words read as one size
  // (the blackletter's o sits lower than its other letters, so its x-height is read from the m, whose diamond tops are
  // what the eye lines up with Supply's o; checked on the print: both 149 px at 1:1)
  const oH = (f, ch) => {   // the glyph's body height in ink: rows at least a third as full as its fullest row (no spurs)
    const c = document.createElement('canvas'); c.width = 600; c.height = 600; const t = c.getContext('2d');
    t.font = f; t.fillStyle = '#000'; t.fillText(ch, 100, 450); const d = t.getImageData(0, 0, 600, 600).data, n = [];
    for (let y = 0; y < 600; y++) { let k = 0; for (let x = 0; x < 600; x++) if (d[(y * 600 + x) * 4 + 3] > 128) k++; n.push(k); }
    const mx = Math.max(...n), ys = n.map((k, y) => (k >= mx / 3 ? y : -1)).filter((y) => y >= 0); return ys[ys.length - 1] - ys[0] + 1; };
  const bsize = Math.round(size * oH(`400 200px "${D}"`, 'o') / oH(`400 200px "${B}"`, 'n'));
  const mi = setOptical('mistletoe', { font: B, size: bsize, weight: 400, gap: C.bgap, minGap: 4, word: 0.24 });
  console.log(`x-height match: Supply ${size}px, blackletter ${bsize}px`);
  const desc = Math.max(of.box.h - (of.base - of.box.y), mi.box.h - (mi.base - mi.box.y));
  const bl = H - M - desc;   // the shared baseline: the lower ink of either word on the bottom margin
  const Rm = place(head, mi, { right: W - M, top: bl - (mi.base - mi.box.y) });
  const Ro = place(head, of, { right: Rm.x - size * 0.24, top: bl - (of.base - of.box.y) });
  const R = [...Rt, Ro, Rm];

  // the letters: one per cell, Supply Mono Medium, on the cell's baseline, centred in it
  const lt = canvas(), hlm = canvas(), ACGT = 'ACGT';
  lt.g.font = `400 ${C.lsize}px "${L}"`; lt.g.textAlign = 'center'; lt.g.fillStyle = '#fff';
  hlm.g.font = lt.g.font; hlm.g.textAlign = 'center'; hlm.g.fillStyle = '#fff';
  const capH = lt.g.measureText('H').actualBoundingBoxAscent;
  // the frost letter: the cell nearest the sheet's centre
  const hlCell = cells.reduce((a, c) => (Math.hypot(M + (c[0] + 0.5) * cw - W / 2, M + (c[1] + 0.5) * ch - H / 2) < Math.hypot(M + (a[0] + 0.5) * cw - W / 2, M + (a[1] + 0.5) * ch - H / 2) ? c : a), cells[0]);
  // no letter within 10 px of the headline's ink: the field stops short of the words
  const hd = head.g.getImageData(0, 0, WK, HK).data, nearHead = (i, j) => {
    const x0 = Math.max(0, Math.round((M + i * cw - 10) * K)), x1 = Math.min(WK, Math.round((M + (i + 1) * cw + 10) * K)), y0 = Math.max(0, Math.round((M + j * ch - 10) * K)), y1 = Math.min(HK, Math.round((M + (j + 1) * ch + 10) * K));
    for (let y = y0; y < y1; y += 2) for (let x = x0; x < x1; x += 2) if (hd[(y * WK + x) * 4 + 3] > 40) return true; return false; };
  for (let n = cells.length - 1; n >= 0; n--) if (nearHead(...cells[n])) cells.splice(n, 1);
  for (const [i, j] of cells) {
    const ch0 = ACGT[Math.floor(rand() * 4)], x = M + (i + 0.5) * cw, y = M + j * ch + (ch + capH) / 2;
    ((i === hlCell[0] && j === hlCell[1]) ? hlm : lt).g.fillText(ch0, x, y);
  }
  draw(g, tint(lt, C.ink));
  draw(g, tint(hlm, C.hl));
  snap('place-letters', out);

  // small type: subline 1 (it says what happened, so it reads cold) on clean paper at the bottom left, last baseline on
  // the bottom margin with the headline's, ink edge on the margin
  const tx = { font: T, size: 16, weight: 400, lead: 1.15 };
  const furn = ['(Daily Poster)', '(No. 083)', '(Thursday 24 December)', '(The Guardian)', '(Day 1 of 12)'];
  const s1 = balance(C.sublines[0], { ...tx, minW: 150, maxW: 214, lines: [5, 5], strict: true });
  const s2 = balance(C.sublines[1], { ...tx, minW: 150, maxW: 214, lines: [5, 5], strict: true });
  const sm = canvas(), yb = H - M;
  // the furniture top right, in the space Ninety-four leaves, ranged right, first cap on the top margin
  const fb = block(sm.g, furn, W - M, M, { ...tx, align: 'right' });
  const b1 = block(sm.g, s1.lines, M + GX32 * C.s1Col, yb, { ...tx, anchor: 'bottom' });
  // subline 2 dropped (24 Dec): with mistletoe sized up to match the x-height, it ended 17 px from 'of'; subline 1
  // reads cold on its own
  const b2 = null;
  draw(g, tint(sm, C.text));
  snap('text-small', out);
  snapLines(tint(head, C.type), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 8332, wear: 0.3 * k, spread: Math.min(0.85, 0.4 * k) });
    printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: 8333, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 8334);
  // the festive paper (textures-01) laid over the finished sheet as light and shade only, so no colour is added
  { const p = canvas(); cover(p.g, paper, { x: 0, y: 0, w: W, h: H }); draw(g, levels(p, 0.6, 1), 'soft-light', C.paperAmt ?? 0.5); }
  snap('final', out);
  window.__info = { size, gap: HS.o.gap, R, fb, b1, b2, cells: cells.length, s1: s1.lines, s2: s2.lines };
  return out;
};
