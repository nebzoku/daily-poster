// Re-set 3 Dec (Ben: tacked-on qualifiers like "loudly found" read as a newspaper headline; STYLE Round 50): the headline
// is now SUPER / PASSIVE // BLACK / HOLE, Muse's Supermassive Black Hole bent to the story (Gaia's finds are dormant,
// passive holes), two words in each block, PASSIVE edge to edge, the ring's hole in the gap between them. The colourways
// pass words and split; the notes below describe the first setting.
// No. 062 · Concept 1 · "QUIET / BLACK / HOLES // LOUDLY / FOUND" · Apfel Grotezk Fett, all caps, the stretched one
// word per line in its TOP AND BOTTOM form (Round 46): QUIET / BLACK / HOLES a block on the top margin, LOUDLY / FOUND a
// block on the bottom margin, ranged left, LOUDLY edge to edge, lines close (about 10% leading). The ring owns the gap
// between the blocks; the small type sits in that gap either side of it.
// Story: ESA's Gaia telescope, a trillion observations in, has found dozens of dormant black holes, the nearest yet.
// Everyday thing: a dark hole in the night sky, a ring of light round it.
// Visual idea: the hole you can't see, found by what's round it. The Met's 1885 photograph of the Lyra ring nebula,
//   thresholded into two inks and set so its dark annulus, the hole, sits exactly in the open gap between the two blocks
//   of type; the outer ring runs behind the words and the type flips colour where it crosses (it reads on both). The
//   small bright knot at the very centre of the hole is the one magenta mark: the thing found.
//   Object + subject = story: a ring of light + the dark at its centre = a quiet black hole, loudly found.
// Image: image-05 (Nébuleuse de la Lyre, ca. 1885, The Met), thresholded in two levels; no drawn shapes.
// Finish and paper: screen on rough: a heavy, flat screenprint, the ink sitting on a toothy sheet, loud like the type.
// Arrangement: stretched top and bottom (yesterday's 061 c1 was the centred stretch, 060's the alternating one).
// Mood check: dark and calm round a bright discovery; the ring stays luminous, not sinister.
window.POSTER = async () => {
  const C = __CW__;
  seed(6201);
  const D = 'Apfel Grotezk', T = 'EB Garamond';
  await fonts([`700 100px "${D}"`, `500 16px "${T}"`]);
  const lyra = await media('media/2026-12-03/image-05-2160.jpg');
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the headline first (the image is placed into its gap): one word per line, one size, LOUDLY edge to edge
  const words = C.words || ['QUIET', 'BLACK', 'HOLES', 'LOUDLY', 'FOUND'], split = C.split || 3;   // lines in the top block
  const HS = inkSafe(words, { font: D, weight: 700, size: 240, gap: 10, minGap: 6, word: 0.25 }, W - 2 * M, { preset: 'screen', wear: 0.1, spread: 0.2 });
  // Ben, 3 Dec: the size comes from inkSafe (the widest line fitted at gap 10, snapped to 8); the tracking from C.track below
  let Ls = HS.lines;
  let ink = HS.ink;
  if (C.ranged) {
    // Ben, 3 Dec: ranged left (the widest line need not reach the right margin), ONE tracking across every line, then
    // pair kerns judged by eye at full size on the real print (C.kerns, per word: { index: thousandths }); pairGaps logs
    // each pair's nearest distance / mean open gap to check against
    const o2 = { ...HS.o, size: HS.size, gap: C.track ?? HS.gap, minGap: C.minGap ?? 6 };
    Ls = words.map((wd) => setOptical(wd, { ...o2, kern: C.kerns?.[wd] || {} }));
    Ls.forEach((t) => console.log(t.text, Math.round(t.box.w), '|', pairGaps(t)));
  }
  const base = (q) => q.base - q.box.y;
  const capH = Math.min(...Ls.map((q) => base(q))), pitch = Math.round(capH * 1.1);   // BLACK: no descender, its ink is the cap height
  const head = canvas(), R = [];
  // top block: first cap height on the top margin, baselines a pitch apart
  for (let i = 0; i < split; i++) R.push(place(head, Ls[i], { left: M, top: M + capH + i * pitch - base(Ls[i]) }));
  // bottom block: the last line's ink on the bottom margin, the lines above a pitch apart
  const n = Ls.length, bL = H - M - (Ls[n - 1].box.h - base(Ls[n - 1]));
  for (let i = split; i < n; i++) R.push(place(head, Ls[i], { left: M, top: bL - (n - 1 - i) * pitch - base(Ls[i]) }));
  const gTop = R[split - 1].y + R[split - 1].h, gBot = R[split].y, gapC = (gTop + gBot) / 2;

  // the photograph, scaled so the outer ring is about 4.5 columns across, its centre (image 1160, 1440) in the gap
  const s = C.scale, ix = 1160, iy = 1440, iw = 2160, ih = 2961;
  const crop = [(ix - (W / 2) / s) / iw, (iy - gapC / s) / ih, (W / s) / iw, (H / s) / ih];
  const src = canvas(); cover(src.g, lyra, { x: 0, y: 0, w: W, h: H }, { crop });
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, src); snap('place-photo', p); }
  const L = levels(src, 0.02, 0.995);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, tone(L, [C.bg, C.halo, C.ring])); snap('step-thr-1', p); }
  // the bright star below the ring (image 0.524, 0.764) sits right behind BLACK's A and C: left out, so it can't read as a smudge
  const starOut = circleMask((0.524 * iw - crop[0] * iw) * s, (0.764 * ih - crop[1] * ih) * s, 70 * s);
  // Ben, 3 Dec: a lone field star that touches a letter reads as a defect up close, so any star (a speck of the threshold
  // outside the ring) that comes within a few px of the headline is dropped whole; never a clearing cut round the type
  const ringC = circleMask(W / 2, gapC, 560 * s), nearHead = alphaThr(blurred(head, 8), 0.04);
  const dropTouching = (m) => {
    const w = m.width, h = m.height, md = m.getContext('2d').getImageData(0, 0, w, h), d = md.data;
    const rd = ringC.getContext('2d').getImageData(0, 0, w, h).data, nd = nearHead.getContext('2d').getImageData(0, 0, w, h).data, seen = new Uint8Array(w * h);
    for (let i = 0; i < w * h; i++) {
      if (seen[i] || d[i * 4 + 3] < 8) continue;
      const st = [i], comp = []; seen[i] = 1; let touch = false, inRing = false;
      while (st.length) { const q = st.pop(); comp.push(q); if (nd[q * 4 + 3] > 0) touch = true; if (rd[q * 4 + 3] > 0) inRing = true; const x = q % w;
        for (const r of [q - 1, q + 1, q - w, q + w]) { if (r < 0 || r >= w * h || seen[r] || d[r * 4 + 3] < 8) continue; if ((r === q - 1 && x === 0) || (r === q + 1 && x === w - 1)) continue; seen[r] = 1; st.push(r); } }
      if (touch && !inRing) for (const q of comp) d[q * 4 + 3] = 0;
    }
    m.getContext('2d').putImageData(md, 0, 0); return m;
  };
  const halo = dropTouching(cut(lumMask(L, C.t1, { blur: 1.2 }), starOut)), core = dropTouching(cut(lumMask(L, C.t2, { blur: 0.8 }), starOut));
  // the bright knot at the centre of the hole: the magenta focal point
  const knot = inter(lumMask(L, C.t1, { blur: 2 }), circleMask(W / 2, gapC, 80 * s));   // its own photographed edge
  const layer = canvas();
  draw(layer.g, tint(cut(halo, knot), C.halo));
  draw(layer.g, tint(cut(core, knot), C.ring));
  draw(g, layer);
  snap('step-thr-2', out);
  draw(g, tint(knot, C.hl));
  snap('place-knot', out);
  const ringM = cut(inter(alphaThr(blurred(core, 18), 0.5), ringC), knot);   // the type flips only over the ring's solid bright body (smoothed); over the speckled halo it stays pale on top

  // the small type in the gap: furniture on the left margin, the subline ranged right, both clear of the ring's ink,
  // first caps on one line, the gap above and below them matched
  const t = { font: T, size: 16, weight: 500, lead: 0.9, color: C.text };
  const furn = ['(Daily Poster)', '(No. 062)', '(Thursday 3 December)', '(The Guardian)'];
  const sub = balance(C.subline || 'The European Space Agency mission has found the nearest black hole to Earth, with more discoveries to come.', { ...t, minW: COL * 1.4, maxW: COL * 2.2, lines: [4, 4], strict: true });
  const bh = 16 * 0.9 * 3 + 11;
  const at = Math.round(gapC - bh / 2);
  const sm = canvas();
  if (C.corners) {
    // Ben, 3 Dec: the ring now bleeds into the type and fills the gap, so the small type moves to the clean corners:
    // see below
    // the furniture beside SUPER (first cap on the top margin), the subline beside HOLE (last line on the bottom margin)
    const room = W - M - (R[R.length - 1].x + R[R.length - 1].w) - 48;
    const sub2 = balance(C.subline, { ...t, minW: 160, maxW: Math.min(room, COL * 2.4), lines: [4, 4], strict: true });
    block(sm.g, furn, W - M, M, { ...t, align: 'right' });
    block(sm.g, sub2.lines, W - M, H - M, { ...t, align: 'right', anchor: 'bottom' });
  } else {
    block(sm.g, furn, M, at, t);
    block(sm.g, sub.lines, W - M, at, { ...t, align: 'right' });
  }
  draw(g, sm);
  snap('text-small', out);
  window.__info = { gTop, gBot, at, size: HS.o.size };

  // Ben, 3 Dec: the mask in several colours, following the nebula's own rough edge: each part of a letter takes the
  // colour that reads against what is under it (pale over the ground, C.cross2 over the grey halo, C.cross over the
  // bright body). Unsmoothed, so the letters carry the photograph's edge; C.multi off falls back to the single flip.
  let cross, rest, cross2 = canvas();
  if (C.multi) {
    const bodyM = cut(inter(core, ringC), knot), haloM = cut(cut(inter(halo, ringC), core), knot);
    cross = inter(head, bodyM); cross2 = inter(head, haloM); rest = cut(cut(head, bodyM), haloM);
  } else { cross = inter(head, ringM); rest = cut(head, ringM); }
  snapLines(union(tint(rest, C.type), tint(cross2, C.cross2 || C.type), tint(cross, C.cross)), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 621, wear: 0.2 * k, spread: Math.min(0.85, 0.35 * k) });
    printHead(gg, rest, C.type, C.finish, { bg: C.bg, seed: 622, wear: ink.wear * k, spread: Math.min(0.85, ink.spread * k) });
    printHead(gg, cross, C.cross, C.finish, { bg: C.ring, seed: 623, wear: ink.wear * k, spread: Math.min(0.85, ink.spread * k) });
    if (C.multi) printHead(gg, cross2, C.cross2, C.finish, { bg: C.halo, seed: 625, wear: ink.wear * k, spread: Math.min(0.85, ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 624);
  snap('final', out);
  return out;
};
