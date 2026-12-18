// No. 077 · Concept 2 · Grid 32 · "ANATOMY OF A / PASSING HOUR" · Necto Mono (the brief's display face), all caps.
// grid: 32
// Composition: A dark green sheet. Across the top margin two lines of mono capitals, ANATOMY OF A / PASSING HOUR, the
//   same twelve characters each, so the block is a perfect rectangle edge to edge. Below it an antique hourglass,
//   thresholded into the one lime ink, stands on the sheet's centre line and runs off the bottom edge. Across its
//   narrow waist runs a ruler of 61 thin bars, one per minute from 0 to 60, margin to margin, every fifth bar taller;
//   inside each bar the hourglass prints the other way round, so the glass reads as sliced into minutes. The bar on
//   the centre line, minute 30, where the sand falls through the neck, is indigo. Minute numbers (0, 15, 45, 60) sit under the
//   ruler at text size, the 30 left to the indigo bar (its label would sit on the sand); the furniture and the brief's first subline sit in the two bottom corners, either side of the glass.
// Story in one line: Jim Al-Khalili, giving this year's Royal Institution Christmas lectures on time, explains why the
//   years seem to speed up as we age.
// Everyday thing: an hourglass, the oldest picture of time running out; a ruler.
// Visual idea (an hour + a ruler of its minutes = an anatomy of it): the hour taken apart into sixty slices, the
//   passing minute the one in colour.
// Image: design-06, the antique hourglass with sand flowing (the brief's own, and an hour glass is an hour); its dark
//   studio ground prints as the sheet, the rim light and sand as the lime. Its table is cropped off below the frame.
// Moodboard: digest 2026-w51, Imagery and treatment: "A row of bars laid over the photo" (Together for Sphere: the
//   logo's ring of 24 segments unrolled into a line of bars, laid over photographs as a data highlight). Here the
//   clock's 60 minute ticks unrolled into a line of bars across the photo. The ruler band sits on 32-grid rows.
// Type: Necto Mono (Collletttivo), the brief's display face, in caps: a mono's even tick suits a ruler of minutes, and
//   twelve characters to a line make the block square. Small type in Libre Baskerville, the brief's text face.
// Headline arrangement: one block on the top margin, centred, the image hanging below it.
// Finish and paper: copy on photocopy: an anatomy plate photocopied from a reference book; the colour-ground concept.
// Highlight: the minute-30 bar at the neck.
// Mood check: precise and a little eerie in the dark, but the lime keeps it bright; not a memento mori.
window.POSTER = async () => {
  const C = __CW__; const N = 7721; seed(N);
  const D = 'Necto Mono', T = 'Libre Baskerville';
  await fonts([`400 120px "${D}"`, `400 16px "${T}"`]);
  const glass = await media('media/2026-12-18/design-06-2160.jpg');
  const gy = (r) => M + r * GY32, gx = (c) => M + c * GX32;
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the headline: two twelve-character lines, centred, a block on the top margin
  const HS = inkSafe(C.lines, { font: D, weight: 400, size: 140, gap: C.gap ?? 60, minGap: 20, word: C.word ?? 0.5 }, W - 2 * M, { finish: C.finish });
  const head = canvas(), R = pinBlocks(head, HS.lines, ['C', 'C'], 2, C.lead ?? 0.22);
  const headBot = Math.max(...R.map((r) => r.y + r.h));
  console.log('head', HS.size, Math.round(HS.gap), JSON.stringify(R.map((r) => [r.x, r.y, r.w, r.h].map(Math.round))));

  // the hourglass: the photo scaled so its frame top sits under the headline, its axis on the centre line
  const sw = glass.naturalWidth, sh = glass.naturalHeight, s = C.scale, top = headBot + C.gapTop;
  // Round 93: centred by what PRINTS, not by the photo's frame: the lit right post and the dark left one made the
  // thresholded glass sit about 70 px right of the centre line when the frame was centred. Place, threshold,
  // measure the printed layer's optical axis (checkCentred), shift by the error, and do it again.
  const build = (ax) => {
    const pr0 = { x: W / 2 - ax * sw * s, y: top - C.frameTop * sh * s, w: sw * s, h: sh * s };
    const photo = canvas(); photo.g.drawImage(glass, pr0.x, pr0.y, pr0.w, pr0.h);
    // the table under the base is cropped away: nothing of the photo below the cut line prints
    const cutY = pr0.y + C.tableCut * sh * s;
    photo.g.clearRect(0, cutY, W, H);
    const sideY = pr0.y + C.sideCut[0] * sh * s, xl = pr0.x + C.sideCut[1] * sw * s, xr = pr0.x + C.sideCut[2] * sw * s;
    photo.g.clearRect(0, sideY, xl, H); photo.g.clearRect(xr, sideY, W - xr, H);
    const lv = levels(photo, C.lo, C.hi);
    return { pr0, photo, lv, cutY, sideY, glassM: lumMask(lv, C.thr, { blur: 0.6 }) };
  };
  let ax = C.axis, B = build(ax);
  for (let i = 0; i < 2; i++) {
    const off = checkCentred(B.glassM, `hourglass pass ${i + 1}`, { rows: [top / H, B.sideY / H] });
    if (Math.abs(off) <= 4) break;
    ax += off / (sw * s); B = build(ax);
  }
  checkCentred(B.glassM, 'hourglass final', { rows: [top / H, B.sideY / H] });
  const { pr0, photo, lv, cutY, glassM } = B;
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, photo); snap('place-hourglass', p); }
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, tint(lv, '#000'), 'source-over'); draw(p.g, lv, 'luminosity'); snap('step-threshold-1', p); }

  // the ruler of minutes: 61 bars from margin to margin, every fifth taller, the band on 32-grid rows
  const neckY = pr0.y + C.neckY * sh * s, rN = Math.round((neckY - M) / GY32);
  const bandTop = gy(rN - C.band), bandBot = gy(rN + C.band), minorTop = gy(rN - C.band + C.minor), minorBot = gy(rN + C.band - C.minor);
  const ticks = canvas(), hlTick = canvas(); ticks.g.fillStyle = hlTick.g.fillStyle = '#fff';
  const pitch = (W - 2 * M - C.barW) / 60;
  for (let i = 0; i <= 60; i++) {
    const x = M + i * pitch, major = i % 5 === 0;
    (i === 30 ? hlTick : ticks).g.fillRect(x, major ? bandTop : minorTop, C.barW, (major ? bandBot - bandTop : minorBot - minorTop));
  }
  // inside the bars the hourglass prints the other way round
  const inside = union(cut(ticks, glassM), cut(glassM, ticks));
  draw(g, tint(glassM, C.ink));
  snap('step-threshold-2', out);
  const g2 = canvas(); g2.g.fillStyle = C.bg; g2.g.fillRect(0, 0, W, H); draw(g2.g, tint(inside, C.ink));
  draw(g, g2);
  snap('shape-ruler', out);
  draw(g, tint(hlTick, C.hl));
  snap('place-minute', out);

  // the minute numbers under the ruler, at text size; furniture and subline 1 in the bottom corners
  const t = { font: T, size: 16, weight: 400, color: C.text, lead: 1.0 };   // Baskerville's ascenders need a touch more than 0.9
  const nr = rN + C.band + 1;
  for (const m of C.labels) {
    const x = M + m * pitch + C.barW / 2, lab = `${m}`;
    const al = m === 0 ? 'left' : m === 60 ? 'right' : 'center';
    block(g, [lab], m === 0 ? M : m === 60 ? W - M : x, gy(nr), { ...t, align: al });
  }
  const sub = balance(C.subline, { ...t, minW: 150, maxW: 260, lines: [4, 4], strict: true });
  const fr = block(g, C.furniture, M, H - M, { ...t, anchor: 'bottom' });
  const sr = block(g, sub.lines, W - M, H - M, { ...t, anchor: 'bottom', align: 'right' });
  console.log('small', JSON.stringify(sub.lines), JSON.stringify([fr, sr].map((q) => [q.x, q.y, q.w, q.h].map(Math.round))), 'neck', Math.round(neckY), rN, 'photo', JSON.stringify(pr0), 'cut', Math.round(cutY));
  snap('text-small', out);

  snapLines(tint(head, C.type), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: N + 1, bg: C.bg, wear: 0.1 * k, spread: Math.min(0.85, 0.2 * k) });
    printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: N + 2, wear: (HS.ink.wear ?? 0.45) * k, spread: Math.min(0.85, (HS.ink.spread ?? 0.4) * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, N + 3);
  snap('final', out);
  window.__info = { size: HS.size, R, neckY, rN };
  return out;
};
