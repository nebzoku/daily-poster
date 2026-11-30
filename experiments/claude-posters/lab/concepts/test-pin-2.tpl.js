// Pinterest test 2 (30 Nov 2026), on No. 056's brief (turkeys airdropped to remote Alaska). The move, from Ben's board
// (inspiration/pinterest/2026-w49.md, pin 450219294023875102): "hold the whole thing to one saturated colour on white and
// vary only how the ink behaves (flat solid fields, dry-brush strokes, splatter); a single large hand-painted gesture as
// the focal image; a deep band across the bottom; type small and quiet except one huge bold title."
// Here: one red ink on the pale pink. DINNER ARRIVES / BY PARACHUTE in Sora ExtraBold caps, one tight block on the top
// margin, edge to edge (the one loud thing). One loose dry-brush spiral under the headline (the plane circling before the
// drop), the brief's 3D parachute thresholded in the same red falling below it towards a flat red band (the ground, row-7
// line to the bottom edge), a splatter on the ground where the drops land, with the small type knocked out of it in the pale. Screen on rough.
window.POSTER = async () => {
  const C = { bg: '#FFDBD9', ink: '#F33446', text: '#F33446', knock: '#FFDBD9', finish: 'screen', stock: 'rough' };
  seed(1561);
  const D = 'Sora', T = 'Sora';
  await fonts([`800 100px "${D}"`, `500 16px "${T}"`]);
  const chute = trim(await media('media/2026-11-27/object-2.png'));
  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  const HS = inkSafe(['DINNER ARRIVES', 'BY PARACHUTE'], { font: D, weight: 800, size: 160, gap: 12, minGap: 6, word: 0.24 }, W - 2 * M, { preset: 'screen', wear: 0.2, spread: 0.2 });
  const lines = spreadWords(HS.lines, W - 2 * M, { maxShort: 0.2 });
  const head = canvas(); const R = pinBlocks(head, lines, ['L', 'L'], 2, 0.1);
  const top = R[1].y + R[1].h;
  // the ground: a flat band from the row-7 line to the bottom edge
  const gy = M + ROW * 7;
  g.fillStyle = C.ink; g.fillRect(0, gy, W, H - gy);
  // the drop: one big dry-brush gesture from under the headline, swinging down to the ground
  // the drop's trail, painted from the parachute back up to where it left the plane: solid near the chute, dry and
  // broken towards the top, swaying like a falling chute
  const cxp = W * 0.5, cyp = gy - 250;
  // a loose painted spiral: the plane circling the village before the drop, the parachute falling from it
  const sx0 = W * 0.5, sy0 = top + 330, pts = [];
  for (let i = 0; i <= 160; i++) { const u = i / 160, a = -Math.PI / 2 + u * Math.PI * 2 * 1.7, r = 300 - u * 230; pts.push([sx0 + Math.cos(a) * r * 1.15, sy0 + Math.sin(a) * r * 0.62]); }
  paint(g, pts, C.ink, 46, 561, { dry: 0.9 });
  // the parachute at the top of the stroke, thresholded into the same red
  const pc = canvas(); fit(pc.g, chute, { x: cxp - 130, y: cyp - 130, w: 260, h: 260 });
  const pM = lumMask(pc, 0, { soft: 0.001 }), PL = levels(pc, 0.02, 0.98);
  const pInk = inter(lumMask(PL, 0.55, { invert: true, blur: 0.6 }), pM);
  g.save(); g.strokeStyle = C.ink; g.lineWidth = 3; g.restore();
  draw(g, tint(pInk, C.ink));
  // splatter on the ground line, either side of the landing spot: drops in loose clusters
  const sp = canvas(); sp.g.fillStyle = '#fff';
  for (let i = 0; i < 260; i++) {
    const a = rand() * Math.PI * 2, r = Math.pow(rand(), 1.8) * 200, x = cxp + Math.cos(a) * r * 1.3, y = gy - 8 + Math.sin(a) * r * 0.35;
    const s = (1 - r / 240) * (2 + rand() * 8); if (y < gy - 2 && r > 120) { sp.g.beginPath(); sp.g.arc(x, y, Math.max(1.2, s), 0, 7); sp.g.fill(); }
  }
  draw(g, tint(sp, C.ink));
  // small type, quiet, knocked out of the band: furniture on the left, subline from the column-4 line
  const t0 = { font: T, size: 16, weight: 500, lead: 1.1, color: C.knock };
  block(g, ['(Daily Poster)', '(No. 056)', '(Friday 27 November)', '(BBC News)'], M, H - M, { ...t0, anchor: 'bottom' });
  const sub = balance('Alaska’s volunteer flying team drops Thanksgiving turkeys from small planes to residents of remote, off-grid communities.', { ...t0, minW: 200, maxW: COL * 3.2, lines: [4, 4], strict: true });
  block(g, sub.lines, M + COL * 4, H - M, { ...t0, anchor: 'bottom' });
  printAll(g, C, { seed: 156 });
  printHead(g, head, C.ink, C.finish, { bg: C.bg, seed: 56, wear: HS.ink.wear, spread: HS.ink.spread });
  stock(g, C.stock, 156);
  return out;
};
