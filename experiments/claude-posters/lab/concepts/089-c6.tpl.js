// grid: 32
// No. 089 · Concept 6 (Ben, 30 Dec: combine the experimental, moodboard-led layouts with the illustration; and "on a combined
//   day ... everything up to this point is informing the combined ones ... one of the most experimental days") · "The year /
//   ends in white" · Combined
// Built from: 088 6 (Ben's pick yesterday, from his screenshot moodboard/088/03: a dense editorial page in one ink with a
//   bright screen-printed layer over it, big type at one size in thick outlined buttons, the date as round buttons); today's c3
//   (a photocopy whose toner runs out down the sheet); 073 2D and 081 2A (a drawing printed as a one-ink photocopy that keeps
//   its lines); Round 77's spot colour kept to one object. The page's pictures are today's scamp 03 (the plough on the white road,
//   and the ridge above it) as one-ink copies and the Met's Hokusai, Morning after the Snow at Koishikawa (image-02); its copy is
//   the day's real text. Then the page runs out: from the middle down the base ink fades and breaks up, palest marks first,
//   until the bottom third is bare paper, and the red layer's buttons (Wed. 30 12, No. 089, Day 7 of 12) overprint white.
// Composition: the top two thirds an evening paper in deep green ink: two columns of copy on the left, the road picture top
//   right with the plough's frost beacon the one hint, the ridge and the Hokusai under it with numbered captions; across it a
//   red screen-printed layer, IM Fell capitals at one size in thick outlined ovals stacked from the top margin: THE YEAR / ENDS IN
//   WHITE in one, then Wed. 30 12, No. 089, Day 7 of 12. The bottom third white, the furniture and subline 1 on the bottom margin.
// Story in one line: heavy snow and ice are forecast for Scotland as polar air closes out 2026.
// Type: IM Fell English SC (the brief's display; the red layer, one size, small capitals for the lower case), Spectral (the
//   brief's text face) for the copy at 16 px, 1.04 leading (Round 112).
// Legibility: the base knocked out under the big letters' own shapes (a hair of trap), as 088 6.
// Finish and paper: the base riso on newsprint (printAll); the red layer screen, laid on as an overprint (multiply).
// Ground: paper.
// Mood check: the last evening paper of the year, running out into snow; loud on top, quiet underneath.
window.POSTER = async () => {
  const C = __CW__; seed(8871);
  const D = 'IM Fell English SC', T = 'Spectral';
  await fonts([`400 100px "${D}"`, `400 16px "${T}"`, ...(C.figFont ? [`400 100px "${C.figFont}"`] : [])]);
  const brief = await (await fetch('/site/data/latest.json')).json();
  const print = await img(C.scamp), sky = print, hok = await media('media/2026-12-30/image-02-2160.jpg');
  const out = canvas(), g = out.g;
  g.fillStyle = C.paper; g.fillRect(0, 0, W, H); snap('bg', out);
  const base = canvas();   // the editorial layer, in the base ink

  // pictures on the right: the comet print (its whole picture area) bled off the right edge, the sky and the meteorite under it
  const thrImg = (img, r, crop, thr) => { const c = canvas(), q = c.g; q.imageSmoothingQuality = 'high'; q.filter = 'grayscale(1)'; const [cx0, cy0, cw, chh] = crop; q.drawImage(img, cx0 * img.width, cy0 * img.height, cw * img.width, (chh ?? cw * r.h / r.w * img.width / img.height) * img.height, r.x, r.y, r.w, r.h); q.filter = 'none'; return { raw: c, ink: inter(lumMask(c, thr, { invert: true, blur: 0.4 }), rectMask(r)) }; };
  const px = M + 16 * GX32, PC = C.crop, pr0 = { x: px, y: M + GY32, w: W - px }; pr0.h = pr0.w * (PC[3] * print.height) / (PC[2] * print.width);
  const bP = thrImg(print, pr0, PC, C.thr ?? 0.55);
  const hx = pr0.x + (C.beacon[0] - PC[0]) / PC[2] * pr0.w, hy = pr0.y + (C.beacon[1] - PC[1]) / PC[3] * pr0.h;
  const bTop = M + 9.5 * GY32, bH = 7.5 * GY32, r1 = { x: px, y: bTop, w: 8 * GX32 - 10, h: bH }, r2 = { x: M + 24 * GX32, y: bTop, w: W - (M + 24 * GX32), h: bH };
  const bS = thrImg(sky, r1, C.crop2, C.thr2 ?? 0.7);
  const bR = thrImg(hok, r2, C.crop3, C.thr3 ?? 0.5);
  // the pictures are dragged in, no node graph: they are minor here (Ben, 30 Dec)
  [bP, bS, bR].forEach((b, i) => { if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, tint(base, C.ink)); draw(p.g, b.raw); snap(`place-cell-0${i + 1}`, p); } draw(base.g, b.ink); });

  // the copy: columns of the day's real text, repeated as a page runs on, 16 px at tight leading
  const mk = (sz) => { const q = canvas(10, 10).g; q.font = `400 ${sz}px "${T}"`; q.letterSpacing = `${-0.02 * sz}px`; return q; };
  const tx = { font: T, size: 16, weight: 400, lead: C.lead ?? 1.04, color: '#fff' };
  const paras = [brief.story.summary, ...brief.sublines, `${brief.headlines.join('. ')}.`, `Pictures: the road and the ridge, drawn for Daily Poster. ${brief.images[1].title.split(',')[0]}, ${brief.images[1].credit}, ${brief.images[1].source}.`];
  let pi = 0; const column = (x, y0, y1, w) => { const q = mk(16), pitch = 16 * tx.lead, cap = q.measureText('H').actualBoundingBoxAscent; let lines = []; while ((lines.length + 1) * pitch < y1 - y0 - cap) { lines.push(...breakLines(q, paras[pi % paras.length], w), ''); pi++; }
    lines = lines.slice(0, Math.floor((y1 - y0 - cap) / pitch) + 1); while (lines.length && !lines[lines.length - 1]) lines.pop(); block(base.g, lines, x, y0, tx); };
  const cw = 7.4 * GX32;
  column(M, M, M + 27.5 * GY32, cw); column(M + 8 * GX32, M, M + 27.5 * GY32, cw);
  const capY = bTop + bH + 10;
  block(base.g, breakLines(mk(16), `(01) The ridge, drawn for Daily Poster`, r1.w - 6), r1.x, capY, tx);
  block(base.g, breakLines(mk(16), `(02) ${brief.images[1].credit}, ${brief.images[1].source}`, r2.w - 20), r2.x, capY, tx);
  column(px, M + 19.5 * GY32, M + 28.5 * GY32, cw); column(M + 24 * GX32, M + 19.5 * GY32, M + 28.5 * GY32, W - M - (M + 24 * GX32));
  // the page runs out (today's c3): below C.fadeA the base ink breaks up in blotches, palest marks first, until C.fadeB is bare
  // paper; the furniture and subline 1 are set after, on the white, on the bottom margin
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, tint(base, C.ink)); snap('step-copy-1', p); }
  { seed(8879); const nz = noise(C.blotS ?? 26), nf = noise(1.2), w = base.width, h = base.height, id = base.g.getImageData(0, 0, w, h), d = id.data;
    for (let i = 0; i < w * h; i++) { const y = Math.floor(i / w) / K; if (y < C.fadeA) continue; const f = 1 - (y - C.fadeA) / (C.fadeB - C.fadeA) + (nz[i] - 0.5) * (C.blot ?? 0.5) + (nf[i] - 0.5) * 0.12; if (f <= 0.5) d[i * 4 + 3] = 0; }
    base.g.putImageData(id, 0, 0); }
  const furn = ['(Daily Poster)', '(No. 089)', '(Wednesday 30 December)', '(The Guardian)', '(Day 7 of 12)'];
  const sub = balance(C.sublines[0], { ...tx, minW: 150, maxW: 260, lines: [5, 5], strict: true }).lines;
  block(base.g, furn, M, H - M, { ...tx, anchor: 'bottom' }); block(base.g, sub, W - M, H - M, { ...tx, anchor: 'bottom', align: 'right' });
  draw(g, tint(base, C.ink)); snap('text-small', out);
  const dot = canvas(); dot.g.fillStyle = '#fff'; dot.g.beginPath(); dot.g.arc(hx, hy, C.dotR ?? 7, 0, Math.PI * 2); dot.g.fill(); draw(g, tint(dot, C.hl)); snap('place-head', out);

  // the green layer: big blackletter at one size, in outlined buttons stacked from the top margin, touching
  const lw = C.lw ?? 10, mq = canvas(10, 10).g;
  const sizeFor = (t, w) => { const l = setOptical(t, { font: D, weight: 400, size: 100, gap: 12, minGap: 5, word: 0.26 }); return Math.floor(100 * w / l.box.w / 8) * 8; };
  const hlines = C.hlines;
  // C.fitAll (Ben, 30 Dec, caps in three rows): the size the widest single-button row allows, then stepped down by 8 until the
  // whole stack fits above C.maxStack
  let S = C.size ?? Math.min(240, sizeFor(hlines[1], W - 2 * M - 2 * lw - (C.headPad ?? 150)));
  if (C.fitAll) { S = Math.min(C.maxS ?? 320, ...C.fitAll.map((t) => sizeFor(t, W - 2 * M - 2 * lw - (C.headPad ?? 150))));
    const nRows = hlines.length + C.rows.length; for (;;) { mq.font = `400 ${S}px "${D}"`; const ch0 = mq.measureText('H').actualBoundingBoxAscent; if (M + nRows * (ch0 + 2 * Math.round(S * 0.22)) <= C.maxStack || S <= 64) break; S -= 8; } }
  const so = { font: D, weight: 400, size: S, gap: C.gap ?? 10, minGap: 4, word: 0.24 };
  // figures at the cap height (Ben, 30 Dec: IM Fell's figures are old style, so 7 and 9 hang and 0 sits at x-height; matched to
  // the cap height of WED., NO., DAY and OF). C.figMode 'scale': Fell's own figures, each on its own layer and scaled up whole (no
  // squash) until its ink runs from the baseline to the cap height. 'sans': the figures in C.figFont, sized so its cap height (the
  // ink of its H) equals Fell's
  const capInk = setOptical('H', so).box.h;
  const figOf = (wd) => {
    if (C.figMode === 'sans') { const f0 = { ...so, font: C.figFont, weight: 400, size: 100 }, k = capInk / setOptical('H', f0).box.h; return setOptical(wd, { ...f0, size: 100 * k, gap: C.figGap ?? 4, minGap: C.figGap ?? 4 }); }
    const ds = [...wd].map((ch) => setOptical(ch, so)), tr = S * (C.figTrack ?? 0.04), pad = S * 0.6, hgt = capInk + pad * 2;
    const sc = ds.map((q) => capInk / q.box.h), wTot = ds.reduce((a, q, i) => a + q.box.w * sc[i], 0) + tr * (ds.length - 1);
    const c = canvas(wTot + pad * 2, hgt), base0 = pad + capInk; let x = pad;
    ds.forEach((q, i) => { const k = sc[i], bw = q.box.w, bh = q.box.h; c.g.drawImage(q.c, q.box.x * K, q.box.y * K, bw * K, bh * K, x, base0 - bh * k, bw * k, bh * k); x += bw * k + tr; });
    return { c, box: inkBox(c), base: base0, text: wd, o: so };
  };
  // C.kernRow (Ben, 30 Dec, on 6H): pairs kerned by hand, keyed by the row or word, { index of the right letter: thousandths }
  const kr = (t) => ({ ...so, kern: (C.kernRow || {})[t] || {} });
  const set = (t) => { if (!C.figMode || !/\d/.test(t)) return setOptical(t, kr(t));
    const ws = t.split(' ').map((wd) => (/^\d+$/.test(wd) ? figOf(wd) : setOptical(wd, kr(wd))));
    const gap = S * (so.word ?? 0.24), base0 = Math.max(...ws.map((q) => q.base)), pad = S * 0.6;
    const wTot = ws.reduce((a, q) => a + q.box.w, 0) + gap * (ws.length - 1), hMax = Math.max(...ws.map((q) => q.c.height / K + (base0 - q.base)));
    const c = canvas(wTot + pad * 2, hMax); let x = pad;
    ws.forEach((q) => { c.g.drawImage(q.c, x - q.box.x, base0 - q.base, q.c.width / K, q.c.height / K); x += q.box.w + gap; });
    return { c, box: inkBox(c), base: base0, text: t, o: so }; };
  mq.font = `400 ${S}px "${D}"`;
  const xH = mq.measureText('x').actualBoundingBoxAscent, capH = mq.measureText('H').actualBoundingBoxAscent;
  const green = canvas(), outl = canvas(), R = [], boxes = [];
  const shape = (q, b) => { q.beginPath(); if ((C.shape ?? 'pill') === 'oval') q.ellipse(b.x + b.w / 2, b.y + b.h / 2, b.w / 2 * (C.ovX ?? 1.08), b.h / 2 * (C.ovY ?? 1.1), 0, 0, Math.PI * 2); else q.roundRect(b.x, b.y, b.w, b.h, Math.min(b.h, b.w) / 2); q.stroke(); };
  // row 1: the headline, two lines interlocked, centred in one button margin to margin
  const hl = hlines.map(set), pitch = interlockPitch(hl[0], 'C', hl[1], 'C', C.lgap ?? 2);
  const vpad = C.vpad ?? Math.round(S * 0.2), hBox = { x: M + lw / 2, y: M + lw / 2, w: W - 2 * M - lw };
  const b0 = hBox.y + vpad + xH + (hl[0].base - hl[0].box.y) - (hl[0].base - hl[0].box.y);   // first baseline: the x-height top vpad below the button's top
  const base1 = hBox.y + vpad + xH; hBox.h = (base1 + pitch) - hBox.y + vpad; if (!C.split) boxes.push(hBox);   // last baseline vpad above the bottom (Round 95)
  // C.split (Ben, 30 Dec): The year and ends in white each in a button of their own, as the first two rows of the stack
  if (!C.split) R.push(place(green, hl[0], { cx: W / 2, top: base1 - (hl[0].base - hl[0].box.y) }), place(green, hl[1], { cx: W / 2, top: base1 + pitch - (hl[1].base - hl[1].box.y) }));
  // the rows under it: each button sized to its words, buttons in a row side by side, rows touching
  const rowsT = C.split ? [...hlines.map((h) => [h]), ...C.rows] : C.rows;
  const bh = capH + 2 * (C.rowPad ?? Math.round(S * 0.22)); let y = C.split ? M + lw / 2 : hBox.y + hBox.h - lw / 2 + lw / 2;
  rowsT.forEach((row) => { let x = M + lw / 2; const ls2 = row.map(set);
    // like a button: the side padding is the same in every button of the row, and shrinks if the row would run past the margin
    let hp = C.hpad ?? Math.round(bh * 0.3); const tot = (h) => ls2.reduce((a, l) => a + Math.max(bh, l.box.w + 2 * h), 0); while (hp > 12 && tot(hp) > W - 2 * M - lw) hp -= 2;
    if (C.centre) x = (W - tot(hp)) / 2;   // Ben, 30 Dec: the red buttons centred on the sheet, row by row
    row.forEach((t, j) => { const l = ls2[j], w = Math.max(bh, l.box.w + 2 * hp), b = { x, y, w, h: bh }; boxes.push(b);
      R.push(place(green, l, { cx: x + w / 2, top: y + (bh + capH) / 2 - (l.base - l.box.y) })); x += w; });
    y += bh; });
  outl.g.strokeStyle = '#fff'; outl.g.lineWidth = lw; boxes.forEach((b) => shape(outl.g, b));
  console.log('green', S, Math.round(pitch), Math.round(y), boxes.length);
  // in the reel (Ben, 30 Dec: one at a time, never the set dragged in pre-made): the first pill drawn, each next an alt-drag copy
  // of the one before, resized to its words (Round 112)
  if (CAPTURE) { const acc = canvas(); acc.g.strokeStyle = '#fff'; acc.g.lineWidth = lw;
    boxes.forEach((b, i) => { shape(acc.g, b); const p = canvas(); draw(p.g, out); draw(p.g, tint(acc, C.ring), 'multiply'); snap(i ? `dup-pill-${String(i).padStart(2, '0')}` : 'shape-pill', p); }); }
  snapLines(tint(green, C.type), R);

  const prt = (q, k) => {
    printAll(q, C, { seed: 8872, wear: 0.25 * k, spread: Math.min(0.85, 0.3 * k) });
    // legibility (Ben, 29 Dec: "what can we do to make the headline more legible over the image"): the base is knocked out
    // under the big type, as a screen printer would, so every letter prints clean in the bright ink on bare paper. Only the
    // letters' own shapes plus a hair of trap (C.trap px), no halo or box; the buttons still overprint
    if (C.knock !== false) { const ko = alphaThr(blurred(green, (C.trap ?? 1.5) * 2), 0.02); draw(q, tint(ko, C.paper)); }
    const layer = canvas(); layer.g.fillStyle = '#fff'; layer.g.fillRect(0, 0, W, H);
    draw(layer.g, tint(inkEdge(outl, 0.6, 8873), C.ring));
    printHead(layer.g, green, C.type, C.finish2 ?? 'screen', { bg: '#FFFFFF', seed: 8874, wear: 0.3 * k, spread: Math.min(0.85, 0.2 * k) });
    draw(q, layer, 'multiply', C.over ?? 1);   // the green screen layer overprinting the editorial page
  };
  inkTrials(out, prt);
  prt(g, 1); snap('printed', out);
  // one strip of masking tape over an edge, on a grid line, clear of the type (Ben, 30 Dec: tape on every concept, Rounds 23 and 24)
  if (C.tape) { const [tx0, edge, len] = C.tape; tape(g, { x: tx0 - TAPE_W / 2, y: edge === 'top' ? -20 : H - len + 20, w: TAPE_W, h: len }, C.tapeCol, 8999); snap('place-tape', out); }
  stock(g, C.stock, 8875);
  crease(g);   // the folds (Ben, 30 Dec: on every concept, Rounds 90 and 97)
  snap('final', out);
  window.__info = { S, R };
  return out;
};
