// No. 087 · Concept 3 · "Thirty-one / nights / of music" · MOVING · EDITORIAL (Round 41: all three sublines) ·
//   PP Monument Extended Black, sentence case
// Composition: A pale paper sheet. The headline is one tight block on the top margin, ranged left, in PP Monument
//   Extended Black, sentence case: Thirty-one edge to edge, then nights, then of music, in the day's dark green. Across
//   the middle of the sheet, bigger than the page, lies the brief's trumpet on its side, printed in the day's red as
//   one ink: its shadows and outlines in red, its polished brass left as paper, so it reads like an engraving; the
//   mouthpiece runs off the left edge and the bell off the right. Its middle valve button is the one frost-blue thing.
//   Along the bottom margin, four small columns ranged left on every other grid column, all five lines deep on one
//   baseline: the furniture and the brief's three sublines, like the notes on a concert programme.
// Story in one line: in Nigeria, December has become a month of parties and concerts, and with money tight people find
//   cheap ways to join in: sharing costs, gathering at home, free events.
// Everyday thing: the horn section at a December concert or an owambe, the trumpet lifted when the band kicks in.
// Visual idea (the trumpet across the sheet + a month of nights in the headline = the music that runs all December):
//   the one instrument as big as the page, the type and the columns like a programme for the season.
// Image: object-3, the brief's 3D trumpet, the full render, thresholded in two colours (the paper and one ink). Brass
//   is never shown gold (Round 49): it is toned into the red. Chosen over the loudspeaker because a horn is the sound of
//   a live band, the music people gather for.
// Festive asset: the paper texture (festive textures-01) laid over the ground as luminance, the sheet's own surface.
// Type: PP Monument Extended (Pangram Pangram; type-specimens.md, 14 Dec: samples sentence case, Heavy and Medium marked;
//   very wide, so a short line fills the measure). Black (the library's heaviest), sentence case as the specimen sets it,
//   tight. Small type: PP Neue Montreal Medium, from its "pairs well with" list.
// Finish and paper: copy on photocopy: a gig flyer run off on the office copier, toner grain in the red and the green.
// Headline arrangement: one block on the top margin, ranged left, interlocked; the trumpet below; the editorial columns on
//   the bottom margin, ranged left like the type (Round 59).
// Ground: paper.
// Motion (.motion.tpl.js; reworked 29 Dec, Ben): rest; the trumpet dips a touch (the breath before the note); then the blast: it
//   swings up on its mouthpiece, the frost valve goes down and every line's letters squeeze in with it, held while the valve
//   is held, springing back out as it is released (one curve for both), the frost middle valve pressed down as it rises (Ben, 28 Dec);
//   it holds the note, then the horn lowers slowly home; a long rest.
// Mood check: brassy and joyful, a band in full voice; red and green on pale paper keeps it festive, not tinny.
const SETUP = async (C) => {
  const D = 'PPMonumentExtended-Black', T = 'PPNeueMontreal-Medium', N = 8731;
  await fonts([`400 100px "${D}"`, `400 16px "${T}"`]);
  const tr = trim(await media('media/2026-12-28/object-3.png'));
  const paper = await img('/experiments/claude-posters/festive/textures/textures-01.jpg').catch(() => null);
  seed(N);

  // the headline: one block on the top margin, ranged left, Thirty-one edge to edge, interlocked
  const texts = ['Thirty-one', 'nights', 'of music'];
  const HS = inkSafe(texts, { font: D, weight: 400, size: 128, gap: C.gap ?? 16, minGap: C.minGap ?? 11, word: 0.24 }, W - 2 * M, { finish: C.finish });
  const pitchOf = (() => { const h = canvas(); const R = pinInterlock(h, HS.lines, ['L', 'L', 'L'], 3, 10); return R; })();
  const lineAt = (i, dg) => (dg ? setOptical(texts[i], { ...HS.o, size: HS.size, gap: HS.o.gap + dg, minGap: C.squeezeMin ?? 9 }) : HS.lines[i]);
  const headAt = (dgs) => { const h = canvas(); const R = HS.lines.map((t0, i) => { const t = lineAt(i, dgs[i]); const base = t0.base - t0.box.y; return place(h, t, { left: M, top: pitchOf[i].y + base - (t.base - t.box.y) }); }); return { h, R }; };

  // the trumpet: wider than the sheet, mouthpiece off the left edge, bell off the right, centred in the space between the
  // headline and the columns; pivots on its mouthpiece for the blast
  const TWd = W * (C.tw ?? 1.16), THt = TWd * tr.height / tr.width;
  // the four columns on the bottom margin: furniture and the three sublines, ranged left on columns 0, 2, 4, 6
  const tx = { font: T, size: 16, weight: 400, lead: 1.15 };
  const furn = ['(Daily Poster)', '(No. 087)', '(Monday 28 December)', '(BBC News)', '(Day 5 of 12)'];
  const subs = C.sublines.map((s) => balance(s, { ...tx, minW: 140, maxW: COL * 2 - 28, lines: [5, 5], strict: true }));
  const sm = canvas();
  const blocks = [furn, ...subs.map((s) => s.lines)].map((ls, k) => block(sm.g, ls, M + COL * 2 * k, H - M, { ...tx, anchor: 'bottom' }));
  const top = Math.max(...pitchOf.map((r) => r.y + r.h)), bot = Math.min(...blocks.map((b) => b.y));
  const T0 = { x: -W * (C.tx ?? 0.02), y: (top + bot) / 2 - THt / 2 + (C.ty ?? 0) };
  const piv = { x: T0.x, y: T0.y + THt * 0.68 };
  const hornAt = (deg, press = 0) => {
    const c = canvas(), g = c.g; g.imageSmoothingQuality = 'high'; g.save(); g.translate(piv.x, piv.y); g.rotate(-deg * Math.PI / 180); g.translate(-piv.x, -piv.y);
    g.drawImage(tr, T0.x, T0.y, TWd, THt); g.restore();
    const sil = alphaThr(c, 0.5), ink = alphaThr(inter(lumMask(c, C.thr, { invert: true, blur: 0.6 }), sil), 0.5);
    // the middle valve button (in the trimmed render: centre 595, 243, about 60 x 44)
    const b = canvas(); b.g.save(); b.g.translate(piv.x, piv.y); b.g.rotate(-deg * Math.PI / 180); b.g.translate(-piv.x, -piv.y);
    const s = TWd / tr.width; b.g.fillStyle = '#fff'; b.g.beginPath(); b.g.ellipse(T0.x + 595 * s, T0.y + 243 * s, 34 * s, 24 * s, 0, 0, Math.PI * 2); b.g.fill(); b.g.restore();
    // Ben, 28 Dec: the middle valve is pressed down as the trumpet rises. The cap slides down its stem (along the horn's own
    // down, so it follows the tilt) by up to C.press px and sits over the casing; the space it leaves is paper
    const cap = inter(sil, b); let btn = cap;
    if (press > 0) { const dd = press * (C.press ?? 24), a = deg * Math.PI / 180, m = canvas(); m.g.save(); m.g.translate(dd * Math.sin(a), dd * Math.cos(a)); draw(m.g, cap); m.g.restore(); btn = alphaThr(m, 0.5); }
    return { raw: c, ink: cut(cut(ink, b), btn), btn };
  };
  const tex = paper ? (() => { const c = canvas(); c.g.drawImage(paper, 0, 0, W, H); return c; })() : null;

  // the timeline (4 s): rest; breath in (lines tighten in turn, horn dips); blast (horn swings up, lines spring out in
  // turn); hold the note; lower home; rest
  const inhale = (t, i) => stagger(t, i, 0.1, 0.26, 0.03, ease.inOutCubic) * (1 - stagger(t, i, 0.3, 0.42, 0.035, ease.outExpo));
  // the valve goes down with the blast and comes up as the horn lowers
  const pressOf = (t) => seg(t, 0.28, 0.36, ease.outExpo) * (1 - seg(t, 0.62, 0.74, ease.inOutCubic));
  const angle = (t) => -1.6 * seg(t, 0.1, 0.28, ease.inOutCubic) * (1 - seg(t, 0.28, 0.34, ease.inOutCubic)) + (C.lift ?? 5) * seg(t, 0.28, 0.42, ease.outBack) * (1 - seg(t, 0.6, 0.84, ease.inOutCubic));

  return async (t) => {
    seed(N);
    const hn = hornAt(angle(t), pressOf(t));
    const out = canvas(), g = out.g;
    g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
    snap('bg', out);
    if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, hn.raw); snap('place-trumpet', p); }
    draw(g, tint(hn.ink, C.horn));
    snap('step-thr-1', out);
    draw(g, tint(hn.btn, C.hl));
    snap('place-valve', out);
    draw(g, tint(sm, C.text));
    snap('text-small', out);
    // Ben, 29 Dec: the letters squeeze in as the valve goes down and spring back out as it comes up, on the valve's own curve,
    // like the note sounding while it's held (the earlier breath-in before the blast felt out of step)
    const { h: head, R } = headAt([0, 1, 2].map(() => -(C.squeeze ?? 18) * pressOf(t)));
    snapLines(tint(head, C.type), R);
    const pr = (gg, k) => {
      printAll(gg, C, { seed: 8732, wear: 0.3 * k, spread: Math.min(0.85, 0.35 * k) });
      const tn = C.typeNoise ?? 0.6;   // Ben, 29 Dec: the headline's toner noise down 40% (it was touching and looked overdone)
      printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: 8733, wear: (HS.ink.wear || 0.45) * k * tn, spread: Math.min(0.85, (HS.ink.spread || 0.4) * k * tn) });
    };
    inkTrials(out, pr);
    pr(g, 1);
    if (tex) draw(g, tex, 'multiply', C.texA ?? 0.12);   // the festive paper texture as the sheet's surface (luminance)
    snap('printed', out);
    stock(g, C.stock, 8734);
    snap('final', out);
    window.__info = { size: HS.size, gap: HS.o.gap, R, blocks, subs: subs.map((s) => s.lines) };
    return out;
  };
};
window.MOTION = async () => SETUP(__CW__);
