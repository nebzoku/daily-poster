// No. 064 · Concept 1 · "PRESSURE / MADE / THIS / STAR" · MOVING (style day 3).
// Story in one line: the Botswana Star, a 1,098-carat diamond made by heat and pressure deep in the mantle, goes on a
//   world tour before it is cut up and auctioned.
// Everyday thing: a raw crystal catching the light; the feeling of something squeezed.
// Visual idea (pressure + carbon = a star): the four words are the pressure. At rest they are stretched from the top
//   margin to the bottom margin round a rough green crystal; in motion they press in on it, line by line, into one
//   tight block, while the crystal under them packs denser and brighter, then they let go. Where a letter crosses the
//   crystal it flips colour, so type and stone are one picture. One glint of the crystal in the blue highlight: the
//   star in it.
// Image: design-05 (USGS, a rough green crystal cluster on black): an uncut stone, exactly what the Botswana Star is
//   now, with facets that survive a two-level threshold. Its black ground is the clean space (Round 41).
// Headline arrangement: the stretched one word per line (Round 46), alternating left and right, PRESSURE edge to edge,
//   first cap on the top margin, STAR's ink on the bottom margin. Furniture and subline in the gap beside MADE.
// Type: The Neue Black, all caps (the brief's display face), tight; Crimson Text small type.
// Finish and paper: stamp on rough: a heavy, pressed impression on a toothy sheet; the whole sheet stamped.
// Motion (.motion.tpl.js; second rework, Ben 5 Dec, Round 60: the move tells the headline, no faked movement of a
//   still photo): the pressure is added in three presses. Each press closes the leading another notch (outer lines
//   first, the short lines also pushed in from their margins), hard and settling; by the third the lines are tighter
//   than solid and press into each other, the overlaps flipping colour. It holds there under strain (a slight tremble,
//   the blue glint sparking) for over a second, then springs open, inner lines first, a touch past the stretch and
//   settling. The crystal photo holds still: only the type and the spark move.
// Mood check: dense, forceful, then a breath out; bright green on deep green reads precious, not menacing.
const SETUP = async (C) => {
  const D = 'The Neue Black', T = 'Crimson Text', N = 6401;
  await fonts([`400 100px "${D}"`, `400 16px "${T}"`]);
  const rock = await media('media/2026-12-05/design-05-2160.jpg');
  seed(N);
  const words = ['PRESSURE', 'MADE', 'THIS', 'STAR'], sides = ['L', 'R', 'L', 'R'];
  const HS = inkSafe(words, { font: D, weight: 400, size: 240, gap: 16, minGap: 8, word: 0.2 }, W - 2 * M, { finish: C.finish });
  const L = HS.lines, n = L.length, base = (t) => t.base - t.box.y;
  const capH = (() => { const t = setOptical('H', HS.o); return base(t); })();
  const b0 = M + base(L[0]), bN = H - M - (L[n - 1].box.h - base(L[n - 1]));
  const rest = L.map((_, i) => b0 + (bN - b0) * i / (n - 1));
  const pitch = capH * 1.1, top = H / 2 - (capH + (n - 1) * pitch) / 2;
  const tight = L.map((_, i) => top + capH + i * pitch);
  const put = (dst, t, i, b, dx = 0) => place(dst, t, { ...(sides[i] === 'R' ? { right: W - M - dx } : { left: M + dx }), top: b - base(t) });

  // small type in the gap left of MADE (furniture on the left margin, the subline from the column-2 line), its first cap on MADE's cap line; it moves with MADE
  const R0 = (() => { const c = canvas(); return L.map((t, i) => put(c, t, i, rest[i])); })();
  const tx = { font: T, size: 16, weight: 400, color: '#fff' };
  const fur = ['(Daily Poster)', '(No. 064)', '(Saturday 5 December)', '(BBC News)'];
  const small = (dy) => {
    const c = canvas(), y = R0[1].y + dy;
    block(c.g, fur, M, y, tx);
    block(c.g, SUB.lines, M + COL * 2, y, tx);
    return c;
  };
  const SUB = balance('Formed deep in the mantle, a gem of rare size will soon be cut into smaller stones.', { ...tx, minW: 120, maxW: COL * 2 - 24, lines: [4, 4], strict: true });

  // the crystal: the whole photo across the middle, bleeding off both sides
  const iw = W * 1.75, ih = iw * rock.height / rock.width, cx = W / 2, cy = H * 0.6;
  // the photo's reflection under the stone is left out: faded to black from 68% to 78% down the photo, so the
  // threshold finds the stone's own ragged base
  const photo = (z, rot = 0) => { const c = canvas(), y0 = cy - ih * z / 2;
    c.g.save(); c.g.translate(cx, cy); c.g.rotate(rot); c.g.translate(-cx, -cy);
    c.g.drawImage(rock, cx - iw * z / 2 - W * 0.02, y0, iw * z, ih * z);
    const gr = c.g.createLinearGradient(0, y0 + ih * z * 0.68, 0, y0 + ih * z * 0.78); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,1)');
    c.g.fillStyle = gr; c.g.fillRect(-W, 0, 3 * W, 2 * H); c.g.restore(); return c; };
  const thr = (z, d, rot = 0) => {
    const Lv = levels(photo(z, rot), 0.02, 0.995);
    const mid = lumMask(Lv, C.t1 - d, { blur: 2.4 }), hi = lumMask(Lv, C.t2 - d, { blur: 1.6 });
    return { Lv, mid: cut(mid, hi), hi };
  };
  // the glint: the brightest spot of the crystal at rest, cut on the threshold's own edge
  const A0 = thr(1, 0);
  const gp = (() => { const d = A0.Lv.getContext('2d').getImageData(0, 0, A0.Lv.width, A0.Lv.height).data, w = A0.Lv.width; let best = -1, bx = 0, by = 0;
    for (let y = Math.round(H * 0.42 * K); y < Math.round(H * 0.58 * K); y += 2) for (let x = Math.round(W * 0.42 * K); x < Math.round(W * 0.8 * K); x += 2) { const i = (y * w + x) * 4, l = d[i] + d[i + 1] + d[i + 2]; if (l > best) { best = l; bx = x; by = y; } }
    return [bx / K, by / K]; })();

  // the timeline (a 4 s loop): three presses, a long hold, the release. P is the baseline pitch: the stretch at rest,
  // then three notches tighter, the last tighter than the cap height so the lines press into each other
  const P0 = (bN - b0) / (n - 1), mid = (b0 + bN) / 2, notch = [P0, capH * 1.32, capH * 1.06, capH * 0.86];
  const K_ = [0, 1, 1, 0], press = (t, k, d) => seg(t, [0.14, 0.27, 0.4][k] + d, [0.22, 0.35, 0.48][k] + d, (x) => ease.outBack(x, 1.2));
  const pitchOf = (t, i) => {
    const d = K_[i] * 0.025; let P = notch[0];
    for (let k = 0; k < 3; k++) P += (notch[k + 1] - notch[k]) * press(t, k, d);
    const r = seg(t, 0.8 + (1 - K_[i]) * 0.03, 0.95 + (1 - K_[i]) * 0.03, (x) => ease.outBack(x, 0.9));   // the release, inner lines first
    return P + (P0 - P) * r;
  };
  const sq = (P) => clamp((P0 - P) / (P0 - notch[3]));   // 0 at rest, 1 fully pressed
  const hold = (t) => seg(t, 0.46, 0.52, ease.outExpo) * (1 - seg(t, 0.78, 0.82, ease.inOutCubic));
  const spark = (t) => seg(t, 0.5, 0.56, ease.outBack) * (1 - seg(t, 0.72, 0.8, ease.inOutCubic));

  return async (t) => {
    seed(N);
    const A = A0;   // the photo holds still (Round 60)
    const gr = 22 + 34 * spark(t);
    const glint = inter(lumMask(A.Lv, 0.9 - 0.2 * spark(t), { blur: 0.6 }), circleMask(gp[0], gp[1], gr));
    const art = union(A.mid, A.hi), mass = alphaThr(blurred(art, 14), 0.45);   // the letters flip over the crystal's mass, not every facet
    const out = canvas(), g = out.g;
    g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
    snap('bg', out);
    if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, photo(1)); snap('place-crystal', p); const q = canvas(); draw(q.g, out); const gr = canvas(); draw(gr.g, A.Lv); gr.g.globalCompositeOperation = 'saturation'; gr.g.fillStyle = '#000'; gr.g.fillRect(0, 0, W, H); draw(q.g, gr); snap('step-thr-1', q); }
    draw(g, tint(A.mid, C.artMid)); draw(g, tint(cut(A.hi, glint), C.artHi));
    snap('step-thr-2', out);
    draw(g, tint(inter(glint, art), C.hl));
    snap('place-glint', out);
    const tremble = (i) => Math.sin(t * 48 * 2.3 + i * 1.7) * 2 * hold(t);   // strain: a 2 px shiver while held
    const B = L.map((_, i) => mid + (i - (n - 1) / 2) * pitchOf(t, i) + tremble(i));
    const lines = L.map((q, i) => { const c = canvas(); return { c, r: put(c, q, i, B[i], [0, 1, 1, 1][i] * COL * 0.7 * sq(pitchOf(t, i))) }; });   // PRESSURE runs edge to edge: it only moves down
    const head = union(...lines.map((l) => l.c)), R = lines.map((l) => l.r);
    const crush = union(...lines.slice(1).map((l, i) => inter(l.c, lines[i].c)));   // where pressed lines overlap
    const sm = small(B[1] - rest[1]);   // it rides with MADE; over the crystal or the type it flips colour
    const flip = union(mass, head);
    draw(g, tint(cut(sm, flip), C.text)); draw(g, tint(inter(sm, flip), C.cross));
    snap('text-small', out);
    const onArt = union(inter(cut(head, crush), mass), cut(crush, mass)), off = union(cut(cut(head, crush), mass), inter(crush, mass));   // the overlaps print the other way round
    snapLines(union(tint(off, C.type), tint(onArt, C.cross)), R);
    const pr = (gg, kk) => {
      printAll(gg, C, { seed: 641, wear: 0.3 * kk, spread: Math.min(0.85, 0.45 * kk) });
      printHead(gg, off, C.type, C.finish, { bg: C.bg, seed: 64 });
      printHead(gg, onArt, C.cross, C.finish, { bg: C.artHi, seed: 65 });
    };
    inkTrials(out, pr);
    pr(g, 1);
    snap('printed', out);
    stock(g, C.stock, 641);
    snap('final', out);
    return out;
  };
};
window.POSTER = async () => (await SETUP(__CW__))(0);
