// TEST tdxB · Concept 1 · "Worms moved / the earth" · DESCRIBED (ben-05), brief 2026-11-30 (No. 059), on the 32 x 32 grid.
// grid: 32
// Composition: A pale lilac sheet almost entirely covered in tiny dark text: the brief's three sublines run on and on
//   in small Familjen Grotesk lines, word after word, from just under the headline to the bottom margin, so the lower
//   two thirds read as a grey field of soil. Through that field open dozens of irregular pale holes where no word is
//   set: the burrows in a photograph of worked soil, so the text breaks, tapers and runs round them in ragged narrow
//   columns. Worms moved / the earth sits big across the top in two tight lines in the vivid purple, the first edge to
//   edge; under it the furniture and the first subline stand as two readable blocks at the larger text size. One word
//   in the field, "worm", is lime.
// Description ben-05 (text filling the page, larger readable passages round much smaller dense clusters, big pale
//   shapes appearing only through changes in density, one small outlined accent). Taken: the page saturated with text
//   and the pale shapes made only by where the text stops. Changed: the shapes are the real worm holes of a soil photo
//   (design-06) instead of abstract curves, so the story's subject shows through its traces (Round 40); the readable
//   passage is now a big headline block on top rather than text round the edges; no outlined object.
// Type class: humanist/grotesque sans (ben-05 "humanist sans") matched to the brief's display face Familjen Grotesk:
//   Bold for the headline, Medium for the field and small type. Newsreader not used.
// Story: a hidden stone on Leith Hill helped Darwin prove what earthworms do to the ground.
// Finish and paper: letterpress on uncoated (fine type pressed into soft paper; the field reads as one grey).
// Two colours: the paper and one dark ink for all the text; the headline in the vivid; lime on one word.
// Mood check: patient, earthy, quietly obsessive, like Darwin's notebooks.
window.POSTER = async () => {
  const C = __CW__;
  seed(9101);
  const D = 'Familjen Grotesk', T = 'Familjen Grotesk';
  await fonts([`700 100px "${D}"`, `500 16px "${T}"`, `500 8px "${T}"`]);
  const soil = await media('media/2026-11-30/design-06-2160.jpg');
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // headline: two tight lines on the top margin, the wider edge to edge
  const HS = inkSafe(['Worms moved', 'the earth'], { font: D, weight: 700, size: 200, gap: C.gap ?? 6, minGap: 4, word: 0.22 }, W - 2 * M, { finish: C.finish });
  const HL = spreadWords(HS.lines, W - 2 * M, { maxShort: 0.02 });
  const head = canvas(), base = (t) => t.base - t.box.y;
  const pitch = interlockPitch(HL[0], 'L', HL[1], 'L', 6);
  const R = HL.map((t, i) => place(head, t, { left: M, top: M + base(HL[0]) + i * pitch - base(t) }));
  console.log('head', HS.size, R.map((r) => Math.round(r.w)));

  // small type on the 32 grid: furniture and subline 1, first caps on the first 32-grid row line 32 px under the head
  const tx = { font: T, size: 16, weight: 500, lead: 1.15 };
  const furn = ['(Daily Poster)', '(No. 059)', '(Monday 30 November)', '(BBC News)'];
  const sub = balance(C.sublines[0], { ...tx, minW: GX32 * 9, maxW: GX32 * 14, lines: [4, 4], strict: true });
  const headB = R[1].y + R[1].h;
  const rowTop = Math.ceil((headB + 32 - M) / GY32), yTop = M + rowTop * GY32;
  const sm = canvas();
  const rF = block(sm.g, furn, M, yTop, tx);
  const rS = block(sm.g, sub.lines, M + GX32 * 12, yTop, tx);
  const smB = Math.max(rF.y + rF.h, rS.y + rS.h);

  // the field: tiny text from the next 32-grid line to the bottom margin, words skipped where the soil photo's holes are
  const fTop = M + Math.ceil((smB + 24 - M) / GY32) * GY32, fBot = H - M;
  const fr = { x: M, y: fTop, w: W - 2 * M, h: fBot - fTop };
  const src = canvas(); src.g.filter = 'grayscale(1)'; cover(src.g, soil, fr, { crop: C.crop }); src.g.filter = 'none';
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, src); snap('place-soil', p); }
  const holes = lumMask(src, C.holeAt ?? 0.3, { invert: true, blur: C.holeBlur ?? 4, soft: 0.02 });
  const hd = holes.getContext('2d').getImageData(0, 0, holes.width, holes.height).data;
  const inHole = (x, y) => { const px = Math.round(x * K), py = Math.round(y * K); if (px < 0 || py < 0 || px >= holes.width || py >= holes.height) return false; return hd[(py * holes.width + px) * 4 + 3] > 120; };
  const fs = 8, lp = GY32 / 5;                        // five lines of field to each 32-grid row
  const words = (C.sublines.join(' ') + ' ').repeat(60).split(/\s+/).filter(Boolean);
  const field = canvas(), fg = field.g, lime = canvas();
  fg.font = `500 ${fs}px "${T}"`; fg.fillStyle = '#fff'; lime.g.font = fg.font; lime.g.fillStyle = '#fff';
  const sp = fg.measureText(' ').width; let wi = 0, limeDone = false, nSet = 0;
  for (let y = fTop + fs * 0.72; y <= fBot - fs * 0.2; y += lp) {
    let x = M; wi += Math.floor(rand() * 40);   // each line starts somewhere new, so no columns form
    while (true) {
      const w = words[wi % words.length]; const ww = fg.measureText(w).width;
      if (x + ww > W - M) break;
      const hit = [0, 0.33, 0.66, 1].some((f) => inHole(x + ww * f, y - fs * 0.35));
      if (!hit) {
        const isLime = !limeDone && /worm/i.test(w) && y > fTop + fr.h * 0.45 && x > W * 0.55;
        (isLime ? lime.g : fg).fillText(w, x, y); if (isLime) limeDone = true; nSet++;
      }
      x += ww + sp; wi++;
    }
  }
  console.log('field words', nSet, 'lime', limeDone);
  draw(g, tint(field, C.ink)); draw(g, tint(lime, C.hl));
  snap('step-field-1', out);
  draw(g, tint(sm, C.ink));
  snap('text-small', out);
  window.__info = { size: HS.size, R, yTop, fTop };

  snapLines(tint(head, C.type), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 9102, wear: 0.12 * k, spread: Math.min(0.85, 0.2 * k) });
    printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: 9103, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 9104);
  snap('final', out);
  return out;
};
