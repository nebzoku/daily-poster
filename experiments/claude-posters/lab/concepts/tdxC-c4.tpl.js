// TEST tdxC · Concept 4 · DESCRIBED (ben-12) on brief 2026-12-11 (No. 070) · "An hour / of headlights"
// grid: 32
// Composition: A deep plum night. An hour / of headlights sits as a tight block on the top margin in Martian Mono
//   Medium, sentence case, "of headlights" edge to edge. Below it the story's words are scattered across the sheet
//   in tiny mono type, word by word on the fine grid, some rows packed close, others spread wide like cars thinning
//   out on a motorway at night, still reading left to right, top to bottom. A few short pale bars sit between words
//   like lane markings. Low in the middle, a set of flattened concentric ellipses in magenta spreads across the words
//   like the glow of approaching headlights, with a small solid yellow ellipse at their centre, the one highlight.
// Description ben-12 (mono; small typewriter mono): taken: tiny monospaced words scattered in uneven rows, short
//   solid rules interrupting them, and flattened concentric ellipses as the focal point. Changed: the warped line
//   mesh is left out (one idea), the headline is added at display size in the same mono, and the ellipses become a
//   headlight glow with a solid centre.
// Type class: mono, matched to the brief's Martian Mono (text face, used for the headline as well).
// Story: an hour-long spoken-word ode to a night drive on the M62 has won the Turner Prize.
// Everyday thing: a motorway at night, words scrolling past like the white lines.
// Visual idea (a spoken poem's words strung along like traffic + one approaching glow = an hour of headlights).
// Image: none: type, rules and drawn ellipses only (no subject drawn in code; the ellipses are a diagram of light).
// Finish and paper: copy on photocopy. Mood: hypnotic, late, a little lonely.
window.POSTER = async () => {
  const C = __CW__;
  seed(9401);
  const D = 'Martian Mono', T = 'Martian Mono';
  await fonts([`500 100px "${D}"`, `400 16px "${T}"`]);
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  const HS = inkSafe(['An hour', 'of headlights'], { font: D, weight: 500, size: 120, gap: C.gap ?? 4, minGap: 3, word: 0.2 }, W - 2 * M, { finish: C.finish });
  const head = canvas(), R = pinInterlock(head, HS.lines, ['L', 'L'], 2, 8);
  HS.lines.forEach((l) => console.log(l.text, Math.round(l.box.w), HS.size));

  // the ellipses: flattened, concentric, centred on the fine-grid row 25
  const ex = W / 2, ey = M + 25 * GY32;
  const el = canvas(), eg = el.g; eg.strokeStyle = C.mid; eg.lineWidth = 2;
  for (let k = 1; k <= 9; k++) { const rx = k * 2.5 * GX32 - 20; eg.beginPath(); eg.ellipse(ex, ey, rx, rx * 0.16, 0, 0, Math.PI * 2); eg.stroke(); }
  draw(g, el);
  snap('shape-ellipses', out);
  g.fillStyle = C.hl; g.beginPath(); g.ellipse(ex, ey, 30, 30 * 0.32, 0, 0, Math.PI * 2); g.fill();
  snap('place-light', out);

  // scattered words: sublines 1 then 3, in reading order, on fine-grid columns, rows alternating packed and spread
  const words = (C.sublines[0] + ' ' + C.sublines[2]).split(/\s+/);
  const tg = canvas(10, 10).g; tg.font = `400 16px "${T}"`;
  const sm = canvas(), sg = sm.g; sg.font = `400 16px "${T}"`; sg.fillStyle = C.text; sg.letterSpacing = `${-20 * 16 / 1000}px`;
  const bars = canvas(); bars.g.fillStyle = C.text;
  let row = Math.ceil((R[1].y + R[1].h + 48 - M) / GY32), col = 0, i = 0, packed = true, placed = [];
  while (i < words.length && row < 31) {
    const yb = M + row * GY32 + 11;
    if (Math.abs(yb - ey) < 24) { row++; continue; }   // keep the row through the light's centre clear
    col = packed ? Math.floor(rand() * 3) : Math.floor(rand() * 2);
    while (i < words.length) {
      const w = words[i], cw = Math.ceil((tg.measureText(w).width + 8) / GX32);
      if (col + cw > 32) break;
      sg.fillText(w, M + col * GX32, yb); placed.push(w);
      col += cw + (packed ? 0 : 1 + Math.floor(rand() * 4));
      if (!packed && rand() < 0.18 && col < 28) { bars.g.fillRect(M + col * GX32, yb - 7, 2 * GX32 - 6, 4); col += 2; }
      i++;
    }
    row += packed ? 1 : 2; packed = !packed;
  }
  console.log('placed', placed.length, 'of', words.length, 'last row', row);
  draw(g, bars); draw(g, sm);
  snap('text-small', out);
  // furniture on the bottom margin, ranged left; subline 2 ranged right
  const tx = { font: T, size: 16, weight: 400, lead: 1.15, color: C.text };
  const fu = canvas();
  block(fu.g, ['(Daily Poster)', '(No. 070)', '(Friday 11 December)', '(BBC News)'], M, H - M, { ...tx, anchor: 'bottom' });
  const s2 = balance(C.sublines[1], { ...tx, minW: GX32 * 8, maxW: GX32 * 11, lines: [4, 4], strict: true });
  block(fu.g, s2.lines, W - M, H - M, { ...tx, align: 'right', anchor: 'bottom' });
  draw(g, fu);
  snap('text-furniture', out);
  window.__info = { R, size: HS.size, placed: placed.length, total: words.length, row };

  snapLines(tint(head, C.type), R);
  const inkW = Number.isFinite(HS.ink.wear) ? HS.ink.wear : 0.3, inkS = Number.isFinite(HS.ink.spread) ? HS.ink.spread : 0.3;
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 9402, wear: 0.16 * k, spread: Math.min(0.85, 0.3 * k) });
    printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: 9403, wear: inkW * k, spread: Math.min(0.85, inkS * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 9404);
  snap('final', out);
  return out;
};
