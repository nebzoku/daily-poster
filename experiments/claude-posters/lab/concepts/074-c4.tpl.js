// No. 074 · Concept 4 (concept 3 reworked, Ben 15 Dec: a banknote in the beak instead of the fish) · Classic · "Wings / over // the / water" · PP Neue Corp Extended Ultrabold, sentence case.
// Composition: A deep teal-black sheet, full bleed. Across the middle a kingfisher bursts up out of a river, wings
//   swept back, a fish in its beak and a crown of splash under its tail, all printed as a duotone from the dark into one
//   bright teal: the bird and the water it leaves are the same flat colour. The headline is one word per line in a very
//   wide, heavy grotesque, stretched in two blocks: Wings and over on the top margin, the and water on the bottom
//   margin, every line centred, the longest word edge to edge. Where the letters cross the bird or the splash they
//   flip to the ground's dark, so type and image read as one print. A small banknote, the one magenta mark, is
//   held crosswise in the beak where the fish was. Furniture and subline sit side by side in the clear dark under the beak, just above the.
// Story in one line: the ECB has chosen wildlife for the euro's first big redesign: birds over Europe's waterways.
// Everyday thing: a kingfisher flashing off a river with a fish, the blue streak everyone hopes to see.
// Visual idea (the bird + a banknote in its beak + the water's surface = wildlife on the new euro): the headline is split by the river's
//   surface: what is above it (Wings over) and what is below (the water), with the bird breaking through between.
// Image: design-04, the kingfisher lifting out of the water with a fish: wings, water and splash in one frame.
// Treatment (classic): a smooth duotone full bleed (the ground's dark to the one ink, no third colour) with the type
//   flipping over its bright half (XOR), like 067's tonal Calendrier.
//   The highlight is the banknote in the beak (Hume's Design for Banknote, image-03), a third colour on one small
//   focal element, its engraving in the ground's dark.
// Type: PP Neue Corp (Pangram Pangram): its specimen sets sentence case and says its wide Bolds draw on Helvetica
//   Extended; Extended Ultrabold for the headline, Normal Medium for the small type.
// Headline arrangement: the stretched one word per line (Round 46) in its top-and-bottom form, centred.
// Finish and paper: foil-colour on board (Round 76): a colour foil like the foil patch on a euro note.
// Mood check: quick, bright, joyful; a flash of colour on a dark river.
window.POSTER = async () => {
  const C = __CW__;
  seed(7431);
  const D = 'PPNeueCorp-ExtendedUltrabold', T = 'PPNeueCorp-NormalMedium';
  await fonts([`400 200px "${D}"`, `400 16px "${T}"`]);
  const photo = await media('media/2026-12-15/design-04-2160.jpg');
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the kingfisher, full bleed, thresholded into one ink
  const src = canvas(); cover(src.g, photo, { x: 0, y: 0, w: W, h: H }, { crop: C.crop, fy: C.fy ?? 0.5 });
  if (CAPTURE) { const p = canvas(); draw(p.g, src); snap('place-photo', p); const q = canvas(); q.g.filter = 'grayscale(1)'; draw(q.g, src); q.g.filter = 'none'; snap('step-thr-1', q); }
  // a duotone: the photo's own light and shade mapped from the ground's dark to the one ink, the soft olive
  // background crushed down into the dark so only the bird and the splash come up bright
  const [cx, cy, cw, ch] = C.crop, sw = photo.naturalWidth * cw, sh = photo.naturalHeight * ch, s = Math.max(W / sw, H / sh);
  const ox = (W - sw * s) / 2, oy = (H - sh * s) * (C.fy ?? 0.5);
  const P = (u, v) => [ox + (u - cx) / cw * sw * s, oy + (v - cy) / ch * sh * s];
  const fr = (() => { const [x0, y0] = P(C.fish[0], C.fish[1]), [x1, y1] = P(C.fish[0] + C.fish[2], C.fish[1] + C.fish[3]); return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 }; })();
  const lev = canvas(); draw(lev.g, src);
  { const id = lev.g.getImageData(0, 0, lev.width, lev.height), d = id.data, lo = C.lo ?? 0.3, hi = C.hi ?? 0.72;
    for (let i = 0; i < d.length; i += 4) { const l = (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255, v = Math.pow(clamp((l - lo) / (hi - lo)), C.gamma ?? 0.9) * 255; d[i] = d[i + 1] = d[i + 2] = v; }
    lev.g.putImageData(id, 0, 0); }
  const duo = tone(lev, [C.bg, C.ink]);
  draw(g, duo);
  snap('step-thr-2', out);
  // the fish is taken out (its bright pixels dropped back into the ground) and a banknote put in the beak instead:
  // the Met's Hume Design for Banknote (image-03), small, held crosswise, printed in the highlight with its own
  // engraving pulled off in the ground's dark, so the bird carries the money the poster is about
  const fishOut = alphaThr(blurred(inter(lumMask(src, C.fishT ?? 0.42, { blur: 0.6 }), rectMask(fr)), 3), 0.05);
  draw(g, tint(fishOut, C.bg));
  const noteIm = await media('media/2026-12-15/image-03-2160.jpg');
  const [nx, ny] = C.note.xy, nw = C.note.w, nh = nw * noteIm.naturalHeight / noteIm.naturalWidth;
  const paperM = canvas(), nc = canvas();
  for (const [cv, fn] of [[paperM, (gg) => { gg.fillStyle = '#fff'; gg.fillRect(-nw / 2, -nh / 2, nw, nh); }], [nc, (gg) => { gg.fillStyle = '#fff'; gg.fillRect(-nw / 2, -nh / 2, nw, nh); gg.drawImage(noteIm, -nw / 2, -nh / 2, nw, nh); }]]) {
    cv.g.save(); cv.g.translate(nx, ny); cv.g.rotate(C.note.rot * Math.PI / 180); fn(cv.g); cv.g.restore();
  }
  // the beak in front of the note, so it is held, not stuck on: the mandibles' own dark pixels inside the beak's
  // outline are cut out of the note
  { const bk = canvas(); bk.g.fillStyle = '#fff'; bk.g.beginPath(); C.beak.forEach(([u, v], i) => { const [x, y] = P(u, v); i ? bk.g.lineTo(x, y) : bk.g.moveTo(x, y); }); bk.g.fill();
    const dark = inter(lumMask(src, 1 - (C.beakT ?? 0.26), { invert: true, blur: 0.8 }), bk);
    const pm = cut(paperM, alphaThr(blurred(dark, 1.2), 0.3)); paperM.g.setTransform(1, 0, 0, 1, 0, 0); paperM.g.clearRect(0, 0, paperM.width, paperM.height); paperM.g.drawImage(pm, 0, 0); paperM.g.setTransform(K, 0, 0, K, 0, 0); }
  const engr = inter(lineMask(nc, C.note.d ?? 0.06, { radius: 3 }), paperM);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, nc); snap('place-note', p); }
  draw(g, tint(paperM, C.hl));
  draw(g, tint(engr, C.bg));
  snap('step-note-1', out);
  const fish = paperM;
  // where the type flips: the bright half of the duotone
  const m = union(cut(lumMask(lev, 0.5, { soft: 0.04 }), fishOut), paperM);
  console.log('fish rect', [fr.x, fr.y, fr.w, fr.h].map(Math.round));

  // headline: one word per line, two blocks, centred, the longest word edge to edge
  const words = ['Wings', 'over', 'the', 'water'];
  const HS = inkSafe(words, { font: D, weight: 400, size: 200, gap: C.gap ?? 26, minGap: 10, word: 0.3 }, W - 2 * M, { finish: C.finish });
  const head = canvas();
  const pitch = Math.max(interlockPitch(HS.lines[0], 'C', HS.lines[1], 'C', 10), interlockPitch(HS.lines[2], 'C', HS.lines[3], 'C', 10));
  const R = pinBaseline(head, HS.lines, ['C', 'C', 'C', 'C'], 2, pitch);
  console.log('head', HS.size, Math.round(HS.gap), R.map((r) => [r.x, r.y, r.w, r.h].map(Math.round)));

  // small type in the clear dark field under the bird's beak, above "the": furniture at the left margin, subline 2
  // beside it two columns in, both four lines with one last baseline on a 32-grid line at least 40 px above "the"
  // (beside "the" the room was 218 px, which forced the subline to five lines with an orphan)
  const tx = { font: T, size: 16, weight: 400, lead: 1.15 };
  const sub = balance(C.subline, { ...tx, minW: 200, maxW: 300, lines: [4, 4], strict: true });
  const baseY = M + Math.floor((R[2].y - 40 - M) / GY32) * GY32;
  const sm = canvas();
  const rF = block(sm.g, C.furniture, M, baseY, { ...tx, anchor: 'bottom' });
  const rS = block(sm.g, sub.lines, M + 2 * COL, baseY, { ...tx, anchor: 'bottom' });
  console.log('subline', sub.w, sub.lines.length, 'rows', Math.round(rF.y), Math.round(baseY));
  const gapF = R[2].y - (rF.y + rF.h), gapS = rS.x - (rF.x + rF.w);
  console.log('small gaps', Math.round(gapF), Math.round(gapS));
  // small type flips where it crosses the ink
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, tint(sm, C.text)); snap('text-small', p); }
  // the small type crosses the river's surface and the splash: a tight strip of the ground behind each line (Round 68)
  const strips = canvas(); strips.g.fillStyle = '#fff';
  { const cg = canvas(10, 10).g; cg.font = `400 16px "${T}"`; cg.letterSpacing = '-0.32px';
    C.furniture.forEach((l, i) => { const w = cg.measureText(l).width; strips.g.fillRect(rF.x - 5, rF.y + i * 16 * tx.lead - 4, w + 10, 19.5); });
    sub.lines.forEach((l, i) => { const w = cg.measureText(l).width; strips.g.fillRect(rS.x + rS.w - w - 5, rS.y + i * 16 * tx.lead - 4, w + 10, 19.5); }); }
  console.log('busy', busyBehind(out, rF).toFixed(3), busyBehind(out, rS).toFixed(3));
  draw(g, tint(strips, C.bg));
  draw(g, tint(sm, C.text));
  snap('step-strips-1', out);
  window.__info = { size: HS.size, R, rF, rS, sub: sub.lines, gapF, gapS };

  // the headline flips to the ground where it crosses the bird and the splash
  const hOn = inter(head, m), hOff = cut(head, m);
  snapLines(union(tint(hOff, C.type), tint(hOn, C.bg)), R);
  const foil = /^(foil|varnish)/.test(C.finish);
  const keepFish = [fish];
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 7432, bg: C.bg, keep: [rectMask({ x: 0, y: 0, w: W, h: H })], wear: 0.12 * k, spread: Math.min(0.85, 0.25 * k) });
    const o = (sd) => (foil ? { bg: C.bg, seed: sd, light: 0.3 + 0.25 * k } : { bg: C.bg, seed: sd, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
    printHead(gg, hOff, C.type, C.finish, o(7433));
    printHead(gg, hOn, C.bg, C.finishOn ?? 'screen', { bg: C.ink, seed: 7435 });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 7434);
  snap('final', out);
  return out;
};

