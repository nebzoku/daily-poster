// No. 080 · Concept 2 · "Before the traffic came" · DESCRIBED (ben-03) · DM Mono Medium, sentence case
// grid: 32
// Composition: A plain sheet of paper with one ring of very large typewriter-spaced letters on it, margin to margin and
//   centred: Before the traffic came, each letter set on its own and turned to face outwards, driving clockwise the way
//   cars go round a British roundabout. The ring never closes; a gap is left on the left, like an exit. Inside it, in
//   the still middle, a small early engraving of a town's main street floats on the paper with no frame, all trees,
//   church, carts and people on foot, printed in one dark ink. One stagecoach in the street is lime. The corners above
//   and below the ring are bare paper, with a small block of mono type in three of them.
// Story in one line: the photographs show town centres almost empty of traffic, just before the car arrived.
// Everyday thing: a roundabout.
// Visual idea (type going round and round + a quiet street in the middle = the town the traffic would circle).
// Description ben-03 (typewriter mono, large, plus small text blocks). Taken: large mono letters placed one by one round
//   an open ring, and small blocks of text at the edges. Changed: the ring is the whole headline rather than one word,
//   evenly spaced and all at one distance so it reads as a road; it goes margin to margin instead of leaving wide space;
//   the heading in the hollow becomes a picture.
// Type class: mono. The brief's DM Mono Medium (a mono without the typewriter's slabs: the nearest in the pairing), one
//   face for everything.
// Image: image-05, Asher Brown Durand's banknote vignette of a town's main street (The Met): an oval vignette by
//   design, so it sits in the ring without a crop. It is American and earlier than the photographs, used for the
//   carts-and-people street, not as evidence of a British one.
// Finish and paper: inked-deboss on smooth: engraved, banknote-like. Headline arrangement: a ring, centred.
// Mood check: calm in the middle, a wry whirl outside.
window.POSTER = async () => {
  const C = __CW__;
  seed(8011);
  const D = 'DM Mono', T = 'DM Mono';
  await fonts([`500 100px "${D}"`, `400 16px "${T}"`]);
  const pic = await media('media/2026-12-21/image-05-2160.jpg');
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the engraving, its own oval vignette, centred by what prints
  const crop = C.crop, vw = C.vw, vh = vw * (crop[3] * pic.height) / (crop[2] * pic.width);
  let dx = C.dx ?? 0, eng, src;
  for (let k = 0; k < 3; k++) {
    src = canvas(); src.g.imageSmoothingQuality = 'high';
    src.g.drawImage(pic, crop[0] * pic.width, crop[1] * pic.height, crop[2] * pic.width, crop[3] * pic.height, W / 2 - vw / 2 + dx, H / 2 - vh / 2 + (C.dy ?? 0), vw, vh);
    // the engraved lines, plus the solid darks a local threshold hollows out; the old print's foxing outside the vignette goes
    eng = union(lineMask(src, C.delta ?? 0.05, { radius: 9, soft: 0.02 }), lumMask(src, 1 - (C.dark ?? 0.42), { invert: true, soft: 0.02 }));
    const ov = canvas(), n = 3.2, ax = W / 2 + dx + (C.ovx ?? 0), ay = H / 2 + (C.dy ?? 0) + (C.ovy ?? 0); ov.g.fillStyle = '#fff'; ov.g.beginPath();
    for (let i = 0; i <= 200; i++) { const t = i / 200 * Math.PI * 2, c = Math.cos(t), s = Math.sin(t); ov.g.lineTo(ax + Math.sign(c) * Math.abs(c) ** (2 / n) * C.ovw, ay + Math.sign(s) * Math.abs(s) ** (2 / n) * C.ovh); } ov.g.fill();
    eng = inter(eng, ov);
    eng = inter(eng, rectMask({ x: W / 2 - vw / 2 + dx + 14, y: H / 2 - vh / 2 + 14 + (C.dy ?? 0), w: vw - 28, h: vh - 28 }));
    const off = checkCentred(eng, 'street');
    if (Math.abs(off) <= 1) break; dx -= off;
  }
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, src); snap('place-street', p); }
  const col = tint(eng, C.ink);
  draw(g, col); snap('step-line-1', out);
  // the stagecoach: a flat lime shape under its own engraved lines (its outline in fractions of the crop)
  const cm = canvas(), cx0 = W / 2 - vw / 2 + dx, cy0 = H / 2 - vh / 2 + (C.dy ?? 0); cm.g.fillStyle = '#fff'; cm.g.beginPath();
  C.coach.forEach(([x, y], i) => cm.g[i ? 'lineTo' : 'moveTo'](cx0 + (x / pic.width - crop[0]) / crop[2] * vw, cy0 + (y / pic.height - crop[1]) / crop[3] * vh)); cm.g.closePath(); cm.g.fill();
  const bold = tint(union(cut(eng, cm), inter(lineMask(src, C.coachDelta ?? 0.14, { radius: 9, soft: 0.02 }), cm)), C.ink);
  const under = canvas(); under.g.fillStyle = C.bg; under.g.fillRect(0, 0, W, H); draw(under.g, tint(cm, C.hl));   // the engraving overprints the lime
  draw(g, under); draw(g, bold);
  snap('step-line-2', out);

  // the ring: outer edge margin to margin, centred on row 16 of the 32 grid; letters at an even pitch, clockwise
  const text = 'Before the traffic came', S = C.size, gg0 = canvas(10, 10).g; gg0.font = `500 ${S}px "${D}"`;
  const asc = Math.max(...[...text].map((c) => gg0.measureText(c).actualBoundingBoxAscent)), adv = gg0.measureText('n').width * (C.pitch ?? 1);
  // the furthest corner of a letter from the centre is on the margin
  const Ro = W / 2 - M, rB = Ro - Math.max(...[...text].filter((c) => c !== ' ').map((c) => { const t = setLine(c, { font: D, size: S, weight: 500 }), d = t.c.g.getImageData(0, 0, t.c.width, t.c.height).data, cx = t.box.x + t.box.w / 2; let m = 0;
    for (let y = 0; y < t.c.height; y += 2) for (let x = 0; x < t.c.width; x += 2) if (d[(y * t.c.width + x) * 4 + 3] > 90) m = Math.max(m, Math.hypot(x / K - cx, t.base - y / K + 392) - 392); return m; }));
  const step = adv / rB, ws = C.space ?? 0.7, slots = [...text].map((c) => (c === ' ' ? ws : 1)), total = slots.reduce((a, b) => a + b, 0);
  const a0 = Math.PI + (Math.PI * 2 - step * total) / 2 + (C.turn ?? 0);
  const head = canvas(), wordOf = [], layers = [canvas(), canvas(), canvas(), canvas()]; let wi = 0;
  [...text].forEach((ch, i) => {
    if (ch === ' ') { wi++; return; }
    const a = a0 + step * (slots.slice(0, i).reduce((p, q) => p + q, 0) + 0.5), L = layers[wi].g; L.save(); L.translate(W / 2 + Math.cos(a) * rB, H / 2 + Math.sin(a) * rB); L.rotate(a + Math.PI / 2);
    L.font = `500 ${S}px "${D}"`; L.fillStyle = '#fff'; const m = L.measureText(ch); L.fillText(ch, (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2, 0); L.restore();
  });
  layers.forEach((l) => draw(head.g, l));
  const R = layers.map((l) => inkBox(l));
  const hb = inkBox(head); console.log('ring', JSON.stringify(hb), 'S', S, 'arc', (step * total * 180 / Math.PI).toFixed(0), 'inner', rB.toFixed(0), 'letters', blobs(head));

  // small type in the corners: furniture top left, subline 1 bottom left, subline 2 bottom right (their feet level)
  const tx = { font: T, size: 16, weight: 400, lead: 1.1, color: C.text };
  const furn = ['(Daily Poster)', '(No. 080)', '(Monday 21 December)', '(The Guardian)'];
  const s1 = balance(C.sublines[0], { ...tx, minW: 220, maxW: 420, lines: [4, 4], strict: true });
  const s2 = balance(C.sublines[1], { ...tx, minW: 220, maxW: 420, lines: [4, 4], strict: true });
  const sm = canvas(), fb = block(sm.g, furn, M, M, tx);
  const b1 = block(sm.g, s1.lines, M, H - M, { ...tx, anchor: 'bottom' });
  const b2 = block(sm.g, s2.lines, M + 20 * GX32, H - M, { ...tx, anchor: 'bottom' });
  draw(g, sm);
  snap('text-small', out);
  window.__info = { R, hb, fb, b1, b2, s1: s1.lines, s2: s2.lines };

  snapLines(tint(head, C.type), R);
  const pr = (q, k) => {
    draw(q, under); printAll(q, C, { seed: 8012, wear: 0.1 * k, spread: Math.min(0.85, 0.2 * k), keep: [] });
    draw(q, lightInk(bold, 0.12, 8015), 'source-over', Math.min(1, 0.95 * k)); draw(q, lightInk(sm, 0.12, 8016));
    printHead(q, head, C.type, C.finish, { bg: C.bg, seed: 8013, wear: 0.07 * k, spread: 0.15 * k });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 8014);
  snap('final', out);
  return out;
};
