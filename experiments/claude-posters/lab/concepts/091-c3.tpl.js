// No. 091 · Concept 3 · "A NEW YEAR / BEGINS IN ICE" · MIX: grid 32 (a stepped pixel mosaic on the grid, the grid's crossings
//   visible) + moving (the brief's life ring turns on its turntable) · PP Pangram Sans Compressed Extrabold, all caps
// grid: 64 (the 32 x 32 grid doubled, Round 112: the pixels fall on its half lines)
// Composition: Pale, cool grey paper with the 32-grid's crossings marked by tiny sage dots, like a technical sheet. In the
//   middle, margin to margin, the brief's life ring seen at three quarters, built only from pixels on the doubled grid (64
//   across, 64 down), solid ruby, the one saturated thing on the sheet, crossed by four narrow reflective bands in a tint of the ring's colour as on a real lifebuoy
//   (added 1 Jan, Ben: it read too abstract); one pixel where the light catches the ring is frost blue.
//   The headline in very tall, compressed caps in the dark green: A NEW YEAR edge to edge on the top margin with its
//   three words pushed into the corners, BEGINS IN ICE edge to edge on the bottom margin; where the ring's pixels run over
//   the letters, the letters flip to the paper. The furniture sits just above BEGINS IN ICE on the left margin; the subline
//   top right under A NEW YEAR, ranged right on the right margin (Ben, 1 Jan: it balances the larger open space there).
// Story in one line: thousands of Danes waded into the icy North Sea at Sondervig to begin 2027.
// Everyday thing: the red and white life ring on its post at every beach and harbour; the ring as the 0 of a year.
// Visual idea (the lifebuoy + the pixel grid = a new year that starts in cold water): the ring is the sea-swim's one
//   piece of safety kit, set like a scoreboard's lamps, and its hole holds the facts.
// Image: object-3, the brief's 3D life ring (painted weathered metal), from its 24-frame turntable, pixelated by coverage
//   (a cell is ruby when more than C.cover of it is ring). Round subject, so the round shape is the subject, not a crop.
// Mix pairing: grid 32 (style7-refs: the stepped pixel mosaic; Round 106: cells between the margins, 64 x 64 as on
//   080 8C) + moving (spinFrames). New pairing (075, 083 never paired grid 32 with moving).
// Moodboard move (digest 2026-w53, Colour and print, "One saturated anchor, everything else neutral"): the ruby ring is the
//   one saturated colour, everything else paper, grey dots and the dark type, a tiny hit of frost. Laid out on the 32 grid.
// Type: PP Pangram Sans (Pangram Pangram; page fetched today: a geometric workhorse, six widths, no sample case shown), in
//   its Compressed Extrabold, so all caps (Round 1, rule 0: compressed faces are caps). Small type in Pangram Sans Medium.
// Finish and paper: riso on rough: one bright drum and one dark on a toothy matt sheet, like a club's swim poster.
// Headline arrangement: split top and bottom, both lines edge to edge, the object through the middle (Round 74's full
//   layout: the headline runs through it as a difference).
// Motion (.motion.tpl.js): rest; the ring dips a touch, then spins one full turn on its turntable, fast and settling (its
//   pixels re-forming cell by cell on the fixed grid, the frost glint travelling round with the light), bobbing up as it
//   turns like a ring thrown onto the water; as it lands back at rest each headline line takes the knock in turn and a
//   ripple runs out through the grid's dots; a long rest.
// Mood check: bright, brisk and safe; a celebration with the lifeguard's kit, not a rescue.
const SETUP = async (C) => {
  const D = 'PPPangramSans-CompressedExtrabold', T = 'PPPangramSans-Medium', N = 9131;
  await fonts([`100px "${D}"`, `16px "${T}"`]);
  const latest = await (await fetch('/site/data/latest.json')).json();
  const turn = await spinFrames(latest.objects[2]);
  seed(N);
  const X32 = (c) => M + c * GX32, X64 = (c) => M + c * GX32 / 2, Y64 = (r) => M + r * GY32 / 2;

  // the headline: both lines at one size, BEGINS IN ICE edge to edge, A NEW YEAR spread to the corners
  const HS = inkSafe(C.lines, { font: D, weight: 400, size: 240, gap: C.gap ?? 6, minGap: 4, word: 0.22 }, W - 2 * M, { finish: C.finish });
  const Ls = spreadWords(HS.lines, W - 2 * M, { maxShort: 0.3 });
  const base = (t) => t.base - t.box.y;
  const headAt = (dy = [0, 0]) => {
    const h = canvas();
    const capH = (() => { const q = setOptical('H', { ...Ls[0].o }); return q.base - q.box.y; })();
    const r0 = place(h, Ls[0], { left: M, top: M + capH - base(Ls[0]) + dy[0] });
    const r1 = place(h, Ls[1], { left: M, bottom: H - M + dy[1] });
    return { h, R: [r0, r1] };
  };

  // the ring, placed by its frame so it fills C.ringCols columns, centred on the sheet
  const f0 = turn(C.rest), rw = C.ringCols * GX32, rh = f0.height * rw / f0.width;
  let ox = C.dx, oy = C.dy;
  const ringAt = (t, dy) => {
    const im = turn(t), c = canvas(); c.g.imageSmoothingQuality = 'high';
    c.g.drawImage(im, W / 2 - rw / 2 + ox, H / 2 - rh / 2 + oy + dy, rw, rh);
    return c;
  };
  // Ben, 1 Jan: the ring centred in the space between the two headline lines (the gap from A NEW YEAR's ink to the ring's
  // top pixel equals the gap from its bottom pixel to BEGINS IN ICE's caps), and on the centre line. The mosaic snaps to the
  // grid, so search the offset on a cheap copy of the pixelation and keep the one where both errors are smallest.
  if (C.autoCentre) {
    const R0h = headAt().R, top0 = R0h[0].y + R0h[0].h, bot0 = R0h[1].y;
    const sw = 64, sh = 64, s = document.createElement('canvas'); s.width = sw * 4; s.height = sh * 4; const sg = s.getContext('2d');
    const kx = s.width / (W - 2 * M), ky = s.height / (H - 2 * M);
    const measure = (dx, dy) => {
      sg.clearRect(0, 0, s.width, s.height); sg.imageSmoothingQuality = 'high';
      sg.drawImage(f0, (W / 2 - rw / 2 + dx - M) * kx, (H / 2 - rh / 2 + dy - M) * ky, rw * kx, rh * ky);
      const d = sg.getImageData(0, 0, s.width, s.height).data, on = new Uint8Array(sw * sh);
      for (let r = 0; r < sh; r++) for (let c = 0; c < sw; c++) { let a = 0; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) a += d[((r * 4 + j) * s.width + c * 4 + i) * 4 + 3]; if (a / 16 / 255 >= C.cover) on[r * sw + c] = 1; }
      // the biggest connected piece, as pix() keeps
      const comp = new Int32Array(sw * sh).fill(-1), sizes = [];
      for (let i = 0; i < sw * sh; i++) { if (!on[i] || comp[i] >= 0) continue; const id = sizes.length, st = [i]; comp[i] = id; let n = 0;
        while (st.length) { const q = st.pop(); n++; const c = q % sw, r = (q / sw) | 0; for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const cc = c + u, rr = r + v; if (cc < 0 || rr < 0 || cc >= sw || rr >= sh) continue; const k2 = rr * sw + cc; if (on[k2] && comp[k2] < 0) { comp[k2] = id; st.push(k2); } } }
        sizes.push(n); }
      const big = sizes.indexOf(Math.max(...sizes)); let r0 = 1e9, r1 = -1; const mids = [];
      for (let r = 0; r < sh; r++) { let a = -1, b = -1; for (let c = 0; c < sw; c++) if (on[r * sw + c] && comp[r * sw + c] === big) { if (a < 0) a = c; b = c; } if (a >= 0) { let n = 0; for (let c = a; c <= b; c++) n += on[r * sw + c] && comp[r * sw + c] === big; if (n >= 4) { r0 = Math.min(r0, r); r1 = Math.max(r1, r); } mids.push((X64(a) + X64(b + 1)) / 2); } }   // the body only: rows of 4+ cells (not the rope's drip)
      mids.sort((p, q) => p - q);
      const gt = Y64(r0) - top0, gb = bot0 - Y64(r1 + 1);
      return { dv: gt - gb, dh: mids[mids.length >> 1] - W / 2, gt, gb };
    };
    let best = null;
    for (let dy = -60; dy <= 60; dy += 1) for (let dx = 20; dx <= 50; dx += 2) { const m = measure(dx, dy), sc = Math.abs(m.dv) + 2 * Math.abs(m.dh); if (!best || sc < best.sc) best = { sc, dx, dy, ...m }; }
    ox = best.dx; oy = best.dy;
    console.log('centre ring: dx', ox, 'dy', oy, 'gap above', best.gt.toFixed(1), 'below', best.gb.toFixed(1), 'axis off', best.dh.toFixed(1));
  }
  // pixelate on the doubled grid, 64 across and 64 down; the outside cells carry on to the paper's edge
  const cols = 64, rowsN = 64;
  const pix = (ref) => {
    const sw = cols, sh = rowsN, s = document.createElement('canvas'); s.width = sw * 4; s.height = sh * 4;
    const sg = s.getContext('2d'); sg.imageSmoothingQuality = 'high';
    sg.drawImage(ref, M * K, M * K, (W - 2 * M) * K, (H - 2 * M) * K, 0, 0, s.width, s.height);
    const d = sg.getImageData(0, 0, s.width, s.height).data;
    const cov = (c, r) => { if (c < 0 || r < 0 || c >= sw || r >= sh) return 0; let a = 0; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) a += d[((r * 4 + j) * s.width + c * 4 + i) * 4 + 3] / 255; return a / 16; };
    // the cells the ring covers, then only the biggest connected piece (drops the rope's stray cells)
    const on = new Uint8Array(sw * sh), lumA = new Float32Array(sw * sh);
    for (let r = 0; r < sh; r++) for (let c = 0; c < sw; c++) {
      let a = 0, l = 0;
      for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const q = ((r * 4 + j) * s.width + c * 4 + i) * 4, al = d[q + 3] / 255; a += al; l += al * (0.2126 * d[q] + 0.7152 * d[q + 1] + 0.0722 * d[q + 2]) / 255; }
      if (a / 16 >= C.cover) { on[r * sw + c] = 1; lumA[r * sw + c] = l / a; }
    }
    const comp = new Int32Array(sw * sh).fill(-1), sizes = [];
    for (let i = 0; i < sw * sh; i++) { if (!on[i] || comp[i] >= 0) continue; const id = sizes.length, st = [i]; comp[i] = id; let n = 0;
      while (st.length) { const q = st.pop(); n++; const c = q % sw, r = (q / sw) | 0; for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const cc = c + u, rr = r + v; if (cc < 0 || rr < 0 || cc >= sw || rr >= sh) continue; const k2 = rr * sw + cc; if (on[k2] && comp[k2] < 0) { comp[k2] = id; st.push(k2); } } }
      sizes.push(n); }
    const big = sizes.indexOf(Math.max(...sizes));
    // the ring's reflective bands (Ben, 1 Jan: bring them back so it reads as a lifebuoy): four narrow bands across the
    // tube, evenly round the ring, measured in the ring's own tilted frame (its principal axes), so they stay on the same
    // parts of the ring as it turns
    const cells = [];
    for (let i = 0; i < sw * sh; i++) if (on[i] && comp[i] === big) { const c = i % sw, r = (i / sw) | 0; cells.push([i, c, r, X64(c + 0.5), Y64(r + 0.5)]); }
    let mx = 0, my = 0; cells.forEach((q) => { mx += q[3]; my += q[4]; }); mx /= cells.length; my /= cells.length;
    let sxx = 0, syy = 0, sxy = 0; cells.forEach((q) => { const dx = q[3] - mx, dy = q[4] - my; sxx += dx * dx; syy += dy * dy; sxy += dx * dy; });
    const th = 0.5 * Math.atan2(2 * sxy, sxx - syy), ca = Math.cos(th), sa = Math.sin(th);
    let su = 0, sv = 0; cells.forEach((q) => { const dx = q[3] - mx, dy = q[4] - my; su += (dx * ca + dy * sa) ** 2; sv += (-dx * sa + dy * ca) ** 2; });
    su = Math.sqrt(su / cells.length) || 1; sv = Math.sqrt(sv / cells.length) || 1;
    const bandOf = (x, y) => { const dx = x - mx, dy = y - my, a = Math.atan2((-dx * sa + dy * ca) / sv, (dx * ca + dy * sa) / su) * 180 / Math.PI;
      return C.bands.findIndex((b) => Math.abs(((a - b + 540) % 360) - 180) < C.bandHalf); };
    const m = canvas(), hl = canvas(), bandM = canvas(); m.g.fillStyle = '#fff'; hl.g.fillStyle = '#fff'; bandM.g.fillStyle = '#fff';
    let best = null; const bandCells = C.bands.map(() => []);
    for (const [i, c, r, cx, cy] of cells) {
      const x0 = c === 0 ? 0 : X64(c), x1 = c === sw - 1 ? W : X64(c + 1), y0 = r === 0 ? 0 : Y64(r), y1 = r === sh - 1 ? H : Y64(r + 1);
      // each cell a hair larger than its slot so neighbouring cells join with no seam
      m.g.fillRect(x0 - 0.3, y0 - 0.3, x1 - x0 + 0.6, y1 - y0 + 0.6);
      const bi = bandOf(cx, cy);
      if (bi >= 0) { bandCells[bi].push([x0, y0, x1, y1, cy]); continue; }
      if (!best || lumA[i] > best.lum) best = { lum: lumA[i], x0, y0, w: x1 - x0, h: y1 - y0 };
    }
    // the frost: one glint pixel (the first set), or (Ben, 1 Jan) the top reflective band ('top') or all four ('all') in frost
    const meanY = (L) => (L.length ? L.reduce((t, q) => t + q[4], 0) / L.length : 1e9);
    const topBand = bandCells.reduce((k, L, j) => (meanY(L) < meanY(bandCells[k]) ? j : k), 0);
    bandCells.forEach((L, j) => { const toHl = C.hlBands === 'all' || (C.hlBands === 'top' && j === topBand); const dst = toHl ? hl : bandM;
      L.forEach(([x0, y0, x1, y1]) => dst.g.fillRect(x0 - 0.3, y0 - 0.3, x1 - x0 + 0.6, y1 - y0 + 0.6)); });
    if (best && !C.hlBands) hl.g.fillRect(best.x0, best.y0, best.w, best.h);
    return { ring: cut(cut(m, hl), bandM), hl, band: cut(bandM, hl), all: m };
  };

  // the grid's crossings, tiny squares; a ripple can push them outward
  const gridDots = (ripple, avoid = []) => {
    const c = canvas(); c.g.fillStyle = '#fff';
    const cx = W / 2 + ox, cy = H / 2 + oy;
    for (let r = 0; r <= 32; r++) for (let q = 0; q <= 32; q++) {
      let x = X32(q), y = M + r * GY32;
      if (ripple) { const dd = Math.hypot(x - cx, y - cy), u = (dd - ripple.r) / 60; if (Math.abs(u) < 1) { const k = ripple.a * Math.cos(u * Math.PI / 2); x += (x - cx) / (dd || 1) * k; y += (y - cy) / (dd || 1) * k; } }
      if (avoid.some((b) => x > b.x - 8 && x < b.x + b.w + 8 && y > b.y - 8 && y < b.y + b.h + 10)) continue;   // no dot inside the small type
      c.g.fillRect(Math.round(x) - 2, Math.round(y) - 2, 4, 4);
    }
    return c;
  };

  // small type just above BEGINS IN ICE, pinned to the margins (Ben, 1 Jan: furniture ranged left on the left margin, the
  // subline ranged right on the right margin), the last baselines on the nearest 32-grid row that leaves C.smallGap clear
  // above the headline's caps; the same five lines each
  const tx = { font: T, size: 16, weight: 500, lead: 1.15 };
  const sub = balance(C.subline, { ...tx, minW: 150, maxW: 260, lines: [C.furniture.length, C.furniture.length], strict: true });
  const R0 = headAt().R, smallBase = M + Math.floor((R0[1].y - C.smallGap - M) / GY32) * GY32;
  const subTop = M + Math.ceil((R0[0].y + R0[0].h + C.smallGap - M) / GY32) * GY32;
  // Ben, 1 Jan (marked-up 3A): the gap under the furniture to BEGINS IN ICE's caps matches the gap from A NEW YEAR's ink to the
  // subline's caps (the subline's row sets it; the furniture follows)
  const topGap = subTop - (R0[0].y + R0[0].h), furnBase = C.matchGaps ? R0[1].y - topGap : smallBase;
  const smallAt = () => {
    const sm = canvas();
    const fb = block(sm.g, C.furniture, M, furnBase, { ...tx, color: '#fff', anchor: 'bottom' });
    // the subline moved up to the top right, under A NEW YEAR, into the larger open space there (Ben, 1 Jan): ranged right on the
    // right margin, its first cap height on the first 32-grid row C.smallGap clear of the headline's ink
    const sb = C.subTop ? block(sm.g, sub.lines, W - M, subTop, { ...tx, color: '#fff', align: 'right' })
      : block(sm.g, sub.lines, W - M, smallBase, { ...tx, color: '#fff', align: 'right', anchor: 'bottom' });
    return { sm, fb, sb };
  };

  // the timeline (4 s): rest; a dip, one fast full turn with a bob, landing with a knock and a ripple; a long rest
  const a0 = 0.12, a1 = 0.58, land = a1;
  const spinOf = (t) => C.rest + seg(t, a0, a1, ease.inOutCubic);
  const dyOf = (t) => (t < a0 || t > a1 ? 0 : -C.bob * Math.sin(Math.PI * seg(t, a0, a1, (x) => x)) + C.dip * Math.sin(Math.PI * clamp((t - a0) / 0.05)) * (t < a0 + 0.05 ? 1 : 0));
  const knock = (t, i) => { const u = (t - land - i * 0.03) / 0.08; return u > 0 && u < 1 ? C.knock * Math.sin(Math.PI * u) * (i ? 1 : -1) : 0; };
  const rippleOf = (t) => { const u = (t - land) / 0.3; return u > 0 && u < 1 ? { r: 80 + u * 900, a: 6 * (1 - u) } : null; };

  return async (t) => {
    seed(N);
    const out = canvas(), g = out.g;
    g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
    snap('bg', out);
    const S = smallAt();
    draw(g, tint(gridDots(rippleOf(t), [S.fb, S.sb]), C.grid));
    snap('place-dots', out);
    const ref = ringAt(spinOf(t), Math.round(dyOf(t)));
    if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, ref); snap('place-ring', p); }
    const P = pix(ref);
    draw(g, tint(P.ring, C.ink)); draw(g, tint(P.band, C.band)); draw(g, tint(P.hl, C.hl));
    snap('shape-pixels', out);
    draw(g, tint(cut(S.sm, P.all), C.text)); draw(g, tint(inter(S.sm, P.all), C.bg));
    snap('text-small', out);
    const { h: head, R } = headAt([knock(t, 0), knock(t, 1)]);
    const on = inter(head, P.all), offH = cut(head, P.all);
    snapLines(union(tint(offH, C.type), tint(on, C.bg)), R);
    const pr = (gg, k) => {
      printAll(gg, C, { seed: N + 1, wear: 0.25 * k, spread: Math.min(0.85, 0.35 * k), keep: [P.all] });   // the ring's pixels flat (Ben, 1 Jan: no cloudy mottle)
      const ink = { wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) };
      const A = canvas(); draw(A.g, gg.canvas); printHead(A.g, head, C.type, C.finish, { bg: C.bg, seed: N + 2, ...ink });
      const B = canvas(); draw(B.g, gg.canvas); printHead(B.g, head, C.bg, C.finish, { bg: C.ink, seed: N + 2, ...ink });
      gg.save(); gg.setTransform(1, 0, 0, 1, 0, 0); gg.drawImage(cut(A, P.all), 0, 0); gg.drawImage(inter(B, P.all), 0, 0); gg.restore();
    };
    inkTrials(out, pr);
    pr(g, 1);
    snap('printed', out);
    stock(g, C.stock, N + 3);
    if (C.creases) crease(g);   // folded in four and opened again (Ben, 1 Jan, on 3A: add fold lines; Rounds 90 and 97)
    snap('final', out);
    if (t === 0) checkCentred(P.all, 'ring', { rows: [0.2, 0.8] });
    window.__info = { topGap, furnBase, size: HS.size, R, fb: S.fb, sb: S.sb, sub: sub.lines, rw, rh };
    return out;
  };
};
window.POSTER = async () => (await SETUP(__CW__))(0);
