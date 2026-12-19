// No. 078 · Concept 2 · "The naming / of the shrew" · OT Jubilee Diamond Regular, sentence case · illustrated (scamp-02)
// grid: 32
// Composition: A giant hand reaches in from the top right holding a magnifying glass over a flat field of the day's
//   yellow; its lens is a clean teal disc. Below, a plain cream band runs right across the middle of the sheet and holds
//   the headline, two centred lines of a high-contrast serif, with the furniture and subline in two small blocks under
//   it. The bottom third is long grass and nodding columbines drawn in fine line, and low in the grass, hard to spot,
//   the shrew. Three bands, one move: the lens above, the name in the middle, the animal below.
// Story: scientists have described a new shrew species in Colorado's San Juan mountains, the first new US land mammal in
//   88 years.
// Everyday thing: looking closely at something small; the name on a label.
// Visual idea: The Taming of the Shrew bent into "The naming of the shrew" (Round 50, borrow and twist): the act of naming
//   sits between the looker and the looked-at. The lens is the stock symbol of discovery (Round 92), so it is turned:
//   it looks at the headline band, not at the shrew, which is still in the grass below, missed.
// Image: scamp-02 (split composition: a giant hand from the top, ground-level close view below). It failed the checker
//   only because the lens hung into the type band; as the checker asked, the hand and lens are lifted 300 scamp px
//   inside the yellow (C.lift), so the band is plain. Ben, 19 Dec: the band stays where the drawing has it, centred on
//   the sheet with the same gap above and below; only the hand and lens move. Hand: five fingers, one thumb, no elbow.
// Type: OT Jubilee Diamond Regular (Off Type; type-specimens.md, 14 Dec: Diamond is the high-contrast serif for
//   headlines and posters, sentence case, Regular for display), small type in Jubilee Silver Regular as the specimen
//   pairs them. The serif headline in sentence case for the morning (Round 11).
// Finish and paper: letterpress on smooth: a classic theatre-bill serif bitten into a smooth sheet.
// MOODBOARD: digest 2026-w51, Layout and grid, "The subject in the bottom third, sky above" (Together for Sphere):
//   the subject kept in the lowest third so a plain field above is ready for type. Taken: the grass and shrew held in
//   the bottom third, the field above left plain for the name (the hand and lens lifted clear of it).
//   Changed: the plain field is a cream band between two yellows, and the headline and small type sit on the 32 x 32
//   grid (Round 82), the small type's first caps on a 32-grid row. (The week's three "Try this week" moves all ran 073-075.)
// Arrangement: the middle band, centred, the image owning top and bottom.
// Mood: wry and bookish; the yellow is daylight, not alarm.
// The full colour ground of the morning (yellow top and bottom); the other two are on cream paper.
window.POSTER = async () => {
  const C = __CW__;
  seed(7001);
  await fonts([`${C.weight} 100px "${C.font}"`, `500 16px "${C.text_font}"`]);
  const sc = await (async () => {
    const im = await img(C.scamp); if (!C.lift) return im;
    // Ben's checker on scamp-02: "Move the hand and magnifying glass up". Ben, 19 Dec: the cream band stays where the
    // drawing has it, centred on the sheet with the same gap above and below (scamp rows 917 to 1609 land at 543 and
    // 984 on the poster), so only the hand and lens move up C.lift.d scamp px inside the yellow; where the lens was, the
    // band's cream and the field's yellow are filled back in and the band's top rule redrawn across.
    const L = C.lift, sw = im.naturalWidth, sh = im.naturalHeight, c = document.createElement('canvas'); c.width = sw; c.height = sh;
    const cg = c.getContext('2d'); cg.drawImage(im, 0, 0);
    cg.drawImage(im, 0, 0, sw, L.Y, 0, -L.d, sw, L.Y);
    const id = cg.getImageData(0, 0, sw, sh), dd = id.data, yel = [239, 200, 61], cream = [240, 226, 181];
    const cy = L.cy - L.d, rule = L.band - L.d, inside = (x, y) => { const p = Math.abs(y - rule) <= 9 ? -3 : 4; return y < L.Y - L.d && ((x - L.cx) / (L.rx + p)) ** 2 + ((y - cy) / (L.ry + p)) ** 2 <= 1; };   // rows below the moved strip are the old drawing: always filled; the old rule's ends trimmed off the rim
    for (let y = L.from; y < L.Y; y++) for (let x = 0; x < sw; x++) {
      const q = (y * sw + x) * 4, isCream = Math.abs(dd[q] - cream[0]) + Math.abs(dd[q + 1] - cream[1]) + Math.abs(dd[q + 2] - cream[2]) < 60;
      if (inside(x, y) && !isCream) continue;            // the lens and its rim, moved
      const col = y < (L.top ?? L.band) - 14 ? yel : cream; dd[q] = col[0]; dd[q + 1] = col[1]; dd[q + 2] = col[2];
    }
    cg.putImageData(id, 0, 0);
    // Ben, 19 Dec (second note): the gap above the headline must match the one below, so the band is taller, still
    // centred: its top rule moves up to row L.top and everything from L.bot down (its bottom rule, the grass) moves down L.db
    cg.drawImage(im, L.ruleX, L.band - 14, 300, 28, 0, L.top - 14, sw, 28);   // the band's top rule, from a clean stretch
    if (L.db) { const low = document.createElement('canvas'); low.width = sw; low.height = sh - L.bot; low.getContext('2d').drawImage(c, 0, L.bot, sw, sh - L.bot, 0, 0, sw, sh - L.bot);
      cg.fillStyle = `rgb(${cream.join(',')})`; cg.fillRect(0, L.bot, sw, L.db); cg.drawImage(low, 0, L.bot + L.db); }
    return c;
  })();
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
  // Ben, 3 Dec: illustrations work with all our headline arrangements, not only top and bottom. C.layout:
  //   block (default): pinInterlock top / bottom / split; column-left, column-right: a stacked block in one half, from
  //   the top margin; middle: one block centred in a band across the middle; stretch: one word per line from the top
  //   margin to the bottom margin (Round 46), C.sides alternating L/R or all C. The scamp left plain ground there.
  const LAY = C.layout || 'block';
  // column layouts: the plain panel's width is measured on the drawing (the run of flat columns from that edge, over
  // the top half where the headline goes), so the type stays inside it (Ben, 3 Dec: Born Into Warm Water ran out of it)
  const colW = !LAY.startsWith('column') ? COL * 4 - 24 : (() => {
    const id = g.getImageData(0, 0, W * K, H * K).data, WK = W * K, right = LAY === 'column-right';
    const flatCol = (x) => { const xs = Math.round(x * K); const c0 = [id[(Math.round(H * 0.3 * K) * WK + xs) * 4], id[(Math.round(H * 0.3 * K) * WK + xs) * 4 + 1], id[(Math.round(H * 0.3 * K) * WK + xs) * 4 + 2]]; let n = 0, t = 0;
      for (let y = Math.round(M * K); y < H * 0.55 * K; y += 6) { const q = (y * WK + xs) * 4; t++; if (Math.abs(id[q] - c0[0]) + Math.abs(id[q + 1] - c0[1]) + Math.abs(id[q + 2] - c0[2]) < 40) n++; } return n / t > 0.9; };
    let w = 0; for (let x = right ? W - M - 2 : M + 2; right ? x > W / 4 : x < W * 0.75; x += right ? -4 : 4) { if (!flatCol(x)) break; w += 4; }
    return Math.max(COL * 2.5, Math.min(COL * 5, w - 40));
  })();
  // middle: find the scamp's own plain band first (the longest run of flat rows between 20% and 80% down)
  const band = LAY !== 'middle' ? null : (() => {
    const id = g.getImageData(0, 0, W * K, H * K).data, WK = W * K, flat = [];
    for (let y = Math.round(H * 0.2); y < H * 0.8; y += 2) { const r0 = Math.round(y * K) * WK, c0 = [id[(r0 + (WK >> 1)) * 4], id[(r0 + (WK >> 1)) * 4 + 1], id[(r0 + (WK >> 1)) * 4 + 2]]; let n = 0, tot = 0;
      for (let x = 0; x < WK; x += 8) { const q = (r0 + x) * 4; tot++; if (Math.abs(id[q] - c0[0]) + Math.abs(id[q + 1] - c0[1]) + Math.abs(id[q + 2] - c0[2]) < 24) n++; } flat.push([y, n / tot > 0.97]); }
    let best = [H * 0.36, H * 0.64], st = null; for (const [y, f] of [...flat, [H, false]]) { if (f && st == null) st = y; if (!f && st != null) { if (y - st > best[1] - best[0]) best = [st, y]; st = null; } }
    return best;
  })();
  const hsFor = (mw) => inkSafe(C.lines, { font: C.font, weight: C.weight, size: 200, gap: C.gap ?? (C.caps ? 14 : 20), minGap: 8, word: C.caps ? 0.26 : 0.22 }, mw, { preset: 'riso', wear: 0.12, spread: 0.18 });
  let HS = hsFor(LAY.startsWith('column') ? colW : LAY === 'stretch' ? Math.min(W - 2 * M, C.maxW || W - 2 * M) : W - 2 * M);
  const smallH = 28 + 16 * 0.9 * 3 + 12;   // the gap and the small type under the headline
  if (LAY.startsWith('column')) {   // the one-word stack fits in about 70% of the sheet's height, with its small type
    const stackH = (hs) => { const t = pinInterlock(canvas(), hs.lines, hs.lines.map(() => 'L'), hs.lines.length, C.caps ? 12 : 6); return Math.max(...t.map((r) => r.y + r.h)) - M; };
    let mw = colW; for (let i = 0; i < 8 && stackH(HS) > H * 0.7; i++) { mw *= 0.9; HS = hsFor(mw); }
  }
  if (band) {   // shrink the headline until it and its small type fit the band with 32 px clear above and below
    const blockH = (hs) => { const t = pinInterlock(canvas(), hs.lines, hs.lines.map(() => 'C'), hs.lines.length, C.caps ? 12 : 6); return Math.max(...t.map((r) => r.y + r.h)) - Math.min(...t.map((r) => r.y)); };
    if (C.bandY) HS = hsFor(C.headW); else { let mw = W - 2 * M; for (let i = 0; i < 8 && blockH(HS) + smallH > band[1] - band[0] - (C.bandPad ?? 112); i++) { mw *= 0.88; HS = hsFor(mw); } }
  }
  let head = canvas(), R;
  if (LAY === 'stretch') R = stretchStack(head, HS.lines, C.sides);
  else if (LAY.startsWith('column')) {
    // one word per line, ranged LEFT in the panel (a right-hand panel: flush with its left edge), from the top margin
    R = pinInterlock(head, HS.lines, HS.lines.map(() => 'L'), HS.lines.length, C.caps ? 12 : 6);
    if (LAY === 'column-right') { const dx = Math.round(W - M - colW - M); const moved = canvas(); offset(moved.g, head, dx, 0); head = moved; R = R.map((r) => ({ ...r, x: r.x + dx })); }
  }
  else R = pinInterlock(head, HS.lines, C.sides, LAY === 'middle' ? HS.lines.length : C.split, C.caps ? 12 : 6);
  if (LAY === 'middle') {   // the block AND its small type (Ben, 3 Dec: the hippo's subline was pushed into the drawing) centred in the band together
    const os = C.bandY ? opticalSpan(HS.lines, R, { caps: C.caps }) : null, y0 = os ? os.top : Math.min(...R.map((r) => r.y)), y1 = os ? os.bottom : Math.max(...R.map((r) => r.y + r.h)) + smallH, mid = C.bandY ? (C.bandY[0] + C.bandY[1]) / 2 : (band[0] + band[1]) / 2, dy = Math.round(mid - (y0 + y1) / 2);   // Ben, 19 Dec (Round 95): with C.bandY the headline alone is centred in the band OPTICALLY: band top to the first line's x-height (cap height in caps) = last baseline to band foot
    const moved = canvas(); offset(moved.g, head, 0, dy); head = moved; R = R.map((r) => ({ ...r, y: r.y + dy }));
  }
  // each headline block's band: the scamp's most common colour there, made flat
  const d = g.getImageData(0, 0, W * K, H * K).data, hexes = C.cols.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
  const nearest = (r, gg, b) => { let bi = 0, bd = 1e9; hexes.forEach((c, i) => { const dd = (r - c[0]) ** 2 + (gg - c[1]) ** 2 + (b - c[2]) ** 2; if (dd < bd) { bd = dd; bi = i; } }); return bi; };
  const blocks = LAY === 'block' && C.split > 0 && C.split < R.length ? [R.slice(0, C.split), R.slice(C.split)] : [R];
  const bands = blocks.map((z, bi) => {
    const isTop = blocks.length > 1 ? bi === 0 : (LAY !== 'block' || C.split > 0);   // the new layouts: small type under the block
    let y0 = Math.max(0, Math.min(...z.map((r) => r.y)) - 28), y1 = Math.min(H, Math.max(...z.map((r) => r.y + r.h)) + 28);
    if (bi === 0) { if (isTop) y1 += 72; else y0 -= 72; }   // room for the furniture and subline, on the band
    const cnt = new Array(hexes.length).fill(0);
    for (let y = Math.round(y0 * K); y < y1 * K; y += 6) for (let x = 0; x < W * K; x += 6) { const p = (y * W * K + x) * 4; cnt[nearest(d[p], d[p + 1], d[p + 2])]++; }
    const col = C.cols[cnt.indexOf(Math.max(...cnt))];
    return { y0, y1, col, isTop };
  });
  // Ben, 27 Nov (056 6C): the scamp's plain zone is often a faint gradient, and snapping it to the palette (worse after a
  // colourway swap, where two near-identical pales become two different reds) turned it into a hard band behind the
  // type. So the plain area that runs into each headline zone (flooded through the zone colour and the lighter tints of
  // its family) becomes the one colour most of that area uses.
  {
    const WK = W * K, HK = H * K, id = g.getImageData(0, 0, WK, HK), dd = id.data, N = WK * HK, lab = new Uint8Array(N);
    for (let q = 0; q < N; q++) lab[q] = nearest(dd[q * 4], dd[q * 4 + 1], dd[q * 4 + 2]);
    const lum = (c) => 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2], fam = (i) => (i < 20 ? Math.floor(i / 5) : -1 - i);
    for (const bd of bands) {
      const di = C.cols.indexOf(bd.col); if (di < 0 || fam(di) < 0) continue;
      const ok = new Uint8Array(hexes.length); hexes.forEach((c, i) => { if (fam(i) === fam(di) && lum(c) >= lum(hexes[di]) - 1) ok[i] = 1; });
      const seen = new Uint8Array(N), st = [], cnt = new Array(hexes.length).fill(0);
      const ya = Math.round((bd.isTop ? 0 : bd.y0) * K), yb = Math.round((bd.isTop ? bd.y1 : H) * K);
      for (let y = ya; y < yb; y += 4) for (let x = 0; x < WK; x += 4) { const q = y * WK + x; if (ok[lab[q]] && !seen[q]) { seen[q] = 1; st.push(q); } }
      const region = [];
      while (st.length) { const q = st.pop(); region.push(q); cnt[lab[q]]++; const x = q % WK; for (const r of [q - 1, q + 1, q - WK, q + WK]) { if (r < 0 || r >= N || seen[r] || !ok[lab[r]]) continue; if ((r === q - 1 && x === 0) || (r === q + 1 && x === WK - 1)) continue; seen[r] = 1; st.push(r); } }
      const best = cnt.indexOf(Math.max(...cnt)), c = hexes[best];
      for (const q of region) { dd[q * 4] = c[0]; dd[q * 4 + 1] = c[1]; dd[q * 4 + 2] = c[2]; }
      bd.col = C.cols[best];
    }
    g.putImageData(id, 0, 0);
  }
  // type colour: the palette colour (or black/white) with the most contrast against the band
  const L = (h) => { const [r, gg, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * gg + 0.0722 * b; };
  const ratio = (a, b) => { const [x, y] = [L(a), L(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const band0 = bands[0].col, typeCol = [...C.palette, '#000000', '#FFFFFF'].sort((a, b) => ratio(b, band0) - ratio(a, band0))[0];
  // furniture and subline tucked under (or over) the first band
  const t = { font: C.text_font, size: 16, weight: 500, lead: 0.9, color: typeCol };
  // furniture left, subline right: the same number of lines (the subline balanced to four, wider), the same first
  // cap line and last baseline, a clear gap from the headline (Ben, 26 Nov: five narrow lines touched the headline
  // and didn't line up with the labels)
  const first = bands[0], top = first.isTop;
  const fb0 = top ? Math.max(...blocks[0].map((r) => r.y + r.h)) + 28 : Math.min(...blocks[0].map((r) => r.y)) - 28;
  const fb = top ? M + Math.ceil((fb0 - M) / GY32) * GY32 : M + Math.floor((fb0 - M) / GY32) * GY32;   // on a 32-grid row line (Round 91)
  // Ben, 19 Dec: the small type sits exactly in the middle of the gap between the headline and the band's foot (Round 91's middle of its box)
  const capS = (() => { const cg2 = canvas(10, 10).g; cg2.font = `500 16px "${C.text_font}"`; return cg2.measureText('H').actualBoundingBoxAscent; })();
  const lastBase = C.bandY ? opticalSpan(HS.lines, R, { caps: C.caps }).bottom : 0;
  const fbM = C.bandY ? Math.round(lastBase + (C.bandY[1] - lastBase - (capS + 16 * 0.9 * (C.furniture.length - 1))) / 2) : null;
  const sm = canvas();
  // is the bottom of the sheet plain (one colour across, at least 1.2 rows up from the bottom margin, clear of the headline)?
  const bottomFree = LAY !== 'block' && LAY !== 'stretch' && (() => {
    const id = g.getImageData(0, 0, W * K, H * K).data, WK = W * K;
    const flatRow = (y) => { const r0 = Math.round(y * K) * WK, c0 = [id[(r0 + (WK >> 1)) * 4], id[(r0 + (WK >> 1)) * 4 + 1], id[(r0 + (WK >> 1)) * 4 + 2]]; let n = 0, t = 0;
      for (let x = 0; x < WK; x += 8) { const q = (r0 + x) * 4; t++; if (Math.abs(id[q] - c0[0]) + Math.abs(id[q + 1] - c0[1]) + Math.abs(id[q + 2] - c0[2]) < 24) n++; } return n / t > 0.97; };
    let y = H - 4; while (y > H / 2 && flatRow(y)) y -= 4;
    return H - y > ROW * 1.2 && Math.max(...R.map((r) => r.y + r.h)) < y - 24;
  })();
  const subLines = balance(C.subline, { ...t, minW: COL * 1.2, maxW: COL * 4, lines: [C.furniture.length, C.furniture.length], strict: true }).lines;
  if (LAY === 'stretch') {
    // in the gaps beside the short words (as on 060 4B): furniture beside a line on the left, the subline beside one on
    // the right, first cap on a row line, clear of every word by 24 px
    const fits = (r) => R.every((q) => r.x > q.x + q.w + 24 || r.x + r.w < q.x - 24 || r.y > q.y + q.h + 24 || r.y + r.h < q.y - 24);
    const mw = (ls) => Math.max(...ls.map((l) => { const c = canvas(10, 10).g; c.font = `500 16px "${C.text_font}"`; return c.measureText(l).width; }));
    const sub2 = balance(C.subline, { ...t, minW: COL * 1.4, maxW: COL * 2.6, lines: [C.furniture.length, C.furniture.length], strict: true });
    const spot = (w, side) => { for (let y = M; y < H - 80; y += ROW2) { const r = { x: side === 'L' ? M : W - M - w, y, w, h: 64 }; if (fits(r)) return r; } return null; };
    const fBox = spot(mw(C.furniture), 'L'), sBox = spot(sub2.w, 'R');
    if (fBox) block(sm.g, C.furniture, M, fBox.y, { ...t, anchor: 'top' });
    if (sBox) block(sm.g, sub2.lines, W - M, sBox.y, { ...t, align: 'right', anchor: 'top' });
  } else if (bottomFree) {
    // Ben, 3 Dec: the bottom of these drawings is often empty and can hold the small type: furniture bottom left, subline
    // bottom right, last baselines on the bottom margin
    const sub2 = balance(C.subline, { ...t, minW: COL * 1.8, maxW: COL * 3.2, lines: [C.furniture.length, C.furniture.length], strict: true });
    block(sm.g, C.furniture, M, H - M, { ...t, anchor: 'bottom' });
    block(sm.g, sub2.lines, W - M, H - M, { ...t, align: 'right', anchor: 'bottom' });
  } else if (LAY.startsWith('column')) {
    // under the column's block, ranged with it: furniture then the subline, one block, a gap of a half row between
    const x0 = LAY === 'column-left' ? M : W - M - colW, al = 'left';
    // Round 31: the subline beside the furniture, the same number of lines, first caps on one line (stacked under it,
    // a wide column gave a two-line subline under four lines of furniture)
    const sub2 = balance(C.subline, { ...t, minW: COL * 1.4, maxW: Math.max(COL * 1.6, colW - COL * 2 - 8), lines: [C.furniture.length, C.furniture.length], strict: true });
    block(sm.g, C.furniture, x0, fb, { ...t, align: al, anchor: 'top' });
    block(sm.g, sub2.lines, x0 + COL * 2, fb, { ...t, align: al, anchor: 'top' });
  } else {
    block(sm.g, C.furniture, M, C.bandY ? C.bandY[1] - M : fb, { ...t, anchor: C.bandY || !top ? 'bottom' : 'top' });   // Ben, 19 Dec: last baseline the side margin (M) above the band's foot
    block(sm.g, subLines, W - M, C.bandY ? C.bandY[1] - M : fb, { ...t, align: 'right', anchor: C.bandY || !top ? 'bottom' : 'top' });
  }
  // Ben, 27 Nov: no flat band. A box across the zone cut the illustration off and made it less full bleed. Instead, only
  // just round the letters (and the small type), faint detail (snow texture, soft shading, anything close to the zone's
  // own colour) is calmed into that colour, while the drawing's real lines and shapes stay. The illustration still runs
  // edge to edge, and the type reads.
  // (the small type, being small, gets everything under it calmed, just round its letters)
  const near = alphaThr(blurred(head, 14), 0.04), nd = near.g.getImageData(0, 0, W * K, H * K).data;
  const nearS = alphaThr(blurred(sm, 3), 0.12), ns = nearS.g.getImageData(0, 0, W * K, H * K).data;
  // each spot calms towards its OWN surroundings (the drawing blurred wide, snapped to the palette), never one colour
  // for the whole zone, which made a band where the zone's colour differed from the sky or snow round it (056 6C)
  const loc = blurred(out, 18), ld = loc.g.getImageData(0, 0, W * K, H * K).data;
  // Ben, 1 Dec: in the reel the small type goes in first and the calming behind it after, once it's seen not to read
  // (as a designer would), never the cleared spots waiting for the type
  if (CAPTURE) { const pre = canvas(); draw(pre.g, out); draw(pre.g, tint(sm, typeCol)); snap('text-small', pre); }
  const id2 = g.getImageData(0, 0, W * K, H * K), d2 = id2.data;
  for (let p = 0; p < d2.length; p += 4) {
    if (nd[p + 3] < 128 && ns[p + 3] < 128) continue;
    const c = hexes[nearest(ld[p], ld[p + 1], ld[p + 2])];
    const dist = Math.sqrt((d2[p] - c[0]) ** 2 + (d2[p + 1] - c[1]) ** 2 + (d2[p + 2] - c[2]) ** 2);
    if (ns[p + 3] >= 128 || dist < (C.calm ?? 70)) { d2[p] = c[0]; d2[p + 1] = c[1]; d2[p + 2] = c[2]; }
  }
  g.putImageData(id2, 0, 0);
  {
    // Ben, 3 Dec (the arrangement tests): 1) speckled drawing behind type (The Long Wait Ends) is smoothed: inside each
    // line's box and the small type's box, if the drawing is noisy, fine speckle is replaced by the drawing blurred a
    // little and snapped back to the palette (shapes stay, specks go); 2) where a headline word sits on drawing that
    // doesn't contrast with it (holes over the black hole), the drawing behind just that word is darkened 20% (lightened
    // under dark type), in a rectangle squared to the doubled grid, as Ben did behind PERFECT on 060 4B
    const WK = W * K, HK = H * K, smR = inkBox(sm), rects = [...R, ...(smR.w ? [smR] : [])];
    const soft = blurred(out, 2.5), sfd = soft.g.getImageData(0, 0, WK, HK).data, id3 = g.getImageData(0, 0, WK, HK), d3 = id3.data;
    for (const r of rects) {
      const x0 = Math.max(0, Math.round((r.x - 12) * K)), x1 = Math.min(WK, Math.round((r.x + r.w + 12) * K)), y0 = Math.max(0, Math.round((r.y - 12) * K)), y1 = Math.min(HK, Math.round((r.y + r.h + 12) * K));
      let noisy = 0, n = 0;
      for (let y = y0; y < y1; y += 3) for (let x = x0; x < x1; x += 3) { const q = (y * WK + x) * 4; n++; if (Math.abs(d3[q] - sfd[q]) + Math.abs(d3[q + 1] - sfd[q + 1]) + Math.abs(d3[q + 2] - sfd[q + 2]) > 90) noisy++; }
      if (n && noisy / n > (C.noise ?? 0.06)) for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const q = (y * WK + x) * 4, c = hexes[nearest(sfd[q], sfd[q + 1], sfd[q + 2])]; d3[q] = c[0]; d3[q + 1] = c[1]; d3[q + 2] = c[2]; }
    }
    g.putImageData(id3, 0, 0);
    const hd = head.g.getImageData(0, 0, WK, HK).data, gd = g.getImageData(0, 0, WK, HK).data, tl = L(typeCol);
    const lumPx = (q) => { const f = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(gd[q]) + 0.7152 * f(gd[q + 1]) + 0.0722 * f(gd[q + 2]); };
    let dim = false;
    for (const r of R) {
      let low = 0, n = 0;
      for (let y = Math.round(r.y * K); y < (r.y + r.h) * K; y += 2) for (let x = Math.round(r.x * K); x < (r.x + r.w) * K; x += 2) { const q = (y * WK + x) * 4; if (hd[q + 3] < 128) continue; n++; const [a, b] = [tl, lumPx(q)].sort((u, v) => v - u); if ((a + 0.05) / (b + 0.05) < 3) low++; }
      if (!n || low / n < (C.legible ?? 0.15)) continue;
      dim = true; break;
    }
    // Ben, 3 Dec: the whole illustration, not squares: 20% darker (lighter under dark type) whenever a word doesn't read
    if (dim) { g.save(); g.globalAlpha = 0.2; g.fillStyle = tl > 0.4 ? '#000000' : '#FFFFFF'; g.fillRect(0, 0, W, H); g.restore(); }
  }
  draw(g, tint(sm, typeCol));
  snap('step-shadow-1', out);
  snapLines(tint(head, typeCol), R);
  // the making-of reel's ink trials, up close (Ben, 27 Nov: the illustrated reel needs the zooms and the finish going on
  // too): lighter, much heavier, a bit heavier, then the real print
  const foil = /^(foil|varnish)/.test(C.finish);
  inkTrials(out, (gg, k) => { printAll(gg, { ...C, bg: bands[0].col }, { seed: 7001, wear: 0.14 * k, spread: Math.min(0.85, 0.45 * k), bg: bands[0].col }); printHead(gg, head, typeCol, C.finish, foil ? { bg: band0, seed: 7002, light: 0.3 + 0.25 * k } : { bg: band0, seed: 7002, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) }); });
  printAll(g, { ...C, bg: bands[0].col }, { seed: 7001, wear: 0.14, spread: 0.45, bg: bands[0].col });
  printHead(g, head, typeCol, C.finish, { bg: band0, seed: 7002, wear: HS.ink.wear, spread: HS.ink.spread });
  snap('printed', out);
  stock(g, C.stock, 7003);
  snap('final', out);
  return out;
};
