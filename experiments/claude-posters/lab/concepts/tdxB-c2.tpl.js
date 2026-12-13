// TEST tdxB · Concept 2 · "SALONS / RISE / FROM / RUIN" · DESCRIBED (ben-06), brief 2026-12-07 (No. 066), on the 32 x 32 grid.
// grid: 32
// Composition: The right two thirds of a pale cream sheet are a gilded statue of a woman by a tall window, cut into
//   one dark ink, cropped by the top, right and bottom edges, her shoulder and profile facing left. Against her edge a
//   tall column of small Nyght Serif text runs down the sheet, every line starting a fixed gap from her outline, so the
//   column's left side is straight and its right side follows her body in and out. In the narrow strip on the left,
//   SALONS / RISE / FROM / RUIN stands in tall Archivo Narrow Bold caps, one word per line, stretched from the top
//   margin to the bottom margin, SALONS filling the strip. One thin cyan rule closes the text column at its foot.
// Description ben-06 (a pale cropped body photo down the left and centre, a narrow text strip on the right, a tall
//   column of small serif text over the photo following the body's edge, a framed close-up, rotated text, scattered
//   oversized characters and thin rules). Taken: the photograph of a body cropped by the sheet and the small serif
//   column that follows its contour. Changed: mirrored (photo right, strip left), the photo is a statue cut into one
//   ink instead of a pale photograph, the scattered oversized characters became the headline stretched one word per
//   line down the strip, and the framed close-up and rotated text were dropped (one idea).
// Type class: small serif text column + condensed sans caps (ben-06) matched to the brief's pairing: Nyght Serif
//   Regular for the column, Archivo Narrow Bold caps for the headline.
// Story: Madrid's Palacio del Capricho opens for the first time after rescue from ruin.
// Image: design-07, the gilded statue at the window (the palace's sleeping inhabitants, now awake).
// Finish and paper: inked-deboss on rough (pressed into a heavy toothy sheet, like an engraved invitation).
// Two colours in the threshold: the cream paper and one dark ink; cyan on one rule.
// Mood check: hushed, stately, waking.
window.POSTER = async () => {
  const C = __CW__;
  seed(9201);
  const D = 'Archivo Narrow', T = 'Nyght Serif';
  await fonts([`700 100px "${D}"`, `400 16px "${T}"`, `400 16px "Archivo Narrow"`]);
  const pic = await media('media/2026-12-07/design-07-2160.jpg');
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the statue: full height, from the 32-grid column line C.photoCol to the right edge (bleeding off top, right, bottom)
  const px0 = M + GX32 * (C.photoCol ?? 16);
  const pr0 = { x: px0, y: 0, w: W - px0, h: H };
  const ph = boxed(pic, pr0, { crop: C.crop });
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, ph); snap('place-photo', p); }
  const fig = inter(lumMask(levels(ph, 0.05, 0.95), 1 - (C.thr ?? 0.42), { invert: true, soft: 0.01 }), rectMask(pr0));
  draw(g, tint(fig, C.ink));
  snap('step-thr-1', out);

  // the text column: every line starts on a fixed gap left of the figure's ink edge at that height, ranged right to it
  const fd = fig.getContext('2d').getImageData(0, 0, fig.width, fig.height).data, fw = fig.width;
  const edgeAt = (y0, y1) => {   // leftmost ink in the band, scanning from the photo's left edge
    let best = W; for (let y = Math.round(y0 * K); y <= Math.round(y1 * K); y += 2) for (let x = Math.round(px0 * K); x < fw; x++) if (fd[(y * fw + x) * 4 + 3] > 120) { best = Math.min(best, x / K); break; }
    return best;
  };
  const tx = { font: T, size: 16, weight: 400 }, lead = 16 * 1.25;
  const tg = canvas(10, 10).g; tg.font = `400 16px "${T}"`; tg.letterSpacing = `${-0.32}px`;
  const text = C.sublines.join(' ');   // the three sublines once, read top to bottom
  const wordsAll = text.split(/\s+/);
  const col = canvas(); col.g.font = tg.font; col.g.letterSpacing = tg.letterSpacing; col.g.fillStyle = '#fff'; col.g.textAlign = 'right';
  const colW = C.colW ?? GX32 * 8, gapE = C.gapE ?? 24, colL = M + GX32 * ((C.strip ?? 10) + 0.5);
  let wi = 0, y = M + GY32 * (C.colRow ?? 4); const yEnd = H - M - GY32 * 3; let lastY = y, lastR = 0, nLines = 0;
  const furn = ['(Daily Poster)', '(No. 066)', '(Monday 7 December)', '(The Guardian)'];
  // furniture first, then the sublines, one continuous column
  const lines = [];
  furn.forEach((f) => lines.push(f)); lines.push('');
  while (wi < wordsAll.length && lines.length < 200) {
    let l = '';
    const yy = M + GY32 * (C.colRow ?? 4) + lines.length * lead;
    const xr = Math.min(W - M, edgeAt(yy - 14, yy + 4)) - gapE;
    const w = Math.max(GX32 * 3, Math.min(colW, xr - colL));
    while (wi < wordsAll.length) { const t = l ? l + ' ' + wordsAll[wi] : wordsAll[wi]; if (tg.measureText(t).width > w && l) break; l = t; wi++; }
    lines.push(l); if (yy > yEnd) break;
  }
  lines.forEach((l, i) => {
    if (!l) return;
    const yy = M + GY32 * (C.colRow ?? 4) + i * lead, cap = 16 * 0.7;
    const xr = Math.min(W - M, edgeAt(yy - 14, yy + 4)) - gapE;
    col.g.fillText(l, xr, yy + cap); lastY = yy + cap; lastR = xr; nLines++;
  });
  console.log('column lines', nLines);
  draw(g, tint(col, C.ink));
  snap('text-small', out);
  // the one cyan rule under the column, on the next 32-grid row line, as wide as the column's last line
  const ry = M + Math.ceil((lastY + 16 - M) / GY32) * GY32;
  g.fillStyle = C.hl; g.fillRect(Math.round(lastR - GX32 * 4), Math.round(ry), Math.round(GX32 * 4), 2);
  snap('place-rule', out);

  // headline: SALONS / RISE / FROM / RUIN, one word per line in the left strip (M to M + GX32 * C.strip), stretched
  // from the top margin to the bottom margin, the widest word filling the strip
  const stripW = GX32 * (C.strip ?? 10);
  const HS = inkSafe(['SALONS', 'RISE', 'FROM', 'RUIN'], { font: D, weight: 700, size: 120, gap: C.gap ?? 10, minGap: 6, word: 0.2 }, stripW, { finish: C.finish });
  const head = canvas(), Rh = stretchStack(head, HS.lines, ['L', 'L', 'L', 'L']);
  console.log('head', HS.size, Rh.map((r) => Math.round(r.w)));
  window.__info = { size: HS.size, Rh, nLines };

  snapLines(tint(head, C.type), Rh);
  const prt = (gg, k) => {
    printAll(gg, C, { seed: 9202, wear: 0.14 * k, spread: Math.min(0.85, 0.22 * k) });
    printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: 9203, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, prt);
  prt(g, 1);
  snap('printed', out);
  stock(g, C.stock, 9204);
  snap('final', out);
  return out;
};
