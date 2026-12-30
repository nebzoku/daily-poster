// grid: 32
// No. 088 · Concept 4 (concept 1 reworked, Ben, 29 Dec: "try it in sentence case like the original example and maybe repeat
//   the headline a few times ... explore layers, a tracing paper effect with some of the type and numbers appearing under the
//   paper and others printed on top") · "Fireballs ring / in the year", three times · MOODBOARD day
// From Ben's screenshot moodboard/088/04 (the club line-up on a translucent grid sheet: entries of big tight black grotesque
//   names in mixed case, ranged right and cropped by the left edge, each with a red day label in a box at its top right, rows of
//   small coloured numbers in the grid's cells between them; the grid printed on a translucent sheet with print showing
//   through it).
// Taken: the line-up of entries (the headline repeated three times as three entries, each with its day label), sentence case
//   like the reference's names, the entries cropped by the edge, digits in the cells between them, and the translucent sheet.
// Changed: the digits are the shower's calendar (as concept 1: sixteen nights from 28 December to 12 January, quarter hours
//   from 18:00 to 08:00, a modelled meteor rate 1 to 9 in each cell, coloured by value, the one 9 sugarplum). The day labels
//   are the shower's three dates: Monday 28th (it began), Sunday 3rd (the peak night) and Tuesday 12th (it ends). The tracing
//   paper does the story's work: a sheet of it lies over everything down to row 30, the grid printed on it. Underneath, seen
//   frosted through it, are the first and last entries, their labels, the dates and the quiet digits; printed on top of it,
//   sharp, are only the peak: the middle entry, its Sunday 3rd label and the hot digits of 5 and over, so the burst of the
//   shower lifts off the page. Palette, words and data are today's.
// Composition: pale paper with a sheet of tracing paper laid over all of it, bleeding off every edge, its grid of hairlines
//   printed on it; the paper lies flat near the middle and lifts towards the edges, so the grid and everything under it go
//   from crisp to soft across the sheet. Three entries of the headline in PP Radio
//   Grotesk Black sentence case, two lines each, Fireballs ring and in the year ranged right, stacked down the sheet. The first
//   and third sit under the tracing paper, frosted pale and soft, pushed right so their ends run off the edge; the middle one
//   is printed on top, black and sharp, edge to edge. A maroon box with a day label sits at the top right of each entry. Small
//   digits, each pinned to the top right of its cell, fill the grid round the entries, most frosted under the paper, a hot stripe of maroon and green ones on top. The furniture and the brief's first two
//   sublines are printed on the tracing paper along the bottom margin.
// Story in one line: the Quadrantids, known for bright fireballs, run from 28 December to 12 January, best on 3 and 4 January.
// Everyday thing: a gig line-up poster, a timetable on a sheet of tracing paper pinned over a calendar.
// Type: PP Radio Grotesk (type-specimens.md: no sample sentences, so the case is free): Black in sentence case, as the
//   reference's names; Bold for the digits and labels; Regular for the small type.
// Finish and paper: letterpress on smooth for the sheet under the tracing paper (printAll); the layer on top printed after it
//   (printHead for the peak entry, typePrint for its digits and label), then the paper over all.
// Headline arrangement: the headline block repeated three times down the sheet (Round 68), ranged right like the reference.
// Sublines: 2 doesn't name the shower read cold, so 1 is set beside it (Round 85).
// Ground: paper.
// Burn holes: three holes burnt through the tracing paper (C.holes), the sheet sharp through them, charred rims.
// Mood check: a line-up of nights, the main act on top; layered and tactile, not cold.
window.POSTER = async () => {
  const C = __CW__; seed(8841);
  const D = 'PPRadioGrotesk-Black', B = 'PPRadioGrotesk-Bold', T = 'PPRadioGrotesk-Regular';
  await fonts([`400 100px "${D}"`, `400 24px "${B}"`, `400 16px "${B}"`, `400 16px "${T}"`]);
  const out = canvas(), g = out.g;
  g.fillStyle = C.paper; g.fillRect(0, 0, W, H); snap('bg', out);
  const trY = H;   // the tracing paper bleeds off every edge (Ben, 29 Dec: the edge and its shadow didn't feel real)

  // the headline block: Fireballs ring / in the year, Fireballs ring edge to edge, ranged right, interlocked
  const texts = ['Fireballs ring', 'in the year'];
  const HS = inkSafe(texts, { font: D, weight: 400, size: 176, gap: C.gap ?? 6, minGap: 3, word: 0.2 }, W - 2 * M, { finish: C.finish });
  const pitch = interlockPitch(HS.lines[0], 'R', HS.lines[1], 'R', C.lgap ?? 2);
  const base = (t) => t.base - t.box.y, rows = C.rows ?? [2.5, 12.5, 22.5], shift = C.shift ?? [5, 0, 3];
  const heads = [canvas(), canvas(), canvas()], R = [], RB = [];
  rows.forEach((r, k) => { const b0 = M + r * GY32 + base(HS.lines[0]), dx = shift[k] * GX32;
    const a = place(heads[k], HS.lines[0], { right: W - M + dx, top: b0 - base(HS.lines[0]) }), b = place(heads[k], HS.lines[1], { right: W - M + dx, top: b0 + pitch - base(HS.lines[1]) }); R.push(a, b); RB.push([a, b]); });
  console.log('head', HS.size, Math.round(pitch), R.map((r) => Math.round(r.y)).join(' '), 'end', Math.round(R[5].y + R[5].h));
  const cl = C.clear ?? 10, hits = (x, y, w, h) => RB[1].some((r) => x < r.x + r.w + cl && x + w > r.x - cl && y < r.y + r.h + cl && y + h > r.y - cl);

  // the model (as concept 1)
  const tp = 7 + 3.5 / 24, lat = 52 * Math.PI / 180, dec = 49.5 * Math.PI / 180, ra = 15.33;
  const rate = (n, s) => { const hr = 18 + s / 4, t = n + hr / 24, z = 1.5 + 110 * Math.exp(-0.5 * ((t - tp) / 0.3) ** 2) + 14 * Math.exp(-0.5 * ((t - tp) / 1.6) ** 2);
    const lst = (6.43 + 0.0657 * n + 1.0027 * hr) % 24, Ha = (lst - ra) * Math.PI / 12, alt = Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(Ha); return z * Math.max(0.05, alt); };
  let mx = 0, arg = null; const val = []; for (let n = 0; n < 16; n++) { val.push([]); for (let s = 0; s < 56; s++) { const r = rate(n, s); val[n].push(r); if (r > mx) { mx = r; arg = [n, s]; } } }
  const digit = (n, s) => (n === arg[0] && s === arg[1] ? 9 : Math.min(8, Math.max(1, Math.ceil(9 * Math.pow(val[n][s] / mx, C.gamma ?? 0.5)))));

  // the dates along the top row (under the paper)
  const dates = ['28', '29', '30', '31', '01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'];
  const dateM = canvas(); dates.forEach((d, n) => { const r = g32(2 * n, 0, 2, 1), q = dateM.g; q.font = `400 16px "${B}"`; q.letterSpacing = '-0.32px'; q.fillStyle = '#fff'; q.textAlign = 'center'; const m = q.measureText('0'); q.fillText(d, r.x + r.w / 2, r.y + r.h / 2 + m.actualBoundingBoxAscent / 2); });
  draw(g, tint(dateM, C.date)); snap('text-dates', out);

  // the digits: under the paper below 5, on top of it from 5 up; they clear only the entry on top. The frosted entries under
  // the paper print over the quiet digits, and the hot digits on top cross them, so the sheet reads in layers
  const digU = Array.from({ length: 10 }, () => canvas()), digT = Array.from({ length: 10 }, () => canvas());
  for (let n = 0; n < 16; n++) for (let s = 0; s < 56; s++) { const r = g32(2 * n + (s % 2), 1 + (s >> 1), 1, 1); if (r.y + r.h > M + 29 * GY32 || hits(r.x + r.w - 22, r.y + 4, 18, 20)) continue;
    const v = digit(n, s), q = (v >= (C.topFrom ?? 5) ? digT : digU)[v].g; q.font = `400 24px "${B}"`; q.fillStyle = '#fff'; q.textAlign = 'right'; const m = q.measureText(String(v)), pd = C.cellPad ?? 4; q.fillText(String(v), r.x + r.w - pd - m.actualBoundingBoxRight * 0, r.y + pd + m.actualBoundingBoxAscent); }   // pinned to the cell's top right corner (Ben, 29 Dec)
  // each digit with a soft halo of its own ink, as the reference's riso numbers have
  for (let v = 1; v <= 9; v++) draw(g, tint(digU[v], C.dc[v - 1]));
  snap('text-digits', out);

  // the day labels (Ben, 29 Dec, with a close crop of the reference: "the type should be larger and the bounding box tight to
  // the text, like a fill layer behind the type defined by cap height, not an actual drawn square"): the day at C.labS px in
  // Bold, the ordinal raised to the cap height at 0.6 size, the fill from just above the cap height to just under the baseline
  // (descenders poke out), 0.12 em past the ink at the left, running to the margin at the right; its foot just above the
  // entry's first cap line, so it sits on the entry like the reference's
  const labels = C.labels ?? [['Monday 28', 'th'], ['Sunday 3', 'rd'], ['Tuesday 12', 'th']], LS = C.labS ?? 64, boxU = canvas(), boxT = canvas(), labU = canvas(), labT = canvas();
  rows.forEach((r, k) => { const [main, ord] = labels[k], on = k === 1, q = (on ? labT : labU).g, f1 = `400 ${LS}px "${B}"`, f2 = `400 ${Math.round(LS * 0.6)}px "${B}"`;
    q.font = f1; q.letterSpacing = `${-0.03 * LS}px`; const capL = q.measureText('H').actualBoundingBoxAscent, w1 = q.measureText(main).actualBoundingBoxRight;
    q.font = f2; q.letterSpacing = `${-0.02 * LS}px`; const w2 = q.measureText(ord).actualBoundingBoxRight, capS = q.measureText('H').actualBoundingBoxAscent;
    const pad = 0.12 * LS, x0 = W - M - pad - (w1 + 0.04 * LS + w2), fillBot = M + r * GY32 - (C.labGap ?? 6), bl = fillBot - 0.08 * LS, fillTop = bl - capL - 0.08 * LS;
    q.fillStyle = '#fff'; q.font = f1; q.letterSpacing = `${-0.03 * LS}px`; q.fillText(main, x0, bl); q.font = f2; q.letterSpacing = `${-0.02 * LS}px`; q.fillText(ord, x0 + w1 + 0.04 * LS, bl - capL + capS);
    const bq = (on ? boxT : boxU).g; bq.fillStyle = '#fff'; bq.fillRect(x0 - pad, fillTop, W - M - (x0 - pad), fillBot - fillTop); });
  draw(g, tint(boxU, C.box)); draw(g, tint(labU, C.boxText)); snap('shape-labels', out);

  // small type below the paper's edge, on the bare sheet: furniture and sublines 1 and 2, three lines each, last baselines on
  // the bottom margin
  const tx = { font: T, size: 16, weight: 400, lead: 1.15 };
  const furn = ['(Daily Poster)', '(No. 088, Day 6 of 12, BBC News)', '(Tuesday 29 December)'];
  const subs = C.sublines.map((s) => balance(s, { ...tx, minW: 150, maxW: 340, lines: [3, 3], strict: true }));
  const sm = canvas(); [[furn, 0], [subs[0].lines, 12], [subs[1].lines, 22]].forEach(([ls, c]) => block(sm.g, ls, M + c * GX32, H - M, { ...tx, anchor: 'bottom' }));
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, tint(sm, C.text)); snap('text-small', p); }   // printed on top of the tracing paper (below)

  // the entries under the paper
  const under = canvas(); draw(under.g, heads[0]); draw(under.g, heads[2]);
  snapLines(tint(union(heads[0], heads[1], heads[2]), C.type), R);
  // the sheet under the tracing paper is printed first, as one inked sheet
  const prU = (q, k) => { // the grid lies under the tracing paper with the rest (Ben, 29 Dec), so the paper's varying frost softens it
    draw(q, tint(grid, C.grid)); draw(q, tint(grid, C.grid)); draw(q, tint(grid, C.grid), 'source-over', 0.5); printAll(q, C, { seed: 8842, wear: 0.2 * k, spread: Math.min(0.85, 0.25 * k) }); printHead(q, under, C.type, C.finish, { bg: C.paper, seed: 8843, wear: (HS.ink.wear || 0.35) * k, spread: Math.min(0.85, (HS.ink.spread || 0.3) * k) })
    for (let v = 1; v <= 9; v++) draw(q, tint(blurred(digU[v], C.halo ?? 5), C.dc[v - 1]), 'source-over', 0.3);
    // the base sheet is a heavier, grainier stock than the tracing paper over it (Ben, 30 Dec)
    if (C.baseStock) stock(q, C.baseStock, 8852); };   // each digit's soft riso halo, after the print so it isn't snapped to a plate

  // the tracing paper: what's under it softened and frosted, a faint fibre, its edge and a shadow; the grid printed on it
  const [fx, fy] = C.focus ?? [0.42, 0.5], lift = canvas(); { const q = lift.g, gr = q.createRadialGradient(fx * W, fy * H, H * (C.focusR0 ?? 0.12), fx * W, fy * H, H * (C.focusR1 ?? 0.78));
    gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.55, 'rgba(255,255,255,0.55)'); gr.addColorStop(1, 'rgba(255,255,255,1)'); q.fillStyle = gr; q.fillRect(0, 0, W, H); }
  // burn holes (Ben, 29 Dec: "simulate some burn holes in the tracing paper to link the visual to the headline ... subtle"):
  // where the paper has burnt away the sheet under it shows sharp, unfrosted; each hole has a thin charred rim and a soft scorch
  // round it in the palette's deep maroon, never over the peak entry on top. C.holes: [x, y, r] in design px
  // three larger holes where Ben marked them (29 Dec): top left over the evening rows, under the peak entry round the hot
  // digits, and bottom right on the last entry. [cx, cy, rx, ry] in design px; the outline wobbles at several scales so it reads
  // as burnt, with a scalloped small-scale edge
  const HO = C.holes ?? [[168, 400, 158, 172], [488, 948, 124, 106], [916, 1356, 98, 58]];
  // edges as a real burn leaves them (Ben, 29 Dec, with a photo): an uneven outline of straight chips and sharp points at
  // irregular steps, a few deeper bites and spikes; a thick uneven char band; a wide scorch, darker near the edge, patchy
  const holeM = canvas(); seed(8890); HO.forEach(([hx, hy, rx, ry]) => { const q = holeM.g, fs = [2, 3, 5], am = [0.12, 0.08, 0.04], ph = fs.map(() => rand() * 6.28); q.fillStyle = '#fff'; q.beginPath();
    for (let a = 0; a < 360;) { const t = a * Math.PI / 180; let rr = 1; fs.forEach((f, i) => { rr += am[i] * Math.sin(f * t + ph[i]); }); rr += (rand() - 0.5) * 0.05; const u = rand(); if (u < 0.035) rr += 0.08 + rand() * 0.06; else if (u < 0.08) rr -= 0.06 + rand() * 0.05;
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
    for (let v = 1; v <= 9; v++) { draw(q, tint(blurred(digT[v], C.halo ?? 5), C.dc[v - 1]), 'source-over', 0.35); draw(q, typePrint(digT[v], 24, C.dc[v - 1], { seed: 8847 + v })); }
    draw(q, typePrint(sm, 16, C.text, { seed: 8850 }));
    printHead(q, heads[1], C.type, C.finish, { bg: C.trace, seed: 8844, wear: (HS.ink.wear || 0.35) * k, spread: Math.min(0.85, (HS.ink.spread || 0.3) * k) });
  };
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, tint(under, C.type)); prU(p.g, 1); snap('step-under-1', p); trace(p.g); snap('place-tracing', p); }
  // the holes burn through everything printed on the tracing paper too (Ben, 29 Dec: "it would effectively burn away that piece
  // of paper"): after the top layer, the sheet under each hole is laid back in and the charred rim over the cut type
  // the tracing paper's edge casts a very soft shadow onto the base sheet inside each hole, so the hole reads as a layer above
  // the paper (Ben, 30 Dec): the hole shifted down and right, what it leaves uncovered near the top-left rim, blurred
  const holeShadow = (() => { const sh = canvas(); draw(sh.g, holeM); const mv = canvas(); mv.g.drawImage(holeM, (C.shDx ?? 5), (C.shDy ?? 7), W, H); draw(sh.g, mv, 'destination-out');
    return inter(blurred(sh, C.shBlur ?? 6), holeM); })();
  const full = (q, k) => { prU(q, k); trace(q); top(q, k); draw(q, lastSee[0]); if (C.holeShadow) draw(q, tint(holeShadow, C.holeShadow), 'multiply', C.shA ?? 0.35); [2, 1].forEach((i) => draw(q, tint(burnL[i], BURN[i]), C.burnOp ?? 'multiply', BA[i])); draw(q, tint(burnL[0], BURN[0]), 'source-over', BA[0]); };
  inkTrials(out, full);
  full(g, 1); snap('printed', out);
  stock(g, C.stock, 8851);
  crease(g); for (let i = 0; i < (C.foldsStrong ?? 0); i++) crease(g);   // the folds (Ben, 30 Dec: more obvious, laid on again)
  snap('final', out);
  window.__info = { size: HS.size, R };
  return out;
};
