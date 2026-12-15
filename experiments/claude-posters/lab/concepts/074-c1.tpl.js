// No. 074 · Concept 1 · Classic · "Notes of / a feather" · PP Right Didone Medium, sentence case.
// Composition: An off-white sheet like the cotton paper of a banknote. The top third holds the headline, two lines of
//   a high-contrast Didone in sentence case, set tight and ranged left on the top margin, "a feather" running edge to
//   edge. Below it, from the row-2 line to the foot and bleeding off both sides, a kingfisher perched on a stump is
//   engraved the way a banknote portrait is: nothing but fine horizontal lines in the day's dark, swelling where the
//   bird is dark and thinning to hairlines in the soft background, bending a little as they cross its forms. The bird
//   faces left, its long beak pointing into the open field of hairlines, and under the beak the furniture and subline
//   sit on tight paper strips. A serial number, the only colour, sits in the bottom right corner like the red
//   number on a note.
// Story in one line: the ECB has chosen wildlife for the first big redesign of the euro: storks, kingfishers and
//   gannets over Europe's rivers, from about 2031.
// Everyday thing: the engraved portrait and the serial number on a banknote in your wallet.
// Visual idea (banknote engraving + kingfisher = the new euro): the bird is printed the way money is printed, line by
//   line, so the poster reads as a note before you read a word.
// Image: design-02, the kingfisher in clean side profile on a plain soft ground: the clearest outline of the subject
//   (Round 39), and the plain ground engraves to an even field of hairlines.
// Treatment (classic): a threshold in the form of a line screen (one ink, two colours: paper and the dark), line
//   thickness from the photo's luminance, the lines displaced by the image's broad tones so they follow its forms.
// Type: PP Right Didone (Pangram Pangram), the brief's Bodoni swapped for the library's Didone. Its specimen sets
//   it in sentence case and pairs it with Neue Montreal: Medium for the headline (between the Light and the Black),
//   tight, and PP Neue Montreal Text Book for the small type. Didones are the faces of banknotes and engraved type.
// Headline arrangement: one block on the top margin, ranged left, the image hanging below it.
// Finish and paper: inked-deboss on smooth: ink pressed into a fine, hard sheet, the nearest of our finishes to the
//   intaglio of a note; the whole engraving printed the same way (printAll).
// Highlight: the serial number (banknote serial numbers are printed in colour).
// Round 68 move: a tight paper strip behind each line of small type over the busy line field (busyBehind).
// Mood check: calm, precise, a little proud; money and nature together without kitsch.
window.POSTER = async () => {
  const C = __CW__;
  seed(7411);
  const D = 'PPRightDidone-Medium', T = 'PPNeueMontrealText-Book';
  await fonts([`400 200px "${D}"`, `400 16px "${T}"`]);
  const photo = await media('media/2026-12-15/design-02-2160.jpg');
  const out = canvas(), g = out.g;
  g.fillStyle = C.paper; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // headline first: Notes of / a feather, tight, ranged left on the top margin
  const HS = inkSafe(['Notes of', 'a feather'], { font: D, weight: 400, size: 200, gap: C.gap ?? 22, minGap: 8, word: 0.24 }, W - 2 * M, { finish: C.finish });
  const head = canvas(), R = pinInterlock(head, HS.lines, ['L', 'L'], 2, 8);
  console.log('head', HS.size, Math.round(HS.gap), R.map((r) => [r.x, r.y, r.w, r.h].map(Math.round)));

  // the engraving: from the row line under the headline to the foot, full bleed left, right and bottom
  const rowY = M + Math.ceil((R[1].y + R[1].h + 32 - M) / ROW2) * ROW2;   // on the doubled grid (Round 48)
  const box = { x: 0, y: rowY, w: W, h: H - rowY };
  const src = canvas(); clip(src.g, box, () => cover(src.g, photo, box, { crop: C.crop }));
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, src); snap('place-photo', p); }
  const eng = engrave(src, box, C);
  if (CAPTURE) {   // the conversion in stages (Round 38): the photo to greys, then the lines
    const p = canvas(); draw(p.g, out); const gr = canvas(); gr.g.filter = 'grayscale(1)'; draw(gr.g, src); gr.g.filter = 'none'; draw(p.g, gr); snap('step-engrave-1', p);
    const q = canvas(); draw(q.g, out); draw(q.g, gr, 'source-over', 0.35); draw(q.g, tint(eng, C.ink)); snap('step-engrave-2', q);
  }
  draw(g, tint(eng, C.ink));
  snap('step-engrave-3', out);

  // small type under the beak, in the open hairline field: furniture left, subline beside it, same four lines
  const tx = { font: T, size: 16, weight: 400, lead: 1.15 };
  const sub = balance(C.subline, { ...tx, minW: 200, maxW: 300, lines: [4, 4], strict: true });
  const y0 = M + Math.round(C.smallRow * ROW);
  const sm = canvas();
  const rF = block(sm.g, C.furniture, M + C.smallCol * COL, y0, tx);
  const rS = block(sm.g, sub.lines, M + (C.smallCol + 1.5) * COL, y0, tx);
  const serial = canvas(); serial.g.font = `400 16px "${T}"`; serial.g.letterSpacing = '0.8px'; serial.g.fillStyle = '#fff';
  const sw = serial.g.measureText(C.serial).width; serial.g.fillText(C.serial, W - M - sw, H - M - 2);
  const rN = { x: W - M - sw, y: H - M - 2 - 12, w: sw, h: 12 };
  // tight strips, one per line, laid on after the type is seen over the lines (Round 47)
  const strips = canvas(); strips.g.fillStyle = '#fff';
  const lineRects = (r, n) => [...Array(n)].map((_, i) => ({ x: r.x - 4, y: r.y + i * 16 * tx.lead - 4, w: r.w + 8, h: 11.5 + 8 }));
  const bz = busyBehind(out, { x: rF.x, y: rF.y, w: rS.x + rS.w - rF.x, h: rS.h });
  console.log('busy behind small type', bz.toFixed(3));
  const draw1 = (gg) => { draw(gg, tint(sm, C.text)); draw(gg, tint(serial, C.hl)); };
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw1(p.g); snap('text-small', p); }
  if (bz > 0.08 || C.fillAlways) {
    // each line its own strip as wide as that line
    const mk = (lines, r, align) => { const cg = canvas(10, 10).g; cg.font = `400 16px "${T}"`; cg.letterSpacing = `${-0.32}px`; lines.forEach((l, i) => { const w = cg.measureText(l).width; const yy = r.y + i * 16 * tx.lead; strips.g.fillRect(r.x - 5, yy - 4, w + 10, 11.5 + 8); }); };
    mk(C.furniture, rF); mk(sub.lines, rS);
    strips.g.fillRect(rN.x - 5, rN.y - 4, rN.w + 10, rN.h + 8);
    draw(g, tint(strips, C.paper));
  }
  draw1(g);
  snap('step-strips-1', out);
  window.__info = { size: HS.size, R, rowY, rF, rS, sub: sub.lines, bz };

  snapLines(tint(head, C.type), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 7412, bg: C.paper, wear: 0.1 * k, spread: Math.min(0.85, 0.18 * k) });
    printHead(gg, head, C.type, C.finish, { bg: C.paper, seed: 7413, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 7414);
  snap('final', out);
  return out;
};

