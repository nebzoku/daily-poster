// No. 086 · Concept 3 · "Pass / the brine" · DM Serif Display, sentence case · illustrated (scamp-04)
// grid: 32
// Composition: A corner deli at Christmas through a slight fish-eye: above, curved shelves packed with gherkin jars and
//   green bottles under garlands, a shopper in a green fleece and balloon trousers reaching for a jar; below, the wooden
//   counter in sharp perspective with a crate of bottles, a little pyramid of jars (one with a sugarplum lid), a paper
//   bag and a pair of glasses. Between them a plain pale band runs right across the middle. The headline sits centred in
//   it, two tight lines of a fat deli-sign serif, with a three-line subline centred under it, and along the foot of the
//   band, just above the counter's edge, the furniture runs as one thin strip from margin to margin.
// Story: pickle drinks are selling well this Christmas as adults look for alcohol-free options that are less sweet.
// Everyday thing: the deli counter; "pass the salt" at the Christmas table, bent to brine.
// Visual idea: the shop above, the counter below, and the request in between, the way the line is said across a table.
// Image: scamp-04 (slight fish-eye, eye level), passed the checker; the least bold camera of the four, used because
//   scamp-02 (the high overhead table) failed the checker on four hands. Zoomed 1.16 so the drawing's rounded white
//   corners fall off the sheet (a crop, not an edit). No face.
// Type: DM Serif Display, the brief's display face (Colophon Foundry), sentence case, tight; Courier Prime (the brief's
//   text face) for the small type: a deli label. The brief's pairing for this concept; the other two are library faces.
// Finish and paper: bleed on newsprint: the ink feathering into cheap deli wrapping paper.
// Arrangement: the plain middle band, centred, the image owning top and bottom.
// MOODBOARD: digest 2026-w52, One wildcard, "The strip along the sill" (.raw for Tunel Studio): the furniture alone set as
//   one thin strip on a line, one ink, nothing added. Taken: the furniture as a single strip, each item spaced margin to
//   margin. Changed: the sill is the deli counter's edge, the strip sits on a 32-grid row at the band's foot (Round 95:
//   its baseline the side margin above the band's edge), and the subline goes under the headline instead of beside the
//   furniture. Laid out on the 32 x 32 grid (Round 82).
// Ground: paper (the pale band and ceiling).
// Mood: warm, friendly, a bit of a joke at the table.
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
  // ---- 086 c3: the headline centred in the deli's plain middle band; the furniture as one strip along the counter ----
  // grid: 32
  await fonts([`400 100px "${C.font}"`, `400 16px "${C.text_font}"`]);
  const ink = C.typeCol, bg = C.ground;
  // the band: the longest run of plain, light (or, with C.bandDark, dark) rows between 25% and 80% down (measured on the drawing as placed)
  const band = (() => {
    const id = g.getImageData(0, 0, W * K, H * K).data, WK = W * K, flat = [];
    for (let y = Math.round(H * 0.25); y < H * 0.8; y++) { const r0 = Math.round(y * K) * WK, c0 = [id[(r0 + (WK >> 1)) * 4], id[(r0 + (WK >> 1)) * 4 + 1], id[(r0 + (WK >> 1)) * 4 + 2]]; let n = 0, tot = 0;
      for (let x = 0; x < WK; x += 6) { const q = (r0 + x) * 4; tot++; if (Math.abs(id[q] - c0[0]) + Math.abs(id[q + 1] - c0[1]) + Math.abs(id[q + 2] - c0[2]) < 24) n++; }
      flat.push([y, n / tot > 0.97 && (C.bandDark ? c0[0] + c0[1] + c0[2] < 300 : c0[0] + c0[1] + c0[2] > 300)]); }
    let best = [0, 0], st = null; for (const [y, f] of [...flat, [H, false]]) { if (f && st == null) st = y; if (!f && st != null) { if (y - st > best[1] - best[0]) best = [st, y]; st = null; } }
    return best;
  })();
  console.log('band', band);
  // DM Serif Display (the brief's display face), sentence case, tight: "Pass / the brine", centred
  const HS = inkSafe(C.lines, { font: C.font, weight: 400, size: 200, gap: C.gap ?? 8, minGap: 5, word: 0.24 }, C.headW || COL * 5, { finish: C.finish, preset: /^(varnish|foil|bleed|copy|crisp)/.test(C.finish) ? 'letterpress' : C.finish, wear: 0.12, spread: 0.18 });
  let head = canvas(), R = pinInterlock(head, HS.lines, ['C', 'C'], 2, 6);
  // the wildcard move (digest 2026-w52, "The strip along the sill", .raw for Tunel Studio): the furniture alone as ONE
  // strip in one ink along a line, here the foot of the band just above the counter's edge, each item in its own place
  // from margin to margin. Its baseline sits the side margin above the band's foot (Round 95), on a 32-grid row.
  const t = { font: C.text_font, size: 16, weight: 400, lead: 1.15, color: ink };
  const sm = canvas(), mg = canvas(10, 10).g; mg.font = `400 16px "${C.text_font}"`; mg.letterSpacing = `${TEXT.track * 16 / 1000}px`;
  const stripB = M + Math.floor((band[1] - M - M) / GY32) * GY32;
  const ws = C.furniture.map((f) => mg.measureText(f).width), gapF = (W - 2 * M - ws.reduce((a, b) => a + b, 0)) / (C.furniture.length - 1);
  let fx = M; const fR = C.furniture.map((f, i) => { const r = block(sm.g, [f], fx, stripB, { ...t, anchor: 'bottom' }); fx += ws[i] + gapF; return r; });
  // the subline centred under the headline, three lines
  const sub = balance(C.subline, { ...t, minW: COL * 2.6, maxW: COL * 3.4, lines: [3, 3], strict: true }).lines;
  // the headline and subline centred together between the band's top (x-height measured, Round 95: here the cap of P)
  // and the strip
  const y0 = Math.min(...R.map((r) => r.y)), hb = Math.max(...R.map((r) => r.y + r.h));
  const cap = (() => { mg.font = `400 16px "${C.text_font}"`; return mg.measureText('H').actualBoundingBoxAscent; })();
  const blockH = (hb - y0) + 32 + cap + 2 * 16 * 1.15;
  const top = band[0] + Math.round(((stripB - cap - 16) - band[0] - blockH) / 2);
  const dy = top - y0; { const moved = canvas(); offset(moved.g, head, 0, dy); head = moved; R = R.map((r) => ({ ...r, y: r.y + dy })); }
  const subY = M + Math.round((hb + dy + 32 - M) / GY32) * GY32;
  const rS = block(sm.g, sub, W / 2, subY, { ...t, align: 'center' });
  console.log('headline', JSON.stringify(R.map((r) => [Math.round(r.x), Math.round(r.y), Math.round(r.w), Math.round(r.h)])), 'sub', JSON.stringify(rS), 'strip', stripB);
  if (CAPTURE) { const pre = canvas(); draw(pre.g, out); draw(pre.g, tint(sm, ink)); snap('text-small', pre); }
  draw(g, tint(sm, ink));
  snapLines(tint(head, ink), R);
  const pr = (gg, k) => {
    printSheet(gg, { ...C, bg }, { seed: 8621, wear: 0.18 * k, spread: Math.min(0.85, 0.45 * k), bg, calm: 0.6 });
    printHead(gg, head, ink, C.finish, { bg, seed: 8622, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 8623);
  snap('final', out);
  return out;
};
