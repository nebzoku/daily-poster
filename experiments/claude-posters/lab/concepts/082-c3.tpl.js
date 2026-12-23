// No. 082 · Concept 3 · "CATCH A / FALLING // STARSHIP" · CLASSIC · Unbounded Black, all caps (the brief's display)
// grid: 32
// Composition: An off-white newsprint sheet with no picture at all. The headline is set on its side in Unbounded
//   ExtraBold capitals at one size, reading downwards (the sheet turned clockwise): CATCH A / FALLING as a tight block
//   down the right edge, STARSHIP alone down the left edge from the top margin to the bottom margin, black. Between
//   them a bare vertical band of paper, the drop, with the furniture on its top margin and the first subline on its
//   bottom margin in Geist Mono, upright, on a 32-grid column. A few letters are stencil-cut with hairline gaps where
//   their strokes join (the T's bar, the bowls of R and P, both H's), and in the two H's the crossbar is cut free on
//   both sides and hangs between the two uprights like something held by two arms: in CATCH it is magenta, in
//   STARSHIP it is yellow.
// Story in one line: SpaceX's Starship came back from orbit on Flight 16 and the launch tower's arms caught the upper
//   stage after the booster: the first time both stages of an orbital rocket have been recovered.
// Everyday thing: the launch tower's two big arms closing on a rocket in mid-air ("chopsticks").
// Visual idea (an H's two uprights + its crossbar cut loose = a stage held between two arms): the letters themselves do
//   the catching; the gap between the two blocks is the fall.
// The fact that decides the cuts (Try this week 1): two stages came home, so two pieces take colour, the two crossbars
//   caught between the H's uprights, the booster (magenta, in CATCH, caught first) and the ship (yellow, the one focal
//   hint, in STARSHIP). Seven gaps in all; every other letter whole.
// Type: Unbounded (the brief's display, Google Fonts) ExtraBold (800) in capitals: its wide, rounded engineering shapes are like
//   the source's plain rounded sans; Geist Mono (the brief's text face) for the small type.
// MOODBOARD: digest 2026-w52, Try this week 1, "Stencil cuts that carry the story" (Serviceplan Innovation for Bolt).
//   Taken: a heavy sans on paper, a few strokes broken at their joints, two pieces printed in colour, no image, about a
//   third of the sheet plain with the small type on it. Changed: the colour pieces mean the two caught stages, not road
//   ratings; dark type on paper, not white on black. On the 32 x 32 grid.
// Finish and paper: screen on newsprint (a cheap, punchy one-off print, like a flyer).
// Headline arrangement: turned on its side, a block down the right edge and one word down the left, the drop between
//   (first set upright, top and bottom: Unbounded is so wide it capped at 176 px and left over half the sheet bare).
// Mood check: crisp and engineered, a little playful; the yellow bar is the moment of the catch.
const SETUP = async (C) => {
  const D = 'Unbounded', T = 'Geist Mono', N = 8231;
  await fonts([`${C.weight} 100px "${D}"`, `400 16px "${T}"`]);
  seed(N);

  // the headline is set on its side: laid out on a sheet turned a quarter (LW x LH), then turned clockwise onto the
  // poster so it reads downwards, the way the ship falls; CATCH A on the right edge, STARSHIP on the left
  const LW = H, LH = W;
  const cL = () => canvas(LW, LH), drawL = (g, c, op) => { g.save(); g.globalCompositeOperation = op || 'source-over'; g.drawImage(c, 0, 0, LW, LH); g.restore(); };
  const cutL = (a, b) => { const c = cL(); drawL(c.g, a); drawL(c.g, b, 'destination-out'); return c; }, interL = (a, b) => { const c = cL(); drawL(c.g, a); drawL(c.g, b, 'destination-in'); return c; };
  const turn = (c) => { const o = canvas(); o.g.save(); o.g.translate(W, 0); o.g.rotate(Math.PI / 2); o.g.drawImage(c, 0, 0, LW, LH); o.g.restore(); return alphaThr(o, 0.5); };
  const texts = ['CATCH A', 'FALLING', 'STARSHIP'];
  const HS = inkSafe(texts, { font: D, weight: C.weight, size: 240, gap: C.gap ?? 10, minGap: 6, word: 0.28 }, LW - 2 * M, { finish: C.finish });
  const L = HS.lines, base = (t) => t.base - t.box.y;
  const capH = (() => { const h = setOptical('H', L[0].o); return h.base - h.box.y; })();
  const pitch = capH * C.lead;
  const head = cL(), R = [];
  R.push(place(head, L[0], { left: M, top: M + capH - base(L[0]) }));
  R.push(place(head, L[1], { left: M, top: M + capH + pitch - base(L[1]) }));
  R.push(place(head, L[2], { left: M, top: LH - M - base(L[2]) }));   // caps: the baseline is the ink bottom

  // find each letter's ink on the placed line, then cut
  const hd = head.g.getImageData(0, 0, head.width, head.height), hw = head.width;
  const inkAt = (x, y) => hd.data[(Math.round(y * K) * hw + Math.round(x * K)) * 4 + 3] > 127;
  // letter ranges: scan the line's row at mid cap height for ink runs, in order (the letters of a caps line don't touch)
  const runsAt = (y, x0, x1) => { const r = []; let s = null; for (let x = x0; x <= x1; x += 0.5) { const on = inkAt(x, y); if (on && s == null) s = x; if (!on && s != null) { r.push([s, x]); s = null; } } if (s != null) r.push([s, x1]); return r; };
  const top = (li) => R[li].y + R[li].h - capH, by = (li) => R[li].y + R[li].h;   // cap top and baseline of a caps line
  const cuts = cL(); cuts.g.fillStyle = '#fff';
  const gw = C.gapW, pieces = { boost: cL(), ship: cL() };
  // a letter's ink range on the sheet, from the setter's own glyph positions (ci counts letters, not spaces)
  const letterOf = (li, ci) => {
    const t = L[li], ch = [...t.text].filter((c) => c !== ' ')[ci], o = t.o;
    const p = glyphProfile(ch, `${o.style ?? 'normal'} ${o.weight ?? 400} ${o.size}px "${o.font}"`, o.size);
    const orig = R[li].x - t.box.x + t.pad + t.xs[ci];
    return [orig + p.x0 + 0.5, orig + p.x1 - 0.5];
  };
  // an H: two cuts beside the crossbar, which becomes a piece of its own
  const cutH = (li, ci, key) => {
    const [l0, l1] = letterOf(li, ci), yA = top(li) + capH * 0.15, st = runsAt(yA, l0, l1);
    const s1 = st[0], s2 = st[st.length - 1], mid = (s1[1] + s2[0]) / 2;
    let c0 = null, c1 = null; for (let y = top(li); y <= by(li); y += 0.5) if (inkAt(mid, y)) { if (c0 == null) c0 = y; c1 = y; }
    cuts.g.fillRect(s1[1], c0 - 3, gw, c1 - c0 + 6); cuts.g.fillRect(s2[0] - gw, c0 - 3, gw, c1 - c0 + 6);
    pieces[key].g.fillStyle = '#fff'; pieces[key].g.fillRect(s1[1] + gw, c0 - 4, s2[0] - s1[1] - 2 * gw, c1 - c0 + 8);
  };
  // a bowl letter (P, R): a vertical gap down the stem's right side, through the bowl's joins
  const cutBowl = (li, ci) => {
    const [l0, l1] = letterOf(li, ci), st = runsAt(by(li) - capH * 0.1, l0, l1)[0];
    cuts.g.fillRect(st[1], top(li) - 3, gw, capH * C.bowl);
  };
  // the T: a gap across the stem under the bar
  const cutT = (li, ci) => {
    const [l0, l1] = letterOf(li, ci), st = runsAt(by(li) - capH * 0.1, l0, l1)[0];
    let b1 = null; for (let y = top(li); y <= by(li); y += 0.5) if (inkAt(l0 + 3, y)) b1 = y;
    cuts.g.fillRect(st[0] - 3, b1 + 1, st[1] - st[0] + 6, gw);
  };
  cutT(0, 2);           // CATCH: the T
  cutH(0, 4, 'boost');  // CATCH: the H, the booster
  cutH(2, 5, 'ship');   // STARSHIP: the H, the ship
  cutBowl(2, 3);        // STARSHIP: the R
  cutBowl(2, 7);        // STARSHIP: the P
  const cutHeadL = cutL(head, cuts);
  const boost = turn(interL(cutHeadL, pieces.boost)), ship = turn(interL(cutHeadL, pieces.ship));
  const black = turn(cutL(cutL(cutHeadL, pieces.boost), pieces.ship)), cutHead = turn(cutHeadL), headS = turn(head);
  // the lines' boxes on the poster (for the reel): a layout rect turned clockwise
  const RS = R.map((r) => ({ x: W - r.y - r.h, y: r.x, w: r.h, h: r.w }));

  // small type, upright, in the bare band between FALLING and STARSHIP (the drop), its left edge on a 32-grid column:
  // the furniture's first cap on the top margin, the first subline's last baseline on the bottom margin
  const tx = { font: T, size: 16, weight: 400, lead: 1.15 };
  const furn = ['(Daily Poster)', '(No. 082)', '(Wednesday 23 December)', '(BBC News)'];
  const bandL = W - top(2), bandR = W - by(1);
  const xCol = Math.ceil((bandL + C.bandPad - M) / GX32), xS = g32(xCol, 0).x;
  const sub = balance(C.sublines[0], { ...tx, minW: 200, maxW: Math.min(300, bandR - C.bandPad - xS), lines: [5, 6] });
  const sm = canvas();
  const fb = block(sm.g, furn, xS, M, { ...tx, color: '#fff' });
  const sb = block(sm.g, sub.lines, xS, H - M, { ...tx, anchor: 'bottom', color: '#fff' });
  console.log('band', bandL.toFixed(0), bandR.toFixed(0), 'col', xCol);

  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);
  draw(g, tint(sm, C.text));
  snap('text-small', out);
  snapLines(tint(headS, C.type), RS);
  if (CAPTURE) {
    const p = canvas(); draw(p.g, out); draw(p.g, tint(cutHead, C.type)); snap('step-cut-1', p);
    const q = canvas(); draw(q.g, out); draw(q.g, tint(black, C.type)); draw(q.g, tint(boost, C.vivid)); snap('step-cut-2', q);
  }
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 8232, wear: 0.3 * k, spread: Math.min(0.85, 0.5 * k) });
    const ink = { wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) };
    printHead(gg, black, C.type, C.finish, { bg: C.bg, seed: 8233, ...ink });
    printHead(gg, boost, C.vivid, C.finish, { bg: C.bg, seed: 8234, ...ink });
    printHead(gg, ship, C.hl, C.finish, { bg: C.bg, seed: 8235, ...ink });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 8236);
  snap('final', out);
  window.__info = { size: HS.size, gap: HS.o.gap, R: RS, fb, sb, sub: sub.lines, capH };
  console.log('size', HS.size);
  return out;
};
window.POSTER = async () => SETUP(__CW__);
