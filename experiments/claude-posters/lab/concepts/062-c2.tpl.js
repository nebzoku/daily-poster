// No. 062 · Concept 2 · EDITORIAL (Round 41: all three SUBLINES as text columns, our headline the only headline) ·
// "A trillion / glimpses / of home" · EB Garamond Medium, sentence case (the pairing swapped round: the serif text face
// as the headline), interlocked tight, one block CENTRED on the bottom margin, the widest line edge to edge, mirroring
// the centred disc above it (Round 9). The furniture and the brief's three sublines run as four text columns along the
// top margin, two grid columns each, first caps on the top margin, four lines each.
// Story: Gaia's trillion observations have given astronomers a new three-dimensional map of our home galaxy.
// Everyday thing: a star map, the round chart of the sky.
// Visual idea: the oldest printed star chart turning into data. Dürer's 1515 map of the northern sky, thresholded, sits
//   in one strong disc of the vivid on a paper-white sheet (Round 42: paper ground, one field of colour). Its left
//   half stays a woodcut; its right half is pixelated into big square cells on a grid that starts on the disc's centre
//   line, the same sky as a trillion measurements. One cell is magenta: home, the spot you are in.
//   Object + subject = story: a hand-drawn sky + Gaia's pixels = a trillion glimpses of home.
// Image: image-01 (Albrecht Dürer, The Celestial Map, Northern Hemisphere, 1515, The Met), thresholded and pixelated.
// Finish and paper: inked-deboss on smooth: the serif pressed into a clean, bright sheet, like a fine atlas plate.
// Arrangement: one centred block on the bottom margin with the editorial columns on top (c1 is stretched top and
//   bottom, c3 is in the middle band).
// Mood check: wonder and order; calm, bright, a little scholarly.
window.POSTER = async () => {
  const C = __CW__;
  seed(6211);
  const D = 'EB Garamond', T = 'EB Garamond';
  await fonts([`500 100px "${D}"`, `500 16px "${T}"`]);
  const durer = await media('media/2026-12-03/image-01-2160.jpg');
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the headline: three lines, one size, sentence case, interlocked, centred, the last ink on the bottom margin
  const TX = ['A trillion', 'glimpses', 'of home'];
  const HS = inkSafe(TX, { font: D, weight: 500, size: 200, gap: 4, minGap: 3, word: 0.2 }, W - 2 * M, { preset: 'letterpress', wear: 0.08, spread: 0.12 });
  const head = canvas();
  const R = pinInterlock(head, HS.lines, ['C', 'C', 'C'], 0, 10);

  // the small type: four columns on the top margin, two grid columns each (furniture, then the three sublines in the
  // brief's order), first caps on the top margin
  const t = { font: T, size: 16, weight: 500, lead: 0.9, color: C.text };
  const furn = ['(Daily Poster)', '(No. 062)', '(Thursday 3 December)', '(The Guardian)'];
  const subs = [
    'Gaia’s trillion observations of the Milky Way reveal dozens of dormant black holes and thousands of potential planets.',
    'The European Space Agency mission has found the nearest black hole to Earth, with more discoveries to come.',
    'A star-mapping telescope’s vast archive is giving astronomers a new, three-dimensional portrait of our home galaxy.',
  ];
  const sm = canvas();
  const cols = [block(sm.g, furn, M, M, t)];
  subs.forEach((s, i) => { const b = balance(s, { ...t, minW: COL * 1.0, maxW: COL * 2 - 24, lines: [4, 4], strict: true }); cols.push(block(sm.g, b.lines, M + COL * 2 * (i + 1), M, t)); });
  const textBot = Math.max(...cols.map((c) => c.y + c.h));

  // the disc: centred between the columns and the headline, the gaps above and below it matched
  const hTop = Math.min(...R.map((r) => r.y)), gap = 48;
  const dia = Math.min(COL * 6.5, hTop - textBot - 2 * gap), cx = W / 2, cy = (textBot + hTop) / 2, r = dia / 2;
  const discM = circleMask(cx, cy, r);
  g.fillStyle = C.disc; g.save(); g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill(); g.restore();
  snap('shape-disc', out);
  // the map's circle (image centre 815, 965, radius 690) laid exactly into the disc
  const sc = r / 690, src = canvas();
  src.g.drawImage(durer, cx - 815 * sc, cy - 965 * sc, durer.naturalWidth * sc, durer.naturalHeight * sc);
  const srcD = inter(src, discM);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, srcD); snap('place-map', p); }
  const Lv = levels(srcD, 0.03, 0.97);
  const lines = inter(lumMask(Lv, C.thr, { invert: true, blur: 0.4 }), discM);
  const left = rectMask({ x: 0, y: 0, w: cx, h: H }), right = rectMask({ x: cx, y: 0, w: W - cx, h: H });
  draw(g, tint(lines, C.line));
  snap('step-thr-1', out);
  // the right half pixelated: cells on a grid starting on the centre line, sized to divide the radius evenly; each cell
  // takes the share of ink in it, snapped to the disc's colour, a mid and the line colour; only cells inside the disc
  const ink = canvas(); draw(ink.g, tint(lines, '#000')); const fill = canvas(); fill.g.fillStyle = '#fff'; fill.g.fillRect(0, 0, W, H); draw(fill.g, ink);
  const pix = (n) => {
    const cs = r / n, c = canvas(), sd = fill.g.getImageData(0, 0, W * K, H * K).data, cells = [];
    for (let j = -n; j < n; j++) for (let i = 0; i < n; i++) {
      const x = cx + i * cs, y = cy + j * cs;
      if (Math.hypot(x + cs / 2 - cx, y + cs / 2 - cy) > r - cs * 0.15) continue;
      let s = 0, N = 0; for (let yy = Math.round(y * K); yy < Math.round((y + cs) * K); yy += 2) for (let xx = Math.round(x * K); xx < Math.round((x + cs) * K); xx += 2) { s += sd[(yy * W * K + xx) * 4]; N++; }
      cells.push({ x, y, cs, v: 1 - s / N / 255 });   // share of ink in the cell
    }
    // ranked, so the cells spread over the tones like a density map: the densest in the line colour, then the shades
    const vs = cells.map((q) => q.v).sort((a, b) => a - b), at = (f) => vs[Math.floor(f * (vs.length - 1))];
    const cuts = C.steps.map((st) => [at(st[0]), st[1]]);
    for (const q of cells) { let col = C.disc; for (const [v, cc] of cuts) if (q.v >= v) col = cc; q.col = col; c.g.fillStyle = col; c.g.fillRect(q.x, q.y, q.cs, q.cs); }
    return { c, cells };
  };
  const cellsMask = (n) => { const cs = r / n, c = canvas(); c.g.fillStyle = '#fff'; for (let j = -n; j < n; j++) for (let i = 0; i < n; i++) { const x = cx + i * cs, y = cy + j * cs; if (Math.hypot(x + cs / 2 - cx, y + cs / 2 - cy) <= r - cs * 0.15) c.g.fillRect(x, y, cs, cs); } return c; };
  if (CAPTURE) for (const [k, n] of [[2, 24], [3, 5], [4, 14]]) { const p = canvas(); draw(p.g, out); const q = pix(n); p.g.fillStyle = C.disc; draw(p.g, tint(right, C.bg)); draw(p.g, inter(out, left)); draw(p.g, q.c); snap(`step-pix-${k}`, p); }
  const N = C.n, P = pix(N);
  // the right half of the disc: the woodcut cleared, the cells laid in (the cells' stepped edge is the disc's edge there)
  g.save(); g.beginPath(); g.rect(cx, 0, W - cx, H); g.clip(); g.fillStyle = C.bg; g.fillRect(0, 0, W, H); g.restore();
  draw(g, P.c);
  snap('step-pix-5', out);
  // home: one cell in the magenta, a quiet one a little out from the centre (the Sun is not at the middle of the galaxy)
  const home = P.cells.filter((q) => q.col === C.disc && Math.hypot(q.x - cx, q.y - cy) > r * 0.4 && Math.hypot(q.x - cx, q.y - cy) < r * 0.6 && q.y > cy).sort((a, b) => Math.abs(a.x - (cx + r * 0.45)) - Math.abs(b.x - (cx + r * 0.45)))[0];
  g.fillStyle = C.hl; g.fillRect(home.x, home.y, home.cs, home.cs);
  snap('place-home', out);
  draw(g, sm);
  snap('text-small', out);

  snapLines(tint(head, C.type), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 6212, wear: 0.1 * k, spread: Math.min(0.85, 0.2 * k) });
    printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: 6213, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 6214);
  snap('final', out);
  return out;
};
