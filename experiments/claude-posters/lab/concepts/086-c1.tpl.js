// No. 086 · Concept 1 · "Deck the glass with brine" · PP Formula Condensed Black, sentence case · illustrated (scamp-01)
// Composition: Seen from the shop floor looking straight up, a Christmas tree built of pickle jars and green soda
//   bottles towers up the sheet in tiers, strung with bulbs, a sugarplum star on top. A woman in a pale quilted coat and a
//   green beanie stands at its foot, reaching for a jar. The ceiling above the tree is plain paper, and the whole headline
//   runs along the top margin on one line, edge to edge, in a tall condensed black; the star sits just under it, the one
//   spot of colour. The furniture and the subline hang either side of the star in two small five-line blocks.
// Story: pickle-flavoured soft drinks are selling well this Christmas as adults look for less sweet, alcohol-free options.
// Everyday thing: the supermarket's stacked display at Christmas; looking up at the tree.
// Visual idea: the Christmas tree as a pyramid of brine. "Deck the halls" bent to "Deck the glass with brine" (the
//   brief's borrowed-and-twisted headline), and the drawing is literally that: the tree decked in jars and bottles.
// Image: scamp-01, the very low worm's-eye view, the boldest camera of the day. It failed the checker only on type space
//   (the star and the lights reach into the top quarter); the woman's arms, hands, legs and boots passed. So the
//   headline goes on one line above the star instead of two lines over it. No face (seen from behind).
// Type: PP Formula Condensed Black (Pangram Pangram; type-specimens.md, 14 Dec: six widths, samples in sentence case,
//   pairs with Editorial New, Neue Montreal, Migra, Eiko). Sentence case as the specimen sets it (it wins over the
//   condensed-caps rule, Round 87); the Condensed width is what lets the whole headline fit one line at display size.
//   Small type in PP Neue Montreal Text Book, from its pairing list.
// Finish and paper: riso on uncoated: the drawing's flat greens and the condensed black as riso plates, soft and grainy.
// Arrangement: one line on the top margin, edge to edge, the image rising up to it (not used by the other two).
// Ground: paper (colourway A turns the scamp's maroon ceiling into the paper; B keeps it as drawn).
// Mood: cheerful and a little absurd; the star is the wink.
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
  } else cover(g, sc, { x: 0, y: 0, w: W, h: H }, { zoom: C.zoom || 1, fy: C.fy ?? 0.5 });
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
    const sk = canvas(); if (C._place) sk.g.drawImage(sc, C._place.x, C._place.y, C._place.w, C._place.h); else cover(sk.g, sc, { x: 0, y: 0, w: W, h: H }, { zoom: C.zoom || 1, fy: C.fy ?? 0.5 });   // the same placement as the drawing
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
  // ---- 086 c1: one line on the top margin, edge to edge, above the jar tree's star; small type either side of the star ----
  await fonts([`400 100px "${C.font}"`, `400 16px "${C.text_font}"`]);
  const ink = C.typeCol, bg = C.ground;
  // PP Formula Condensed Black, sentence case (the specimen's case), the whole headline on ONE line so the sugarplum
  // star at the top of the tree stays clear below it (two lines would sit on the star and the tree's top tiers)
  const HS = inkSafe(C.lines, { font: C.font, weight: 400, size: 160, gap: C.gap ?? 9, minGap: 5, word: 0.26 }, W - 2 * M, { finish: C.finish, preset: C.finish, wear: 0.12, spread: 0.18 });
  // the line falls a little short of the measure: open the word spaces (never the letters) so it runs edge to edge
  const LN = spreadWords(HS.lines, W - 2 * M);
  const head = canvas(), R = pinInterlock(head, LN, ['L'], 1, 10);
  console.log('headline', JSON.stringify(R.map((r) => [Math.round(r.x), Math.round(r.y), Math.round(r.w), Math.round(r.h)])));
  // furniture and subline: two blocks of the same five lines, first caps on row line 1, either side of the star, on the
  // plain ceiling between the beams (inside column lines 1 and 7, clear of the beams that run down to the corners)
  const t = { font: C.text_font, size: 16, weight: 400, lead: 1.15, color: ink };
  const sub = balance(C.subline, { ...t, minW: COL * 1.3, maxW: COL * 2.8, lines: [C.furniture.length, C.furniture.length], strict: true });
  const sm = canvas(), y0 = M + ROW;
  const rF = block(sm.g, C.furniture, M + COL, y0, t), rS = block(sm.g, sub.lines, W - M - COL, y0, { ...t, align: 'right' });
  console.log('small type', JSON.stringify([rF, rS].map((r) => [Math.round(r.x), Math.round(r.y), Math.round(r.w), Math.round(r.h)])), 'busy', busyBehind(out, rF).toFixed(3), busyBehind(out, rS).toFixed(3));
  if (CAPTURE) { const pre = canvas(); draw(pre.g, out); draw(pre.g, tint(sm, ink)); snap('text-small', pre); }
  draw(g, tint(sm, ink));
  snapLines(tint(head, ink), R);
  const pr = (gg, k) => {
    printSheet(gg, { ...C, bg }, { seed: 8601, wear: 0.18 * k, spread: Math.min(0.85, 0.45 * k), bg, calm: 0.6 });
    printHead(gg, head, ink, C.finish, { bg, seed: 8602, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 8603);
  snap('final', out);
  return out;
};
