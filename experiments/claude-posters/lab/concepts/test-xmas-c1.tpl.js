// TEST (not a poster for the archive): the Twelve Posters of Christmas, day 1 (Fri 25 Dec, No. 084, a type day), made on
// 23 Dec 2026 so Ben can align the festive styling before the run starts (STYLE.md Rounds 49 and 108).
// Holly palette (#D7263D red, #F4EFE6 frost pale, #7A8C7E sage, #0F3B2C holly green), highlight Frost #5FD0FF; a
// festive face from FESTIVE_PAIRS (Grenze Gotisch, blackletter: sentence case, never caps, Round 49) with Grenze for
// small type; the headline borrows Silent Night (1818, public domain): "All is calm / all is bright".
// Composition (lights 'band'): an off-white scanned sheet, folded in four; the headline in two tight blackletter lines
//   on the top margin, the widest edge to edge, in holly green; across the middle third a few strings of fairy lights
//   taken from a real photo (lights-07, strings across a street), each bulb recoloured in turn red and green with a
//   soft glow; the bottom third plain paper, furniture and subline on the bottom margin, one frost square the hint.
// 'field': the same type in the pale on a holly-green ground, a field of out-of-focus bulbs (lights-01) behind it in
//   red, sage and pale. 'none': the band layout with no lights, to compare.
const SETUP = async (C) => {
  const D = 'Grenze Gotisch', T = 'Grenze', N = 9841;
  await fonts([`600 100px "${D}"`, `500 16px "${T}"`]);
  const photo = C.mode === 'none' ? null : await img(`/experiments/claude-posters/festive/lights/${C.photo}`);
  seed(N);

  const HS = inkSafe(['All is calm', 'all is bright'], { font: D, weight: 600, size: 200, gap: C.gap ?? 14, minGap: 6, word: 0.26 }, W - 2 * M, { finish: C.finish });
  const L = HS.lines, base = (t) => t.base - t.box.y;
  const pitch = interlockPitch(L[0], 'C', L[1], 'C', 8);
  const head = canvas(), capT = (() => { const h = setOptical('A', L[0].o); return h.base - h.box.y; })();
  const R = [place(head, L[0], { cx: W / 2, top: M + capT - base(L[0]) }), place(head, L[1], { cx: W / 2, top: M + capT + pitch - base(L[1]) })];
  if (C.mode === 'field') { // the field layout: the headline block centred on the sheet
    const h2 = canvas(), dy = (H - (R[1].y + R[1].h - R[0].y)) / 2 - R[0].y; R.forEach((r) => { r.y += dy; }); draw(h2.g, head); head.g.clearRect(0, 0, W, H); head.g.drawImage(h2, 0, dy, W, H);
  }

  const tx = { font: T, size: 16, weight: 500, lead: 1.15 };
  const furn = ['(Daily Poster)', '(No. 084)', '(Friday 25 December)', '(Day 1 of 12)'];
  const sub = balance('A test sheet for the Twelve Posters of Christmas: the festive palette, a blackletter headline and a string of real fairy lights.', { ...tx, minW: 200, maxW: 320, lines: [4, 4], strict: true });
  const sm = canvas();
  const fb = block(sm.g, furn, M, H - M, { ...tx, anchor: 'bottom', color: '#fff' });
  const sb = block(sm.g, sub.lines, W - M, H - M, { ...tx, anchor: 'bottom', align: 'right', color: '#fff' });
  const hl = canvas(); { const g = hl.g; g.font = `500 16px "${T}"`; g.letterSpacing = '-0.32px'; const lw = g.measureText(furn[3]).width; g.fillStyle = '#fff'; g.fillRect(M + lw + 8, H - M - 11, 11, 11); }

  // the lights, from the photo's own bulbs, never over the type
  let lights = null;
  if (photo) {
    const r = C.mode === 'band' ? { x: 0, y: cell(0, 3).y, w: W, h: 3 * ROW } : { x: 0, y: 0, w: W, h: H };
    if (C.toned) {   // the photo itself, toned through the palette inside the band (its glow kept), a real picture of lights
      const b = canvas(); clip(b.g, r, () => cover(b.g, photo, r, { fy: C.fy ?? 0.5, zoom: C.zoom ?? 1 }));
      lights = tone(levels(b, C.lo ?? 0.08, C.hi ?? 0.9), C.toned); { const m = canvas(); m.g.fillStyle = '#fff'; m.g.fillRect(r.x, r.y, r.w, r.h); lights = inter(lights, m); }
    } else lights = fairyLights(photo, C.bulbs, { rect: r, share: C.share ?? 0.03, glow: C.glow ?? 10, min: C.min ?? 6, max: 1400, avoid: C.avoid ? alphaThr(blurred(union(head, sm), C.avoid), 0.02) : null });
    lights = cut(lights, sm);
  }

  const out = canvas(), g = out.g;
  if (C.mode === 'field') { g.fillStyle = C.bg; g.fillRect(0, 0, W, H); } else sheet(g, C.bg, N);
  snap('bg', out);
  if (lights) { draw(g, lights); snap('place-lights', out); }
  draw(g, tint(sm, C.text)); draw(g, tint(hl, C.hl));
  snap('text-small', out);
  snapLines(tint(head, C.type), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: 9842, wear: 0.3 * k, spread: Math.min(0.85, 0.5 * k), keep: lights ? [lights] : [] });
    const ink = { wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) };
    printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: 9843, ...ink });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, 9844);
  if (C.mode !== 'field') scan(g, N);
  snap('final', out);
  return out;
};
window.POSTER = async () => SETUP(__CW__);
