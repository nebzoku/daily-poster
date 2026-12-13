// TEST tdxC · Concept 3 · DESCRIBED (ben-11) on brief 2026-11-25 (No. 054) · "The forest remembers its giant"
// grid: 32
// Composition: Almost empty. A narrow white border holds a soft field of chestnut leaves with the sun behind them,
//   cut into two close yellows so it reads only as a faint mottle. Across it the headline's five words are set small
//   in Gloock, sentence case, one size, each word on its own point of the fine grid, stepping down from the upper left
//   to the lower right like a path through the wood, with large gaps between them. The furniture runs as one spaced
//   line along the top edge; the subline gathers in a small block in the lower right corner. No highlight: the
//   leaves' light is the warmth.
// Description ben-11 (serif; small, widely spaced serif, tiny sans): taken: very small type scattered with
//   unusually large gaps over a pale mottled image, and the narrow white border. Changed: the scattered marks become
//   the headline's own words (tight inside each word, the space only between words, Rounds 4 and 50), the path runs
//   as a diagonal descent rather than a vertical one, and the image is a two-colour threshold of leaves, not a soft
//   photograph.
// Type class: serif, matched to the brief's Gloock (display); Schibsted Grotesk for the small type.
// Story: a century after the blight, the American chestnut is being brought back.
// Everyday thing: sun through leaves on a woodland walk.
// Visual idea (a faint wood + a headline that wanders through it, word by word = memory, slowly coming back).
// Image: design-08, the sun through chestnut leaves.
// Treatment: two-colour threshold, low contrast, full bleed inside a white border.
// Finish and paper: riso on newsprint. Mood: quiet, patient, tender.
window.POSTER = async () => {
  const C = __CW__;
  seed(9301);
  const D = 'Gloock', T = 'Schibsted Grotesk';
  await fonts([`400 100px "${D}"`, `400 16px "${T}"`]);
  const pic = await media('media/2026-11-25/design-08-2160.jpg');
  const out = canvas(), g = out.g;
  g.fillStyle = C.border; g.fillRect(0, 0, W, H);
  snap('bg', out);
  // the leaves inside the margin: two close tints
  const fr = { x: M, y: M, w: W - 2 * M, h: H - 2 * M };
  const src = boxed(pic, fr, { crop: C.crop });
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, src); snap('place-photo', p); }
  const f = canvas(); f.g.fillStyle = C.bg; f.g.fillRect(fr.x, fr.y, fr.w, fr.h);
  draw(f.g, tint(inter(lumMask(src, C.thr ?? 0.5, { soft: 0.01 }), rectMask(fr)), C.mid));
  draw(g, f);
  snap('step-thr-1', out);

  // the headline's words at one size, each on a fine-grid point along a descending path
  const words = ['The', 'forest', 'remembers', 'its', 'giant'];
  const size = C.size ?? 48;
  const set = words.map((w) => setOptical(w, { font: D, weight: 400, size, gap: C.gap ?? 10, minGap: 4 }));
  const head = canvas(), R = [];
  const base = (t) => t.base - t.box.y;
  C.path.forEach(([c, r], i) => { const t = set[i]; R.push(place(head, t, { left: M + c * GX32, top: M + r * GY32 - base(t) })); });

  // small type: furniture spaced along the top edge (one line, words in the corners), the subline in the lower right
  const tx = { font: T, size: 16, weight: 400, lead: 1.15, color: C.text };
  const sm = canvas(), fu = ['(Daily Poster)', '(No. 054)', '(Wednesday 25 November)', '(The Guardian)'];
  sm.g.font = `400 16px "${T}"`; sm.g.letterSpacing = `${-20 * 16 / 1000}px`;
  const ws = fu.map((s) => sm.g.measureText(s).width), gp = (W - 2 * M - 2 * GX32 - ws.reduce((a, b) => a + b, 0)) / 3;
  let xx = M + GX32; fu.forEach((s, i) => { block(sm.g, [s], xx, M + GY32, tx); xx += ws[i] + gp; });
  const s1 = balance(C.sublines[0], { ...tx, minW: GX32 * 7, maxW: GX32 * 9, lines: [4, 5] });
  block(sm.g, s1.lines, W - M - GX32, H - M - GY32, { ...tx, align: 'right', anchor: 'bottom' });
  draw(g, sm);
  snap('text-small', out);
  window.__info = { R, size };

  snapLines(tint(head, C.type), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 9302, wear: 0.12 * k, spread: Math.min(0.85, 0.2 * k) });
    printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: 9303, wear: 0.3 * k, spread: 0.3 });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 9304);
  snap('final', out);
  return out;
};
