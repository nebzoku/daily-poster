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
// Motion (.motion.tpl.js; reworked Ben 5 Dec, Round 59: more dynamic, eased, overlapping): rest; the squeeze comes
//   from the outside in, PRESSURE and STAR first, MADE and THIS a beat later, the shorter lines also pushed in sideways
//   from their margin (staggered, accelerating and settling), while the crystal under them turns a little, swells and packs
//   denser, its two green plates slipping out of register with the speed; at the tightest moment the blue glint
//   flares (the star made) and dies back; then the release springs out from the inside first, a touch past the
//   stretch and settling (the small type riding with MADE, flipping colour over the crystal).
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

  // the timeline (a 4 s loop). k: 0 for the outer lines (PRESSURE, STAR), 1 for the inner ones (MADE, THIS)
  const K_ = [0, 1, 1, 0];
  const inV = (t, i) => seg(t, 0.28 + K_[i] * 0.06, 0.5 + K_[i] * 0.06, ease.inOutExpo);          // vertical squeeze
  const inH = (t, i) => seg(t, 0.31 + K_[i] * 0.06, 0.53 + K_[i] * 0.06, ease.inOutExpo);         // the sideways push, a beat behind
  const outV = (t, i) => seg(t, 0.68 + (1 - K_[i]) * 0.05, 0.86 + (1 - K_[i]) * 0.05, (x) => ease.outBack(x, 0.9));   // release, inner first, a touch past
  const lineU = (t, i) => inV(t, i) * (1 - outV(t, i)), lineH = (t, i) => inH(t, i) * (1 - outV(t, i));
  const rockU = (t) => seg(t, 0.3, 0.58, ease.inOutCubic) * (1 - seg(t, 0.7, 0.92, ease.inOutCubic));
  const flare = (t) => seg(t, 0.56, 0.64, ease.outBack) * (1 - seg(t, 0.66, 0.76, ease.inOutCubic));

  return async (t) => {
    seed(N);
    const p = rockU(t), p2 = rockU(Math.max(0, t - 1 / 48)), z = 1 + 0.12 * p, rot = -0.05 * p;
    const A = p > 0.001 ? thr(z, 0.05 * p, rot) : A0;
    const slip = (p - p2) * 260;   // the mid plate slips out of register with the crystal's speed
    const gx = cx + (gp[0] - cx) * z, gy = cy + (gp[1] - cy) * z, gr = 22 * z + 52 * flare(t);
    const glint = inter(lumMask(A.Lv, 0.9 - 0.25 * flare(t), { blur: 0.6 }), circleMask(gx, gy, gr));
    const art = union(A.mid, A.hi), mass = alphaThr(blurred(art, 14), 0.45);   // the letters flip over the crystal's mass, not every facet
    const out = canvas(), g = out.g;
    g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
    snap('bg', out);
    if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, photo(1)); snap('place-crystal', p); const q = canvas(); draw(q.g, out); const gr = canvas(); draw(gr.g, A.Lv); gr.g.globalCompositeOperation = 'saturation'; gr.g.fillStyle = '#000'; gr.g.fillRect(0, 0, W, H); draw(q.g, gr); snap('step-thr-1', q); }
    g.save(); g.translate(slip, -slip * 0.4); draw(g, tint(A.mid, C.artMid)); g.restore(); draw(g, tint(cut(A.hi, glint), C.artHi));
    snap('step-thr-2', out);
    draw(g, tint(inter(glint, art), C.hl));
    snap('place-glint', out);
    const B = rest.map((r, i) => r + (tight[i] - r) * lineU(t, i));
    const head = canvas(), R = L.map((q, i) => put(head, q, i, B[i], [0, 1, 1, 1][i] * COL * 0.7 * lineH(t, i)));   // PRESSURE runs edge to edge: it only squeezes down
    const sm = small(B[1] - rest[1]);   // it travels with MADE; wherever it passes over the crystal it flips colour
    draw(g, tint(cut(sm, mass), C.text)); draw(g, tint(inter(sm, mass), C.cross));
    snap('text-small', out);
    const onArt = inter(head, mass), off = cut(head, mass);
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
