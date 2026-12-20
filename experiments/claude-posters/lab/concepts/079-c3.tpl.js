// No. 079 · Concept 3 · "Closest moon / in eight years" · MOVING · EDITORIAL (Round 41: all three sublines) · Gloock
// Composition: A pale grey sheet, like an almanac plate. Across its lower two thirds runs one fine dark hairline, a wide
//   ellipse: the moon's orbit, drawn out of true so its lopsidedness shows. Near its right-hand end sits the Earth, a
//   small blue dot, the one spot of the highlight; and right beside it, at the near end of the orbit, the moon itself,
//   an 1871 photograph printed in white ink on the grey, so it is the brightest thing on the sheet. The headline is one
//   centred block on the top margin in Gloock, sentence case, tight: Closest moon / in eight years, in the day's orange.
//   Along the bottom margin, four small centred columns, one to every two grid columns, all four lines deep on one
//   baseline: the furniture and the brief's three sublines, like the notes under a diagram in an old astronomy book.
// Story in one line: the year's last full moon, a cold supermoon, rises just before Christmas Eve, closer than at any
//   time in eight years, so it will look larger and brighter.
// Everyday thing: the textbook diagram of the moon going round the Earth; the full moon looking bigger some nights.
// Visual idea (the orbit + the moon at its nearest point = the closest moon in eight years): the poster shows why, not
//   just that: the moon at perigee, right by the Earth, and drawn a little larger there than at the far end.
// Image: image-05, Lewis Rutherfurd's 1871 photograph of the full moon (the Met, CC0), the left disc of the stereo pair:
//   one of the first sharp photographs of it. Thresholded in two colours, white ink for the lit surface, the grey paper
//   for the seas; a round subject, so its own edge is the circle.
// Type: Gloock (the brief's display face; its round-bellied, high-contrast serif "looks like a moon"), sentence case,
//   tight leading and tracking: the serif in sentence case this morning. Schibsted Grotesk small type (the brief's pair).
// Finish and paper: foil-colour on board: the headline in an orange foil on a thick grey board, nothing printed under it
//   (Round 94), the diagram and columns in crisp ink.
// Headline arrangement: one centred block on the top margin, the diagram hanging below it; centred because the orbit is
//   centred (Round 59), the four columns centred on their own columns too.
// Motion (.motion.tpl.js): rest at perigee; the moon sets off round the orbit, quick near the Earth and slowing as it
//   swings out to the far end (Kepler's second law, the real way an orbit runs), shrinking a little with distance; it
//   hangs at the far end, then falls back towards the Earth, speeding up, growing, and eases to a stop exactly at the
//   near end; the Earth's blue dot answers it the whole way round, drawn out a touch towards the moon (the tide), most
//   when the moon is closest; the orbit line runs behind the moon; a long rest.
// Mood check: clear and curious, a lesson in the sky; the grey paper and white moon keep it cold and bright.
const SETUP = async (C) => {
  const D = 'Gloock', T = 'Schibsted Grotesk', N = 7931;
  await fonts([`400 100px "${D}"`, `${C.textWeight ?? 400} 16px "${T}"`]);
  const ph = await media('media/2026-12-20/image-05-2160.jpg');
  seed(N);

  // the orbit: an ellipse centred on the sheet's centre line, the Earth at its right-hand focus
  // Ben, 20 Dec: every circle sized and placed on the grid. The orbit's bounding box runs from column line 1 to 7 and
  // from row line 3 to the half-row 6.5 (C.orbit = [col0, col1, row0, row1]); the moon at perigee is two columns wide,
  // centred on column line 7, so its edges sit on column 6 and the right margin; the Earth on the orbit's centre line
  const [oc0, oc1, or0, or1] = C.orbit, ox0 = M + oc0 * COL, ox1 = M + oc1 * COL, oy0 = M + or0 * ROW, oy1 = M + or1 * ROW;
  C = { ...C, a: (ox1 - ox0) / 2, b: (oy1 - oy0) / 2, orbitY: (oy0 + oy1) / 2, moonR: C.moonCols * COL / 2 };
  // the Earth must sit at the focus, so the focus is put on a column line (C.earthCol) and the height follows from it,
  // within 4 px of the row lines; the orbit's centre line is a row line, so the Earth and the moon sit on it too
  if (C.earthCol != null) { const cc = M + C.earthCol * COL - (ox0 + ox1) / 2; C.b = Math.sqrt(C.a * C.a - cc * cc); console.log(`orbit: b ${C.b.toFixed(1)} against the rows' ${((oy1 - oy0) / 2).toFixed(1)}`); }
  const O = { cx: (ox0 + ox1) / 2, cy: C.orbitY, a: C.a, b: C.b }; O.c = Math.sqrt(O.a * O.a - O.b * O.b); O.e = O.c / O.a;
  const earth = { x: O.cx + O.c, y: O.cy, r: C.earthR };
  const posAt = (u) => {   // u: fraction of an orbit from perigee (mean anomaly), solved for the true position
    const Mn = 2 * Math.PI * u; let E = Mn; for (let k = 0; k < 12; k++) E = E - (E - O.e * Math.sin(E) - Mn) / (1 - O.e * Math.cos(E));
    const x = O.cx + O.a * Math.cos(E), y = O.cy - O.b * Math.sin(E), d = O.circle ? Math.hypot(x - earth.x, y - earth.y) : O.a * (1 - O.e * Math.cos(E));
    return { x, y, d };
  };
  let dMin = O.a - O.c, dMax = O.a + O.c;
  const rOf = (d) => C.moonR * (1 - (1 - 1 / C.ratio) * (d - dMin) / (dMax - dMin));   // the real ratio: about 14% larger at perigee

  // the moon: Rutherfurd's left disc (centre 651.5, 535, radius 307 in the 2160 px file), white ink where it is lit;
  // built once at its largest, drawn smaller as a rigid piece
  const big = canvas(); const Rb = C.moonR, bx = W / 2, by = H / 2;
  { const s = Rb / 307, g = big.g; g.save(); g.beginPath(); g.arc(bx, by, Rb, 0, Math.PI * 2); g.clip(); g.imageSmoothingQuality = 'high';
    g.drawImage(ph, bx - 651.5 * s, by - 535 * s, ph.width * s, ph.height * s); g.restore(); }
  const inkB = inter(lumMask(big, C.thr, { blur: 0.5 }), circleMask(bx, by, Rb - 1));
  const moonAt = (p) => { const r = rOf(p.d), s = r / Rb, c = canvas(); c.g.save(); c.g.translate(p.x, p.y); c.g.scale(s, s); c.g.translate(-bx, -by); draw(c.g, inkB); c.g.restore(); return { m: alphaThr(c, 0.5), disc: circleMask(p.x, p.y, r + 3), r }; };

  // the headline: one centred block on the top margin, interlocked
  const HS = inkSafe(['Closest moon', 'in eight years'], { font: D, weight: 400, size: 160, gap: C.gap ?? 16, minGap: 6, word: 0.24 }, W - 2 * M, { finish: C.finish });
  const head = canvas(), R = pinInterlock(head, HS.lines, ['C', 'C'], 2, 8);

  // the four columns on the bottom margin: furniture and the three sublines, each centred on its two grid columns
  const tx = { font: T, size: 16, weight: C.textWeight ?? 400, lead: 1.15 };   // Ben, 20 Dec: heavier small type reads better on the textured board
  const furn = ['(Daily Poster)', '(No. 079)', '(Sunday 20 December)', '(The Guardian)'];
  const subs = C.sublines.map((s) => balance(s, { ...tx, minW: 140, maxW: COL * 2 - 28, lines: [4, 4], strict: true }));
  const sm = canvas();
  const blocks = [furn, ...subs.map((s) => s.lines)].map((ls, k) => block(sm.g, ls, M + COL * (2 * k + 1), H - M, { ...tx, align: 'center', anchor: 'bottom' }));

  // Ben, 20 Dec (on the archive page): "should be all circles ... also needs to be centred between headlines and
  // sublines". C.circle: the orbit is a true circle, six columns wide as before; the Earth stays off its centre, on
  // column C.earthCol (the real orbit is close to a circle with the Earth a little off-centre, which is what makes one
  // full moon nearer than another); the circle centred vertically between the headline's ink (descenders included)
  // and the columns' first caps; the Earth a plain dot
  if (C.circle) {
    const top = Math.max(...R.map((r) => r.y + r.h)), bot = Math.min(...blocks.map((b) => b.y));
    O.b = O.a; O.cy = (top + bot) / 2; O.c = M + C.earthCol * COL - O.cx; O.e = O.c / O.a; O.circle = true;
    earth.x = O.cx + O.c; earth.y = O.cy; dMin = O.a - O.c; dMax = O.a + O.c;
    console.log(`orbit circle: r ${O.a.toFixed(1)}, centre y ${O.cy.toFixed(1)}, gaps ${(O.cy - O.a - top).toFixed(1)} / ${(bot - O.cy - O.a).toFixed(1)}`);
  }
  const orbitLine = canvas(); { const g = orbitLine.g; g.strokeStyle = '#fff'; g.lineWidth = C.line; g.beginPath(); g.ellipse(O.cx, O.cy, O.a, O.b, 0, 0, Math.PI * 2); g.stroke(); }
  const earthAt = (p) => {   // the Earth drawn out a touch towards the moon: the tide, strongest at perigee
    const c = canvas(), g = c.g, ang = Math.atan2(p.y - earth.y, p.x - earth.x), k = 1 + C.tide * Math.pow(dMin / p.d, 3);
    g.fillStyle = '#fff'; g.save(); g.translate(earth.x, earth.y); g.rotate(ang); g.beginPath(); g.ellipse(0, 0, earth.r * k, earth.r / Math.sqrt(k), 0, 0, Math.PI * 2); g.fill(); g.restore(); return c;
  };

  // the timeline (4 s): rest at perigee, once round the orbit (eased in and out, Kepler in between), rest
  const uOf = (t) => seg(t, 0.14, 0.9, ease.inOutCubic);

  return async (t) => {
    seed(N);
    const p = posAt(uOf(t) % 1), mo = moonAt(p);
    const out = canvas(), g = out.g;
    g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
    snap('bg', out);
    // Ben, 20 Dec: the orbit is drawn as one whole ellipse, and the moon laid over it covers the line (its disc in the
    // ground colour first, so the line doesn't show through the seas); never a pre-cut ellipse
    draw(g, tint(orbitLine, C.line_c));
    snap('shape-orbit', out);
    draw(g, tint(earthAt(p), C.hl));
    snap('place-earth', out);
    if (CAPTURE) { const q = canvas(); draw(q.g, out); const ph2 = canvas(); ph2.g.save(); ph2.g.translate(p.x - bx, p.y - by); draw(ph2.g, big); ph2.g.restore(); draw(q.g, ph2); snap('place-moon', q); }
    draw(g, tint(circleMask(p.x, p.y, mo.r - 0.5), C.bg));
    draw(g, tint(mo.m, C.moon));
    snap('step-thr-1', out);
    draw(g, tint(sm, C.text));
    snap('text-small', out);
    snapLines(tint(head, C.type), R);
    const pr = (gg, k) => {
      printAll(gg, C, { seed: 7932, wear: 0.3 * k, spread: Math.min(0.85, 0.5 * k) });
      const ink = { wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) };
      printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: 7933, ...ink, light: C.light ?? 0.5 });
    };
    inkTrials(out, pr);
    pr(g, 1);
    snap('printed', out);
    stock(g, C.stock, 7934);
    snap('final', out);
    window.__info = { size: HS.size, gap: HS.o.gap, R, blocks, subs: subs.map((s) => s.lines), moon: p, r: mo.r };
    return out;
  };
};
window.POSTER = async () => (await SETUP(__CW__))(0);
