// TEST tdxC · Concept 2 · DESCRIBED (ben-10) on brief 2026-12-02 (No. 061) · "Clear water / remembers / its way"
// grid: 32
// Composition: A pale blue sheet, mostly open. Clear water / remembers / its way runs across the upper half in Ortica
//   Linear Light, very large and very thin, sentence case, the three lines stepping left, edge to edge, right, their
//   open counters full of the paper. Below, in the lower third, one small box of the chalk stream thresholded in two
//   colours, the water's white rush left as paper, set off-centre on the fine grid, and beside it a compact block of
//   small text: furniture and the first subline. A thin outlined oval in the highlight rings the issue number, the
//   one red mark.
// Description ben-10 (display; hairline geometric letters, plain sans for details): taken: very thin, large
//   letterforms filling the top half with generous internal space, and the outlined oval label. Changed: the airy
//   collage of cut-outs, drawn faces and objects is cut to a single small photograph box (one idea, Round 79), the
//   lettering is a real typeface rather than drawn geometry, and the event details become the subline beside the box.
// Type class: thin display letters, matched to the brief's Ortica Linear (Light) with Onest for the small type.
// Story: rare chalk streams are being restored so they run clear again.
// Everyday thing: clear water running over stones.
// Visual idea (thin, open, light letters + a small clear-water picture = clarity, flow, space to breathe).
// Image: design-03, a stream running over rocks: the clearest picture of moving, clean water.
// Treatment: two-colour threshold in a small box on the fine grid.
// Finish and paper: inked-deboss on rough (keeps the hairline strokes thin). Mood: fresh, quiet, light.
window.POSTER = async () => {
  const C = __CW__;
  seed(9201);
  const D = 'Ortica Linear', T = 'Onest';
  await fonts([`300 100px "${D}"`, `400 16px "${T}"`]);
  const pic = await media('media/2026-12-02/design-03-2160.jpg');
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  const HS = inkSafe(['Clear water', 'remembers', 'its way'], { font: D, weight: 300, size: 240, gap: C.gap ?? 14, minGap: 6, word: 0.24 }, W - 2 * M, { finish: C.finish });
  const head = canvas(), R = pinInterlock(head, HS.lines, ['L', 'L', 'R'], 3, 10);
  HS.lines.forEach((l) => console.log(l.text, Math.round(l.box.w), HS.size));

  // the stream box: 12 x 9 fine cells, from the column-4 line, its foot 3 rows above the bottom margin
  const bx = g32(4, 20, 12, 9);
  const src = boxed(pic, bx, { crop: C.crop });
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, src); snap('place-photo', p); }
  const box = canvas(); box.g.fillStyle = C.bg; box.g.fillRect(bx.x, bx.y, bx.w, bx.h);
  draw(box.g, tint(inter(lumMask(src, C.thr ?? 0.55, { invert: true, soft: 0.01 }), rectMask(bx)), C.ink));
  draw(g, box);
  snap('step-thr-1', out);

  // small type beside the box, first cap on the box's top edge, from the column-18 line
  const tx = { font: T, size: 16, weight: 400, lead: 1.15, color: C.text };
  const furn = ['(Daily Poster)', '(No. 061)', '(Wednesday 2 December)', '(BBC News)'];
  const s1 = balance(C.sublines[0], { ...tx, minW: GX32 * 6, maxW: GX32 * 8 - 8, lines: [4, 5] });
  const sm = canvas();
  const rF = block(sm.g, furn, M + 18 * GX32, bx.y, tx);
  block(sm.g, s1.lines, M + 24 * GX32, bx.y, tx);
  draw(g, sm);
  snap('text-small', out);
  // the oval label round (No. 061), the highlight
  { const y2 = bx.y + 16 * 1.15 + 16 * 0.36, x2 = rF.x - 7; const t = canvas(); t.g.font = `400 16px "${T}"`; const w2 = t.g.measureText('(No. 061)').width + 14;
    g.save(); g.strokeStyle = C.hl; g.lineWidth = 2; g.beginPath(); g.ellipse(x2 + w2 / 2, y2, w2 / 2, 13, 0, 0, Math.PI * 2); g.stroke(); g.restore(); }
  snap('place-oval', out);
  window.__info = { R, size: HS.size, bx };

  snapLines(tint(head, C.type), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 9202, wear: 0.12 * k, spread: Math.min(0.85, 0.2 * k) });
    printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: 9203, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 9204);
  snap('final', out);
  return out;
};
