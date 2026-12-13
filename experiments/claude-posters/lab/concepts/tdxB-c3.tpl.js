// TEST tdxB · Concept 3 · "born into / warm water" · DESCRIBED (ben-07), brief 2026-11-29 (No. 058), on the 32 x 32 grid.
// grid: 32
// Composition: The top three fifths of a pale pink sheet are a huge close-up of a hippo's eye and wrinkled skin, bled
//   off the top and both sides, printed as a coarse halftone of dark dots on the 32-grid's quarter cells. Along its
//   lower edge the picture comes apart: dots turn into small square pixels that drip down into the open paper in
//   ragged runs, thinner and further apart as they fall, like water running off the animal as it surfaces. Below, on
//   the bottom margin, born into / warm water sits in two tight lowercase lines of Fragment Mono in the vivid pink,
//   warm water edge to edge; the furniture and a subline stand in two small blocks above it. One cell in the eye's
//   catchlight is yellow.
// Description ben-07 (a tight halftone close-up of a face filling the lower part, its top edge breaking into square
//   fragments rising into white space, letters falling in staggered trails above, a tall black bar and tiny labels as
//   anchors). Taken: the halftone close-up of an eye and the edge where the dots break into scattered square pixels.
//   Changed: turned upside down (the picture on top, the pixels falling down out of it, the story's water), the
//   falling letters replaced by a calm set headline on the bottom margin (the type's role changed), no black bar.
// Type class: mono, lowercase (ben-07 "mono sans, lowercase") matched to the brief's text face Fragment Mono (the
//   pairing turned round: Ribes not used).
// Story: Longleat's first hippo calf in more than forty years.
// Image: design-01, a close-up of a hippo's eye and wrinkled skin (the subject, unmistakable).
// Treatment: halftone (two colours: paper and one dark ink), pixels by design.
// Finish and paper: screen on newsprint (a screenprinted halftone on cheap grey stock).
// Mood check: tender, close, a newborn's first look.
window.POSTER = async () => {
  const C = __CW__;
  seed(9301);
  const D = 'Fragment Mono', T = 'Fragment Mono';
  await fonts([`400 100px "${D}"`, `400 16px "${T}"`]);
  const pic = await media('media/2026-11-29/design-01-2160.jpg');
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // headline first: two lines interlocked on the bottom margin, ranged left
  const HS = inkSafe(['born into', 'warm water'], { font: D, weight: 400, size: 160, gap: C.gap ?? 4, minGap: 4, word: 0.3 }, W - 2 * M, { finish: C.finish });
  const head = canvas(), R = pinInterlock(head, HS.lines, ['L', 'L'], 0, 8);
  console.log('head', HS.size, R.map((r) => Math.round(r.w)));

  // the halftone: square cells a quarter of a 32-grid column, from the top edge to the 32-grid row C.photoRow
  const cs = GX32 / 4, cols = Math.ceil(W / cs) + 1, yEnd = M + GY32 * (C.photoRow ?? 19);
  const rows = Math.ceil(yEnd / cs);
  const box = { x: 0, y: 0, w: cols * cs, h: rows * cs };
  const src = canvas(); cover(src.g, pic, box, { crop: C.crop });
  const s = document.createElement('canvas'); s.width = cols; s.height = rows; const sg = s.getContext('2d'); sg.imageSmoothingQuality = 'high';
  sg.drawImage(src, 0, 0, box.w * K, box.h * K, 0, 0, cols, rows);
  const d = sg.getImageData(0, 0, cols, rows).data;
  const lum = (x, y) => { const i = (y * cols + x) * 4; return (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255; };
  const all = []; for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) all.push(lum(x, y)); all.sort((a, b) => a - b);
  const lo = all[Math.floor(all.length * 0.03)], hi = all[Math.floor(all.length * 0.97)];
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, src); snap('place-photo', p); }
  const dots = canvas(), dg = dots.g; dg.fillStyle = '#fff';
  const dark = (x, y) => Math.pow(clamp(1 - (lum(x, y) - lo) / (hi - lo + 1e-6)), C.gamma ?? 1.1);
  // the eye's catchlight: the brightest cell near C.eye (fractions of the halftone)
  let best = null; const ex = Math.round((C.eye?.[0] ?? 0.5) * cols), ey = Math.round((C.eye?.[1] ?? 0.4) * rows);
  for (let y = ey - 10; y <= ey + 10; y++) for (let x = ex - 10; x <= ex + 10; x++) if (x >= 0 && y >= 0 && x < cols && y < rows && (!best || lum(x, y) > best.l)) best = { x, y, l: lum(x, y) };
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    if (best && x === best.x && y === best.y) continue;
    const r = cs * (C.dot ?? 0.6) * Math.sqrt(dark(x, y)); if (r < 0.35) continue;
    dg.beginPath(); dg.arc(x * cs + cs / 2, y * cs + cs / 2, r, 0, Math.PI * 2); dg.fill();
  }
  // the break: in the last few rows dots turn into square pixels, and under the edge runs of pixels drip down, each
  // column's run seeded, sparser as it falls (the pixel squares sit on the same cells)
  const px = canvas(), pg = px.g; pg.fillStyle = '#fff';
  const brk = C.brk ?? 6;
  for (let x = 0; x < cols; x++) {
    for (let k = 0; k < brk; k++) {                // the edge rows: some dots become full square cells, some vanish
      const y = rows - brk + k; const dd = dark(x, Math.min(rows - 1, y));
      const t = k / brk;
      if (rand() < t * 0.6) { dg.save(); dg.globalCompositeOperation = 'destination-out'; dg.fillRect(x * cs, y * cs, cs, cs); dg.restore(); }
      if (rand() < t * dd * 0.9) pg.fillRect(x * cs, y * cs, cs, cs);
    }
    const dd = dark(x, rows - 1);
    let n = Math.floor(rand() * rand() * (C.drip ?? 22) * (0.3 + dd)), y = rows;
    while (n-- > 0) { y += 1 + Math.floor(rand() * rand() * 4); if (rand() < 0.75) pg.fillRect(x * cs, y * cs, cs, cs); }
  }
  // nothing drips into the small type or the headline
  const smTop = M + GY32 * (C.smRow ?? 23);
  pg.save(); pg.globalCompositeOperation = 'destination-out'; pg.fillRect(0, smTop - 24, W, H); pg.restore();
  draw(g, tint(dots, C.ink)); draw(g, tint(px, C.ink));
  if (best) { g.fillStyle = C.hl; g.fillRect(best.x * cs, best.y * cs, cs, cs); }
  snap('step-halftone-1', out);

  // small type: furniture and subline 2 on the 32-grid row C.smRow, ranged left on the margin and on column 16
  const tx = { font: T, size: 16, weight: 400, lead: 1.15 };
  const furn = ['(Daily Poster)', '(No. 058)', '(Sunday 29 November)', '(BBC News)'];
  const sub = balance(C.sublines[1], { ...tx, minW: GX32 * 10, maxW: GX32 * 15, lines: [4, 4], strict: true });
  const sm = canvas();
  const rF = block(sm.g, furn, M, smTop, tx);
  const rS = block(sm.g, sub.lines, M + GX32 * 16, smTop, tx);
  draw(g, tint(sm, C.ink));
  snap('text-small', out);
  window.__info = { size: HS.size, R, smBottom: Math.max(rF.y + rF.h, rS.y + rS.h), headTop: R[0].y, hl: best };

  snapLines(tint(head, C.type), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 9302, wear: 0.14 * k, spread: Math.min(0.85, 0.22 * k) });
    printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: 9303, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 9304);
  snap('final', out);
  return out;
};
