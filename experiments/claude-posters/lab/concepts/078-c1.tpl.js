// No. 078 · Concept 1 · "Small enough / to miss" · PP Monument Condensed Black, sentence case · illustrated (scamp-04)
// Composition: Two walkers stride across the whole sheet seen from the ground, cut off at the chest, a jagged range of
//   yellow-lit peaks behind their knees and a rocky trail running under their boots. The headline sits big on the top
//   margin over their torsos, two tight lines ranged left, the first edge to edge; each letter prints in the dark over
//   the cream sky and the checked coat and flips to the cream where it crosses the black work jacket. Down at the foot,
//   on a flat stone between the grass blades, the only teal thing on the sheet: a tiny shrew they are about to walk past.
//   Furniture and two sublines sit along the bottom margin on tight paper strips, out of the shrew's way.
// Story: a shrew no one had described, living for millennia in Colorado's San Juan mountains, is named by science: the
//   first new US land mammal in 88 years.
// Everyday thing: walking a mountain trail and never noticing the small animal at your feet.
// Visual idea: worm's-eye scale. The people are so big they leave the sheet; the discovery is a speck at their boots.
//   The headline sits where their heads would be, the thing we look at; the shrew, the thing we miss, is the highlight.
// Image: scamp-04 (very low worm's-eye view from the ground), the boldest camera of the day. It failed the checker only
//   on type space (the figures run to the top edge); limbs, hands, feet and skin passed. No faces (cropped at the chin).
// Type: PP Monument Condensed Black (Pangram Pangram; Monument page fetched 19 Dec: five widths, sample sentences in
//   sentence case, pairs with Editorial New, Editorial Old, Fragment, Lettra Mono). The specimen's sentence case wins
//   over the condensed-caps rule (Round 87). Small type in PP Lettra Mono Regular, from its pairing list.
// Finish and paper: riso on rough: flat illustration colour suits riso plates, rough gives the trail grit.
// Arrangement: one block on the top margin, ranged left, over the image (the type taking the colour that reads, Round 50).
// Mood: light and curious, not sinister: warm cream sky, the shrew small and bright.
// Tight fill (Round 68): small type over the busy rocky ground gets one tight strip per line.
window.POSTER = async () => {
  const C = __CW__;
  seed(7001);
  await fonts([`${C.weight} 100px "${C.font}"`, `500 16px "${C.text_font}"`]);
  const sc = await img(C.scamp);
  const out = canvas(), g = out.g;
  g.fillStyle = C.palette[3]; g.fillRect(0, 0, W, H);
  snap('bg', out);
  if (C.inset) {
    // Ben, 3 Dec (style B tests): the copy sits clear above (or below) the drawing, as on the other illustrated posters,
    // not over the figure. The drawing keeps its own flat ground: the sheet is filled with that ground colour, and the
    // drawing is anchored to the far edge (bleeding off it) and scaled down only as far as needed for its content to
    // clear the headline block and small type. No box and no band: it is all the scamp's ground.
    const HS0 = inkSafe(C.lines, { font: C.font, weight: C.weight, size: 200, gap: C.gap ?? (C.caps ? 14 : 20), minGap: 8, word: C.caps ? 0.26 : 0.22 }, W - 2 * M, { preset: 'riso', wear: 0.12, spread: 0.18 });
    const R0 = pinInterlock(canvas(), HS0.lines, C.sides, C.split, C.caps ? 12 : 6), top = C.split > 0;
    const edge = top ? Math.max(...R0.map((r) => r.y + r.h)) + 72 + 40 : Math.min(...R0.map((r) => r.y)) - 72 - 40;
    const sw = sc.naturalWidth || sc.width, sh = sc.naturalHeight || sc.height, t = document.createElement('canvas'); t.width = sw; t.height = sh;
    const tg = t.getContext('2d'); tg.drawImage(sc, 0, 0); const td = tg.getImageData(0, 0, sw, sh).data;
    // the ground: the commonest colour along the edge the copy sits on
    const gy = top ? 2 : sh - 3, cnt = new Map();
    for (let x = 0; x < sw; x += 3) { const q = (gy * sw + x) * 4, k = [td[q], td[q + 1], td[q + 2]].map((v) => v >> 3).join(); cnt.set(k, (cnt.get(k) || 0) + 1); }
    const gk = [...cnt.entries()].sort((a, b) => b[1] - a[1])[0][0].split(',').map((v) => (+v << 3) + 4);
    const busy = (y) => { let n = 0; for (let x = 0; x < sw; x += 2) { const q = (y * sw + x) * 4; if (Math.abs(td[q] - gk[0]) + Math.abs(td[q + 1] - gk[1]) + Math.abs(td[q + 2] - gk[2]) > 60) n++; } return n > sw / 2 * 0.01; };
    let cy = top ? 0 : sh - 1; while (top ? cy < sh - 1 && !busy(cy) : cy > 0 && !busy(cy)) cy += top ? 1 : -1;   // first row of content
    // first slide the drawing (full width) away from the copy, cropping its far edge (a giant shoe or hand bleeding off
    // the sheet is fine); only if that would lose more than a quarter of it, shrink it too (Ben: shrinking alone left a
    // box where the scamp's ground had two tones)
    const scale = W / sw, dh = sh * scale;
    let y0 = (H - dh) / 2, f = 1;
    const cTop = (yy, ff) => yy + cy * scale * ff, cBot = (yy, ff) => yy + (cy + 1) * scale * ff;
    if (top && cTop(y0, 1) < edge) y0 += edge - cTop(y0, 1);
    if (!top && cBot(y0, 1) > edge) y0 -= cBot(y0, 1) - edge;
    const lost = top ? (y0 + dh - H) / dh : -y0 / dh;
    if (lost > 0.25) { f = top ? (H - edge) / ((dh - cy * scale) * 0.75 / (1 - Math.min(0.25, lost)) ) : 1; f = Math.min(1, Math.max(0.6, f)); y0 = top ? edge - cy * scale * f : edge - (cy + 1) * scale * f; }
    C._place = { x: (W - W * f) / 2, y: y0, w: W * f, h: dh * f };
    g.fillStyle = `rgb(${gk.join(',')})`; g.fillRect(0, 0, W, H);
    g.drawImage(sc, C._place.x, C._place.y, C._place.w, C._place.h);
  } else cover(g, sc, { x: 0, y: 0, w: W, h: H });
  // colourways: snap every pixel to the day's colours, then swap palette roles (C.remap: {from: to}, with each colour's
  // tints and shades following it), so B and C are the same drawing in a different arrangement of the palette
  if (C.remap && Object.keys(C.remap).length) {
    const id = g.getImageData(0, 0, W * K, H * K), dd = id.data, hx = C.cols.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
    const to = C.cols.map((h, i) => { const m = C.remap[h]; return m ? [1, 3, 5].map((k) => parseInt(m.slice(k, k + 2), 16)) : hx[i]; });
    for (let p = 0; p < dd.length; p += 4) { let bi = 0, bd = 1e9; for (let i = 0; i < hx.length; i++) { const c = hx[i], v = (dd[p] - c[0]) ** 2 + (dd[p + 1] - c[1]) ** 2 + (dd[p + 2] - c[2]) ** 2; if (v < bd) { bd = v; bi = i; } } [dd[p], dd[p + 1], dd[p + 2]] = to[bi]; }
    g.putImageData(id, 0, 0);
  }
  // Ben, 3 Dec 2026: skin is in the palette, never natural tones. The machine draws it in palette colours; any natural
  // skin that slips through (warm hues, moderate saturation) is mapped onto the palette's tones by its depth (lighter
  // skin to lighter tones, deeper skin to deeper ones, never as dark as the line work), after the colourway swap.
  {
    const sk = canvas(); if (C._place) sk.g.drawImage(sc, C._place.x, C._place.y, C._place.w, C._place.h); else cover(sk.g, sc, { x: 0, y: 0, w: W, h: H });   // the same placement as the drawing
    const sd2 = sk.g.getImageData(0, 0, W * K, H * K).data, id = g.getImageData(0, 0, W * K, H * K), dd = id.data;
    const lum3 = (c) => 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
    const hl3 = C.highlight || (C.cols.length ? C.cols[C.cols.length - 1] : null);
    const ramp = [...new Set(C.cols)].filter((h) => !['#000000', '#FFFFFF'].includes(h.toUpperCase()) && h !== hl3)
      .map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))).filter((c) => lum3(c) > 70).sort((a, b) => lum3(a) - lum3(b));
    const tone = (l) => ramp[Math.min(ramp.length - 1, Math.max(0, Math.round((l - 60) / 170 * (ramp.length - 1))))];   // skin lum ~60..230 → the ramp
    const skin = (r, gg, b) => {
      const mx = Math.max(r, gg, b), mn = Math.min(r, gg, b), v = mx / 255, sat = mx ? (mx - mn) / mx : 0;
      if (mx !== r || sat < 0.18 || sat > 0.72 || v < 0.28) return false;
      const hue = (60 * (gg - b) / (mx - mn) + 360) % 360;   // red is the max here
      return hue >= 8 && hue <= 38;
    };
    if (ramp.length) for (let p = 0; p < dd.length; p += 4) if (skin(sd2[p], sd2[p + 1], sd2[p + 2])) { const c = tone(lum3([sd2[p], sd2[p + 1], sd2[p + 2]])); dd[p] = c[0]; dd[p + 1] = c[1]; dd[p + 2] = c[2]; }
    g.putImageData(id, 0, 0);
  }
  // The line signature (Ben, 3 Dec: the ownable style, option 2): whatever line the image model drew, the poster's line
  // work is ours: the scamp's dark contours are found and reprinted as our worn ink (illo.js wornLines: edges a little
  // rough, the ink faintly mottled, short breaks where the pen lifts, each break filled with the colour beneath).
  if (C.lineSig) {
    const WK = W * K, HK = H * K, id = g.getImageData(0, 0, WK, HK), dd = id.data, N = WK * HK;
    const lineM = canvas(), lm = lineM.g.createImageData(WK, HK), ld = lm.data;
    for (let q = 0; q < N; q++) { const l = 0.2126 * dd[q * 4] + 0.7152 * dd[q * 4 + 1] + 0.0722 * dd[q * 4 + 2]; if (l < 48) { ld[q * 4] = ld[q * 4 + 1] = ld[q * 4 + 2] = 255; ld[q * 4 + 3] = 255; } }
    lineM.g.putImageData(lm, 0, 0);
    // only thin strokes are line work (big black fills, shadows and soles stay): what survives an opening is a fill
    const solid = alphaThr(blurred(alphaThr(blurred(lineM, 3), 0.92), 3), 0.08);
    const lines = cut(lineM, solid), worn = wornLines(lines, C.lineSeed || 7, C.lineAmount ?? 1, { gaps: C.lineGaps ?? 1 });
    // the colour beneath each break: the commonest colour among the nearest non-line pixels in 8 directions
    const lnd = lines.g.getImageData(0, 0, WK, HK).data, wnd = worn.g.getImageData(0, 0, WK, HK).data, orig = new Uint8ClampedArray(dd);
    const isLine = (q) => lnd[q * 4 + 3] >= 40;   // the line mask only (dark fills like navy are not line)
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
    for (let q = 0; q < N; q++) {
      if (lnd[q * 4 + 3] < 128) continue;
      const a = wnd[q * 4 + 3] / 255; if (a > 0.97) continue;
      const x = q % WK, y = (q / WK) | 0, votes = new Map();
      for (const [dx, dy] of dirs) for (let r = 1; r <= 14 * K; r++) {
        const xx = x + dx * r, yy = y + dy * r; if (xx < 0 || yy < 0 || xx >= WK || yy >= HK) break;
        const p2 = yy * WK + xx; if (isLine(p2)) continue;
        const key = (orig[p2 * 4] << 16) | (orig[p2 * 4 + 1] << 8) | orig[p2 * 4 + 2]; votes.set(key, (votes.get(key) || 0) + 1); break;
      }
      if (!votes.size) continue;
      const key = [...votes.entries()].sort((m, n) => n[1] - m[1])[0][0], c = [key >> 16, (key >> 8) & 255, key & 255];
      for (let k = 0; k < 3; k++) dd[q * 4 + k] = c[k] * (1 - a);   // the ink is black: beneath × (1 − ink)
    }
    g.putImageData(id, 0, 0);
  }
  snap('place-illustration', out);
  // ---- 078 c1: the headline over the walkers' torsos, each letter in the ink that reads against what it crosses ----
  await fonts([`400 100px "${C.font}"`, `400 16px "${C.text_font}"`]);
  const RM = (h) => (C.remap && C.remap[h]) || h;                    // the colourway's version of a palette colour
  const dark = RM(C.palette[3]), pale = RM(C.palette[1]);
  // Monument Condensed Black, sentence case (the specimen's case), one size, two lines on the top margin, ranged left,
  // the first line edge to edge
  const HS = inkSafe(C.lines, { font: C.font, weight: 400, size: 200, gap: C.gap ?? 12, minGap: 7, word: 0.24 }, W - 2 * M, { finish: C.finish, preset: C.finish, wear: 0.12, spread: 0.18 });
  const head = canvas(), R = pinInterlock(head, HS.lines, ['L', 'L'], 2, 10);
  // where the drawing under a letter is dark (the black work jacket, its shadows), the letter flips to the pale; elsewhere
  // (sky, the checked coat, the trousers) it is the dark. Cut on the drawing's own edge, read on the drawing softened
  // by 9 px so the coat's checks count as one mid tone and don't speckle the letters (STYLE Round 50: each part of a letter takes the colour that reads)
  const WK = W * K, HK = H * K, od = blurred(out, 9).g.getImageData(0, 0, WK, HK).data, fm = canvas(), fid = fm.g.createImageData(WK, HK), fd = fid.data;
  const Lh = (h) => { const f = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return [1, 3, 5].map((i) => f(parseInt(h.slice(i, i + 2), 16))).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0); };
  const Ld = Lh(dark), Lp = Lh(pale), cr = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  for (let q = 0; q < WK * HK; q++) {
    const f = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    const l = 0.2126 * f(od[q * 4]) + 0.7152 * f(od[q * 4 + 1]) + 0.0722 * f(od[q * 4 + 2]);
    if (cr(l, Lp) > cr(l, Ld) * 1.15) { fd[q * 4] = fd[q * 4 + 1] = fd[q * 4 + 2] = fd[q * 4 + 3] = 255; }
  }
  fm.g.putImageData(fid, 0, 0);
  const flip = alphaThr(blurred(alphaThr(blurred(fm, 2), 0.5), 1.5), 0.5);
  const headPale = inter(head, flip), headDark = cut(head, flip);
  // small type: the furniture and both sublines (subline 3 points back to "the animal", so subline 1 goes in first:
  // Round 85), three blocks on the bottom margin, the same four lines each, on tight paper strips over the busy ground
  // (Round 68: busyBehind measured below)
  const t = { font: C.text_font, size: 16, weight: 400, lead: 1.15, color: dark };
  const s1 = balance(C.subline, { ...t, minW: COL * 2, maxW: COL * 2.9, lines: [4, 4], strict: true }).lines;
  const s3 = balance(C.subline2, { ...t, minW: COL * 2, maxW: COL * 2.9, lines: [4, 4], strict: true }).lines;
  const sm = canvas();
  const rF = block(sm.g, C.furniture, M, H - M, { ...t, anchor: 'bottom' });
  const rS1 = block(sm.g, s1, M + COL * 2, H - M, { ...t, anchor: 'bottom' });
  const rS3 = block(sm.g, s3, W - M, H - M, { ...t, anchor: 'bottom', align: 'right' });
  const busy = Math.max(...[rF, rS1, rS3].map((r) => busyBehind(out, r)));
  console.log('busyBehind small type', busy.toFixed(3));
  // the problem first (Round 47): the type over the untouched drawing, then the strips
  if (CAPTURE) { const pre = canvas(); draw(pre.g, out); draw(pre.g, tint(sm, dark)); snap('text-small', pre); }
  // one strip per line, tight (cap top to just under the baseline, 0.3 em each side), in the palest tint of the pale
  const strips = canvas(); strips.g.fillStyle = '#fff';
  const lineRects = (lines, x, align) => { const c2 = canvas(10, 10).g; c2.font = `400 16px "${C.text_font}"`; c2.letterSpacing = `${TEXT.track * 16 / 1000}px`; const cap = c2.measureText('H').actualBoundingBoxAscent;
    lines.forEach((l, i) => { const m = c2.measureText(l), w = m.actualBoundingBoxRight + m.actualBoundingBoxLeft, b = H - M - (lines.length - 1 - i) * 16 * 1.15; strips.g.fillRect((align === 'right' ? x - w : x) - 5, b - cap - 4, w + 10, cap + 8); }); };
  lineRects(C.furniture, M, 'left'); lineRects(s1, M + COL * 2, 'left'); lineRects(s3, W - M, 'right');
  draw(g, tint(strips, RM(C.strip || '#FAF5E6')));
  draw(g, tint(sm, dark));
  snap('step-shadow-1', out);
  const lay = canvas(); draw(lay.g, tint(headDark, dark)); draw(lay.g, tint(headPale, pale));
  snapLines(lay, R);
  const bg = RM(C.palette[1]);
  const pr = (gg, k) => {
    printAll(gg, { ...C, bg }, { seed: 7801, wear: 0.14 * k, spread: Math.min(0.85, 0.45 * k), bg });
    printHead(gg, headDark, dark, C.finish, { bg: pale, seed: 7802, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
    printHead(gg, headPale, pale, C.finish, { bg: dark, seed: 7803, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 7804);
  snap('final', out);
  return out;
};
