// No. 065 · Concept 3 · "The softest / comeback" · CLASSIC (style day 4 with no scamps).
// Story in one line: after a long gap, cashmere is being grown in Scotland again, starting with one herd in Angus.
// Everyday thing: a picture coming back into focus, the blocky low-resolution image sharpening as it loads.
// Visual idea (goat + resolution = a comeback): one goat walks across the sheet, margin to margin, and comes back into
//   focus as it goes. Its tail end is huge flat pixels, one grid column wide; each column to the right halves the cell,
//   until the shoulders, front legs and head are smooth, soft tone. Hard to soft, gone to back. The tip of its horn, the leading
//   point, is the one indigo mark.
// Image: image-07 (Goat amulet, 200 BCE-200 CE, The Met): a goat in amber walking in clear side profile, tail up,
//   horn and beard; people have prized goats for millennia, and this one is coming back. Lifted off its pale backdrop
//   by colour (amber against blue-grey), so its outline reads in the pixels too.
// Headline arrangement: split top and bottom, ranged left and right (the old default, its only use today): "The
//   softest" edge to edge on the top margin, "comeback" ranged right on the bottom margin; the small type halfway
//   between the goat and "comeback".
// Type: Sprat Medium, sentence case (the brief's display serif), tight; Epilogue Medium small type.
// Finish and paper: bleed on newsprint: a soaked, soft-edged ink on grey fibrous stock; the softest print of the three.
// Mood check: gentle and hopeful; a small ancient goat stepping out of the blur.
window.POSTER = async () => {
  const C = __CW__;
  seed(6531);
  const D = 'Sprat', T = 'Epilogue';
  await fonts([`500 100px "${D}"`, `500 16px "${T}"`]);
  const photo = await media('media/2026-12-06/image-07-2160.jpg');
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the headline: one size, "The softest" edge to edge on the top margin, "comeback" ranged right on the bottom margin
  const HS = inkSafe(['The softest', 'comeback'], { font: D, weight: 500, size: 200, gap: C.gap ?? 8, minGap: 4, word: 0.3 }, W - 2 * M, { finish: C.finish, preset: 'riso', wear: 0.25, spread: 0.85 });
  HS.lines.forEach((t) => console.log(t.text, Math.round(t.box.w), HS.o.size, '|', pairGaps(t)));
  const head = canvas();
  const R = pinInterlock(head, HS.lines, ['L', 'R'], 1);
  const topInk = R[0].y + R[0].h, botInk = R[1].y;

  // the goat: its bounds in the photo (592-1522 × 545-1151) scaled to run margin to margin, its top on a doubled-grid
  // row line, so the pixel cells start on the grid
  const fx0 = 592, fy0 = 545, fw = 930, fh = 606, s = (W - 2 * M) / fw, gw = fw * s, gh = fh * s;
  const R2 = ROW / 2, gy = M + Math.round(((topInk + botInk) / 2 - gh / 2 - M) / R2) * R2 + (C.goatDy || 0) * R2, gx = M;
  const src = canvas(); src.g.drawImage(photo, gx - fx0 * s, gy - fy0 * s, photo.naturalWidth * s, photo.naturalHeight * s);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, src); snap('place-photo', p); }
  // amber against the blue-grey backdrop: red clearly above blue (or deep shadow inside the amber), closed and opened
  const raw = (() => { const c = canvas(), id = src.g.getImageData(0, 0, src.width, src.height), d = id.data;
    for (let i = 0; i < d.length; i += 4) { const on = d[i + 3] > 0 && (d[i] - d[i + 2] > 18 || (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) < 70); d[i] = d[i + 1] = d[i + 2] = 255; d[i + 3] = on ? 255 : 0; }
    c.g.putImageData(id, 0, 0); return c; })();
  const mask = alphaThr(blurred(alphaThr(blurred(alphaThr(blurred(alphaThr(blurred(raw, 8), 0.45), 3), 0.5), 4), 0.9), 4), 0.12);
  const Lv = levels(inter(src, mask), 0.01, 0.99);
  const smooth = inter(tone(Lv, C.tones), mask);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, smooth); snap('step-pix-1', p); }

  // the resolve, left to right: bands on the column lines, each cell half the one before: column 0 at one column per
  // cell, then columns 1, 2, 3 and 4 halving each time, columns 5-8 smooth. A cell prints where the goat covers at least
  // half of it, in the average tone of the goat under it snapped to the nearest of the goat's colours.
  const sd = smooth.g.getImageData(0, 0, W * K, H * K).data, md = mask.g.getImageData(0, 0, W * K, H * K).data;
  const rgb = C.tones.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
  const nearest = (r, gg, b) => { let bi = 0, bd = 1e9; rgb.forEach((c, k) => { const d = (c[0] - r) ** 2 + (c[1] - gg) ** 2 + (c[2] - b) ** 2; if (d < bd) { bd = d; bi = k; } }); return C.tones[bi]; };
  const bands = C.bands || [[0, 1, 1], [1, 2, 2], [2, 3, 4], [3, 4, 8], [4, 5, 16]];   // [from col, to col, cells per column]
  const pixL = (list) => {
    const c = canvas();
    for (const [c0, c1, n] of list) {
      const cs = COL / n;
      for (let cy = gy; cy < gy + gh; cy += cs) for (let cx = M + c0 * COL; cx < M + c1 * COL - 0.01; cx += cs) {
        let r = 0, gg = 0, b = 0, N = 0, A = 0;
        for (let yy = Math.round(cy * K); yy < Math.round((cy + cs) * K); yy += 2) for (let xx = Math.round(cx * K); xx < Math.round((cx + cs) * K); xx += 2) {
          const p = (yy * W * K + xx) * 4; A++; if (md[p + 3] > 127) { r += sd[p]; gg += sd[p + 1]; b += sd[p + 2]; N++; } }
        if (N < A * 0.5) continue;
        c.g.fillStyle = nearest(r / N, gg / N, b / N);
        const X0 = Math.round(cx * K) / K, Y0 = Math.round(cy * K) / K; c.g.fillRect(X0, Y0, Math.round((cx + cs) * K) / K - X0, Math.round((cy + cs) * K) / K - Y0);   // on device pixels: no seams
      }
    }
    return c;
  };
  const sharpFrom = M + Math.max(...bands.map((q) => q[1])) * COL;
  if (CAPTURE) for (const [k, n] of [[2, 1], [3, 4], [4, 2]]) { const p = canvas(); draw(p.g, out); draw(p.g, pixL([[0, 8, n]])); snap(`step-pix-${k}`, p); }
  draw(g, pixL(bands));
  const sharp = inter(smooth, rectMask({ x: sharpFrom, y: 0, w: W - sharpFrom, h: H }));
  draw(g, sharp);
  snap('step-pix-5', out);

  // the horn tip: the goat in the top slice of its bounds at the far right (the horn standing up), indigo
  const hr = { x: gx + gw * C.horn[0], y: gy, w: gw * (C.horn[1] - C.horn[0]), h: gh * C.horn[2] };
  const horn = inter(mask, rectMask(hr));
  draw(g, tint(horn, C.hl));
  snap('place-horn', out);

  // small type halfway between the goat's feet and "comeback": the furniture on the left margin, the subline from
  // column 2, first caps on one line
  const t = { font: T, size: 16, weight: 500, lead: 0.9, color: C.text };
  const furn = ['(Daily Poster)', '(No. 065)', '(Sunday 6 December)', '(BBC News)'];
  const sub = balance('From Highland weather to a finished fibre, the goats are testing whether Scotland can grow its own luxury wool.', { ...t, minW: 200, maxW: COL * 3 - 24, lines: [4, 4], strict: true });
  const feet = inkBox(mask), colH = 16 * 0.9 * 3 + 12, sy = Math.round((feet.y + feet.h + botInk) / 2 - colH / 2);
  const sm = canvas();
  block(sm.g, furn, M, sy, t);
  block(sm.g, sub.lines, M + COL * 2, sy, t);
  draw(g, sm);
  snap('text-small', out);
  window.__info = { ink: HS.ink, size: HS.o.size, R, gy, gh, feet, sharpFrom, sy };

  snapLines(tint(head, C.type), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 6532, shapes: [inter(mask, rectMask({ x: sharpFrom, y: 0, w: W - sharpFrom, h: H }))], wear: 0.45 * k, spread: Math.min(0.85, 0.6 * k) });
    printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: 6533, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 6534);
  snap('final', out);
  return out;
};
