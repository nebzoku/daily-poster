// TEST tdxA · Concept 4 · DESCRIBED (ben-04) on brief 2026-12-12 (No. 071) · "A sky full / of Geminids"
// grid: 32
// Composition: The sheet is split by one hard vertical edge, eleven 32-grid columns in from the left. The right two
//   thirds are a flat field of violet running off the top, right and bottom edges, and across it A sky full of Geminids
//   is set enormous in Instrument Serif italic, pale lilac, tilted up to the right like the path of a shooting star and
//   cropped by the field's edges, the thick and thin strokes of the italic doing the streaking. One short lime streak,
//   parallel to the words, is the only other mark. The left third is pale paper holding four small, orderly groups
//   stacked down the 32 grid, each a tiny italic number with a few lines of text under it: the furniture and the three
//   sublines.
// Description ben-04 (type: italic serif with high contrast, very large; tiny text). Taken: the two-thirds colour
//   panel carrying huge cropped italic serif words on a diagonal, against a pale strip of small ordered information
//   groups, meeting at a hard edge. Changed: the strip moves to the left and the panel to the right; the diagonal is
//   the meteor's path, rising, so the type is the streak; the small text stays upright and readable instead of turned
//   sideways; one lime streak added as the highlight.
// Story: the Geminid meteor shower peaks this weekend. Everyday thing: lying back and seeing a streak cross the sky.
// Type: Instrument Serif Italic (the brief's display serif, in its italic, matching the description's italic serif);
//   Inter Tight for the small text, Instrument Serif Italic for the group numbers.
// Finish and paper: screen on rough. Mood: lively, night-time, a little romantic.
window.POSTER = async () => {
  const C = __CW__;
  seed(9401);
  const ff = new FontFace('Instrument Serif Italic', 'url(node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2)');
  document.fonts.add(await ff.load());
  const D = 'Instrument Serif Italic', T = 'Inter Tight';
  await fonts([`400 100px "${D}"`, `400 16px "${T}"`]);
  const out = canvas(), g = out.g;
  g.fillStyle = C.paper; g.fillRect(0, 0, W, H);
  snap('bg', out);
  const ex = M + (C.split ?? 11) * GX32;   // the hard edge, on a 32-grid column line
  g.fillStyle = C.panel; g.fillRect(ex, 0, W - ex, H);
  snap('shape-panel', out);

  // the headline: two lines at one size, tilted up to the right, cropped by the panel
  const size = C.size ?? 336;
  const L = ['A sky full', 'of Geminids'].map((t) => setOptical(t, { font: D, size, weight: 400, gap: C.gap ?? 10, minGap: 4, word: 0.22 }));
  const lead = size * (C.lead ?? 0.84);
  const big = canvas(W * 2, H * 2);   // laid out flat first, then turned
  const cx = W, cy = H;
  L.forEach((t, i) => { const b = t.box; big.g.drawImage(t.c, cx - b.w / 2 - b.x + (i ? (C.shift ?? 120) : -(C.shift ?? 120)), cy - (t.base) + (i - 0.5) * lead + size * 0.35, t.c.width / K, t.c.height / K); });
  const head = canvas();
  const pcx = ex + (W - ex) / 2 + (C.dx ?? 0), pcy = H / 2 + (C.dy ?? 0);
  head.g.save(); head.g.beginPath(); head.g.rect(ex, 0, W - ex, H); head.g.clip();
  head.g.translate(pcx, pcy); head.g.rotate(-(C.angle ?? 24) * Math.PI / 180); head.g.drawImage(big, -cx, -cy, big.width / K, big.height / K);
  head.g.restore();
  // the lime streak: a thin tapered line parallel to the type, in the field's upper right
  const st = canvas(); st.g.save(); st.g.translate(C.streak?.[0] ?? W - 3 * GX32, C.streak?.[1] ?? 5 * GY32); st.g.rotate(-(C.angle ?? 24) * Math.PI / 180);
  st.g.fillStyle = '#fff'; st.g.beginPath(); st.g.moveTo(0, -3); st.g.lineTo(-(C.streakLen ?? 150), 0); st.g.lineTo(0, 3); st.g.closePath(); st.g.fill(); st.g.restore();
  draw(g, tint(st, C.hl));
  snap('place-streak', out);

  // the strip: four groups stacked down the 32 grid, each an italic number over its text
  const tx = { font: T, size: 16, weight: 400, lead: 1.2 };
  const sw = ex - M - 2 * GX32;
  const furn = ['(Daily Poster)', '(No. 071)', '(Saturday 12 December)', '(BBC News)'];
  const groups = [furn, ...C.sublines.map((s) => balance(s, { ...tx, minW: sw - 70, maxW: sw, lines: [4, 5] }).lines)];
  const sm = canvas(), nums = canvas();
  const pitch = Math.floor((H - 2 * M) / 4 / GY32) * GY32;   // each group starts on a 32-grid row, evenly down the strip
  groups.forEach((ls, i) => {
    const y = M + i * pitch;
    block(nums.g, [`(0${i + 1})`], M, y, { font: D, size: 24, weight: 400, lead: 1, track: 0 });
    block(sm.g, ls, M, y + GY32, tx);
  });
  draw(g, tint(nums, C.text)); draw(g, tint(sm, C.text));
  snap('text-small', out);
  window.__info = { ex, size, pitch };

  const R = [{ x: ex, y: 0, w: W - ex, h: H }];
  snapLines(tint(head, C.type), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 9402 });
    printHead(gg, head, C.type, C.finish, { bg: C.panel, seed: 9403 });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 9404);
  snap('final', out);
  return out;
};
