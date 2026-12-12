// No. 071 · Concept 4 (Ben, 12 Dec: "do the photography version of 3") · "Make a wish / on Gemini" · the photo as shot.
// Composition: The same night photograph as concept 3, run full bleed exactly as it was taken, in its own colours: the
//   blue-white head-torch beam, the warm band of the Milky Way, the lone figure on the dark ridge. Nothing is
//   thresholded or recoloured; only the type is ours. Make a wish / on Gemini sits as a tight two-line block on the top
//   margin in Inter Tight SemiBold sentence case, in one palette colour, over the dark sky; the furniture and two sublines
//   stand in three ranged-left blocks on the black ridge along the bottom margin.
// Why: Ben asked why we never use a photograph as it is (STYLE.md rules 8-9, Rounds 12, 14 and 57 steer every image into
//   the palette and the print). This is the comparison: the photo as the photographer made it, crisp type in the day's
//   colours. No lime: the photo's own colour is the focal point (the beam), so a highlight would fight it.
// Image: design-03 (Josh Gordon, Unsplash), the same crop as concept 3.
// Finish and paper: crisp type on smooth stock, light enough that the photograph stays a photograph.
// Mood check: quiet, cold, a little awed; the real colours make it feel like a night you could stand in.
// Printing a photograph (Ben, 12 Dec: "you can still print photography, so we shouldn't just do it flat"): the photo keeps
// its own colours, but goes through a print process, subtly. C.photoFx:
//   'matte'    an inkjet or litho print on uncoated paper: the blacks lift a little (ink never prints true black on
//              uncoated), colour a touch less saturated, a fine grain
//   'riso'     a three-drum risograph: each colour plate a pixel or two out of register, grainy, the blacks lifted and
//              a touch warm-flat, like the ink sitting on the paper
//   'halftone' a four-colour halftone: every channel broken into a fine rotated dot screen (C.cell device px), softened
//              so it reads as a photo from across the room and as dots up close
//   'copy'     a colour photocopy: contrast pushed, shadows crushed, colours a little washed, toner speckle
function photoPrint(src, fx, C) {
  const w = src.width, h = src.height, id = src.getContext('2d').getImageData(0, 0, w, h), d = id.data, o = new Uint8ClampedArray(d.length);
  seed(7150); const nz = () => rand() * 2 - 1;
  const lift = (v, b) => b + v * (255 - b) / 255;
  if (fx === 'halftone') {
    const cell = (C.cell ?? 7) * K / 2, ang = [15, 75, 0].map((a) => a * Math.PI / 180), cs = ang.map(Math.cos), sn = ang.map(Math.sin);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const q = (y * w + x) * 4;
      for (let c = 0; c < 3; c++) {
        const u = (x * cs[c] + y * sn[c]) * 2 * Math.PI / cell, v = (-x * sn[c] + y * cs[c]) * 2 * Math.PI / cell;
        const t = (Math.cos(u) + Math.cos(v)) / 4 + 0.5, ink = 1 - d[q + c] / 255;   // ink coverage of the subtractive plate
        o[q + c] = lift(ink > t ? 0 : 255, C.lift ?? 14);
      }
      o[q + 3] = 255;
    }
    const tmp = document.createElement('canvas'); tmp.width = w; tmp.height = h; tmp.getContext('2d').putImageData(new ImageData(o, w, h), 0, 0);
    const out = document.createElement('canvas'); out.width = w; out.height = h; const og = out.getContext('2d');
    og.filter = `blur(${(C.soft ?? 0.9) * K / 2}px)`; og.drawImage(tmp, 0, 0); og.filter = 'none';
    // mix back a little of the continuous photo so it stays a photograph from a distance
    og.globalAlpha = C.keep ?? 0.35; og.drawImage(src, 0, 0); og.globalAlpha = 1;
    const c = canvas(); c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.drawImage(out, 0, 0); return c;
  }
  const sh = Math.round((C.mis ?? 2) * K / 2);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const q = (y * w + x) * 4;
    let r = d[q], gg = d[q + 1], b = d[q + 2];
    if (fx === 'riso') {   // plates out of register: red drum nudged right and down, blue left
      const qr = (Math.min(h - 1, y + sh) * w + Math.min(w - 1, x + sh)) * 4, qb = (y * w + Math.max(0, x - sh)) * 4;
      r = d[qr]; b = d[qb + 2];
      const n = nz() * 14; r = lift(r + n, 22); gg = lift(gg + n, 20); b = lift(b + n, 26);
    } else if (fx === 'matte') {
      const l = 0.2126 * r + 0.7152 * gg + 0.0722 * b, s = 0.9, n = nz() * 6;
      r = lift(l + (r - l) * s + n, 16); gg = lift(l + (gg - l) * s + n, 14); b = lift(l + (b - l) * s + n, 20);
    } else if (fx === 'copy') {
      const l = 0.2126 * r + 0.7152 * gg + 0.0722 * b, s = 0.75, k = (v) => 255 / (1 + Math.exp(-(v - 120) / 34));
      r = k(l + (r - l) * s); gg = k(l + (gg - l) * s); b = k(l + (b - l) * s);
      if (rand() < 0.012) { r *= 0.4; gg *= 0.4; b *= 0.4; }   // toner speckle
      const n = nz() * 10; r += n; gg += n; b += n;
    }
    o[q] = r; o[q + 1] = gg; o[q + 2] = b; o[q + 3] = 255;
  }
  const c = canvas(); c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.putImageData(new ImageData(o, w, h), 0, 0); return c;
}
window.POSTER = async () => {
  const C = __CW__;
  const D = 'Inter Tight', T = 'Inter Tight';
  await fonts([`600 100px "${D}"`, `400 16px "${T}"`]);
  const pic = await media('media/2026-12-12/design-03-2160.jpg');
  seed(7141);
  const out = canvas(), g = out.g;
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  snap('bg', out);
  const ph = boxed(pic, { x: 0, y: 0, w: W, h: H }, { crop: C.crop });
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, ph); snap('place-photo', p); }
  draw(g, C.photoFx && C.photoFx !== 'none' ? photoPrint(ph, C.photoFx, C) : ph);
  snap('step-print-1', out);

  const tx = { font: T, size: 16, weight: 400, lead: 1.15 };
  const furn = ['(Daily Poster)', '(No. 071)', '(Saturday 12 December)', '(BBC News)'];
  const sub1 = balance(C.sublines[0], { ...tx, minW: COL * 1.1, maxW: COL * 3 - 32, lines: [4, 4], strict: true });
  const sub2 = balance(C.sublines[1], { ...tx, minW: COL * 1.4, maxW: COL * 2 - 16, lines: [4, 4], strict: true });
  const sm = canvas(), yb = H - M - Math.round(3 * 16 * tx.lead + 16 * 0.73);
  [[furn, M], [sub1.lines, M + COL * 3], [sub2.lines, M + COL * 6]].forEach(([ls, x]) => block(sm.g, ls, x, yb, tx));
  draw(g, tint(sm, C.text));
  snap('text-small', out);

  const HS = inkSafe(['Make a wish', 'on Gemini'], { font: D, weight: 600, size: 200, gap: C.gap ?? 4, minGap: 4, word: 0.18 }, W - 2 * M, { finish: C.finish });
  const lines = spreadWords(HS.lines, W - 2 * M, { maxShort: 0.14 });
  const head = canvas(), R = pinInterlock(head, lines, ['L', 'L'], 2, 10);
  snapLines(tint(head, C.type), R);
  const pr = (gg, k) => printHead(gg, head, C.type, C.finish, { bg: '#000000', seed: 7142, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 7143);
  snap('final', out);
  return out;
};
