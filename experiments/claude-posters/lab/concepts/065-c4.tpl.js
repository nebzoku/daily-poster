// No. 065 · Concept 4 (second set, Ben: "don't love any of these") · "HAVE YOU ANY CASHMERE?" as a knitted pattern.
// Story in one line: a herd of goats on an Angus farm is being raised for cashmere, bringing Scottish-grown fibre back.
// Everyday thing: a knitted jumper, row after row of stitches; and the nursery rhyme's question.
// Visual idea (the question + a goat = the fibre in the yarn): the whole headline runs on through every row like
//   rows of knitting, one size and one leading, each row staggered, ghosted tint on tint (Round 57's repeated headline).
//   A goat's silhouette is a solid lime field masked over the pattern: inside it the same rows print in full ink, so
//   the goat is knitted out of the question. One row reads clean from the left margin, the ? in indigo.
// Image: image-07 (Goat amulet, 200 BCE-200 CE, The Met), its outline only, lifted off the backdrop by colour: a goat
//   walking in clean side profile, tail up, horn and beard, so the shape alone says goat.
// Headline arrangement: the repeated headline pattern filling the sheet below a clean top band (furniture and
//   subline there, on the top margin); one row edge to edge reads clean.
// Type: Epilogue Black caps; Epilogue Medium small type.
// Finish and paper: screen on rough: flat, dense screen ink with tooth, like a printed knit swatch.
// Mood check: warm, woolly, playful; the goat appears out of the pattern.
window.POSTER = async () => {
  const C = __CW__;
  seed(6541);
  const D = 'Epilogue', T = 'Epilogue';
  await fonts([`900 100px "${D}"`, `500 16px "${T}"`]);
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the headline fitted edge to edge on one line: that size for every row
  const HS = inkSafe(['HAVE YOU ANY CASHMERE?'], { font: D, weight: 900, size: 96, gap: 12, minGap: 6, word: 0.28 }, W - 2 * M, { finish: C.finish });
  const o = { ...HS.o, size: HS.size }, base = (t) => t.base - t.box.y, line0 = HS.lines[0], line = spreadWords(HS.lines, W - 2 * M)[0];   // the clean row edge to edge: word spaces opened, never the letters
  console.log('size', HS.size, Math.round(line0.box.w), Math.round(line.box.w), pairGaps(line0));
  const run = setOptical(Array(5).fill('HAVE YOU ANY CASHMERE?').join(' '), o);
  const period = run.xs[18] - run.xs[0];                                     // one headline and its word space (18 letters per repeat)
  const capH = base(setOptical('H', o)), pitch = ROW / Math.floor(ROW / (capH * 1.08));   // rows on an even division of the grid row
  const top = M + ROW;                                                       // the pattern starts on the row-1 line
  const rows = canvas(), clean = canvas(), cleanN = C.cleanRow;
  const rowB = (n) => top + n * pitch + (pitch + capH) / 2;
  let Rclean = null;
  for (let n = 0; top + n * pitch < H; n++) {
    if (n === cleanN) { Rclean = place(clean, line, { left: M, top: rowB(n) - base(line) }); continue; }
    const off = (((n * C.stagger) % 1) + 1) % 1 * period;
    place(rows, run, { left: M - period * 2 + off, top: rowB(n) - base(run) });
  }
  // the clean row's ?: everything right of the E's right edge
  // (measured on the last word on its own: the word is placed ink-right on the right margin)
  const f = `normal 900 ${HS.size}px "${D}"`, lw = setOptical('CASHMERE?', o), xs = lw.xs;
  const eR = xs[7] + glyphProfile('E', f, HS.size).x1, qL = xs[8] + glyphProfile('?', f, HS.size).x0;
  const qx = (W - M - lw.box.w) + (eR + qL) / 2 - xs[0] - glyphProfile('C', f, HS.size).x0;
  const qM = inter(clean, rectMask({ x: qx, y: 0, w: W, h: H })), cleanB = cut(clean, qM);
  snap('place-pattern', (() => { const p = canvas(); draw(p.g, out); draw(p.g, tint(rows, C.ghost)); draw(p.g, tint(clean, C.ghost)); return p; })());

  // the goat: the amber amulet's walking outline (tail up, horn, beard), lifted off its blue-grey backdrop by colour,
  // margin to margin, its feet on the row-7 line
  const am = await media('media/2026-12-06/image-07-2160.jpg');
  const fx0 = 592, fy0 = 545, fw = 930, fh = 606, sc = (W - 2 * M) / fw, gh = fh * sc, gx = M, gy = M + ROW * (C.feetRow || 7) - gh;
  const src = canvas(); src.g.drawImage(am, gx - fx0 * sc, gy - fy0 * sc, am.naturalWidth * sc, am.naturalHeight * sc);
  const raw = (() => { const c = canvas(), id = src.g.getImageData(0, 0, src.width, src.height), d = id.data;
    for (let i = 0; i < d.length; i += 4) { const on = d[i + 3] > 0 && (d[i] - d[i + 2] > 18 || (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) < 70); d[i] = d[i + 1] = d[i + 2] = 255; d[i + 3] = on ? 255 : 0; }
    c.g.putImageData(id, 0, 0); return c; })();
  const goat = alphaThr(blurred(alphaThr(blurred(alphaThr(blurred(alphaThr(blurred(raw, 8), 0.45), 3), 0.5), 4), 0.9), 4), 0.12);
  const inG = inter(rows, goat), outG = cut(rows, goat);
  const cleanIn = inter(cleanB, goat), cleanOut = cut(cleanB, goat);
  snap('shape-goat', (() => { const p = canvas(); draw(p.g, out); draw(p.g, tint(outG, C.ghost)); draw(p.g, tint(inG, C.ink)); draw(p.g, tint(clean, C.ghost)); return p; })());
  // the goat is a solid field (its outline must read at a glance: Round 39); the rows inside it print in full ink
  draw(g, tint(goat, C.field));
  draw(g, tint(outG, C.ghost));

  // small type in the clean top band: furniture on the left margin, the subline from column 2, first caps on the top margin
  const t = { font: T, size: 16, weight: 500, lead: 0.9, color: C.text };
  const furn = ['(Daily Poster)', '(No. 065)', '(Sunday 6 December)', '(BBC News)'];
  const sub = balance('A herd of goats on an Angus farm is helping revive cashmere grown in Scotland.', { ...t, minW: 180, maxW: COL * 2 - 16, lines: [4, 4], strict: true });
  const sm = canvas();
  block(sm.g, furn, M, M, t);
  block(sm.g, sub.lines, M + COL * 2, M, t);
  draw(g, sm);
  snap('text-small', out);
  window.__info = { size: HS.size, pitch, capH, Rclean };

  const head = union(inG, cleanIn, cleanOut);
  snapLines(union(tint(inG, C.ink), tint(cleanOut, C.cleanCol), tint(cleanIn, C.cleanIn), tint(qM, C.hl)), [Rclean]);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 6542, wear: 0.25 * k, spread: Math.min(0.85, 0.4 * k) });
    printHead(gg, inG, C.ink, C.finish, { bg: C.bg, seed: 6543 });
    printHead(gg, cleanOut, C.cleanCol, C.finish, { bg: C.bg, seed: 6544 });
    printHead(gg, cleanIn, C.cleanIn, C.finish, { bg: C.bg, seed: 6545 });
    printHead(gg, qM, C.hl, C.finish, { bg: C.bg, seed: 6546 });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 6547);
  snap('final', out);
  return out;
};
