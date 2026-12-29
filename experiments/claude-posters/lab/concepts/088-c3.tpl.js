// grid: 32
// No. 088 · Concept 3 · "The year / ends in fire" · MOODBOARD day (STYLE Rounds 101 to 105)
// From Ben's screenshot moodboard/088/03 (the Space Settlements book-launch poster: every line of bold type inside its own
//   magenta outlined ring, the rings and type in one bright ink overprinting a dense newspaper collage of text columns and
//   old photographs in black; small rings round small things).
// Taken: its energy and two moves: each headline line held inside its own outline in one bright ink, laid straight over a
//   dark printed collage, and a small matching ring round one small thing on the sheet.
// Changed: the pills became ellipses, orbits: each line sits in its own oval, the two ovals touching like two paths that
//   meet (the stream's and ours), and the small ring circles the comet's head, the one round subject. The collage became the
//   brief's own pictures: the Met's print of a comet over Strasbourg (J. A. Seupel, image-01) full bleed across the top half
//   as one maroon ink, a starry sky photograph (design-05, Unsplash) and the brief's iron meteorite in two boxes at the foot, and real text: the
//   brief's summary, the pictures' credits as captions, the furniture and the third subline. Magenta became the day's green; the headline is the brief's
//   blackletter, not a bold sans. Words are the brief's.
// Composition: An off-white newsprint sheet. The top half is the old comet print, bled off the top and sides, cut to one
//   maroon ink: the night sky solid, its stars and the long comet's tail left as paper, the tail running up off the right
//   edge from a head low on the left, the town's skyline a dark band. Over the sky, centred, in Grenze Gotisch Bold sentence
//   case, The year and ends in fire, each line inside its own green oval outline; the lower oval runs margin to margin, the
//   upper one sits on it. The comet's head is a sugarplum point inside a small green ring. Under the print, on the paper, a
//   newspaper page: the brief's summary as a lead paragraph at 24 px on the left, with a small green oval round "3 and 4
//   January"; two picture boxes in the same maroon ink (the starry sky, and the brief's iron meteorite on paper, the right box
//   bled off the edge), each with its real credit as a caption; the furniture and the third subline on the bottom margin,
//   under the lead.
// Story in one line: the Quadrantids, known for bright fireballs, carry the sky from the last nights of 2026 into 2027.
// Everyday thing: the old picture of a comet over a town, the night people went out to look.
// Visual idea: the old sky print + the orbit rings round the words = the year closing in a streak of fire, as people have
//   watched it for centuries.
// Image: image-01 (the Met, Seupel's comet over Strasbourg): a streak of light across a winter town is the story; design-05
//   (stars over a peak) for the collage's second picture, the same night sky now. Both thresholded the same way, two colours.
// Type: Grenze Gotisch (the brief's display face, Google Fonts; blackletter is never all caps, Round 49), Bold, sentence case,
//   tight; small type Grenze (the brief's text face) Medium.
// Festive asset: none: the winter night carries the season.
// Finish and paper: riso on newsprint (machine-riso tried first: too blotchy on the big maroon sky), the whole sheet inked (Round 107): a cheap two-colour riso of a newspaper page,
//   like the reference's overprinted collage.
// Headline arrangement: one block on the top margin, centred, each line in its own oval (the rings are the block).
// Sublines: 3 reads cold (it names the Quadrantids and says what they do); the summary column says when.
// Ground: paper.
// Mood check: old-world and celebratory, a town looking up at a fire in the sky; maroon and green keep it festive, not grim.
window.POSTER = async () => {
  const C = __CW__; seed(8821);
  const D = 'Grenze Gotisch', T = 'Grenze';
  await fonts([`700 100px "${D}"`, `500 16px "${T}"`]);
  const brief = await (await fetch('/site/data/latest.json')).json();
  const print = await media('media/2026-12-29/image-01-2160.jpg'), sky = await media('media/2026-12-29/design-05-2160.jpg'), rock = trim(await media('media/2026-12-29/object-1.png'));
  const out = canvas(), g = out.g;
  g.fillStyle = C.paper; g.fillRect(0, 0, W, H); snap('bg', out);

  // the comet print: the picture area only (no card border), covering the top to row 15 at full width, bled off the top and sides
  const fy = M + (C.printRow ?? 15) * GY32, [ax0, ay0, ax1, ay1] = C.crop ?? [0.09, 0.17, 0.68, 0.75];
  const pc = canvas(); { const q = pc.g; q.imageSmoothingQuality = 'high'; const sw = (ax1 - ax0) * print.width, sh = (ay1 - ay0) * print.height, s = Math.max(W / sw, fy / sh); q.filter = 'grayscale(1)'; q.drawImage(print, ax0 * print.width, ay0 * print.height, W / s, fy / s, 0, 0, W, fy); q.filter = 'none'; }
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, pc); snap('place-print', p); }
  const area = rectMask({ x: 0, y: 0, w: W, h: fy });
  const printInk = inter(lumMask(pc, C.thr ?? 0.36, { invert: true, blur: 0.5 }), area);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, levels(pc)); snap('step-thr-1', p); }
  draw(g, tint(printInk, C.ink)); snap('step-thr-2', out);
  // the comet's head in the crop (picture fractions 0.155, 0.595 of the full print)
  const s0 = Math.max(W / ((ax1 - ax0) * print.width), fy / ((ay1 - ay0) * print.height));
  const hx = (0.155 - ax0) * print.width * s0, hy = (0.595 - ay0) * print.height * s0;
  console.log('comet head', Math.round(hx), Math.round(hy));

  // the collage under the print, on the 32 grid: two picture boxes in the same maroon ink, each with its caption under it.
  // Box 1: the starry sky photograph (design-05), columns 11 to 21; box 2: the brief's 3D iron meteorite (object-1, the
  // Morasko iron), what a fireball leaves behind, on paper, columns 22 to the right edge. Both from row 16.5 to row 29.
  const pics = canvas(), boxes = [], by0 = M + 16.5 * GY32, by1 = M + 29 * GY32;
  const thrBox = (img, r, crop, thr, zoomBlur) => { const c = canvas(), q = c.g; q.imageSmoothingQuality = 'high'; q.filter = 'grayscale(1)'; const [cx0, cy0, cw] = crop, sw = cw * img.width, sh = sw * r.h / r.w; q.drawImage(img, cx0 * img.width, cy0 * img.height, sw, sh, r.x, r.y, r.w, r.h); q.filter = 'none'; return { raw: c, ink: inter(lumMask(c, thr, { invert: true, blur: zoomBlur }), rectMask(r)) }; };
  const r1 = { x: M + 11 * GX32, y: by0, w: 10 * GX32, h: by1 - by0 }, r2 = { x: M + 22 * GX32, y: by0, w: W - (M + 22 * GX32), h: by1 - by0 };
  const b1 = thrBox(sky, r1, C.skyCrop ?? [0.3, 0.56, 0.36], C.thr2 ?? 0.7, 0);
  const b2 = (() => { const c = canvas(), q = c.g, s = Math.min((r2.w - 24) / rock.width, (r2.h - 24) / rock.height); q.imageSmoothingQuality = 'high'; q.drawImage(rock, r2.x + (r2.w - rock.width * s) / 2, r2.y + (r2.h - rock.height * s) / 2, rock.width * s, rock.height * s);
    const sil = alphaThr(lumMask(c, 0.04, { soft: 0 }), 0.5), lit = inter(lumMask(c, C.thr3 ?? 0.42, { blur: 0.4 }), sil); return { raw: c, ink: cut(sil, lit) }; })();
  [b1, b2].forEach((b, i) => { if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, b.raw); snap(`place-cell-0${i + 1}`, p); } draw(g, tint(b.ink, C.ink)); snap(`step-cell${i + 1}-1`, out); });
  // the headline: two lines, each in its own oval. The lower oval runs margin to margin; its height is the smallest that
  // holds the line's ink with C.pad to spare at that width; the upper oval has the same height and the width its own ink needs
  const texts = ['The year', 'ends in fire'], S = C.size ?? 184;
  const ls = texts.map((t) => setOptical(t, { font: D, weight: 700, size: S, gap: C.gap ?? 12, minGap: 5, word: 0.26 }));
  const inkPts = (t) => { const c = t.c, d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, pts = []; for (let y = 0; y < c.height; y += 3) for (let x = 0; x < c.width; x += 3) if (d[(y * c.width + x) * 4 + 3] > 100) pts.push([x / K - t.box.x - t.box.w / 2, y / K - t.box.y - t.box.h / 2]); return pts; };
  const P = ls.map(inkPts), pad = C.pad ?? 18, lw = C.lw ?? 7;
  const rx2 = (W - 2 * M) / 2 - lw / 2;
  const ryFor = (pts, rx) => { let lo = 10, hi = 2000; for (let k = 0; k < 40; k++) { const ry = (lo + hi) / 2; if (pts.every(([x, y]) => (x / (rx - pad)) ** 2 + (y / (ry - pad)) ** 2 <= 1)) hi = ry; else lo = ry; } return hi; };
  const ry = ryFor(P[1], rx2);
  const rxFor = (pts) => { let lo = 10, hi = 3000; for (let k = 0; k < 40; k++) { const rx = (lo + hi) / 2; if (pts.every(([x, y]) => (x / (rx - pad)) ** 2 + (y / (ry - pad)) ** 2 <= 1)) hi = rx; else lo = rx; } return hi; };
  const rx1 = Math.min(rx2, rxFor(P[0]));
  const cy1 = M + lw / 2 + ry, cy2 = cy1 + 2 * ry - (C.touch ?? lw);
  const head = canvas(), R = [place(head, ls[0], { cx: W / 2, cy: cy1 }), place(head, ls[1], { cx: W / 2, cy: cy2 })];
  console.log('rings', S, Math.round(rx1), Math.round(rx2), Math.round(ry), Math.round(cy2 + ry));
  const rings = canvas(); { const q = rings.g; q.strokeStyle = '#fff'; q.lineWidth = lw; [[rx1, cy1], [rx2, cy2]].forEach(([rx, cy]) => { q.beginPath(); q.ellipse(W / 2, cy, rx, ry, 0, 0, Math.PI * 2); q.stroke(); }); }
  const ringHead = canvas(); { const q = ringHead.g; q.strokeStyle = '#fff'; q.lineWidth = lw * 0.6; q.beginPath(); q.arc(hx, hy, C.headR ?? 30, 0, Math.PI * 2); q.stroke(); }
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, tint(rings, C.ring)); snap('shape-rings', p); }
  draw(g, tint(rings, C.ring));
  draw(g, tint(ringHead, C.ring)); snap('shape-ring-head', out);
  const dot = canvas(); dot.g.fillStyle = '#fff'; dot.g.beginPath(); dot.g.arc(hx, hy, C.dotR ?? 9, 0, Math.PI * 2); dot.g.fill();
  draw(g, tint(dot, C.hl)); snap('place-head', out);

  // the text: the brief's summary as a lead paragraph at 24 px in columns 0 to 10 (first cap on row 16.5, like the box tops);
  // the captions (real credits) under each box, the furniture and subline 3 on the bottom margin, 16 px
  const mk = (sz, wt) => { const q = canvas(10, 10).g; q.font = `${wt} ${sz}px "${T}"`; q.letterSpacing = `${-0.02 * sz}px`; return q; };
  const lead = { font: T, size: 24, weight: 500, lead: 1.2 }, tx = { font: T, size: 16, weight: 500, lead: 1.15 };
  // the peak dates start their own line, so their oval has room round it
  const sumT = brief.story.summary, cut3 = sumT.indexOf('3 and 4 January');
  const sumL = cut3 > 0 ? [...breakLines(mk(24, 500), sumT.slice(0, cut3).trim(), 10 * GX32 - 18), sumT.slice(cut3)] : breakLines(mk(24, 500), sumT, 10 * GX32 - 18);
  const sm = canvas(), smL = canvas();
  const L = block(smL.g, sumL.slice(0, -1), M, by0, lead), lastY = by0 + (sumL.length - 1) * 24 * 1.2 + 12;
  block(smL.g, sumL.slice(-1), M, lastY, lead);   // the dates' line, 12 px further down so its oval clears the line above
  const cap1 = breakLines(mk(16, 500), `(01) ${brief.images[4].title}, ${brief.images[4].source}`, r1.w - 8), cap2 = breakLines(mk(16, 500), `(02) ${brief.objects[0].model.title.replace(/[“”]/g, '')}, ${brief.objects[0].model.creator}`, r2.w - 24);
  block(sm.g, cap1, r1.x, by1 + 14, tx); block(sm.g, cap2, r2.x, by1 + 14, tx);
  const furn = ['(Daily Poster)', '(No. 088)', '(Tuesday 29 December)', '(BBC News)', '(Day 6 of 12)'];
  const sub = balance(C.sublines[0], { ...tx, minW: 150, maxW: 5 * GX32 - 8, lines: [5, 5], strict: true }).lines;
  block(sm.g, furn, M, H - M, { ...tx, anchor: 'bottom' }); block(sm.g, sub, M + 5.5 * GX32, H - M, { ...tx, anchor: 'bottom' });
  draw(g, tint(smL, C.text)); draw(g, tint(sm, C.text)); snap('text-small', out);
  // a small green oval round the peak dates in the lead paragraph (the reference's rings round its date and time)
  { const q = mk(24, 500), li = sumL.length - 1; if (li >= 0) { const l = sumL[li], pre = l.slice(0, l.indexOf('3 and')), m = /3 and 4 January/.exec(l)[0], x0 = M + q.measureText(pre).width, w = q.measureText(m).width, cap = q.measureText('H').actualBoundingBoxAscent, bl = lastY + cap;
    const o = canvas(); o.g.strokeStyle = '#fff'; o.g.lineWidth = lw * 0.6; o.g.beginPath(); o.g.ellipse(x0 + w / 2, bl - cap / 2 + 2, w / 2 + 12, cap / 2 + 15, 0, 0, Math.PI * 2); o.g.stroke(); draw(g, tint(o, C.ring)); snap('shape-ring-dates', out); } }
  snapLines(tint(head, C.type), R);
  const pr = (q, k) => {
    printAll(q, C, { seed: 8822, wear: 0.25 * k, spread: Math.min(0.85, 0.3 * k) });
    printHead(q, head, C.type, C.finish, { bg: C.ink, seed: 8823, wear: 0.3 * k, spread: Math.min(0.85, 0.2 * k) });
  };
  inkTrials(out, pr);
  pr(g, 1); snap('printed', out);
  stock(g, C.stock, 8824); snap('final', out);
  window.__info = { R, ry, rx1, rx2 };
  return out;
};
