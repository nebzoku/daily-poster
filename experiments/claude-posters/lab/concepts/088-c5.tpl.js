// grid: 64 (Ben, 29 Dec: the doubled grid in the reel, so the pills, 1.5 rows of the 32 grid, sit on lines)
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
  const ph = 1.5 * GY32, d = C.dot ?? Math.round(ph * 0.78), mq = canvas(10, 10).g; mq.font = `400 ${S}px "${T}"`; mq.letterSpacing = `${-0.02 * S}px`;
  const xh = mq.measureText('x').actualBoundingBoxAscent, padX = 22;
  // the lines: [text, 32-grid row of the pill's top, 32-grid column of its left edge (or 'R' for the right margin), pill colour index]
  const L = C.lines ?? [
    ['Daily Poster', 0, 1, 0], ['No. 088', 0, 17, 1], ['BBC News', 1.5, 'R', 2],
    ['Let it', 10.5, 7, 0], ['glow', 12, 16, 0], ['Tuesday 29 December', 13.5, 'R', 1],
    ['28.12.26 to 12.01.27', 19.5, 0, 2], ['The Quadrantid meteor shower', 21, 'R', 0], ['is active now and runs', 22.5, 2, 1],
    ['until 12 January 2027.', 24, 'R', 2], ['Peak viewing is expected', 25.5, 0, 0], ['between 3 and 4 January,', 27, 'R', 1],
    ['in the dark hours of winter.', 28.5, 3, 2], ['Day 6 of 12', 30, 'R', 0],
  ];
  const pills = canvas(), txt = canvas(), pillC = C.pills.map(() => canvas()), P = [];
  L.forEach(([t, r, c, ci]) => { const m = mq.measureText(t), w = m.actualBoundingBoxRight + m.actualBoundingBoxLeft + 2 * padX, y = M + r * GY32;
    let x = c === 'R' ? W - M - w : M + c * GX32; if (x + w > W - M) x = W - M - w;
    const q = pillC[ci].g; q.fillStyle = '#fff'; q.beginPath(); q.roundRect(x, y, w, ph, ph / 2); q.fill();
    // x-height top gap = baseline gap (Round 95); a line that is mostly figures has no x-height to speak of, so it centres
    // its cap height instead (otherwise the figures ride high, Ben, 29 Dec)
    // one rule for every line (Ben, 29 Dec: the mix bugged him): C.align 'cap' centres the cap height, 'x' the x-height;
    // descenders are ignored either way
    const capH = mq.measureText('H').actualBoundingBoxAscent, base = y + (ph + ((C.align ?? 'cap') === 'x' ? xh : capH)) / 2;
    txt.g.font = mq.font; txt.g.letterSpacing = mq.letterSpacing; txt.g.fillStyle = '#fff'; txt.g.fillText(t, x + padX + m.actualBoundingBoxLeft, base); P.push({ x, y, w, ci });
    if (CAPTURE) { const tl = canvas(); tl.g.font = mq.font; tl.g.letterSpacing = mq.letterSpacing; tl.g.fillStyle = '#fff'; tl.g.fillText(t, x + padX + m.actualBoundingBoxLeft, base); P[P.length - 1].tl = tl; } });

  // one size of dot: runs off each pill's ends on its centre line, and rows above and below over its ends
  // one size of particle, its shape alternating through C.shapes (Ben, 29 Dec: squares and circles in turn, so it copies the
  // reference less; stars and triangles tried in E). Then, from his closer crop of the reference: particles overlap each other
  // (they only touch the pills: overlaps against a pill read as brackets beside the words), and where two overlap the overlap prints in a third colour (C.overlap), cutting crescents and lenses;
  // some particles are stretched into longer capsules and bars. Every particle sits on a row: its pill's centre line or the
  // centre line of the band above or below (one pill height away), so nothing rises or falls.
  const SH = C.shapes ?? ['circle', 'square']; let nth = 0;
  const shapeAt = (q, x, y, kind, len = d) => { q.beginPath(); const r = d / 2;
    if (kind === 'square') { const a = r * 0.89; q.rect(x - a, y - a, len - d + 2 * a, 2 * a); }
    else if (kind === 'triangle') { const a = r * 1.1; q.moveTo(x + a, y); q.lineTo(x - a * 0.7, y - a); q.lineTo(x - a * 0.7, y + a); q.closePath(); }   // the box is centred on the row
    else if (kind === 'star') { for (let i = 0; i < 10; i++) { const rr = i % 2 ? r * 0.55 : r * 1.12, an = -Math.PI / 2 + i * Math.PI / 5; q.lineTo(x + rr * Math.cos(an), y + 0.06 * r + rr * Math.sin(an)); } q.closePath(); }   // nudged so its ink is centred on the row
    else if (len > d) q.roundRect(x - r, y - r, len, d, r); else q.arc(x, y, r, 0, Math.PI * 2);
    q.fill(); };
  const dotC = {}, acc = canvas(); acc.g.globalCompositeOperation = 'lighter'; acc.g.fillStyle = 'rgba(255,255,255,0.25)';
  const pick = () => C.dots[Math.floor(rand() * C.dots.length)], taken = [];
  const clash = (x0, x1, y) => x1 < -d || x0 > W + d || y < M + d / 2 || y > H - M - d / 2 || P.some((p) => x1 > p.x - 3 && x0 < p.x + p.w + 3 && Math.abs(y - (p.y + ph / 2)) < ph * 0.9) || taken.some((t) => t.y === y && x1 > t.x0 + d * (C.allow ?? 0.62) && x0 < t.x1 - d * (C.allow ?? 0.62))   // neighbours may overlap by up to C.allow of a particle;
  const put = (x, y, len, kind) => { const x0 = x - d / 2, x1 = x0 + len; if (clash(x0, x1, y)) return false; const col = pick(); taken.push({ x0, x1, y, x, kind, len, col }); if (!dotC[col]) dotC[col] = canvas(); dotC[col].g.fillStyle = '#fff'; shapeAt(dotC[col].g, x, y, kind, len); shapeAt(acc.g, x, y, kind, len); return true; };
  // a run of particles along a row, from x0 going in direction sd: each one circle-sized or stretched, overlapping its
  // neighbour or with a small gap
  const run = (x0, y, sd, n) => { let x = x0; for (let k = 0; k < n; k++) { const kind = SH[nth % SH.length], next = SH[++nth % SH.length], stretch = (kind === 'circle' || kind === 'square') && rand() < (C.stretch ?? 0.14), len = stretch ? Math.round(d * (1.6 + rand() * 1.2)) : d;
      const cx = sd > 0 ? x + d / 2 : x - len + d / 2; if (rand() > 0.18) put(cx, y, len, kind); x += sd * (len + d * (kind !== 'star' && next !== 'star' && rand() < (C.overlapP ?? 0.55) ? -(C.bite ?? 0.42) : 0.08)); } };   // stars never overlap: their overlaps leave shards, not lenses
  P.forEach((p) => { const cy = p.y + ph / 2;
    run(p.x - 4, cy, -1, 1 + Math.floor(rand() * 5)); run(p.x + p.w + 4, cy, 1, 1 + Math.floor(rand() * 4));
    [-1, 1].forEach((sd) => { if (rand() < 0.4) return; const yy = cy + sd * ph, from = rand() < 0.5 ? p.x - d * 3 : p.x + p.w - d * 5; run(from, yy, 1, 3 + Math.floor(rand() * 5)); });
  });
  const overM = alphaThr(acc, 0.45);   // where two shapes overlap
  // the one sugarplum particle
  // (Ben, 29 Dec: a star rather than a circle, more festive): the star nearest the end of glow, else the nearest particle
  const gp = P[4], gx = gp.x + gp.w, gy = gp.y + ph / 2, near = (arr) => arr.reduce((bb, t) => (Math.hypot(t.x - gx, t.y - gy) < Math.hypot(bb.x - gx, bb.y - gy) ? t : bb), arr[0]);
  const stars = taken.filter((t) => t.kind === 'star'), hd = near(stars.length && C.hlKind !== 'circle' ? stars : taken);
  const hl = canvas(); hl.g.fillStyle = '#fff'; shapeAt(hl.g, hd.x, hd.y, hd.kind, hd.len);
  console.log('particles', taken.length, 'off-row', taken.filter((t) => !P.some((p) => [0, -ph, ph].some((o) => Math.abs(t.y - (p.y + ph / 2 + o)) < 0.01))).length);

  const txtGuard = alphaThr(blurred(txt, 6), 0.02);   // overlaps never print over a letter
  // the shapes, crisp; the trails: the same shapes smeared left and right, laid under them
  const shapes = canvas(); pillC.forEach((m, i) => draw(shapes.g, tint(m, C.pills[i]))); Object.entries(dotC).forEach(([col, m]) => draw(shapes.g, tint(m, col))); draw(shapes.g, tint(cut(overM, txtGuard), C.overlap ?? C.bg)); draw(shapes.g, tint(hl, C.hl));
  const trail = canvas(), n = C.smearN ?? 28, reach = C.reach ?? 70;
  for (let k = 0; k < n; k++) { const dx = (k / (n - 1) - 0.5) * 2 * reach; trail.g.globalAlpha = (C.trailA ?? 1.7) / n * (1 - Math.abs(dx) / reach * 0.6); trail.g.drawImage(shapes, dx, 0, W, H); }
  trail.g.globalAlpha = 1;
  // the build for the making-of reel (Ben, 29 Dec: one element at a time, then duplicated, never the composition dragged in
  // pre-made): the first pill drawn and its words set, each next pill a copy of the one before with its own words; then the
  // first particle of each shape drawn, every other particle a copy of the one before, stretched ones pulled out, the
  // overlaps going black as they land. The snaps don't change the poster.
  const pillsAcc = canvas(), textAcc = canvas(), partAcc = canvas(), cnt = canvas(), pad2 = (i) => String(i).padStart(2, '0');
  const sheetNow = (withOver) => { const p = canvas(); draw(p.g, out); draw(p.g, pillsAcc); draw(p.g, partAcc); if (withOver) draw(p.g, tint(cut(alphaThr(cnt, 0.45), txtGuard), C.overlap ?? C.bg)); draw(p.g, tint(textAcc, C.text)); return p; };
  if (CAPTURE) {
    P.forEach((pp, i) => { const m = canvas(); m.g.fillStyle = '#fff'; m.g.beginPath(); m.g.roundRect(pp.x, pp.y, pp.w, ph, ph / 2); m.g.fill(); draw(pillsAcc.g, tint(m, C.pills[pp.ci]));
      snap(i ? `dup-pill-${pad2(i)}` : 'shape-pill', sheetNow(false)); draw(textAcc.g, pp.tl); snap(`text-pill-${pad2(i)}`, sheetNow(false)); });
    const seen = new Set(); let nd = 0;
    taken.forEach((t) => { const m = canvas(); m.g.fillStyle = '#fff'; shapeAt(m.g, t.x, t.y, t.kind, t.len); draw(partAcc.g, tint(m, t === hd ? C.hl : t.col));
      cnt.g.globalCompositeOperation = 'lighter'; cnt.g.globalAlpha = 0.25; cnt.g.drawImage(m, 0, 0, W, H); cnt.g.globalAlpha = 1;
      const first = !seen.has(t.kind); seen.add(t.kind); snap(first ? `shape-${t.kind}` : `dup-part-${pad2(++nd)}`, sheetNow(true)); });
  }
  draw(g, trail); draw(g, shapes, 'source-over');
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, tint(txt, C.text)); snap('step-trail-1', p); } else snap('step-trail-1', out);
  // grain in the shapes and trails
  seed(8862); { const f = noise(0.7), c = canvas(), id = c.g.createImageData(c.width, c.height), dd = id.data; for (let p = 0; p < f.length; p++) { const v = 128 + (f[p] - 0.5) * (C.grain ?? 150); dd[p * 4] = dd[p * 4 + 1] = dd[p * 4 + 2] = v; dd[p * 4 + 3] = 255; } c.g.putImageData(id, 0, 0);
    const gr = canvas(); draw(gr.g, c); draw(gr.g, union(trail, shapes), 'destination-in'); draw(g, gr, 'soft-light', 0.5); }
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, tint(txt, C.text)); snap('step-grain-1', p); } else snap('step-grain-1', out);
  // the type: every line at one size, pale, printed whole for its size (Round 104)
  draw(g, tint(txt, C.text)); if (!CAPTURE) snap('text-small', out);
  const R = P.map((p) => ({ x: p.x + padX, y: p.y + (ph - xh) / 2, w: p.w - 2 * padX, h: xh }));
  const done = canvas(); draw(done.g, out);
  const pr = (q, k) => { draw(q, done); draw(q, typePrint(txt, S, C.text, { finish: C.finish, bg: C.pills[0], seed: 8863 })); paperTexture(q, C.stock, 8864, { ink: 0.1 * k, paper: 0 }); };
  inkTrials(out, (q, k) => pr(q, k > 1.5 ? 3 : k > 1 ? 1.8 : 0.25));
  pr(g, 1); snap('printed', out);
  paperTexture(g, C.stock, 8864, { ink: 0 }); snap('final', out);
  window.__info = { R, n: taken.length };
  return out;
};
