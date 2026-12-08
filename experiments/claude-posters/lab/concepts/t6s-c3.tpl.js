// STYLE 6 TEST (Ben, 8 Dec 2026): reinterpreted for OLD brief No. 062 (Gaia's dormant black holes; Apfel Grotezk /
// EB Garamond, cyan). Description 3 (@grapharchive): an enormous capital fills nearly the whole page, heavy tapered
// strokes leaving narrow openings; black italic serif text rotated down the upper right, several close lines across the
// letterform; a compact emblem and a heavy small heading in the upper left; tiny rotated text groups beside a dark
// vertical bar at the lower left: sharply scaled information zones round one oversized character.
// Reinterpretation: the oversized character is an O in Apfel Grotezk Satt, its narrow counter the dark of a black hole
// (the O as the hole that was there all along); "The dark / between the stars" runs down the right in EB Garamond italic
// across it; the emblem is the Met's 1885 Lyra ring nebula photograph pressed into a small magenta seal (the one
// highlight); the furniture and subline turn up the lower left beside a dark bar.
// Finish and paper: riso on smooth.
window.POSTER = async () => {
  const C = __CW__;
  seed(6721);
  const KR = C.glyphFont, T = C.T, IS = C.italic;
  const ff = new FontFace(IS, `url(${C.italicUrl})`, { style: 'italic', weight: '400' });
  document.fonts.add(await ff.load());
  await fonts([`${C.glyphW} 100px "${KR}"`, `italic 400 100px "${IS}"`, `500 16px "${T}"`, `700 32px "${T}"`]);
  const coin = await media(C.emblemImg);
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);

  // the character: sized so its ink fills the sheet inside the margins, centred
  const big = (s) => { const c = canvas(); c.g.font = `${C.glyphW} ${s}px "${KR}"`; c.g.fillStyle = '#fff'; c.g.textBaseline = 'alphabetic'; c.g.fillText(C.glyph, 0, s); return c; };
  const probe = inkBox(big(800)), s = 800 * Math.min((W - 2 * M) / probe.w, (H - 2 * M) / probe.h) * C.fill;
  const gc = big(s), gb = inkBox(gc), glyph = canvas();
  glyph.g.drawImage(gc, W / 2 - gb.x - gb.w / 2, H / 2 - gb.y - gb.h / 2 + C.dy, W, H);
  draw(g, tint(glyph, C.glyphCol));
  snap('place-glyph', out);

  // the emblem and heavy small heading, top left
  const er = 56, ex = M + er, ey = M + er;
  const ec = canvas(); ec.g.save(); ec.g.beginPath(); ec.g.arc(ex, ey, er, 0, 7); ec.g.clip();
  cover(ec.g, coin, { x: ex - er, y: ey - er, w: 2 * er, h: 2 * er }, { crop: C.coinCrop }); ec.g.restore();
  const EL = levels(ec, 0.03, 0.97);
  g.fillStyle = C.hl; g.beginPath(); g.arc(ex, ey, er, 0, 7); g.fill();
  draw(g, tint(inter(lumMask(EL, pct(EL, 0.5), { blur: 0.6, invert: true }), circleMask(ex, ey, er - 3)), C.ink));
  snap('place-emblem', out);
  g.save(); g.font = `700 32px "${T}"`; g.fillStyle = C.ink; g.letterSpacing = '-0.64px';
  const hm = g.measureText(C.heading); g.fillText(C.heading, ex + er + 16 + hm.actualBoundingBoxLeft, ey + (hm.actualBoundingBoxAscent - hm.actualBoundingBoxDescent) / 2); g.restore();
  snap('text-heading', out);

  // tiny rotated groups beside a dark bar, lower left: the bar from the row-5 line to the bottom margin
  const bar = { x: M, y: M + 5 * ROW, w: 24, h: H - M - (M + 5 * ROW) };
  g.fillStyle = C.ink; g.fillRect(bar.x, bar.y, bar.w, bar.h);
  snap('shape-bar', out);
  const t = { font: T, size: 16, weight: 500, lead: 0.9, color: C.ink };
  const sub = balance(C.subline, { ...t, minW: 220, maxW: 300, lines: [4, 4], strict: true });
  const rot = canvas(); rot.g.save(); rot.g.translate(bar.x + bar.w + 16, H - M); rot.g.rotate(-Math.PI / 2);
  // rotated a quarter turn anticlockwise: lines read upwards, first line nearest the bar
  block(rot.g, C.furniture, 0, 0, { ...t, anchor: 'top' });
  block(rot.g, sub.lines, 0, 72, { ...t, anchor: 'top' });
  rot.g.restore();
  draw(g, rot);
  snap('text-small', out);

  // the headline: italic serif, close lines, turned to read down the right-hand side
  const size = C.headSize, lead = C.headLead;
  const tc = canvas(); tc.g.font = `italic 400 ${size}px "${IS}"`; tc.g.fillStyle = '#fff'; tc.g.letterSpacing = `${-0.01 * size}px`;
  C.lines.forEach((l, i) => tc.g.fillText(l, 40, size + i * size * lead));
  const tb = inkBox(tc), head = canvas();
  head.g.save(); head.g.translate(W - M + tb.y, M - tb.x); head.g.rotate(Math.PI / 2); head.g.drawImage(tc, 0, 0, W, H); head.g.restore();
  const R = [inkBox(head)];

  snapLines(tint(head, C.ink), R);
  inkTrials(out, (gg, k) => { printAll(gg, C, { seed: 6722, bg: C.bg, wear: 0.1 * k, spread: Math.min(0.85, 0.3 * k) }); printHead(gg, head, C.ink, C.finish, { bg: C.bg, seed: 6723 }); });
  printAll(g, C, { seed: 6722, bg: C.bg });
  if (C.cross) {   // where the lines cross the letterform they flip colour, so they read on it
    printHead(g, cut(head, glyph), C.ink, C.finish, { bg: C.bg, seed: 6723 });
    printHead(g, inter(head, glyph), C.cross, C.finish, { bg: C.glyphCol, seed: 6725 });
  } else printHead(g, head, C.ink, C.finish, { bg: C.bg, seed: 6723 });
  snap('printed', out);
  stock(g, C.stock, 6724);
  snap('final', out);
  return out;
};
