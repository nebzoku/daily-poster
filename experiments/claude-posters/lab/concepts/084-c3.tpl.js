// No. 084 · Concept 3 · "ISLAND / OF A / HUNDRED / MILLION / CRABS" · TYPE, SCANNED PAPER AND HANDWRITING (type day).
// Composition: One sheet of off-white paper, folded and scanned, set like a page from a ledger: five lines of tall,
//   high-contrast serif capitals, one word or phrase to a line, each standing on a hairline rule that runs margin to
//   margin, ranged left, the block filling the lower two thirds and ending with CRABS on the bottom margin. HUNDRED and
//   MILLION run edge to edge; the short lines leave room at their ends, where the subline is tucked in after OF A. The
//   top third is open paper with faint pencil lines on the grid, like the top of an envelope: the furniture in the top
//   left corner like an address and, in the top right corner, a small perforated postage stamp printed in the violet
//   hint, a crab looking straight out of it in the bare paper. Everything else is one green ink.
// Story in one line: a Scotland-based scientist is spending Christmas on Christmas Island, home to around 100 million
//   crabs.
// Everyday thing: a Christmas card or letter from far away, stamp in the corner; a ledger that counts things.
// Visual idea: the poster is the letter home: the count written out like an entry in a ledger, and the crab arriving
//   as the stamp, the one bit of colour, the way a stamp is the first thing you look at on an envelope from abroad.
//   Ledger + stamp = news from Christmas Island.
// Image: a red crab on volcanic rock looking straight at the camera (design-07, Unsplash), the brief's clearest face of
//   a crab; separated from the grey rock by its red, so the shell's yellow stripes drop out as engraving lines, two
//   colours, inside a perforated stamp.
// Headline arrangement: ledger lines (Round 19's Vinho Verde move), ranged left, a block from the open top third to
//   the bottom margin.
// Type: Bodoni Moda (the brief's display face, Owen Earl / indestructible type*) Bold in ALL CAPS: a serif "only works
//   big in all caps", and the Didone's hairlines and wedges read like an engraved ledger heading; the brief's reason
//   ("graceful, slightly theatrical") holds. Small type in the brief's Jost.
// Highlight: the stamp.
// Finish and paper: inked-deboss on smooth: the capitals pressed into a smooth card, like an engraved letterhead.
// Mood check: warm and a little wry, a Christmas letter from somewhere strange.
window.POSTER = async () => {
  const C = __CW__; const N = 8431; seed(N);
  const D = 'Bodoni Moda', T = 'Jost';
  await fonts([`700 100px "${D}"`, `500 16px "${T}"`]);
  const crabIm = await img('/experiments/claude-posters/lab/concepts/084-stamp-crab-07.png');   // design-07's crab: its red (r well above g) picked out from the grey rock, the shell's stripes dropping out
  const X32 = (c) => M + c * GX32, Y32 = (r) => M + r * GY32;
  const out = canvas(), g = out.g;
  sheet(g, C.paper, N);
  snap('bg', out);
  pencilGrid(g, [0, 4, 8], [0, 2], N, 0.18);

  // the ledger: five lines at one size, HUNDRED / MILLION edge to edge, ranged left, from C.topRow down to the bottom
  // margin at an even pitch, each on a hairline rule
  const words = ['ISLAND', 'OF A', 'HUNDRED', 'MILLION', 'CRABS'];
  const HS = inkSafe(words, { font: D, weight: 700, size: 200, gap: C.gap, minGap: 4, word: 0.3 }, W - 2 * M, { finish: C.finish });
  const L = HS.lines, base = (t) => t.base - t.box.y;
  const capH = (() => { const h = setOptical('H', { ...L[0].o }); return h.base - h.box.y; })();
  const bN = H - M - (L[4].box.h - base(L[4])), b0 = Y32(C.topRow) + capH, pitch = (bN - b0) / 4;
  const head = canvas(), R = L.map((t, i) => place(head, t, { left: M, top: b0 + i * pitch - base(t) }));
  console.log('head', HS.size, 'pitch', pitch.toFixed(1), JSON.stringify(R.map((r) => [r.x, r.y, r.w, r.h].map(Math.round))), JSON.stringify(HS.ink));
  // the rules: a hairline under each line, C.ruleGap below its baseline (the last one under CRABS sits off the page
  // bottom, so only four)
  const rules = canvas(); rules.g.fillStyle = '#fff';
  for (let i = 0; i < 4; i++) { rules.g.fillRect(M, b0 + i * pitch + C.ruleGap, W - 2 * M, C.rule); }
  draw(g, tint(rules, C.ink));
  snap('shape-rules', out);

  // the stamp: a perforated rectangle in the hint, the crab inside it in the same ink, the photo's red picked out
  const sb = g32(C.stamp.col, 0, C.stamp.w, C.stamp.h);
  const stamp = stampMask(crabIm, sb, C.stamp);
  draw(g, tint(stamp, C.hl));
  snap('place-stamp', out);

  // small type: furniture top left on the top margin; the subline tucked after OF A, ranged right, its last baseline on
  // that line's baseline
  const t = { font: T, size: 16, weight: 500, color: C.ink };
  const fb = block(g, C.furniture, M, M, t);
  const sub = balance(C.subline, { ...t, minW: 160, maxW: 330, lines: [C.furniture.length, C.furniture.length], strict: true });
  const slb = block(g, sub.lines, W - M, b0 + pitch, { ...t, align: 'right', anchor: 'bottom' });
  console.log('sub', JSON.stringify(sub.lines), JSON.stringify(slb), 'OF A ends', Math.round(R[1].x + R[1].w), 'stamp', JSON.stringify(sb));
  snap('text-small', out);

  snapLines(tint(head, C.ink), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: N + 2, bg: C.paper, wear: 0.08 * k, spread: Math.min(0.85, 0.14 * k) });
    printHead(gg, head, C.ink, C.finish, { bg: C.paper, seed: N + 3, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, N);
  scan(g, N, { amount: 1.0 });
  snap('final', out);
  window.__info = { size: HS.size, R, sb };
  return out;
};

