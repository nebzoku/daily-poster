// No. 090 · Concept 2 · "A harbour / full of stars" · CLASSIC · PP Object Sans Heavy, sentence case
// Composition: A night ground in the palette's deep maroon, nothing on it but light. In the middle of the sheet, from
//   under the first line of the headline to just above the last, a Chinese junk with three battened sails stands
//   tall and centred, drawn only by points of light on a fine even lattice: exactly 5,000 dots of one size, pale
//   where the render is lit, green where it is in shade, no outline and no fill between them. One dot near the top of
//   the main sail is sugarplum. The headline is split round it, centred: "A harbour" on the top margin, "full of
//   stars" edge to edge on the bottom margin, in a heavy geometric sans in the pale. The furniture and subline 1 sit
//   in the two dark shoulders under "A harbour", either side of the sails, first caps on one 32-grid row. About a third
//   of the sheet is bare night.
// Story in one line: Hong Kong saw in the new year with its largest drone show yet, 5,000 drones over Victoria
//   Harbour drawing pictures in the sky.
// Everyday thing: a drone show, the night sky turned into a picture made of dots of light; the harbour's junk boat.
// Visual idea (the harbour's own boat + drawn in 5,000 dots = the drone show over Victoria Harbour): the picture the
//   drones draw is the harbour itself, and each dot is one drone, so the count IS the image (data-driven: exactly
//   5,000, the brief's figure).
// Image: object-2, the brief's 3D junk boat (the red-sailed junk is the picture everyone has of Victoria Harbour),
//   seen side-on (turntable frame 8 of 24, the one view where the three battened sails and the high stern read at a
//   glance; the full render's three-quarter view read as a glove), sampled on the lattice; its light and shade choose
//   pale or green per dot. The 540 px frame is ample: the lattice samples it about 80 dots across. No photo (the brief's skyline photo is
//   Sydney's harbour, not Hong Kong's).
// Type: PP Object Sans (Pangram Pangram; type-specimens.md, 31 Dec: Alex Slobzheninov's geometric workhorse, the bolder
//   styles for posters and headlines, specimens in mixed case). So Heavy, sentence case, tight; small type in Object
//   Sans Bold (a sans on rough stock, Round 100). It pairs with Neue Montreal and Editorial New on its page.
// Finish and paper: letterpress on rough (screen on rough went out on 087 1B, so not again; the pressed ink and rough tooth like a night poster
//   on a hoarding). Full sheet inked (printAll), the dots light enough to stay round.
// Headline arrangement: centred top and bottom round a centred image.
// Mood check: celebratory and calm; a picture in lights, not a diagram.
const SETUP = async (C) => {
  const D = 'PPObjectSans-Heavy', T = 'PPObjectSans-Bold', N = 9021;
  await fonts([`400 100px "${D}"`, `400 16px "${T}"`]);
  const junk = trim(await media('media/2026-12-31/object-2-spin/' + String(C.frame ?? 8).padStart(3, '0') + '.webp'));
  seed(N);

  // headline: two lines centred, "full of stars" edge to edge
  const L0 = ['A harbour', 'full of stars'];
  const HS = inkSafe(L0, { font: D, weight: 400, size: 200, gap: C.gap ?? 14, minGap: 6, word: 0.26 }, W - 2 * M, { finish: C.finish });
  const L = HS.lines, base = (t) => t.base - t.box.y;
  const head = canvas();
  const R = [
    place(head, L[0], { cx: W / 2, top: M }),
    place(head, L[1], { cx: W / 2, bottom: H - M }),
  ];

  // the junk, centred between the headline lines with one 32-grid row of night above and below
  const top = R[0].y + R[0].h + GY32 * 1.5, bot = R[1].y - GY32 * 1.0;
  // fit the side-on junk in the night between the lines, as wide as the margins allow, centred both ways
  const sc = Math.min((bot - top) / junk.height, (W - 2 * M) / junk.width);
  const jh = junk.height * sc, jw = junk.width * sc;
  const jx = W / 2 - jw / 2 + (C.jdx ?? 0), jy = top + (bot - top - jh) / 2;
  const ref = canvas(); ref.g.imageSmoothingQuality = 'high'; ref.g.drawImage(junk, jx, jy, jw, jh);
  // sample the render at full design resolution
  const rd = ref.g.getImageData(0, 0, ref.width, ref.height).data, rw = ref.width;
  const at = (x, y) => { const i = (Math.round(y * K) * rw + Math.round(x * K)) * 4; return [rd[i + 3] / 255, (0.2126 * rd[i] + 0.7152 * rd[i + 1] + 0.0722 * rd[i + 2]) / 255]; };
  const pts = (s) => { const p = []; for (let y = top + s / 2; y < bot; y += s) for (let x = W / 2 - Math.floor((W / 2 - M) / s) * s; x < W - M; x += s) { const [a, l] = at(x, y); if (a > 0.5) p.push([x, y, l]); } return p; };
  // the spacing that lights exactly 5,000 drones (or the nearest above it, trimmed from the outermost edge points)
  let lo = 3, hi = 30; for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2; if (pts(m).length > 5000) lo = m; else hi = m; }
  let P = pts(lo);
  if (P.length > 5000) { // drop the points with the fewest lit neighbours (the ragged edge), one by one
    const key = (q) => { let n = 0; for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) n += at(q[0] + dx * lo, q[1] + dy * lo)[0] > 0.5 ? 1 : 0; return n + q[1] * 1e-6; };
    P = P.map((q) => [...q, key(q)]).sort((a, b) => a[3] - b[3]).slice(P.length - 5000);
  }
  const S = lo, r = Math.max(1.6, S * 0.36);
  // the lit / shaded split: the median lightness, so about half and half
  const ls = P.map((q) => q[2]).sort((a, b) => a - b), mid = ls[Math.floor(ls.length * (C.split ?? 0.5))];
  const lit = canvas(), shade = canvas();
  P.forEach(([x, y, l]) => { const g = l >= mid ? lit.g : shade.g; g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); });
  // the one sugarplum drone: the lit dot nearest the top of the main sail's centre line
  const hlp = P.filter((q) => q[2] >= mid).sort((a, b) => Math.hypot(a[0] - (C.hlx ?? W / 2), a[1] - (jy + jh * (C.hly ?? 0.08))) - Math.hypot(b[0] - (C.hlx ?? W / 2), b[1] - (jy + jh * (C.hly ?? 0.08))))[0];
  const hl = canvas(); hl.g.fillStyle = '#fff'; hl.g.beginPath(); hl.g.arc(hlp[0], hlp[1], r, 0, Math.PI * 2); hl.g.fill();
  const litX = cut(lit, hl);

  // small type: furniture left, subline 1 right, first caps on the 32-grid row under "A harbour"
  const tx = { font: T, size: 16, weight: 400, lead: 1.15 };
  const furn = ['(Daily Poster)', '(No. 090)', '(Thursday 31 December)', '(Al Jazeera)', '(Day 8 of 12)'];
  const s1 = balance(C.subline, { ...tx, minW: 150, maxW: 250, lines: [5, 5], strict: true });
  const yS = g32(0, Math.ceil((R[0].y + R[0].h + 40 - M) / GY32)).y;
  const sm = canvas();
  const fb = block(sm.g, furn, M, yS, { ...tx, color: '#fff' });
  const sb = block(sm.g, s1.lines, W - M, yS, { ...tx, color: '#fff', align: 'right' });

  const out = canvas(), g = out.g;
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  snap('bg', out);
  if (CAPTURE) { // the render placed, then sampled into the lattice, then the dots
    const p = canvas(); draw(p.g, out); draw(p.g, ref); snap('place-junk', p);
    const q = canvas(); draw(q.g, out); draw(q.g, ref, 'source-over', 0.35); draw(q.g, tint(union(lit, shade), C.mid)); snap('step-dots-1', q);
  }
  draw(g, tint(shade, C.mid));
  draw(g, tint(litX, C.dot));
  snap('step-dots-2', out);
  draw(g, tint(hl, C.hl));
  snap('place-star', out);
  draw(g, tint(sm, C.text));
  snap('text-small', out);
  snapLines(tint(head, C.type), R);
  const pr = (gg, k) => {
    printAll(gg, C, { seed: N + 1, wear: 0.25 * k, spread: Math.min(0.85, 0.35 * k) });
    printHead(gg, head, C.type, C.finish, { bg: C.bg, seed: N + 2, wear: HS.ink.wear * k, spread: Math.min(0.85, HS.ink.spread * k) });
  };
  inkTrials(out, pr);
  pr(g, 1);
  snap('printed', out);
  stock(g, C.stock, N + 3);
  snap('final', out);
  window.__info = { size: HS.size, gap: HS.o.gap, dots: P.length, spacing: S, r, R, fb, sb, s1: s1.lines, jx, jw, top, bot };
  return out;
};
window.POSTER = async () => SETUP(__CW__);
