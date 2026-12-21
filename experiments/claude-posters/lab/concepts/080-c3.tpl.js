// No. 080 · Concept 3 · "Harbours / full of sail" · DESCRIBED (ben-04) · PP Migra Extrabold Italic, sentence case
// grid: 32
// Composition: The sheet is split by one hard vertical edge into one third bare paper and two thirds strong red. An
//   1850s photograph of a harbour is printed once across both in a single near-black ink, full bleed: a big trading boat
//   on the mud with its mast leaning back up the page, rigging fanned out, smaller boats behind. Above it, huge, sharp,
//   high-contrast italic letters say Harbours / full of sail, two lines edge to edge on the top margin, leaning the way
//   the masts lean, red on the paper and pale on the red where they cross the edge, with the mast's tip rising in front
//   of them. The sky between the words and the boats is empty but for a row of small type. One pennant on a far mast
//   is lime.
// Story in one line: the photographs show fishing harbours crammed with sailing boats, just before they went.
// Everyday thing: a harbour at low tide.
// Visual idea (leaning italics + leaning masts = a harbour full of sail): the type is the sails the boats have furled.
// Description ben-04 (very large italic serif, high contrast; tiny ordered text). Taken: the two-thirds / one-third split
//   with a hard edge, and huge italic serif words in a second colour. Changed: the words are level and whole, not on a
//   diagonal and cropped; a photograph now runs across both panels and joins them; the four sideways groups become one
//   row of small type.
// Type class: italic serif. PP Migra Extrabold Italic (type-specimens.md, 21 Dec: "a sharp and expressive serif",
//   sentence-case samples, Black marked for display); small type in Neue Montreal Text from its pairing list.
// Image: image-01, Thomas Sutton's Harbor Scene, about 1855 (The Met): a real early photograph of exactly this.
// Treatment: two colours, the ground and one ink (Round 79); the second ground is the described split.
// Finish and paper: riso on rough. Headline arrangement: one block on the top margin, both lines edge to edge.
// Mood check: brisk, salty, proud.
window.POSTER = async () => {
  const C = __CW__;
  seed(8021);
  const D = C.face || 'PPMigra-ExtraboldItalic', T = C.small || 'PPNeueMontrealText-Bold';
  await fonts([`100px "${D}"`, `16px "${T}"`]);
  const pic = await media('media/2026-12-21/image-01-2160.jpg');
  const out = canvas(), g = out.g, edge = M + C.split * GX32;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);
  const panel = rectMask({ x: C.side === 'R' ? edge : 0, y: 0, w: C.side === 'R' ? W - edge : edge, h: H });
  draw(g, tint(panel, C.field));
  snap('shape-field', out);

  // the harbour: photo px x0..x1 across the sheet, its foot (y1) on the sheet's foot; the plain sky carries on above it
  const [x0, x1, y1] = C.crop, s = W / (x1 - x0), oy = H - y1 * s;
  const src = canvas(); src.g.imageSmoothingQuality = 'high'; src.g.filter = 'blur(0.8px)';
  src.g.drawImage(pic, x0, 60, x1 - x0, y1 - 60, 0, oy + 60 * s, W, (y1 - 60) * s); src.g.filter = 'none';
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, src); snap('place-photo', p); }
  let boat = lumMask(src, 1 - C.thr, { invert: true, soft: 0.02, blur: 0.4 });
  // fine rigging the threshold drops: the local-contrast lines, in the sky only
  if (C.rig) { const r = inter(lineMask(src, C.rig, { radius: 5 }), rectMask({ x: 0, y: oy + 90 * s, w: W, h: (C.rigTo ?? 1000) * s - 90 * s })); boat = union(boat, r); }
  // specks (foxing on the old print) out: any lone mark smaller than minArea
  { const w = boat.width, h = boat.height, id = boat.g.getImageData(0, 0, w, h), d = id.data, seen = new Uint8Array(w * h);
    for (let i = 0; i < w * h; i++) { if (seen[i] || d[i * 4 + 3] < 100) continue; const st = [i], comp = []; seen[i] = 1; while (st.length) { const q = st.pop(); comp.push(q); const x = q % w; for (const r of [q - 1, q + 1, q - w, q + w, q - w - 1, q - w + 1, q + w - 1, q + w + 1]) { if (r < 0 || r >= w * h || seen[r] || d[r * 4 + 3] < 100 || Math.abs((r % w) - x) > 1) continue; seen[r] = 1; st.push(r); } } if (comp.length < (C.speck ?? 260)) for (const q of comp) d[q * 4 + 3] = 0; }
    boat.g.putImageData(id, 0, 0); }
  // the pennant
  const fl = canvas(); fl.g.fillStyle = '#fff'; fl.g.beginPath(); C.flag.forEach(([x, y], i) => fl.g[i ? 'lineTo' : 'moveTo']((x - x0) * s, y * s + oy)); fl.g.closePath(); fl.g.fill();
  boat = cut(boat, fl);
  const under = canvas(); draw(under.g, out);   // the sheet without the boats: they overprint it
  draw(g, tint(boat, C.ink)); snap('step-thr-1', out);
  draw(under.g, tint(fl, C.hl)); draw(g, tint(fl, C.hl)); snap('place-pennant', out);

  // the headline: two lines on the top margin, each edge to edge
  const HS = inkSafe(['Harbours', 'full of sail'], { font: D, weight: 400, size: 240, gap: C.gap ?? 20, minGap: 9, word: 0.2 }, W - 2 * M, { finish: C.finish });
  const lines = spreadWords(HS.lines, W - 2 * M, { maxShort: 0.2 });
  const head = canvas(), R = pinInterlock(head, lines, ['L', 'L'], 2, C.leadGap ?? 12);
  lines.forEach((l) => console.log(l.text, Math.round(l.box.w), HS.size));

  // small type: one row in the open sky, first caps on a row line of the 32 grid
  const tx = { font: `${T}`, size: 16, weight: 400, lead: 1.1 };
  const furn = ['(Daily Poster)', '(No. 080)', '(Monday 21 December)', '(The Guardian)'];
  const s1 = balance(C.sublines[0], { ...tx, minW: 160, maxW: 400, lines: [4, 4], strict: true });
  const s2 = balance(C.sublines[1], { ...tx, minW: 160, maxW: 400, lines: [4, 4], strict: true });
  const y = M + C.smallRow * GY32, sm = canvas(), cols = C.cols;
  const bs = [furn, s1.lines, s2.lines].map((L, i) => block(sm.g, L, M + cols[i] * GX32, y, tx));
  const onF = inter(sm, panel), onP = cut(sm, panel);
  draw(g, tint(onF, C.textF)); draw(g, tint(onP, C.textP));
  snap('text-small', out);
  window.__info = { R, size: HS.size, bs, s1: s1.lines, s2: s2.lines, edge, mastTop: oy + 24 * 1.44 * s };

  // the words stand behind the boat: rigging and mast print over them
  const seenHead = cut(head, boat), hF = inter(seenHead, panel), hP = cut(seenHead, panel);
  snapLines(union(tint(inter(head, panel), C.type), tint(cut(head, panel), C.typeP)), R);
  const pr = (q, k) => {
    draw(q, under); printAll(q, C, { seed: 8022, wear: 0.2 * k, spread: Math.min(0.85, 0.35 * k) });
    const ink = { wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) };
    printHead(q, hF, C.type, C.finish, { bg: C.field, seed: 8023, ...ink });
    printHead(q, hP, C.typeP, C.finish, { bg: C.bg, seed: 8024, ...ink });
    draw(q, tint(lightInk(onF, 0.15, 8028), C.textF)); draw(q, tint(lightInk(onP, 0.15, 8029), C.textP));   // small type, clean on the field
    // the second drum: the dark ink over everything, solids mottled like riso, hairline rigging kept whole
    draw(q, tint(lightInk(boat, 0.3, 8026), C.ink), 'source-over', Math.min(1, 0.9 * k)); draw(q, tint(IM.print(boat, 'riso', { wear: 0.2 * k, spread: Math.min(0.85, 0.3 * k), seed: 8027 }), C.ink));
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 8025);
  snap('final', out);
  return out;
};
