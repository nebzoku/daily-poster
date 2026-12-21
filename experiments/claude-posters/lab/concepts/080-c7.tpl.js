// No. 080 · Concept 7 · "HARBOURS / FULL OF / SAIL" · from a screenshot Ben sent (21 Dec): a heap of outlined word labels
//   jammed over giant capitals, one flat colour and white. grid: 32
// Taken: the outlined labels, tilted and overlapping, in the ground's own colour so they hide what is under them, and the
//   giant caps behind at top, middle and foot. Changed: the words, the face, the colour, and the reason: the labels are
//   the boats, crammed into the harbour until the headline is hemmed in. Every word comes from the brief.
// Type: PP Pangram Sans, Regular labels and Bold caps. Finish and paper: screen on uncoated.
window.POSTER = async () => {
  const C = __CW__; seed(8071);
  const D = 'PPPangramSans-Bold', T = 'PPPangramSans-Medium';
  await fonts([`100px "${D}"`, `100px "${T}"`]);
  const out = canvas(), g = out.g; g.fillStyle = C.bg; g.fillRect(0, 0, W, H); snap('bg', out);
  const S = C.size, opt = { font: D, size: S, weight: 400, gap: 44, minGap: 30, word: 0.3 };
  const L = ['HARBOURS', 'FULL OF', 'SAIL'].map((t) => setOptical(t, opt)), head = canvas(), cap = L[1].box.h;
  const R = [place(head, L[0], { cx: W / 2, top: M + 24 }), place(head, L[1], { cx: W / 2, top: C.midY }), place(head, L[2], { cx: W / 2, bottom: H - M - 24 })];
  L.forEach((t) => console.log(t.text, Math.round(t.box.w), cap));
  draw(g, tint(head, C.type)); snapLines(tint(head, C.type), R);
  // labels: [word, x, y, degrees, filled?] centres on the 32 grid's half cells, drawn in order (later ones on top)
  C.labels.forEach(([w, cx, cy, a, f], i) => {
    g.save(); g.translate(M + cx * GX32, M + cy * GY32); g.rotate(a * Math.PI / 180); g.font = `${C.lab}px "${T}"`; g.letterSpacing = '-1px';
    const m = g.measureText(w), tw = m.width, bw = tw + 44, bh = C.lab * 1.28;
    g.fillStyle = f ? C.hl : C.bg; g.fillRect(-bw / 2, -bh / 2, bw, bh); g.strokeStyle = C.line; g.lineWidth = 3.5; g.strokeRect(-bw / 2, -bh / 2, bw, bh);
    g.fillStyle = f ? C.dark : C.type; g.fillText(w, -tw / 2, C.lab * 0.34); g.restore(); if (i % 6 === 5) snap(`place-labels-${i}`, out);
  });
  // small type in the clear water either side of SAIL
  const tx = { font: T, size: 16, weight: 400, lead: 1.1, color: C.type }, s1 = balance(C.sublines[0], { ...tx, minW: 200, maxW: 300, lines: [4, 4], strict: true });
  block(g, ['(Daily Poster)', '(No. 080)', '(Monday 21 December)', '(The Guardian)'], M, H - M, { ...tx, anchor: 'bottom' }); block(g, s1.lines, M + 24 * GX32, H - M, { ...tx, anchor: 'bottom' }); snap('text-small', out);
  snap('printed', out);   // flat colour as drawn: the print step would eat the hairline boxes
  stock(g, C.stock, 8073); snap('final', out); return out;
};
