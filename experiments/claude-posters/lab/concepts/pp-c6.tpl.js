// TEST (14 Dec 2026, STYLE Round 87): No. 071 concept 1B re-set in Jubilee Diamond (Off Type) from Ben's library, the way its specimen sets it.
// No. 071 · Concept 1 · "December's / slow rain / of light" · MOVING · EDITORIAL (Round 41: all three sublines).
// Composition: A photographic plate of the night sky from 1885 fills the sheet edge to edge, a deep field pricked with
//   stars, the brightest printed in the pale and the fainter ones in the vivid violet, so most of the sheet is quiet,
//   low-contrast sky. Along the top margin run four small ranged-left columns on one cap line: the furniture and the
//   brief's three sublines, each four lines deep, one to every two grid columns, like the header of an observing log.
//   The headline sits as one interlocked block on the bottom margin, December's / slow rain / of light, in Instrument
//   Serif sentence case, December's edge to edge, tight enough that the descenders drop between the next line's
//   ascenders. The dot of the i in rain is the only lime on the sheet: one grain of light that has just landed.
// Story in one line: the Geminids, one of the year's brightest showers, peak this weekend over the UK, cloud permitting.
// Everyday thing: lying back on a cold December night and catching streaks of light falling slowly across the sky.
// Visual idea (the sky plate + letters that fall in like meteors = December's slow rain of light): the words themselves
//   are the shower; the subline's "grain of space debris burning up" is the tittle of the i.
// Image: image-01, Paul Henry's 1885 photograph of a section of Cygnus (the Met, CC0): a real record of real stars,
//   recognisable at once as the night sky, and a plate that astronomers would have watched for streaks on.
// Headline arrangement: one interlocked block on the bottom margin, ranged left, the sky above left open.
// Type: Instrument Serif sentence case (the serif in sentence case this morning), tight; Inter Tight small type.
// Finish and paper: riso on newsprint: a cheap almanac or club newsletter printed on grey newsprint, the stars as specks.
// Motion (.motion.tpl.js): rest; the letters drop off the bottom edge one by one in a random order, accelerating, each
//   pulling a fine streak of light behind it; a beat of empty sky; then they rain back in from above the top edge, one
//   after another, slanting slightly, decelerating as they near home and landing exactly in place with their streaks
//   burning out behind them; where a letter or streak crosses the small type the small type flips to the ground colour;
//   the lime grain falls last, from highest up, with the longest streak, and lands on the i; a long rest.
// Mood check: hushed and wondrous, a winter night, not a disaster movie; the lime is a wish, not an alarm.
const SETUP = async (C) => {
  const D = 'OTJubilee-DiamondRegular', T = 'OTJubilee-SilverRegular', N = 7111;
  await fonts([`400 100px "${D}"`, `400 16px "${T}"`]);
  const plate = await media('media/2026-12-12/image-01-2160.jpg');
  seed(N);

  // the headline: one interlocked block on the bottom margin, December's edge to edge
  const HS = inkSafe(["December's", 'slow rain', 'of light'], { font: D, weight: 400, size: 280, gap: C.gap ?? 12, minGap: 6, word: 0.15 }, W - 2 * M, { finish: C.finish });
  const headRest = canvas(), R0 = pinInterlock(headRest, HS.lines, ['L', 'L', 'L'], 0, 8);
  // Round 50: a star that touches a letter (headline or small type) is dropped whole, never cut round the type
  const dropTouching = (mask, keep) => {
    const w = mask.width, h = mask.height, d = mask.g.getImageData(0, 0, w, h), a = d.data, kd = keep.g.getImageData(0, 0, w, h).data, seen = new Uint8Array(w * h);
    for (let i = 0; i < w * h; i++) {
      if (seen[i] || a[i * 4 + 3] < 40) continue;
      const st = [i], comp = []; seen[i] = 1; let hit = false;
      while (st.length) { const q = st.pop(); comp.push(q); if (kd[q * 4 + 3] > 20) hit = true; const x = q % w;
        for (const r of [q - 1, q + 1, q - w, q + w]) { if (r < 0 || r >= w * h || seen[r] || a[r * 4 + 3] < 40) continue; if ((r === q - 1 && x === 0) || (r === q + 1 && x === w - 1)) continue; seen[r] = 1; st.push(r); } }
      if (hit) for (const q of comp) a[q * 4 + 3] = 0;
    }
    mask.g.putImageData(d, 0, 0); return mask;
  };
  // the ground: the plate full bleed, stars in two inks
  const ground = canvas(), gg0 = ground.g;
  gg0.fillStyle = C.bg; gg0.fillRect(0, 0, W, H);
  if (CAPTURE) snap('bg', ground);
  const src = boxed(plate, { x: 0, y: 0, w: W, h: H }, { crop: [0.05, 0.04, 0.86, 0.9], fy: 0.5 });
  if (CAPTURE) { const p = canvas(); draw(p.g, ground); draw(p.g, src); snap('place-plate', p); }
  const Lv = levels(src, 0.02, 0.999);
  const tx = { font: T, size: 16, weight: 400, lead: 1.15, color: '#fff' };
  const furn = ['(Daily Poster)', '(No. 071)', '(Saturday 12 December)', '(BBC News)'];
  const subs = C.sublines.map((s) => balance(s, { ...tx, minW: COL * 1.2, maxW: COL * 2 - 24, lines: [4, 4], strict: true }));
  const sm = canvas();
  const blocks = [furn, ...subs.map((s) => s.lines)].map((ls, k) => block(sm.g, ls, M + COL * 2 * k, M, tx));
  const keepOut = alphaThr(blurred(union(sm, headRest), 5), 0.02);
  const dim = dropTouching(lumMask(Lv, pct(Lv, C.pDim), { blur: 0.4 }), keepOut), bright = dropTouching(lumMask(Lv, pct(Lv, C.pBright), { blur: 0.4 }), keepOut);
  if (CAPTURE) { const p = canvas(); draw(p.g, ground); draw(p.g, tint(dim, C.dim)); snap('step-thr-1', p); }
  draw(gg0, tint(dim, C.dim)); draw(gg0, tint(bright, C.star));
  if (CAPTURE) snap('step-thr-2', ground);

  // small type: four columns on the top margin, one cap line, every block four lines (Round 41 editorial, Round 31)
  draw(gg0, tint(sm, C.text));
  if (CAPTURE) snap('text-small', ground);
  printAll(gg0, C, { seed: 7112, wear: 0.16, spread: 0.24 });
  // the printAll above is the real print; ground is reused unchanged on every frame (paper and ink held still)

  // letters as sprites at exactly the positions setOptical drew them (so the still and every frame match)
  const sz = HS.size, f = `400 ${sz}px "${D}"`, xh = (() => { const x = setOptical('x', HS.lines[0].o); return x.base - x.box.y; })();
  const letters = [];
  HS.lines.forEach((ln, li) => {
    const ox = R0[li].x - ln.box.x, oy = R0[li].y - ln.box.y, chars = ln.text.replace(/ /g, '');
    [...chars].forEach((ch, j) => {
      const gx = ox + ln.pad + ln.xs[j], gy = oy + ln.base;
      const mk = (clipFn) => { const c = canvas(sz * 1.4, sz * 1.7); c.g.font = f; c.g.fillStyle = '#fff'; c.g.save(); if (clipFn) clipFn(c.g); c.g.fillText(ch, sz * 0.2, sz * 1.2); c.g.restore(); return c; };
      const at = { x: gx - sz * 0.2, y: gy - sz * 1.2 };
      if (li === 1 && ch === 'i') {   // the i of rain: stem and tittle apart, the tittle in lime
        const cutY = sz * 1.2 - xh * 1.08;
        letters.push({ c: mk((g) => { g.beginPath(); g.rect(0, cutY, sz * 2, sz * 2); g.clip(); }), ...at, dot: false });
        letters.push({ c: mk((g) => { g.beginPath(); g.rect(0, 0, sz * 2, cutY); g.clip(); }), ...at, dot: true });
      } else letters.push({ c: mk(), ...at, dot: false });
    });
  });
  // the order they fall out and rain back in: shuffled (rain, not typing); the tittle always last in
  const order = (s) => { seed(s); const a = letters.map((_, i) => i).filter((i) => !letters[i].dot).sort(() => rand() - 0.5); return a; };
  const outOrder = order(91), inOrder = order(37), nL = letters.length - 1;
  const SLANT = -0.22;   // they come in from a little up and to the left
  const posAt = (t, i) => {
    const L = letters[i];
    if (L.dot) {   // the lime grain: from far above, last, a longer fall
      const pOut = seg(t, 0.40, 0.50, ease.inExpo), pIn = seg(t, 0.70, 0.94, (x) => 1 - Math.pow(1 - x, 3));
      if (t < 0.6) return { dy: pOut * (H + 200 - L.y), dx: pOut * (H + 200 - L.y) * -SLANT * 0.5, vis: pOut < 1 };
      const d = (L.y + sz * 2.2) * 1.4; return { dy: -(1 - pIn) * d, dx: (1 - pIn) * d * SLANT, vis: pIn > 0 };
    }
    const ko = outOrder.indexOf(i), ki = inOrder.indexOf(i);
    const pOut = seg(t, 0.28 + ko * (0.12 / nL), 0.40 + ko * (0.12 / nL), ease.inExpo);
    const pIn = seg(t, 0.52 + ki * (0.16 / nL), 0.74 + ki * (0.16 / nL), (x) => 1 - Math.pow(1 - x, 3));
    if (t < 0.5) { const d = H + 120 - L.y; return { dy: pOut * d, dx: pOut * d * -SLANT * 0.5, vis: pOut < 1 }; }
    const d = L.y + sz * 1.9; return { dy: -(1 - pIn) * d, dx: (1 - pIn) * d * SLANT, vis: pIn > 0 };
  };

  return async (t) => {
    seed(N);
    const out = canvas(), g = out.g;
    draw(g, ground);
    const head = canvas(), dotM = canvas(), trails = canvas();
    // draw every visible letter at its place, and a fine streak behind each moving one (length grows with speed)
    const hg = head.g, dg = dotM.g, tg = trails.g;
    letters.forEach((L, i) => {
      const p = posAt(t, i); if (!p.vis) return;
      const q = posAt(Math.max(0, t - 1 / 48), i), vx = p.dx - q.dx, vy = p.dy - q.dy, sp = Math.hypot(vx, vy);
      (L.dot ? dg : hg).drawImage(L.c, L.x + p.dx, L.y + p.dy, L.c.width / K, L.c.height / K);
      if (sp > 2) {
        const len = Math.min(L.dot ? 760 : 460, sp * 1.7), ux = vx / sp, uy = vy / sp;
        const cx = L.x + p.dx + sz * 0.2 + sz * 0.22, cy = L.y + p.dy + sz * 1.2 - xh * (L.dot ? 1.3 : 0.9);
        const gr = tg.createLinearGradient(cx, cy, cx - ux * len, cy - uy * len);
        gr.addColorStop(0, hexA(L.dot ? C.hl : C.tail, 0.95)); gr.addColorStop(1, hexA(L.dot ? C.hl : C.tail, 0));
        tg.strokeStyle = gr; tg.lineWidth = L.dot ? 4 : 2.5; tg.lineCap = 'round';
        tg.beginPath(); tg.moveTo(cx, cy); tg.lineTo(cx - ux * len, cy - uy * len); tg.stroke();
      }
    });
    draw(g, trails);
    // where anything moving crosses the small type, the small type flips to the ground colour so it still reads
    const flip = inter(sm, union(alphaThr(trails, 0.2), head, dotM));
    snapLines(tint(head, C.type), R0);
    const pr = (gg, k) => {
      printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: 7113, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
      printHead(gg, dotM, C.hl, C.finish, { bg: C.bg, seed: 7114, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
    };
    inkTrials(out, pr);
    pr(g, 1);
    draw(g, tint(flip, C.bg));
    snap('printed', out);
    stock(g, C.stock, 7115);
    snap('final', out);
    window.__info = { size: HS.size, R0, blocks, subs: subs.map((s) => s.lines) };
    return out;
  };
};
window.POSTER = async () => (await SETUP(__CW__))(0);
