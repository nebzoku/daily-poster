// No. 068 · Concept 3 · "The chemistry / of stamina" ×3 · TYPE, SCANNED PAPER AND HANDWRITING (type day).
// Composition: Toulouse-Lautrec's 1899 lithograph The Jockey fills the sheet below a strip of blank sky: a horse
//   and rider seen from behind, galloping away down the course, printed tone on tone in a pale shade of the ink so the
//   crayon strokes stay fine and the stone becomes our paper. Over it the headline, two lines in a plain sans in sentence case, is set three times,
//   identical, from the top margin to the bottom margin like three laps, each block ranged left with "The chemistry"
//   margin to margin and a thin info row just above it: the furniture over the first, a subline over each of the
//   others. Each line sits on its own tight strip of paper where the drawing behind it is busy. The jockey's cap is
//   the one spot of lime. Fox Talbot's signature is written into the open sky, and one strip of tape holds the bottom edge.
// Story in one line: a genetic quirk lets horses' cells turn hydrogen sulfide into energy, part of the hidden
//   chemistry behind their stamina.
// Everyday thing: a racehorse and jockey pounding down the straight, seen from the stands; laps of a course.
// Visual idea: endurance = the same thing, again and again, without fading. The headline is run three times over the
//   galloping horse, like laps, every one as strong as the first (Round 68's repeated block).
// Image: the Met's Toulouse-Lautrec, The Jockey (image-01, CC0): already one ink on pale stone, so it thresholds into
//   the scanned two-colour sheet without losing its line; the horse is unmistakable, straining away from us.
// Headline arrangement: the whole headline block repeated three times down the sheet with an info row over each
//   (Round 68), tight paper strips behind the lines where busyBehind says the drawing is busy.
// Type: Manrope Medium, sentence case, tight; Manrope small type.
// Finish and paper: letterpress on smooth: the lines bitten into a smooth card, the drawing like a fine litho.
// Mood check: energetic and clean; the repeats read as rhythm, not as an error.
window.POSTER = async () => {
  const C = __CW__; const N = 6803; seed(N);
  const D = 'Manrope', T = 'Manrope';
  await fonts([`500 100px "${D}"`, `400 16px "${T}"`]);
  const art = await media('media/2026-12-09/image-01-2160.jpg');
  const hand = await media(C.handSrc);
  const gx = (c) => M + c * COL, gy = (r) => M + r * ROW;
  const out = canvas(), g = out.g;
  sheet(g, C.paper, N);
  snap('bg', out);
  pencilGrid(g, [0, 8], [0, 8], N, 0.2);
  const txt = canvas(), shown = [];
  const sofar = (dr, ...ls) => { const p = canvas(); draw(p.g, out); if (dr) draw(p.g, tint(dr, C.ghost)); ls.forEach((l) => draw(p.g, tint(l, C.ink))); shown.forEach((s) => draw(p.g, s)); return p; };

  // the lithograph full bleed, thresholded and printed tone on tone (a pale tint of the ink), so the type in full ink
  // reads over it and the drawing still reads whole
  const box = { x: 0, y: C.offY, w: W, h: H };   // dropped so the cap falls in the gap under the first block; the sky above was blank stone
  const src = canvas(); cover(src.g, art, box, { crop: C.crop });
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, src); snap('place-litho', p); }
  const L = src;   // thresholded on the print's own values (the crayon is light, about 0.6 to 0.7 on stone at 0.85: ink below about 0.69)
  const draw0 = lumMask(L, C.thr, { blur: 0.4, invert: true });
  snap('step-thr-1', sofar(draw0));
  // the cap in the highlight: the dark mass of the jockey's cap
  const cx = (C.cap[0] - C.crop[0]) / C.crop[2] * W, cy = C.offY + (C.cap[1] - C.crop[1]) / C.crop[3] * H;
  const capArea = alphaThr(blurred((() => { const m = canvas(); m.g.fillStyle = '#fff'; m.g.beginPath(); m.g.ellipse(cx, cy, C.cap[2], C.cap[3], C.cap[4], 0, Math.PI * 2); m.g.fill(); return m; })(), 1), 0.5);
  // the head's own crayon mass (cap and hair, as Lautrec drew it): the connected ink round the cap's centre, inside a
  // wide ellipse that only crosses thin lines, so the lime keeps the drawing's edge rather than a drawn oval (Ben, 9 Dec)
  const near = inter(alphaThr(draw0, 0.5), capArea);
  const cap = (() => {
    const w = near.width, h = near.height, d = near.getContext('2d').getImageData(0, 0, w, h), a = d.data, seen = new Uint8Array(w * h);
    let sx = Math.round((cx + C.capSeed[0]) * K), sy = Math.round((cy + C.capSeed[1]) * K), best = -1, bd = 1e9;
    for (let j = -40; j <= 40; j++) for (let i = -40; i <= 40; i++) { const q = (sy + j) * w + sx + i; if (a[q * 4 + 3] > 128 && i * i + j * j < bd) { bd = i * i + j * j; best = q; } }
    if (best >= 0) { const st = [best]; seen[best] = 1; while (st.length) { const q = st.pop(); const x = q % w; for (const r of [q - 1, q + 1, q - w, q + w]) { if (r < 0 || r >= w * h || seen[r] || a[r * 4 + 3] < 128) continue; if ((r === q - 1 && x === 0) || (r === q + 1 && x === w - 1)) continue; seen[r] = 1; st.push(r); } } }
    for (let i = 0; i < w * h; i++) if (!seen[i]) a[i * 4 + 3] = 0;
    const o = canvas(w / K, h / K); o.g.putImageData(d, 0, 0); return o;
  })();

  // the headline block, three times: info row (16 px) above each, the first row on the top margin, the last block's
  // ink on the bottom margin
  const HS = inkSafe(['The chemistry', 'of stamina'], { font: D, weight: 500, size: 160, gap: 10, minGap: 5, word: 0.22 }, W - 2 * M, { finish: C.finish });
  const lines = HS.lines, base = (t) => t.base - t.box.y;
  const pitch = Math.max(interlockPitch(lines[0], 'L', lines[1], 'L', 8), C.pitchMin * HS.size);
  const blockH = base(lines[0]) + pitch + (lines[1].box.h - base(lines[1]));
  const rowH = 12 + C.rowGap;                                     // the info row's cap height and the gap to the headline
  const head = canvas(), R = [], tops = [];
  for (let k = 0; k < 3; k++) {
    const top = M + rowH + (H - 2 * M - rowH - blockH) * k / 2; tops.push(top);
    lines.forEach((tl, i) => { R.push(place(head, tl, { left: M, top: top + base(lines[0]) + i * pitch - base(tl) })); });
  }
  // tight strips of paper behind the lines that sit on busy drawing (Round 68)
  const ground = sofar(draw0), busy = R.map((r) => busyBehind(ground, r));
  const pick = R.map((r, i) => (busy[i] > C.busy ? i : -1)).filter((i) => i >= 0);
  const fills = typeFill(head, pick.map((i) => R[i]), { mode: 'box', lines: pick.map((i) => lines[i % 2]), padX: 0.1, padY: 0.08 });
  // info rows: one line each, ranged left on the left margin, a tight strip under each where the drawing is busy
  const t = { font: T, size: 16, weight: 400, color: '#fff' };
  const rows = ['(Daily Poster) (No. 068) (Wednesday 9 December) (The Guardian)',
    'A new study finds horses can use hydrogen sulfide to make energy, thanks to a genetic quirk.',
    'Scientists say the discovery adds a hidden biochemical layer to the strength and speed of horses.'];
  const rowFill = canvas();
  rows.forEach((s, k) => {
    const y = tops[k] - rowH;
    const r = block(txt.g, [s], M, y, t);
    const rr = r && r.w ? r : { x: M, y, w: setOptical(s, { font: T, size: 16, weight: 400, gap: 0 }).box.w, h: 12 };
    const strip = { x: rr.x - 4, y: y - 4, w: rr.w + 8, h: 21 };
    if (busyBehind(ground, strip) > 0.04) { rowFill.g.fillStyle = '#fff'; rowFill.g.fillRect(strip.x, strip.y, strip.w, strip.h); }
  });
  const paperM = union(fills, rowFill);
  const ink = cut(draw0, union(paperM, cap));
  shown.push(tint(cap, C.hl));
  // the small type goes in over the untouched drawing first, then the tight strips arrive as the fix (Round 47)
  snap('text-rows', sofar(draw0, txt));
  snap('step-strip-1', sofar(ink, txt));

  const [preset, w0, sp0] = sheetProcess(C.finish) || ['crisp'];
  const fade = { from: [0.9, 0.0], to: [0.1, 1.0], min: 0.72 };
  const pr = (gg, k) => {
    draw(gg, fadedInk(lightInk(ink, 0.1 * k, N + 1), C.ghost, N, { ...fade, min: 0.86 }));   // the crayon line is too fine for a heavy process: a light ink keeps it
    draw(gg, tint(IM.print(cap, preset, { wear: w0 * 0.3 * k, spread: sp0 * 0.3 * k, seed: N + 5 }), C.hl));
    draw(gg, fadedInk(lightInk(txt, 0.1, N + 2), C.ink, N, fade));
    printHead(gg, fadedInk(head, '#ffffff', N, fade), C.ink, C.finish, { bg: C.paper, seed: N + 4 });
  };
  snapLines(tint(head, C.ink), R);
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, N);
  vtape(g, gx(C.tapeCol), C.tapeEnd || 'top', C.tape, N, 130);
  snap('place-tape', out);
  handwriting(g, hand, C.handAt, { crop: C.handCrop, rot: -0.05, thr: 0.12, colour: C.hand, op: C.handOp || 'multiply' });
  snap('place-hand', out);
  scan(g, N, { amount: 1.2 });
  snap('final', out);
  return out;
};
