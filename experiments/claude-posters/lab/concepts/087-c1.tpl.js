// No. 087 · Concept 1 · "PARTY / LIKE / IT'S / DECEMBER" · MOVING · OT Bulb Classic, all caps, as a board of lamps
// grid: 32
// Composition: The whole sheet is a dark green board of unlit bulbs, sixty-four across and ninety-one down, every bulb a
//   small round lamp sitting in its cell of the 64 grid (two to every 32-grid column), so faint it reads as a texture of
//   tint on tint. Some of the bulbs are lit in the day's red and they spell the headline in OT Bulb's dot-matrix capitals,
//   one word to a line, stretched from the top margin to the bottom margin and alternating sides: PARTY on the left at
//   the top, LIKE on the right, IT'S on the left, DECEMBER across the whole board on the bottom margin. The apostrophe
//   is the one bulb in frost blue. In the dark spaces the short words leave sit the furniture (beside LIKE, on the
//   left) and the first subline (beside IT'S, on the right), cream, small, on 32-grid row lines. Nothing else: the lit
//   letters are the picture.
// Story in one line: in Nigeria, December has become 'Detty December', a month-long run of parties, concerts and
//   reunions, which people still find cheap ways to join while money is tight.
// Everyday thing: the lit-up sign over a club or a stage, a marquee of bulbs spelling the night's name; a string of
//   lights switching on when the party starts.
// Visual idea (a board of lamps + the headline = the party sign that switches on every night of the month): the headline
//   IS the light. No photo, no fairy-light picture (Round 108): the bulbs are the lights.
// Moodboard move: inspiration digest 2026-w53, Try this week 1, "Letters made of dots on the grid" (Enen, Passage
//   Festival pin): the headline redrawn as round dots, one per cell of the 64 grid, the word as the poster's structure,
//   the vivid on the day's dark, no other image, small type in the dark third. Changed: the dots come from a real
//   dot-matrix face (OT Bulb), not from sampling a solid letter, and the unlit bulbs are kept as the board. On the
//   32 grid (the 64 grid's every second line). On a moving day, as the digest says, the dots switch on row by row.
// Type: OT Bulb Classic (Off Type; type-specimens.md, 28 Dec: a dot-matrix face on a "Watt" axis from 100, dim, to 900,
//   bright, its letters built from overlapping dots; pairs well with Editorial Sans, Neue Montreal, Editorial New,
//   Hatton, Playground). Its own dot lattice (seven dots wide, eleven tall for a capital) is read from the 100 cut and
//   each dot is relit as one lamp on our grid. Caps, as a sign board sets it; letter gap one dot (tight). Small type:
//   PP Editorial Sans Medium, from its pairing list.
// Finish and paper: screen on rough: screen ink sits flat and opaque, so the red lamps glow solid on the dark board, and
//   the rough stock's tooth gives the dark green a felt-like surface, like a painted sign board.
// Headline arrangement: one word per line, stretched top margin to bottom margin, alternating left and right (Round 46),
//   DECEMBER full width on the bottom margin.
// Ground: the one colour ground this morning (the day's dark green); the other two are on paper.
// Motion (.motion.tpl.js; Ben, 28 Dec: LED lamps flicking on and off, more party): the lamps glow like LEDs (a halo and a
//   hot pale core). Rest on the lit sign; a strobe, the whole sign a frame off, a frame on; dark, then the words announced
//   one by one, PARTY, LIKE, IT'S, DECEMBER, with stray lamps blinking on the board; a bright band chases diagonally
//   through the letters while single lamps twinkle off; all on, the frost apostrophe flicks off and on twice; rest.
// Mood check: festive and loud but warm, a party sign, not a warning light; the dark green keeps it night-time and rich.
const SETUP = async (C) => {
  const DOT = 'OTBulbClassic-100', T = 'PPEditorialSans-Medium', N = 8711;
  await fonts([`400 100px "${DOT}"`, `400 16px "${T}"`]);
  seed(N);

  // the lamp board: 64 across (half a 32-grid column each), 91 down from the top margin to the bottom margin
  const NX = 64, NY = 91, px = (W - 2 * M) / NX, py = (H - 2 * M) / NY, rr = px * (C.dot ?? 0.38);
  const cx = (i) => M + (i + 0.5) * px, cy = (j) => M + (j + 0.5) * py;

  // read OT Bulb's own dot lattice letter by letter (from the 100 cut, where every dot is separate)
  const S = 400, pitch = S * 0.0620;
  const glyph = (ch) => {
    const c = document.createElement('canvas'); c.width = 400; c.height = 560; const g = c.getContext('2d');
    g.font = `${S}px "${DOT}"`; g.fillStyle = '#fff'; g.fillText(ch, 20, 430);
    const d = g.getImageData(0, 0, c.width, c.height).data, seen = new Uint8Array(c.width * c.height), dots = [];
    for (let p = 0; p < c.width * c.height; p++) {
      if (seen[p] || d[p * 4 + 3] < 128) continue;
      const st = [p]; seen[p] = 1; let sx = 0, sy = 0, n = 0;
      while (st.length) { const q = st.pop(), x = q % c.width, y = (q / c.width) | 0; sx += x; sy += y; n++;
        for (const r of [q - 1, q + 1, q - c.width, q + c.width]) if (r >= 0 && r < seen.length && !seen[r] && d[r * 4 + 3] >= 128) { seen[r] = 1; st.push(r); } }
      if (n > 4) dots.push([sx / n, sy / n]);
    }
    return dots;
  };
  // the reference: H's first column and top row
  const H0 = glyph('H'), x00 = Math.min(...H0.map((d) => d[0])), y00 = Math.min(...H0.map((d) => d[1]));
  const cells = (ch) => { const m = new Map(); glyph(ch).forEach(([x, y]) => { const i = Math.round((x - x00) / pitch), j = Math.round((y - y00) / pitch); m.set(i + ',' + j, [i, j]); }); return [...m.values()]; };
  const ADV = 8;   // seven dots and a one-dot gap: tight
  const word = (w) => { const out = []; [...w].forEach((ch, k) => cells(ch).forEach(([i, j]) => out.push({ i: i + k * ADV, j, frost: ch === "'" }))); return out; };
  const words = ['PARTY', 'LIKE', "IT'S", 'DECEMBER'].map(word);
  // place: one word a line, alternating sides, rows stretched from the top margin to the bottom margin
  const capRows = 11, rows0 = [0, 1, 2, 3].map((k) => Math.round(k * (NY - capRows) / 3)), sides = ['L', 'R', 'L', 'L'];
  const lit = [];
  words.forEach((wd, k) => {
    const i0 = Math.min(...wd.map((d) => d.i)), i1 = Math.max(...wd.map((d) => d.i)), j0 = Math.min(...wd.map((d) => d.j));
    const off = sides[k] === 'R' ? NX - 1 - i1 : -i0;
    wd.forEach((d) => lit.push({ i: d.i + off, j: d.j - j0 + rows0[k], frost: d.frost, line: k }));
  });
  const litSet = new Set(lit.map((d) => d.i + ',' + d.j));
  const R = [0, 1, 2, 3].map((k) => { const ds = lit.filter((d) => d.line === k); const x0 = Math.min(...ds.map((d) => cx(d.i))) - rr, x1 = Math.max(...ds.map((d) => cx(d.i))) + rr, y0 = Math.min(...ds.map((d) => cy(d.j))) - rr, y1 = Math.max(...ds.map((d) => cy(d.j))) + rr; return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 }; });
  const dotsMask = (list, r = rr) => { const c = canvas(), g = c.g; g.fillStyle = '#fff'; g.beginPath(); list.forEach((d) => { g.moveTo(cx(d.i) + r, cy(d.j)); g.arc(cx(d.i), cy(d.j), r, 0, Math.PI * 2); }); g.fill(); return c; };
  const ru = px * (C.unlitDot ?? 0.2);   // an unlit lamp reads smaller: only its socket shows
  const board = []; for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) if (!litSet.has(i + ',' + j)) board.push({ i, j });
  const boardMask = dotsMask(board, ru);
  const strays = [...Array(9)].map(() => board[Math.floor(rand() * board.length)]);

  // small type: the furniture beside LIKE (left), the first subline beside IT'S (right), first caps on 32-grid rows
  const tx = { font: T, size: 16, weight: 400, lead: 1.15 };
  const furn = ['(Daily Poster)', '(No. 087)', '(Monday 28 December)', '(BBC News)', '(Day 5 of 12)'];
  const subX = Math.ceil((R[2].x + R[2].w + 40 - M) / GX32), subW = W - M - g32(subX, 0).x;
  const sub = balance(C.sublines[0], { ...tx, minW: 120, maxW: Math.min(subW, 300), lines: [5, 5], strict: true });
  const rowOf = (r) => Math.ceil((r.y - M) / GY32);
  const sm = canvas();
  const fb = block(sm.g, furn, M, g32(0, rowOf(R[1])).y, tx);
  const sb = block(sm.g, sub.lines, g32(subX, 0).x, g32(0, rowOf(R[2])).y, tx);

  // the timeline (4 s): rest lit; out row by row (a dim beat as each cools); dark; on row by row (dim, then full); the
  // frost apostrophe last with a flicker; rest
  // Ben, 28 Dec: "illuminate more like they are LED lights flicking on and off ... more party-esque". LEDs snap on and off
  // (no cooling filament), each lamp glows with a hot pale core; the sign runs a party sequence: a strobe, the words
  // announced one by one, a bright chase through the letters with lamps twinkling, the frost apostrophe flicking last
  const WORD_ON = [0.50, 0.54, 0.58, 0.62], F = 1 / 48;
  const twinkle = (d, t) => { const h = Math.sin((d.i * 12.9898 + d.j * 78.233 + Math.floor(t * 48) * 37.719)) * 43758.5453; return h - Math.floor(h); };
  const stateOf = (d, t) => {   // 0 off, 1 on, 2 hot (the chase's bright band)
    if (t < 0.40 || t >= 0.90) return 1;                                   // rest: the lit sign
    if (t < 0.48) return Math.floor((t - 0.40) / F + 1e-6) % 2 === 0 ? 0 : 1;  // strobe, a frame off, a frame on
    if (t < 0.66) return t >= WORD_ON[d.line] ? 1 : 0;                      // the words announced in turn
    if (d.frost) return t < 0.86 ? 1 : t < 0.87 ? 0 : t < 0.88 ? 1 : t < 0.89 ? 0 : 1;
    if (t < 0.84) { const ph = (t - 0.66) / 0.18, x = (d.i + d.j * 0.6) / (NX + NY * 0.6); if (Math.abs(x - ph) < 0.07) return 2; return twinkle(d, t) < 0.08 ? 0 : 1; }
    return 1;
  };

  return async (t) => {
    seed(N);
    const out = canvas(), g = out.g;
    g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
    snap('bg', out);
    const full = [], hot = [], frost = [], unlit = [], dim = [];
    lit.forEach((d) => { const st = stateOf(d, t); if (!st) unlit.push(d); else if (d.frost) frost.push(d); else { full.push(d); if (st === 2) hot.push(d); } });
    if (t >= 0.48 && t < 0.66) strays.forEach((d, k) => { if (Math.floor(t * 48 + k * 1.7) % 3 === 0) dim.push(d); });   // stray lamps blinking on the board
    draw(g, tint(boardMask, C.unlit));
    if (unlit.length) draw(g, tint(dotsMask(unlit, ru), C.unlit));
    snap('place-board', out);
    { const p = canvas(); draw(p.g, out); draw(p.g, tint(sm, C.text)); snap('text-small', p); }
    draw(g, tint(sm, C.text));
    if (dim.length) draw(g, tint(dotsMask(dim), C.dim));
    const head = dotsMask(full), fr = dotsMask(frost);
    snapLines(tint(head, C.lit), R);
    if (CAPTURE) { const p = canvas(); draw(p.g, out); draw(p.g, tint(head, C.lit)); draw(p.g, tint(fr, C.hl)); snap('place-frost', p); }
    const pr = (gg, k) => {
      printAll(gg, C, { seed: 8712, wear: 0.12 * k, spread: Math.min(0.85, 0.2 * k) });
      printHead(gg, head, C.lit, C.finish, { bg: C.bg, seed: 8713 });
      printHead(gg, fr, C.hl, C.finish, { bg: C.bg, seed: 8714 });
    };
    inkTrials(out, pr);
    pr(g, 1);
    // the LED glow: a soft halo of each lit lamp's own colour round it and a hot pale core in its middle; the chase's
    // lamps burn brighter. Light, so it is laid on after the print (screen), never on a paper colourway (C.glow 0)
    if (C.glow && full.length + frost.length) {
      const halo = (m, k) => { const c = canvas(); c.g.filter = `blur(${rr * K * k}px)`; draw(c.g, m); c.g.filter = 'none'; return c; };
      draw(g, halo(union(tint(head, C.lit), tint(fr, C.hl)), 1.1), 'screen', C.glow);
      if (hot.length) draw(g, halo(tint(dotsMask(hot), C.core), 1.6), 'screen', C.glow);
      draw(g, tint(dotsMask(full, rr * 0.45), C.core), 'source-over', 0.8);
      if (hot.length) draw(g, tint(dotsMask(hot, rr * 0.8), C.core));
      if (frost.length) draw(g, tint(dotsMask(frost, rr * 0.45), '#FFFFFF'), 'source-over', 0.7);
    }
    snap('printed', out);
    stock(g, C.stock, 8715);
    snap('final', out);
    window.__info = { R, fb, sb, sub: sub.lines, lit: lit.length };
    return out;
  };
};
window.POSTER = async () => (await SETUP(__CW__))(0);
