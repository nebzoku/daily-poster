// No. 070 · Concept 2 · "ODE TO THE / M62" · CLASSIC (illustrated day without scamps).
// Composition (second version, Ben 11 Dec: the road boxed in the capsule looked clumsy and forced; ODE TO THE too weak):
//   An off-white sheet like plain stock. ODE TO THE runs edge to edge on the top margin; a giant M62 runs edge to edge
//   on the bottom margin. Between them a tall old stage microphone stands centred on the tops of M62 like a mic on a
//   stage, printed in three inks: its own grille ribs and shading mixed with a night photo of light trails, so the
//   white streaks of traffic run through the grille, the stem and the base as part of its metal, and you look twice
//   to see the road in it. One yellow headlight on a streak. The furniture and the subline sit either side of the
//   microphone with their middles on the sheet's centre line.
// Story in one line: a spoken-word ode to a motorway is the first performance to win the Turner Prize.
// Everyday thing: a microphone on a stand (spoken word, a reading, an open mic) and a road number everyone in the north
//   knows from the signs.
// Visual idea (microphone + night drive = a performance made of a motorway): the voice and the road in one object.
// Image: the brief's 3D vintage microphone (object-3), its render's luminance mixed with design-03 (horizontal light
//   trails on a motorway at night, C.photo): the trails line up with the grille's ribs, the drive inside the voice.
// Headline arrangement: top and bottom, both lines edge to edge at two sizes (ODE TO THE on the top margin, M62 giant
//   on the bottom margin), centred because the microphone is centred (Round 59). The microphone stands on the type, in front of it.
// Type: Terminal Grotesque caps; Martian Mono small type.
// Finish and paper: letterpress on uncoated: a printed programme for a reading, pressed into soft stock.
// Mood check: quiet, intimate, a little reverent, with the paper keeping it light (Round 42 paper ground).
window.POSTER = async () => {
  const C = __CW__;
  seed(7021);
  const D = 'Terminal Grotesque', T = 'Martian Mono';
  await fonts([`400 100px "${D}"`, `400 16px "${T}"`]);
  const mic = trim(await media('media/2026-12-11/object-3.png'));
  const pic = await media(`media/2026-12-11/${C.photo || 'design-05'}-2160.jpg`);
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the type first, to know where the microphone stands
  const big = inkSafe(['M62'], { font: D, weight: 400, size: 560, gap: C.gapBig ?? 16, minGap: 8, word: 0.25 }, W - 2 * M, { finish: C.finish, preset: 'letterpress', wear: 0.1, spread: 0.18 });
  // ODE TO THE full width on the top margin (Ben, 11 Dec: it felt weak beside the huge M62)
  const sm1 = inkSafe(['ODE TO THE'], { font: D, weight: 400, size: 240, gap: 12, minGap: 6, word: 0.25 }, W - 2 * M, { finish: C.finish, preset: 'letterpress', wear: 0.1, spread: 0.18 });
  const head = canvas();
  const Rb = pinInterlock(head, big.lines, ['C'], 0, 10);
  const Rs = pinInterlock(head, sm1.lines, ['C'], 1, 10);
  const R = [...Rs, ...Rb];
  console.log('M62', big.size, Math.round(Rb[0].w), Rb[0].y, 'ODE', sm1.size, Rs[0].y + Rs[0].h);

  // the microphone: from just under ODE TO THE down onto the top of M62, standing on the letters like a mic on a
  // stage (its foot sinks C.sink px into the tops, so it stands in front of them without hiding any letter)
  const top = Rs[0].y + Rs[0].h + (C.micGap ?? 56), bot = Rb[0].y + (C.sink ?? 12);
  const mh = bot - top, mw = mh * mic.width / mic.height, mx = W / 2 - mw / 2;
  const micC = canvas(); micC.g.drawImage(mic, mx, top, mw, mh);
  const sil = alphaThr(micC, 0.5);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, micC); snap('place-mic', p); }
  // Ben, 11 Dec: the road boxed in the capsule looked clumsy and forced. Now the night drive is worked INTO the
  // microphone's own surface: the 3D render's metal (grille ribs, shading) and the road photo are mixed by luminance
  // (C.mix of the microphone, the rest the road) over the whole silhouette, then cut into three inks, so the light trail
  // and the grille read as one textured object and you have to look twice to find the road in it
  const box = { x: mx, y: top, w: mw, h: mh };
  const src = boxed(pic, box, { crop: C.crop });
  const WK = W * K, HK = H * K;
  const md = micC.g.getImageData(0, 0, WK, HK).data, pd = levels(src, 0.01, 0.99).g.getImageData(0, 0, WK, HK).data, sd = sil.g.getImageData(0, 0, WK, HK).data;
  const Lm = new Float32Array(WK * HK).fill(-1), vals = [];
  const lum = (d, q) => (0.2126 * d[q] + 0.7152 * d[q + 1] + 0.0722 * d[q + 2]) / 255;
  for (let i = 0; i < WK * HK; i++) { const q = i * 4; if (sd[q + 3] < 128) continue; const v = C.mix * lum(md, q) + (1 - C.mix) * lum(pd, q); Lm[i] = v; if (!(i % 7)) vals.push(v); }
  vals.sort((x, y) => x - y);
  const tD = vals[Math.floor(vals.length * C.qd)], tP = vals[Math.floor(vals.length * C.qp)];
  const mk = (f) => { const c = canvas(), id = c.g.createImageData(WK, HK), d = id.data; for (let i = 0; i < WK * HK; i++) if (Lm[i] >= 0 && f(Lm[i])) { d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = 255; d[i * 4 + 3] = 255; } c.g.putImageData(id, 0, 0); return c; };
  const dark = mk((v) => v < tD), pale = mk((v) => v > tP);
  draw(g, tint(sil, C.vivid));
  snap('shape-mic', out);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, inter(src, sil)); snap('place-drive', p); }
  draw(g, tint(dark, C.dark)); draw(g, tint(pale, C.pale));
  snap('step-thr-1', out);
  // the one headlight: the brightest spot of the road photo inside the microphone, a small square of the highlight
  {
    const sb = blurred(inter(src, sil), 6), d = sb.g.getImageData(0, 0, WK, HK).data; let best = -1, bx = 0, by = 0;
    for (let y = Math.round(top * K); y < bot * K; y += 2) for (let x = Math.round(mx * K); x < (mx + mw) * K; x += 2) { const q = (y * WK + x) * 4; if (d[q + 3] < 250) continue; const l = d[q] + d[q + 1] + d[q + 2]; if (l > best) { best = l; bx = x / K; by = y / K; } }
    const s = 16; g.fillStyle = C.hl; g.fillRect(Math.round(bx - s / 2), Math.round(by - s / 2), s, s);
    window.__hl = { bx, by };
  }
  snap('place-headlight', out);

  // small type either side of the microphone, middles on the sheet's centre line
  const t = { font: T, size: 16, weight: 400, lead: 0.9, color: C.text };
  const furn = ['(Daily Poster)', '(No. 070)', '(Friday 11 December)', '(BBC News)'];
  const room = mx - M - 32;   // 32 px clear of the microphone, so the subline holds four lines like the furniture
  const sub = balance(C.subline, { ...t, minW: Math.min(160, room), maxW: room, lines: [4, 4], strict: true });
  const probe = block(canvas().g, furn, M, 0, t), y0 = H / 2 - probe.h / 2;
  const smc = canvas();
  const fb = block(smc.g, furn, M, y0, t);
  const sbk = block(smc.g, sub.lines, W - M, y0, { ...t, align: 'right' });
  draw(g, tint(smc, C.text));
  snap('text-small', out);
  window.__info = { R, top, bot, mx, mw, fb, sbk, sub: sub.lines };

  // where the foot overlaps the tops of the letters, the microphone is in front
  const headShown = cut(head, sil);
  snapLines(tint(headShown, C.type), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 7022, wear: 0.16 * k, spread: Math.min(0.85, 0.3 * k) });
    printHead(gg, headShown, C.type, C.finish, { bg: C.bg, seed: 7023, wear: big.ink.wear * k, spread: Math.min(0.85, big.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 7024);
  snap('final', out);
  return out;
};
