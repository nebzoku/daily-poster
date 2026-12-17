// No. 076 · Concept 1 · "Fly / me / to / Mexico" · TYPE, SCANNED PAPER AND HANDWRITING (type day).
// Composition: One faded sheet of pale paper, scanned. Four words in a big, delicate serif, one word per line, run down
//   the whole sheet from the top margin to the bottom margin, stepping left, right, left and right, so the eye travels
//   from the top of the sheet to the foot the way the monarchs travel south: Fly in the top left corner, me on the
//   right, to on the left, and Mexico edge to edge on the bottom margin. Everything is one mid-green ink that fades
//   across the sheet. On a second look the dot of the i in Mexico is a tiny butterfly, in the blue highlight: the one
//   that made it. Beside "me", a line of a real 1839 letter in brown pen reads "sono di Messico," ("they are from
//   Mexico"). The furniture sits top right beside Fly, the subline beside "to", and one strip of tape holds the top edge.
// Story in one line: millions of monarch butterflies have flown two months from Canada to their winter forests in
//   Mexico, and the people there say their arrival brings joy.
// Everyday thing: Fly Me to the Moon, the song everyone can hum; the dot on an i; a handwritten letter from abroad.
// Visual idea: the headline IS the journey (north at the top of the sheet, Mexico at the foot), and the butterfly lands
//   as the dot on its last word: butterfly + destination = the arrival. One small change, noticed on the second look
//   (Round 19's type-only option).
// Image: the Met's 18th-century Chinese jade butterfly (image-06, CC0), the clearest butterfly silhouette in the brief,
//   thresholded to a tiny one-colour mark; and William Fox-Strangways' 1839 letter to Antonio Bertoloni (hand-01, the
//   Met, CC0), the line where he writes that the seeds he is sending "sono di Messico". Real handwriting, not faked.
// Headline arrangement: the stretched one word per line, alternating left and right (Round 46).
// Type: PP Editorial New Regular (Pangram Pangram), sentence case: the specimens show its Regular and light weights in
//   mixed case, "elegant, refined", a narrow high-contrast serif that echoes the brief's Cormorant; the serif
//   sentence-case headline of the morning. Small type in the brief's Hanken Grotesk (Editorial New has no Text cut).
// Finish and paper: letterpress on uncoated: a pressed, slightly bitten serif on soft stock, like a printed letterhead.
// Mood check: light and hopeful, a wink at the song; the tiny butterfly is joyful, not twee.
window.POSTER = async () => {
  const C = __CW__; const N = 7601; seed(N);
  const D = 'PPEditorialNew-Regular', T = 'Hanken Grotesk';
  await fonts([`100px "${D}"`, `500 16px "${T}"`]);
  const fly = await media('media/2026-12-17/image-06-2160.jpg');
  const hand = await media('media/2026-12-17/hand-01.jpg');
  const gx = (c) => M + c * COL, gy = (r) => M + r * ROW;
  const out = canvas(), g = out.g;
  sheet(g, C.paper, N);
  snap('bg', out);
  pencilGrid(g, [0, 4, 8], [0, 8], N, 0.2);
  const txt = canvas(), shown = [];
  const sofar = (...ls) => { const p = canvas(); draw(p.g, out); ls.forEach((l) => draw(p.g, tint(l, C.ink))); shown.forEach((s) => draw(p.g, s)); return p; };

  // the headline: one word per line, stretched from the top margin to the bottom margin, Mexico edge to edge
  const HS = inkSafe(['Fly', 'me', 'to', 'Mexico'], { font: D, weight: 400, size: 300, gap: C.gap, minGap: 4, word: 0.25 }, W - 2 * M, { finish: C.finish });
  const head = canvas(), R = stretchStack(head, HS.lines, ['L', 'R', 'L', 'R']);
  console.log('head', HS.size, JSON.stringify(R.map((r) => [r.x, r.y, r.w, r.h].map(Math.round))), JSON.stringify(HS.ink));

  // the i's dot in Mexico: the small piece of ink above the x-height inside the last line; lift it out
  const L3 = R[3], hw = head.width, hd = head.g.getImageData(0, 0, hw, head.height), d = hd.data;
  const seen = new Uint8Array(hw * head.height); let dot = null;
  for (let y = Math.floor(L3.y * K); y < (L3.y + L3.h * 0.45) * K; y++) for (let x = Math.floor(L3.x * K); x < (L3.x + L3.w) * K; x++) {
    const i = y * hw + x; if (seen[i] || d[i * 4 + 3] < 128) continue;
    const st = [i], comp = []; seen[i] = 1;
    while (st.length) { const q = st.pop(); comp.push(q); for (const r of [q - 1, q + 1, q - hw, q + hw]) if (r >= 0 && !seen[r] && d[r * 4 + 3] >= 60) { seen[r] = 1; st.push(r); } }
    const b = { x0: 1e9, x1: -1, y0: 1e9, y1: -1, comp };
    for (const q of comp) { const qx = q % hw, qy = (q / hw) | 0; if (qx < b.x0) b.x0 = qx; if (qx > b.x1) b.x1 = qx; if (qy < b.y0) b.y0 = qy; if (qy > b.y1) b.y1 = qy; }
    if (b.y1 < (L3.y + L3.h * 0.5) * K && b.x1 - b.x0 < 80 * K && (!dot || comp.length > dot.comp.length)) dot = b;
  }
  let dotC = { x: L3.x + L3.w * 0.7, y: L3.y + 20, s: 30 };
  if (dot) { for (const q of dot.comp) d[q * 4 + 3] = 0; head.g.putImageData(hd, 0, 0); dotC = { x: (dot.x0 + dot.x1) / 2 / K, y: (dot.y0 + dot.y1) / 2 / K, s: (dot.x1 - dot.x0) / K }; }
  console.log('dot', JSON.stringify(dotC));

  // the butterfly: the jade's own outline as a solid silhouette (its pierced holes filled, the openwork crest between
  // the wings cut away as a V so the two wings read), sat where the dot was
  const bw = dotC.s * C.flyScale, bh = bw / C.flyAspect;
  const fbox = { x: dotC.x - bw / 2, y: dotC.y - bh / 2 + C.flyDy, w: bw, h: bh };
  const flyInk = flySil(fly, fbox, C.flyCrop, C.flyThr, C.notch);
  shown.push(tint(flyInk, C.hl));
  snap('place-butterfly', sofar());

  // small type: furniture top right beside Fly, the subline beside "to", both ranged right on the right margin
  const t = { font: T, size: 16, weight: 500, color: '#fff' };
  block(txt.g, C.furniture, W - M, M, { ...t, align: 'right' });
  snap('text-furniture', sofar(txt));
  const sub = balance(C.subline, { ...t, minW: 180, maxW: 260, lines: [4, 4], strict: true });
  block(txt.g, sub.lines, W - M, R[2].y, { ...t, align: 'right' });
  console.log('sub', JSON.stringify(sub.lines));
  snap('text-sub', sofar(txt));

  const [preset, w0, sp0] = sheetProcess(C.finish) || ['crisp'];
  const fade = { from: [0.1, 0.05], to: [0.9, 0.95], min: 0.72 };
  const pr = (gg, k) => {
    draw(gg, tint(IM.print(flyInk, preset, { wear: w0 * 0.2 * k, spread: sp0 * 0.2 * k, seed: N + 5 }), C.hl));
    draw(gg, fadedInk(lightInk(txt, 0.1, N + 2), C.ink, N, fade));
    printHead(gg, fadedInk(head, '#ffffff', N, fade), C.ink, C.finish, { bg: C.paper, seed: N + 4, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  snapLines(tint(head, C.ink), R);
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, N);
  vtape(g, gx(C.tapeCol), 'top', C.tape, N, 150);
  snap('place-tape', out);
  const ha = { x: C.handAt.x, y: R[1].y + R[1].h - C.handAt.h + C.handAt.dy, w: C.handAt.w, h: C.handAt.h };
  handwriting(g, hand, ha, { crop: C.handCrop, rot: -0.03, thr: C.handThr ?? 0.3, colour: C.hand });
  snap('place-hand', out);
  scan(g, N, { amount: 1.1 });
  snap('final', out);
  window.__info = { size: HS.size, R, dotC };
  return out;
};

// A solid silhouette of the jade butterfly in rect r: bright jade against the dark backdrop, every enclosed hole filled
// (none of the pierced symbols show), and the openwork crest above the head cut away as a V (notch: [x0, x1] at the
// top edge, closing to a point at y1, as fractions of r).
function flySil(im, r, crop, thr = 0.45, notch = [0.27, 0.73, 0.5]) {
  const w = Math.round(r.w * K), h = Math.round(r.h * K), c = document.createElement('canvas'); c.width = w; c.height = h;
  const cg = c.getContext('2d'); cg.drawImage(im, crop[0] * im.width, crop[1] * im.height, crop[2] * im.width, crop[3] * im.height, 0, 0, w, h);
  const id = cg.getImageData(0, 0, w, h), d = id.data, on = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) on[i] = (0.2126 * d[i * 4] + 0.7152 * d[i * 4 + 1] + 0.0722 * d[i * 4 + 2]) / 255 > thr ? 1 : 0;
  const out = new Uint8Array(w * h), st = [];
  for (let x = 0; x < w; x++) st.push(x, (h - 1) * w + x);
  for (let y = 0; y < h; y++) st.push(y * w, y * w + w - 1);
  while (st.length) { const q = st.pop(); if (out[q] || on[q]) continue; out[q] = 1; const x = q % w; if (x > 0) st.push(q - 1); if (x < w - 1) st.push(q + 1); if (q >= w) st.push(q - w); if (q < w * (h - 1)) st.push(q + w); }
  for (let i = 0; i < w * h; i++) {
    const fx = (i % w) / w, fy = ((i / w) | 0) / h, half = (notch[1] - notch[0]) / 2 * Math.max(0, 1 - fy / notch[2]);
    const inNotch = Math.abs(fx - (notch[0] + notch[1]) / 2) < half;
    d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = 255; d[i * 4 + 3] = !out[i] && !inNotch ? 255 : 0;
  }
  cg.putImageData(id, 0, 0);
  const m = canvas(); m.g.drawImage(c, r.x, r.y, r.w, r.h); return alphaThr(blurred(m, 0.5), 0.5);
}
