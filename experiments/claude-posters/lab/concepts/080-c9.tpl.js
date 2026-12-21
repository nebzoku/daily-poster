// No. 080 · Concept 9 · "Before the / traffic came" · started from a screenshot Ben sent (21 Dec): a field of shapes cut by
//   nested bands, three columns of big tight type over it, some lines flipping colour as they cross. grid: 32
// Changed from the reference: flat squares on the grid, not circles (Ben, 21 Dec), checkerboarded, with nested rectangular masks
//   square to the page and the pattern inside them turned 45 degrees, 0, 45 in turn; the colours are grey, black and red with lime; the columns are the three sublines.
// Type: PP Neue Gstaad Bold, sentence case. Drawn sharp; then paperTexture() (STYLE Round 103).
window.POSTER = async () => {
  const C = __CW__; seed(8091);
  const D = 'PPNeueGstaad-Bold'; await fonts([`100px "${D}"`]);
  const out = canvas(), g = out.g; g.fillStyle = C.bg; g.fillRect(0, 0, W, H); snap('bg', out);
  // a checkerboard with nested rectangular masks. The masks never turn: they sit square on the grid's lines. Only the
  // checkerboard inside each one turns, 45 degrees, 0, 45, going in (Ben, 21 Dec). C.masks: [half width in columns, half
  // height in rows, turned?]; C.tile: [w, h] of a tile in design px
  const art = canvas(), cx = M + 4 * COL, cy = M + 4 * ROW, [tw, th] = C.tile;
  const board = (q, turned) => { q.save(); q.translate(cx, cy); if (turned) q.rotate(Math.PI / 4); q.fillStyle = '#fff'; for (let y = -16; y < 16; y++) for (let x = -16; x < 16; x++) if ((x + y) & 1) q.fillRect(x * tw, y * th, tw, th); q.restore(); };
  board(art.g, false);
  C.masks.forEach(([hw, hh, turned]) => { const q = art.g, r = [cx - hw * COL, cy - hh * ROW, 2 * hw * COL, 2 * hh * ROW]; q.clearRect(r[0] - C.gapw / 2, r[1] - C.gapw / 2, r[2] + C.gapw, r[3] + C.gapw); q.save(); q.beginPath(); q.rect(r[0] + C.gapw / 2, r[1] + C.gapw / 2, r[2] - C.gapw, r[3] - C.gapw); q.clip(); board(q, turned); q.restore(); });
  const shapes = art;
  if (CAPTURE) {   // the build, for the reel: one tile, its copies, then each mask's pattern turned in place
    const sheet = (m, nm) => { const p = canvas(); draw(p.g, out); draw(p.g, tint(m, C.ink)); snap(nm, p); }, tiles = (fn) => { const c = canvas(); c.g.fillStyle = '#fff'; for (let y = -16; y < 16; y++) for (let x = -16; x < 16; x++) if (((x + y) & 1) && fn(x, y)) c.g.fillRect(cx + x * tw, cy + y * th, tw, th); return c; };
    sheet(tiles((x, y) => y === -3 && x === -4), 'shape-tile'); sheet(tiles((x, y) => y === -3), 'place-row'); sheet(tiles(() => true), 'place-rows');
    const st = tiles(() => true), turn = (m, [hw, hh], deg) => { const c = canvas(), q = c.g; draw(q, m); const b = [cx - hw * COL, cy - hh * ROW, 2 * hw * COL, 2 * hh * ROW]; q.clearRect(...b); q.save(); q.beginPath(); q.rect(...b); q.clip(); q.translate(cx, cy); q.rotate(deg * Math.PI / 180); q.fillStyle = '#fff'; for (let y = -16; y < 16; y++) for (let x = -16; x < 16; x++) if ((x + y) & 1) q.fillRect(x * tw, y * th, tw, th); q.restore(); return c; };
    let cur = st; C.masks.forEach((k, i) => { (k[2] ? [10, 25, 60, 45] : [30, 15, -10, 0]).forEach((d, j) => sheet(turn(cur, k, d), `step-mask${'abc'[i]}-${j + 1}`)); cur = turn(cur, k, k[2] ? 45 : 0); });
  }
  draw(g, tint(shapes, C.ink)); if (!CAPTURE) snap('shape-prints', out);
  // C.photo: one old photograph seen through the black squares of the bottom rows, in the poster's own inks
  let photo = null;
  if (C.photo) { const pic = await media(`media/2026-12-21/${C.photo.file}`), [cx0, cy0, cw0, ch0] = C.photo.crop, y0 = M + C.photo.row * ROW, hh = H - y0; photo = canvas(); const q = photo.g; q.imageSmoothingQuality = 'high'; const s = Math.max(W / (cw0 * pic.width), hh / (ch0 * pic.height)), sw = W / s, sh = hh / s; q.filter = 'grayscale(1) contrast(1.25)'; q.drawImage(pic, cx0 * pic.width, cy0 * pic.height, sw, sh, 0, y0, W, hh); q.filter = 'none';
    const id = q.getImageData(0, 0, W * K, H * K), d = id.data, st = C.photo.tones.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))); for (let i = 0; i < d.length; i += 4) { if (!d[i + 3]) continue; const v = clamp((d[i] / 255 - 0.12) / 0.8) * (st.length - 1), a = Math.min(st.length - 2, Math.floor(v)), u = v - a; for (let m = 0; m < 3; m++) d[i + m] = st[a][m] + (st[a + 1][m] - st[a][m]) * u; } q.putImageData(id, 0, 0); draw(q, shapes, 'destination-out'); draw(g, photo); snap('place-photo', out); }
  const o = { font: D, weight: 400, gap: 22, minGap: 9, word: 0.22 };
  const HS = inkSafe(['traffic came'], { ...o, size: 190 }, W - 2 * M, { preset: 'clean', wear: 0.05, spread: 0.05 }), l1 = setOptical('Before the', { ...HS.o, size: HS.size, gap: HS.gap });
  const h1 = canvas(), h2 = canvas(), base = (t) => t.base - t.box.y, b1 = M + base(l1), R = [place(h1, l1, { left: M, top: M }), place(h2, HS.lines[0], C.l2 === 'bottom' ? { right: W - M, bottom: H - M } : { right: W - M, top: b1 + HS.size * 0.86 - base(HS.lines[0]) })];
  // columns: the three sublines, large and tight, ragged; every other one flips
  const solidM = canvas(), flipM = canvas(), colSnaps = [], tagM = canvas(), S = C.cs, colW = (W - 2 * M - 2 * 20) / 3; C.info = [];
  const lines = (t) => { const m = canvas(10, 10).g; m.font = `${S}px "${D}"`; m.letterSpacing = `${-0.02 * S}px`; return breakLines(m, t, colW); };
  // C.colc: one colour to a column, each subline set whole (Ben, 21 Dec: "more legible if we kept to one colour per column").
  // C.tops: the row line (32 grid) each column's number sits on; C.foot: the furniture on the bottom margin, one to a column
  const colM = [];
  if (C.colc) C.paras.forEach((para, i) => { const c = canvas(), x = M + i * (colW + 20), y = M + C.tops[i] * GY32, tg = (s, yy) => { const l = [s]; block(tagM.g, l, x, yy, { font: D, size: 20, weight: 400, lead: 0.98, color: '#fff' }); return block(c.g, l, x, yy, { font: D, size: 20, weight: 400, lead: 0.98, color: '#fff' }); };
    const a = tg(`(0${i + 1})`, y), b = block(c.g, lines(para), x, a.y + a.h + 16, { font: D, size: S, weight: 400, lead: 0.98, color: '#fff' }); if (C.foot) tg(C.foots[i], H - M - 14.6); else tg(C.foots[i], b.y + b.h + 26); console.log('col', i, Math.round(y), Math.round(b.y + b.h)); colM.push(c); });
  else C.cols.forEach((col, i) => { let y = M + C.top * GY32; const x = M + i * (colW + 20); col.forEach(([t, kind]) => { const m = kind === 'flip' ? flipM : solidM, sz = kind === 'tag' ? 20 : S, L = kind === 'tag' ? [t] : lines(t); const mk = m; if (kind === 'tag') block(tagM.g, L, x, y, { font: D, size: sz, weight: 400, lead: 0.98, color: '#fff' }); const b = block(mk.g, L, x, y, { font: D, size: sz, weight: 400, lead: 0.98, color: '#fff' }); y = b.y + b.h + (kind === 'tag' ? 16 : 44); }); if (CAPTURE) { const a = canvas(), b = canvas(); draw(a.g, solidM); draw(b.g, flipM); colSnaps.push([a, b]); } });
  const lay = (q, mask, c1, c2) => { draw(q, tint(cut(mask, shapes), c1)); draw(q, tint(inter(mask, shapes), c2)); };
  colSnaps.forEach(([a, b], i) => { const p = canvas(); draw(p.g, out); lay(p.g, b, C.fb, C.fi); draw(p.g, tint(a, C.text)); snap(`text-col-${i + 1}`, p); });
  colM.forEach((c, i) => { draw(g, tint(c, C.colc[i])); snap(`text-col-${i + 1}`, out); });
  lay(g, flipM, C.fb, C.fi); draw(g, tint(solidM, C.text));
  { const l = canvas(); draw(l.g, tint(h1, C.hl)); lay(l.g, h2, C.fb, C.fi); snapLines(l, R); }
  lay(g, h2, C.fb, C.fi); draw(g, tint(h1, C.hl));
  // print edges by size (STYLE Round 104): the finished sheet is laid down again, layer by layer
  if (C.edges) { const F = C.finish2 || 'riso', sh = inkEdge(shapes, 0.3, 8101, 0); g.fillStyle = C.bg; g.fillRect(0, 0, W, H); draw(g, tint(sh, C.ink)); if (photo) draw(g, cut(photo, sh));
    colM.forEach((c, i) => { draw(g, typePrint(cut(c, tagM), S, C.colc[i], { seed: 8106 + i })); draw(g, tint(inter(c, tagM), C.colc[i])); });
    const flip = (m, size, c1, c2, sd) => { draw(g, cut(typePrint(m, size, c1, { finish: F, bg: C.bg, seed: sd }), sh)); draw(g, inter(typePrint(m, size, c2, { finish: F, bg: C.ink, seed: sd }), sh)); };
    const tag = canvas(), col = canvas(); draw(tag.g, tagM); draw(col.g, cut(solidM, tagM));
    flip(flipM, C.cs, C.fb, C.fi, 8102); draw(g, typePrint(col, C.cs, C.text, { seed: 8103 })); if (!colM.length) draw(g, tint(tag, C.text));
    flip(h2, HS.size, C.fb, C.fi, 8104); draw(g, typePrint(h1, HS.size, C.hl, { finish: F, bg: C.bg, seed: 8105 })); }
  inkTrials(out, (q, k) => paperTexture(q, 'uncoated', 8093, { ink: 0.08 * (k > 1.5 ? 3 : k > 1 ? 1.8 : 0.25), paper: 0 }));
  paperTexture(g, 'uncoated', 8093, { ink: 0.08, paper: 0 }); snap('printed', out);
  paperTexture(g, 'uncoated', 8093, { ink: 0 }); snap('final', out); return out;
};
