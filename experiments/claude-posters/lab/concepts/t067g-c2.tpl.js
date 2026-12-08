// TEST (Ben, 8 Dec 2026): a concept made from a written description of someone else's poster, reinterpreted for the
// day's brief. Description 2 (@grapharchive): large dark sans lines in three broad text groups across a deep
// reddish-brown page, filling its width; fainter rows of Chinese characters beneath and between them, a second,
// low-contrast layer; small cream slashes, dots and brackets scattered in the gaps in loose sequences; a compact date
// and address group at the foot.
// Reinterpretation for No. 067: the three groups are the brief's three headlines (one size, Rule 1), dark on a deep
// orange page; the faint layer is the Korean new-year greeting 새해 복 많이 받으세요 ("receive many blessings in the new
// year", what the calendars wish you), set in rows tone on tone; the cream marks are a calendar's ticks and tear marks;
// one of them, the sixth of February (Seollal), is blue. The foot is the furniture and the three sublines in a row.
// Finish and paper: screen on rough.
window.POSTER = async () => {
  const C = __CW__;
  seed(6711);
  const D = 'Instrument Sans', T = 'Instrument Sans', KR = 'Noto Sans CJK KR';
  await fonts([`700 100px "${D}"`, `500 16px "${T}"`, `700 40px "${KR}"`]);
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the faint layer: the greeting in rows across the whole sheet, tone on tone, rows on the doubled grid
  const greet = '새해 복 많이 받으세요';
  g.save(); g.font = `700 56px "${KR}"`; g.fillStyle = C.faint; g.textBaseline = 'alphabetic';
  const gw = g.measureText(greet + '   ').width;
  for (let r = 0; r < 16; r++) { const yb = M + (r + 1) * ROW2 - 18; for (let x = -((r * 173) % gw); x < W; x += gw) g.fillText(greet, x, yb); }
  g.restore();
  snap('place-greeting', out);

  // the three groups: each headline over two lines, one size for all, ranged left, edge to edge where it can
  const lines = C.groups.flat();
  const HS = inkSafe(lines, { font: D, weight: 700, size: 136, gap: 10, minGap: 4, word: 0.24 }, W - 2 * M, { preset: 'screen', wear: 0.07, spread: 0.15, finish: C.finish });
  const L = HS.lines, base = (t) => t.base - t.box.y;
  const head = canvas(), R = [];
  let k = 0;
  C.groups.forEach((grp, gi) => {
    let b = M + C.groupRows[gi] * ROW + base(L[k]);
    grp.forEach((_, j) => {
      const t = L[k];
      if (j) b += interlockPitch(L[k - 1], 'L', t, 'L', 10);
      R.push(place(head, t, { left: M, top: b - base(t) })); k++;
    });
  });

  // the marks: short loose runs of cream punctuation in the gaps between the groups, on the doubled grid
  const marks = ['/', '·', '(', ')', '—', '.', '/', ':'], sm = canvas();
  sm.g.font = `500 24px "${T}"`; sm.g.fillStyle = C.mark;
  const free = (x, y) => R.every((r) => x < r.x - 16 || x > r.x + r.w + 16 || y < r.y - 24 || y > r.y + r.h + 32);
  let blue = null;
  for (let n = 0; n < 9; n++) {
    let x = M + Math.floor(rand() * 14) * COL2, y = M + (1 + Math.floor(rand() * 13)) * ROW2;
    const len = 3 + Math.floor(rand() * 5);
    for (let i = 0; i < len; i++) {
      const xx = x + i * 28 + (rand() - 0.5) * 6, yy = y + (rand() - 0.5) * 10;
      if (!free(xx, yy) || xx > W - M - 16) continue;
      if (!blue && n === 4) { blue = [xx, yy]; sm.g.fillStyle = C.hl; sm.g.fillText('6', xx, yy); sm.g.fillStyle = C.mark; continue; }
      sm.g.fillText(marks[Math.floor(rand() * marks.length)], xx, yy);
    }
  }
  draw(g, sm);
  snap('place-marks', out);

  // the foot: furniture and the three sublines in four columns, last baselines on the bottom margin
  const t = { font: T, size: 16, weight: 500, lead: 0.9, color: C.text };
  block(g, C.furniture, M, H - M, { ...t, anchor: 'bottom' });
  C.sublines.forEach((s, i) => {
    const b = balance(s, { ...t, minW: 150, maxW: COL * 2 - 24, lines: [4, 4], strict: true });
    block(g, b.lines, M + (2 + i * 2) * COL, H - M, { ...t, anchor: 'bottom' });
  });
  snap('text-small', out);

  snapLines(tint(head, C.ink), R);
  inkTrials(out, (gg, kk) => { printAll(gg, C, { seed: 6712, bg: C.bg, wear: 0.1 * kk, spread: Math.min(0.85, 0.3 * kk) }); printHead(gg, head, C.ink, C.finish, { bg: C.bg, seed: 6713 }); });
  printAll(g, C, { seed: 6712, bg: C.bg });
  printHead(g, head, C.ink, C.finish, { bg: C.bg, seed: 6713, wear: HS.ink.wear, spread: HS.ink.spread });
  snap('printed', out);
  stock(g, C.stock, 6714);
  snap('final', out);
  return out;
};
