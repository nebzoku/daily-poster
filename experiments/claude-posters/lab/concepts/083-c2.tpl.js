// No. 083 · Concept 2 · "Kiss me under / 94 billion letters" · MIX: classic + moving · PP Right Didone Medium, sentence case
// Composition: A deep holly-green sheet, faintly frosted: the crystals of a frosted window lie over it a shade darker,
//   tint on tint, so the field reads as one flat green from across the room. From the top edge a single sprig of
//   mistletoe hangs on its long straight stem, centred by its mass, printed in one pale cream ink from the bronze 3D
//   render: the lit faces of the leaves and berries cream, the shaded faces left as the green, a two-colour threshold.
//   One berry is frost blue. Under it, with a band of open green between, the headline runs as one centred, interlocked
//   block on the bottom margin in Right Didone Medium, 94 billion letters edge to edge, in the same cream. The furniture
//   is pinned to the top left corner and the first subline to the top right corner (Ben, 24 Dec).
// Story in one line: European mistletoe, the Christmas doorway plant, has the largest genome ever assembled: about 94
//   billion DNA letters, thirty times a human's.
// Everyday thing: a sprig of mistletoe hung from a doorway at Christmas, and the kiss underneath it.
// Visual idea (the doorway sprig + the size of its code = the story): the headline is the place you stand under the
//   sprig; what hangs over you is a plant with 94 billion letters in it.
// Image: object-1, the brief's 3D mistletoe sprig (patinated bronze): its straight stem lets it hang off the top edge
//   like the real thing; full-size render, moved only as a rigid piece. Festive asset: the frost-on-a-window texture
//   (festive/textures/textures-09.jpg), as a quiet tint on the ground (Round 49; the third tone is the ground's own
//   texture, not part of the threshold, Round 79). No fairy lights: plain is better (Round 108).
// Type: PP Right Didone Medium (Pangram Pangram; type-specimens.md, 15 Dec: a display Didone with a large x-height,
//   samples in sentence case, the test set Medium two lines interlocked), so sentence case, tight, interlocked; the serif
//   headline in sentence case for the morning. Small type in PP Right Grotesk Text Regular (Right Didone's pairing list:
//   Right Grotesk).
// Mix pairing: classic (two-colour threshold of the brief's object, type flipping over it) + moving.
// Finish and paper: screen on uncoated: a flat screen ink (machine-screen tried first: it broke the Didone's hairlines) on a matt sheet, like a seasonal
//   shop-window poster; different from c1 (stamp, rough) and c3.
// Headline arrangement: one centred block on the bottom margin, the space above it open under the sprig.
// Motion (.motion.tpl.js): rest; the sprig dips a touch (anticipation) and is pulled up off the top edge fast; a beat of
//   empty green with only the words; then it is lowered back down on its stem, swings past rest and settles like a
//   hanging thing (a damped pendulum about its stem's top); as it lands each headline line takes the knock in turn, a
//   small dip and back; the frost under everything drifts slowly the other way the whole time; small type flips to the
//   green where the leaves pass over it; a long rest on the finished poster.
// Mood check: warm and a little cheeky (the kiss), festive, not botanical-textbook; the cream on holly green is a
//   Christmas card colour, the frost keeps it wintry.
const SETUP = async (C) => {
  const D = 'PPRightDidone-Medium', T = 'PPRightGroteskText-Regular', N = 8321;
  await fonts([`400 100px "${D}"`, `400 16px "${T}"`]);
  const obj = await media('media/2026-12-24/object-1.png');
  const frost = await img('/experiments/claude-posters/festive/textures/textures-09.jpg');
  seed(N);

  // the sprig: the render's bounding box (859, 394)-(1501, 1697) of 2160; the stem's top at (996, 394); the frost berry
  // at (1214, 1096), radius about 38
  const S = C.scale, stemX = 996, stemY = 394;
  const restX = C.stemX, restY = C.stemTop;   // where the stem's top sits at rest (above the sheet, so it bleeds off)
  const sprigAt = (dx, dy, ang) => {   // grey render placed, rotated about the stem's top; returns { ink, sil, berry }
    const c = canvas(), g = c.g;
    g.save(); g.translate(restX + dx, restY + dy); g.rotate(ang); g.imageSmoothingQuality = 'high';
    g.drawImage(obj, -stemX * S, -stemY * S, obj.width * S, obj.height * S); g.restore();
    const sil = alphaThr(c, 0.5), ink = inter(alphaThr(lumMask(c, C.thr, { blur: 0.6 }), 0.5), sil);
    const b = canvas(); b.g.save(); b.g.translate(restX + dx, restY + dy); b.g.rotate(ang);
    b.g.fillStyle = '#fff'; b.g.beginPath(); b.g.arc((1214 - stemX) * S, (1096 - stemY) * S, 38 * S, 0, Math.PI * 2); b.g.fill(); b.g.restore();
    return { ink, sil, berry: inter(alphaThr(b, 0.5), ink) };
  };

  // the frost: the window crystals, a shade off the ground, drifting slowly as one rigid piece
  const frostM = (() => { const c = canvas(); cover(c.g, frost, { x: -60, y: -60, w: W + 120, h: H + 120 }); return alphaThr(lumMask(c, C.frostThr, { blur: 1 }), 0.5); })();

  // the headline: one centred block on the bottom margin, 94 billion letters edge to edge, interlocked
  const HS = inkSafe(['Kiss me under', '94 billion letters'], { font: D, weight: 400, size: 200, gap: C.gap ?? 18, minGap: 8, word: 0.24 }, W - 2 * M, { finish: C.finish });
  const R0s = pinInterlock(canvas(), HS.lines, ['C', 'C'], 0, 8);
  const headAt = (dy) => { const h = canvas(); const R = HS.lines.map((q, i) => place(h, q, { left: R0s[i].x, top: R0s[i].y + dy[i] })); return { h, R }; };

  // small type pinned to the top corners (Ben, 24 Dec): the furniture ranged left in the top left corner, subline 1
  // (it reads cold: what happened) ranged right in the top right corner, first caps on the top margin, five lines each
  const tx = { font: T, size: 16, weight: 400, lead: 1.15 };
  const furn = ['(Daily Poster)', '(No. 083)', '(Thursday 24 December)', '(The Guardian)', '(Day 1 of 12)'];
  const sub = balance(C.sublines[0], { ...tx, minW: 140, maxW: 300, lines: [5, 5], strict: true });
  const sm = canvas();
  const fb = block(sm.g, furn, M, M, tx), sb = block(sm.g, sub.lines, W - M, M, { ...tx, align: 'right' });

  // the timeline (4 s): rest; dip and pull up off the top; a beat; lowered back, a damped swing; rest
  const up = -(C.restBottom + 60);   // far enough up that nothing of the sprig is left on the sheet but the stem
  const land = 0.72;
  const dyOf = (t) => {
    if (t < 0.4) return up * seg(t, 0.12, 0.38, (x) => ease.inBack(x, 0.8));
    if (t < 0.5) return up;
    return up * (1 - seg(t, 0.5, land, (x) => 1 - Math.pow(1 - x, 3)));
  };
  const angOf = (t) => (t < land ? 0 : C.swing * Math.exp(-(t - land) * 16) * Math.sin((t - land) * 2 * Math.PI * 4.2));
  const knock = (t, i) => { const u = (t - land - 0.015 - i * 0.04) / 0.09; return u > 0 && u < 1 ? C.knock * Math.sin(Math.PI * u) : 0; };

  return async (t) => {
    seed(N);
    const out = canvas(), g = out.g;
    g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
    snap('bg', out);
    const fr = canvas(); offset(fr.g, frostM, 0, Math.round(10 * Math.sin(2 * Math.PI * t)));
    const sp = sprigAt(0, Math.round(dyOf(t)), angOf(t));
    draw(g, tint(cut(fr, sp.sil), C.tex));
    snap('place-frost', out);
    if (CAPTURE) { const p = canvas(); draw(p.g, out); const r = canvas(); r.g.drawImage(obj, restX - stemX * S, restY - stemY * S, obj.width * S, obj.height * S); draw(p.g, r); snap('place-sprig', p); }
    const body = cut(sp.ink, sp.berry);
    draw(g, tint(body, C.ink));
    snap('step-thr-1', out);
    draw(g, tint(sp.berry, C.hl));
    snap('place-berry', out);
    { const p = canvas(); draw(p.g, out); draw(p.g, tint(sm, C.text)); snap('text-small', p); }
    // small type drawn last: it flips to the ground where the leaves pass over it
    draw(g, tint(cut(sm, sp.ink), C.text)); draw(g, tint(inter(sm, sp.ink), C.bg));
    const { h: head, R } = headAt([knock(t, 0), knock(t, 1)]);
    snapLines(tint(head, C.type), R);
    const pr = (gg, k) => {
      printAll(gg, C, { seed: 8322, wear: 0.4 * k, spread: Math.min(0.85, 0.6 * k) });
      printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: 8323, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
    };
    inkTrials(out, pr);
    pr(g, 1);
    snap('printed', out);
    stock(g, C.stock, 8324);
    snap('final', out);
    if (t === 0) checkCentred(sp.sil, 'sprig', { rows: [0.3, 0.75] });
    window.__info = { size: HS.size, gap: HS.o.gap, R, fb, sb, sub: sub.lines, restBottom: C.restBottom };
    return out;
  };
};
window.POSTER = async () => (await SETUP(__CW__))(0);
