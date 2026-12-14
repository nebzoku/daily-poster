// TEST (14 Dec 2026, STYLE Round 87): No. 069 concept 3A re-set in Neue Montreal Semibold from Ben's library, the way its specimen sets it.
// No. 069 · Concept 3 · "Lie down / in history" · GRID 32 (type with tiny numbered tags).
// Composition: Gertner's 1845 painting of a bedroom in Bernstorff Palace fills the sheet full bleed as a smooth
//   duotone: a curtained alcove lit from behind, a dressing table with its mirror and two vases dead centre, the end of
//   a buttoned bed in the corner. The headline is split round it in a display serif in sentence case, centred, "Lie
//   down" on the top margin and "in history" margin to margin on the bottom margin, the room held between them. Tiny
//   numbered tags, (01) to (n) in small boxes, each with a fine x, are pinned to the top of every letter on the 32 grid,
//   like the labels a museum fixes to each piece of a room before it is taken down and rebuilt; the first is green.
//   The furniture and the subline sit either side of the mirror at mid height, centred on their columns, each line on
//   its own tight pale strip because the painting behind them is busy.
// Story in one line: museums rebuild bedrooms like Dylan Thomas's so you could almost lie down in them; a new book asks
//   why that pull is so strong.
// Everyday thing: a museum's period room seen from the rope: the dressing table, the curtains, the bed made up.
// Visual idea: the room as an object to be catalogued and moved: every letter of the headline tagged and numbered like
//   a piece of the room, the room itself whole between the words.
// Image: the Met's Johan Vilhelm Gertner, A Bedroom in Bernstorff Palace near Copenhagen (image-02, CC0): a real
//   bedroom, symmetrical and quiet, already rose and dark like the day's palette, so a smooth duotone keeps it whole.
// Move borrowed (style7-refs.md, 2): big serif words with tiny boxed numbers and x marks pinned round the letters like
//   measuring points; small type in tight boxes. Changed: no collage of forms behind, one whole painting; no keyline
//   round the big type (Round 68: big type carries itself); the tags count the letters as pieces of a room.
// Headline arrangement: centred top and bottom, the image centred between (Rounds 9, 15, 59).
// Type: Libre Caslon Display, sentence case, tight (the brief's display serif); Libre Franklin small type.
// Finish and paper: stamp on photocopy: a rubber-stamped inventory sheet, the painting kept smooth.
// Mood check: quiet, intimate, a little hushed; the tags keep it curious rather than sad.
window.POSTER = async () => {
  const C = __CW__; const N = 6921; seed(N);
  const D = 'PPNeueMontreal-Semibold', T = 'PPNeueMontrealText-Book';
  await fonts([`400 100px "${D}"`, `500 16px "${T}"`]);
  const GX = GX32, GY = GY32;
  const art = await media('media/2026-12-10/image-02-2160.jpg');
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the painting, full bleed, levelled, then toned smooth into the palette
  const src = canvas(); cover(src.g, art, { x: 0, y: 0, w: W, h: H }, { crop: C.crop, fx: 0.5, fy: C.fy });
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, src); snap('place-painting', p); }
  const Lv = levels(src, C.lo, C.hi);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, Lv); snap('step-tone-1', p); }
  const pic = tone(Lv, C.tones);
  draw(g, pic);
  snap('step-tone-2', out);

  // the headline: centred, one size, "Lie down" on the top margin, "in history" on the bottom margin edge to edge
  const HS = inkSafe(['Lie down', 'in history'], { font: D, weight: 400, size: 280, gap: 8, minGap: 4, word: 0.2 }, W - 2 * M, { finish: C.finish });
  const head = canvas(); const R = pinInterlock(head, HS.lines, ['C', 'C'], 1, 8);

  // the tags: on each letter, the end of its ink nearest the room; an x there and a boxed number beside it, snapped to the 32 grid
  const hd = head.g.getImageData(0, 0, head.width, head.height), w = head.width, h = head.height, a = hd.data;
  const seen = new Uint8Array(w * h), comps = [];
  for (let i = 0; i < w * h; i++) {
    if (seen[i] || a[i * 4 + 3] < 128) continue;
    const st = [i]; seen[i] = 1; let n = 0, top = i, bot = i, x0 = 1e9, x1 = -1;
    while (st.length) {
      const q = st.pop(); n++; const x = q % w;
      if (q < top) top = q; if (q > bot) bot = q; if (x < x0) x0 = x; if (x > x1) x1 = x;
      for (const r of [q - 1, q + 1, q - w, q + w]) { if (r < 0 || r >= w * h || seen[r] || a[r * 4 + 3] < 128) continue; if ((r === q - 1 && x === 0) || (r === q + 1 && x === w - 1)) continue; seen[r] = 1; st.push(r); }
    }
    const yT = Math.floor(top / w) / K, yB = Math.floor(bot / w) / K, upper = yT < H / 2;
    // the top line is tagged at its letters' feet, the bottom line at their tops: the tags face the room between
    if (yB - yT > 60) comps.push(upper ? { x: (bot % w) / K, y: yB, cx: (x0 + x1) / 2 / K, up: false } : { x: (top % w) / K, y: yT, cx: (x0 + x1) / 2 / K, up: true });
  }
  comps.sort((p, q) => (Math.abs(p.y - q.y) > 200 ? p.y - q.y : p.cx - q.cx));
  const tags = canvas(), tagBox = canvas(), xs = canvas(), green = canvas();
  const tt = { font: T, size: 16, weight: 500, lead: 0.9 };
  const mc = canvas(10, 10).g; mc.font = `500 16px "${T}"`; mc.letterSpacing = '-0.32px';
  comps.forEach((p, i) => {
    // the x sits on the grid crossing nearest the letter's top, the tag to its right, cap height on the next row line
    const gx = M + Math.round((p.x - M) / GX) * GX, gy = M + Math.round((p.y - M) / GY) * GY;
    const xg = xs.g; xg.strokeStyle = '#fff'; xg.lineWidth = 2; xg.beginPath();
    xg.moveTo(gx - 5, gy - 5); xg.lineTo(gx + 5, gy + 5); xg.moveTo(gx + 5, gy - 5); xg.lineTo(gx - 5, gy + 5); xg.stroke();
    const s = `(${String(i + 1).padStart(2, '0')})`, tw = mc.measureText(s).width;
    const right = gx + 10 + tw + 10 <= W - M, bx = right ? gx + 10 : gx - 10 - tw - 10, by = p.up ? gy - 26 : gy + 14;   // the tag beside the x, towards the room (to its left at the right margin)
    const box = { x: bx, y: by - 6, w: tw + 10, h: 24 };
    (i === C.greenTag ? green : tagBox).g.fillStyle = '#fff';
    (i === C.greenTag ? green : tagBox).g.fillRect(box.x, box.y, box.w, box.h);
    block(tags.g, [s], bx + 5, by, { ...tt, color: '#fff' });
  });
  snap('place-tags-0', out);

  // small type either side of the mirror, centred on their columns, middles on the sheet's centre line, each line on
  // a tight pale strip (the painting is busy there)
  const fur = C.furniture, sub = balance(C.subline, { ...tt, minW: 180, maxW: 2 * COL - 8, lines: [4, 4], strict: true });
  const pitch = 16 * 0.9, capH = 11.5, bh = 3 * pitch + capH, top0 = H / 2 - bh / 2;
  const sm = canvas(), strips = canvas(); strips.g.fillStyle = '#fff';
  const put = (lines, cx) => lines.forEach((l, i) => {
    const lw = mc.measureText(l).width, y = top0 + i * pitch;
    strips.g.fillRect(cx - lw / 2 - 5, y - 3.5, lw + 10, pitch + 0.5);
    block(sm.g, [l], cx, y, { ...tt, color: '#fff', align: 'center' });
  });
  put(fur, M + C.furCol * COL); put(sub.lines, W - M - C.furCol * COL);
  const busy = busyBehind(out, { x: M, y: top0, w: 2 * COL, h: bh });
  draw(g, tint(sm, C.text));
  snap('text-small', out);
  draw(g, tint(strips, C.strip)); draw(g, tint(sm, C.text));   // the fix arrives after the type (Round 47)
  snap('step-strip-1', out);
  draw(g, tint(tagBox, C.tagBg)); draw(g, tint(green, C.hl)); draw(g, tint(inter(tags, union(tagBox, green)), C.tagInk)); draw(g, tint(xs, C.tagX));
  snap('place-tags', out);
  window.__info = { size: HS.o.size, R, n: comps.length, busy, sub: sub.lines };

  snapLines(tint(head, C.type), R);
  const keep = rectMask({ x: 0, y: 0, w: W, h: H });   // the painting stays smooth; strips, tags and small type stay crisp (a stamp would fill their counters)
  const pr = (gg, k) => {
    printAll(gg, C, { seed: N + 1, wear: 0.15 * k, spread: 0.2 * k, keep: [keep] });
    printHead(gg, head, C.type, C.finish, { bg: C.tones[0], seed: N + 2, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, N + 3);
  snap('final', out);
  return out;
};