// A banknote line engraving of src inside r (tone read mostly from the red channel, so the kingfisher's blues engrave
// dark against the warm background, as a colour filter would on a camera): horizontal lines every C.pitch px, each as thick as the image is dark
// there, displaced up and down by the broad tones so the lines follow the forms. Returns a white mask.
function engrave(src, r, C) {
  const x0 = Math.round(r.x * K), y0 = Math.round(r.y * K), w = Math.round(r.w * K), h = Math.round(r.h * K);
  const A = src.g.getImageData(x0, y0, w, h).data;
  const bl = document.createElement('canvas'); bl.width = w; bl.height = h; const bg = bl.getContext('2d');
  bg.filter = `blur(${(C.bend ?? 22) * K}px)`; bg.drawImage(src, x0, y0, w, h, 0, 0, w, h); const B = bg.getImageData(0, 0, w, h).data;
  const sm = document.createElement('canvas'); sm.width = w; sm.height = h; const sg = sm.getContext('2d');
  sg.filter = `blur(${(C.smoothPx ?? 0.6) * K}px)`; sg.drawImage(src, x0, y0, w, h, 0, 0, w, h); const S = sg.getImageData(0, 0, w, h).data;
  const p = (C.pitch ?? 7) * K, amp = (C.amp ?? 10) * K, lo = C.lo ?? 0.08, hi = C.hi ?? 0.92, gam = C.gamma ?? 1.1;
  const minT = (C.minT ?? 0.55) * K;
  const o = new ImageData(w, h), d = o.data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const q = (y * w + x) * 4;
    const rw = C.redW ?? 0.7, l = clamp((((1 - rw) * (0.2126 * S[q] + 0.7152 * S[q + 1] + 0.0722 * S[q + 2]) + rw * S[q]) / 255 - lo) / (hi - lo));
    const lb = ((1 - (C.redW ?? 0.7)) * (0.2126 * B[q] + 0.7152 * B[q + 1] + 0.0722 * B[q + 2]) + (C.redW ?? 0.7) * B[q]) / 255;
    const yy = y + (lb - 0.5) * amp * 2, f = yy / p - Math.floor(yy / p), dist = Math.abs(f - 0.5) * p;
    const t = Math.max(minT, Math.pow(1 - l, gam) * p * (C.fill ?? 0.98)) / 2;
    const a = clamp(t - dist + 0.5);
    d[q] = d[q + 1] = d[q + 2] = 255; d[q + 3] = a * 255;
  }
  const c = canvas(); c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.putImageData(o, x0, y0); return c;
}
