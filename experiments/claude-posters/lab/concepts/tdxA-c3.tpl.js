// TEST tdxA · Concept 3 · DESCRIBED (ben-03) on brief 2026-11-28 (No. 057) · "A millimetre / at a time"
// grid: 32
// Composition: A pale pink sheet with no picture. A millimetre runs across the top and at a time across the bottom in
//   large Necto Mono, every letter set on its own and spread loosely across the full width, and each line sags: the
//   letters step down one 32-grid row at a time towards the middle of the line and climb back out at the far end, the
//   lower line sagging twice as deep as the upper. A fine grey hairline under each line marks where the baseline
//   started, so the sinking can be measured against it. The lowest letter of all is the green highlight. In the open
//   middle of the sheet the furniture and a subline sit as two small blocks, centred together.
// Description ben-03 (type: mono with serifs, typewriter, large). Taken: one phrase set very large with its letters
//   placed one by one and loosely spaced, stepping down, with small text held in the open space the letters leave.
//   Changed: no ring and no turning letters; the letters stay upright and step down along a sag, the shape of ground
//   subsiding, so the scatter says what the story says; the heading in the hollow becomes our small type; a datum
//   hairline is added as the one measuring mark.
// Story: satellite radar shows Lagos, Alexandria and other African cities sinking by millimetres a year.
// Everyday thing: a sagging floor, a level line on a wall. Type only.
// Type: Necto Mono (the brief's display face, a typewriter mono, matching the description's large mono); Libre
//   Baskerville for the small type.
// Finish and paper: stamp on photocopy. Mood: quiet, measured, slightly uneasy.
window.POSTER = async () => {
  const C = __CW__;
  seed(9301);
  const D = 'Necto Mono', T = 'Libre Baskerville';
  await fonts([`400 100px "${D}"`, `400 16px "${T}"`]);
  const out = canvas(), g = out.g;
  g.fillStyle = C.paper; g.fillRect(0, 0, W, H);
  snap('bg', out);

  const rows = [['A millimetre', C.sag1 ?? 2], ['at a time', C.sag2 ?? 4]];
  const n0 = rows[0][0].length;
  const S = snap8((W - 2 * M) / (n0 * 0.6 * (C.loose ?? 1.18)));
  const glyph = (ch) => setLine(ch, { font: D, size: S, weight: 400 });
  const ref = glyph('H'), capTop = ref.box.y, base = ref.base;   // every letter placed from one baseline, not its own ink
  const head = canvas(), hl = canvas(), datum = canvas(); datum.g.strokeStyle = '#fff'; datum.g.lineWidth = 1;
  const R = []; let deepest = null;
  // row 1: cap height on the top margin; row 2: its deepest letter's ink (descenders included) on the bottom margin
  const placeRow = (text, sag, b0) => {
    const n = text.length, chars = [...text].map(glyph);
    const first = chars[0].box, last = chars[n - 1].box;
    const step = (W - 2 * M - first.w - last.w) / (n - 1) + 0;   // loose, even pitch; the outer letters on the margins
    let x0s = []; for (let i = 0; i < n; i++) x0s.push(i === 0 ? M : i === n - 1 ? W - M - last.w : M + first.w + (i - 0.5) * step - chars[i].box.w / 2 + (step - first.w) / 2 * 0);
    // recompute evenly by centres for the middle letters
    const c0 = M + first.w / 2, c1 = W - M - last.w / 2;
    const rr = [];
    chars.forEach((t, i) => {
      if (text[i] === ' ') return;
      const cx = c0 + (c1 - c0) * i / (n - 1);
      const drop = Math.round(sag * Math.sin(Math.PI * i / (n - 1))) * GY32;
      const r = place(head, t, { cx, top: b0 + drop - (t.base - t.box.y) });
      rr.push({ r, drop, t, cx, b: b0 + drop });
    });
    datum.g.beginPath(); datum.g.moveTo(M, b0 + 6); datum.g.lineTo(W - M, b0 + 6); datum.g.stroke();
    return rr;
  };
  const b1 = M + (base - capTop);
  const row1 = placeRow(rows[0][0], rows[0][1], b1);
  // row 2: find the deepest descender among its letters first
  const n2 = rows[1][0].length, maxDrop = Math.round(rows[1][1]) * GY32;
  const desc = Math.max(...[...rows[1][0]].filter((c) => c !== ' ').map((c) => { const t = glyph(c); return t.box.y + t.box.h - t.base; }));
  const b2 = H - M - maxDrop - Math.max(0, desc);
  const head2 = canvas(); const keep = head; // same canvas
  const row2 = placeRow(rows[1][0], rows[1][1], b2);
  // the deepest letter of the lower line: the highlight
  deepest = row2.reduce((a, b) => (b.drop > a.drop || (b.drop === a.drop && Math.abs(b.cx - W / 2) < Math.abs(a.cx - W / 2)) ? b : a));
  place(hl, deepest.t, { cx: deepest.cx, top: deepest.b - (deepest.t.base - deepest.t.box.y) });
  const headOnly = cut(head, hl);
  R.push(...row1.map((q) => q.r), ...row2.map((q) => q.r));

  draw(g, tint(datum, C.datum));
  snap('shape-datum', out);

  // small type in the open middle: furniture and subline 1, two blocks centred together on the sheet's centre line,
  // their middle halfway between the lowest ink of the top line and the highest ink of the bottom line
  const tx = { font: T, size: 16, weight: 400, lead: 1.2 };
  const furn = ['(Daily Poster)', '(No. 057)', '(Saturday 28 November)', '(BBC News)'];
  const sub = balance(C.sublines[0], { ...tx, minW: GX32 * 9, maxW: GX32 * 12, lines: [4, 4], strict: true });
  const lo1 = Math.max(...row1.map((q) => q.r.y + q.r.h)), hi2 = Math.min(...row2.map((q) => q.r.y));
  const bh = 3 * 16 * tx.lead + 16 * 0.7, yT = Math.round((lo1 + hi2) / 2 - bh / 2);
  const tmp = canvas(); tmp.g.font = `400 16px "${T}"`;
  const fw = Math.max(...furn.map((l) => tmp.g.measureText(l).width)), gap = GX32 * 2;
  const total = fw + gap + sub.w, x0 = M + Math.round((W / 2 - total / 2 - M) / GX32) * GX32;
  const sm = canvas();
  block(sm.g, furn, x0, yT, tx); block(sm.g, sub.lines, x0 + Math.ceil((fw + gap) / GX32) * GX32, yT, tx);
  draw(g, tint(sm, C.text));
  snap('text-small', out);
  window.__info = { S, lo1, hi2, yT, deepest: deepest.t.text };

  snapLines(union(tint(headOnly, C.type), tint(hl, C.hl)), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 9302 });
    printHead(gg, headOnly, C.type, C.finish, { bg: C.paper, seed: 9303, wear: 0.07 * k, spread: 0.15 * k });
    printHead(gg, hl, C.hl, C.finish, { bg: C.paper, seed: 9304, wear: 0.07 * k, spread: 0.15 * k });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 9305);
  snap('final', out);
  return out;
};