// A postage stamp in rect r: the paper of the stamp is left bare inside a frame of solid ink with a perforated (scalloped)
// outer edge; inside, the crab (a mask made from the photo's red, so the shell's stripes and highlights drop out like
// engraved lines).
function stampMask(im, r, s) {
  const m = canvas(), mg = m.g; mg.fillStyle = '#fff';
  mg.fillRect(r.x, r.y, r.w, r.h);
  // perforations: half-circles bitten out of every edge
  const p = s.perf, n = Math.round(r.w / (p * 2.6)), k = Math.round(r.h / (p * 2.6));
  mg.globalCompositeOperation = 'destination-out';
  for (let i = 0; i <= n; i++) { const x = r.x + i * r.w / n; mg.beginPath(); mg.arc(x, r.y, p, 0, 7); mg.arc(x, r.y + r.h, p, 0, 7); mg.fill(); }
  for (let j = 0; j <= k; j++) { const y = r.y + j * r.h / k; mg.beginPath(); mg.arc(r.x, y, p, 0, 7); mg.arc(r.x + r.w, y, p, 0, 7); mg.fill(); }
  // the window: bare paper inside the frame
  const fr = s.frame, win = { x: r.x + fr, y: r.y + fr, w: r.w - 2 * fr, h: r.h - 2 * fr };
  mg.fillRect(win.x, win.y, win.w, win.h);
  mg.globalCompositeOperation = 'source-over';
  // the picture: a solid field of ink inside a hairline gap, the crab knocked out of it in the paper, zoomed in
  const ib = { x: win.x + s.gap, y: win.y + s.gap, w: win.w - 2 * s.gap, h: win.h - 2 * s.gap };
  mg.fillRect(ib.x, ib.y, ib.w, ib.h);
  mg.save(); mg.beginPath(); mg.rect(ib.x, ib.y, ib.w, ib.h); mg.clip();
  const z = s.zoom, zw = ib.w * z, zh = ib.h * z;
  mg.globalCompositeOperation = 'destination-out';
  mg.drawImage(im, ib.x + ib.w * s.cx - zw * s.cx, ib.y + ib.h * s.cy - zh * s.cy, zw, zh);
  mg.restore();
  return alphaThr(m, 0.5);
}
