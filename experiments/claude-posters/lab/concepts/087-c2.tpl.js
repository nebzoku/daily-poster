// No. 087 · Concept 2 · "The month / that never sleeps" · MOVING · PP Hatton Medium, sentence case
// Composition: A warm off-white paper sheet. In its middle hangs the brief's disco ball, six columns wide, centred on the
//   sheet, printed in one dark green ink: every mirror tile that catches the light left as bare paper, so the ball is a
//   mosaic of paper squares in a dark green sphere, and one tile, where the light hits hardest, burns frost blue. The
//   headline is centred around it in PP Hatton, sentence case: The month on the top margin, that never sleeps edge to
//   edge on the bottom margin, an hourglass with the ball between. The ball throws its light onto the type: small
//   square flecks of the day's red sit inside the letters, as if the reflections were sweeping across the words. The
//   furniture and the first subline are pinned to the top corners, either side of The month.
// Story in one line: Nigeria's 'Detty December' runs the festive season into a month of nightly parties and concerts.
// Everyday thing: the mirror ball over a dance floor, turning, throwing squares of light over the walls and the crowd.
// Visual idea (disco ball + the light it throws across the words = the month that never sleeps): the night keeps
//   turning, and its light keeps falling on the headline.
// Image: object-2, the brief's 3D mirror ball, and its turntable for the moving version (a real turn, Rounds 60 and 78:
//   the turntable's frames on every frame of the loop, the still from the full-size render). A round subject, so its
//   own edge is the circle (Round 79), sized on the grid (Round 99). Thresholded in two colours: the paper and one ink.
// Festive asset: the mirror ball is the decoration (Round 49), toned into the palette, never silver.
// Type: PP Hatton (Pangram Pangram; type-specimens.md, 16 Dec: "a jewel of a serif, cut in London", samples sentence
//   case, Medium and the lighter weights featured; pairs well with Neue Montreal, Air, Mori, Pangram Sans). Medium,
//   sentence case, tight: the serif in sentence case this morning; its glamour suits a party night. Small type: Jost,
//   the brief's text face (Hatton has no text cut; Jost is the brief's own pairing).
// Finish and paper: letterpress on uncoated: the letters pressed into soft uncoated stock, ink sitting in the bite; the
//   red flecks printed in a second pass inside them.
// Headline arrangement: centred top and bottom, an hourglass round the centred ball (Rounds 15 and 59).
// Ground: paper (warm off-white).
// Motion (.motion.tpl.js): rest; the ball makes one turn on its turntable, picking up speed and slowing to a stop, and
//   as it turns the red flecks sweep across the letters the way a mirror ball's light runs round a room, faster in the
//   middle of the turn; the frost tile stays where the light hits, flaring as bright tiles pass through it; rest.
// Mood check: glamorous and warm, a party at its height, not cold chrome.
const SETUP = async (C) => {
  const D = 'PPHatton-Medium', T = 'Jost', N = 8721;
  await fonts([`400 100px "${D}"`, `400 16px "${T}"`]);
  const obj = { image: 'media/2026-12-28/object-2.png', spin: { frames: 24, path: 'media/2026-12-28/object-2-spin/', ext: 'webp' } };
  const still = trim(await media('media/2026-12-28/object-2.png'));
  const turn = CAPTURE || !window.__STILL ? await spinFrames(obj) : null;
  seed(N);

  // the headline: The month on the top margin, that never sleeps edge to edge on the bottom margin, centred
  const HS = inkSafe(['The month', 'that never sleeps'], { font: D, weight: 400, size: 160, gap: C.gap ?? 14, minGap: 6, word: 0.26 }, W - 2 * M, { finish: C.finish });
  const head0 = canvas(), R = pinInterlock(head0, HS.lines, ['C', 'C'], 1, 8);

  // the ball: six columns wide (column 1 to 7), centred between the two lines' ink (Round 99)
  const D0 = COL * (C.ballCols ?? 6), top = R[0].y + R[0].h, bot = R[1].y;
  const ball = { x: W / 2 - D0 / 2, y: (top + bot) / 2 - D0 / 2, d: D0 };
  console.log(`ball: gaps ${(ball.y - top).toFixed(1)} / ${(bot - ball.y - D0).toFixed(1)}`);
  const ballAt = (im) => { const c = canvas(); c.g.imageSmoothingQuality = 'high'; c.g.drawImage(im, ball.x, ball.y, D0, D0 * im.height / im.width); return c; };
  const inksOf = (oc) => { const sil = alphaThr(oc, 0.5), lit = inter(lumMask(oc, C.thr, { blur: 0.6 }), sil); return { sil, ink: alphaThr(cut(sil, lit), 0.5), lit }; };
  // where the light hits: a fixed spot up and to the left (the highlight stays put as the tiles turn through it)
  const hx = ball.x + D0 * 0.36, hy = ball.y + D0 * 0.3;
  const tileAt = (lit) => {   // the one lit tile nearest the hot spot, flooded out of the lit mask
    const w = lit.width, h = lit.height, d = lit.getContext('2d').getImageData(0, 0, w, h).data, x0 = Math.round(hx * K), y0 = Math.round(hy * K);
    let best = -1, bd = 1e18; const R2 = Math.round(D0 * 0.12 * K);
    for (let y = y0 - R2; y <= y0 + R2; y++) for (let x = x0 - R2; x <= x0 + R2; x++) { const q = y * w + x; if (d[q * 4 + 3] > 127) { const dd = (x - x0) ** 2 + (y - y0) ** 2; if (dd < bd) { bd = dd; best = q; } } }
    const c = canvas(), id = c.g.createImageData(w, h), o = id.data; if (best < 0) return c;
    const seen = new Uint8Array(w * h), st = [best]; seen[best] = 1; let n = 0;
    while (st.length && n < 4e5) { const q = st.pop(); n++; o[q * 4] = o[q * 4 + 1] = o[q * 4 + 2] = o[q * 4 + 3] = 255;
      for (const r of [q - 1, q + 1, q - w, q + w]) if (!seen[r] && d[r * 4 + 3] > 127) { seen[r] = 1; st.push(r); } }
    c.g.putImageData(id, 0, 0); return c;
  };

  // small type in the top corners beside The month: the furniture top left, the first subline top right
  const tx = { font: T, size: 16, weight: 400, lead: 1.15 };
  const furn = ['(Daily Poster)', '(No. 087)', '(Monday 28 December)', '(BBC News)', '(Day 5 of 12)'];
  const room = Math.floor(R[0].x - M - 32);
  const sub = balance(C.sublines[0], { ...tx, minW: 120, maxW: room, lines: [5, 5], strict: true });
  const sm = canvas();
  const fb = block(sm.g, furn, M, M, tx), sb = block(sm.g, sub.lines, W - M, M, { ...tx, align: 'right' });

  // the reflections: square flecks scattered over the sheet, seen only where they fall on the letters; they travel
  // across with the turn, exactly one sheet's width (plus the wrap) per turn so the loop closes
  const PAD = 120, spots = [...Array(C.spots ?? 420)].map(() => ({ x: rand() * (W + PAD), y: rand() * H, s: 10 + Math.round(rand() * 2) * 3 }));
  // at rest only the flecks that sit wholly inside a letter are kept, so the still never shows a letter chipped at its edge
  const hd = head0.getContext('2d').getImageData(0, 0, head0.width, head0.height).data, inHead = (x, y) => { const q = (Math.round(y * K) * head0.width + Math.round(x * K)) * 4 + 3; return q > 0 && q < hd.length && hd[q] > 200; };
  const spotsAt = (u, rest) => { const c = canvas(), g = c.g; g.fillStyle = '#fff'; spots.forEach((p) => { const x = Math.round((p.x + u * (W + PAD)) % (W + PAD) - PAD / 2), y = Math.round(p.y);
    if (rest && ![[0, 0], [p.s, 0], [0, p.s], [p.s, p.s], [p.s / 2, p.s / 2]].every(([a, b]) => inHead(x + a, y + b))) return; g.fillRect(x, y, p.s, p.s); }); return c; };

  const uOf = (t) => seg(t, 0.14, 0.74, ease.inOutCubic);
  return async (t) => {
    seed(N);
    const u = uOf(t), rest = u <= 0 || u >= 1;
    const im = window.__STILL && rest ? still : turn(u);
    const ik = inksOf(ballAt(im));
    const out = canvas(), g = out.g;
    g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
    snap('bg', out);
    if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, ballAt(im)); snap('place-ball', p); }
    if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, tint(ik.sil, C.ball)); snap('step-thr-1', p); }
    draw(g, tint(ik.ink, C.ball));
    snap('step-thr-2', out);
    draw(g, tint(tileAt(alphaThr(ik.lit, 0.5)), C.hl));
    snap('place-glint', out);
    draw(g, tint(sm, C.text));
    snap('text-small', out);
    const fl = inter(head0, spotsAt(u, rest)), head = cut(head0, fl);
    snapLines(tint(head0, C.type), R);
    if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, tint(head, C.type)); draw(p.g, tint(fl, C.spot)); snap('place-flecks', p); }
    const pr = (gg, k) => {
      printAll(gg, C, { seed: 8722, wear: 0.16 * k, spread: Math.min(0.85, 0.3 * k) });
      const ink = { wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) };
      printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: 8723, ...ink });
      printHead(gg, fl, C.spot, C.finish, { bg: C.type, seed: 8724, ...ink });
    };
    inkTrials(out, pr);
    pr(g, 1);
    snap('printed', out);
    stock(g, C.stock, 8725);
    snap('final', out);
    window.__info = { size: HS.size, gap: HS.o.gap, R, fb, sb, sub: sub.lines, ball };
    return out;
  };
};
window.__STILL = true;
window.POSTER = async () => (await SETUP(__CW__))(0);