// The subject by colour: blue-green feathers, the orange breast, and anything near white (the splash, the fish), as a
// solid mask with its holes kept (the background's olive is low in blue and never near white).
function subjectMask(src, C) {
  const w = src.width, h = src.height, d = src.g.getImageData(0, 0, w, h).data;
  const c = canvas(), id = c.g.createImageData(w, h), o = id.data;
  for (let p = 0; p < w * h; p++) {
    const r = d[p * 4], gg = d[p * 4 + 1], b = d[p * 4 + 2], l = (0.2126 * r + 0.7152 * gg + 0.0722 * b) / 255;
    const mx = Math.max(r, gg, b), mn = Math.min(r, gg, b), sat = mx ? (mx - mn) / mx : 0;
    let hue = 0; if (mx !== mn) { hue = mx === r ? ((gg - b) / (mx - mn)) % 6 : mx === gg ? (b - r) / (mx - mn) + 2 : (r - gg) / (mx - mn) + 4; hue = (hue * 60 + 360) % 360; }
    const blue = hue > (C.hueLo ?? 150) && hue < 270 && sat > 0.22 && mx > 50, orange = (hue < 38 || hue > 340) && sat > 0.4 && mx > 90, white = l > (C.white ?? 0.55) && sat < 0.3;
    if (blue || orange || white) { o[p * 4] = o[p * 4 + 1] = o[p * 4 + 2] = 255; o[p * 4 + 3] = 255; }
  }
  c.g.putImageData(id, 0, 0);
  // close small gaps (dark feather bars between the blues) so the wing reads as one shape, then drop specks
  return alphaThr(blurred(alphaThr(blurred(c, C.close ?? 6), 0.3), 2), 0.6);
}
