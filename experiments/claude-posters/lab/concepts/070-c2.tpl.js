// No. 070 · Concept 2 · "ODE TO THE / M62" · CLASSIC (illustrated day without scamps).
// Composition: An off-white sheet like plain stock. A tall old stage microphone stands dead centre, the full height of
//   the middle of the sheet, a solid silhouette in the vivid with a night drive printed inside its head: only the
//   light of it, one long tail-light curve in the pale sweeping across the grille. The microphone's round
//   foot stands on a giant M62 set edge to edge on the bottom margin, like a mic stand on a stage, standing on
//   the tops of the letters, hiding none of them. ODE TO THE sits small and centred on the top margin. The furniture and the subline sit
//   either side of the microphone with their middles on the sheet's centre line. One headlight on the curve is the
//   highlight. Most of the sheet is open paper.
// Story in one line: a spoken-word ode to a motorway is the first performance to win the Turner Prize.
// Everyday thing: a microphone on a stand (spoken word, a reading, an open mic) and a road number everyone in the north
//   knows from the signs.
// Visual idea (microphone + night drive = a performance made of a motorway): the voice and the road in one object.
// Image: the brief's 3D vintage microphone (object-3) for the silhouette, filled with design-05 (a single light trail
//   curving through dark trees at night): the drive inside the voice.
// Headline arrangement: one word giant, the rest small (M62 edge to edge on the bottom margin, ODE TO THE centred on the
//   top margin), centred because the microphone is centred (Round 59). The microphone stands on the type, in front of it.
// Type: Terminal Grotesque caps; Martian Mono small type.
// Finish and paper: letterpress on uncoated: a printed programme for a reading, pressed into soft stock.
// Mood check: quiet, intimate, a little reverent, with the paper keeping it light (Round 42 paper ground).
window.POSTER = async () => {
  const C = __CW__;
  seed(7021);
  const D = 'Terminal Grotesque', T = 'Martian Mono';
  await fonts([`400 100px "${D}"`, `400 16px "${T}"`]);
  const mic = trim(await media('media/2026-12-11/object-3.png'));
  const pic = await media('media/2026-12-11/design-05-2160.jpg');
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the type first, to know where the microphone stands
  const big = inkSafe(['M62'], { font: D, weight: 400, size: 560, gap: C.gapBig ?? 16, minGap: 8, word: 0.25 }, W - 2 * M, { finish: C.finish, preset: 'letterpress', wear: 0.1, spread: 0.18 });
  const sm1 = inkSafe(['ODE TO THE'], { font: D, weight: 400, size: 136, gap: 12, minGap: 6, word: 0.25 }, C.smallW ?? COL * 4, { finish: C.finish, preset: 'letterpress', wear: 0.1, spread: 0.18 });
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
  // the capsule: from the top down to the row where the silhouette narrows to the stem
  const capBot = (() => {
    const d = sil.g.getImageData(0, 0, W * K, H * K).data, wAt = (y) => { let n = 0; for (let x = Math.round(mx * K); x < (mx + mw) * K; x++) if (d[(Math.round(y * K) * W * K + x) * 4 + 3] > 128) n++; return n / K; };
    let y = top + mh * 0.2; while (y < bot && wAt(y) > mw * 0.6) y += 2; return y;
  })();
  const capM = inter(sil, rectMask({ x: 0, y: top, w: W, h: capBot - top }));
  // the night drive inside the capsule: the dark of the night left in the vivid (C.td 0), only the light trail printed,
  // in the pale, sweeping through the head like a voice
  const box = { x: mx, y: top, w: mw, h: capBot - top };
  const src = boxed(pic, box, { crop: C.crop });
  const dark = inter(lumMask(src, 1 - C.td, { invert: true, blur: 0.8 }), capM);   // invert compares 1 - lum
  const pale = inter(lumMask(src, C.tp, { blur: 0.6 }), capM);
  draw(g, tint(sil, C.vivid));
  snap('shape-mic', out);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, inter(src, capM)); snap('place-drive', p); }
  if (C.td > 0) draw(g, tint(dark, C.dark));
  draw(g, tint(pale, C.pale));
  snap('step-thr-1', out);
  // the one headlight: the brightest spot of the trail, a small square of the highlight
  {
    const sb = blurred(inter(src, capM), 6), d = sb.g.getImageData(0, 0, W * K, H * K).data; let best = -1, bx = 0, by = 0;
    for (let y = Math.round(top * K); y < capBot * K; y += 2) for (let x = Math.round(mx * K); x < (mx + mw) * K; x += 2) { const q = (y * W * K + x) * 4; if (d[q + 3] < 250) continue; const l = d[q] + d[q + 1] + d[q + 2]; if (l > best) { best = l; bx = x / K; by = y / K; } }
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
