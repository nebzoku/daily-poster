// TEST (14 Dec 2026, STYLE Round 87): No. 069 concept 2A re-set in Pergamon Rough Bold (Off Type) from Ben's library, the way its specimen sets it.
// No. 069 · Concept 2 · "A / ROOM / WITH / A / PAST" · GRID 32 (sliding-puzzle tiles).
// Composition: The Met's 1860 drawing of a bedroom (chandelier, a tall pink bed canopy, chairs, a window at the end of
//   the room) fills the sheet full bleed, its pen lines thresholded into one pale ink on a paper ground, tone on tone.
//   Over it the headline runs one word per line in a heavy sans in capitals, stretched from the top margin to the
//   bottom margin, alternating left and right, ROOM, WITH and PAST margin to margin. Then the whole sheet is cut into
//   the brief grid's tiles (a few split into quarters on the 32 grid), hairline edges with tiny dots where the corners
//   meet, like a period room taken down and numbered to be rebuilt: one row of tiles has slid one place along, so the
//   room breaks at the tile edges, a few tiles over the letters are swapped, turned round or flipped (Ben, 10 Dec),
//   and one quarter tile is missing, its hole the green. The furniture and
//   subline sit in blank tiles beside the first A.
// Story in one line: museums take real rooms apart and rebuild them so visitors can stand inside a past life.
// Everyday thing: a sliding tile puzzle; a period room in a museum, put back together piece by piece.
// Visual idea: a room with a past = a room reassembled from its pieces; nearly right, one piece still to slot in.
// Image: the Met's anonymous 1860 Drawing of an Interior: Bedroom (image-01, CC0): a real room recorded line by line,
//   which is how rooms are rebuilt; its pen line survives a threshold, so it can sit pale under the type.
// Move borrowed (style7-refs.md, 3): sliding-puzzle tiles cutting the picture and the type, dots at the corners, one
//   gap. Changed: the tiles cut a drawn room as well as the type, the slide is one row only so the headline still
//   reads, and the gap is a quarter tile in the highlight instead of a black corner.
// Headline arrangement: the stretched one word per line, alternating left and right (Round 46).
// Type: Libre Franklin Black caps; Libre Franklin small type.
// Finish and paper: foil-colour (the vivid as a bright foil) on smooth: a museum shop print, the foil catching light.
// Mood check: light, nostalgic, a little playful; the drawing keeps it gentle.
window.POSTER = async () => {
  const C = __CW__; const N = 6911; seed(N);
  const D = 'OTPergamon-RoughBold', T = 'OTBrut-Regular';
  await fonts([`900 100px "${D}"`, `500 16px "${T}"`]);
  const GX = GX32, GY = GY32;
  const art = await media('media/2026-12-10/image-01-2160.jpg');
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the drawing, full bleed, greys then the pen line cut out of them (ink where darker than the q-quantile)
  const src = canvas(); cover(src.g, art, { x: 0, y: 0, w: W, h: H }, { crop: C.crop, fx: C.fx });
  const Lv = levels(src, 0.02, 0.98);
  const d = Lv.g.getImageData(0, 0, Lv.width, Lv.height).data, L = [];
  for (let i = 0; i < d.length; i += 4 * 11) L.push((0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255);
  L.sort((a, b) => a - b);
  const line = alphaThr(lumMask(Lv, 1 - L[Math.floor(L.length * C.q)], { invert: true, blur: 0.35 }), 0.5);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, Lv); snap('place-drawing', p); snap('step-thr-1', p); }
  const room = canvas(); draw(room.g, tint(line, C.mid));
  draw(g, room);
  snap('step-thr-2', out);

  // the headline: one word per line, stretched top margin to bottom margin, alternating
  const words = ['A', 'room', 'with', 'a', 'past'], sides = ['L', 'R', 'L', 'R', 'L'];
  const HS = inkSafe(words, { font: D, weight: 900, size: 320, gap: 12, minGap: 6, word: 0.25 }, W - 2 * M, { finish: C.finish });
  const head = canvas(); const R = stretchStack(head, HS.lines, sides);

  // the tiles: 8 x 8 of 4 x 4 units, a few split into quarters (2 x 2 units)
  const tiles = [];
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    if (C.split.some(([a, b]) => a === r && b === c)) { for (let i = 0; i < 4; i++) tiles.push({ c: c * 4 + (i % 2) * 2, r: r * 4 + Math.floor(i / 2) * 2, w: 2, h: 2 }); }
    else tiles.push({ c: c * 4, r: r * 4, w: 4, h: 4 });
  }
  const rect = (t) => ({ x: M + t.c * GX, y: M + t.r * GY, w: t.w * GX, h: t.h * GY });
  const key = (t) => `${t.c},${t.r},${t.w}`;
  const find = (a) => tiles.find((t) => t.c === a[0] && t.r === a[1] && t.w === a[2]);
  // the slide: in one row, a run of full tiles each shows its left neighbour's piece; the first of the run is empty
  const from = new Map(tiles.map((t) => [key(t), t]));
  const [sr, sc0, sc1] = C.slide, slideGap = `${sc0 * 4},${sr * 4},4`;
  for (let c = sc0 + 1; c <= sc1; c++) from.set(`${c * 4},${sr * 4},4`, find([(c - 1) * 4, sr * 4, 4]));
  // Ben, 10 Dec (on 2A): a few tiles over the type swapped, turned round or flipped, so parts of letters sit the wrong
  // way in their boxes, as in a half-solved puzzle
  for (const [a, b] of C.swaps || []) { const ta = find(a), tb = find(b); if (ta && tb) { from.set(key(ta), tb); from.set(key(tb), ta); } }
  const ops = new Map((C.ops || []).map(([c, r, w, op]) => [`${c},${r},${w}`, op]));
  const blank = new Set(C.blank.map((b) => b.join(','))), gapK = C.gap.join(',');
  const cutTiles = (layer) => {
    const o = canvas();
    for (const t of tiles) {
      const k3 = key(t), R0 = rect(t);
      if (k3 === gapK || k3 === slideGap || blank.has(k3)) continue;
      const s = rect(from.get(k3));
      const op = ops.get(k3);
      if (!op) { o.g.drawImage(layer, s.x * K, s.y * K, s.w * K, s.h * K, R0.x, R0.y, R0.w, R0.h); continue; }
      // a piece put back the wrong way: turned round or flipped inside its own tile (never scaled)
      o.g.save(); o.g.translate(R0.x + R0.w / 2, R0.y + R0.h / 2);
      if (op === 'rot180') o.g.rotate(Math.PI); else if (op === 'flipX') o.g.scale(-1, 1); else if (op === 'flipY') o.g.scale(1, -1);
      o.g.drawImage(layer, s.x * K, s.y * K, s.w * K, s.h * K, -R0.w / 2, -R0.h / 2, R0.w, R0.h); o.g.restore();
    }
    return o;
  };
  const roomT = cutTiles(room), headT = cutTiles(head);
  // Ben, 10 Dec (on 2A): one or two of the empty tiles in the middle carry a stray fragment of the type, turned, as if
  // a piece of a letter had been put back in the wrong box: it balances the open middle
  for (const [dst, srcT, op] of C.extra || []) {
    const R0 = rect(find(dst)), s0 = rect(find(srcT)), hg = headT.g;
    hg.save(); hg.translate(R0.x + R0.w / 2, R0.y + R0.h / 2);
    if (op === 'rot180') hg.rotate(Math.PI); else if (op === 'flipX') hg.scale(-1, 1); else if (op === 'flipY') hg.scale(1, -1);
    hg.drawImage(head, s0.x * K, s0.y * K, s0.w * K, s0.h * K, -R0.w / 2, -R0.h / 2, R0.w, R0.h); hg.restore();
  }
  // the paper again, then the tiled room, the empty slot in the dark, the missing quarter in the green
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H); draw(g, roomT);
  const slot = rect(find([sc0 * 4, sr * 4, 4]));
  g.fillStyle = C.slot; g.fillRect(slot.x, slot.y, slot.w, slot.h);
  const gp = rect(find(C.gap)); g.fillStyle = C.hl; g.fillRect(gp.x, gp.y, gp.w, gp.h);
  // hairline tile edges and the corner dots
  const edges = canvas(), eg = edges.g; eg.fillStyle = '#fff';
  for (const t of tiles) { const R0 = rect(t); eg.fillRect(R0.x, R0.y, R0.w, 1); eg.fillRect(R0.x, R0.y, 1, R0.h); }
  eg.fillRect(M, H - M - 1, W - 2 * M, 1); eg.fillRect(W - M - 1, M, 1, H - 2 * M);
  draw(g, tint(edges, C.edge));
  const dots = canvas(); dots.g.fillStyle = '#fff';
  for (const t of tiles) for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const R0 = rect(t); dots.g.fillRect(R0.x + dx * R0.w - 3, R0.y + dy * R0.h - 3, 6, 6); }
  draw(g, tint(dots, C.dot));
  snap('shape-tiles', out);

  // small type in the blank tiles beside the first A: furniture, then the subline beside it, first caps one unit
  // below the top margin, both on 32-grid lines
  const tt = { font: T, size: 16, weight: 500, lead: 0.9, color: C.text };
  const sm = canvas();
  const fx = M + C.note[0] * GX, fy = M + C.note[1] * GY;
  const fb = block(sm.g, C.furniture, fx, fy, tt);
  const sx = fx + Math.ceil((fb.w + 24) / GX) * GX;
  const sub = balance(C.subline, { ...tt, minW: 160, maxW: W - M - GX - sx, lines: [4, 4], strict: true });
  block(sm.g, sub.lines, sx, fy, tt);
  draw(g, sm);
  snap('text-small', out);
  window.__info = { size: HS.o.size, R, sub: sub.lines };

  snapLines(tint(headT, C.type), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: N + 1, wear: 0.12 * k, spread: 0.12 * k });
    printHead(gg, headT, C.type, C.finish, { bg: C.bg, seed: N + 2, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, N + 3);
  snap('final', out);
  return out;
};
