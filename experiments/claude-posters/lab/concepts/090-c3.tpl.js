// No. 090 · Concept 3 · "Five / thousand / lights / rewrite / the / sky" · CLASSIC · PP Mondwest Bold, sentence case
// print route: (the sheet is inked with printAll; the headline is printed whole twice and clipped where it flips, Round 104)
// Composition: Pale paper. High in the sheet, five brief columns wide, placed by its frame on the centre line, one quadcopter drone in a single
//   green ink, thresholded to two colours (its lit top left as paper). From one slice through its body and four motors
//   the drone is stretched straight down to the bottom margin: a set of hard vertical green bands of different widths,
//   the body's broad one in the middle and the motors' and legs' thin ones either side, as if the drone had drawn its
//   own climb onto the sky. Over everything, the headline one word per line in a bitmap face, stretched from the top
//   margin to the bottom margin and alternating left and right, thousand and rewrite edge to edge, in the dark maroon;
//   where a letter crosses green it flips to paper. One sugarplum pixel on the drone's back is its light. Furniture in
//   the bottom left beside "sky", subline 1 in the gap right of "the", each line on a tight pale strip where the bands
//   run under it.
// Story in one line: 5,000 drones flew over Victoria Harbour at midnight, Hong Kong's largest drone show, drawing on the
//   night sky.
// Everyday thing: a drone, the small four-rotor machine everyone has seen; light written on the sky.
// Visual idea (one drone + its slice stretched into lines = light rewriting the sky): the image stretch is the drone's
//   path, and the bitmap type is the programmed light; one drone of the five thousand, writing.
// Image: object-1, the brief's 3D quadcopter (the clearest picture of the story's subject), whole silhouette in one ink,
//   only its brightest highlights left as paper (thr 0.12: at 0.3 the pale propellers dropped out).
// Type: PP Mondwest (Pangram Pangram; type-specimens.md, 31 Dec: Steve Marchal's pixel-born serif, Regular and Bold,
//   samples in mixed / sentence case, used plainly as an information carrier; NeueBit, its sister, was tried on 089
//   so is out for seven days). So Bold, sentence case, its stepped pixel edges kept, tight on its own steps; small type
//   in PP Neue Montreal Text Book, which its page pairs it with.
// Finish and paper: riso on smooth (one bright ink and one dark, the riso's flat plates suit a bitmap and hard bands).
// Headline arrangement: the stretched one word per line, alternating left and right (Round 46).
// Mood check: crisp, playful, digital; a machine drawing light, not a threat in the sky.
const SETUP = async (C) => {
  const D = 'PPMondwest-Bold', T = 'PPNeueMontrealText-Book', N = 9031;
  await fonts([`400 100px "${D}"`, `400 16px "${T}"`]);
  const drone = trim(await media('media/2026-12-31/object-1.png'));
  seed(N);

  // headline: one word per line, alternating, top margin to bottom margin
  const words = ['Five', 'thousand', 'lights', 'rewrite', 'the', 'sky'], sides = ['L', 'R', 'L', 'R', 'L', 'R'];
  const HS = inkSafe(words, { font: D, weight: 400, size: 300, gap: C.gap ?? 10, minGap: 4, word: 0.3 }, W - 2 * M, { finish: C.finish });
  const L = HS.lines;
  const head = canvas();
  const R = stretchStack(head, L, sides);

  // the drone: six brief columns wide, centred, its top on row C.droneRow of the 32 grid
  const dw = COL * (C.droneCols ?? 6), dh = drone.height * dw / drone.width;
  const dx = C.droneCol != null ? g32(C.droneCol, 0).x : W / 2 - dw / 2, dy = g32(0, C.droneRow ?? 3).y;
  const ref = canvas(); ref.g.imageSmoothingQuality = 'high'; ref.g.drawImage(drone, dx, dy, dw, dh);
  // two colours: the ink, and paper where the render is lit (lumMask's invert: ink where lightness < 1 - thr)
  const body = alphaThr(lumMask(ref, C.thr ?? 0.3, { invert: true, blur: 1.2 }), 0.5);
  // the stretch: one slice of the drone (through the body and motors), copied down to the bottom margin. Runs of ink
  // narrower than C.minRun on the slice (blade tips, struts seen edge-on) are dropped so the bands read as the parts
  const ys = dy + dh * (C.slice ?? 0.5);
  const row = body.g.getImageData(0, Math.round(ys * K), body.width, 1).data, bands = canvas();
  { let x0 = -1; for (let x = 0; x <= body.width; x++) { const on = x < body.width && row[x * 4 + 3] > 127; if (on && x0 < 0) x0 = x; if (!on && x0 >= 0) { if ((x - x0) / K >= (C.minRun ?? 10)) { bands.g.fillStyle = '#fff'; bands.g.fillRect(x0 / K, ys, (x - x0) / K, H - M - ys); } x0 = -1; } } }
  const inkM = union(body, bands);
  const lamp = canvas(); { const s = C.lampSize ?? 16; lamp.g.fillStyle = '#fff'; lamp.g.fillRect(Math.round(dx + dw * (C.lampX ?? 0.5) - s / 2), Math.round(dy + dh * (C.lampY ?? 0.28) - s / 2), s, s); }

  // small type: furniture bottom left beside "sky", subline 1 right of "the"
  const tx = { font: T, size: 16, weight: 400, lead: 1.15 };
  const furn = ['(Daily Poster)', '(No. 090)', '(Thursday 31 December)', '(Al Jazeera)', '(Day 8 of 12)'];
  const s1 = balance(C.subline, { ...tx, minW: 160, maxW: 300, lines: [5, 5], strict: true });
  const sm = canvas();
  const rowBelow = (y) => g32(0, Math.ceil((y - M) / GY32)).y;
  const fb = block(sm.g, furn, M, H - M, { ...tx, color: '#fff', anchor: 'bottom' });
  const theR = R[4];
  const sb = block(sm.g, s1.lines, W - M, rowBelow(theR.y), { ...tx, color: '#fff', align: 'right' });
  const fill = canvas(); // tight strips behind small-type lines that sit on the bands (Round 68)
  const strip = (b, n) => { for (let i = 0; i < n; i++) { const y0 = b.y + i * 16 * 1.15 - 3, r0 = { x: b.x - 3, y: y0, w: b.w + 6, h: 16 }; fill.g.fillStyle = '#fff'; fill.g.fillRect(r0.x, r0.y, r0.w, r0.h); } };
  strip(fb, furn.length); strip(sb, s1.lines.length);
  const fillOn = inter(fill, inkM);

  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);
  if (CAPTURE) {
    const p = canvas(); draw(p.g, out); draw(p.g, ref); snap('place-drone', p);
    const q = canvas(); draw(q.g, out); draw(q.g, tint(lumMask(ref, 0, {}), '#9a9a9a')); draw(q.g, tint(body, C.ink)); snap('step-thr-1', q);
  }
  draw(g, tint(body, C.ink));
  snap('step-thr-2', out);
  draw(g, tint(bands, C.ink));
  snap(`stretch-at-${Math.round(ys)}`, out);   // reel: a thin strip marqueed at the slice, copied, pulled down (Ben, 31 Dec)
  draw(g, tint(lamp, C.hl));
  snap('place-lamp', out);
  draw(g, tint(sm, C.text));
  snap('text-small', out);
  { const p = canvas(); draw(p.g, out); draw(p.g, tint(fill, C.fill)); draw(p.g, tint(sm, C.text)); }
  draw(g, tint(fillOn, C.fill)); draw(g, tint(sm, C.text));
  snap('step-strips-1', out);
  // the headline in its two colours for the reel
  const headOff = cut(head, inkM), headOn = inter(head, inkM);
  snapLines(union(tint(headOff, C.type), tint(headOn, C.bg)), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: N + 1, wear: 0.25 * k, spread: Math.min(0.85, 0.3 * k) });
    const ink = { wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) };
    const A = canvas(); draw(A.g, gg.canvas); printHead(A.g, head, C.type, C.finish, { bg: C.bg, seed: N + 2, ...ink });
    const B = canvas(); draw(B.g, gg.canvas); printHead(B.g, head, C.bg, C.finish, { bg: C.ink, seed: N + 2, ...ink });
    gg.save(); gg.setTransform(1, 0, 0, 1, 0, 0); gg.drawImage(cut(A, inkM), 0, 0); gg.drawImage(inter(B, inkM), 0, 0); gg.restore();
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, N + 3);
  snap('final', out);
  window.__info = { size: HS.size, gap: HS.o.gap, R, fb, sb, s1: s1.lines, dx, dy, dw, dh, ys };
  return out;
};
window.POSTER = async () => SETUP(__CW__);
