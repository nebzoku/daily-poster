// grid: 64
// No. 089 · Concept 5 (Ben, 30 Dec: combine the experimental, moodboard-led layouts with the illustration, the 64 by 64 grid and
//   the overlapping; "on a combined day ... everything up to this point is informing the combined ones") · "The Polar / Express /
//   arrives" · Combined
// Built from: 087 1 (the headline as lamps, read dot by dot, lit with a halo and a hot core, unlit sockets around them; the
//   digest's w53 Try this week 1, letters made of dots on the grid); 080 8C and Round 106 (pixels on the 64 x 64 grid between
//   the margins, the outer cells to the paper's edge); 088 5 (one size of type in pills, and every lit shape leaving a sideways
//   trail laid under it); 073 3A and 081 3B (the drawing kept as drawn, a band of cells where it changes).
// The idea: the night sky over the viaduct is an arrivals board. Wherever the drawing is sky, the 64-grid's cells carry an unlit
//   lamp; the headline is lit across the board in pale lamps, dot by dot, running straight over the stone where the words cross
//   it, each lamp trailing back to the right, the way the train came. The drawing (scamp 01, the viaduct, the train with its
//   frost headlamp, the one hint) is printed as drawn. The furniture and the first subline sit in dark pills of one size along
//   the snow at the foot, a phrase to a pill.
// Composition: full bleed drawing; the board fills the dark sky down the top half and more; three lines of lamp letters from the
//   top margin, ranged left on the grid, the longest line edge to edge; pills stepped on the bottom rows.
// Story in one line: polar air from Canada and Greenland arrives over Scotland, bringing snow and ice as 2026 ends.
// Everyday thing: a station's dot-matrix arrivals board; a train on a viaduct in snow.
// Type: the headline in a 5 x 7 lamp alphabet, as a station board has it (Neue Bit, read lamp by lamp, broke up at this grid);
//   each lamp one column by two rows, so the letters stand tall like a board's; the pills in PP Neue Montreal
//   Medium at one size (type-specimens.md: sentence case).
// Finish and paper: the drawing through printSheet (screen); the lamps, their glow and trails laid on after the print, as light
//   is (087 1); pills printed with typePrint; then the stock, uncoated.
// Ground: the drawing's deep green night.
// Mood check: an arrival announced; bright, cold, a little festive.
window.POSTER = async () => {
  const C = __CW__; seed(8951);
  const T = 'PPNeueMontreal-Medium', S = C.pillSize;
  await fonts([`400 ${S}px "${T}"`]);
  const sc = await img(C.scamp);
  const out = canvas(), g = out.g;
  g.fillStyle = C.ground; g.fillRect(0, 0, W, H); snap('bg', out);
  const src = canvas(); src.g.filter = `blur(${C.soft * K / 2}px)`; cover(src.g, sc, { x: 0, y: 0, w: W, h: H }, { fy: C.fy }); src.g.filter = 'none';
  snapPalette(src, C.cols, C.remap || {});
  { const sh = canvas(); cover(sh.g, sc, { x: 0, y: 0, w: W, h: H }, { fy: C.fy }); const a = sh.g.getImageData(0, 0, sh.width, sh.height), b = src.g.getImageData(0, 0, src.width, src.height), ad = a.data, bd = b.data;
    for (let p = 0; p < ad.length; p += 4) if (0.2126 * ad[p] + 0.7152 * ad[p + 1] + 0.0722 * ad[p + 2] < C.lineLum) { bd[p] = bd[p + 1] = bd[p + 2] = 0; } src.g.putImageData(b, 0, 0); }
  draw(g, src); snap('place-illustration', out);

  // the 64 x 64 grid between the margins
  const N = 64, cw = (W - 2 * M) / N, ch = (H - 2 * M) / N, cx = (i) => M + (i + 0.5) * cw, cy = (j) => M + (j + 0.5) * ch, R0 = Math.min(cw, ch) * C.dotR;
  const sd = src.g.getImageData(0, 0, src.width, src.height).data, sky = new Set(C.sky.map((h) => h.toUpperCase()));
  const isSky = (i, j) => { const cnt = {}; for (let y = Math.round((M + j * ch) * K); y < Math.round((M + (j + 1) * ch) * K); y += 3) for (let x = Math.round((M + i * cw) * K); x < Math.round((M + (i + 1) * cw) * K); x += 3) { const q = (y * src.width + x) * 4, k = '#' + ((sd[q] << 16) | (sd[q + 1] << 8) | sd[q + 2]).toString(16).padStart(6, '0').toUpperCase(); cnt[k] = (cnt[k] || 0) + 1; }
    const top = Object.entries(cnt).sort((a, b) => b[1] - a[1])[0]; return top && sky.has(top[0]); };

  // the headline as a board would show it: a 5 x 7 lamp alphabet, each lamp one column wide and C.vy rows tall, two columns
  // between letters, set on the 64 grid (C.rows: each line's top row; 'R' lines ranged right)
  const F = { T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'], H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
    E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'], P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
    O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'], L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
    A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'], R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
    X: ['10001', '10001', '01010', '00100', '01010', '10001', '10001'], S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
    I: ['11111', '00100', '00100', '00100', '00100', '00100', '11111'], V: ['10001', '10001', '10001', '10001', '10001', '01010', '00100'], ' ': ['00000', '00000', '00000', '00000', '00000', '00000', '00000'] };
  const lit = new Uint8Array(N * N), sz = C.vy;
  C.lines.forEach((t, k) => { const wC = t.length * 7 - 2, c0 = C.align[k] === 'R' ? N - wC : 0;
    [...t].forEach((ch, n) => F[ch].forEach((row, y) => [...row].forEach((v, x) => { if (v !== '1') return; for (let dy = 0; dy < C.vy; dy++) { const j = C.rows[k] + y * C.vy + dy, i = c0 + n * 7 + x; if (j < N && i < N) lit[j * N + i] = 1; } }))); });
  console.log('size', Math.round(sz), 'lit', lit.reduce((a, b) => a + b, 0));

  // the sockets: an unlit lamp in every sky cell that isn't lit
  const sock = canvas(); sock.g.fillStyle = '#fff'; let nS = 0;
  for (let j = 0; j < C.boardRows; j++) for (let i = 0; i < N; i++) if (!lit[j * N + i] && isSky(i, j)) { sock.g.beginPath(); sock.g.arc(cx(i), cy(j), R0, 0, Math.PI * 2); sock.g.fill(); nS++; }
  draw(g, tint(sock, C.socket)); snap('step-sockets', out);

  // pills: one size, a phrase to a pill, stepped on the bottom rows over the snow
  const mq = canvas(10, 10).g; mq.font = `400 ${S}px "${T}"`; mq.letterSpacing = `${-0.02 * S}px`;
  const capP = mq.measureText('H').actualBoundingBoxAscent, ph = C.pillRows * ch, padX = Math.round(S * 0.55);
  const pills = canvas(), ptxt = canvas(); const P = [];
  C.pills.forEach(([t, r, c]) => { const m = mq.measureText(t), w = m.actualBoundingBoxRight + m.actualBoundingBoxLeft + 2 * padX, y = M + r * ch;
    let x = c === 'R' ? W - M - w : M + c * cw; if (x + w > W - M) x = W - M - w;
    pills.g.fillStyle = '#fff'; pills.g.beginPath(); pills.g.roundRect(x, y, w, ph, ph / 2); pills.g.fill();
    ptxt.g.font = mq.font; ptxt.g.letterSpacing = mq.letterSpacing; ptxt.g.fillStyle = '#fff'; ptxt.g.fillText(t, x + padX + m.actualBoundingBoxLeft, y + (ph + capP) / 2); P.push({ x, y, w }); });
  draw(g, tint(pills, C.pill)); snap('shape-pills', out);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, tint(ptxt, C.pillText)); snap('text-small', p); }

  // the lamps, laid on after the print: trails first (each lamp smeared back to the right), then the glow, the lamp, its core
  // a lamp that lands on the stone flips to a dark dot printed on it (no glow), so the word reads across the viaduct
  const lamps = canvas(), cores = canvas(), stone = canvas(); lamps.g.fillStyle = '#fff'; cores.g.fillStyle = '#fff'; stone.g.fillStyle = '#fff';
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) if (lit[j * N + i] && !isSky(i, j)) { stone.g.beginPath(); stone.g.arc(cx(i), cy(j), R0, 0, Math.PI * 2); stone.g.fill(); }
  else if (lit[j * N + i]) { lamps.g.beginPath(); lamps.g.arc(cx(i), cy(j), R0, 0, Math.PI * 2); lamps.g.fill(); cores.g.beginPath(); cores.g.arc(cx(i) - R0 * 0.2, cy(j) - R0 * 0.2, R0 * 0.38, 0, Math.PI * 2); cores.g.fill(); }
  const lampsC = tint(lamps, C.lamp), trail = canvas(), n = C.smearN;
  for (let k = 1; k <= n; k++) { trail.g.globalAlpha = C.trailA * (1 - k / (n + 1)) / n * 2; trail.g.drawImage(lampsC, (k / n) * C.reach, 0, W, H); }
  trail.g.globalAlpha = 1;
  const light = (q) => { draw(q, tint(stone, C.flip)); draw(q, trail, 'screen'); draw(q, tint(blurred(lamps, C.halo), C.lamp), 'screen', C.glowA); draw(q, lampsC); draw(q, tint(blurred(cores, 0.6), C.core), 'source-over', 0.8); };
  if (CAPTURE) { for (let k = 1; k <= 3; k++) { const p = canvas(); draw(p.g, out); const part = canvas(); draw(part.g, lamps); part.g.clearRect(M + (k / 3) * (W - 2 * M), 0, W, H); draw(p.g, tint(part, C.lamp)); snap(`step-lamps-${k}`, p); } }
  const R = C.lines.map((t, k) => ({ x: M, y: M + C.rows[k] * ch, w: W - 2 * M, h: 7 * C.vy * ch }));
  const pr = (q, k) => { printSheet(q, C, { seed: 8952, bg: C.ground, wear: 0.18 * k, spread: Math.min(0.85, 0.45 * k), calm: C.calm }); draw(q, typePrint(ptxt, S, C.pillText, { finish: C.finish, bg: C.pill, seed: 8953 })); light(q); };
  inkTrials(out, pr);
  pr(g, 1); snap('printed', out);
  stock(g, C.stock, 8954); snap('final', out);
  window.__info = { R, sockets: nS };
  return out;
};

function snapPalette(c, cols, remap) {
  const hx = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), P = cols.map(hx), to = cols.map((h, i) => (remap[h] ? hx(remap[h]) : P[i]));
  const id = c.g.getImageData(0, 0, c.width, c.height), d = id.data;
  for (let p = 0; p < d.length; p += 4) { if (!d[p + 3]) continue; let bi = 0, bd = 1e9;
    for (let i = 0; i < P.length; i++) { const q = P[i], v = (d[p] - q[0]) ** 2 + (d[p + 1] - q[1]) ** 2 + (d[p + 2] - q[2]) ** 2; if (v < bd) { bd = v; bi = i; } }
    d[p] = to[bi][0]; d[p + 1] = to[bi][1]; d[p + 2] = to[bi][2]; }
  c.g.putImageData(id, 0, 0);
}
