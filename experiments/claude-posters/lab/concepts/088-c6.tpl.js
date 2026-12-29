// grid: 32
// No. 088 · Concept 6 (concept 3 reworked, Ben, 29 Dec: keep the image texture and body copy underneath, repeat sublines so
//   there is more body copy in several columns at tighter leading; the blackletter headline larger and tighter; the day's date
//   in the same big type, repeated down like the pink example; outlines either as ellipses or as pills that grow and shrink
//   with their words, like an outlined UI button with a thick stroke, stacked; the poster's number and the day of Christmas
//   too; the big type and outlines a separate screen-print layer over the editorial base) · "The year / ends in fire"
// From Ben's screenshot moodboard/088/03 (the Space Settlements poster: a newspaper page of text columns and photographs in
//   black, with a magenta layer printed over it: big bold type in stacked outlined pills, Space Settlements, the date as two
//   circles, the day and time, the venue).
// Taken: the two layers: a dense editorial base in one dark ink, and a second bright screen-printed layer overprinting it: big
//   type at one size in thick outlined buttons whose width follows their content, stacked down the sheet, touching.
// Changed: the base is the brief's: the Met's comet over Strasbourg (image-01), the starry sky (design-05) and the Morasko iron
//   meteorite (object-1) as photographs in maroon, with columns of the day's real copy (the summary and the sublines of all three
//   concepts, repeated as a page of text does) and the summary as a lead paragraph. The bright layer is the day's green, in
//   the brief's blackletter, Grenze Gotisch: the headline in one big button, then Tue. with 29 and 12 as two round buttons
//   (today's date), No. 088, Day 6 of 12. The comet's head in the print is the one sugarplum point.
// Shape: C.shape 'pill' (outlined buttons, the reference's) or 'oval' (the ellipses of concept 3), one per colourway, to compare.
// Type: Grenze Gotisch Bold (the brief's display; blackletter never all caps, Round 49), one size for the whole green layer,
//   tight leading; Grenze Medium for the copy, 16 px at 1.04 leading, the lead paragraph 24 px at 1.04.
// Legibility: the base knocked out under the big type's own letter shapes (C.knock), so the letters print clean.
// Finish and paper: the base riso on newsprint (printAll); the green layer printed separately in screen and laid on as an
//   overprint (multiply), so the copy and pictures show through it, as in the reference.
// Headline arrangement: a stack of outlined buttons from the top margin down the left two thirds, the headline in the first.
// Ground: paper.
// Mood check: a gig flyer printed over the evening paper; festive, loud and crafted.
window.POSTER = async () => {
  const C = __CW__; seed(8871);
  const D = 'Grenze Gotisch', T = 'Grenze';
  await fonts([`700 100px "${D}"`, `500 16px "${T}"`, `500 24px "${T}"`]);
  const brief = await (await fetch('/site/data/latest.json')).json();
  const print = await media('media/2026-12-29/image-01-2160.jpg'), sky = await media('media/2026-12-29/design-05-2160.jpg'), rock = trim(await media('media/2026-12-29/object-1.png'));
  const out = canvas(), g = out.g;
  g.fillStyle = C.paper; g.fillRect(0, 0, W, H); snap('bg', out);
  const base = canvas();   // the editorial layer, in the base ink

  // pictures on the right: the comet print (its whole picture area) bled off the right edge, the sky and the meteorite under it
  const thrImg = (img, r, crop, thr) => { const c = canvas(), q = c.g; q.imageSmoothingQuality = 'high'; q.filter = 'grayscale(1)'; const [cx0, cy0, cw, chh] = crop; q.drawImage(img, cx0 * img.width, cy0 * img.height, cw * img.width, (chh ?? cw * r.h / r.w * img.width / img.height) * img.height, r.x, r.y, r.w, r.h); q.filter = 'none'; return { raw: c, ink: inter(lumMask(c, thr, { invert: true, blur: 0.4 }), rectMask(r)) }; };
  const px = M + 16 * GX32, pr0 = { x: px, y: M + GY32, w: W - px }; pr0.h = pr0.w * (0.705 * print.height) / (0.83 * print.width);
  const bP = thrImg(print, pr0, [0.085, 0.17, 0.83, 0.705], C.thr ?? 0.55);
  const hx = pr0.x + (0.155 - 0.085) / 0.83 * pr0.w, hy = pr0.y + (0.595 - 0.17) / 0.705 * pr0.h;
  const bTop = M + 9.5 * GY32, bH = 7.5 * GY32, r1 = { x: px, y: bTop, w: 8 * GX32 - 10, h: bH }, r2 = { x: M + 24 * GX32, y: bTop, w: W - (M + 24 * GX32), h: bH };
  const bS = thrImg(sky, r1, [0.3, 0.56, 0.36], C.thr2 ?? 0.7);
  const bR = (() => { const c = canvas(), q = c.g, s = Math.min((r2.w - 16) / rock.width, (r2.h - 8) / rock.height); q.drawImage(rock, r2.x + (r2.w - rock.width * s) / 2, r2.y + (r2.h - rock.height * s) / 2, rock.width * s, rock.height * s);
    const sil = alphaThr(lumMask(c, 0.04, { soft: 0 }), 0.5); return { raw: c, ink: cut(sil, inter(lumMask(c, C.thr3 ?? 0.42, { blur: 0.4 }), sil)) }; })();
  [bP, bS, bR].forEach((b, i) => { if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, tint(base, C.ink)); draw(p.g, b.raw); snap(`place-cell-0${i + 1}`, p); } draw(base.g, b.ink); });

  // the copy: columns of the day's real text, repeated as a page runs on, 16 px at tight leading
  const mk = (sz) => { const q = canvas(10, 10).g; q.font = `500 ${sz}px "${T}"`; q.letterSpacing = `${-0.02 * sz}px`; return q; };
  const tx = { font: T, size: 16, weight: 500, lead: C.lead ?? 1.04, color: '#fff' };
  const paras = [brief.story.summary, ...brief.sublines, `Fireballs ring in the year. Let it glow. The year ends in fire.`, `Picture: ${brief.images[0].title.replace(', n.d.', '')}, ${brief.images[0].credit}, ${brief.images[0].source}. ${brief.images[4].title}, ${brief.images[4].source}. ${brief.objects[0].model.title.replace(/[“”]/g, '')}, ${brief.objects[0].model.creator}.`];
  let pi = 0; const column = (x, y0, y1, w) => { const q = mk(16), pitch = 16 * tx.lead, cap = q.measureText('H').actualBoundingBoxAscent; let lines = []; while ((lines.length + 1) * pitch < y1 - y0 - cap) { lines.push(...breakLines(q, paras[pi % paras.length], w), ''); pi++; }
    lines = lines.slice(0, Math.floor((y1 - y0 - cap) / pitch) + 1); while (lines.length && !lines[lines.length - 1]) lines.pop(); block(base.g, lines, x, y0, tx); };
  const cw = 7.4 * GX32;
  column(M, M, M + 27.5 * GY32, cw); column(M + 8 * GX32, M, M + 27.5 * GY32, cw);
  const capY = bTop + bH + 10;
  block(base.g, breakLines(mk(16), `(01) ${brief.images[4].title}, ${brief.images[4].source}`, r1.w - 6), r1.x, capY, tx);
  block(base.g, breakLines(mk(16), `(02) ${brief.objects[0].model.title.replace(/[“”]/g, '')}, ${brief.objects[0].model.creator}`, r2.w - 20), r2.x, capY, tx);
  column(px, M + 19.5 * GY32, M + 28.5 * GY32, cw); column(M + 24 * GX32, M + 19.5 * GY32, M + 28.5 * GY32, W - M - (M + 24 * GX32));
  // the lead paragraph (the summary, 24 px) bottom left; furniture and subline 3 bottom right on the bottom margin
  const leadL = breakLines(mk(24), brief.story.summary, 15.4 * GX32);
  block(base.g, leadL, M, H - M - (leadL.length - 1) * 24 * (C.lead ?? 1.04) - 17, { ...tx, size: 24, lead: C.lead ?? 1.04 });
  const furn = ['(Daily Poster)', '(No. 088)', '(Tuesday 29 December)', '(BBC News)', '(Day 6 of 12)'];
  const sub = balance(C.sublines[0], { ...tx, minW: 150, maxW: cw, lines: [5, 5], strict: true }).lines;
  block(base.g, furn, px, H - M, { ...tx, anchor: 'bottom' }); block(base.g, sub, M + 24 * GX32, H - M, { ...tx, anchor: 'bottom' });
  draw(g, tint(base, C.ink)); snap('text-small', out);
  const dot = canvas(); dot.g.fillStyle = '#fff'; dot.g.beginPath(); dot.g.arc(hx, hy, C.dotR ?? 7, 0, Math.PI * 2); dot.g.fill(); draw(g, tint(dot, C.hl)); snap('place-head', out);

  // the green layer: big blackletter at one size, in outlined buttons stacked from the top margin, touching
  const lw = C.lw ?? 10, mq = canvas(10, 10).g;
  const sizeFor = (t, w) => { const l = setOptical(t, { font: D, weight: 700, size: 100, gap: 12, minGap: 5, word: 0.26 }); return Math.floor(100 * w / l.box.w / 8) * 8; };
  const hlines = ['The year', 'ends in fire'];
  const S = C.size ?? Math.min(240, sizeFor(hlines[1], W - 2 * M - 2 * lw - (C.headPad ?? 150)));
  const so = { font: D, weight: 700, size: S, gap: C.gap ?? 10, minGap: 4, word: 0.24 };
  const set = (t) => setOptical(t, so); mq.font = `700 ${S}px "${D}"`;
  const xH = mq.measureText('x').actualBoundingBoxAscent, capH = mq.measureText('H').actualBoundingBoxAscent;
  const green = canvas(), outl = canvas(), R = [], boxes = [];
  const shape = (q, b) => { q.beginPath(); if ((C.shape ?? 'pill') === 'oval') q.ellipse(b.x + b.w / 2, b.y + b.h / 2, b.w / 2 * (C.ovX ?? 1.08), b.h / 2 * (C.ovY ?? 1.1), 0, 0, Math.PI * 2); else q.roundRect(b.x, b.y, b.w, b.h, Math.min(b.h, b.w) / 2); q.stroke(); };
  // row 1: the headline, two lines interlocked, centred in one button margin to margin
  const hl = hlines.map(set), pitch = interlockPitch(hl[0], 'C', hl[1], 'C', C.lgap ?? 2);
  const vpad = C.vpad ?? Math.round(S * 0.2), hBox = { x: M + lw / 2, y: M + lw / 2, w: W - 2 * M - lw };
  const b0 = hBox.y + vpad + xH + (hl[0].base - hl[0].box.y) - (hl[0].base - hl[0].box.y);   // first baseline: the x-height top vpad below the button's top
  const base1 = hBox.y + vpad + xH; hBox.h = (base1 + pitch) - hBox.y + vpad; boxes.push(hBox);   // last baseline vpad above the bottom (Round 95)
  R.push(place(green, hl[0], { cx: W / 2, top: base1 - (hl[0].base - hl[0].box.y) }), place(green, hl[1], { cx: W / 2, top: base1 + pitch - (hl[1].base - hl[1].box.y) }));
  // the rows under it: each button sized to its words, buttons in a row side by side, rows touching
  const rowsT = C.rows ?? [['Tue.', '29', '12'], ['No. 088'], ['Day 6 of 12']];
  const bh = capH + 2 * (C.rowPad ?? Math.round(S * 0.22)); let y = hBox.y + hBox.h - lw / 2 + lw / 2;
  rowsT.forEach((row) => { let x = M + lw / 2; const ls2 = row.map(set);
    // like a button: the side padding is the same in every button of the row, and shrinks if the row would run past the margin
    let hp = C.hpad ?? Math.round(bh * 0.3); const tot = (h) => ls2.reduce((a, l) => a + Math.max(bh, l.box.w + 2 * h), 0); while (hp > 12 && tot(hp) > W - 2 * M - lw) hp -= 2;
    row.forEach((t, j) => { const l = ls2[j], w = Math.max(bh, l.box.w + 2 * hp), b = { x, y, w, h: bh }; boxes.push(b);
      R.push(place(green, l, { cx: x + w / 2, top: y + (bh + capH) / 2 - (l.base - l.box.y) })); x += w; });
    y += bh; });
  outl.g.strokeStyle = '#fff'; outl.g.lineWidth = lw; boxes.forEach((b) => shape(outl.g, b));
  console.log('green', S, Math.round(pitch), Math.round(y), boxes.length);
  if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, tint(outl, C.ring), 'multiply'); snap('shape-buttons', p); }
  snapLines(tint(green, C.type), R);

  const prt = (q, k) => {
    printAll(q, C, { seed: 8872, wear: 0.25 * k, spread: Math.min(0.85, 0.3 * k) });
    // legibility (Ben, 29 Dec: "what can we do to make the headline more legible over the image"): the base is knocked out
    // under the big type, as a screen printer would, so every letter prints clean in the bright ink on bare paper. Only the
    // letters' own shapes plus a hair of trap (C.trap px), no halo or box; the buttons still overprint
    if (C.knock !== false) { const ko = alphaThr(blurred(green, (C.trap ?? 1.5) * 2), 0.02); draw(q, tint(ko, C.paper)); }
    const layer = canvas(); layer.g.fillStyle = '#fff'; layer.g.fillRect(0, 0, W, H);
    draw(layer.g, tint(inkEdge(outl, 0.6, 8873), C.ring));
    printHead(layer.g, green, C.type, C.finish2 ?? 'screen', { bg: '#FFFFFF', seed: 8874, wear: 0.3 * k, spread: Math.min(0.85, 0.2 * k) });
    draw(q, layer, 'multiply', C.over ?? 1);   // the green screen layer overprinting the editorial page
  };
  inkTrials(out, prt);
  prt(g, 1); snap('printed', out);
  stock(g, C.stock, 8875); snap('final', out);
  window.__info = { S, R };
  return out;
};
