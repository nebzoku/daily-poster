// No. 089 · Concept 7 (Ben, 30 Dec: "ref these posters too, we have done lots of cool things before we can reuse, not just the ones
//   from yesterday", sending 063 1B Bridge Over Troubled Traffic) · "The Polar Express arrives", as a running pattern · Combined
// Built from: 063 1B (the whole headline repeated as one pattern, row after row, staggered and cropped by the edges, ghosted grey,
//   one row printed sharp on a tight fill, and a subject acting as a MASK over the pattern so inside it the same type prints in
//   another colour, Round 57); Round 68's tight fill; and today's scamp 01, the viaduct and train, as the mask.
// Re-cast for the story: the rows of words run across the sheet like carriages passing, edge to edge, without end. The viaduct is
//   drawn only by the words: wherever the drawing is snowy stone the words print in deep green, wherever it is the train they print
//   red, and everywhere else (the night sky) they stay a pale ghost. One row, the one the train runs along, is the headline itself,
//   sharp and dark on a frost-blue strip (the one hint, grown into a strip as 063's mint was): the express arriving.
// crisp route: a flat type-led poster where every line of type flips colour across the mask (Round 107): the rows printed whole with
//   typePrint at their size, then paperTexture.
// Composition: off-white paper; sixteen rows of "The Polar Express arrives" at one size, tight leading, each row stepped along so the
//   words stagger, cropped by both edges; the viaduct's arches and deck emerge in green out of the grey pattern, the train in red; one
//   row across the upper third on a frost strip; the furniture and subline 1 top left and top right on the top margin.
// Story in one line: polar air from Canada and Greenland arrives over Scotland, bringing snow and ice as 2026 ends.
// Everyday thing: a train going past, carriage after carriage; a headline you hear repeated on every bulletin.
// Type: PP Neue Montreal Semibold (type-specimens.md: Neue Montreal, sentence case in the specimens), the grotesk of 063's pattern,
//   sentence case; small type Neue Montreal Text Book.
// Finish and paper: letterpress on smooth (typePrint), paperTexture.
// Headline arrangement: the headline repeated as a full-page pattern, one row sharp (none of today's other concepts does this).
// Ground: paper.
// Mood check: rhythmic, relentless, a little dizzy, like a train passing at speed in the snow.
window.POSTER = async () => {
  const C = __CW__; seed(8971);
  const D = 'PPNeueMontreal-Semibold', T = C.small ?? 'PPNeueMontrealText-Book', S = C.size;
  await fonts([`400 ${S}px "${D}"`, `400 16px "${T}"`, ...(C.marker ? [`400 100px "${C.marker}"`] : [])]);
  const sc = await img(C.scamp);
  const out = canvas(), g = out.g;
  g.fillStyle = C.paper; g.fillRect(0, 0, W, H); snap('bg', out);

  // the drawing, only to read from: snow and stone (pale), the train (red), the rest
  const src = canvas(); src.g.filter = `blur(${C.soft * K / 2}px)`; cover(src.g, sc, { x: 0, y: 0, w: W, h: H }, { fy: C.fy, zoom: C.zoom }); src.g.filter = 'none';
  const stone = alphaThr(blurred(lumMask(src, C.stoneThr), C.maskBlur), 0.5);
  const red = (() => { const c = canvas(); draw(c.g, src); const id = c.g.getImageData(0, 0, c.width, c.height), d = id.data;
    for (let p = 0; p < d.length; p += 4) { const r = d[p], gg = d[p + 1], b = d[p + 2]; const on = r > 150 && r - gg > 60 && r - b > 60; d[p] = d[p + 1] = d[p + 2] = 255; d[p + 3] = on ? 255 : 0; }
    c.g.putImageData(id, 0, 0); return alphaThr(blurred(c, C.redBlur ?? 2), C.redThr ?? 0.3); })();
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, src, 'source-over', 0.5); snap('place-illustration', p); }

  // the small type on the top margin; the pattern starts on the first row clear of it
  const tx = { font: T, size: 16, weight: 400, lead: 1.0, color: C.text };
  const sub = balance(C.subline, { ...tx, minW: C.subMin ?? 150, maxW: 260, lines: [5, 5], strict: true });
  const small = canvas(); const r0 = block(small.g, C.furniture, M, M, tx), r1 = block(small.g, sub.lines, W - M, M, { ...tx, align: 'right' });
  const clearY = Math.max(r0.y + r0.h, r1.y + r1.h) + C.smallGap;
  // the rows: the whole headline repeated, one size, tight leading, each row stepped along by C.step of a phrase
  const mq = canvas(10, 10).g; mq.font = `400 ${S}px "${D}"`; mq.letterSpacing = `${C.track * S / 1000}px`;
  const phrase = C.phrase + '\u2002', pw = mq.measureText(phrase).width, capH = mq.measureText('H').actualBoundingBoxAscent;
  const pitch = Math.round(S * C.lead), rows = [], sharpRow = canvas(), ghost = canvas();
  const n = Math.ceil((H - clearY) / pitch) + 1;
  for (let k = 0; k < n; k++) {
    const base = clearY + capH + k * pitch, off = -((k * C.step * pw) % pw) - pw * 0.15, dst = k === C.sharp ? sharpRow : ghost;
    dst.g.font = mq.font; dst.g.letterSpacing = mq.letterSpacing; dst.g.fillStyle = '#fff';
    if (C.para) {   // Ben, 30 Dec: the day's words as one running paragraph, row on into row, cropped by both edges
      if (k === 0) { window.__pi = 0; }
      const para = C.para + ' ', lead = S * 0.4; let t = '', i = window.__pi;
      while (mq.measureText(t).width < W + lead * 2) { t += para[i % para.length]; i++; }
      window.__pi = i; dst.g.fillText(t, -lead, base);
    } else for (let x = off; x < W + pw; x += pw) dst.g.fillText(phrase, x, base);
    rows.push(base);
    if (CAPTURE && k < 3) { const p = canvas(); draw(p.g, out); draw(p.g, tint(ghost, C.ghost)); snap(k ? `dup-row-${String(k).padStart(2, '0')}` : 'text-row', p); }
  }
  // the strip under the sharp row, tight to the type: from just above the cap height to just under the descenders
  const sb = rows[C.sharp], strip = { x: 0, y: sb - capH - S * 0.08, w: W, h: capH + S * 0.3 };
  const ghostC = ghost;
  // the mask: inside the stone the words print green, inside the train red, the rest stays ghost
  const gStone = inter(ghostC, stone), gRed = inter(ghostC, red), gRest = cut(cut(ghostC, stone), red);
  // C.marker (Ben, 30 Dec): the strip becomes a length of frost-blue masking tape across the sheet, the headline written on it once
  // in marker pen, laid over the rows (tape is opaque)
  // C.marker (Ben, 30 Dec): the strip becomes a length of frost-blue masking tape from off the left edge to C.tapeEnd (the right
  // margin), the headline written on it once in marker, as large as the tape allows: sized by the width, then the tape's height
  // hugs the writing (C.markV px above and below the ink)
  const tapeEnd = C.tapeEnd ?? W + 40, span = Math.min(W, tapeEnd) - M, mark = canvas(); let mSize = 0, tapeR = null;
  if (C.marker) { const q = mark.g; q.font = `400 100px "${C.marker}"`; const w0 = q.measureText(C.phrase).width; mSize = Math.floor(100 * (span - C.markPad) / w0);
    q.font = `400 ${mSize}px "${C.marker}"`; const mm = q.measureText(C.phrase), asc = mm.actualBoundingBoxAscent, de = mm.actualBoundingBoxDescent;
    const th = asc + de + 2 * C.markV, cy = strip.y + strip.h / 2; tapeR = { x: -40, y: cy - th / 2, w: tapeEnd + 40, h: th };
    q.fillStyle = '#fff'; q.textAlign = 'center'; q.save(); q.translate(M + span / 2, cy); q.rotate(C.markRot * Math.PI / 180); q.fillText(C.phrase, 0, (asc - de) / 2); q.restore(); }
  else { g.fillStyle = C.fill; g.fillRect(strip.x, strip.y, strip.w, strip.h); snap('shape-strip', out); }
  const lay = (q, k) => {
    draw(q, typePrint(gRest, S, C.ghost, { finish: C.finish, bg: C.paper, seed: 8972 }));
    draw(q, typePrint(gStone, S, C.stoneInk, { finish: C.finish, bg: C.paper, seed: 8973 }));
    draw(q, typePrint(gRed, S, C.redInk, { finish: C.finish, bg: C.paper, seed: 8974 }));
    if (C.marker) { tape(q, tapeR, C.fill, 8978); draw(q, typePrint(mark, mSize, C.type, { finish: C.markFinish ?? C.finish, bg: C.fill, seed: 8975 })); }
    else draw(q, typePrint(sharpRow, S, C.type, { finish: C.finish, bg: C.fill, seed: 8975 }));
    draw(q, typePrint(small, 16, C.text, { seed: 8976 }));
  };
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, tint(ghostC, C.ghost)); snap('step-mask-1', p); draw(p.g, tint(gStone, C.stoneInk)); draw(p.g, tint(gRed, C.redInk)); snap('step-mask-2', p); draw(p.g, small); snap('text-small', p); }
  if (C.marker && CAPTURE) { const p = canvas(); draw(p.g, out); tape(p.g, tapeR, C.fill, 8978); snap('place-tape', p); }
  snapLines(tint(C.marker ? mark : sharpRow, C.type), [C.marker ? { x: 0, y: tapeR.y, w: W, h: tapeR.h } : { x: 0, y: strip.y, w: W, h: strip.h }]);
  inkTrials(out, (q, k) => { lay(q, k); paperTexture(q, C.stock, 8977, { ink: 0.1 * k }); });
  lay(g, 1); snap('printed', out);
  // one strip of masking tape over an edge, on a grid line, clear of the type (Ben, 30 Dec: tape on every concept, Rounds 23 and 24)
  if (C.tape) { const [tx0, edge, len] = C.tape; tape(g, { x: tx0 - TAPE_W / 2, y: edge === 'top' ? -20 : H - len + 20, w: TAPE_W, h: len }, C.tapeCol, 8999); snap('place-tape', out); }
  paperTexture(g, C.stock, 8977, { ink: 0.09 });
  crease(g);   // the folds (Ben, 30 Dec: on every concept, Rounds 90 and 97)
  snap('final', out);
  window.__info = { rows: rows.length, sharp: C.sharp };
  return out;
};
