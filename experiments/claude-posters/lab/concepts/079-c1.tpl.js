// No. 079 · Concept 1 · "The moon / draws near" · MOVING · PP Mori Black, sentence case
// grid: 32
// Composition: A full moon fills the middle of an off-white sheet, nearly margin to margin: Claude Mellan's 1635
//   engraving of it, printed as line work in the day's orange, the dark seas dense with hatching and the bright uplands
//   left almost bare, so the disc reads as a lit ball made of nothing but engraved lines, its edge only where the lines
//   stop. The headline's four words are pushed into the four corners in PP Mori Black, sentence case: The and moon on
//   the top margin, draws and near on the bottom margin, each word hard against its corner, the moon held in the space
//   between them. Under The, on a 32-grid row, the furniture; under moon, the first subline, ranged left on its column
//   line, the same four lines deep. The paper round the moon's shoulders stays open. One blue asterisk ends the
//   furniture, the only spot of the highlight.
// Story in one line: the year's last full moon, a cold supermoon, rises just before Christmas Eve, closer than at any
//   time in eight years, so it will look larger and brighter.
// Everyday thing: looking up at a big full moon over the rooftops on a cold December night.
// Visual idea (the moon + four words pulled towards it = the moon draws near): the words sit in the far corners, and in
//   the moving version they are pulled in towards the moon as it swells, the way it seems to come closer; the space
//   between the words is the distance.
// Image: image-09, Claude Mellan's engraving of the full moon (1635, the Met, CC0): the first true map of a full moon,
//   a famous object of looking-closely, and its hatching gives two clean inks (the line work and the paper) with no
//   third tone. A round subject, so the circle is the moon's own edge.
// Type: PP Mori Black (Pangram Pangram; type-specimens.md, 20 Dec: the specimen marks Black, Extrabold, Regular and Thin
//   Italic, taglines in sentence case, no Text cut), so the headline is Black in sentence case, tight; the small type
//   in Mori Regular (one family, as its specimen shows it working at text sizes).
// Finish and paper: screen on uncoated: a flat, slightly heavy screen ink on an uncoated sheet, like a gig poster.
// MOODBOARD: digest 2026-w51, Motion, "Layers on a wave" (The Atlantic Festival): layers drifting in a staggered
//   parallax, each a beat behind the one above. Taken: the stagger, each word a beat behind the one before. Changed:
//   no layered archive montage, the drift is the four headline words travelling in towards the moon and home again;
//   the layout on the 32 x 32 grid (small type on 32-grid rows and columns).
// Headline arrangement: words pushed into the four corners (Round 33).
// Motion (.motion.tpl.js): rest; the moon swells a touch (it draws near, a rigid piece scaling towards us); the four
//   words follow it in, one a beat behind the other (The, moon, draws, near), eased out so they glide and slow, until
//   they overlap the disc and flip to the paper where they cross its ink; a held beat with everything gathered close
//   (the story's peak); then they drift home in the reverse order, landing exactly in their corners with no overshoot,
//   as the moon settles back; the small type flips wherever a word crosses it; a long rest.
// Mood check: calm wonder on a winter night; orange on off-white keeps it warm, not eerie.
const SETUP = async (C) => {
  const D = 'PPMori-Black', T = 'PPMori-Regular', N = 7911;
  await fonts([`400 100px "${D}"`, `400 16px "${T}"`]);
  const eng = await media('media/2026-12-20/image-09-2160.jpg');
  seed(N);

  // the moon: Mellan's disc (centre 1098, 1185, radius 1005 in the 2160 px file) drawn on the sheet's centre, the ink
  // where the engraving is dark, clipped to the disc; built once at its largest so the swell is a rigid scale
  const R0 = C.moonR, cx0 = W / 2, cy0 = H / 2 + (C.moonDy ?? 0);
  const disc = canvas(); { const s = R0 / 1005, g = disc.g; g.save(); g.beginPath(); g.arc(cx0, cy0, R0, 0, Math.PI * 2); g.clip();
    g.imageSmoothingQuality = 'high'; g.drawImage(eng, cx0 - 1098 * s, cy0 - 1185 * s, eng.width * s, eng.height * s); g.restore(); }
  const moonInk = inter(lumMask(disc, 1 - C.thr, { invert: true, blur: 0.5 }), circleMask(cx0, cy0, R0 - 1));
  const moonAt = (sc) => { if (sc === 1) return moonInk; const c = canvas(); c.g.save(); c.g.translate(cx0, cy0); c.g.scale(sc, sc); c.g.translate(-cx0, -cy0); draw(c.g, moonInk); c.g.restore(); return alphaThr(c, 0.5); };   // binary again after scaling: a resampled edge's
  // in-between tones snapped to the orange type colour in printAll and showed as orange specks in the moon (Ben, 20 Dec)

  // the headline: two lines at one size, the widest edge to edge; each word then pushed into its corner
  const HS = inkSafe(['The moon', 'draws near'], { font: D, weight: 400, size: 200, gap: C.gap ?? 22, minGap: 10, word: 0.3 }, W - 2 * M, { finish: C.finish });
  const o = HS.lines[0].o, words = ['The', 'moon', 'draws', 'near'].map((w) => setOptical(w, o));
  const base = (t) => t.base - t.box.y, capH = (() => { const h = setOptical('H', o); return h.base - h.box.y; })();
  const desc = Math.max(...words.slice(2).map((t) => t.box.h - base(t)));
  const bTop = M + capH, bBot = H - M - desc;
  const homes = words.map((t, i) => { const r = canvas(); const a = i % 2 ? { right: W - M } : { left: M }; return place(r, t, { ...a, top: (i < 2 ? bTop : bBot) - base(t) }); });
  const headAt = (d) => { const h = canvas(); const R = words.map((t, i) => place(h, t, { left: homes[i].x + d[i][0], top: homes[i].y + d[i][1] })); return { h, R }; };

  // small type on the 32 grid: the furniture under The (column 0), the first subline under moon (its block's left edge
  // on a 32-grid column), both first caps on the same 32-grid row, four lines each
  const tx = { font: T, size: 16, weight: 400, lead: 1.15 };
  const furn = ['(Daily Poster)', '(No. 079)', '(Sunday 20 December)', '(The Guardian)'];
  const sub = balance(C.sublines[0], { ...tx, minW: 120, maxW: 300, lines: [4, 4], strict: true });
  const yS = g32(0, C.smallRow).y, xS = g32(C.subCol, 0).x;
  const sm = canvas();
  const fb = block(sm.g, furn, M, yS, tx), sb = block(sm.g, sub.lines, xS, yS, tx);
  // the one blue: an asterisk after the furniture's last line, on its baseline
  const ast = canvas(); { const g = ast.g; g.font = `400 16px "${T}"`; g.letterSpacing = '-0.32px'; const lw = g.measureText(furn[3]).width; asterisk(g, M + lw + 12, fb.y + fb.h - 5.5, 5.5, '#fff'); }

  // the timeline (4 s): rest; the moon swells and the words follow it in, each a beat behind; a held beat; back home in
  // the reverse order; rest
  const inOf = (t, i) => stagger(t, i, 0.14, 0.36, 0.04, ease.outExpo), outOf = (t, i) => stagger(t, 3 - i, 0.52, 0.74, 0.04, ease.inOutCubic);
  const amt = (t, i) => inOf(t, i) * (1 - outOf(t, i));
  const pull = homes.map((r) => [(cx0 - (r.x + r.w / 2)) * C.pullX, (cy0 - (r.y + r.h / 2)) * C.pullY]);
  const swell = (t) => 1 + (C.swell - 1) * seg(t, 0.12, 0.4, ease.inOutCubic) * (1 - seg(t, 0.52, 0.84, ease.inOutCubic));

  return async (t) => {
    seed(N);
    const out = canvas(), g = out.g;
    g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
    snap('bg', out);
    if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, disc); snap('place-moon', p); }
    const mk = moonAt(swell(t));
    draw(g, tint(mk, C.moon));
    snap('step-thr-1', out);
    const { h: head, R } = headAt(pull.map((p, i) => [p[0] * amt(t, i), p[1] * amt(t, i)]));
    // small type: where a word crosses it, it flips to the paper
    const smOn = inter(sm, head), smOff = cut(sm, head);
    { const p = canvas(); draw(p.g, out); draw(p.g, tint(sm, C.text)); snap('text-small', p); }
    draw(g, tint(smOff, C.text)); draw(g, tint(smOn, C.bg));
    draw(g, tint(ast, C.hl));
    snap('place-asterisk', out);
    // the difference: the type colour over the paper, the paper over the moon's ink
    const onInk = inter(head, mk), offInk = cut(head, mk);
    snapLines(union(tint(offInk, C.type), tint(onInk, C.bg)), R);
    const pr = (gg, k) => {
      printAll(gg, C, { seed: 7912, wear: 0.3 * k, spread: Math.min(0.85, 0.5 * k) });
      const ink = { wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) };
      printHead(gg, offInk, C.type, C.finish, { bg: C.bg, seed: 7913, ...ink });
      printHead(gg, onInk, C.bg, C.finish, { bg: C.moon, seed: 7914, ...ink });
    };
    inkTrials(out, pr);
    pr(g, 1);
    snap('printed', out);
    stock(g, C.stock, 7915);
    snap('final', out);
    window.__info = { size: HS.size, gap: HS.o.gap, R, fb, sb, sub: sub.lines };
    return out;
  };
};
window.POSTER = async () => (await SETUP(__CW__))(0);
