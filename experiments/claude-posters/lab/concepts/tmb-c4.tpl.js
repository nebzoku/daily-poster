// TEST · redo of 072 concept 3 after Ben's notes (STYLE Round 79) · "O / molecular Christmas tree"
// Composition: A pale paper sheet almost filled by one huge O in Outfit Medium, margin to margin from the top margin,
//   the single strongest thing on the poster, in the vivid indigo. Its counter is clean and obvious: inside it, and
//   only inside it, sits the 1854 photograph of Thereza Llewelyn bent over her microscope, cut to the same one ink on
//   the paper, so she is looking down the microscope from inside the letter. molecular Christmas tree runs edge to edge
//   along the bottom margin at the size it allows; the furniture and the subline sit as two small blocks in the band
//   between them. One tiny pink square on the microscope's stage, the tree too small to see.
// Story: a fir-shaped molecule, 1/50,000th the width of a hair, only visible under specialist microscopes.
// Everyday thing: "O Christmas Tree", and looking down a microscope.
// Idea: the O of the carol is the lens; the scientist is inside it.
// Image: image-02 (Thereza Dillwyn Llewelyn with her microscope, ca. 1854, The Met), cropped to the portrait only.
// Two colours: paper and indigo; pink on the one speck.
// Finish and paper: inked-deboss on smooth.
// Mood: quiet wonder, clean.
window.POSTER = async () => {
  const C = __CW__;
  seed(9401);
  const D = 'Outfit';
  await fonts([`500 100px "${D}"`, `400 16px "${D}"`]);
  const pic = await media('media/2026-12-13/image-02-2160.jpg');
  const out = canvas(), g = out.g;
  g.fillStyle = C.paper; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the O, margin to margin, its top on the top margin
  let O = setOptical('O', { font: D, weight: 500, size: 1000 });
  O = setOptical('O', { font: D, weight: 500, size: Math.floor(1000 * (W - 2 * M) / O.box.w) });
  const headO = canvas(), rO = place(headO, O, { left: M, top: M });
  // the counter: flood-fill the inside of the O
  const cnt = (() => {
    const w = headO.width, h = headO.height, d = headO.getContext('2d').getImageData(0, 0, w, h).data;
    const c = canvas(), id = c.g.createImageData(w, h), o = id.data;
    const cx = Math.round((rO.x + rO.w / 2) * K), cy = Math.round((rO.y + rO.h / 2) * K);
    const seen = new Uint8Array(w * h), st = [cy * w + cx]; seen[cy * w + cx] = 1;
    while (st.length) { const p = st.pop(); o[p * 4] = o[p * 4 + 1] = o[p * 4 + 2] = o[p * 4 + 3] = 255;
      for (const q of [p - 1, p + 1, p - w, p + w]) if (q >= 0 && q < w * h && !seen[q] && d[q * 4 + 3] < 128) { seen[q] = 1; st.push(q); } }
    c.g.putImageData(id, 0, 0); return c;
  })();
  const cb = inkBox(cnt);
  // the portrait inside the counter, cut to one ink
  const ph = canvas(); cover(ph.g, pic, cb, { crop: C.crop });
  const woman = inter(lumMask(levels(ph, 0.04, 0.96), 1 - (C.t ?? 0.5), { invert: true, soft: 0.01 }), cnt);   // invert: darker than t, after the pale sepia is stretched
  // the rest of the headline along the bottom margin, edge to edge
  const HS = inkSafe(['molecular Christmas tree'], { font: D, weight: 500, size: 96, gap: 4, minGap: 3, word: 0.22 }, W - 2 * M, { finish: C.finish });
  const L = spreadWords(HS.lines, W - 2 * M, { maxShort: 0.04 });
  const head2 = canvas(), rL = place(head2, L[0], { left: M, bottom: H - M });
  console.log('O', O.o.size, Math.round(rO.h), 'line', HS.size, Math.round(L[0].box.w), Math.round(rL.y));

  // small type centred in the band between the O and the line
  const tx = { font: D, size: 16, weight: 400, lead: 1.15 };
  const furn = ['(Daily Poster)', '(No. 072)', '(Sunday 13 December)', '(The Guardian)'];
  const sub = balance(C.sublines[0], { ...tx, minW: COL * 2, maxW: COL * 3, lines: [4, 4], strict: true });
  const bh = 3 * 16 * tx.lead + 11.2, yb = Math.round((rO.y + rO.h + rL.y) / 2 - bh / 2);
  const sm = canvas();
  block(sm.g, furn, M, yb, { ...tx });
  block(sm.g, sub.lines, W - M, yb, { ...tx, align: 'right' });
  window.__info = { rO, rL, yb, cb };

  draw(g, tint(woman, C.ink)); snap('place-portrait', out);
  // the speck on the slide
  const hx = cb.x + (C.hlImg[0] - C.crop[0]) / C.crop[2] * cb.w, hy = cb.y + (C.hlImg[1] - C.crop[1]) / C.crop[3] * cb.h;
  draw(g, tint(sm, C.ink)); snap('text-small', out);
  const head = union(headO, head2);
  snapLines(tint(head, C.ink), [rO, rL]);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 9402, wear: 0.12 * k, spread: Math.min(0.85, 0.2 * k), bg: C.paper });
    printHead(gg, head, C.ink, C.finish, { bg: C.paper, seed: 9403, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
    gg.fillStyle = C.hl; gg.fillRect(Math.round(hx - 5), Math.round(hy - 5), 10, 10);
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 9404);
  snap('final', out);
  return out;
};
