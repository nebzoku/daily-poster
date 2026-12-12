// No. 071 · Concept 3 · "Make a wish / on Gemini" · MOVING.
// Composition: A night photograph runs full bleed: a field of stars and a band of Milky Way, a lone figure standing on a
//   dark ridge near the foot of the sheet, his head torch throwing a beam up and to the right. It is printed in three
//   inks, the sky in the dark, the glow and the beam in the vivid violet, the stars in the pale, the ridge a flat dark
//   band. Make a wish / on Gemini sits as a tight two-line block on the top margin in Inter Tight sentence case, both
//   lines edge to edge, in the pale. Between the words and the beam a single real meteor streak, lifted from the same
//   photograph, hangs in lime where the beam is pointing: the one focal thing. The furniture and two sublines stand in
//   three ranged-left blocks on the dark ridge along the bottom margin.
// Story in one line: the Geminids peak this weekend; UK stargazers are checking whether skies will clear to watch.
// Everyday thing: standing outside in the cold, head tipped back, waiting for a shooting star to make a wish on.
// Visual idea (person looking up + one shooting star = make a wish): the beam is the line of his gaze; the streak is the
//   wish; the headline is what he is thinking.
// Image: design-03 (Josh Gordon, Unsplash): a man with a head torch looking up into a starry sky, with a real meteor
//   streak in the frame; the person gives the story its human scale (Round 39: the subject shown clearly).
// Headline arrangement: one block on the top margin, ranged left, the picture hanging below it (spreadWords if a line
//   falls a little short).
// Type: Inter Tight SemiBold in sentence case (the pairing's text face as the headline; the serif and the caps are on
//   concepts 1 and 2); Inter Tight small type.
// Finish and paper: crisp on photocopy: a photocopied club flyer for a night of stargazing, the toner grain and streaks
//   over the photograph, the headline kept clean (machine-screen tried first: its streaks greyed the letters).
// Motion (.motion.tpl.js): rest; the lime streak burns out from its tail to its head; a beat; a new one shoots in from
//   beyond the top right edge along the same line, fast at first and slowing as it arrives, a fading trail behind it;
//   where it crosses "Gemini" the letters flip to the ground colour, and the two lines take the knock in turn, nudged
//   along its path and springing back; it settles exactly where the first one was, in the beam; a long rest. The
//   photograph holds still (Round 60); the streak is a real piece of it moving as one rigid piece.
// Mood check: quiet, hopeful, a little romantic; the cold dark ground keeps it from being cute.
const SETUP = async (C) => {
  const D = 'Inter Tight', T = 'Inter Tight', N = 7131;
  await fonts([`600 100px "${D}"`, `400 16px "${T}"`]);
  const pic = await media('media/2026-12-12/design-03-2160.jpg');
  seed(N);
  const PW = pic.naturalWidth, PH = pic.naturalHeight, crop = C.crop;   // crop as fractions of the photo
  const sc = H / (crop[3] * PH);                                         // design px per photo px (full height)
  const photoXY = (px, py) => ({ x: (px - crop[0] * PW) * sc + (W - crop[2] * PW * sc) / 2, y: (py - crop[1] * PH) * sc });

  // the ground: the photograph full bleed in three inks
  const ground = canvas(), g0 = ground.g;
  g0.fillStyle = C.bg; g0.fillRect(0, 0, W, H);
  if (CAPTURE) snap('bg', ground);
  const src = boxed(pic, { x: 0, y: 0, w: W, h: H }, { crop });
  if (CAPTURE) { const p = canvas(); draw(p.g, ground); draw(p.g, src); snap('place-photo', p); }
  const Lv = levels(src, 0.02, 0.995);
  // calmed (Round 57): the glow of the Milky Way and the beam as one soft mass, only the brightest stars, and the ridge
  // and the figure as one darker silhouette
  const m1 = lumMask(Lv, pct(Lv, C.p1), { blur: C.glowBlur ?? 7 }), m2 = lumMask(Lv, pct(Lv, C.p2), { blur: 0.3 });
  // the figure keeps its edges; the ridge is one flat shape (its mottle smoothed away), so the small type sits on calm ground
  const fig = lumMask(Lv, 1 - pct(Lv, C.pRidge), { invert: true, blur: 2.5 });
  const ridgeBig = inter(lumMask(Lv, 1 - pct(Lv, C.pRidgeBig ?? 0.16), { invert: true, blur: 16 }), rectMask({ x: 0, y: C.horizon, w: W, h: H }));
  const ridge = union(inter(fig, rectMask({ x: 0, y: C.horizon - 360, w: W, h: H })), ridgeBig, rectMask({ x: 0, y: C.horizon + 90, w: W, h: H }));
  if (CAPTURE) { const p = canvas(); draw(p.g, ground); draw(p.g, tint(m1, C.mid)); snap('step-thr-1', p); }

  // the real streak: the pixels of the photo's own meteor (top right of the frame), as a sprite in photo coordinates
  const S0 = C.streak[0], S1 = C.streak[1];   // its two ends in photo px
  const sw = Math.abs(S1[0] - S0[0]) + 24, sh = Math.abs(S1[1] - S0[1]) + 24, sx0 = Math.min(S0[0], S1[0]) - 12, sy0 = Math.min(S0[1], S1[1]) - 12;
  const spr = document.createElement('canvas'); spr.width = sw; spr.height = sh;
  { const sg = spr.getContext('2d'); sg.drawImage(pic, sx0, sy0, sw, sh, 0, 0, sw, sh);
    const id = sg.getImageData(0, 0, sw, sh), d = id.data, ax = S0[0] - sx0, ay = S0[1] - sy0, bx = S1[0] - sx0, by = S1[1] - sy0, L2 = (bx - ax) ** 2 + (by - ay) ** 2;
    for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) {
      const u = clamp(((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / L2), dist = Math.hypot(x - (ax + u * (bx - ax)), y - (ay + u * (by - ay)));
      const q = (y * sw + x) * 4, l = (0.2126 * d[q] + 0.7152 * d[q + 1] + 0.0722 * d[q + 2]) / 255;
      const a = dist < 3.2 && l > 0.42 ? 255 : 0; d[q] = d[q + 1] = d[q + 2] = 255; d[q + 3] = a;
    }
    sg.putImageData(id, 0, 0); }
  const len = Math.hypot(S1[0] - S0[0], S1[1] - S0[1]);
  const dir = { x: (S0[0] - S1[0]) / len, y: (S0[1] - S1[1]) / len };   // travel: from the S1 end towards the S0 end (its head)
  const rest = C.rest;                                                    // the head's resting place on the poster
  const headAtS0 = photoXY(S0[0], S0[1]);
  // draw the streak with its head at (hx, hy), showing only the part within `show` design px of the head
  const streakAt = (hx, hy, show = 1e9, scale = C.streakScale) => {
    const c = canvas(); const k = sc * scale; c.g.save();
    c.g.translate(hx, hy); c.g.scale(k, k); c.g.translate(-(S0[0] - sx0), -(S0[1] - sy0));
    c.g.drawImage(spr, 0, 0); c.g.restore();
    const cc = alphaThr(blurred(c, C.thick ?? 1.4), 0.12);   // the photo's two-pixel streak opened up a little so it carries at poster size
    if (show >= 1e8) return cc;
    const m = canvas(); m.g.fillStyle = '#fff'; m.g.save(); m.g.translate(hx, hy); m.g.rotate(Math.atan2(-dir.y, -dir.x)); m.g.fillRect(-20, -40, show + 20, 80); m.g.restore(); return inter(cc, m);
  };
  void headAtS0;

  // small type on the dark ridge, on the bottom margin: furniture, subline 1, subline 2, ranged left on column lines
  const tx = { font: T, size: 16, weight: 400, lead: 1.15 };
  const furn = ['(Daily Poster)', '(No. 071)', '(Saturday 12 December)', '(BBC News)'];
  const sub1 = balance(C.sublines[0], { ...tx, minW: COL * 1.1, maxW: COL * 3 - 32, lines: [4, 4], strict: true });
  const sub2 = balance(C.sublines[1], { ...tx, minW: COL * 1.4, maxW: COL * 2 - 16, lines: [4, 4], strict: true });
  const sm = canvas(), yb = H - M - Math.round(3 * 16 * tx.lead + 16 * 0.73);
  const blocks = [[furn, M], [sub1.lines, M + COL * 3], [sub2.lines, M + COL * 6]].map(([ls, x]) => block(sm.g, ls, x, yb, tx));

  // the headline: a tight block on the top margin, both lines edge to edge
  let HS = inkSafe(['Make a wish', 'on Gemini'], { font: D, weight: 600, size: 200, gap: C.gap ?? 4, minGap: 4, word: 0.18 }, W - 2 * M, { finish: C.finish });
  const lines = spreadWords(HS.lines, W - 2 * M, { maxShort: 0.14 });
  const R0 = pinInterlock(canvas(), lines, ['L', 'L'], 2, 10);
  const headAt = (off) => { const h = canvas(); const R = lines.map((q, i) => place(h, q, { left: R0[i].x + off[i].x, top: R0[i].y + off[i].y })); return { h, R }; };
  const keepOut = alphaThr(blurred(union(sm, headAt([{ x: 0, y: 0 }, { x: 0, y: 0 }]).h), 4), 0.02);

  // stars: drop any touching type (Round 50), the ridge left flat
  draw(g0, tint(cut(m1, ridge), C.mid));
  draw(g0, tint(ridge, C.ridge));
  draw(g0, tint(cut(cut(m2, keepOut), ridge), C.star));
  if (CAPTURE) snap('step-thr-2', ground);
  draw(g0, tint(sm, C.text));
  if (CAPTURE) snap('text-small', ground);
  printAll(g0, C, { seed: 7132, wear: 0.16, spread: 0.26 });
  window.__busy = busyBehind(src, R0[0]);

  // the timeline
  const burn = (t) => seg(t, 0.28, 0.36, ease.inExpo);                 // the resting streak burns out, tail first
  const fly = (t) => seg(t, 0.40, 0.64, (x) => 1 - Math.pow(1 - x, 3));   // the new one: fast in, slowing to rest
  const D0 = 1250;                                                      // how far beyond the edge it starts
  const knock = (t, i) => { const p = clamp((t - (0.44 + (1 - i) * 0.03)) / 0.22); return (i === 1 ? 22 : 12) * Math.sin(Math.PI * p) * Math.pow(1 - p, 1.4); };

  return async (t) => {
    seed(N);
    const out = canvas(), g = out.g;
    draw(g, ground);
    let streak = null, trail = canvas();
    const fullLen = len * sc * C.streakScale;
    if (t < 0.38) streak = streakAt(rest.x, rest.y, burn(t) > 0 ? fullLen * (1 - burn(t)) : 1e9);
    else if (t >= 0.40) {
      const p = fly(t), pPrev = fly(Math.max(0, t - 1 / 48)), d = (1 - p) * D0, v = (p - pPrev) * D0;
      const hx = rest.x - dir.x * d, hy = rest.y - dir.y * d;
      streak = streakAt(hx, hy);
      if (v > 4) {   // a fading trail behind it, longer the faster it goes
        const tl = Math.min(900, v * 2.2), tg = trail.g, ex = hx - dir.x * (fullLen + tl), ey = hy - dir.y * (fullLen + tl), bx = hx - dir.x * fullLen * 0.6, by = hy - dir.y * fullLen * 0.6;
        const gr = tg.createLinearGradient(bx, by, ex, ey); gr.addColorStop(0, hexA(C.hl, 0.85)); gr.addColorStop(1, hexA(C.hl, 0));
        tg.strokeStyle = gr; tg.lineWidth = 3; tg.lineCap = 'round'; tg.beginPath(); tg.moveTo(bx, by); tg.lineTo(ex, ey); tg.stroke();
      }
    }
    const off = [0, 1].map((i) => ({ x: dir.x * knock(t, i), y: dir.y * knock(t, i) }));
    const { h: head, R } = headAt(off);
    const mover = streak ? union(streak, alphaThr(trail, 0.25)) : alphaThr(trail, 0.25);
    const headOff = cut(head, mover), headOn = inter(head, mover);   // where the streak crosses a letter, it flips
    snapLines(tint(head, C.type), R);
    const pr = (gg, k) => {
      printHead(gg, headOff, C.type, C.finish, { bg: C.bg, seed: 7133, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
    };
    inkTrials(out, pr);
    draw(g, trail);
    if (streak) draw(g, tint(streak, C.hl));
    if (CAPTURE) snap('place-streak', out);
    pr(g, 1);
    draw(g, tint(headOn, C.bg));
    snap('printed', out);
    stock(g, C.stock, 7134);
    snap('final', out);
    window.__info = { size: HS.size, R, blocks, sub1: sub1.lines, sub2: sub2.lines, busy: window.__busy };
    return out;
  };
};
window.POSTER = async () => (await SETUP(__CW__))(0);
