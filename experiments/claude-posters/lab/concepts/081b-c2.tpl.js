// grid: 32
// No. 081 (second set, 5.6) · Concept 2 · Combined · "Stones that / remember / Aristotle" · PP Right Slab Compact Black.
// Composition: A pale stone-grey sheet. Three heavy slab lines sit tight together on the top margin in black, and the
//   same three lines sit behind them in pale pink, stepped four columns across and two rows down, like the first
//   impression of something pressed twice. Below, one broken lump of real mosaic, bigger than a head, is printed in
//   black and vivid pink with its own pale impression, holes and all, stepped by the same amount. Seven stones are still in place, one of
//   them bright green, and round them are the empty beds of the ones that fell out. Small type keeps to the bare paper
//   at the bottom left.
// Story in one line: thousands of small stones kept their places in the ground at Aristotle's school for 2,000 years.
// Everyday thing: the clean patch on a wall where a picture used to hang.
// Visual idea: a memory is a second, fainter copy. Everything on the sheet is there twice, the word and the stone.
//   The lump carries the same thought by itself: the empty sockets hold the shape of the missing tesserae.
// Image: image-06, a Sasanian mosaic fragment, about 3rd to 7th century (The Met, CC0). Not the find itself, a real piece
//   of the same craft. Thresholded in one ink; the glazed faces of the tesserae in the vivid, because without them it
//   reads as a rock (Round 79's reason for a third colour); one tessera in the highlight.
// Inspiration digest 2026-w52, Try this week 2, "the echo on the cells": two copies of the headline, the pale one stepped
//   whole 32-grid cells, the black one whole and on top. Changed: the coloured cells are the tesserae in the lump, not
//   squares of the grid, the lines are not broken into syllables, and there are no hairlines.
// Arrangement: one block on the top margin, ranged left, echoed. Type: Right Slab, for "large display sizes" and sentence
//   case in its specimen; small type Right Grotesk Text, from its pairing list.
// Finish and paper: riso on newsprint. Highlight: one tessera.
// Mood check: quiet, dug up, a bit wry; the pale copy is a memory, not a ghost or a drop shadow.
window.POSTER = async () => {
  const C = __CW__; seed(8121);
  const D = 'PPRightSlab-CompactBlack', T = 'PPRightGroteskText-Regular'; await fonts([`100px "${D}"`, `16px "${T}"`]);
  const fr = await img('/experiments/claude-posters/lab/concepts/081b-frag.png');
  const out = canvas(), g = out.g; g.fillStyle = C.paper; g.fillRect(0, 0, W, H); snap('bg', out);
  const dx = C.step[0] * GX32, dy = C.step[1] * GY32;

  // the fragment: silhouette, one-ink threshold, the tesserae's faces, one of them picked out
  const F = C.frag, w = F.cols * GX32, s = w / 1361, x0 = M + F.c * GX32 - 39 * s, y0 = M + F.r * GY32 - 32 * s, pt = ([a, b]) => [x0 + a * s, y0 + b * s];   // the ink box's left and top on grid lines
  const photo = canvas(); photo.g.imageSmoothingQuality = 'high'; photo.g.drawImage(fr, x0, y0, fr.width * s, fr.height * s);
  const sil = alphaThr(photo, .5), lv = canvas(); draw(lv.g, photo);
  const id = lv.g.getImageData(0, 0, lv.width, lv.height), d = id.data;   // local light evened out a little, then cut
  const lumA = new Float32Array(d.length / 4); for (let i = 0; i < lumA.length; i++) lumA[i] = (0.2126 * d[i * 4] + 0.7152 * d[i * 4 + 1] + 0.0722 * d[i * 4 + 2]) / 255;
  const sm0 = blurred(photo, 34).g.getImageData(0, 0, lv.width, lv.height).data;
  const polys = C.tess.map((p) => p.map(pt)), tm = canvas(), gm = canvas();
  polys.forEach((p, i) => { const q = (i === C.pick ? gm : tm).g; q.fillStyle = '#fff'; q.beginPath(); p.forEach(([a, b], j) => (j ? q.lineTo(a, b) : q.moveTo(a, b))); q.closePath(); q.fill(); });
  { // the dust on the real faces keeps its ragged edge: only the red glaze inside each hand-placed outline takes colour
    const dq = canvas(); dq.g.fillStyle = '#fff'; dq.g.beginPath(); polys[C.dusty].forEach(([a, b], j) => (j ? dq.g.lineTo(a, b) : dq.g.moveTo(a, b))); dq.g.fill(); const dusty = dq.g.getImageData(0, 0, lv.width, lv.height).data;
    const keepM = canvas(), kd = keepM.g.createImageData(lv.width, lv.height), k8 = kd.data; for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 128 && d[i + 1] / Math.max(1, d[i]) < (dusty[i + 3] ? F.dusty : F.red)) k8[i] = k8[i + 1] = k8[i + 2] = k8[i + 3] = 255;
    keepM.g.putImageData(kd, 0, 0); const kk = alphaThr(blurred(keepM, 4.5), .3); for (const m of [tm, gm]) { const q = inter(m, kk); m.g.clearRect(0, 0, W, H); draw(m.g, q); }
  }
  const tid = union(tm, gm).g.getImageData(0, 0, lv.width, lv.height).data;
  seed(8122); const nz = noise(1.1, W, H);
  const ink = canvas(), ii = ink.g.createImageData(lv.width, lv.height), e = ii.data;
  for (let i = 0; i < lumA.length; i++) { if (d[i * 4 + 3] < 128) continue; const m = (0.2126 * sm0[i * 4] + 0.7152 * sm0[i * 4 + 1] + 0.0722 * sm0[i * 4 + 2]) / 255, on = tid[i * 4 + 3] > 128; const th = on ? 0.13 : F.thr + (m - 0.5) * 0.45 + ((nz[i] ?? .5) - .5) * F.noise; if (lumA[i] < th) e[i * 4] = e[i * 4 + 1] = e[i * 4 + 2] = e[i * 4 + 3] = 255; }
  ink.g.putImageData(ii, 0, 0);
  const echo = (m) => { const c = canvas(); offset(c.g, m, dx, dy); return c; };

  // the headline, set once, laid twice
  const HS = inkSafe(C.lines, { font: D, weight: 400, size: 200, gap: 20, minGap: 8, word: 0.2 }, W - 2 * M - dx, { preset: 'riso', wear: .07, spread: .15, finish: 'riso' });
  const L = HS.lines, base = (t) => t.base - t.box.y, pit = Math.max(interlockPitch(L[0], 'L', L[1], 'L', C.lead), interlockPitch(L[1], 'L', L[2], 'L', C.lead)), head = canvas(), R = [];
  L.forEach((l, i) => { R[i] = place(head, l, { left: M, top: M + base(L[0]) + i * pit - base(l) }); });
  console.log('size', HS.size, 'gap', HS.gap, 'pitch', pit, R.map((r) => [r.x, r.y, r.x + r.w, r.y + r.h].map(Math.round)).join(' | ')); L.forEach((l) => console.log(pairGaps(l)));

  draw(g, tint(inkEdge(echo(cut(cut(sil, ink), union(tm, gm))), .3, 8123), C.echo)); draw(g, tint(sil, C.stone)); snap('place-fragment', out);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, tone(photo, ['#111111', '#EEEEEE'])); snap('step-threshold-1', p); }
  draw(g, tint(inkEdge(inter(tm, sil), 0.2, 8124), C.tile)); draw(g, tint(gm, C.hl)); draw(g, tint(ink, C.ink)); snap('step-threshold-2', out);
  // small type: bottom left, last baselines on the bottom margin
  const t = { font: T, size: 16, weight: 400, lead: 0.98, color: C.text }, sm = canvas();
  const s1 = balance(C.subline, { ...t, minW: 120, maxW: C.subW, lines: [C.subLines, C.subLines], strict: true });
  const b = block(sm.g, s1.lines, M, H - M, { ...t, anchor: 'bottom' }); block(sm.g, C.furniture, M, M + F.r * GY32, t); console.log(s1.lines, Math.round(b.x + b.w), Math.round(b.y));
  draw(g, sm); snap('text-small', out);
  draw(g, typePrint(echo(head), HS.size, C.echo, { finish: 'riso', bg: C.paper, seed: 8125 })); snap('place-echo', out);
  // the front copy goes over the echo; both over the pale double of the stone
  snapLines(tint(head, C.type), R);
  const pr = (gg, f) => draw(gg, typePrint(head, HS.size * f, C.type, { finish: 'riso', bg: C.paper, seed: 8126 }));
  inkTrials(out, (gg, k) => pr(gg, k)); pr(g, 1); snap('printed', out);
  paperTexture(g, 'newsprint', 8127, { ink: 0.09 }); snap('final', out); return out;
};
