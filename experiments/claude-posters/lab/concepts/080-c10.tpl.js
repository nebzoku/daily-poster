// No. 080 · Concept 10 · "ONCE UPON / A TOWNSCAPE" · from a screenshot Ben sent (21 Dec): three inks, a modular sheet of glitchy
//   bitmap textures, giant part-stepped letters turned on end, one silhouette climbing across cells, a scribble over it all.
// grid: 32
// Taken: all of those moves. Changed: the metal is a flat pale grey (no silver), the silhouette is the brief's street
//   lamp, the textures are made from the brief's terrace and harbour photographs, and the scribble is a real pen
//   stroke: the flourish under W. H. Fox Talbot's signature in the letter scanned this morning (1840), so the inventor of
//   the negative signs a poster about old photographs.
// Type: PP Telegraf Black caps. Finish and paper: riso on uncoated.
window.POSTER = async () => {
  const C = __CW__; seed(8101);
  const D = 'PPPangramSans-CompressedExtrabold', T = 'PPTelegraf-Bold'; await fonts([`100px "${D}"`, `16px "${T}"`]);
  const [ter, har, hand, lampI] = await Promise.all(['design-04-2160.jpg', 'image-01-2160.jpg', 'hand-04.jpg', 'object-3.png'].map((f) => media('media/2026-12-21/' + f)));
  const out = canvas(), g = out.g; g.fillStyle = C.bg; g.fillRect(0, 0, W, H); snap('bg', out);
  // a glitch bitmap: the picture's darkness against a threshold that holds for a random run along each row
  const glitch = (im, r, crop, px = 3, py = 4, sd = 1) => { const s = canvas(); clip(s.g, r, () => cover(s.g, im, r, { crop })); const L = levels(s, 0.04, 0.96), w = Math.ceil(r.w / px), h = Math.ceil(r.h / py), t = document.createElement('canvas'); t.width = w; t.height = h; const tg = t.getContext('2d'); tg.drawImage(L, r.x * K, r.y * K, r.w * K, r.h * K, 0, 0, w, h); const id = tg.getImageData(0, 0, w, h), d = id.data; seed(sd * 97 + 3);
    for (let y = 0; y < h; y++) { let run = 0, th = 0; for (let x = 0; x < w; x++) { if (run-- <= 0) { run = Math.floor(rand() * 7); th = 0.15 + rand() * 0.7; } const i = (y * w + x) * 4, k = (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255; d[i] = d[i + 1] = d[i + 2] = 255; d[i + 3] = k < th ? 255 : 0; } }
    tg.putImageData(id, 0, 0); const c = canvas(); c.g.imageSmoothingEnabled = false; c.g.drawImage(t, r.x, r.y, w * px, h * py); return c; };
  const E = (r) => ({ x: r.x < M + 2 ? 0 : r.x, y: r.y < M + 2 ? 0 : r.y, w: (r.x + r.w > W - M - 2 ? W : r.x + r.w) - (r.x < M + 2 ? 0 : r.x), h: (r.y + r.h > H - M - 2 ? H : r.y + r.h) - (r.y < M + 2 ? 0 : r.y) });
  // flat cells and textures
  C.flats.forEach(([a, c]) => { const r = E(g32(...a)); g.fillStyle = C[c]; g.fillRect(r.x, r.y, r.w, r.h); });
  C.tex.forEach(([a, src, crop, c, under], i) => { const r = E(g32(...a)); if (under) { g.fillStyle = C[under]; g.fillRect(r.x, r.y, r.w, r.h); } draw(g, tint(inter(glitch({ ter, har }[src], r, crop, 3, 4, i + 1), rectMask(r)), C[c])); });
  snap('shape-cells', out);
  // the lamp, climbing cell by cell
  const lamp = trim(lampI), sil = canvas(400, 400 * lamp.height / lamp.width); sil.g.drawImage(lamp, 0, 0, 400, 400 * lamp.height / lamp.width); const lm = tint(alphaThr(sil, 0.4), C.lampc);
  // the letters' ground: flat, so the words read, with texture only in a few cells of it
  C.lamps.forEach(([a, c]) => { const r = E(g32(...a)); g.fillStyle = C[c]; g.fillRect(r.x, r.y, r.w, r.h); const h = r.h * 0.9, w = h * lamp.width / lamp.height; g.drawImage(lm, r.x + (r.w - w) / 2, r.y + r.h - h, w, h); });
  snap('place-lamps', out);
  // the headline on end, reading down the sheet, both lines edge to edge over the height; blocks of it stepped into pixels
  const o = { font: D, weight: 400, size: 400, gap: 20, minGap: 8, word: 0.2 }, HS = sameOptical8(['ONCE UPON', 'A TOWNSCAPE'], o, H - 2 * M), Ls = spreadWords(HS.lines, H - 2 * M, { maxShort: 0.3 });
  const head = canvas(), capH = Ls[0].box.h, R = [];
  Ls.forEach((t, i) => { const cxr = W - M - capH / 2 - i * (capH + C.lineGap); const hh = head.g; hh.save(); hh.translate(cxr, H / 2); hh.rotate(Math.PI / 2); hh.drawImage(t.c, -t.box.x - t.box.w / 2, -t.box.y - t.box.h / 2, t.c.width / K, t.c.height / K); hh.restore(); R.push({ x: cxr - capH / 2, y: M, w: capH, h: H - 2 * M }); });
  console.log('size', HS.size, 'cap', capH);
  const stepped = alphaThr(pixelate(head, 13), 0.5), zone = canvas(); zone.g.fillStyle = '#fff'; C.steps.forEach((a) => { const r = g32(...a); zone.g.fillRect(r.x, r.y, r.w, r.h); });
  const hd = union(cut(head, zone), inter(stepped, zone));
  const inside = canvas(); C.inTex.forEach(([a, src, crop], i) => { const r = g32(...a); draw(inside.g, inter(glitch({ ter, har }[src], r, crop, 3, 4, 40 + i), rectMask(r))); });
  const hR = inter(hd, inside), hS = cut(hd, inside);
  snapLines(tint(hd, C.type), R);
  // Talbot's flourish, enlarged, stepped, as an outline
  const fl = canvas(); C.strokes.forEach(([cx, cy, w, a, fx]) => { const q = canvas(), sx = 0.305 * hand.width, sy = 0.83 * hand.height, sw = 0.392 * hand.width, sh = 0.05 * hand.height; q.g.save(); q.g.translate(cx, cy); q.g.rotate(a); if (fx) q.g.scale(1, -1); q.g.drawImage(hand, sx, sy, sw, sh, -w / 2, -w * sh / sw * C.fat / 2, w, w * sh / sw * C.fat); q.g.restore(); const keep = canvas(); keep.g.fillStyle = '#fff'; keep.g.save(); keep.g.translate(cx, cy); keep.g.rotate(a); keep.g.fillRect(-w / 2 + 4, -w * sh / sw * C.fat / 2 + 4, w - 8, w * sh / sw * C.fat - 8); keep.g.restore(); draw(fl.g, inter(lumMask(q, 1 - 0.55, { invert: true, soft: 0.05, blur: 2 }), keep)); });
  const fp = alphaThr(pixelate(fl, 4), 0.4), fo = cut(alphaThr(blurred(fp, 9), 0.06), fp);
  const tx = { font: T, size: 16, weight: 400, lead: 1.1, color: C.text }, sm = canvas();
  const furn = ['(Daily Poster)', '(No. 080)', '(Monday 21 December)', '(The Guardian)'], s1 = balance(C.sublines[0], { ...tx, minW: 200, maxW: 420, lines: [4, 4], strict: true });
  const at = (c, r) => [M + c * GX32, M + r * GY32]; block(sm.g, furn, ...at(...C.f), tx); block(sm.g, s1.lines, ...at(...C.s), tx);
  // Japanese, set vertically (Ben, 21 Dec): the opening of a Japanese fairy tale, "once upon a time, in a certain town"
  const jp = canvas();
  if (C.jp) { const F = new FontFace('Noto JP Black', 'url(node_modules/@fontsource/noto-sans-jp/files/noto-sans-jp-japanese-900-normal.woff2)'); document.fonts.add(await F.load());
    jp.g.font = `${C.jp.size}px "Noto JP Black"`; jp.g.fillStyle = '#fff'; jp.g.textAlign = 'center'; jp.g.textBaseline = 'middle';
    C.jp.lines.forEach((ln, i) => [...ln].forEach((ch, j) => { const x = M + C.jp.c * GX32 - C.jp.size / 2 - i * C.jp.size * 1.4, y = M + C.jp.r * GY32 + (j + 0.5) * C.jp.size * 1.08; if (ch === '、') jp.g.fillText(ch, x + C.jp.size * 0.6, y - C.jp.size * 0.6); else jp.g.fillText(ch, x, y); })); }
  const comp = (q) => { draw(q, C.edges ? typePrint(hS, HS.size, C.type, { finish: 'riso', bg: C.bg, seed: 8105 }) : tint(hS, C.type)); draw(q, tint(hR, C.type2)); if (C.jp) draw(q, tint(jp, C.jp.col)); draw(q, tint(fp, C.pen)); draw(q, tint(C.edges ? inkEdge(fo, 0.35, 8106) : fo, C.penLine)); draw(q, sm); };
  comp(g); snap('text-small', out);
  snap('printed', out);
  paperTexture(g, 'uncoated', 8103, { ink: 0.11 }); snap('final', out); return out;
};
