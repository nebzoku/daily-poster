// TEST (14 Dec 2026, STYLE Round 87): No. 071 concept 2B re-set in Neue Machina Ultrabold from Ben's library, the way its specimen sets it.
// No. 071 · Concept 2 · "A / SKY / FULL / OF / GEMINIDS" · MOVING.
// Composition: The brief's armillary sphere, a brass model of the night sky with its zodiac band (Aries, Taurus, then
//   Gemini), stands margin to margin in the middle of a pale paper sheet, printed in three inks from its own render: the
//   deep violet-black in its shadows, the vivid violet in its body, a pale lilac where the metal catches the light. The
//   headline runs down the sheet in the centred stretch, one word a line, A on the top margin and GEMINIDS edge to edge
//   on the bottom margin, in Inter Tight Black caps; where a letter crosses the sphere it flips, to the paper over the
//   dark inks and to the dark over the pale, so type and object read as one engraving. The small globe at the centre is
//   the one lime thing. The furniture sits beside the short A on the top margin and the subline beside OF, each centred on
//   its columns in the clear paper the short words leave, the paper around the sphere's shoulders open.
// Story in one line: the Geminids peak this weekend; whether the UK sees them depends on clear skies.
// Everyday thing: looking up at a whole sky turning overhead; a brass model of the heavens in a museum or a study.
// Visual idea (armillary sphere = the sky as an object; + the headline through it = a sky full of words/streaks): the
//   whole sky made graspable; the words pass through its rings the way meteors pass through the sky.
// Image: object-3, the brief's 3D armillary sphere and its turntable (real turn, Round 60). Chosen because its zodiac band
//   names the constellations round to Gemini, and its rings give the difference something to cut.
// Headline arrangement: the centred stretch, one word per line, top margin to bottom margin (Round 46), centred because the
//   sphere is centred (Round 59 alignment).
// Type: Inter Tight Black, all caps (the sans in caps this morning); Inter Tight small type.
// Finish and paper: inked-deboss on board: the letters pressed hard into a thick cotton board with ink in the bite, like
//   an engraved planetarium plate (a foil was tried first: the flipped letters read as silver, so dropped).
// Motion (.motion.tpl.js): rest; the sphere turns once on its turntable, accelerating and settling (the real 24-frame
//   turn); the lime globe goes out the moment it moves and lights again when it settles; as the rings sweep through the
//   words the letters flip in and out with them, and each word is dragged a little the way the sky turns, top to bottom
//   one after another, springing back home; a long rest.
// Mood check: wonder and calm, an object of study rather than a spectacle; the paper ground keeps it light.
const SETUP = async (C) => {
  const D = 'PPNeueMachina-PlainUltrabold', T = 'PPNeueMachina-PlainRegular', N = 7121;
  await fonts([`900 100px "${D}"`, `400 16px "${T}"`]);
  const P = 'media/2026-12-12/';
  const hi = await media(P + 'object-3.png');
  const raw = CAPTURE || !window.__STILL ? await Promise.all([...Array(24)].map((_, i) => media(`${P}object-3-spin/${String(i).padStart(3, '0')}.webp`))) : [];
  seed(N);
  // one transform for every frame (the turntable and the still share the same camera, the still at 4x): the union of
  // the turn's edges (raw 540 frames: x 139-399, y 76-443) margin to margin, centred vertically
  const s = (W - 2 * M) / 260, ox = M - 139 * s, oy = M + (H - 2 * M - 367 * s) / 2 - 76 * s;
  const ball = { x: ox + 271.3 * s, y: oy + 223.7 * s, r: 16.2 * s };
  const objAt = (im) => { const c = canvas(); c.g.imageSmoothingQuality = 'high'; c.g.drawImage(im, ox, oy, 540 * s, 540 * s); return c; };
  const inksOf = (oc) => {
    const sil = alphaThr(oc, 0.5), l1 = lumMask(oc, C.t1, { blur: 1.2 }), l2 = lumMask(oc, C.t2, { blur: 1.2 });
    return { sil, dk: cut(sil, l1), mid: inter(cut(l1, l2), sil), hi: inter(l2, sil) };
  };

  // the headline: the centred stretch, GEMINIDS edge to edge
  const HS = inkSafe(['A', 'sky', 'full', 'of', 'Geminids'], { font: D, weight: 900, size: 200, gap: C.gap ?? 14, minGap: 8, word: 0.25 }, W - 2 * M, { finish: C.finish });
  const R0 = stretchStack(canvas(), HS.lines, ['C', 'C', 'C', 'C', 'C']);
  const headAt = (dx = [0, 0, 0, 0, 0]) => { const h = canvas(); const R = HS.lines.map((q, i) => place(h, q, { cx: W / 2 + dx[i], top: R0[i].y })); return { h, R }; };

  // small type in the two clear corners the short words leave (the finial owns the top left): the furniture beside A on
  // the top margin, centred on columns 5-8; the subline beside OF, centred on columns 0-3 and on OF's cap band
  const tx = { font: T, size: 16, weight: 400, lead: 1.15 };
  const furn = ['(Daily Poster)', '(No. 071)', '(Saturday 12 December)', '(BBC News)'];
  const sub = balance(C.subline, { ...tx, minW: COL * 1.6, maxW: COL * 2.6, lines: [4, 4], strict: true });
  const bh = 16 * 0.73 + 3 * 16 * tx.lead, ySub = Math.round(R0[3].y + R0[3].h / 2 - bh / 2);
  const sm = canvas(), at = [[furn, M + COL * 6.5, M], [sub.lines, M + COL * 1.5, ySub]];
  const [fb, sb] = at.map(([ls, x, y]) => block(sm.g, ls, x, y, { ...tx, align: 'center' }));
  const lineBoxes = [];
  at.forEach(([ls, x, y]) => ls.forEach((l, i) => { const c = canvas(); block(c.g, [l], x, y + i * 16 * tx.lead, { ...tx, align: 'center' }); const b = inkBox(c); if (b.w) lineBoxes.push(b); }));
  const fill = canvas(); fill.g.fillStyle = '#fff';
  lineBoxes.forEach((b) => fill.g.fillRect(Math.round(b.x - 2), Math.round(b.y - 2), Math.round(b.w + 4), Math.round(b.h + 3)));

  // the timeline (4 s): rest; one turn (inOutCubic, so it accelerates and settles); the words dragged in turn; rest
  const turnOf = (t) => seg(t, 0.28, 0.72, ease.inOutCubic);
  const dragOf = (t, i) => { const p = clamp((t - (0.32 + i * 0.035)) / 0.3); return C.drag * Math.sin(Math.PI * 2 * p) * Math.pow(1 - p, 1.6); };

  let useFill = null;
  return async (t) => {
    seed(N);
    const u = turnOf(t), still = u <= 0 || u >= 1;
    // the still poster uses the full-size render; the moving one uses the turntable's own frames the whole way through,
    // rest included, so the texture and shading never jump when it starts and stops turning (Ben, 12 Dec, on 2B)
    const im = window.__STILL && still ? hi : raw[Math.round(u * 24) % 24];
    const oc = objAt(im), ik = inksOf(oc);
    const out = canvas(), g = out.g;
    g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
    snap('bg', out);
    if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, oc); snap('place-armillary', p); }
    if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, tint(ik.sil, C.dk)); snap('step-tone-1', p); }
    // C.smooth (Ben, 12 Dec: "just luminance of the 3D render without the threshold"): the render's own light and shade
    // mapped smoothly through the three inks (a tritone), kept as drawn by printAll; otherwise three flat inks
    const globe = inter(circleMask(ball.x, ball.y, ball.r), ik.sil);
    if (C.smooth) {
      draw(g, inter(tone(oc, [C.dk, C.mid, C.hi]), ik.sil));
      snap('step-tone-2', out);
      if (still) draw(g, inter(tone(oc, [C.dk, C.hl, C.hl]), globe));   // the globe in lime, shaded by its own light
    } else {
      draw(g, tint(ik.dk, C.dk)); draw(g, tint(ik.mid, C.mid)); draw(g, tint(ik.hi, C.hi));
      snap('step-tone-2', out);
      if (still) draw(g, tint(inter(globe, union(ik.mid, ik.hi)), C.hl));   // the globe's lit side in lime, its shadow stays dark, so it still reads round
    }
    snap('place-globe', out);
    if (useFill === null) useFill = C.fillAlways || Math.max(...lineBoxes.map((b) => busyBehind(out, b))) > 0.2;
    const smallOn = (gg) => { if (useFill) { draw(gg, tint(fill, C.fill)); draw(gg, tint(sm, C.onFill)); } else draw(gg, tint(sm, C.text)); };
    { const p = canvas(); draw(p.g, out); draw(p.g, tint(sm, C.text)); snap('text-small', p); }
    if (useFill) { const p = canvas(); draw(p.g, out); smallOn(p.g); snap('step-shadow-1', p); }

    const { h: head, R } = headAt([0, 1, 2, 3, 4].map((i) => dragOf(t, i)));
    // the difference: outside the sphere the type colour; over its dark and vivid inks the paper; over its pale the dark
    const onDark = inter(head, union(ik.dk, ik.mid)), onPale = inter(head, ik.hi), outside = cut(head, ik.sil);
    snapLines(union(tint(outside, C.type), tint(onDark, C.flipDark), tint(onPale, C.flipPale)), R);
    const pr = (gg, k) => {
      printAll(gg, C, { seed: 7122, wear: 0.14 * k, spread: Math.min(0.85, 0.24 * k), ...(C.smooth ? { keep: [ik.sil] } : { shapes: [ik.sil] }) });   // a smooth image keeps its tone, its edge printed
      smallOn(gg);
      const ink = { wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) };
      printHead(gg, outside, C.type, C.finish, { bg: C.bg, seed: 7123, ...ink });
      printHead(gg, onDark, C.flipDark, C.finish, { bg: C.mid, seed: 7124, ...ink });
      printHead(gg, onPale, C.flipPale, C.finish, { bg: C.hi, seed: 7125, ...ink });
    };
    inkTrials(out, pr);
    pr(g, 1);
    snap('printed', out);
    stock(g, C.stock, 7126);
    snap('final', out);
    window.__info = { size: HS.size, R, fb, sb, sub: sub.lines, useFill };
    return out;
  };
};
window.__STILL = true;
window.POSTER = async () => (await SETUP(__CW__))(0);
