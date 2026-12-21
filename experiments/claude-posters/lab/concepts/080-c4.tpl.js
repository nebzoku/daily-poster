// No. 080 · Concept 4 · "harbours / full of sail" · MOODBOARD-LED (Ben, 21 Dec: work directly from the moodboard)
// grid: 32
// Pin: the "chaussons rouges" poster (https://www.pinterest.com/pin/450219294023916151/): a 2 x 2 of photo panels in red
//   and grey, one huge lowercase word a row running over the seams and off the edges, a hairline curve linking them.
// Composition: Four full-bleed panels, two red and two grey, each a different tight crop of one 1850s harbour photograph
//   in coarse grain: rigging, a furled sail, a boy on a post, two masts. Over them, black, packed and almost touching:
//   harb / ours / full / of sail, running off the edges. A fine curve sweeps through all four panels like a rope.
//   Small type in two tidy blocks on the centre seam. One lime pennant.
// Image: image-01, Thomas Sutton's Harbor Scene, about 1855 (The Met).
// Type: PP Right Grotesk Compact Black, lowercase after the pin. Finish and paper: machine-riso on uncoated.
window.POSTER = async () => {
  const C = __CW__;
  seed(8041);
  const D = 'PPRightGrotesk-CompactBlack', T = 'PPRightGroteskText-WideBold';
  await fonts([`100px "${D}"`, `16px "${T}"`]);
  const pic = await media('media/2026-12-21/image-01-2160.jpg');
  const out = canvas(), g = out.g; g.fillStyle = C.p2; g.fillRect(0, 0, W, H);
  snap('bg', out);
  const P = [[0, 0], [1, 0], [0, 1], [1, 1]].map(([a, b]) => ({ x: a * W / 2, y: b * H / 2, w: W / 2, h: H / 2 }));
  P.forEach((r, i) => {
    const s = canvas(); clip(s.g, r, () => { s.g.imageSmoothingQuality = 'high'; const [x, y, w] = C.crops[i], h = w * r.h / r.w; s.g.drawImage(pic, x, y, w, h, r.x, r.y, r.w, r.h); });
    g.fillStyle = C.grounds[i]; g.fillRect(r.x, r.y, r.w, r.h);
    draw(g, tint(stipple(s, C.cell ?? 1.6, C.gam ?? 1.1, C.lo ?? 0.12, C.hi ?? 0.8, 80 + i), C.inks[i])); snap(`place-panel-${i}`, out);
  });
  // headline: four rows, one size, one pitch, packed
  const L = C.rows.map((t) => setOptical(t, { font: D, size: C.size, weight: 400, gap: C.gap ?? 10, minGap: 5, word: 0.16 }));
  const head = canvas(), n = L.length, b0 = C.first, bN = H - M; const R = L.map((t, i) => { const b = b0 + (bN - b0) * i / (n - 1), s = C.sides[i]; return place(head, t, { ...(s === 'R' ? { right: W - M + C.bleed } : { left: M - C.bleed }), top: b - (t.base - t.box.y) }); });
  L.forEach((t) => console.log(t.text, Math.round(t.box.w)));
  // the rope: one curve through all four panels
  const rope = canvas(); rope.g.strokeStyle = '#fff'; rope.g.lineWidth = 2.5; rope.g.beginPath(); rope.g.moveTo(-10, 250); rope.g.bezierCurveTo(500, 40, 1150, 520, 700, 820); rope.g.bezierCurveTo(330, 1070, 520, 1330, 1090, 1250); rope.g.stroke();
  const tx = { font: T, size: 16, weight: 400, lead: 1.1, color: C.text }, sm = canvas();
  const furn = ['(Daily Poster)', '(No. 080)', '(Monday 21 December)', '(The Guardian)'], s1 = balance(C.sublines[0], { ...tx, minW: 200, maxW: 420, lines: [4, 4], strict: true });
  const pr = (q) => {
    printAll(q, C, { bg: C.p2, style: 'machine-riso', wear: 0.2, spread: 0.3, seed: 8042 });
    printHead(q, head, C.type, C.finish, { bg: C.p2, seed: 8043, wear: 0.25, spread: 0.2 });
    draw(q, tint(rope, C.rope));
    // small type sits on two tight flat bars at the centre seam, like the pin's info in the gutter
    const bar = (lines, x, y) => { const m = canvas(), r = block(m.g, lines, x, y, tx); q.fillStyle = C.bar; q.fillRect(r.x - 8, r.y - 8, r.w + 16, r.h + 16); draw(q, m); return r; };
    window.__info = [bar(furn, C.sx[0], C.sy), bar(s1.lines, C.sx[1], C.sy)];
  };
  snapLines(tint(head, C.type), R);
  pr(g); snap('printed', out);
  stock(g, C.stock, 8044); snap('final', out);
  return out;
};
