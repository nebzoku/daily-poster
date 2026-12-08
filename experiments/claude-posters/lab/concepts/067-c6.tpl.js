// No. 067 · Concept 3 alternative (the Calendrier as a luminance layer, no threshold), Ben 8 Dec: same template as 067-c3.
// No. 067 · Concept 3 · "FORTUNE / ON / THE / WALL" · CLASSIC (style day 1).
// Story in one line: a free paper calendar from the bank is treasured like a charm, hung up for a year of good fortune.
// Everyday thing: a calendar hanging on the wall from a hook, the month's days listed down the page.
// Visual idea (calendar + keepsake frame = a charm on the wall): the Met's early 19th-century hanging calendar, a page
//   for January in an ornate frame with a ring to hang it by, the kind of thing people keep and treasure, thresholded
//   in two inks and hung down the middle of the sheet between FORTUNE and WALL. The headline is stretched one word per
//   line over it and every letter flips colour where it crosses the frame (overprint / XOR). New Year's Day on the page
//   gets the one blue mark, like a date picked out in pen.
// Image: image-03 (Calendar, 19th century, The Met): its frame is literally titled "Calendrier", the month list reads
//   at a glance, and its hanging ring says "on the wall". Only the left (calendar) frame, cropped from ring to finial.
// Headline arrangement: the stretched one word per line, CENTRED (Round 46; the image is centred, so the type is too,
//   Round 59), FORTUNE edge to edge on the top margin, WALL's ink on the bottom margin, baselines evenly spaced; the
//   furniture and subline sit either side of the frame by ON, on the row-3 line.
// Type: Instrument Sans Bold, all caps (today's sans-in-caps option).
// Finish and paper: stamp on uncoated: a bank's rubber stamp, slightly uneven ink on a soft uncoated sheet.
// Mood check: precious, a little old-world and folkloric, warm rather than sinister (the frame in bright ink, no
//   dark vignette).
window.POSTER = async () => {
  const C = __CW__;
  seed(6731);
  const D = 'Instrument Sans', T = 'Instrument Sans';
  await fonts([`700 100px "${D}"`, `500 16px "${T}"`]);
  const pic = await media('media/2026-12-08/image-03-2160.jpg');
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the headline: one word per line, centred, stretched from the top margin to the bottom margin
  const words = ['FORTUNE', 'ON', 'THE', 'WALL'];
  const HS = inkSafe(words, { font: D, weight: 700, size: 240, gap: C.gap ?? 14, minGap: 6, word: 0.25 }, W - 2 * M, { finish: C.finish, preset: 'stamp', wear: 0.1, spread: 0.18 });
  HS.lines.forEach((t) => console.log(t.text, Math.round(t.box.w), HS.size, '|', pairGaps(t)));
  const head = canvas();
  const R = stretchStack(head, HS.lines, ['C', 'C', 'C', 'C']);

  // the calendar frame, hung down the middle: its ring tucked behind FORTUNE, its finial behind WALL
  const crop = C.crop;   // [x, y, w, h] of the left frame in the photo
  const fTop = R[0].y + R[0].h - (C.tuck ?? 36), fBot = R[3].y + (C.tuckB ?? 36);
  const fh = fBot - fTop, fw = fh * (crop[2] * 1676) / (crop[3] * 1952), fx = W / 2 - fw / 2;
  const src = canvas(); cover(src.g, pic, { x: fx, y: fTop, w: fw, h: fh }, { crop });
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, src); snap('place-calendar', p); }
  // flat-field: the museum photo is lit unevenly (the cloth darkens towards the foot), so each pixel is divided by the
  // local cloth tone around it; then the metal frame is what's darker than the cloth and the page what's lighter
  const ff = (() => {
    const bg = blurred(src, C.ffR ?? 48), a = src.g.getImageData(0, 0, src.width, src.height), b = bg.g.getImageData(0, 0, src.width, src.height), d = a.data, e = b.data;
    for (let i = 0; i < d.length; i += 4) {
      const l = 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2], m = 0.2126 * e[i] + 0.7152 * e[i + 1] + 0.0722 * e[i + 2];
      const v = Math.max(0, Math.min(255, 128 * l / Math.max(m, 1))); d[i] = d[i + 1] = d[i + 2] = v;
    }
    const c = canvas(); c.g.putImageData(a, 0, 0); return c;
  })();
  const Lv = ff;
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, tone(src, [C.dark, C.bg, C.bright])); snap('step-thr-1', p); }
  // the frame's silhouette from its metal, closed up, so specks of lit cloth outside it drop away
  const metal0 = lumMask(Lv, C.tDark, { invert: true, blur: 0.8 });
  const sil = alphaThr(blurred(alphaThr(blurred(metal0, 14), 0.18), 6), 0.5);
  // the page: inside the frame's inner edge (measured on the photo), the paper is lighter than the cloth; there the
  // un-flattened tones decide (the flat-field would read a big pale page as cloth)
  const pr0 = C.pageR, calmZ = rectMask({ x: fx + pr0[0] * fw, y: fTop + pr0[1] * fh, w: (pr0[2] - pr0[0]) * fw, h: ((C.calmTo ?? 0.385) - pr0[1]) * fh }), pageRect = rectMask({ x: fx + pr0[0] * fw, y: fTop + pr0[1] * fh, w: (pr0[2] - pr0[0]) * fw, h: (pr0[3] - pr0[1]) * fh });
  const bright = union(cut(pageRect, cut(lumMask(levels(src, 0.02, 0.98), C.tPage, { invert: true, blur: 0.6 }), calmZ)), inter(lumMask(Lv, C.tBright, { blur: 0.8 }), sil));
  // calm (Round 57): the little engraved landscape at the head of the page would chop ON into specks, so the page
  // prints plain above the January heading
  const calm = rectMask({ x: fx + pr0[0] * fw, y: fTop + pr0[1] * fh, w: (pr0[2] - pr0[0]) * fw, h: ((C.calmTo ?? 0.385) - pr0[1]) * fh });
  const dark = cut(cut(inter(metal0, sil), bright), calm);
  let keepFrame = null;
  if (C.lumFrame) {
    // Ben, 8 Dec (3C alt): no threshold. The photo's own tones as a luminance layer: around the frame the flat-fielded
    // photo maps metal shadow -> dark, cloth -> the ground (so the cloth vanishes into it), highlight -> pale; inside
    // the page the plain tones map ink -> dark, paper -> pale. Faded softly into the ground at the silhouette's edge.
    const outer = tone(inter(Lv, cut(rectMask({ x: fx, y: fTop, w: fw, h: fh }), pageRect)), [C.dark, C.bg, C.bright]);
    const inner = tone(inter(levels(src, 0.02, 0.98), pageRect), [C.dark, C.bright]);
    const region = blurred(alphaThr(blurred(union(sil, pageRect), 16), 0.3), 4);   // broad enough to hold the ornaments, isolated specks of cloth drop out
    draw(g, inter(outer, region)); draw(g, inner);
    keepFrame = alphaThr(blurred(region, 2), 0.02);
  } else { draw(g, tint(dark, C.dark)); draw(g, tint(bright, C.bright)); }
  snap('step-thr-2', out);
  // New Year's Day: one small blue square beside the first line of January
  const hx = fx + C.jan1[0] * fw, hy = fTop + C.jan1[1] * fh, hs = 14;
  const hl = rectMask({ x: hx - hs / 2, y: hy - hs / 2, w: hs, h: hs });
  draw(g, tint(hl, C.hl));
  snap('place-jan1', out);
  // where a letter crosses the page it takes the dark as one zone (the letters cover the print beneath them); over the
  // metal it follows the frame's own edge, slightly closed; over the ground it stays pale (Round 50: the tone that
  // reads against what's under each part)
  // tonal frame (C.lumFrame): the metal is close in tone to the ground, so the letters stay dark over it and flip only
  // over the page, along its straight edge
  const frameM = C.lumFrame ? pageRect : union(pageRect, alphaThr(blurred(union(dark, inter(bright, sil)), 2.5), 0.4));   // a solid silhouette, so each letter flips cleanly

  // small type either side of the frame by ON, first caps on the row-3 line: furniture ranged left on the left margin,
  // the subline ranged right on the right margin
  const t = { font: T, size: 16, weight: 500, lead: 0.9, color: C.text };
  const furn = ['(Daily Poster)', '(No. 067)', '(Tuesday 8 December)', '(The Guardian)'];
  const sub = balance('Prized as a good-luck charm for the year ahead, the giveaway is now being resold online.', { ...t, minW: 150, maxW: fx - M - 56, lines: [4, 4], strict: true });
  // vertically centred on the sheet (Ben, 8 Dec, on 3C): the blocks' middle on the sheet's centre line
  const probe = block(canvas().g, furn, M, 0, t), y0 = H / 2 - probe.h / 2;
  const sm = canvas();
  const fb = block(sm.g, furn, M, y0, t);
  const sb = block(sm.g, sub.lines, W - M, y0, { ...t, align: 'right' });
  draw(g, sm);
  snap('text-small', out);
  window.__info = { size: HS.size, R, fx, fw, fTop, fBot, fb, sb, sub: sub.lines };

  // the letters flip colour where they cross the frame
  const cross = inter(head, frameM), rest = cut(head, frameM);
  snapLines(union(tint(rest, C.type), tint(cross, C.cross)), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 6732, wear: 0.2 * k, spread: Math.min(0.85, 0.3 * k), ...(keepFrame ? { shapes: [keepFrame] } : {}) });   // a tonal frame keeps its tones, its edge printed
    printHead(gg, rest, C.type, C.finish, { bg: C.bg, seed: 6733, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
    printHead(gg, cross, C.cross, C.finish, { bg: C.dark, seed: 6734, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 6735);
  snap('final', out);
  return out;
};
