// No. 090 · Concept 1 · "Twinkle / twinkle / little drone" · CLASSIC · Bodoni Moda Black Italic (the brief's display), sentence case
// grid: 32
// Composition: Off-white paper. On the bottom margin, the headline as one tight interlocked block in a high-contrast
//   serif in sentence case, ranged left, in three lines (the rhyme's own beats), "little drone" edge to edge, standing
//   like the crowd on the waterfront. Above it, a large flat rectangle of the day's green
//   fills the sheet from one 32-grid column in from the left margin to the right margin and across the middle rows:
//   the empty sky, a canvas with nothing on it but one small sugarplum drone, high in its right half, a lone star. A
//   thin strip of the palette's rose runs down the left margin beside the field with "Day 8 of 12" spaced down it in
//   paper. Above the field, on the top margin, four small columns on one top line: the furniture and all three
//   sublines, each four lines (the digest pin's dense blocks above and below the field). The field is the clean space, about a third of the sheet.
// Story in one line: Hong Kong's largest-ever drone show, 5,000 drones over Victoria Harbour, painted the night sky
//   as the old year turned.
// Everyday thing: the nursery rhyme everyone knows, Twinkle Twinkle Little Star, and a drone up in the sky like a star.
// Visual idea (the blank sky as a canvas + one tiny drone in it = the night sky before the show, the first light of
//   five thousand): the field is the canvas the subline talks about; the one drone twinkles as the star of the rhyme.
// Image: object-1, the brief's 3D quadcopter, cut out by its own alpha as one flat sugarplum silhouette, small (the
//   highlight on its one focal element).
// Type: Bodoni Moda, the brief's display face (Round 11's serif in sentence case, tight leading and tracking): Black
//   Italic (Ben, 31 Dec, in place of the first set's Medium roman), the heavy slanted strokes like a lullaby sung out; small type in Jost, the brief's text face, SemiBold on board (Round 100).
// MOODBOARD: digest 2026-w53, Try this week 2, "One empty field" (Tjaša's pin): a big flat field on 32-grid lines, the
//   headline one tight block above it, the small type below on paper, a thin strip down the left margin carrying the
//   day. Changed: the field holds one small whole shape from the story, the drone, which the move allows as a shape
//   (it is the only thing in the sky); the small type below is all three sublines as columns.
// EDITORIAL (Round 41, classic day): all three sublines set as columns, with our headline the only headline.
// Finish and paper: the headline foil-flat (black hot foil; on flat paper, nothing printed under it, Round 94) on
//   board (Round 76); the field and strip printed in the same pass, crisp.
// Headline arrangement: one tight block on the bottom margin, the open sky (the field) above it (moved from the top
//   margin so it doesn't repeat 089's Frost at Midnight).
// Mood check: quiet and charming, a lullaby before the fireworks; one small thing to find.
const SETUP = async (C) => {
  const D = C.headFont ?? 'Bodoni Moda', DW = C.headWeight ?? 900, DS = C.headStyle ?? 'italic', T = 'Jost', TW = 600, N = 9011;
  await fonts([`${DS} ${DW} 100px "${D}"`, `${TW} 16px "${T}"`]);
  const drone = trim(await media('media/2026-12-31/object-1.png'));
  seed(N);

  // headline: three lines interlocked, one leading, the last line's ink on the bottom margin (Round 8)
  const L0 = ['Twinkle', 'twinkle', 'little drone'];
  const HS = inkSafe(L0, { font: D, weight: DW, style: DS, size: 160, gap: C.gap ?? -40, minGap: C.minGap ?? 9, space: C.space ?? 'font', word: 0.24 }, W - 2 * M, { finish: C.finish });   // Round 117: the font's own spacing, tracked -40, capitals' arms tucked
  // the widest line to both margins by opening its word space, never the letters (Round 14), since the tracking is fixed
  const L = spreadWords(HS.lines, W - 2 * M), base = (t) => t.base - t.box.y;
  // one leading for the stack (Round 62): the largest pitch any pair needs not to touch
  const pitch = Math.max(...L.slice(1).map((t, i) => interlockPitch(L[i], 'L', t, 'L', C.lineGap ?? 6)));
  const head = canvas();
  const tmp = canvas(), last = place(tmp, L[2], { left: M, bottom: H - M });
  const bLast = last.y + base(L[2]);
  const R = L.map((t, i) => place(head, t, { left: M, top: bLast - pitch * (2 - i) - base(t) }));

  // small type: four columns of four lines, first caps on the top margin (the 32 grid's row 0)
  const tx = { font: T, size: 16, weight: TW, lead: 1.15 };
  const furn = ['(Daily Poster)', '(No. 090)', '(Thursday 31 December)', '(Al Jazeera)'];
  const colX = [0, 8, 16, 24].map((c) => g32(c, 0).x), colW = GX32 * 7;   // on the left margin and the quarter lines (Ben, 31 Dec: no indent)
  const subs = C.sublines.map((s) => balance(s, { ...tx, minW: 150, maxW: colW, lines: [4, 4], strict: true }));
  const sm = canvas();
  const pitchT = 16 * 1.15, blockH = 3 * pitchT + 12;
  const yS = g32(0, 0).y;
  const B = [block(sm.g, furn, colX[0], yS, { ...tx, color: '#fff' }), ...subs.map((s, i) => block(sm.g, s.lines, colX[i + 1], yS, { ...tx, color: '#fff' }))];

  // the field: 32-grid column 1 to the right margin, from C.gapRows rows under the small type to C.footRows rows above
  // the headline's ink (ascenders included)
  const fRow0 = Math.ceil((yS + blockH - M) / GY32) + (C.gapRows ?? 2);
  const fRow1 = Math.floor((Math.min(...R.map((r) => r.y)) - M) / GY32) - (C.footRows ?? 1);
  const field = g32(1, fRow0, 31, fRow1 - fRow0);
  const strip = g32(0, fRow0, 1, fRow1 - fRow0);
  // the strip's letters, spaced down it
  const day = 'Day 8 of 12'.split(''), stp = canvas();
  { const g = stp.g; g.font = `${TW} 16px "${T}"`; g.fillStyle = '#fff'; g.textAlign = 'center'; const n = day.length, top = strip.y + GY32, bot = strip.y + strip.h - GY32;
    day.forEach((ch, i) => { if (ch !== ' ') g.fillText(ch, strip.x + strip.w / 2, top + 12 + (bot - top - 12) * i / (n - 1)); }); }
  // the drone, small, on grid lines in the field's upper right
  const dCols = C.droneCols ?? 4, dw = GX32 * dCols, dh = drone.height * dw / drone.width;
  const dx = g32(C.droneCol ?? 22, 0).x, dy = g32(0, fRow0 + (C.droneRow ?? 3)).y;
  const dr = canvas(); dr.g.imageSmoothingQuality = 'high'; dr.g.drawImage(drone, dx, dy, dw, dh);
  const dm = alphaThr(dr, 0.5);

  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);
  g.fillStyle = C.field; g.fillRect(field.x, field.y, field.w, field.h);
  snap('shape-field', out);
  g.fillStyle = C.strip; g.fillRect(strip.x, strip.y, strip.w, strip.h);
  snap('shape-strip', out);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, dr); snap('place-drone', p); }
  draw(g, tint(dm, C.hl));
  snap('step-drone-1', out);
  draw(g, tint(stp, C.stripText ?? C.bg));
  draw(g, tint(sm, C.text));
  snap('text-small', out);
  snapLines(tint(head, C.type), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: N + 1, wear: 0.2 * k, spread: Math.min(0.85, 0.3 * k) });
    printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: N + 2, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k), light: 0.4 });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, N + 3);
  snap('final', out);
  window.__info = { size: HS.size, gap: HS.o.gap, pitch, R, B, field, subs: subs.map((s) => s.lines), dx, dy, dw, dh };
  return out;
};
window.POSTER = async () => SETUP(__CW__);
