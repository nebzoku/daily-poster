// grid: 32
// No. 088 · Concept 5 (concept 2 reworked, Ben, 29 Dec: closer to the original example: one type size across the whole
//   thing, about a fifth of Let it glow's, the lines repeated down the grid, each in its pill; one size of circle; Let it
//   glow, then the date, then the labels, then the subline split out; every circle crisp, the grain altered, and a
//   left-and-right directional blur underneath so it reads as trails) · "Let it glow" · MOODBOARD day
// From Ben's screenshot moodboard/088/02 (the SY3 Sleepwalker release-party flyer: on an off-white sheet, every line of
//   information is set at one small size in white inside a black, red or blue pill, the pills stepped across the sheet row by
//   row in a top cluster and a bottom cluster with an open middle, rows of round dots running off their ends and above and
//   below them, the whole thing smeared sideways like a misregistered riso).
// Taken: that system whole: one type size, a pill per line, the lines stepped down the grid in two clusters round an open
//   band, round dots at the pills' ends and in rows beside them, the sideways smear.
// Changed: the smear is the story: each pill and each dot leaves a left-and-right trail behind it, like a meteor's (a
//   directional blur, laid under the crisp shapes). The words are the brief's: Let it glow as the two headline pills, the
//   shower's dates, the furniture as labels, and the two sublines split into pills a phrase at a time. One dot is sugarplum.
//   The colours are the day's: maroon, mauve and green pills, pale type.
// Composition: off-white paper. Top cluster on the top margin: Daily Poster, No. 088 and BBC News in pills, stepped. A wide open
//   band. Then Let it and glow, two maroon pills, stepped, with dots running off their ends; Tuesday 29 December below them.
//   Another open band. Bottom cluster down to the bottom margin: the dates of the shower, then the two sublines broken into
//   phrases, a pill to a phrase, stepped left and right across the grid, ending on Day 6 of 12. Every pill and dot crisp, with
//   a soft sideways trail under it.
// Particles: C.shapes, alternating (circle and square in A to D; circle, square, star and triangle in E, the trial).
// Type: PP Mori Regular (type-specimens.md: Regular among the weights the specimen marks; sentence case), 56 px for everything.
// crisp route: a flat graphic poster where every line of type sits on a shape (Round 107): drawn sharp, type printed whole with
//   typePrint at its size, then paperTexture; the trails are a layer under the crisp shapes. Screen on uncoated.
// Headline arrangement: one size throughout; the headline is two pills in the middle band, set apart by colour and space.
// Sublines: 1 and 2 both, split into phrases (2 doesn't name the shower read cold, so 1 comes first).
// Ground: paper (A).
// Mood check: a party invitation in the sky's colours; the trails make it move.
window.POSTER = async () => {
  const C = __CW__; seed(8861);
  const T = 'PPMori-Regular', S = C.size ?? 56;
  await fonts([`400 ${S}px "${T}"`]);
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H); snap('bg', out);
  const ph = 1.5 * GY32, d = C.dot ?? Math.round(ph * 0.62), mq = canvas(10, 10).g; mq.font = `400 ${S}px "${T}"`; mq.letterSpacing = `${-0.02 * S}px`;
  const xh = mq.measureText('x').actualBoundingBoxAscent, padX = 22;
  // the lines: [text, 32-grid row of the pill's top, 32-grid column of its left edge (or 'R' for the right margin), pill colour index]
  const L = C.lines ?? [
    ['Daily Poster', 0, 1, 0], ['No. 088', 0, 17, 1], ['BBC News', 1.5, 'R', 2],
    ['Let it', 10.5, 7, 0], ['glow', 12, 16, 0], ['Tuesday 29 December', 13.5, 'R', 1],
    ['28.12.26 to 12.01.27', 19.5, 0, 2], ['The Quadrantid meteor shower', 21, 'R', 0], ['is active now and runs', 22.5, 2, 1],
    ['until 12 January 2027.', 24, 'R', 2], ['Peak viewing is expected', 25.5, 0, 0], ['between 3 and 4 January,', 27, 'R', 1],
    ['in the dark hours of winter.', 28.5, 3, 2], ['Day 6 of 12', 30.5, 'R', 0],
  ];
  const pills = canvas(), txt = canvas(), pillC = C.pills.map(() => canvas()), P = [];
  L.forEach(([t, r, c, ci]) => { const m = mq.measureText(t), w = m.actualBoundingBoxRight + m.actualBoundingBoxLeft + 2 * padX, y = M + r * GY32;
    let x = c === 'R' ? W - M - w : M + c * GX32; if (x + w > W - M) x = W - M - w;
    const q = pillC[ci].g; q.fillStyle = '#fff'; q.beginPath(); q.roundRect(x, y, w, ph, ph / 2); q.fill();
    // x-height top gap = baseline gap (Round 95); a line that is mostly figures has no x-height to speak of, so it centres
    // its cap height instead (otherwise the figures ride high, Ben, 29 Dec)
    const figs = (t.match(/[0-9A-Z]/g) || []).length > (t.match(/[a-z]/g) || []).length, capH = mq.measureText('H').actualBoundingBoxAscent;
    const base = y + (ph + (figs ? capH : xh)) / 2;
    txt.g.font = mq.font; txt.g.letterSpacing = mq.letterSpacing; txt.g.fillStyle = '#fff'; txt.g.fillText(t, x + padX + m.actualBoundingBoxLeft, base); P.push({ x, y, w, ci }); });

  // one size of dot: runs off each pill's ends on its centre line, and rows above and below over its ends
  // one size of particle, its shape alternating through C.shapes (Ben, 29 Dec: squares and circles in turn, so it copies the
  // reference less; stars and triangles tried as well), each with about the same area as the circle
  const SH = C.shapes ?? ['circle', 'square']; let nth = 0;
  const shapeAt = (q, x, y, kind) => { q.beginPath(); const r = d / 2;
    if (kind === 'square') { const a = r * 0.89; q.rect(x - a, y - a, 2 * a, 2 * a); }
    else if (kind === 'triangle') { const a = r * 1.25; q.moveTo(x + a, y); q.lineTo(x - a * 0.6, y - a * 0.9); q.lineTo(x - a * 0.6, y + a * 0.9); q.closePath(); }
    else if (kind === 'star') { for (let i = 0; i < 10; i++) { const rr = i % 2 ? r * 0.55 : r * 1.18, an = -Math.PI / 2 + i * Math.PI / 5; q.lineTo(x + rr * Math.cos(an), y + rr * Math.sin(an)); } q.closePath(); }
    else q.arc(x, y, r, 0, Math.PI * 2);
    q.fill(); };
  const dotC = {}, dot = (x, y, col) => { if (!dotC[col]) dotC[col] = canvas(); const q = dotC[col].g; q.fillStyle = '#fff'; shapeAt(q, x, y, SH[nth++ % SH.length]); };
  const pick = () => C.dots[Math.floor(rand() * C.dots.length)], step = d * (C.pitch ?? 1.08), taken = [];
  const free = (x, y) => x > -d && x < W + d && !P.some((p) => x > p.x - d * 0.6 && x < p.x + p.w + d * 0.6 && y > p.y - d * 0.45 && y < p.y + ph + d * 0.45) && !taken.some(([a, b]) => Math.hypot(a - x, b - y) < d * 0.98);
  const put = (x, y) => { if (free(x, y)) { taken.push([x, y]); dot(x, y, pick()); } };
  P.forEach((p, i) => { const cy = p.y + ph / 2;
    [-1, 1].forEach((sd) => { const n = 1 + Math.floor(rand() * 5); for (let k = 0; k < n; k++) { if (rand() < 0.2) continue; put(sd < 0 ? p.x - step * (k + 0.6) : p.x + p.w + step * (k + 0.6), cy); } });
    [-1, 1].forEach((sd) => { if (rand() < 0.45) return; const yy = cy + sd * (ph / 2 + d * 0.62), from = rand() < 0.5 ? p.x - step * 2 : p.x + p.w - step * 4, n = 3 + Math.floor(rand() * 6); for (let k = 0; k < n; k++) if (rand() > 0.25) put(from + k * step, yy); });
  });
  // the one sugarplum dot: the dot nearest the end of glow
  const gp = P[4], hd = taken.reduce((b, t) => (Math.hypot(t[0] - (gp.x + gp.w), t[1] - (gp.y + ph / 2)) < Math.hypot(b[0] - (gp.x + gp.w), b[1] - (gp.y + ph / 2)) ? t : b), taken[0]);
  const hl = canvas(); hl.g.fillStyle = '#fff'; shapeAt(hl.g, hd[0], hd[1], 'circle');

  // the shapes, crisp; the trails: the same shapes smeared left and right, laid under them
  const shapes = canvas(); pillC.forEach((m, i) => draw(shapes.g, tint(m, C.pills[i]))); Object.entries(dotC).forEach(([col, m]) => draw(shapes.g, tint(m, col))); draw(shapes.g, tint(hl, C.hl));
  const trail = canvas(), n = C.smearN ?? 28, reach = C.reach ?? 70;
  for (let k = 0; k < n; k++) { const dx = (k / (n - 1) - 0.5) * 2 * reach; trail.g.globalAlpha = (C.trailA ?? 1.7) / n * (1 - Math.abs(dx) / reach * 0.6); trail.g.drawImage(shapes, dx, 0, W, H); }
  trail.g.globalAlpha = 1;
  if (CAPTURE) { pillC.forEach((m, i) => { const p = canvas(); draw(p.g, out); pillC.slice(0, i + 1).forEach((mm, j) => draw(p.g, tint(mm, C.pills[j]))); snap(`shape-pills-${i + 1}`, p); }); }
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, shapes); snap('place-dots', p); }
  draw(g, trail); draw(g, shapes, 'source-over'); snap('step-trail-1', out);
  // grain in the shapes and trails
  seed(8862); { const f = noise(0.7), c = canvas(), id = c.g.createImageData(c.width, c.height), dd = id.data; for (let p = 0; p < f.length; p++) { const v = 128 + (f[p] - 0.5) * (C.grain ?? 150); dd[p * 4] = dd[p * 4 + 1] = dd[p * 4 + 2] = v; dd[p * 4 + 3] = 255; } c.g.putImageData(id, 0, 0);
    const gr = canvas(); draw(gr.g, c); draw(gr.g, union(trail, shapes), 'destination-in'); draw(g, gr, 'soft-light', 0.5); }
  snap('step-grain-1', out);
  // the type: every line at one size, pale, printed whole for its size (Round 104)
  draw(g, tint(txt, C.text)); snap('text-small', out);
  const R = P.map((p) => ({ x: p.x + padX, y: p.y + (ph - xh) / 2, w: p.w - 2 * padX, h: xh }));
  const done = canvas(); draw(done.g, out);
  const pr = (q, k) => { draw(q, done); draw(q, typePrint(txt, S, C.text, { finish: C.finish, bg: C.pills[0], seed: 8863 })); paperTexture(q, C.stock, 8864, { ink: 0.1 * k, paper: 0 }); };
  inkTrials(out, (q, k) => pr(q, k > 1.5 ? 3 : k > 1 ? 1.8 : 0.25));
  pr(g, 1); snap('printed', out);
  paperTexture(g, C.stock, 8864, { ink: 0 }); snap('final', out);
  window.__info = { R, n: taken.length };
  return out;
};
