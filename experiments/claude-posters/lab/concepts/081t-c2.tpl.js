// No. 081 · Concept 2 · Combined · "Beneath Alexander's / classroom floor" · PP Right Serif Bold, sentence case, one
//   centred block on the bottom margin, Beneath Alexander's edge to edge; small type PP Right Sans Medium.
// Composition: An off-white sheet carrying a tired photocopy of the whole drawing, full bleed, in four greys: a hillside
//   of olive trees and a broken colonnade, two visitors on the grass, and under their feet the ground cut open like a
//   cake, layer under layer of soil and, at the bottom of the pit, a square floor mosaic. Only that floor is in colour:
//   a card cut on the 32 grid and laid in exactly in register over the pit, carrying the same drawing in the day's
//   pinks and plum, the green leaf in its centre. The ground below the cut is the photocopy's heaviest toner, a deep
//   near-black V; the headline sits in it as one centred block on the bottom margin, in the paper colour, flipping to
//   the toner where it crosses lighter soil. The furniture and the subline sit on tight paper strips on the top margin.
// Story in one line: a large mosaic has been found under the ground of the school where Aristotle taught Alexander.
// Everyday thing: a cutaway diagram (a cake sliced open, the layers of a road) and a floor seen from above.
// Visual idea: present day + what lies under it = the story. The world above is a grey copy, ordinary and now; the
//   only real colour is the floor beneath it, the thing just found.
// Image: scamp 02 (a cutaway cross-section of the ground layers; passed the limb checker), the only scamp that shows
//   above and beneath at once.
// Combined, from Ben's last combined picks (073 2D No Place Like Sky, the photocopy with one card of colour in register):
//   the same move, two things changed: the colour is what is buried (not what is outside), and the drawing runs full
//   bleed with the headline in its own darkest toner instead of over a panel.
// Type: PP Right Serif (Pangram Pangram; specimen notes 14 Dec: 7 weights x 7 widths for large and medium sizes,
//   samples in sentence case, pairs well with Right Grotesk, Right Sans, Right Didone, Right Gothic): sentence case as
//   the specimens set it, the normal-width Bold, a Roman book face for a classical find; small type in Right Sans Medium
//   from its pairing list. (Neue World Semi Condensed Ultrabold was tried first: its hairlines vanished in the print and
//   broke the letters up; Right Serif Medium needed a gappy word space to reach the margins.)
// Finish and paper: the headline stamped, on newsprint, the whole sheet scanned with its folds (a copy on cheap paper);
//   the type crosses the toner, so it is printed with typePrint and the sheet finished with paperTexture (Round 103).
// Mood check: quiet, a little secretive; the pink floor glows out of the grey like a find.
window.POSTER = async () => {
  const C = __CW__;
  seed(8201);
  const D = C.font || 'PPRightSerif-Bold', T = C.small || 'PPRightSans-Medium';
  await fonts([`100px "${D}"`, `16px "${T}"`]);
  const sc = await img(C.scamp);
  const out = canvas(), g = out.g;
  g.fillStyle = C.paper; g.fillRect(0, 0, W, H);
  snap('bg', out);
  const src = canvas(); cover(src.g, sc, { x: 0, y: 0, w: W, h: H }, { fy: C.fy });
  draw(g, src); snap('place-illustration', out);

  // the photocopy: every pixel snapped to the drawing's own colours first (Round 85), then its lightness to n tones
  const tones = C.tones.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
  const PP = C.snap.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
  const copy = (n, grit) => {
    const c = canvas(); draw(c.g, src);
    const id = c.g.getImageData(0, 0, c.width, c.height), d = id.data; seed(8202);
    for (let p = 0; p < d.length; p += 4) {
      let bi = 0, bd = 1e9;
      for (let i = 0; i < PP.length; i++) { const q = PP[i], v = (d[p] - q[0]) ** 2 + (d[p + 1] - q[1]) ** 2 + (d[p + 2] - q[2]) ** 2; if (v < bd) { bd = v; bi = i; } }
      const s = PP[bi]; let l = (0.2126 * s[0] + 0.7152 * s[1] + 0.0722 * s[2]) / 255;
      l = clamp(Math.pow(l, C.gamma) + (rand() - 0.5) * grit);
      const k = Math.min(n - 1, Math.floor(l * n * 0.999)), q = tones[Math.round(k * (tones.length - 1) / (n - 1))];
      d[p] = q[0]; d[p + 1] = q[1]; d[p + 2] = q[2]; d[p + 3] = 255;
    }
    c.g.putImageData(id, 0, 0); return c;
  };
  if (CAPTURE) { const p = canvas(); draw(p.g, copy(2, 0.05)); snap('step-copy-1', p); }
  const cp = copy(tones.length, C.grit);
  draw(g, cp); snap('step-copy-2', out);
  const darkM = (() => { const c = canvas(), id = cp.g.getImageData(0, 0, cp.width, cp.height), d = id.data, t = tones[0]; for (let p = 0; p < d.length; p += 4) d[p + 3] = (d[p] === t[0] && d[p + 1] === t[1] && d[p + 2] === t[2]) ? 255 : 0; c.g.putImageData(id, 0, 0); return alphaThr(blurred(c, 2), 0.5); })();

  // the buried floor: a card cut on the 32 grid, in register, carrying the drawing in colour
  const b = g32(C.win[0], C.win[1], C.win[2], C.win[3]);
  const cardM = card(g, b, C.paper, 8203);
  snap('place-card', out);
  const col = canvas(); draw(col.g, src);
  const P = C.snap.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))), TO = C.snap.map((h) => (C.map[h] || h));
  { const x0 = Math.round(b.x * K), y0 = Math.round(b.y * K), w = Math.round(b.w * K), h = Math.round(b.h * K), id = col.g.getImageData(x0, y0, w, h), d = id.data, T2 = TO.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
    for (let p = 0; p < d.length; p += 4) { let bi = 0, bd = 1e9; for (let i = 0; i < P.length; i++) { const q = P[i], v = (d[p] - q[0]) ** 2 + (d[p + 1] - q[1]) ** 2 + (d[p + 2] - q[2]) ** 2; if (v < bd) { bd = v; bi = i; } } d[p] = T2[bi][0]; d[p + 1] = T2[bi][1]; d[p + 2] = T2[bi][2]; }
    col.g.putImageData(id, x0, y0); }
  draw(g, inter(col, cardM));
  snap('step-window-1', out);

  // the headline: one centred block on the bottom margin, Beneath Alexander's edge to edge
  // tight tracking kept; the long line is brought to the margins by opening its one word space (Round 14), never the letters
  const wid = (oo) => setOptical(C.lines[0], oo).box.w;
  let size = 200; { let a = 40, b = 400; for (let k = 0; k < 20; k++) { const m = (a + b) / 2; if (wid({ font: D, weight: 400, size: m, gap: C.gap, minGap: 15, word: 0.26 }) > W - 2 * M) b = m; else a = m; } size = snap8(a); if (wid({ font: D, weight: 400, size: size + 8, gap: 15, minGap: 15, word: 0.26 }) <= W - 2 * M) size += 8; }
  const o = { font: D, weight: 400, size, gap: C.gap, minGap: 15, word: 0.26 };
  // first open the tracking a touch (at most 14 units), then the word space for what is left
  { let a = 15, b = C.gap + 14; if (wid({ ...o, gap: b, word: 0.3 }) <= W - 2 * M) a = b; else for (let k = 0; k < 20; k++) { const m = (a + b) / 2; if (wid({ ...o, gap: m, word: 0.3 }) > W - 2 * M) b = m; else a = m; } o.gap = a; }
  let lo = 0.15, hi = 1.6;
  for (let k = 0; k < 24; k++) { const mid = (lo + hi) / 2; if (wid({ ...o, word: mid }) > W - 2 * M) hi = mid; else lo = mid; }
  const L = [setOptical(C.lines[0], { ...o, word: lo }), setOptical(C.lines[1], o)], head = canvas(), HS = { size, gap: o.gap };
  console.log('gap', o.gap.toFixed(1), 'word', lo.toFixed(3), 'widths', L.map((t) => Math.round(t.box.w)));
  const R = pinInterlock(head, L, ['C', 'C'], 0, C.lineGap);
  console.log('size', HS.size, JSON.stringify(R.map((r) => [r.x, r.y, r.w, r.h].map(Math.round))));
  const notCard = cut(darkM, cardM);
  const headFlip = inter(head, notCard), headInk = cut(head, notCard);

  // small type on the top margin over the copied sky and columns, each line on its own tight paper strip (Round 68)
  const t = { font: T, size: 16, weight: 400, lead: 1.15, color: C.text };
  const sub = balance(C.subline, { ...t, minW: 220, maxW: 320, lines: [4, 4], strict: true });
  const small = canvas();
  const r0 = block(small.g, C.furniture, M, M, { ...t, color: '#fff' });
  const r1 = block(small.g, sub.lines, W - M, M, { ...t, color: '#fff', align: 'right' });
  console.log('small', JSON.stringify(sub.lines), 'busy', busyBehind(out, r0).toFixed(3), busyBehind(out, r1).toFixed(3));
  draw(g, tint(small, C.text));
  snap('text-small', out);
  const strips = canvas(); strips.g.fillStyle = '#fff';
  for (const [lines, x, al] of [[C.furniture, M, 'left'], [sub.lines, W - M, 'right']]) lines.forEach((l, i) => { const m = canvas(10, 10).g; m.font = `16px "${T}"`; m.letterSpacing = '-0.32px'; const mm = m.measureText(l), w = mm.actualBoundingBoxRight + mm.actualBoundingBoxLeft, cap = m.measureText('H').actualBoundingBoxAscent, base = M + cap + i * 16 * 1.15; strips.g.fillRect((al === 'right' ? x - w : x) - 3, base - cap - 3, w + 6, cap + 7); });
  draw(g, tint(strips, C.paper)); draw(g, tint(small, C.text));
  snap('step-shadow-1', out);

  snapLines(union(tint(headInk, C.type), tint(headFlip, C.flip)), R);
  // the established process (Rounds 14 and 103): the whole sheet through printAll, the headline through printHead, then
  //   the stock and the scan
  const printType = (gg) => { printHead(gg, headInk, C.type, C.finish, { bg: C.paper, seed: 8204 }); printHead(gg, headFlip, C.flip, C.finish, { bg: C.tones[0], seed: 8205 }); };
  inkTrials(out, (gg, k) => { printAll(gg, C, { seed: 8208, bg: C.paper, boxes: [b], wear: 0.3 * k, spread: Math.min(0.85, 0.5 * k) }); printType(gg); });
  // Where two plates meet, both pull back and the paper shows as a white fringe. Keep the wear inside each colour, and lay
  //   the drawing's own edges (2 px either side of every colour change) back over the seams
  const before = canvas(); draw(before.g, out);
  printAll(g, C, { seed: 8208, bg: C.paper, boxes: [b], wear: 0.18, spread: 0.45 });
  const seam = (() => { const w = out.width, h = out.height, d = before.g.getImageData(0, 0, w, h).data, c = canvas(), id = c.g.createImageData(w, h), o = id.data, r = 2 * K;
    const df = (p, q) => Math.abs(d[p] - d[q]) + Math.abs(d[p + 1] - d[q + 1]) + Math.abs(d[p + 2] - d[q + 2]) > 24;
    for (let y = r; y < h - r; y++) for (let x = r; x < w - r; x++) { const p = (y * w + x) * 4; if (df(p, p - r * 4) || df(p, p + r * 4) || df(p, p - r * w * 4) || df(p, p + r * w * 4)) o[p] = o[p + 1] = o[p + 2] = o[p + 3] = 255; }
    c.g.putImageData(id, 0, 0); return c; })();
  draw(g, before, 'source-over', C.calm);   // the ink patches at part strength, so the dark foot still holds the headline
  draw(g, inter(before, seam));
  printType(g);
  snap('printed', out);
  stock(g, C.stock, 8206);
  scan(g, 8207, { amount: 0.6 });
  snap('final', out);
  return out;
};
