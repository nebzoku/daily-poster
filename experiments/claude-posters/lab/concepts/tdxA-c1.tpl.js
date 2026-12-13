// TEST tdxA · Concept 1 · DESCRIBED (ben-01) on brief 2026-12-03 (No. 062) · "A trillion glimpses / of home"
// grid: 32
// Composition: A pale sheet ruled into the 32 x 32 grid with hairlines, every cell between the two headline lines
//   holding a tiny figure: how much starlight the 1880s Cygnus plate shows in that patch of sky, a census written out
//   cell by cell. Where the count is highest the cell is filled solid dark with its figure knocked out, so the dense
//   heart of the Milky Way builds up as a block pattern. One loose magenta line wanders round that dense region,
//   breaking into dots for part of its run: home, outlined by hand on a technical sheet. A trillion glimpses runs edge to
//   edge on the top margin and of home sits ranged right on the bottom margin, in EB Garamond sentence case; the
//   furniture and a subline sit in a clear band above of home.
// Description ben-01 (type: serif headings, mono figures). Taken: the dense monochrome technical framework of rules and
//   numerical tables, and one loose bright contour line over the precise grid that breaks into dots. Changed: the
//   numbers are real (each cell's measured starlight from the brief's photographic plate) so the table IS the image;
//   the black-and-white strip of squares becomes the filled densest cells, wherever the stars are; the pink circles
//   are left out (one idea, and stars as circles would be decoration); the small serif headings become the poster's
//   own large serif headline on the top and bottom margins.
// Story: Gaia's trillion observations map the Milky Way, our home, in 3D. Everyday thing: a star chart, a census.
// Image: image-02 (A Section of the Constellation Cygnus, 1880s plate, The Met), sampled, never shown as a photo.
// Type: EB Garamond Medium sentence case (the brief's serif text face, matching the description's serif headings);
//   figures in Apfel Grotezk at 8 px (nearest to the mono figures; the pairing has no mono).
// Finish and paper: letterpress on uncoated. Mood: calm, precise, a little wondrous.
window.POSTER = async () => {
  const C = __CW__;
  seed(9101);
  const D = 'EB Garamond', T = 'Apfel Grotezk';
  await fonts([`500 100px "${D}"`, `400 16px "${D}"`, `400 8px "${T}"`]);
  const pic = await media('media/2026-12-03/image-02-2160.jpg');
  const out = canvas(), g = out.g;
  g.fillStyle = C.paper; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // headline: A trillion glimpses on the top margin edge to edge, of home ranged right on the bottom margin
  const HS = inkSafe(['A trillion glimpses', 'of home'], { font: D, weight: 500, size: 160, gap: C.gap ?? 6, minGap: 4, word: 0.22 }, W - 2 * M, { finish: C.finish });
  const head = canvas(), R = pinInterlock(head, HS.lines, ['L', 'R'], 1, 10);

  // the census: rows between the two lines, on the 32 grid
  const r0 = Math.ceil((R[0].y + R[0].h + 32 - M) / GY32), rS = Math.floor((R[1].y - 24 - M) / GY32);
  const r1 = rS - 3;                                 // three rows kept clear for the small type above "of home"
  const rows = r1 - r0, cols = 32, sub = 10;
  const s = document.createElement('canvas'); s.width = cols * sub; s.height = rows * sub; const sg = s.getContext('2d');
  const cr = C.crop, iw = pic.naturalWidth, ih = pic.naturalHeight;
  sg.drawImage(pic, cr[0] * iw, cr[1] * ih, cr[2] * iw, cr[3] * ih, 0, 0, s.width, s.height);
  const d = sg.getImageData(0, 0, s.width, s.height).data, n = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    let k = 0; for (let y = 0; y < sub; y++) for (let x = 0; x < sub; x++) { const i = ((r * sub + y) * s.width + c * sub + x) * 4; if ((0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255 > (C.starAt ?? 0.42)) k++; }
    n.push(k);
  }
  const sorted = [...n].sort((a, b) => a - b), hi = sorted[Math.floor(sorted.length * (C.fillPct ?? 0.9))];
  // hairline rules of the 32 grid over the census rows
  const rules = canvas(); rules.g.strokeStyle = '#fff'; rules.g.lineWidth = 0.6;
  for (let c = 0; c <= cols; c++) { rules.g.beginPath(); rules.g.moveTo(M + c * GX32, M + r0 * GY32); rules.g.lineTo(M + c * GX32, M + r1 * GY32); rules.g.stroke(); }
  for (let r = r0; r <= r1; r++) { rules.g.beginPath(); rules.g.moveTo(M, M + r * GY32); rules.g.lineTo(W - M, M + r * GY32); rules.g.stroke(); }
  draw(g, tint(rules, C.rule));
  snap('shape-grid', out);
  const fill = canvas(), figs = canvas(), knock = canvas();
  fill.g.fillStyle = '#fff';
  [figs, knock].forEach((c) => { c.g.font = `400 8px "${T}"`; c.g.fillStyle = '#fff'; c.g.textAlign = 'right'; });
  n.forEach((k, i) => {
    const c = i % cols, r = Math.floor(i / cols) + r0, b = g32(c, r);
    const dark = k >= hi && k > 0;
    if (dark) fill.g.fillRect(b.x, b.y, b.w, b.h);
    (dark ? knock : figs).g.fillText(String(k).padStart(2, '0'), b.x + b.w - 3, b.y + 11);
  });
  draw(g, tint(fill, C.dark)); draw(g, tint(figs, C.fig)); draw(g, tint(knock, C.paper));
  snap('step-census-1', out);

  // the one loose line: the edge of the densest region, from the counts smoothed out
  const f = document.createElement('canvas'); f.width = cols; f.height = rows; const fg = f.getContext('2d'), fd = fg.createImageData(cols, rows);
  const mx = sorted[sorted.length - 1] || 1;
  n.forEach((k, i) => { const v = Math.round(255 * k / mx); fd.data[i * 4] = fd.data[i * 4 + 1] = fd.data[i * 4 + 2] = v; fd.data[i * 4 + 3] = 255; });
  fg.putImageData(fd, 0, 0);
  const field = canvas(); field.g.imageSmoothingQuality = 'high'; field.g.filter = `blur(${(C.blur ?? 34) * K / 2}px)`;
  field.g.drawImage(f, M, M + r0 * GY32, W - 2 * M, rows * GY32); field.g.filter = 'none';
  const area = canvas(); area.g.fillStyle = '#fff'; area.g.fillRect(M, M + r0 * GY32, W - 2 * M, rows * GY32);
  const inset = canvas(); inset.g.fillStyle = '#fff'; inset.g.fillRect(M + 2 * GX32, M + (r0 + 1) * GY32, W - 2 * M - 4 * GX32, (rows - 2) * GY32);
  // the densest part of the plate, kept a little inside the census so the line closes on the sheet
  const inside = inter(lumMask(field, pct(field, C.linePct ?? 0.85), { soft: 0.005 }), inset);
  // keep only the biggest region, so it is ONE line
  { const w = inside.width, h = inside.height, id = inside.g.getImageData(0, 0, w, h), a = id.data, lab = new Int32Array(w * h); let best = 0, bestN = 0, cur = 0;
    for (let i = 0; i < w * h; i++) { if (lab[i] || a[i * 4 + 3] < 128) continue; cur++; let cnt = 0; const st = [i]; lab[i] = cur;
      while (st.length) { const q = st.pop(); cnt++; const x = q % w; for (const r of [q - 1, q + 1, q - w, q + w]) { if (r < 0 || r >= w * h || lab[r] || a[r * 4 + 3] < 128) continue; if ((r === q - 1 && x === 0) || (r === q + 1 && x === w - 1)) continue; lab[r] = cur; st.push(r); } }
      if (cnt > bestN) { bestN = cnt; best = cur; } }
    for (let i = 0; i < w * h; i++) if (lab[i] !== best) a[i * 4 + 3] = 0; inside.g.putImageData(id, 0, 0); }
  const band = cut(alphaThr(blurred(inside, 2.2), 0.04), alphaThr(blurred(inside, 2.2), 0.96));
  // part of the run breaks into dots: a dot screen where a slow noise says so
  const dots = canvas(); dots.g.fillStyle = '#fff';
  for (let y = 0; y < H; y += 9) for (let x = 0; x < W; x += 9) dots.g.fillRect(x, y, 5, 5);
  const half = canvas(); half.g.fillStyle = '#fff'; half.g.fillRect(C.dotX ?? W * 0.55, 0, W, H);
  const line = union(cut(band, half), inter(inter(band, half), dots));
  draw(g, tint(inter(line, area), C.hl));
  snap('shape-line', out);

  // small type: furniture and subline 1, in the clear rows above "of home", ranged left on the 32 grid
  const tx = { font: D, size: 16, weight: 400, lead: 1.15 };
  const furn = ['(Daily Poster)', '(No. 062)', '(Thursday 3 December)', '(The Guardian)'];
  const subl = balance(C.sublines[0], { ...tx, minW: GX32 * 5, maxW: GX32 * 8, lines: [4, 4], strict: true });
  const yS = M + (r1 + 0.5) * GY32, sm = canvas();
  block(sm.g, furn, M, yS, tx);
  block(sm.g, subl.lines, M + 8 * GX32, yS, tx);
  draw(g, tint(sm, C.text));
  snap('text-small', out);
  window.__info = { size: HS.size, r0, r1, hi, mx };

  snapLines(tint(head, C.type), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 9102, wear: 0.12 * k, spread: Math.min(0.85, 0.18 * k) });
    printHead(gg, head, C.type, C.finish, { bg: C.paper, seed: 9103, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 9104);
  snap('final', out);
  return out;
};
