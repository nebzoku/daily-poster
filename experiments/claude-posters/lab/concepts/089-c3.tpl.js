// No. 089 · Concept 3 · Combined · "THE YEAR / ENDS IN WHITE" · IM Fell English SC (the brief's display), all caps,
//   centred in the drawing's plain middle band, ENDS IN WHITE edge to edge; small type Spectral (the brief's text face).
// Composition: A pale sheet carrying a photocopy of the whole drawing in three greens: at the top a range of snowy
//   Highland hills under a stepped sky, then the drawing's own plain band across the middle, then, seen from high
//   above, a single-track road winding through deep snow, fence posts and tyre tracks, a stalled car pulled in. The
//   copier is running out of toner: from the middle of the road downwards the copy loses its pale tones first, then its
//   mid tones, until only the ink lines are left, and then nothing, so the bottom of the sheet is blank paper. Only the
//   snowplough is still there at full strength, red, printed on its own plate, with its frost beacon, clearing its curve
//   through the white. The headline sits centred in the band in old almanac capitals; the furniture and the brief's
//   first and third sublines sit in the white at the foot on the bottom margin. One strip of tape holds the top edge.
// Story in one line: heavy snow and ice are forecast for Scotland as a polar air mass closes out 2026.
// Everyday thing: a photocopy fading as the toner runs out; and the gritter or plough out on an empty white road.
// Visual idea: the year runs out like the toner: the picture whites out down the sheet, literally ending in white, and
//   the one thing still printing is the plough doing its work (photocopy + spot colour in register = the snow taking
//   over and the road kept open).
// Image: scamp 03 (straight down on the road from very high, the ridge above and the plain band left for the type;
//   passed the checker, no people), as one photocopy so the whole sheet shares one visual language (Round 57).
// Combined, from Ben's last combined picks (073 2D and 081 2A, a photocopy that keeps the drawing's lines with one
//   colour printed in register): two things changed: the copy fades out down the sheet instead of holding even, and
//   the colour is one object (the plough), not a card.
// Type: IM Fell English SC, the brief's display face (inky, old-almanac), in capitals (rule 3: a serif big in caps) with
//   Spectral for the small type, the brief's pairing. No library face on this concept: c1 and c2 carry Ben's library.
// Finish and paper: bleed (ink soaked into the sheet) on newsprint, as an almanac or a parish notice would print; the
//   whole sheet through printSheet; tape, then scanned and folded.
// Mood check: quiet, wintry and a little wry; the white is calm, not an absence.
window.POSTER = async () => {
  const C = __CW__;
  seed(8931);
  const D = C.font, T = C.small;
  await fonts([`100px "${D}"`, `400 16px "${T}"`]);
  const sc = await img(C.scamp);
  const out = canvas(), g = out.g;
  g.fillStyle = C.paper; g.fillRect(0, 0, W, H);
  snap('bg', out);
  const src = canvas(); cover(src.g, sc, { x: 0, y: 0, w: W, h: H }, { fy: C.fy });
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, src); snap('place-illustration', p); }

  // the photocopy: every pixel snapped to the drawing's colours first (Round 85), the plough's reds and the beacon kept
  // for their own plate, the rest mapped by lightness to the tones; below C.fadeA the toner runs out, palest tones first
  const P = C.cols.map(hexRGB), tones = C.tones.map(hexRGB), spot = new Set(C.spot.map((h) => h.toUpperCase()));
  const nz = noise(C.noiseScale), NW = W * K;
  // the plough's key line prints on its own plate too, unfaded: the darkest tone within C.pad px of its reds and frost
  const near = (() => { const c = canvas(), m = canvas(); draw(c.g, src); const id = c.g.getImageData(0, 0, c.width, c.height), d = id.data;
    for (let p = 0, i = 0; p < d.length; p += 4, i++) { const y = Math.floor(i / c.width) / K; let bi = 0, bd = 1e9; for (let k = 0; k < P.length; k++) { const q = P[k], v = (d[p] - q[0]) ** 2 + (d[p + 1] - q[1]) ** 2 + (d[p + 2] - q[2]) ** 2; if (v < bd) { bd = v; bi = k; } }
      d[p] = d[p + 1] = d[p + 2] = 255; d[p + 3] = (y > C.spotY && spot.has(C.cols[bi].toUpperCase())) ? 255 : 0; }
    c.g.putImageData(id, 0, 0); m.g.filter = `blur(${C.pad * K / 2}px)`; draw(m.g, c); m.g.filter = 'none';
    const md = m.g.getImageData(0, 0, m.width, m.height).data, o = new Uint8Array(m.width * m.height); for (let i = 0; i < o.length; i++) o[i] = md[i * 4 + 3] > 8 ? 1 : 0; return o; })();
  const copy = (fadeOn) => {
    const c = canvas(), sp = canvas(); draw(c.g, src);
    const id = c.g.getImageData(0, 0, c.width, c.height), d = id.data, sid = sp.g.createImageData(c.width, c.height), s = sid.data;
    for (let p = 0, i = 0; p < d.length; p += 4, i++) {
      let bi = 0, bd = 1e9;
      for (let k = 0; k < P.length; k++) { const q = P[k], v = (d[p] - q[0]) ** 2 + (d[p + 1] - q[1]) ** 2 + (d[p + 2] - q[2]) ** 2; if (v < bd) { bd = v; bi = k; } }
      const y = Math.floor(i / c.width) / K;
      if (spot.has(C.cols[bi].toUpperCase()) && y > C.spotY) { const t = hexRGB(C.spotMap[C.cols[bi].toUpperCase()] || C.cols[bi]); s[p] = t[0]; s[p + 1] = t[1]; s[p + 2] = t[2]; s[p + 3] = 255; d[p + 3] = 0; continue; }
      const q = P[bi], l = (0.2126 * q[0] + 0.7152 * q[1] + 0.0722 * q[2]) / 255;
      let k = Math.min(tones.length - 1, Math.floor(Math.pow(l, C.gamma) * tones.length * 0.999));
      if (fadeOn && !(near[i] && k <= 1)) {
        let f = 1; if (y > C.fadeA) f = 1 - (y - C.fadeA) / (C.fadeB - C.fadeA);
        f += (nz[Math.min(nz.length - 1, i)] - 0.5) * C.blot * (y > C.fadeA ? 1 : 0);
        const dark = 1 - k / (tones.length - 1);    // 1 for the ink lines, 0 for paper
        if (dark < 1 - f + 1e-6 || f <= 0) k = tones.length - 1;
      }
      const t = tones[k]; d[p] = t[0]; d[p + 1] = t[1]; d[p + 2] = t[2]; d[p + 3] = k === tones.length - 1 ? 0 : 255;   // the paper tone is the sheet itself
    }
    c.g.putImageData(id, 0, 0); sp.g.putImageData(sid, 0, 0); return [c, sp];
  };
  if (CAPTURE) { const p = canvas(); draw(p.g, out); const [a, b] = copy(false); draw(p.g, a); draw(p.g, b); snap('step-copy-1', p); }
  const [cp, spotL] = copy(true);
  draw(g, cp); snap('step-copy-2', out);
  draw(g, spotL); snap('place-spot', out);   // the plough's red plate, in register

  // one strip of tape over the top edge
  if (C.tape) { tape(g, { x: C.tape[0], y: -20, w: TAPE_W, h: C.tape[1] }, C.tapeCol, 8936); snap('place-tape', out); }

  // the headline: two centred lines in the band, ENDS IN WHITE edge to edge; cap height to the band's top edge equals
  // the last baseline to its bottom edge (Round 95, caps)
  const HS = inkSafe(C.lines, { font: D, weight: 400, size: 160, gap: C.gap, minGap: C.minGap, word: 0.26 }, W - 2 * M, { preset: 'letterpress', wear: 0.1, spread: 0.2, finish: C.finish });
  const L = spreadWords(HS.lines, W - 2 * M), base = (t) => t.base - t.box.y;
  const capH = setOptical('H', { ...L[0].o }).box.h;
  const pitch = Math.max(interlockPitch(L[0], 'C', L[1], 'C', C.lineGap), capH * C.minLead);
  const span = capH + pitch, top = C.band[0] + (C.band[1] - C.band[0] - span) / 2;
  const head = canvas(), R = [];
  R[0] = place(head, L[0], { cx: W / 2, top: top + capH - base(L[0]) });
  R[1] = place(head, L[1], { cx: W / 2, top: top + capH + pitch - base(L[1]) });
  console.log('size', L[0].o.size, 'cap', Math.round(capH), 'pitch', Math.round(pitch), 'gaps', Math.round(top - C.band[0]), Math.round(C.band[1] - (top + span)), 'R', JSON.stringify(R.map((r) => [r.x, r.y, r.w, r.h].map(Math.round))));

  // small type in the white at the foot, last baselines on the bottom margin: the furniture, then the brief's first
  // subline (what is happening) and its third (the chill spreading), which leans on the first (Round 85)
  const t = { font: T, size: 16, weight: 400, lead: 1.0, color: C.text, anchor: 'bottom' };
  const s1 = balance(C.subline1, { ...t, minW: 130, maxW: 210, lines: [5, 5], strict: true });
  const s3 = balance(C.subline3, { ...t, minW: 130, maxW: 210, lines: [5, 5], strict: true });
  const small = canvas();
  const r0 = block(small.g, C.furniture, M, H - M, t);
  const r1 = block(small.g, s1.lines, M + C.s1Col * COL, H - M, t);
  const r2 = block(small.g, s3.lines, W - M, H - M, { ...t, align: 'right' });
  console.log('small', JSON.stringify(s1.lines), JSON.stringify(s3.lines), 'gaps', Math.round(r1.x - r0.x - r0.w), Math.round(r2.x - r1.x - r1.w), 'busy', busyBehind(out, r0).toFixed(3), busyBehind(out, r1).toFixed(3), busyBehind(out, r2).toFixed(3));
  draw(g, small);
  snap('text-small', out);

  snapLines(tint(head, C.type), R);
  inkTrials(out, (gg, k) => { printSheet(gg, C, { seed: 8932, bg: C.paper, wear: 0.18 * k, spread: Math.min(0.85, 0.45 * k), calm: C.calm }); printHead(gg, head, C.type, C.finish, { bg: C.paper, seed: 8933, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) }); });
  printSheet(g, C, { seed: 8932, bg: C.paper, calm: C.calm });
  printHead(g, head, C.type, C.finish, { bg: C.paper, seed: 8933, wear: HS.ink.wear, spread: HS.ink.spread });
  snap('printed', out);
  stock(g, C.stock, 8934);
  scan(g, 8935, { amount: 0.6 });
  snap('final', out);
  return out;
};

function hexRGB(h) { return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); }
