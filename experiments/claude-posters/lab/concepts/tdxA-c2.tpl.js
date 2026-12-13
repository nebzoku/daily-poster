// TEST tdxA · Concept 2 · DESCRIBED (ben-02) on brief 2026-11-24 (No. 053) · "CATCH MERCURY / BEFORE SUNRISE"
// grid: 32
// Composition: A deep green-black sheet. CATCH MERCURY runs edge to edge along the top margin in Six Caps, and BEFORE
//   SUNRISE, at the same size, runs down the right edge, turned to read top to bottom, so the headline makes a hard
//   L-shaped frame. Inside it one big flat field of lime fills the rest of the sheet and is left empty: the dawn sky.
//   Low in that field, near its lower left, sits one tiny indigo dot, the smallest planet, which you only find on a
//   second look. Along the bottom, under the field, a dense strip of small type: the furniture and the three
//   sublines as four columns on one line.
// Description ben-02 (type: condensed sans caps for the title and numerals). Taken: one big flat rectangle of colour
//   left empty in the middle with everything pushed into a busy frame round it, and the heavy title running
//   vertically down the right edge. Changed: the frame is the headline itself (two lines at one size, one across the
//   top, one turned down the side) rather than a border of mixed lettering; the empty field is given a meaning, the
//   glare-filled sky, and holds the poster's one subject as a speck; the blurred circle and curved marks are left out;
//   the stacked numerals become the small-type strip.
// Story: Mercury, usually lost in the sun's glare, is briefly visible low in the dawn sky. Everyday thing: looking for a
//   planet before sunrise and finding a dot.
// Type: Six Caps caps (the brief's condensed display face, matching the description's condensed caps); Work Sans for
//   the small type.
// Finish and paper: riso on smooth. Highlight: indigo (popFor), the dot only. Mood: quiet, patient, a little playful.
window.POSTER = async () => {
  const C = __CW__;
  seed(9201);
  const D = 'Six Caps', T = 'Work Sans';
  await fonts([`400 100px "${D}"`, `400 16px "${T}"`]);
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // small-type strip first (it fixes the bottom of the field): four columns, last baselines on the bottom margin
  const tx = { font: T, size: 16, weight: 400, lead: 1.15 };
  const furn = ['(Daily Poster)', '(No. 053)', '(Tuesday 24 November)', '(The Guardian)'];
  const colW = GX32 * 8 - 16;
  const subs = C.sublines.map((s) => balance(s, { ...tx, minW: colW - 60, maxW: colW, lines: [4, 4], strict: true }).lines);
  const yb = H - M - Math.round(3 * 16 * tx.lead + 16 * 0.71);   // first cap so the fourth baseline lands on the margin
  const sm = canvas(); const rs = [furn, ...subs].map((ls, i) => block(sm.g, ls, M + i * 8 * GX32, yb, tx));
  const stripTop = Math.min(...rs.map((r) => r.y));

  // the headline: one size, sized so BEFORE SUNRISE fits down the side between the top line and the strip
  // the side line runs from a grid row under the top line to a grid row above the strip; the top line's height depends
  // on the size, so solve twice
  let avail = (stripTop - 2 * GY32) - (M + GY32 * 6), HS;
  for (let it = 0; it < 3; it++) {
    HS = inkSafe(['CATCH MERCURY', 'BEFORE SUNRISE'], { font: D, weight: 400, size: 320, gap: C.gap ?? 20, minGap: 10, word: 0.3 }, Math.min(W - 2 * M, avail), { finish: C.finish });
    const tTop = HS.lines[0].box.h, vt = M + Math.ceil((tTop + GY32) / GY32) * GY32;
    const need = (stripTop - GY32) - vt; if (HS.lines[1].box.w <= need) break; avail = need;
  }
    const top = spreadWords([HS.lines[0]], W - 2 * M, { maxShort: 0.4 })[0];
  const head = canvas();
  const rTop = place(head, top, { left: M, top: M });
  // the vertical line: turned 90 degrees clockwise, its ink on the right margin, starting a grid row under the top line
  const v = HS.lines[1], vb = v.box;
  const vTop = M + Math.ceil((rTop.y + rTop.h + GY32 - M) / GY32) * GY32;
  head.g.save(); head.g.translate(W - M, vTop); head.g.rotate(Math.PI / 2);
  head.g.drawImage(v.c, -vb.x, -vb.y, v.c.width / K, v.c.height / K); head.g.restore();
  const rV = { x: W - M - vb.h, y: vTop, w: vb.h, h: vb.w };
  const R = [rTop, rV];

  // the field: from the left margin to a grid column short of the side line, a grid row under the top line to a grid
  // row above the strip, every edge on the 32 grid
  const fx1 = M + Math.floor((rV.x - GX32 - M) / GX32) * GX32, fy0 = vTop, fy1 = M + Math.floor((stripTop - GY32 - M) / GY32) * GY32;
  g.fillStyle = C.field; g.fillRect(M, fy0, fx1 - M, fy1 - fy0);
  snap('shape-field', out);
  // the planet: one small dot, low and left in the field, on a 32-grid crossing
  const dx = M + (C.dot?.[0] ?? 5) * GX32, dy = fy1 - (C.dot?.[1] ?? 4) * GY32;
  g.fillStyle = C.hl; g.beginPath(); g.arc(dx, dy, C.dotR ?? 6, 0, Math.PI * 2); g.fill();
  snap('place-mercury', out);
  draw(g, tint(sm, C.text));
  snap('text-small', out);
  window.__info = { size: HS.size, R, field: [M, fy0, fx1, fy1], avail };

  snapLines(tint(head, C.type), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 9202, keep: [] });
    printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: 9203, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 9204);
  snap('final', out);
  return out;
};
