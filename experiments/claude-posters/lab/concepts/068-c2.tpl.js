// No. 068 · Concept 2 · "BORN / TO / RUN // ON / SULFUR" · TYPE, SCANNED PAPER AND HANDWRITING (type day).
// Composition: Five heavy sans words, one per line, all at one size: BORN, TO and RUN stacked tight on the top margin,
//   ON and SULFUR on the bottom margin, everything ranged left and SULFUR running margin to margin. Across the middle,
//   and up into the short words, a white horse in full stride is printed into the sheet's one ink, head up,
//   pointing right the way the line reads, over a faint pencil measuring grid ruled on every column and row like a
//   chronophotograph's backdrop. Where a letter crosses the horse it flips to the paper. Its eye is the one spot of
//   lime. The furniture sits beside TO and the subline beside ON, both ranged right on the right margin; a line of
//   Fox Talbot's handwriting crosses the open paper at the top right, and one strip of tape holds the top edge.
// Story in one line: the horse's famed speed and stamina may partly run on hydrogen sulfide, thanks to a genetic quirk.
// Everyday thing: "Born to Run", the song everyone can sing; a horse galloping flat out.
// Visual idea: the galloping horse + the song title bent to the brief = what it was built to run on. The horse runs
//   through the words as if through the finishing line, and the measuring grid (digest w50: chronophotography under
//   the type, a faint measuring grid, the body pointing the way the eye reads) makes it a study of a body in motion.
// Image: design-02, a white horse cantering past a dark wood (Helena Lopes, Unsplash): the brief's clearest full
//   stride, side on; the pale coat against the dark trees lifts out as one clean silhouette, legs and halter included.
//   (The chestnut in long grass was tried first: its legs vanish in the grass.)
// Headline arrangement: the stretched one-word-per-line headline in its top-and-bottom form (Round 46), ranged left.
// Type: Manrope ExtraBold, all caps (the pairing swapped: the text face as the headline; the morning's sans caps).
// Finish and paper: screen on newsprint: a race-day bill pulled through a screen onto cheap paper.
// Mood check: fast, bright, a little cheeky; the horse proud, not comic.
window.POSTER = async () => {
  const C = __CW__; const N = 6802; seed(N);
  const D = 'Manrope', T = 'Manrope';
  await fonts([`800 100px "${D}"`, `400 16px "${T}"`]);
  const horseIm = await media('media/2026-12-09/design-02-2160.jpg');
  const hand = await media(C.handSrc);
  const gx = (c) => M + c * COL, gy = (r) => M + r * ROW;
  const out = canvas(), g = out.g;
  sheet(g, C.paper, N);
  snap('bg', out);
  pencilGrid(g, [0, 1, 2, 3, 4, 5, 6, 7, 8], [0, 1, 2, 3, 4, 5, 6, 7, 8], N, 0.2);
  const txt = canvas(), shown = [];
  const sofar = (...ls) => { const p = canvas(); draw(p.g, out); ls.forEach((l) => draw(p.g, tint(l, C.ink))); shown.forEach((s) => draw(p.g, s)); return p; };

  // the headline: top block BORN / TO / RUN, bottom block ON / SULFUR, ranged left, SULFUR edge to edge
  const words = ['BORN', 'TO', 'RUN', 'ON', 'SULFUR'];
  const HS = inkSafe(words, { font: D, weight: 800, size: 240, gap: 14, minGap: 7, word: 0.2 }, W - 2 * M, { finish: C.finish });
  const head = canvas(), R = pinBlocks(head, HS.lines, ['L', 'L', 'L', 'L', 'L'], 3, C.lead);

  // the horse: the photo across the full width, its body in the middle between the blocks
  const hbox = { x: C.hx, y: C.hy, w: C.hw, h: C.hw * 1067 / 1600 };
  const src = canvas(); clip(src.g, hbox, () => cover(src.g, horseIm, hbox, {}));
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, src); snap('place-horse', p); }
  const L = levels(src, 0.02, 0.98);
  // the grass below the belly is faded out: only the horse and the tops of the grass round its legs stay
  const keep = canvas(); { const gk = keep.g, gr = gk.createLinearGradient(0, hbox.y + hbox.h * C.grassFrom, 0, hbox.y + hbox.h * C.grassTo); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); gk.fillStyle = gr; gk.fillRect(0, 0, W, H); }
  // the white horse against the dark wood: bright AND grey (the coat), never the green leaves or the sunlit grass
  const warm = canvas(); { draw(warm.g, src); const id = warm.g.getImageData(0, 0, warm.width, warm.height), d = id.data; for (let i = 0; i < d.length; i += 4) { const l = (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255, sat = (Math.max(d[i], d[i + 1], d[i + 2]) - Math.min(d[i], d[i + 1], d[i + 2])) / 255, on = d[i + 3] > 0 && l > C.thr && sat < C.sat; d[i] = d[i + 1] = d[i + 2] = 255; d[i + 3] = on ? 255 : 0; } warm.g.putImageData(id, 0, 0); }
  const raw = alphaThr(blurred(warm, 0.8), 0.5);
  const fadeMask = cut(alphaThr(blurred(alphaThr(blurred(raw, C.close), 0.35), 1), 0.5), rectMask({ x: 0, y: hbox.y + hbox.h * C.ground, w: W, h: H }));   // closed a little so the shaded legs hold on; the sunlit ground below the hooves cut away
  // only the horse's one main shape: loose specks of grass and cloud are dropped
  const largest = (c) => {
    const w = c.width, h = c.height, d = c.getContext('2d').getImageData(0, 0, w, h), a = d.data, lab = new Int32Array(w * h); let best = 0, bestN = 0, id = 0;
    for (let i = 0; i < w * h; i++) { if (lab[i] || a[i * 4 + 3] < 128) continue; id++; let n = 0; const st = [i]; lab[i] = id;
      while (st.length) { const q = st.pop(); n++; const x = q % w; for (const r of [q - 1, q + 1, q - w, q + w]) { if (r < 0 || r >= w * h || lab[r] || a[r * 4 + 3] < 128) continue; if ((r === q - 1 && x === 0) || (r === q + 1 && x === w - 1)) continue; lab[r] = id; st.push(r); } }
      if (n > bestN) { bestN = n; best = id; } }
    for (let i = 0; i < w * h; i++) if (lab[i] !== best) a[i * 4 + 3] = 0;
    const o = canvas(w / K, h / K); o.g.putImageData(d, 0, 0); return o;
  };
  const horseInk = largest(fadeMask);
  snap('step-thr-1', sofar(horseInk));
  // the eye in the highlight, cut from the threshold's own dark
  const ex = hbox.x + C.eye[0] * hbox.w, ey = hbox.y + C.eye[1] * hbox.h;
  const eyeM = inter(circleMask(ex, ey, C.eye[2]), horseInk);
  const eye = alphaThr(blurred(circleMask(ex, ey, C.eye[2] * 0.8), 1), 0.5);
  const horseOut = cut(horseInk, eye);
  shown.push(tint(eye, C.hl));
  snap('place-eye', sofar(horseOut));

  // where a letter crosses the horse it flips to the paper
  const onInk = inter(head, horseOut), onPaper = cut(head, horseOut);

  // small type beside the short words, ranged right on the right margin: furniture by TO (first cap on TO's cap line),
  // the subline by ON (last baseline on ON's baseline)
  const t = { font: T, size: 16, weight: 400, color: '#fff' };
  const capTop = (i) => R[i].y;
  const fur = ['(Daily Poster)', '(No. 068)', '(Wednesday 9 December)', '(The Guardian)'];
  block(txt.g, fur, W - M, capTop(1), { ...t, align: 'right' });
  snap('text-furniture', sofar(horseOut, txt));
  const sub = balance('The chemical is better known for its smell, yet it may help power equine endurance.', { ...t, minW: 160, maxW: 200, lines: [4, 4], strict: true });
  const baseOn = R[3].y + (HS.lines[3].base - HS.lines[3].box.y);
  const subTop = baseOn - (3 * 16 * 0.9 * 1.0) - 16 * 0.72;
  block(txt.g, sub.lines, W - M, subTop + C.subNudge, { ...t, align: 'right' });
  snap('text-sub', sofar(horseOut, txt));
  const txtOnInk = inter(txt, horseOut), txtOnPaper = cut(txt, horseOut);

  const [preset, w0, sp0] = sheetProcess(C.finish) || ['crisp'];
  const fade = { from: [0.8, 0.0], to: [0.2, 1.0], min: 0.76 };
  const pr = (gg, k) => {
    draw(gg, fadedInk(IM.print(horseOut, preset, { wear: w0 * 0.5 * k, spread: Math.min(0.85, sp0 * 0.4 * k), seed: N + 1 }), C.ink, N, fade));
    draw(gg, tint(IM.print(eye, preset, { wear: w0 * 0.3 * k, spread: sp0 * 0.3 * k, seed: N + 5 }), C.hl));
    draw(gg, fadedInk(lightInk(txtOnPaper, 0.1, N + 2), C.ink, N, fade));
    draw(gg, tint(lightInk(txtOnInk, 0.1, N + 3), C.paper));
    printHead(gg, fadedInk(onPaper, '#ffffff', N, fade), C.ink, C.finish, { bg: C.paper, seed: N + 4 });
    printHead(gg, onInk, C.paper, C.finish, { bg: C.ink, seed: N + 6 });
  };
  snapLines(tint(head, C.ink), R);
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, N);
  vtape(g, gx(C.tapeCol), 'top', C.tape, N, 150);
  snap('place-tape', out);
  handwriting(g, hand, C.handAt, { crop: C.handCrop, rot: -0.03, thr: 0.13, colour: C.hand, op: C.handOp || 'multiply' });
  snap('place-hand', out);
  scan(g, N, { amount: 1.2 });
  snap('final', out);
  return out;
};
