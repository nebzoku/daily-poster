// grid: 32
// No. 089 · Concept 4 (Ben, 30 Dec: "combine some of the more experimental layouts we've done, inspired by the mood boards, with
//   the illustration ... the 64 by 64 grids and the overlapping ... the one with the pink foiled letters") · "Frost at / midnight",
//   three times · Combined
// From 088 4F (his pick yesterday, from his screenshot moodboard/088/04, the club line-up on a translucent grid sheet): the headline
//   repeated as three line-up entries ranged right and cropped by the edge, each with a day label on a fill set by its cap height,
//   a sheet of tracing paper laid over everything that lies flat in the middle and lifts towards the edges, the first and last
//   entries under it, frosted, the middle one printed sharp on top with its label in the hot colour, and holes through the paper
//   where the sheet underneath shows sharp.
// Changed: under the tracing paper is today's drawing (scamp 02, the woman at her frosted kitchen window, as drawn), so the
//   tracing paper becomes the frost on the glass. No holes (Ben, 30 Dec: the burn holes only worked for fireballs): the frost is
//   simply thinnest where she is looking, round the window and her face, and thickens towards the edges of the pane, as it
//   forms from the frame inwards, so the woman and the frost-blue snowflake stay nearly sharp and the rest goes white. The digits are gone (no data to tell); the labels are the three cold nights of the forecast: Tuesday 29th,
//   Wednesday 30th (tonight, on top, in red) and Thursday 31st.
// Composition: the drawing full bleed under a sheet of frost that whitens and softens it, soft at the corners and nearly clear
//   in the middle, the 32-grid's hairlines under it. Three entries of Frost at / midnight down the sheet in PP Neue York Condensed
//   Black, ranged right and run off the right edge; the middle one dark and sharp on top, edge to edge. 
//   The furniture and subline 1 printed on the frost on the top margin; the last entry runs off the bottom edge.
// Story in one line: heavy snow and ice are forecast for Scotland as polar air arrives at the end of 2026.
// Everyday thing: a frosted window you wipe clear with your hand to look in; a three-night forecast.
// Type: PP Neue York (type-specimens.md, 20 Dec: Condensed is "taller and tighter for headlines", samples in sentence case,
//   pairs well with Frama, Lettra Mono, Editorial Old, Fragment): Condensed Black in sentence case; Normal Medium for the
//   labels, Normal Regular for the small type.
// Finish and paper: the sheet under the frost printed with printSheet (a drawing, Round 107), the entries under it riso; the layer
//   on top riso too (one finish per layer, Round 112) on uncoated.
// Headline arrangement: the headline block repeated three times down the sheet (Round 68), ranged right.
// Ground: the drawing (deep green) under white frost; reads pale.
// Mood check: hushed, cold, someone looking in; a three-night line-up of frost.
window.POSTER = async () => {
  const C = __CW__; seed(8841);
  const D = 'PPNeueYork-CondensedBlack', B = 'PPNeueYork-NormalMedium', T = 'PPNeueYork-NormalRegular';
  await fonts([`400 100px "${D}"`, `400 24px "${B}"`, `400 16px "${B}"`, `400 16px "${T}"`]);
  const out = canvas(), g = out.g;
  g.fillStyle = C.paper; g.fillRect(0, 0, W, H); snap('bg', out);
  // the drawing under it all, as drawn, snapped to the day's colours, line work kept
  const sc = await img(C.scamp), src = canvas(); src.g.filter = `blur(${C.soft * K / 2}px)`; cover(src.g, sc, { x: 0, y: 0, w: W, h: H }, { fy: C.fy }); src.g.filter = 'none';
  snapPalette(src, C.cols, C.remap || {});
  { const sh = canvas(); cover(sh.g, sc, { x: 0, y: 0, w: W, h: H }, { fy: C.fy }); const a = sh.g.getImageData(0, 0, sh.width, sh.height), b = src.g.getImageData(0, 0, src.width, src.height), ad = a.data, bd = b.data;
    for (let p = 0; p < ad.length; p += 4) if (0.2126 * ad[p] + 0.7152 * ad[p + 1] + 0.0722 * ad[p + 2] < C.lineLum) { bd[p] = bd[p + 1] = bd[p + 2] = 0; } src.g.putImageData(b, 0, 0); }
  draw(g, src); snap('place-illustration', out);
  const trY = H;   // the tracing paper bleeds off every edge (Ben, 29 Dec: the edge and its shadow didn't feel real)

  // the headline block, its widest line edge to edge, ranged right, interlocked
  const texts = C.lines;
  const HS = inkSafe(texts, { font: D, weight: 400, size: 176, gap: C.gap ?? 6, minGap: 3, word: 0.2 }, C.maxW ?? W - 2 * M, { finish: C.finish });
  const pitch = interlockPitch(HS.lines[0], 'R', HS.lines[1], 'R', C.lgap ?? 2);
  const base = (t) => t.base - t.box.y, rows = C.rows ?? [2.5, 12.5, 22.5], shift = C.shift ?? [5, 0, 3];
  const heads = [canvas(), canvas(), canvas()], R = [], RB = [];
  rows.forEach((r, k) => { const b0 = M + r * GY32 + base(HS.lines[0]), dx = shift[k] * GX32;
    const a = place(heads[k], HS.lines[0], { right: W - M + dx, top: b0 - base(HS.lines[0]) }), b = place(heads[k], HS.lines[1], { right: W - M + dx, top: b0 + pitch - base(HS.lines[1]) }); R.push(a, b); RB.push([a, b]); });
  console.log('head', HS.size, Math.round(pitch), R.map((r) => Math.round(r.y)).join(' '), 'end', Math.round(R[5].y + R[5].h));
  const cl = C.clear ?? 10, hits = (x, y, w, h) => RB[1].some((r) => x < r.x + r.w + cl && x + w > r.x - cl && y < r.y + r.h + cl && y + h > r.y - cl);

  const digU = [], digT = [];
  // the day labels (Ben, 29 Dec, with a close crop of the reference: "the type should be larger and the bounding box tight to
  // the text, like a fill layer behind the type defined by cap height, not an actual drawn square"): the day at C.labS px in
  // Bold, the ordinal raised to the cap height at 0.6 size, the fill from just above the cap height to just under the baseline
  // (descenders poke out), 0.12 em past the ink at the left, running to the margin at the right; its foot just above the
  // entry's first cap line, so it sits on the entry like the reference's
  const labels = C.labels, LS = C.labS ?? 64, boxU = canvas(), boxT = canvas(), labU = canvas(), labT = canvas();
  rows.forEach((r, k) => { const [main, ord] = labels[k], on = k === 1, q = (on ? labT : labU).g, f1 = `400 ${LS}px "${B}"`, f2 = `400 ${Math.round(LS * 0.6)}px "${B}"`;
    q.font = f1; q.letterSpacing = `${-0.03 * LS}px`; const capL = q.measureText('H').actualBoundingBoxAscent, w1 = q.measureText(main).actualBoundingBoxRight;
    q.font = f2; q.letterSpacing = `${-0.02 * LS}px`; const w2 = q.measureText(ord).actualBoundingBoxRight, capS = q.measureText('H').actualBoundingBoxAscent;
    const pad = 0.12 * LS, x0 = W - M - pad - (w1 + 0.04 * LS + w2), fillBot = M + r * GY32 - (C.labGap ?? 6), bl = fillBot - 0.08 * LS, fillTop = bl - capL - 0.08 * LS;
    q.fillStyle = '#fff'; q.font = f1; q.letterSpacing = `${-0.03 * LS}px`; q.fillText(main, x0, bl); q.font = f2; q.letterSpacing = `${-0.02 * LS}px`; q.fillText(ord, x0 + w1 + 0.04 * LS, bl - capL + capS);
    const bq = (on ? boxT : boxU).g; bq.fillStyle = '#fff'; bq.fillRect(x0 - pad, fillTop, W - M - (x0 - pad), fillBot - fillTop); });
  draw(g, tint(boxU, C.boxU ?? C.box)); draw(g, tint(labU, C.boxTextU ?? C.boxText)); snap('shape-labels', out);

  // small type below the paper's edge, on the bare sheet: furniture and sublines 1 and 2, three lines each, last baselines on
  // the bottom margin
  const tx = { font: T, size: 16, weight: 400, lead: 1.15 };
  const furn = C.furn3;
  const subs = C.sublines.map((s) => balance(s, { ...tx, minW: 150, maxW: 340, lines: [3, 3], strict: true }));
  const sm = canvas(); [[furn, 0], [subs[0].lines, C.subCol ?? 11]].forEach(([ls, c]) => block(sm.g, ls, M + c * GX32, M, { ...tx }));   // on the top margin, printed on the frost
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, tint(sm, C.text)); snap('text-small', p); }   // printed on top of the tracing paper (below)

  // the entries under the paper
  const under = canvas(); draw(under.g, heads[0]); draw(under.g, heads[2]);
  snapLines(tint(union(heads[0], heads[1], heads[2]), C.type), R);
  // the sheet under the tracing paper is printed first, as one inked sheet
  const prU = (q, k) => { // the grid lies under the tracing paper with the rest (Ben, 29 Dec), so the paper's varying frost softens it
    draw(q, tint(grid, C.grid), 'source-over', C.gridA ?? 0.8); printSheet(q, C, { seed: 8842, bg: C.paper, wear: 0.18 * k, spread: Math.min(0.85, 0.45 * k), calm: C.calm ?? 0.6 }); printHead(q, under, C.typeU ?? C.type, C.finish, { bg: C.paper, seed: 8843, wear: (HS.ink.wear || 0.35) * k, spread: Math.min(0.85, (HS.ink.spread || 0.3) * k) })
 };

  // the tracing paper: what's under it softened and frosted, a faint fibre, its edge and a shadow; the grid printed on it
  const [fx, fy] = C.focus ?? [0.42, 0.5], lift = canvas(); { const q = lift.g, gr = q.createRadialGradient(fx * W, fy * H, H * (C.focusR0 ?? 0.12), fx * W, fy * H, H * (C.focusR1 ?? 0.78));
    gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.55, 'rgba(255,255,255,0.55)'); gr.addColorStop(1, 'rgba(255,255,255,1)'); q.fillStyle = gr; q.fillRect(0, 0, W, H); }
  // burn holes (Ben, 29 Dec: "simulate some burn holes in the tracing paper to link the visual to the headline ... subtle"):
  // where the paper has burnt away the sheet under it shows sharp, unfrosted; each hole has a thin charred rim and a soft scorch
  // round it in the palette's deep maroon, never over the peak entry on top. C.holes: [x, y, r] in design px
  // three larger holes where Ben marked them (29 Dec): top left over the evening rows, under the peak entry round the hot
  // digits, and bottom right on the last entry. [cx, cy, rx, ry] in design px; the outline wobbles at several scales so it reads
  // as burnt, with a scalloped small-scale edge
  const HO = C.holes;
  // edges as a real burn leaves them (Ben, 29 Dec, with a photo): an uneven outline of straight chips and sharp points at
  // irregular steps, a few deeper bites and spikes; a thick uneven char band; a wide scorch, darker near the edge, patchy
  const holeM = canvas(); seed(8890); HO.forEach(([hx, hy, rx, ry]) => { const q = holeM.g, fs = [2, 3, 5], am = C.wob ?? [0.12, 0.08, 0.04], ph = fs.map(() => rand() * 6.28); q.fillStyle = '#fff'; q.beginPath();
    for (let a = 0; a < 360;) { const t = a * Math.PI / 180; let rr = 1; fs.forEach((f, i) => { rr += am[i] * Math.sin(f * t + ph[i]); }); rr += (rand() - 0.5) * (C.chip ?? 0.05); const u = rand(); if (C.chip === 0) {} else if (u < 0.035) rr += 0.08 + rand() * 0.06; else if (u < 0.08) rr -= 0.06 + rand() * 0.05;
      q.lineTo(hx + rx * rr * Math.cos(t), hy + ry * rr * Math.sin(t)); a += 2.5 + rand() * (rand() < 0.35 ? 9 : 4); } q.closePath(); q.fill(); });
  seed(8893); const patch = (() => { const f = noise(28), c = canvas(), id = c.g.createImageData(c.width, c.height), dd = id.data; for (let p = 0; p < f.length; p++) { dd[p * 4] = dd[p * 4 + 1] = dd[p * 4 + 2] = 255; dd[p * 4 + 3] = Math.round(clamp(0.35 + f[p] * 0.9) * 255); } c.g.putImageData(id, 0, 0); return c; })();
  // the burn as one continuous blend (Ben, 29 Dec: no visible line where a hard rim stops and a shadow starts): three soft
  // falloffs from the hole's edge outward, tight and dark, middle, wide and patchy, each full strength right at the edge.
  // C.burn: their colours, inner to outer (maroon browns by default; E runs magenta through green into the paper)
  const fall = (r, boost) => { const c = canvas(); const b0 = blurred(holeM, r); for (let i = 0; i < boost; i++) draw(c.g, b0); draw(c.g, holeM, 'destination-out'); return c; };
  const BURN = C.burn ?? ['#400810', '#674040', '#8E5A5A'];
  const BR = C.burnR ?? [5, 18, 46], BA = C.burnA ?? [1, 0.9, 0.5];
  const burnL = [fall(BR[0], 3), fall(BR[1], 3), (() => { const c = fall(BR[2], 2); draw(c.g, patch, 'destination-in'); return c; })()];
  const rimM = burnL[0];
  const lastSee = [null];
  const trace = (q) => {
    const src = canvas(); draw(src.g, q.canvas);
    q.save(); q.beginPath(); q.rect(0, 0, W, trY); q.clip();
    // the blur varies across the sheet (Ben, 29 Dec, from the reference: the tracing paper lies close to the page in one place
    // and lifts away elsewhere, so what's under it is nearly sharp there and softer towards the edges): a lightly blurred copy,
    // and a heavily blurred one shown through a radial gradient that is clear at C.focus and full at the sheet's corners
    const bl = (r) => { const c = canvas(); c.g.filter = `blur(${r * K}px)`; draw(c.g, src); c.g.filter = 'none'; return c; };
    draw(q, bl(C.softIn ?? 0.6)); const far = bl(C.softOut ?? 3.4); draw(far.g, lift, 'destination-in'); draw(q, far);
    q.fillStyle = C.trace; q.globalAlpha = C.frost ?? 0.6; q.fillRect(0, 0, W, trY); q.globalAlpha = 1;
    seed(8849); const f = noise(3, W, H), c = canvas(), id = c.g.createImageData(c.width, c.height), d = id.data;
    for (let p = 0; p < f.length; p++) { const v = 128 + (f[p] - 0.5) * 60; d[p * 4] = d[p * 4 + 1] = d[p * 4 + 2] = v; d[p * 4 + 3] = 255; }
    c.g.putImageData(id, 0, 0); draw(q, c, 'soft-light', 0.35); q.restore();
    [2, 1].forEach((i) => draw(q, tint(burnL[i], BURN[i]), C.burnOp ?? 'multiply', BA[i]));   // the scorch, outer then middle
    const see = canvas(); draw(see.g, src); draw(see.g, holeM, 'destination-in'); draw(q, see); lastSee[0] = see;   // through the hole: the sheet, sharp
    draw(q, tint(burnL[0], BURN[0]), 'source-over', BA[0]);                                                         // the char, soft into the scorch
  };
  const grid = canvas(), gg = grid.g; gg.fillStyle = '#fff';
  for (let i = 0; i <= 32; i++) { gg.fillRect(Math.round((M + i * GX32) * 2) / 2 - 0.5, 0, 1, trY); const y = M + i * GY32; if (y < trY - 1) gg.fillRect(0, Math.round(y * 2) / 2 - 0.5, W, 1); }

  // the layer on top of the paper: the peak entry, its label and the hot digits
  const top = (q, k) => {
    // the label printed with the headline's own finish (Ben, 29 Dec: Sunday looked too noisy beside the black of ring)
    printHead(q, boxT, C.box, C.finish, { bg: C.trace, seed: 8845, wear: (HS.ink.wear || 0.35) * k, spread: Math.min(0.85, (HS.ink.spread || 0.3) * k) });
    printHead(q, labT, C.boxText, C.finish, { bg: C.box, seed: 8846, wear: (HS.ink.wear || 0.35) * k, spread: Math.min(0.85, (HS.ink.spread || 0.3) * k) });
    draw(q, typePrint(sm, 16, C.text, { seed: 8850 }));
    printHead(q, heads[1], C.type, C.finish, { bg: C.trace, seed: 8844, wear: (HS.ink.wear || 0.35) * k, spread: Math.min(0.85, (HS.ink.spread || 0.3) * k) });
  };
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, tint(under, C.type)); prU(p.g, 1); snap('step-under-1', p); trace(p.g); snap('place-tracing', p); }
  // the holes burn through everything printed on the tracing paper too (Ben, 29 Dec: "it would effectively burn away that piece
  // of paper"): after the top layer, the sheet under each hole is laid back in and the charred rim over the cut type
  const full = (q, k) => { prU(q, k); trace(q); top(q, k); draw(q, lastSee[0]); [2, 1].forEach((i) => draw(q, tint(burnL[i], BURN[i]), C.burnOp ?? 'multiply', BA[i])); draw(q, tint(burnL[0], BURN[0]), 'source-over', BA[0]); };
  inkTrials(out, full);
  full(g, 1); snap('printed', out);
  stock(g, C.stock, 8851); snap('final', out);
  window.__info = { size: HS.size, R };
  return out;
};

function snapPalette(c, cols, remap) {
  const hx = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), P = cols.map(hx), to = cols.map((h, i) => (remap[h] ? hx(remap[h]) : P[i]));
  const id = c.g.getImageData(0, 0, c.width, c.height), d = id.data;
  for (let p = 0; p < d.length; p += 4) { if (!d[p + 3]) continue; let bi = 0, bd = 1e9;
    for (let i = 0; i < P.length; i++) { const q = P[i], v = (d[p] - q[0]) ** 2 + (d[p + 1] - q[1]) ** 2 + (d[p + 2] - q[2]) ** 2; if (v < bd) { bd = v; bi = i; } }
    d[p] = to[bi][0]; d[p + 1] = to[bi][1]; d[p + 2] = to[bi][2]; }
  c.g.putImageData(id, 0, 0);
}
