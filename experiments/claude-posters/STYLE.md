# Claude's posters: rules from Ben

Round 1 (Nos. 049–052, 23 Nov 2026) feedback, turned into rules. These override anything looser in earlier notes.

## Type
0. **Case:** a condensed face is always all caps. A geometric sans can be all caps or sentence case.
1. **One headline size.** Every word or line of the headline is set at the same point size. Staggered, cascading
   or spread across the grid, the size never changes. (Subline and furniture are separate, smaller sizes.)
2. **Never distort type.** No horizontal or vertical scaling, no squash, no stretch. "Stretch" means spread the
   words or letters across the grid (spacing and position), never scale the glyphs.
3. **Prefer sans serifs for the headline.** A serif only works big in all caps, and even then sparingly. If the
   pairing's display face is a serif, swap the pair round and set the headline in the text face.
4. Tight tracking on headlines and hand-kerned pairs; letters close together. All caps or sentence case.
5. Type touches an edge; set to optical (ink) edges, not font metrics. Keep the headline reading as one piece.
6. Page furniture (Daily Poster, No., date, source) and a subline where they help.

### How Ben sets type (from his Instagram grid)
- The headline is set as **tight blocks**, not spread down the page: lines almost touching (leading ~10% of the
  line height or less), often split into a top block on the top margin and a bottom block on the bottom margin,
  with the image owning the middle (Four Worlds Before Sunrise, Mapping the Dark Between).
- Or one block cascading down the whole sheet with lines touching and alternating sides (A Panel on Every Roof).
- Or centred, one word per line, large and evenly stacked (The Secret Rhythm of Talk).
- Condensed and grotesque caps; light weights for condensed (The Fastest Ship Goes Down), heavy for wide.
- Furniture small, in the corners or tucked into the block; the issue number sometimes set big as a graphic (041).
- Imagery is relevant to the headline: the satellite for Mapping, solar panels for A Panel, the sinking liner.

### Daily workflow (from 24 Nov 2026)
- Every day: **three concepts**, each in **three colourways** (nine posters). Concepts can use different headlines
  from the brief and different layout systems and treatments. Colourways only swap which palette colours play
  background, middle (image marks) and type. Ben picks the one(s) to post the next day.

### Round 120 (2 Jan 2027): a photo in a letter lets the ground through; capitals lead tight
- **A photograph masked into a letter knocks its light tones out to the ground** (Ben, 2 Jan, on 092 2A, the roses in the o's:
  "can the rose mask just let through background green instead rather than lighter red"). Two colours, the ink and the sheet,
  not a lighter tint of the ink: the picture's dark shapes print in the letter's ink and its light falls through to the
  ground colour, so the letter and its picture read as one cut. `C.knock` in `concepts/092-c2.tpl.js`.
- **A stacked serif headline in capitals leads tighter than 0.86** (same day, on 092 3: "tighten the leading a little"):
  0.78 of the size (0.72 on 3D, Ben: "tighter still") for Cormorant Garamond caps with no descenders; check the capitals still clear each other.
- **Big solid ink never prints perfectly: let the print process show through the type** (Ben, same day, on 092 2A: "I'm not
  sure the ink would print that perfectly and there would be some of the print process showing through the type"; not more
  paper texture). In a screen print: the ink thinner in broad bands where the squeegee pulled unevenly, and fine voids and
  pinholes where the mesh didn't fill, the ground showing through them, inside the type only (the flat ground stays flat,
  Round 118). `C.inkVoids` in `concepts/092-c2.tpl.js`. Look for it on every big, heavy headline, whatever the finish.
- **One piece of tape per poster still stands** (Ben, same day: two strips were tried on 092 3D and taken off: "I said one tape
  per poster for a reason as we had already tried multiple and it didn't look good"). When a request seems to go against a
  rule here, say which rule and ask before breaking it.
- **Clarify, don't assume** (Ben, same day: "next time clarify with me rather than assuming"). When Ben's note is a question ("should
  we try ...?"), open to more than one reading, or would mean breaking a rule here, ask him in one short question before changing
  the poster, and wait for his answer.

### Round 119 (1 Jan 2027): small type beside the last line, at the margins; small marks in a repeated wall; all the copy as the wall
- **Small type pinned to the margins just above a bottom headline line** (Ben, on 091 3A: the furniture and subline centred in
  the ring's hole didn't sit centred; "just above BEGINS IN ICE, pinned to the margins and aligned left and right accordingly,
  sat on the nearest grid line that leaves enough space around the headline"). Furniture ranged left on the left margin,
  subline ranged right on the right margin, the same number of lines, last baselines on the nearest 32-grid row with at least
  24 px clear above the headline's caps. Clear any grid dots inside the blocks, and keep the object off the letters (091 3A:
  the ring moved up one pixel row so it no longer clipped the T of Thousands, then re-centred).
  Then (Ben, later the same day, with a marked-up 3A): the subline moved up to the top right, ranged right under the top line,
  "it will balance the comp better as there is a larger space there"; the furniture stays bottom left. So look at where the
  open space is before pinning both blocks to one row: split them corner to corner when that balances the sheet.
- **An object between two headline lines is centred in the space between them** (Ben, same day: the ring "appears too high").
  Round 99 again: measure the object's body as it prints (a pixel mosaic's rows of four or more cells, not a thin drip or
  rope), make the gap above equal the gap below within a cell, and shrink the object a little if it crowds both lines
  (091 3A: 37 to 35 columns, 76 px above and 70 below). `C.autoCentre` in `concepts/091-c3.tpl.js` searches the offset.
- **The highlight can be the object's own telltale part** (Ben, same day, choosing 3J over one frost glint pixel and over all four
  bands in frost): the top reflective band in frost, the other three in the ring's tint. A highlight that is a real part of the
  object reads as meant; a lone pixel reads as random.
- **Marks between repeated entries stay small** (Ben, on 091 2's wall: the life-ring marks "kind of distracting as they are so
  large"). A separator in a repeated line is a punctuation-sized mark (a solid dot about 0.16 em at mid x-height), not a symbol
  half the cap height.
- **A wall of type can be all the day's copy, not the headline repeated** (Ben: "what we did with the polar express concept
  where we use all the copy available to us in the background"): the three headlines as sentences, the story summary, the
  sublines and the furniture as one running text, row on into row, cropped by both edges, the first row starting on the left
  margin with the poster's own headline so it reads whole (`C.copy` in `concepts/091-c2.tpl.js`, after 089-c7's `C.para`).
  Set it with tighter leading than a headline wall (about 1.1, 1.5 rows of the 32 grid at 64 px; 0.9 is the Polar Express's).
- **In the reel, a long run of copies is cut short once the idea is set** (Ben, on the 091 2I reel: the duplication of around a hundred
  circles "gets so fast it becomes intense watching ... skip forward to a more complete visual once the idea of duplicating circles
  has been set so it isn't as fatiguing"). Show the first of a series and about five copies, then a `jump-<name>` snap: `reel.py`
  cuts straight to the finished set (`C.dupDots` in `concepts/091-c2.tpl.js`). This refines Round 112's "never skipped" for runs
  of more than about a dozen.
  And (same reel): **a row of display type is typed whole in one text box, then duplicated** down the page (a `text-row` snap is
  never split at a wide word space; 091's first try typed "Thousands" in a box of its own). **The highlight element gets its own
  step after the jump** (`shape-hat` on 091 2I): the one different piece is added by hand, not swept in with the copies.
- **The paper texture a touch stronger on flat colour grounds** (Ben, on 091 2B): uncoated rather than smooth under
  `paperTexture`, still with no ink mottle (Round 118).

### Round 118 (1 Jan 2027): flat fields stay flat; the object's clearest, most symmetrical view; an object keeps its telltale marks
- **No cloudy, blotchy mottle on flat grounds and fields** (Ben, 1 Jan, on 091 1's sea field and 2's green ground: "I'm not sure
  I really like it. I prefer just the flat paper effects we were doing before"). Where it came from: `printAll` prints every plate
  through the Ink Machine, and on a big flat field (even passed as `boxes`) its stamp and riso presets leave soft light and dark
  clouds; `sheet()`'s fade and `paperTexture()`'s `ink` mottle do the same on a whole ground. So: a big flat field or ground is kept
  as drawn (`printAll(..., { keep: [fieldMask] })`, or drawn after it), `paperTexture(..., { ink: 0 })` on crisp-route posters, and
  no `sheet()` cloud on a flat paper ground; the stock's own fine surface (grain, fibre, scratches) is the only texture on it. Prints
  still show at edges, in type and in images. Look at every big flat area at phone size before sending: it should read as one flat
  colour of ink on paper.
- **Use the object's clearest, most symmetrical view when it is centred** (Ben, on 091 1's ladder, a three-quarter still: "any
  ladders that are more symmetrical or fill the space better?"). The brief's turntable has 24 views: pick the one that reads at a
  glance and sits square on the centre line (091: frame 13, the ladder straight on, both rails and the rungs flat), and size it to
  fill the space the layout gives it (the ladder now runs from under the top block to the bottom margin, behind the last line).
  When the object is centred, centre everything with it (Round 59): the headline centred top and bottom, the small type in two
  blocks each centred on its own columns, symmetrical. A turntable frame is small (540 px): use its solid silhouette, not a
  threshold inside it, which breaks thin parts up.
- **Bigger type when the layout allows** (same note): 091 1 went from two ranged-left lines at 152 px to three centred lines at
  224 px by splitting the headline top and bottom (Take / the plunge ... into 2027).
- **Abstracted objects keep the mark that names them** (Ben, on 091 3, the life ring built from pixels: "a little bit too abstract
  ... bring back the stripes, like the reflective stripes of the buoyancy aid, subtly, so that it reads more clearly"). When an
  object is pixelated, thresholded or flattened, keep its one identifying detail (a lifebuoy's reflective bands, a road's centre
  line, a ball's seam), in a tint close to the object's own colour so it stays subtle. 091 3: four narrow bands measured in the ring's
  own tilted frame (its principal axes), so they stay on the ring as it turns (`concepts/091-c3.tpl.js`, `isBand`).
- **A pixel mosaic printed flat shows seams**: draw each cell a hair larger than its slot (0.3 px each side) so neighbours join.

### Round 117 (31 Dec 2026): serif headlines in sentence case keep the font's own spacing, tracked -40
- **Ben's note** (on 089 2A Frost at Midnight): balance the negative space between whole letters, not the gaps between stems;
  "the i and d of midnight are much closer together than i and m"; and Tr, Fr, Tw got too much space because of the white a
  capital T or F brings. Think of it as liquid poured between the letters: every gap holds the same volume, right up to the
  letter. Only for serif headlines set in sentence case.
- **What works** (Ben, 31 Dec: "this approach defo better", chose G): keep the FONT'S OWN spacing and kerning (the type
  designer has already balanced that liquid, letter by letter) and tighten it evenly: tracking -40 thousandths of an em.
  After a capital whose arm overhangs (T, F, P, V, W, Y) the next lowercase tucks in 45 more (Ben: "Tw of Twinkle still a
  little loose" at 0, then "a little closer still" at 30).
- **Word spaces as the font sets them, always** (Ben, 31 Dec, on 090 1E's "little drone", then for every run): never open
  the word space to push the widest line to the margin; if it falls a little short, it falls short.
- **How:** `inkSafe` / `setOptical` with `space: 'font', gap: -40` (`setFont` in `lib.js`; `capTuck` -45 by default,
  `kern` for any pair Ben points out). The tracking stays fixed; the width solver changes only the size.
- **What failed first (don't repeat):** rebuilding every gap from geometry (`space: 'area'`, `pairLiquid`, still in
  `lib.js` for reference): measured row by row it stopped at the s's spurs; as a flood fill it matched every gap's volume
  but read too loose, rounds too far and pairs wrong (Ben: "still none of them"); forcing serifs to overlap or measuring
  only the middle of the x-height made it worse. A computed volume is a rough copy of the designer's eye; start from theirs.
- First used on 090 1E (Twinkle twinkle little drone, Bodoni Moda Black Italic), re-set before it posted on 1 Jan.

### Round 116 (31 Dec 2026): in the reel, an image stretch is copied from a strip and pulled down
- **Show how the stretched lines are made** (Ben, 31 Dec, on the 090 3A reel: "in real life you would copy a strip of rectangle
  of the drone and then stretch it downwards to create the lines"). The first reel dropped the bands in as one finished step.
  Now: the picture placed and treated, then a thin strip marqueed across it at the slice, copied in place, and its bottom
  handle pulled down to the margin (or out to the side for a sideways stretch) so the strip becomes the long lines.
- How: the template snaps `stretch-at-<y>` (y the slice row in design px; its layer is the stretched strip) and `reel.py`
  (`stretch_step`) animates the marquee, the copy and the pull. Use it for every image stretch / slit-scan from now on.

### Round 115 (31 Dec 2026): small type starts on the margin and on grid lines, never indented
- **Columns and blocks of small type sit on the margin or a grid line, not one fine-grid step in** (Ben, 31 Dec, on 090 1A,
  where the furniture and three subline columns started at 32-grid column 1 to line up with the field: "move the labels to
  align with margins rather than indent as you have"). The first column's ink edge sits exactly on the left margin; the
  others start on the brief grid's quarter lines (32-grid columns 8, 16, 24) or another whole column line, even when a
  shape nearby starts somewhere else. Check every small-type block's left edge against the margin before sending.
- Also on 090 1: Bodoni Moda in its Black Italic (the brief's display face, sentence case) in place of the roman; italic cuts
  are now registered in `lab/index.html` (`ITAL`) for faces that need them.

### Round 115 (1 Jan 2027): one small type system per piece; type side by side keeps the section gap
- **Every capitals label in a piece is one size, and there are as few type sizes and gaps as the piece needs** (Ben, 1 Jan, on the
  three-slide stories: "ensure the all caps labels are one size ... reduce numbers of type sizes and gaps ... so things feel more uniform").
  The stories use four type sizes and two gaps (24 px from a label to its content, 64 px between groups), measured from cap height to
  baseline, with pictures at one size on shared lines. Name the system at the top of the file and draw everything from it.
- **Two pieces of type side by side never come closer than the gap between groups** (Ben, same day: UnifrakturMaguntia ran to 24 px from
  IM Fell English: "typefaces get a bit too close"). When a long name or word doesn't fit its column less that gap, the type gets smaller,
  together with everything sharing its size; the gap never gives way. Goes for stories, title cards and a poster's small-type columns alike.
- **Type side by side stands on one baseline, whatever the faces** (Ben, same day, with a line drawn under the two names). Two faces at one
  size have different cap heights; line them up by the baseline, never by the top of the capitals or the boxes.
- **On stories and title cards the headline leads in black, and its subline sits back in the label grey** (Ben, same day: "so hierarchy is
  stronger"). #8a8a86 on white, large type only; on a colour ground the subline keeps the pale.
- **Adding a colour or an item means one more in the row that's there, not a new band with its own label** (Ben, same day, on the highlight: a
  separate strip "just makes the slide more busy").
- **Measure it, don't eyeball it, and test with the longest real words.** `short-stories.mjs` measures every pair of pieces on a line, and the
  baselines, after setting and warns; try a new layout on the archive's longest typeface names and headlines, not only today's.
- How: `scripts/instagram/short-stories.mjs`.

### Round 114 (30 Dec 2026): every reel looks like Daily Poster
- **A round-up or one-off reel uses our own look, not the reference's and not a new one** (Ben, 30 Dec, on the first Picture to poster draft,
  a Neue Montreal title on black: it "should match the reels we have made so far ... and visually match the look and feel of the daily
  poster design site"). Title cards are story cards (`images.mjs`, `site/style.css`): white, a centred EB Garamond headline, Geist Mono
  capitals for labels, a dot in the day's colour, pictures scattered round it, dailyposter.design under it. Work in progress sits on the
  making-of reels' white artboard with guides and the blue selection box on the dark pasteboard; finished posters on their black end card.
  How: `lab/roundup.py`.

### Round 113 (30 Dec 2026): combined days are the most experimental days; everything so far informs them
- **A combined day combines everything we have done, in new ways** (Ben, 30 Dec, on 089's first three: "on a combined day, I want
  you to combine everything that we've done so far in new and interesting ways ... everything up to this point is informing the
  combined ones. So it's one of the most experimental days at the moment. It doesn't really feel like it is"). The first three
  089 concepts each changed one thing from the last combined picks (Round 31's "one thing at a time") and came out close to
  illustrated posters. That slow steering is retired: Round 31's ingredients (spot illustration, paste-up, treated boxes) are now
  just some of the ingredients.
- **How to build a combined concept:** take the day's scamp (as drawn, Round 107) and cross it with two or three systems from
  different style days and rounds, chosen for the story: the moodboard days' systems (088: line-up entries under tracing paper
  with holes, pills and overlapping particles with trails, the editorial page with an overprinted layer of outlined buttons; 080:
  pixels on the 64 grid, nested masks, type flipping over shapes), the grid 32 moves (sliding tiles, contact sheets, stepped
  mosaics), moving-day devices made still (lamps lit dot by dot, 087), the type days' paper (scans, folds, tape, handwriting),
  classic treatments (thresholds, XOR, ASCII, data type), print finishes. Re-cast each system for the story so it does work
  (088 4's tracing paper became frost on a window, its burn holes patches wiped clear; 087's lamp letters an arrivals board
  over the night sky; 088 6's newspaper a page whose toner runs out into white). Every concept a different crossing; none
  repeating a crossing from an earlier combined day (log the crossings in log.md, like mix-day pairings).
- **How it differs from mix:** a mix day borrows from two or three styles at a time with no illustration required; a combined
  day always builds on the scamp and is allowed to stack more, as long as the poster still reads as one idea and the type reads.
- **Every device has to come from today's story, never carried over because it worked before** (Ben, 30 Dec, on 089 c4's first
  try, where 088's burn holes came back as patches wiped in the frost: "don't reuse the burn holes, those only worked because of the
  subject matter ... make choices that help elevate the story or headlines, not just at random"). Burn holes belonged to fireballs.
  Before using any borrowed system, say in the concept note what in today's story it stands for; if the answer is a stretch, drop it
  (089 c4 lost its holes: the frost is simply thinnest where the woman is looking). Systems, not signature effects, are what carry
  over: the line-up of entries, the layered sheet, the board of lamps, the editorial page.
- **The register to aim for** (Ben sent two of our posts that sofarsogood.studio liked and reshared, 30 Dec): 069 2A A Room With a
  Past (one heavy sans in caps filling the sheet edge to edge, cut by the grid's tiles with a few turned or swapped, grid dots at the
  crossings, an engraving faint underneath, one lime tile) and 080 10C Once Upon a Townscape (the headline turned sideways and
  stepped into pixels, a checker of grid blocks in two colours and black with the lamp posts in them, three slashes running across):
  type as the picture, the grid visible and doing work, bold flat colour, one sharp idea.
- **In the reel, the node graph only where the illustration is the poster's main thing** (Ben, 30 Dec, on the 089 6H reel: "remove
  the node graph bit for this one because the illustrations aren't an important part of it. They can just be dragged in"). A
  combined concept that uses a scamp as a minor picture (a cell on a page) snaps it as `place-cell-*`, not `place-illustration`,
  so it is dragged in like any picture and stays out of the graph trial. And outlined shapes drawn round type (pills, ovals,
  buttons) are drawn one at a time, `shape-pill` then `dup-pill-NN`, never the set at once.
- First run: 089 c4 to c6 (Frost at midnight three nights; The Polar Express arrivals board; The year ends in white evening paper).

### Round 112 (29 Dec 2026): universal rules from the first moodboard day (088, four rounds of notes)
Ben reworked all three 088 concepts over the day (picked: 4F, 5E, 6B). What his notes add up to, for every style day:

**Working from a reference**
- **Copy the reference's system, not just its mood.** Its type sizes (one size throughout if it has one), its case, its
  repetition (the headline repeated as entries if the reference repeats), its element sizes (one size of dot), its order of
  information, its layering. Then change the shapes, colours and words so it never reads as a copy (088 5: particles that
  alternate circle, square, star and triangle instead of the reference's dots).
- **Study the reference up close.** Ben's crops showed what the overview hid: label fills set by the cap height, numbers pinned
  to cell corners, overlapping dots making new shapes in a third colour, a grid whose lines vary in weight and blur. Zoom into
  every screenshot before designing, and look for how its pieces are made, not only where they sit.
- **Several layers read as several print runs.** A bright layer overprints (multiply) a dense editorial base in one ink; a
  translucent sheet frosts what is under it and what is printed on it stays sharp. Decide which layer every element belongs to,
  and put the story on the top layer (088 4: the peak night on top of the tracing paper, the other nights under it).

**Physical logic**
- **Every effect behaves like the material it imitates.** A burn hole burns away everything printed on the sheet it cuts,
  type included, and what lies under that sheet shows sharp through it; a grid that is under the tracing paper stays visible
  in the hole. Tracing paper lies flat in one place and lifts in another, so the blur of what is under it varies across the
  sheet. It bleeds off the edges: a drawn edge or drop shadow on a sheet never looks real.
- **No visible seams between an effect's parts.** A char, scorch or glow is one continuous blend from its edge outwards, never
  a hard rim with a soft shadow beside it. Edges of damage are uneven (chips, points, deeper bites), never a regular wobble.
- **Blur and trails go under crisp shapes.** Every shape stays sharp; motion (a directional smear) or glow is a separate layer
  beneath it, with grain over both. Never some shapes sharp and some blurred.

**Type**
- **One vertical rule for text in a pill, box or label: centre the cap height, ignore descenders**, on every line, figures
  and words alike. Never mix rules line by line.
- **A label's fill is set by the type, not drawn as a box:** from just above the cap height to just under the baseline,
  tight at the sides; the label type large. Ordinals raised to the cap height (3rd).
- **One print finish across every piece of type in one layer.** Labels, boxes and the headline on the same sheet share the
  headline's finish (088 4: a noisier Sunday label next to the letterpress headline looked wrong).
- **Numbers in grid cells pin to a corner** (the top right), never floating in the middle.
- **Body copy in an editorial base at tight leading** (about 1.04); loose leading looks unpolished.
- **A headline lost over a picture: knock the base out under its letters only** (a hair of trap, no halo or box).

**Geometry**
- **Everything sits on a row or a line.** Particles, pills and labels lock to grid rows: a shape may overlap, stretch or
  change form, but never rise or fall off its row. Shapes with an off-centre mass (stars, triangles) are centred by their ink.
- **If the elements fall on half rows, use the doubled grid** (in the template and the reel: `// grid: 64`), so every edge
  lands on a line.
- **Overlaps can make the image**: where two shapes cross, a third colour (crescents, lenses) adds interest the reference
  hinted at. Make them often enough to read as a system, but not with shapes whose overlaps leave shards (stars).

**Colour**
- **The highlight can grow when it earns it, and other colours can follow it** (088 4F: the burns in magenta, then the plum
  day boxes and hot digits turned magenta to match; 6E: the whole overprint layer in the highlight). Offer it as a colourway
  beside the rule-following one, never in place of it.
- **The festive highlight shape over a plain one** where it fits (a star rather than a circle, 088 5E).

**The making-of reel**
- **Build it the way a designer would, element by element:** the first of anything drawn, every next one an alt-drag copy of
  the one before, then resized, retyped or nudged; never a composition or a whole set dropped in pre-made, however many
  pieces there are. Repeats speed up; they are never skipped (but see Round 119: a very long run is cut short). Templates snap `shape-<x>` for the first and `dup-<series>-NN`
  for each copy; `reel.py` (`dup_step`) animates the copy and keeps the camera on the artboard.
- **Check the reel's frame order and memory with long builds:** snaps are read in numeric order (from 088, which had 125;
  before, 100- sorted after 10- and the reel jumped to the finished poster). Check the contact sheet for any jump.
- **In a moving poster, linked moves share one curve** (Ben, 29 Dec, on 087 3A: the valve pressing and the letters squeezing
  felt mismatched). When one thing causes another (a valve pressed, a note sounding), drive both from the same timing
  function, in and out together, rather than two eased moves that only roughly overlap.
- **Keep it under 30 s with REEL_SPEED,** not by cutting steps.
- **Every piece of a line arrives with its own line** (Ben, 29 Dec: on tightly leaded headlines an i's dot that reaches into
  the line above was typed with that line, "something that would never happen if you were designing in real life"). Dots,
  accents, ascenders and descenders belong to the line that set them. `snapLines` now decides by which line drew each piece
  of ink (place() returns the set line with its rect), falling back to the boxes only for ink no line drew. Set headline lines
  with place() so the reel knows, and look at the line snaps' order on any interlocked headline.

**Process**
- **Rework a concept as a new concept** (088 4 to 6 beside 1 to 3) so Ben can compare, and offer the riskier take as an extra
  colourway (E, F, G) beside the safe one.
- **When a note comes in, check every other poster and colourway for the same problem** and fix them all ("update
  everywhere"); then make the note a rule here.

### Round 111 (28 Dec 2026): lamps behave like LEDs; a moving object's parts act out the move
- **Lit dots and bulbs read as LEDs, and party, not as a slow filament** (Ben, 28 Dec, on 087 1B, Party Like It's
  December: "illuminate more like they are LED lights flicking on and off ... this feels more party esque"). The first loop
  turned the lamps off and on row by row with a dim cooling beat: too gentle. Now each lit lamp has a soft halo in its own
  colour and a hot pale core (laid on after the print, screen; never on a paper colourway), and the loop runs a party
  sequence: a strobe (the sign a frame off, a frame on), the words announced one by one, a bright band chasing through the
  letters while single lamps twinkle off, the highlight lamp flicking last, then the rest. How: `concepts/087-c1.tpl.js`
  (`stateOf`, `C.glow`, `C.core`). Switch hard, no fades: that is what makes it read as LEDs.
- **When a 3D object moves, let its own working parts move with it** (Ben, same day, on 087 3A's trumpet: "the middle blue
  button be pressed down as the trumpet rises"). The horn swinging up for the note now presses its frost valve down its
  stem at the same moment, and lets it back up as the horn lowers. Move only a self-contained part, along the object's own
  axis, over flat colour (Round 96), and keep it in the highlight if it is the focal element. How: `concepts/087-c3.tpl.js`
  (`hornAt(deg, press)`, `pressOf`).

### Round 110 (26 Dec 2026): in the reel, show how an image is cut into a grid: the lines, the dots, the changed pieces
- **The cutting is the interesting part, so the reel shows it being done** (Ben, 26 Dec, on the 085 3A reel, Dreaming of a
  White Summer: "you need to actually show how you've masked the image into all the different rectangles ... rather than
  just dragging the pre-masked image on"). The first reel snapped the photo already cut, turned and swapped, in one drop.
- **But only the rectangles that change** (Ben, the same day, on the second try, which masked all 64 tiles one by one over
  a ghost of the photo: "feels incessant as in most instances the background image is just the image ... only drawing the
  rectangles where the image is cropped, repeated or zoomed in on").
- **And the grid lines and dots going in** (Ben: "show the grid lines and little circles going in").
- So a tiled, puzzled or masked composition is built like this: the whole image placed and treated, uncut; its hairlines
  ruled in one by one (`pencil-NN`, top to bottom then left to right) and the corner dots dropped in row by row
  (`place-dots-NN`); then one rectangle per CHANGED piece (`shape-mask-NN`: the piece masked and turned, cropped,
  repeated or zoomed), the swaps dragged (`place-swap-n`), the blank and gap tiles drawn. Untouched tiles are never
  drawn. How: the two `if (CAPTURE)` blocks in `concepts/085-c3.tpl.js` (`sheetOf()`); they don't change the poster.
  Keep one canvas for the accumulated lines and reuse the sheet under them: rebuilding full-size layers for every snap ran
  the capture out of memory.
- If the build runs past about 29 s, render the reel with `REEL_SPEED` lower (085 3A: 0.72, 29.4 s).

### Round 109 (24 Dec 2026): a second face in a headline is matched by x-height, not point size
- **When a headline switches face mid-line, size the new face by eye-height, not by its number** (Ben, 24 Dec, on 083 3,
  "of mistletoe" with mistletoe in UnifrakturMaguntia beside Supply Sans Bold: "you can't just keep things the same size
  because everything's got a different cap height or X height"). Measure the x-height of the letter next to the switch
  (the o of "of") and set the second face at whatever size makes its own o the same height, so the two read as one size.
  In caps, match cap heights instead. One headline size (Round 1) means one size to the eye; this overrides the
  multiple-of-8 rule for the switched word only. How: `083-c3.tpl.js` (`oH()`: the o's ink height in each face at the
  headline size, then size x ratio). Keep the shared baseline.
- Also on 083 (Ben): small type beside a hanging object can be pinned to the top corners (2B: furniture top left, subline
  top right) rather than centred either side of it.

### Round 108 (23 Dec 2026): greyscale January is cancelled; fairy lights only where they help
- **No greyscale January** (Ben, 23 Dec: "feels off brand"). From 6 January 2027 the days go back to their own colours
  as usual: A to C in the brief's palette, D black and white with the hint as every day. This cancels the greyscale
  January part of Round 83 (`greyscale_january()` in `mono.py` now always says no).
- **Fairy lights only where they help, not on every festive poster** (Ben, 23 Dec, after the test sheet
  `concepts/test-xmas-c1.tpl.js`: "only where they help"). This replaces Round 49's "fairy lights on every poster"; the
  festive asset rule (a 3D decoration, a Met print or a festive texture) still stands. His order on the three tests:
  1. **C, best:** a field of real bulbs (lights-01, picked out by `fairyLights()`) recoloured red, sage and pale on the
     holly-green ground, behind a centred pale headline. Bulbs read as lights on a dark ground.
  2. **B:** the same paper sheet with no lights at all: plain is better than lights that don't help.
  3. **A, last:** the lights photo toned into the palette in a band across a paper sheet.
  And the bulbs picked out and recoloured on bare paper (the first try at A) looked like paint flecks: never do that.
  So: lights as a bulb field on a dark or colour ground where the story is about light, a night or a celebration; no
  lights on paper concepts. Fixes from C: keep bulbs off the type (`fairyLights(..., { avoid: <headline and small type
  mask> })` drops any bulb that touches it, whole), and set `min` high enough that the broken rings of out-of-focus
  bulbs at the photo's edge are dropped.
- **The festive briefs start a day early** (Ben, 23 Dec: "move it a day earlier"): briefs run 24 December to 4 January
  (`festiveDay()` in `scripts/lib/festive.mjs`), so their posters, which go out the day after, run on Instagram from
  Christmas Day to 5 January, the twelve days themselves. Day 1 is No. 083 (Christmas Eve, a mix day, Holly); day 12
  is No. 094 (4 January). The site and the 08:00 brief stories show "Day N of 12" a day ahead; that's fine. The
  furniture's date is the brief's, as always.
- The festive Met card museum-06 (a racist caricature, "Santa Claus has to Furnish the Stockings") was deleted from
  `festive/` and `assets.json`: it had slipped through the 1 Dec curation when the files were renumbered.

### Round 107 (22 Dec 2026): the whole sheet is inked, every day; illustrations stay as drawn
- **Full-sheet inking is the default** (Ben, 22 Dec, on No. 081: "the printing processes aren't as good as they were a few days
  ago"; he approved this rule the same day). Everything is printed as in Round 14: draw the sheet, `printAll`, then `printHead`, then
  `stock()` (and `scan()` where it's a scanned sheet). 13 of the 14 templates checked from 074 to 079 did this; none of 080 or 081 did, because the
  crisp route made for 080 (Rounds 102 to 104: `typePrint` and `paperTexture`, nothing inked) had become the habit, and the
  posters came out flat and digital. This overrides any wider wording in Rounds 102 to 104 or in the daily task.
- **The crisp route is only for flat graphic posters where type crosses shapes** (080's 7 to 10: solid shapes, type as the picture).
  Never for an illustration, a photocopy, a photo, a mosaic or an ordinary layout, even if the headline flips colour over it. A
  template that takes the crisp route says so in its note with a line starting `// crisp route:` and the reason; `make.py` warns
  about any template with neither that line nor full-sheet inking.
- **A detailed drawing or photocopy goes through `printSheet()`** (`lib.js`): `printAll` with the drawing's own edges laid back over
  the seams, so no white fringes show round figures, and the ink patches held back (`calm`, 0.6 on 081 2A) so a dark area
  still carries the headline. Snap the drawing to flat tones first, with no added noise: grain breaks the plates up.
- **Illustrations stay as drawn, never turned into grain** (Ben, on 081 3, the statue as pink dots: "might have worked if the
  illustration was kept in its original format and didn't get turned into a weird grainy image"). Keep the line work and flat
  colour. The combined moves he has picked (a photocopy that keeps the lines, a band of cells) are still fine; stippling is not.
- **Look at the letter gaps after printing, even when the headline isn't set by `inkSafe()`**: 081 2A went out with letters
  touching (Beneath, classroom).
- Ben's verdict on 081: 2A the only one he liked of the first four concepts; he preferred the 5.5 set to the 5.6 one.

### Round 106 (21 Dec 2026): pixel blocks are the grid; S and A tucked; the archive names the faces a poster sets
- **Pixel or mosaic blocks sit on the poster grid** (Ben, 21 Dec, on 080 8A: "remake the pixelated one but instead using
  the grid? We can use a 64x64 if you need"). Cells run between the margins, 32 across by 64 down (or 64 x 64 for a finer
  picture), and the outside ones carry on to the paper edge. Never divide the paper into an arbitrary number of blocks.
  Ben's pick was 64 x 64 (080 8C). A label's marker fills one whole pixel, so it is a rectangle, not a square floating
  in the pixel, and the type stands on the rectangle's bottom edge; words keep off the highlight blocks.
- **S before A in big caps needs tucking by eye** (Ben, on SAIL in 080 7A: "move the S closer to the A"): the even gap
  leaves a hole over the A's foot. About -38 thousandths of an em with print edges on; look at it after printing, a
  sliver of ground must stay. The same goes for A beside S, T, V and Y.
- **showcase.json `typeUsed` is filled in for every poster that doesn't set exactly the brief's two faces**, one-face
  posters included. The archive's caption, typeface filter and the post captions all read it.
- **A pixel poster's reel shows the picture turning into pixels** (Ben asked to see 8C's): the source placed, pixelated on
  the grid at 8, 16, 32, back to 16, then 64 across, greys, the reds, the rest of the palette, cells joined into longer
  blocks, the lime and black pixels filled one by one, then the labels. Put `grid: 64` in the template and `reel.py` draws
  and snaps to 64, keeps the camera still while single pixels are filled, and types sideways labels from the bottom up.
- **Every making-of reel has the close-up where the texture goes on and is tweaked** (Ben, 21 Dec: "I like that hit as it
  shows detail"). The template must snap `ink-light`, `ink-heavy`, `ink-mid` before `printed` (`inkTrials()`, or the
  poster's own grain at 0.4, 2.6 and 1.6 as in `080-c8.tpl.js`); without them reel.py skips the beat and warns. Up to
  about 29 s in all is fine. 080 9B's reel went out of the builder without it.
- **Columns of big text: one colour to a column, and the page filled to the bottom** (Ben, 21 Dec, on 080 9B, then his pick
  9E over a split headline and a photo). Don't flip colour phrase by phrase: set each subline whole in its own colour,
  number and furniture included, over a ground dark enough for the weakest colour (red needs near-black). Step the columns
  down the sheet from left to right, with the furniture on the bottom margin, so no big empty band is left below.

### Round 105 (21 Dec 2026): described days are now moodboard days
- **Moodboard replaces described in the rotation** (Ben, 21 Dec, after the moodboard-led 080s: "way stronger", "way more interesting
  outcomes than when you're following the descriptions"). ORDER = [type, grid 32, illustrated, moving, moodboard, combined, classic,
  mix]; the first is No. 088, 29 December. Every concept starts from a screenshot Ben sends, looked at as a picture. This
  replaces Rounds 66 and 81's described days; `inspiration/described/` is kept but no longer used.
- **Remind Ben the day before** (he asked): in the morning message and notification, and again at 18:00 if fewer than three have come.
- **Screenshots live only in the private repo** nebzoku/daily-poster-fonts, `moodboard/<issue>/`. Never in this public one.
- Fewer than three: unused ones from earlier folders, then the Pinterest notes, and say so.

### Round 104 (21 Dec 2026): print edges on a sliding scale of type size
- **How rough a letter's edge is depends on how big it is** (Ben, 21 Dec, after Round 103: "we have lost some nice detail in the
  print edges now as the type is so crisp ... a sliding scale of noise around the type depending on its size, with smaller sublines
  having barely anything, mid range size type having some and then large type being treated as it has been up to this point").
  `typePrint(mask, size, colour, { finish })` in `lib.js`: up to 20 px exactly as drawn; mid sizes (about 25 to 100 px) a slight
  edge (`edgeFor(size)`, 0.2 px at 47); display type (120 px and up) the full print finish with a visible edge.
- **Print each piece of type whole, then clip it where it flips colour**, never as colour plates: that is what caused the rims and
  blobs (Round 103). Background shapes get a light edge too, no specks. `paperTexture()` still goes over everything last.
- Turned on per colourway with `"edges": true` (080 templates 7, 9 and 10). Level chosen by eye: the first try made the middle type
  rougher than the headline, the second made the headline look torn. Ben on the final level: "yes perfect". Use it from now on for graphic, type-led posters.
- **Marks and labels over a pixel ground lock into it** (Ben, on 080 8): each black square sits flush in the corner of a visible colour
  block and its words run on from it (`080-c8.tpl.js` finds the nearest corner), never floating between blocks. Steer black type off
  dark blocks.
- **Small type in a corner sits exactly on the margin** (Ben, on 080 10: 6 px in was "too far to the right").

### Round 103 (21 Dec 2026): texture back on, but only as light and shade over sharp artwork
- **Graphic posters keep the paper and ink texture; the type keeps its edges** (Ben, 21 Dec: "can we add the texture back in? But
  without the type getting messed up"). Draw everything sharp, then finish with `paperTexture(g, stock, seed, { ink })` in
  `lib.js`: soft ink density inside the solids, then the paper's surface and handling wear, all over the finished sheet, so
  nothing is re-cut. `ink` about 0.08 on greys, 0.11 on strong colour. This replaces "finish with crispTexture()" in Round 102.
- **Where it went wrong** (his two close-ups, 080 9 and 10): `printAll` splits a sheet into colour plates and spreads each one;
  where small or medium type sits on busy shapes or flips colour, the plates overlap and leave rims, blobs and pale fringes round the
  letters. "It didn't happen often": on simpler sheets the usual print process is still fine, and small type is never affected by it.
  Never run `printAll` over type that crosses or flips on shapes; use `paperTexture()` there. Zoom in to check either way.
- **Nested masks stay square to the page; only the pattern inside them turns** (Ben, on 080 9's checkerboard: "you only need to
  alternately rotate the rectangles within the larger rectangle masks, the larger rectangle masks should never rotate"). The masks sit
  on grid lines, and the pattern inside goes 45 degrees, 0, 45 from the outside in, so each edge shows where the pattern
  changes direction. No stroke or gap round the masks: the patterns bleed right up to each other (Ben, on 9B).

### Round 102 (21 Dec 2026): crisp type on graphic posters; shapes that belong to the story; Japanese only as a light touch
- **Design it crisp, then add texture that can't touch an edge** (Ben, 21 Dec, on the moodboard-led 080s: "design everything
  super crisp and make sure the type looks really crisp, and then apply a texture, but don't make the texture affect the
  line drawings ... on typography, all the edges need to look really crisp and really sharp ... those are telltale signs that AI
  have designed it, not a human"). On graphic, type-led posters: no `printAll`, no `printHead`, no `stock()`; draw clean and finish with
  `crispTexture()` (lib.js: fine even grain, luminance only). Flat colour stays flat: no streaks or patches. Roughened edges
  are still fine on illustration. Zoom into every piece of type at 1:1, small type included, before sending.
- **Turn the reference's shape into one that belongs to the story** (080 9: the reference's circles became flat portrait
  rectangles on the grid, checkerboarded, because the story is photographs; 080 7: the word strips became squarer cards with
  the word along the bottom edge). Shape only: flat and evocative, no pictures inside and no literal Polaroids unless he asks.
  It also stops the poster reading as a copy, and so does changing the reference's colours.
- **More of the highlight is fine when it earns it** (080 9: lime across the type).
- **Japanese (or other) characters are an occasional option, never a habit** (Ben, same day: "just where it makes sense and adds
  to layout, they should be subtle and only show up as decoration. Not all the time. Could even be an option for me to choose").
  Small, in a gap the layout leaves, offered as an extra colourway beside the plain one. The words must be correct and mean
  something in the poster (080 10B: the Japanese "once upon a time, in a certain town"); tell Ben the translation.
- The headline's last line sits on the bottom margin (080 7 was too high); a subline in the bottom right corner is ranged right.
- **Better results than the described concepts** (Ben: "definitely creating way more interesting outcomes than when you're following the
  descriptions"). Kept in the mix: 4, 7, 8, 9, 10. Dropped: 5 and 6 (and 1 to 3).

### Round 101 (21 Dec 2026): work from the moodboard's pictures, not from written descriptions
- **The described concepts fell flat** (Ben, 21 Dec, on 080 1 to 3: "these all don't work very well, I'm not sure the
  describing thing is working as well as we had hoped ... can we try and directly be influenced by the moodboard more?").
  The descriptions are text paraphrases of @grapharchive posts, and the Pinterest notes are text too: the pictures
  were never seen while designing, so the results came out polite. On trial the same day: concepts 4 to 6 from the Pinterest
  notes, 7 to 10 from four screenshots Ben sent into the session. His verdict on them isn't in yet.
- **What his four screenshots have in common:** dense, filled sheets; two or three flat colours at full strength; type as
  the picture, colliding with shapes and flipping where it crosses them; coarse bitmap or grain; small type scattered or
  turned, not tucked in corners. (Never commit the screenshots: other designers' work.)
- Described days were replaced the same day (Round 105).

### Round 100 (20 Dec 2026): bold small type on heavy textured stock
- **Small type in a sans goes Bold when the sheet is a heavy, textured stock** (Ben, 20 Dec, on 079 3C, Schibsted
  Grotesk at 16 px on board: "go for bold, and perhaps always apply it to geometric sans serif typefaces only when on
  this high gsm textured paper"). On `board` (and `rough`), the paper's tooth eats into a Regular stroke at 16 px; set
  the subline, furniture and labels in the face's Bold (700) instead. 3C: Regular, Medium and Bold compared at 1:1;
  Medium barely differed, Bold sat clearly above the texture with the same line breaks.
- Only for a sans (geometric or grotesque) small type on those stocks. A serif or mono small type, or any stock that
  isn't heavy and toothy (smooth, uncoated, newsprint, photocopy), keeps its usual weight. Check the line count still
  matches the furniture after the switch (Bold is wider).

### Round 99 (20 Dec 2026): circles and ellipses are sized and placed on the grid too
- **A round shape's bounding box lands on grid lines** (Ben, 20 Dec, on the 079 3C reel: "none of the circles are
  aligned to the grid ... it just looks like you are ignoring the grid otherwise when it could quite closely be mapped
  to it"). Round 38 already puts every box on grid lines; circles and ellipses count. Size a circle in whole or half
  columns (or rows) and put its edges, or its centre, on lines: 3C's orbit now runs column 1 to 7 and row 3 to 7, the
  moon is two columns wide from column 6 to the margin and centred on row 5, and the Earth sits on column 5 and row 5.
- **Where the geometry fixes something, put that on a line and let the rest follow** (the Earth must be at the orbit's
  focus, so the focus goes on column 5 and the orbit's height follows, landing within 4 px of the rows). A circle
  can't fit both a whole number of columns and of rows (131 x 187 px cells): fit the axis that reads, and centre it on
  a line in the other. Check it in the reel with the grid on, as Ben sees it.
- **But a true circle beats an ellipse squeezed to fit the rows** (Ben, later the same day, on the archive page: "I
  wonder if this one should be all circles? I know this goes against grid but will look better; it also needs to be
  centred between headlines and sublines"). When every other shape on the sheet is round, keep the shape round and let
  it break the rows: 3C's orbit is now a circle six columns wide, centred vertically between the headline's ink
  (descenders included) and the small type's first caps, the same gap above and below (159 px each, Round 48), the
  Earth a plain dot off its centre on column 5. The grid still sets its width and the Earth's column.

### Round 98 (20 Dec 2026): draw whole shapes and lay things over them; no stray colour in a moving image
- **A shape that passes behind something is drawn whole, and the thing in front covers it** (Ben, 20 Dec, on the 079 3C
  reel, Closest Moon in Eight Years: the orbit arrived as an ellipse already cut where the moon sits; "no one would draw
  a pre-cut ellipse like that"). Draw the full line or shape, then place the object over it, with a disc of the ground
  colour under a thresholded object so the line doesn't show through its gaps. Never `cut()` a shape in advance to
  make room for something placed later: the reel shows the cut before the reason for it arrives.
- **In a moving poster, a colour only appears where its element is** (Ben, same day, on the 079 1B loop: orange specks
  inside the brown moon "look like a mistake or glitch ... orange should only be driven by placement of type"). The
  cause: the engraving was scaled each frame, its resampled edges became in-between tones, and `printAll` snapped them
  to the nearest colour in the colourway, which was the orange type. Any mask that is scaled, rotated or moved by part of
  a pixel is made binary again (`alphaThr(mask, 0.5)`) or moved by whole pixels before it is tinted. Check a few motion
  frames for colour where no element of that colour is.
- **Small type a moving word crosses is drawn after the headline**, in the paper colour on top of the letter (079 1B: the
  furniture was hidden under The as it passed). Round 17's flip only works if the flipped type is drawn last.
- **The turning moon on 079 1B is a one-off** (Ben, 20 Dec: "this only makes sense because subject matter is a moon and
  moons are spherical"). Don't wrap a flat image round a sphere on other days; a turning object comes from the brief's
  turntable (Round 60), or doesn't turn.

### Round 97 (20 Dec 2026): the fold lines on a flat printed sheet too
- **The creases aren't only for scanned sheets** (Ben, 20 Dec, on 079 2A Bright Moon Rising, a flat night-brown flyer:
  "wondering if concept 2 would benefit from the fold line, works well in scanned paper"). A poster printed as a flat
  sheet (a flyer, a gig poster, one ink on cheap stock) can carry Round 90's folds too: folded in four and opened again.
  Call `crease(g)` after `stock()` (`C.creases` in `concepts/079-c2.tpl.js`). The ridge is luminance only, so the palette
  holds, and it reads best on a big flat field or across a big shape (the horizontal fold through the moon).
- Offer it where the sheet is meant to feel handled and printed. Leave it off a foil or raised finish on board (a thick
  board doesn't fold) and anywhere a fold would cut through small type.

### Round 96 (19 Dec 2026): an edit to an illustration must be invisible, or it doesn't happen
- **Edits are fine only where no viewer could spot them** (Ben, 19 Dec, on 078). Moving the hand and magnifying glass
  up inside the flat yellow on 078 2B left no evidence and was fine. The two tries at resizing a leg on 078 1A, Small
  Enough to Miss, both showed: a line round the top of the sock (attempt 1) and a second hiking sock overlaid on the
  first (attempt 2). Ben: "they look crap and badly executed ... obviously been edited".
- **What can work:** moving a whole, self-contained object across a flat field of one colour, where the gap it leaves
  is refilled with that same flat colour and nothing else has to be redrawn (2B's hand and lens). **What can't:**
  scaling or redrawing part of a figure (a limb, a sock, a shoe), anything where the old and new pieces overlap, or
  where outlines, textures or folds have to join up. Those leave seams, doubled edges and duplicated detail.
- **Check every edit at 1:1 before sending:** no seam or outline where the piece was cut, no doubled shapes, no ghost
  of the old position, the line weight matching. If any tell shows, undo it.
- **Otherwise use the scamp as drawn or ask for a redraw.** Say what's wrong in the morning message and offer a new
  drawing through the illustration machine (a line in `requests/illo-test.txt`, pushed, which draws new scamps in CI),
  or pick another scamp. Spot flaws before sending: check each figure's limbs for depth (the leg or arm nearer the
  camera is never the smaller one; the shoes show which foot is which, the inside of one foot and the outside of the
  other) as well as the limb checker's counts.
- Crops, colourway swaps, the palette snap and the calming round the type (`illo-scamp.tpl.js`) are not edits to the
  drawing, and neither are sliding the whole drawing (`C.inset`) or cropping it.

### Round 95 (19 Dec 2026): space a headline in its box by the x-height and the baseline, not the ink
- **The eye compares the white space optically** (Ben, 19 Dec, on 078 2B, The naming / of the shrew, centred in its
  cream band: the ink-to-edge gaps were equal but the top looked tighter). In **sentence case**, the gap from the box's
  top edge to the first line's **x-height** equals the gap from the last line's **baseline** to the box's bottom edge:
  ascenders and capitals poke up into the top gap and descenders hang into the bottom one, and neither counts. In
  **all caps**, measure from the first line's **cap height** instead (with caps, ink-to-edge already looks right).
- Applies wherever a headline is spaced inside something: a band, a box, a strip, a panel, the space between two
  rules or between an image and an edge. If the gaps can't match, make the box taller (Ben: "making the strip taller
  to account for it"), keeping the box itself where the layout wants it (078 2B: the band stays centred on the sheet).
- **How:** `opticalSpan(lines, R, { caps })` in `lib.js` gives the block's optical top (x-height or cap line) and its
  last baseline; centre that span in the box (`concepts/078-c2.tpl.js`, `C.bandY`). Small type in a gap under the
  headline sits on the box's foot instead (Ben, 19 Dec, on the same poster: "the space below them from baseline to
  edge of box is the same as the margin left and right"): its last baseline the side margin (M) above the box's
  bottom edge, its ink edges on the side margins, so the small type is inset the same distance on three sides.
- Check before sending: for every boxed or banded headline, measure x-height (or cap height) to the top edge and
  baseline to the bottom edge; they match within 4 px.

### Round 94 (18 Dec 2026): a foil or emboss sits on flat paper, not over printed ink
- **Raised and foiled type goes on a flat sheet of coloured stock** (Ben, 18 Dec, on 077 3A, the Eiko headline in
  graphite foil over the lime-and-paper year mosaic: "whenever you see embossed type like that it's usually over a flat
  paper stock in a colour. It's very rare that you would print underneath a block foil like that, which I think is
  throwing that poster off"). A foil, emboss, deboss or raised varnish is a finish on the paper itself: use it only where
  the type sits on one flat colour of stock (a coloured board, a pale paper), with at most small type or a little
  printed matter elsewhere on the sheet, never over an image, a mosaic, a threshold or blocks of printed ink. Where the
  headline crosses printed areas, use an ink (letterpress, screen, riso, stamp, crisp).
- 077 3A was remade in screen ink on uncoated the same morning (`concepts/077-c3.tpl.js`).
- Check before sending: for every foil or raised finish, is everything under the headline one flat colour of stock?

### Round 93 (18 Dec 2026): centre an image by its contents, measured on what prints
- **Centre the subject optically, never by the picture's frame** (Ben, 18 Dec: "you have a habit of not centring
  images like the hourglass"). A photo's frame, and even the object's own geometry, is not what the eye centres: it
  centres the ink that prints. 077 2's hourglass was placed by its frame (axis 0.49 of the photo, set by eye), but the
  rim light on its right and the dark left post lost in the threshold put the printed glass 70 px right of the centre
  line. Round 79 (centre the tree) was the same habit.
- **How:** `opticalCentre(img, { rows, thr | lum })` in `lib.js` finds where a subject sits in an image from its
  contents (the silhouette's per-row midpoints against the border's colour, median over the rows). `checkCentred(layer,
  name, { rows })` measures a layer as it will print (the thresholded mask, the toned image, the cut-out) and logs its
  optical axis and the error in design px. Whenever an image or object is meant to be centred (centred type, Round 59;
  a centred focal object, Round 74): place it, treat it, `checkCentred` the treated layer, shift by the error and
  rebuild until it is within 4 px (`concepts/077-c2.tpl.js`, `build()`: 70.1 px off, then 0.0). Limit `rows` to the
  subject's body (skip a plinth, a table, a cropped edge). The same goes for a subject centred on a column or a box:
  measure against that axis.
- **If the subject's axis and its printed mass disagree** (side lighting: on 077 2, once the visible mass was centred,
  the glass's neck sat left of the line), the treatment is losing one side: lower the threshold or lift the shadows
  on the dark side until the silhouette is whole, then centre. Don't choose between a centred axis and centred ink.
- **Check it before sending, every centred image, every style** (step 5's checks): the template logs `optical ...:
  centred` for each; an `OFF CENTRE` line is a fix, not a note.

### Round 92 (18 Dec 2026): no stock symbol of the subject, and no measuring device laid over the picture
- **Skip the obvious motif** (Ben, 18 Dec, ditching 077 2, Anatomy of a Passing Hour: "the hourglass is too obvious a
  motif"). For a story about time, an hourglass, clock or sundial is the first picture anyone would reach for, so it
  makes the poster generic, even when the brief's own photo is a good one. When the story's subject is an abstract idea
  (time, memory, luck), let the type or the data carry it (077 1 and 3: bars and a mosaic of years, which he picked),
  or find a less literal image. Use the stock symbol only if it is turned into something unexpected, never as the
  picture itself.
- **No overlaid measurement as an extra layer** (same poster: the 61-bar minute ruler over the hourglass was "one
  element too many and stops the poster being minimalist and chic"). A ruler, scale, graph or tick row laid over an
  image is a second idea on top of the first. A poster gets the image OR the data graphic, and the headline. If the
  measurement is the idea, it is the whole image (077 1's bars), not an overlay. Ask of every concept: could one
  element go and the idea still read? If so, take it out.
- **Minimal and chic is the aim:** paper, one ink or one flat field, big type, one move. Count the elements before
  sending.
- Also on 077 (Ben): 1A leads the carousel and is the archive image, and the making-of reel is made from another
  colourway of the same concept (1C). A reel can come from a colourway that isn't in the archive; extras.py gives it
  the concept's name, so keep the archived colourway's close-ups (it writes the reel colourway's over them).

### Round 91 (17 Dec 2026): small type sits at the top, bottom or middle of its text box, on a grid line
- **Never float type inside a text box** (Ben, 17 Dec, on the 076 Fly Me to Mexico reel: the box was drawn to the grid
  and the subline sat two thirds of the way down it). Like a real text frame, the type aligns to the very top of its
  box (first cap height on the top edge), the very bottom (last baseline on the bottom edge), or exactly the middle.
  The aligned edge is a grid line: so every subline, label and furniture block puts its first cap height or its last
  baseline ON a grid line (brief grid, doubled grid, or the 32 grid on 32-grid days), never an arbitrary y such as the
  top of a headline word that happens to be nearby (Round 7 made this the rule; now it is checked).
- **How:** `reel.py` (`text_frame()`) draws each text box from the line the type is aligned to (top or bottom) to the
  next grid line on the other side, or centred when the block is truly centred between two lines. A block that is on
  no line gets a box hugging its top and a warning in the render log: fix the poster, then remake the reel. In
  templates, place small type with `block(g, lines, x, gy(r), ...)` (cap on row line r) or `anchor: 'bottom'` on a row
  line, with r a whole or half row (or a 32-grid row on those days).

### Round 90 (17 Dec 2026): every scanned sheet is folded
- **Every scanned poster gets the folded-paper creases** (Ben, 17 Dec, after 076: "add the folded paper effect to all
  of these scanned ones going forwards, it's the same effect we had on ydays poster mind over mould"). The sheet reads
  as folded in four and opened again before it was scanned: a vertical fold on the centre line and a horizontal fold
  across the middle, each a soft ridge (light on one side, dark on the other) laid on as luminance so the palette holds.
- **How:** automatic. `crease()` moved from `concepts/075-c1.tpl.js` into `lib.js`, and `scan()` now folds the sheet
  first (`FOLDS`, the 075 lines). Any template that calls `scan()` (type, combined, mix and anything scanned) gets it
  with no change. Pass `scan(g, seed, { creases: [[x0, y0, x1, y1], ...] })` for other folds, or `creases: false` only
  where a fold would cut something that must stay clean, and say why in the concept note.

### Round 89 (16 Dec 2026): in the making-of reel, stepped shapes are built cell by cell
- **A pixelated or stepped shape never appears in one drag** (Ben, 16 Dec, on the 075 Mind Over Mould reel: "you just
  draw a shape and it appears, which looks fake"). Build it the way a designer would: drag out ONE grid cell, pull its
  edge out as far as the row goes, then alt-drag that rectangle down as a copy and pull its edges in or out to the next
  row, and keep duplicating down to make the shape. Every rectangle lands on grid lines (magenta guide when it snaps).
- **How:** automatic in `reel.py` for any `shape-*` snap that is made of two or more axis-aligned rectangles
  (`rect_strips()` + `pixel_shape_step()`): each separate piece is built top to bottom, the first copies at working
  speed and the rest quicker and quicker. A plain rectangle or a curved shape keeps the single drag. Templates need no
  change: snap the stepped shapes as one `shape-*` step as before.

### Round 88 (15 Dec 2026): a fifth colourway, E: black ink on coloured card
- **Most mornings, one paper concept also gets colourway E** (Ben, 15 Dec, on 074 1E Notes of a Feather: "this is
  cool", used in place of 1A in the archive and the carousel). E is colourway D's black-and-white sheet printed in
  black ink on coloured card: the ground is the day's vivid (or another palette colour that holds black type well),
  the type, small type and image ink pure black, any mid greys left as D has them, the highlight kept, and the stock
  `board` so it reads as card. One ink on a coloured sheet, like a one-colour print on a coloured stock.
- **How:** give the concept's colourway A `"card": "<hex>"` (074: `"#4CEBEB"`) and `make.py` adds E from D
  (`card()` in `mono.py`) after D. Pick the concept whose idea is a single dark ink on paper (an engraving, a line
  drawing, a type-led sheet); skip a concept on a colour ground or one whose image needs its own tones. Never set
  `mono` on E (index.html would grey the card). Check the highlight still reads on the card: on 074's turquoise the
  magenta serial number went lilac and faint, so give the hint a tight paper strip or a darker palette hint if it
  matters to the idea.
- In the morning message, call it the card colourway and send it with the others (so most mornings there are
  thirteen posters).

### Round 87 (14 Dec 2026): Ben's type library, set the way its specimens set it
Ben has licensed a library of 109 families: 90 from Pangram Pangram and 19 from Off Type (the OT faces, part of the
Pangram Pangram network). It lives in the private repo nebzoku/daily-poster-fonts and is loaded into the lab by
`python3 lab/private_fonts.py` (lab/fonts-private/, gitignored; `--list` prints every family and style). The point
is more variety in the daily posters.
- **Use it most days.** At least two of the three concepts set their headline in a library face, a different
  family on each concept, and no family that appears in log.md in the last seven days. The brief's pairing is
  still fine for the third concept and for small type. Pick the face for the story and the day's style (on
  described days, match the description's type class from the library as well as the pairing).
- **Look at the specimen before setting it (Ben).** WebFetch the family's page,
  https://pangrampangram.com/products/<family-slug> (Off Type faces: https://off-type.com/products/<slug>), and one or two of its
  fonts-in-use pages linked from it. WebFetch reads the page text, not the specimen images: the weights it marks, the
  sample sentences' case and the pairings are what it gives (test, 14 Dec: nearly every family's samples are sentence case). Note which weights and widths the specimens and examples feature, the case
  they set it in (all caps, sentence case or lowercase), how tight the tracking and leading look, which cut is for
  display and which for text, and what it "pairs well with". Then set the headline that way: those weights, that
  case. For a library face the specimen wins over the general case rules above (Round 1 rules 0 and 3), but one
  headline size, no distortion and optical edges still apply. Use the family's Text cut for sublines and small
  type where it has one, and take a second face from its "pairs well with" list when you need one.
- **Keep notes.** Add what you learn to experiments/claude-posters/type-specimens.md (one entry per family, with
  the date), read it first, and only fetch again for a family that isn't there or whose entry is over three months
  old. The shell can't reach the site: use WebFetch.
- **Licence.** Never commit the font files to this public repo, copy them into site/, or use them on
  dailyposter.design. Rendered posters, close-ups and reels are fine.
- **Credit.** Set the showcase entry's typeUsed, e.g. "Neue Montreal, from Pangram Pangram" or "Jubilee, from
  Off Type", and name the face in log.md. Put "Pangram Pangram" and "Off Type" under Handles to find until Ben
  confirms their handles in scripts/lib/type-handles.mjs.
- If the library can't be cloned, use the brief's pairing and say so in the message to Ben.

### Round 86 (14 Dec 2026): the carousel cover and the making-of reel go to different picks
- **When Ben picks two or more, the carousel is led by a different poster from the reel's** (Ben, 14 Dec, on 073: "lead
  the carousel with concept 3 instead of concept 1, that way the cover images vary and it adds more variety to the
  Instagram page"). His first-listed pick is still his favourite and gets the making-of reel; the carousel's cover is
  his second pick unless he names another, so the grid post and the reel two days later show two different posters.
  In `site/data/showcase.json` the cover goes first (the auto-poster takes the issue's first entry as the cover), then
  the favourite, then the rest in his order; make the reel with `extras.py <issue> <favourite> --video`. With one pick,
  the same poster does both. The morning message suggests a cover-and-reel split alongside the pick.
- First run: 073 (3A A House Learns to Fly leads the 15 Dec carousel; the reel is 1C Six Hundred Balloons Lift a Home's).

### Round 85 (14 Dec 2026): every subline must make sense on its own; photocopies snap edges first
- **A subline that leans on another gets the one before it** (Ben on 073 2 and 3: "sometimes the subline needs more
  context ... the subline we use on c2 probably needs another qualifying subline to make sense of the story"). 073 2
  carried only the brief's third subline ("Organisers staged the flight to chase two world records...") and 073 3 only
  the second ("The Riverside County stunt recreated..."): both assume the reader already knows a house flew. Before
  setting, read the chosen subline cold, as someone who hasn't seen the brief: if it says "the stunt", "the flight",
  "it", "they" or otherwise points back, or doesn't say what happened, set the brief's earlier subline (usually the
  first, the what-happened line) beside it as Round 43 does, the two blocks in the brief's order, same line count,
  same first cap line. Make room by moving the furniture to a clean corner (073 2: bottom left in the paper strip;
  073 3: top left on a flat sky cell). This makes Round 43 a check on every concept, not an exception.
- **A drawing turned into a photocopy is snapped to its own colours first** (Ben on 073 2, the armchair: "the edges
  and lines of armchair specifically" rendered weirdly). Mapping the scamp's luminance straight to tones put the soft
  pixels between a black outline and a mid fill (the red chair) into a pale in-between tone, so the outline printed
  broken and fringed. Snap every pixel to the nearest palette colour, then map that colour's lightness to the tones
  (`copy()` in `concepts/073-c2.tpl.js`).

### Round 84 (14 Dec 2026): the digest's three moves, each once a week, only where they fit
- **No digest move every morning.** Ben, 14 Dec: "It should only do the rule if it makes sense to, not force it every
  time. But it should do each move at least once across the whole week and say when." This replaces the "every morning"
  part of the Inspiration digest rule. Borrow a digest move only when it suits the day's story, style and images.
- **Each "Try this week" move runs at least once in the digest's week** (Monday to Sunday, the ISO week in the digest's
  name). Before designing, check `log.md` for which of this week's three moves have already run. Pick an untried one
  if it fits today. By Friday, any move still untried gets priority on a day where it can work. If a move truly can't
  fit any day left in the week, say so in the message and in `log.md` rather than forcing it.
- **Say when.** On a day a move runs, the concept note, `log.md` and the morning message name it ("Try this week 2,
  the technical sheet: concept 2"). Each day's `log.md` line also says which of the three are still untried. The
  week's last poster run lists all three with the date each ran.
- Other moves from the digest (outside "Try this week") stay optional, used whenever they fit.

### Round 83 (13 Dec 2026): paper is the default ground; a fourth colourway in black and white; greyscale January
Ben, 13 Dec, after the off-white tests and a look through @grapharchive's grid (about eight in ten posters there are
on white, off-white, cream or pale grey paper, colour coming as one ink or one flat block): "I do sometimes wonder if
always having a coloured background and computer type makes our design feel less cool. But I do like the spectrum."
- **Paper is the default ground.** White, off-white or a pale grey paper, the type in black or the day's dark, the day's
  colour as ONE ink or ONE flat field, the highlight as the single hint. At least two of the three concepts every
  morning are on paper; a full colour ground on at most one. This replaces rule 7's dark ground / bright middle / light
  type default (keep that for the one colour-ground concept) and strengthens Round 42.
- **Every concept gets a fourth colourway, D: black and white with a hint of colour.** Off-white paper, black and
  greys, the day's highlight kept as the one spot of colour; any photo or render in it goes grey. `make.py` adds it to
  every concept automatically (`mono.py`: each colour to the grey of its lightness, a dark-ground colourway turned over
  onto paper, weak type pushed to near-black, foils to screen) and writes it back to the colourways file; give A
  `"noD": true` only if a concept truly can't work without colour, and say why. Look at D like the others: if the grey
  version loses the idea, set D's colours by hand in the colourways file.
- **Greyscale January (6 to 31 January 2027):** after the Twelve Posters of Christmas end on 5 January, every colourway
  of every concept is black and white with the hint of colour, A to D on different papers (off-white, white, pale grey,
  off-white). `make.py` does it from the brief's date; design for it from the start (two-tone thresholds in black, grey
  as the mid tone, the highlight on one element). The brief's colour still decides the hint and the colourways' order.

### Round 82 (13 Dec 2026): the 32 x 32 grid for described and moodboard-led concepts
- **Described days work on the 32 x 32 grid** (Ben, 13 Dec: "more flexibility and more experimental results"). Every
  concept on a described day places its type, images, rules and small type on the fine grid (`g32()`, `GX32`, `GY32` in
  `lib.js`: each brief-grid cell split 4 x 4), so a borrowed layout can sit off the eight-column rhythm (a narrow strip,
  an off-centre ring, a third-and-two-thirds split) while still landing on lines. The brief grid stays the outer frame
  (margins), and sizes stay multiples of 8.
- **So does any concept led by the weekly moodboard** (the inspiration digest: a concept borrowing one of its named
  moves, Round 84). That concept is laid out on the 32 grid too, on any style day, and its
  template carries the line `// grid: 32` so the making-of reel shows the fine guides and snaps text boxes to them
  (`reel.py`, automatic on grid 32 and described days).
- Grid 32 days keep their own moves (Round 67); this is the grid, not the tiled style.

### Round 81 (13 Dec 2026): the photograph as shot only now and then; learn from what went out; descriptions from Ben
- **The photograph as shot is an occasional move, not a fixture** (Ben, 13 Dec: "only do that every now and then
  rather than one concept every time"). This replaces Round 77's "on most days". Use it when a brief photo is
  exceptional and can carry the story on its own, and no photo-as-shot concept has run in the last week (check log.md);
  roughly once a week at most. Round 77's how-to (photoPrint, matte and riso in turn, never flat) still holds, and so
  does Round 79's (no enlarged, pixelated photo).
- **Lean into what has been posted recently, and keep it varied** (Ben, 13 Dec). Before designing, look at the posters
  that have actually gone out lately: the newest dozen entries in `site/data/showcase.json` (open the images in
  `site/showcase/`). They are Ben's picks, so they show what he wants more of: take the qualities he keeps choosing
  (strong type-led ideas, one clear image move, paper grounds, clean two-colour thresholds), and make sure today's
  three concepts don't repeat their arrangement, treatment, image use, colour structure, finish or stock, or each
  other's. Always within the eight approved styles (Round 69). Say in log.md which recent posts you checked against.
- **Described days run on descriptions Ben sends** (Ben, 13 Dec: the job can't read @grapharchive). Ben shares
  @grapharchive posts or captions by hand; each is saved to `inspiration/described/descriptions.json` as OUR paraphrase
  of the layout (never the caption or image itself, Round 66), with `"source": "ben"`. On the morning before a
  described day, if fewer than three unused descriptions are left, ask Ben in that morning's message to send some.
- **A description's typeface class is part of the move** (Ben, 13 Dec: "the styles only work with the specific types of
  fonts that they're using most of the time"). Every description records its type in a `type` field (serif, sans,
  mono, condensed, extended, italic, display, weight, case). On a described day, pair descriptions with the brief's
  faces: choose the unused descriptions whose type class matches the day's display or text face (a typewriter-mono
  layout on a mono day, a big italic-serif layout on a serif day), in their listed order among those that match, and
  set them in the matching face of the brief's pairing. Only if fewer than three match, take the nearest class and say
  in the concept note and the message what was swapped.

### Round 80 (13 Dec 2026): making-of reels open on the empty artboard
- **Every making-of reel starts from the empty artboard and reveals the finished poster at the end** (Ben, 13 Dec, after
  the two-week trial, reels 055 to 068 alternating day by day; views read from the app the same morning, saved in
  `instagram/reel-trial.json`): artboard-first had a median of 1,359 views against 632 for finished-first (means 1,280
  and 617), and won six of the seven day-by-day pairs; likes agreed (median 27 against 18). `reel.py` builds
  artboard-first by default; `REVEAL=1` (finished-first) is now only for a deliberate exception. The trial is closed.
- **Next test: the node graph, with and without** (Ben, 13 Dec: illustrated reels seem to do worse, perhaps because the
  workflow graph says the illustrations are machine-made). Over the next ten making-of reels whose poster comes from a
  scamp, `extras.py` alternates graph / no-graph (`GRAPH=0` in `reel.py`) and records each in
  `instagram/graph-trial.json`. So that combined and mix posters count, any template built from a scamp puts the scamp's
  path in its colourway (`scamp`) and snaps `place-illustration` when it lands on the sheet. When the tenth is posted,
  compare the views and tell Ben.

### Round 79 (13 Dec 2026): a centred subject is centred on the sheet; an enlarged photo must not read as pixels
Ben on No. 072 (picked 2C, A Fir Built Atom by Atom):
- **A subject framed by centred type sits on the sheet's centre line** (072 1, The smallest / tree twinkles: "would work
  better if you'd centred the tree horizontally"). The fir's trunk and tip sat at 0.54 of the photo's width, about 40
  px right of the centred headline. Measure the subject's axis (the trunk, the tip, the silhouette's middle row by row)
  and crop or zoom so it lands on W / 2 whenever the type is centred round it (Round 59 the other way round: the image
  follows the type too).
- **A photograph must never look pixelated** (same poster, the photo printed as shot: "looks kind of pixelated to me,
  might be print technique"). Two causes, both fixed: the brief's Unsplash design copies were only 1600 px wide (the
  brief's src asks for w=1600), so a full-bleed poster enlarged them; and the riso photo print added strong per-pixel
  grain and a 2 px plate offset on top. Now `scripts/media.mjs` asks Unsplash for the design copy at 2160 px; when a
  photo still has to be enlarged, do it once, properly (a 0.6 px blur to clear the JPEG blocks, Lanczos to the poster's
  pixel size, a light unsharp: `concepts/072-c1-photo.jpg`) and keep the photo print gentle (`photoPrint` C.grain 6,
  C.mis 1). Check every photo poster at 1:1 and at phone size for blockiness before sending.
- **Straighten the subject, not just centre it** (Ben on the re-set 1A: "rotate it so the trunk of the tree is going
  vertically upwards, directly aligned to the central grid line ... at the moment it's veering off slightly"). A tree,
  tower, figure or anything with an axis is levelled so the axis is truly vertical (or horizontal) and runs ON the grid
  line it's centred on, tip to base: measure it at several heights and rotate the photo (072: 0.94 degrees about the
  trunk), then crop. Centring the middle of a leaning subject still looks off.
- **Concept 3 "looked like a clunky AI illustration ... trying to do too many things at once"** (the 1854 microscope
  photograph thresholded inside a circle, a highlight speck on the stage, all three headlines in a centred stack under
  it). What was wrong, as rules:
  - **Thresholds are TWO colours: the ground and one ink.** A third tone was used once for type legibility and has crept
    into everything since; it looks muddier and more "generated". Default to the background colour plus one ink. A
    third colour only when a specific job needs it (legibility of type over the image, Round 50's masks), and say why in
    the concept note.
  - **Crop to a circle only when the subject is round** (the 067 coin: the circle tidied its edge). A circle round a
    photo of something else reads as a vignette or a halo (072 3 read as "an angelic Christmas wreath").
  - **Repeated or stacked headlines go staggered across the grid or stretched over the height** (068's horse,
    stretchStack, repeatBlock, Round 41's column steps), never a small centred stack at the foot.
  - **Don't open a set of headlines with a borrowed lyric or verse unless the others answer it.** "O molecular Christmas
    tree" reads like a carol; the two brief headlines after it weren't lines of the same song, so the stack felt
    strange. A borrowed-and-twisted headline (Round 50) stands on its own; in an editorial set of three, either all
    three play the same source or none does.
  - One idea per poster (Round 65): the photo, the circle, the speck and the three-line stack were four ideas.
  - **A letterform that carries the idea is the clearest thing on the sheet** (Ben, later the same day, on the O that
    the photo's dark vignette made inside the circle, matching "O molecular"): "quite smart conceptually", but the
    composition was so busy the O was hard to spot. If the letter matters, make it big, clean and obvious, with its
    counter unmistakable, and give it at most one other element: the O plus the wreath, OR the wreath as the O and one
    subject in the counter (the woman at her microscope), never all three. A texture masked into the letter is zoomed in
    so it reads as the letter's surface (the fronds as texture filling the O), not as a picture laid over it and
    competing with the shape. Note: on 072 the O was half an accident of the photo's vignette; design it on purpose.

### Round 78 (12 Dec 2026): a turning object keeps one texture all the way round
- **Use the turntable's frames on every frame of a loop, the rest included** (Ben on 071 2B: the lime globe switching
  off and on was fine, "but the texture in the whole of the dial changes too, it would be better if the texture and
  shading was consistent the whole way through"). The first version showed the full-size still render at rest and the
  smaller 24-frame turntable while it turned, so the threshold's grain jumped as it started and stopped. A moving
  poster now draws the object from `spinFrames`-style frames throughout; only the still poster uses the full-size
  render (`window.__STILL` in `concepts/071-c2.tpl.js`).
- **Sharper turntables on moving days** (Ben, 12 Dec: the luminance version "appeared blurry, maybe we didn't have it
  high res enough"): the brief's turntables were 540 px, so an object filling the sheet was enlarged about four
  times. On moving days (Round 69, index 3) `scripts/objects.mjs` now renders them at 1620 px; other days stay at 540
  ("not needed otherwise"). Templates should place spin frames by their own size (`spinFrames()`), never by 540 px
  coordinates as `071-c2` did.
- **A smooth option for 3D renders** (Ben asked to see the render's own luminance without the threshold): `C.smooth`
  maps the render's light and shade through the three inks as a tritone (`tone()`), kept as drawn by `printAll` (`keep`),
  the type still flipping over it. 071 2D is the first.

### Round 77 (12 Dec 2026): a photograph as shot, printed subtly; a standing move, two processes in turn
- **Sometimes use the photograph as it is** (Ben, 12 Dec, asking "why we never use photography as it is?", then on the
  071 test: "the photography version looks amazing"). One concept, on any style day where a brief photo can carry the
  story on its own, runs the photo full bleed in its OWN colours, not thresholded, toned or snapped to the palette: the
  one exception to Round 12's palette rule, and only for the photograph. Everything else on the sheet stays in the day's
  palette: the headline and small type in palette colours (071 4A: pale lilac on the night sky), placed where the
  picture is darkest or calmest (Round 74). The photo's own colour is the focal point, so the lime highlight can be
  left out.
- **But never flat: print it** (Ben: "you can still print photography, right? So we shouldn't just do it flat"). The
  photo goes through `photoPrint(src, fx, C)` in `lib.js` (subtly: it must still read as a photograph from across
  the room), and the sheet gets a real stock. Ben chose two from ten trials (071, `concepts/071-c4-photo-prints.json`;
  `deliver/071/photo-prints/`), to be used IN TURN, one then the other, logged in `log.md`:
  - **matte**: `photoFx: 'matte'` (blacks lifted a touch, colour a little flatter, fine grain), headline `stamp`,
    stock `rough` (071 4A, the first one, 12 Dec);
  - **riso**: `photoFx: 'riso'`, `mis: 2` (the plates a pixel or two out of register, grainy, blacks lifted), headline
    `riso`, stock `uncoated` (next time).
  Trials that failed: colour foil over the photo read as silver; the heavier riso and machine-riso inks greyed the
  headline over a dark sky; a coarse halftone (`photoFx: 'halftone'`, `cell: 12`) stopped reading as a photograph. A
  fine halftone (`cell: 7`, screen, smooth) and the colour photocopy (`'copy'` on photocopy) were good and can be
  tried later.
- Still a moving poster rule (Round 60): a photo in a moving poster holds still or moves only as a rigid piece.
- Worked example: `concepts/071-c4.tpl.js` (Make a wish / on Gemini, design-03, the man with a head torch).

### Round 76 (11 Dec 2026): a thick foil goes on a thick sheet
- **Foils and raised varnishes are always printed on heavy board** (Ben, 11 Dec, on 069 2A A Room With a Past, a domed
  colour foil on smooth stock: "this thick type of print would only ever be printed on a super thick bit of paper that
  can support it, so we should always pair these together"). A new stock, `board`: a thick, toothy cotton board (the
  rough paper's fibres at full roughness plus a coarse felt tooth). Every finish in `FOIL_OVERRIDE` (foil, foil-emboss,
  foil-debossed, foil-mirror, foil-flat, foil-colour, foil-satin, varnish-raised) goes on `board` (or `rough`); `stock()`
  swaps any other stock for board on its own and logs it. Pick `board` for those finishes yourself, and log it.
- The foil still overrides the paper inside its letters (Round 38): smooth sheen on the foil, the board's tooth around it.

### Round 75 (11 Dec 2026): tag the people and places the story names
- **Every caption tags who and where the story is about, not only the source** (Ben, 11 Dec: he added Sonia Solicari
  and the Museum of the Home to the 069 carousel by hand, "if the articles ever mention a person or place that's likely
  to have an Instagram handle"). The brief writer lists them in `story.mentions` (artists, museums, venues, prizes,
  festivals, companies; never private individuals, politicians or anyone in a sensitive story); the grid, brief and
  making-of captions add "With @a and @b" under the Source line (`scripts/lib/mention-handles.mjs`, `withLine`).
- **Only checked handles go in** (as Round 64): a name without one is left out of the caption, and the morning message
  lists it under "Handles to find" with the source and type names. When Ben sends handles, add them to
  `MENTION_HANDLES` and commit. By-hand captions (reels, moving posters) carry the same line.

### Round 74 (11 Dec 2026): full bleed, the image worked into the object, no weak half-headline, small type that breathes
Ben on No. 070's first set ("I don't really like any of today's posters"):
- **Full bleed beats a band** (070 1, An Hour of Headlights: "better with the visuals full bled rather than contained to a
  rectangle in the middle"). When the photo is the poster's picture, run it edge to edge and put the type where the
  picture is darkest or calmest (070 1: the motorway cropped so the dark moor holds the headline on the top margin and the
  small type on the bottom margin), rather than holding it in a strip with flat colour above and below.
- **Work the image INTO an object, never box it inside part of it** (070 2, Ode to the M62: the road photo held in the
  microphone's capsule "looks clumsy and forced"). Mask the photo through the whole object and mix it with the object's
  own surface (the 3D render's luminance and the photo's, `C.mix`, cut into the inks together), so it reads as ONE
  textured thing and the reader has to work a little to find the second image in it. Pick a photo whose lines echo the
  object (horizontal light trails along the grille's ribs).
- **A two-size headline: the smaller part is never weak** (same poster: "ode to the at the top feels kind of weak compared
  to the huge M62"). In the one-word-giant arrangement, the rest of the headline still runs edge to edge on its own line.
- **Small type must breathe; no junior strips** (070 3, the list rows: "the leading is too tight and the space above and
  below them is huge which just makes the whole design look a bit junior"). Never set small type at 0.9 leading inside a
  band many times its height: either the fill is tight to the type (Round 68), or the small type sits on clear ground.
  Multi-line small type on strips gets about 1.15 leading so each line has its own strip with a hair between.
- **A central object is centred on the format and overlaps the type on purpose, or not at all** (Ben on 070 2's second
  version: the microphone sat high and just touched M62, which "doesn't feel purposeful"). Either it stays clear of
  both headlines, or it goes big (margin to margin) and the headline runs THROUGH it as a difference: letters flip to
  the paper over its inks and to the dark over its pale (`C.micLayout: 'full'` in `concepts/070-c2.tpl.js`), so type
  and object read as one textured composition, not pieces plonked on each other.
- **Small type between two headlines of different weights sits in the middle of the space between them**, not on the
  sheet's centre line (Ben, same poster: with a heavy giant word at the foot, the sheet's centre left a big gap below
  it). This refines Round 65 for unequal top and bottom type.
- **Small type on a busy ground gets its strips in every colourway** (Ben on 070 1B: "need a box behind it like 1A");
  the busy test can miss a ground where the colours are close in tone, so set the fill once a concept uses it.
- Toolkit: `printHead` falls back to the finish's own ink when it is given NaN (inkSafe gives no ink for copy, crisp and
  bleed), which had printed 070 3's headline invisible.

### Round 73 (10 Dec 2026): credit and tag the designers of Google faces too, and Google Fonts
- **Every Type line names who drew each face, Google faces included** (Ben, 10 Dec: a designer we tagged reshared a
  poster, so tagging helps engagement). The credits come from Google Fonts' own metadata
  (`scripts/lib/type-designers.mjs`, `designerOf()`; at most three names, then "and others"), and the line ends
  "from @googlefonts" (Ben sent the account, 10 Dec): "Type: Fraunces (Undercase Type, Phaedra Charles, Flavia
  Zimbardi) and Manrope (Mikhail Sharanda), from @googlefonts". A libre headline face keeps its designer and foundry,
  and its Google text face reads "(designer, @googlefonts)". `post.mjs` builds it (`typeLine`); by-hand reel captions
  use the same wording.
- **Handles get added as Ben checks them** (`type-handles.mjs`): a name with a checked handle becomes an @ in every
  caption automatically; one without stays plain text. Each morning's "Handles to find" lists the designers in the
  next day's captions who still have none.

### Round 72 (10 Dec 2026): in the reel, many images go in one at a time, each with its own label
- **Place repeated images one by one, the way a designer would** (Ben on the 069 1B reel, the contact sheet: "you
  wouldn't just already have the images perfectly sized and drag them in ... you would drag them in one at a time,
  align them to the grid, then you would individually put the numbers underneath each of them"). Each photo is
  dropped in too big, sized down into its cell by a corner handle and dragged onto the grid (magenta guides as it
  lands), then its number is set in its OWN text box under it, before the next photo. Never a whole set of images
  arriving together, and never a column of labels in one text box: every separate piece of text is its own box
  (the furniture and the subline beside it too).
- **It can move fast**: the first one at working speed, then each repeat quicker, like a sped-up recording, so the
  reel still stays under 30 seconds (`PACE` in `reel.py`; REEL_SPEED 0.66 for 069).
- In the template: snap `place-cell-NN` (the sheet with photos 1..N and labels 1..N-1) then `text-label-NN` per cell
  (`concepts/069-c1.tpl.js`); `reel.py` runs `fit_step` for `place-cell-*`. On grid 32 days the reel shows the 32 x 32
  grid as fainter guides and snaps text boxes to it (automatic from the issue number, or GRID32=1).

### Round 71 (10 Dec 2026): sliding-puzzle tiles move pieces of the type too
- **In a tiled (grid 32) layout, let a few tiles over the headline sit the wrong way** (Ben on 069 2A, A Room With a
  Past: "some of the parts of type are moved and rotated ... in a few of the boxes, that looked cool"). Three to five
  tiles over letters are swapped with a neighbour, turned round (180) or flipped inside their own box, never scaled,
  so the words read as a half-solved puzzle. Every word must still read: check none of the moves turns a letter into
  another one (069: P's turned top made PAST read FAST, so that tile was left alone). `C.swaps` and `C.ops`
  ([col, row, w, 'rot180' | 'flipX' | 'flipY'] on the 32 grid) in `concepts/069-c2.tpl.js`.
- **Stray fragments balance an empty middle** (Ben, same poster: "some type fragments in some of the rectangles, just
  one or two to fill the space"). Where the tiles leave a big open patch away from the words, one or two of its tiles
  carry a bold piece of a letter from elsewhere in the headline (a curve of an O, a diagonal of an M), turned or
  flipped so it reads as a stray piece, not a letter (`C.extra`: [dst tile, source tile, op]). One or two, no more.

### Round 70 (9 Dec 2026): a repeated headline block is duplicated as a block in the making-of reel
- **Duplicate the whole block, then the copy** (Ben, 9 Dec, on the 068 3B reel, The Chemistry of Stamina set three
  times): "any sane designer would just duplicate both of the top lines of copy at once and drag them down to make
  headline 2, then duplicate headline 2 and move down again to make headline 3." So in the reel the first block is set
  as usual (first line typed, tightened and placed, the other lines alt-dragged copies retyped), then every later block
  is ONE alt-drag of the whole block above it, both lines selected together, with no retyping. `reel.py` finds the
  repeat from the line snaps themselves (lines i and i-B the same letters, each block moved by one amount), so any
  template that repeats its headline block (`repeatBlock` or its own loop) gets this with no extra markers.

### Round 69 (8 Dec 2026): an eight-style cycle, the illustrated days spread out, and a mix day
- **Eight styles, in this order, from No. 068** (Ben, 8 Dec: the illustrated and combined days sat back to back, two
  illustration days running; "I don't mind a slower pace, it keeps the page more interesting"):
  style = ORDER[(issue - 68) % 8], ORDER = [type and scanned paper, grid 32, illustrated, moving, described, combined,
  classic, mix]. So 068 type, 069 grid 32, 070 illustrated, 071 moving, 072 described, 073 combined, 074 classic,
  075 mix, 076 type again. The days that can carry an illustration (illustrated, combined, mix) are never next to each
  other. This replaces the day numbers in Rounds 36, 66 and 67: name the style, not a number, in messages and log.md.
- **The mix day** is a wildcard, not the combined style: each concept takes moves from two or three of the other seven
  styles (grid 32 tiles on a scanned sheet; a described layout with an illustration; a classic threshold that also
  moves, and so on), a different pairing on each concept and never a pairing already used on an earlier mix day
  (log.md records the pairings). A concept that borrows from the moving style gets its .motion.tpl.js too. What works
  can feed back into the styles it came from. The combined style stays its own slow, steered direction (Round 31).

### Round 68 (8 Dec 2026): when to put a fill behind type, how tight; repeating the headline block
From Ben's three references (an outlined serif over a busy yellow collage, "schau" boxed over a busy duotone, stacked
grotesque lines in grey boxes over a busy grid) and his notes on the first take.
- **A fill only where the type needs it.** Big type carries itself by scale: no fill behind a headline that fills the
  sheet's width at display size over a moderately busy ground (Ben: "I don't think you need to do it when the type is
  that big"). Use a fill when the ground behind the line is busy (`busyBehind(canvas, rect)` above about 0.2) AND the
  type is medium or small (a line under about an eighth of the sheet's height), or, at any size, when the ground is a
  dense collage of high-contrast pieces. Small type on a busy ground always gets one (a tight strip per line).
- **Tight to the type.** Box: from just above the line's ink top to just under its baseline, sides about 0.1 em out,
  descenders allowed to poke below; one box per line, each as wide as its own line (stacked boxes step). Keyline: a
  rounded outline about 0.06 em off the letters, merged into one shape per word. Never a loose panel or a box snapped
  out to the grid (the first take's boxes were too loose). `typeFill(head, R, { mode, lines })`.
- **The fill is quiet**: a pale grey or a tint close to the paper (the palette's grey taken well towards white), not
  the vivid or the highlight; the type sits on it in the ink.
- **Repeating the headline means the whole block, two or three times** (Ben: the Radioactive Man reference), not a
  texture of many small rows: the same block at one size, evenly spaced from the top margin to the bottom margin, each
  with a thin info row (the furniture on one line) just above it, often with the tight boxes. `repeatBlock(dst, lines,
  sides, { n: 3 })`. The small repeated-row texture is retired (too much leading, and Jost's caps looked dated:
  no Futura-like geometric caps).

### Round 67 (8 Dec 2026): style 7, the 32 x 32 grid; highlight fills behind type; small repeated headlines
- **A seventh style in the rotation** (Ben, 8 Dec, after the first tests: "love all of these"): **grid 32**, tiled and
  mosaic layouts on a 32 x 32 grid (every brief-grid cell split 4 x 4: `g32(c, r, w, h)`, `GX32`, `GY32` in `lib.js`).
  Moves from Ben's references (`style7-refs.md`; the screenshots kept encrypted): sliding-puzzle tiles cutting the type,
  a contact sheet of many image cells with one bright traced line over it, a stepped pixel mosaic growing through the
  headline, repeated type bands on a technical grid, outlined type with tiny numbered tags. Worked examples:
  `lab/concepts/t7g-c1..c5.tpl.js`. The rotation is now seven days from No. 068: day = `(issue - 67) % 7 + 1`
  (1 classic, 2 type and scanned paper, 3 moving, 4 illustrated, 5 combined, 6 described, 7 grid 32), so 072 is the
  first day 6 and 073 the first day 7.
- Highlight fills and repeated headlines: see Round 68 (Ben corrected the first take the same day).

### Round 66 (8 Dec 2026): style 6, described posters (on trial)
- **A sixth style in the rotation, on trial** (Ben, 8 Dec): **described**. Each concept starts from a written description
  of someone else's poster (@grapharchive's captions describe posters in words) and reinterprets it for the day's brief:
  the description gives the layout moves, the brief gives everything else (headlines, palette, faces, images, story).
  From No. 068 the rotation is seven days (Round 67): day = `(issue - 67) % 7 + 1`, so 068 is day 2 and 072 the
  first day 6.
- **The descriptions come in by themselves**: `scripts/described.mjs` (the Described posters workflow, started each
  morning after the brief) reads @grapharchive's new captions through business discovery and saves OUR paraphrase of
  each layout (never the caption itself, never the poster) to `inspiration/described/descriptions.json`. On day 6 take
  the three newest unused, one per concept, and mark them `"used": "<issue>-cN"`. If none are left (or the account
  can't be read, see `status.md`), say so and ask Ben for some.
- **Reinterpret, don't recreate** (Ben on the 062 test, the giant O with italic text down the side: "too much like a copy
  of the original"). Borrow one or two moves from a description, never its whole composition: change the scale, the
  position, the image or the type's role so it doesn't read as a remake of a poster people may know. Write in the
  concept note which moves were taken and what was changed.
- **Look for the clear space for the small type** (Ben on the 066 test, Salons / rise / from / ruin): the furniture and
  subline stacked (furniture over subline) in the plainest open area the layout leaves, beside a word rather than in a
  leftover middle: there, to the left of "rise", centred on its band.
- **Lines that run round type keep one gap** (same test): an outline that bends round words leaves the same space
  between each of its runs, every band one height round its baseline, never growing and shrinking with the letters.

### Round 65 (8 Dec 2026): small type centred with a centred image; tight leading in the editorial stack; data type at text size
- **Centred focal image, centred small type vertically too** (Ben on 067 3C): the furniture and subline beside a centred
  object sit with their middle on the sheet's centre line, not on an arbitrary row line.
- **Editorial headline stacks are tight** (Ben on 067 2A): all three headlines at one size still interlock closely
  (one leading, about 0.84 of the size for a sans in sentence case, checked so no ascender meets a descender).
- **Type that is part of a graphic (a calendar, a table, a data field) is set at the small-type size** (Ben on 067 1A):
  the same size and weight as the subline, and its labels (weekday letters) on the same pitch and columns as the data
  they head, so they line up.

### Round 65 (8 Dec 2026): write the composition first, as one paragraph
- **Before designing each concept, write its composition as one plain descriptive paragraph** (Ben, 8 Dec, on the
  three test posters built from @grapharchive's written descriptions: "super nice, weirdly better than the others").
  Write it the way a sharp caption describes a finished poster: where the type sits and how big, what the one large
  element is, how much stays open, the colours, the small-type zones, and the rhythm (e.g. "Large thin serif words
  occupy the narrow spaces along alternating sides ... a continuous fine outline bends around them ... the centre
  left open"). Five to seven sentences, concrete, no rules language. Then build to that paragraph, and let the day's
  story supply the content (the queue line, the 복, the greeting), not more layers.
- **One idea, few parts.** If the paragraph needs more than one big element plus the type and the small type, cut
  until it doesn't. No collage of treatments unless the paragraph is about the collage. The rules still apply to the
  execution; they are checks, not the starting point.
- The paragraph goes into the concept note (a "Composition:" line) and, in a sentence, into the message to Ben.
  Worked examples: `concepts/t067g-c1..c3.tpl.js` (the three reinterpreted descriptions).

### Round 64 (7 Dec 2026): tag the type designers and foundries
- **And the news source** (Ben, 8 Dec): every caption with a source line (grid posts, brief posts, making-of and moving
  reels) has "Source: @handle" (`scripts/lib/source-handles.mjs`, `tagSource()`), the name as plain text until Ben has
  checked the handle. Each morning message lists the names in the next captions that still have no handle, so Ben can
  find them.
- **@ the designers and foundries in every caption's Type line** (Ben, 7 Dec: so they might reshare): the grid posts,
  the brief post and the making-of and moving-poster reels, by-hand captions included. Handles live in
  `scripts/lib/type-handles.mjs` (`TYPE_HANDLES`, keyed by the name as credited); `post.mjs` swaps each known name for
  its @handle. Only add a handle that has been checked on the account itself; a name without one stays plain text.

### Round 64 (8 Dec 2026): Nano Banana 3 against 2.1, side by side on 070
- **Test the new image model on the next illustrated day** (Ben, 8 Dec: "Nano Banana 3 is out, maybe we should test on
  our next illustration run and see if outputs improve"; he chose a side-by-side test). On No. 070 (11 Dec) the machine
  draws the day's four scamps with Nano Banana 2.1 as usual (`scamps/2026-12-11/`), then the SAME four scene prompts,
  with the same date-seeded style references, with Nano Banana 3 (`gemini-nano-banana-3`) into `scamps/2026-12-11/nb3/`
  (`requests/illo-compare.txt`, `ILLO_SCENES_FROM` in `scripts/illo-gen.mjs`).
- **The 070 morning run:** pull until both sets are in (up to 40 minutes, as for the scamps), look at all eight, and
  send Ben a side-by-side sheet (scamp N from 2.1 beside scamp N from 3), judged on the things he has asked for: line,
  flat colour and hatching true to style A, bold perspective, hands and limbs (the limb checker's result for each),
  faces with character, the plain zone left clean for the type, the highlight on one element. Build the three concepts
  from whichever scamp is strongest per scene (`SCAMPS_SUB=nb3` for a Nano Banana 3 one) and say which model each came
  from. Ben decides whether 3 becomes the default (`GEMINI_IMAGE_MODEL`); until he does, 2.1 stays.

### Round 63 (6 Dec 2026): the subject in front of the headline, for depth
- **Let the subject stand in front of the type** (Ben on 065 7A: "the goat needs to be cut out and isolated over the
  word, so its horns and head are poking over the top of the word; this should add some depth"). Set the headline
  larger, move the drawing so the subject's head rises into the last line, cut the subject out and leave the letters
  unprinted where it stands. The word must still read (the hidden letters are the ones the eye fills in: the middle of a
  long word, never its first or last letters), and keep at least the top half of every covered letter showing (Ben, 065
  7A: the first cut hid most of the E). Do the cut before any calming or legibility pass round the letters, so no
  ghost of the hidden letters is left on the subject. Trace the cut-out from the drawing's own ink outline (flood the
  sky up to the outline with the pen-lift gaps closed), never a soft or colour-based guess. Check it at full size (the
  K=1 preview shows a false ring round the cut).
- **Straight stems facing each other need more room than the setter gives** (065 7A: H–M and M–E in Epilogue Black at
  2.6 px ran together in machine-riso). Open stem-to-stem pairs and tighten the rest so the line keeps its measure.

### Round 62 (6 Dec 2026): judge spacing from a distance; one leading for a stack
- **A word that reads looser gets tightened on its own; the rest stay as they were** (Ben on 065 5A: Angus looked less
  tight than Soft / gold / from). Sprat's A, n and g end in hairline serifs: they meet at the pixel level while the stems
  stay far apart, so the measured gap says "touching" and the eye says "gap". The fix is optical: Angus alone got its own
  tighter tracking and hard pair kerns (A–n, n–g, g–u, u–s), letting the hairline serif tips meet, until its stems sat as
  close as the other words'. First tries that failed: one tighter tracking for every word plus Medium weight (made
  Soft / gold / from too tight and Angus still looked proportionally looser). Never retune the whole headline to fix one
  word. Judge every word against the others at poster size (from a distance), not only pair gaps at 1:1. In the
  illustrated template: `C.perWord` ({ word: { gap, minGap, kern } }).
- **One leading for a stacked headline** (Ben, same poster: the gap between gold and from looked bigger than the rest).
  Interlocking each pair separately (`pinInterlock`) gives every gap its own pitch. Set every baseline the same pitch
  apart, the largest any pair needs not to touch (`C.evenLead` in the illustrated template). Check it on every stack.
- **Or split the stack into phrases** (Ben's fix for 065 5A, chosen over the even stack): two stepped pairs read as the
  phrases people should hear (Soft gold / from Angus), the second pair placed where the plain field is widest, the
  second word of each pair stepped in (half a column fitted there), larger type, tight leading inside each pair and the
  big break between the phrases; the small type in a clean corner (`C.pairs`, `C.step`, `C.pairRow`, `C.smallBL`). Measure
  the plain field's width row by row before choosing the size and step.

### Round 61 (5 Dec 2026): no carousel on a moving day
- **On moving days (style day 3) the moving poster is the day's only grid post** (Ben, 5 Dec: "we don't usually do a
  carousel with moving posters"). Ben posts it by hand as a Reel in the 13:00 slot; every other pick goes into the
  archive with `"archiveOnly": true` in showcase.json, so the auto-poster sends nothing that day. This overrides the
  daily task's "one grid post (favourite as cover, other picks as slides)" on day 3.
- The moving poster and the making-of reel can be different picks, so the two reels aren't repetitive (064: 2A moved,
  1B got the making-of).

### Round 60 (5 Dec 2026): motion tells the headline; real moving image; baselines on the grid
Ben on 064's reworked loops ("looking better") and 2A:
- **The movement acts out the headline.** Find the verb in the headline and make the move do it: PRESSURE made this
  star = the leading closes in presses, notch by notch, until the lines are tighter than solid and press into each
  other (overlaps flipping colour), and it lingers there under strain for over a second before opening. Give the
  story's peak the longest hold after the rest; a squeeze that opens straight away tells nothing.
- **Use moving image, never fake movement in a still photo.** Zooming, rotating, re-thresholding or slipping the plates
  of a still photo "just looks weird" (064 1B's crystal). The moving image is real: the brief's 3D turntables
  (`spinFrames`), or stock footage (Pexels videos; not reachable from the poster sandbox, so it has to be fetched by the
  brief's media pipeline like the Unsplash design copies). A still photo in a moving poster holds still or moves only
  as a rigid piece (a lot sliding, a card lifting); type, drawn marks, rules and the 3D objects do the moving.
- **Descenders stay on the bottom margin** (Ben, 5 Dec, 064 2A, after trying the last baseline on a grid line and then
  on the margin with the g cut off: "the headline looked better as you originally had it"). Round 8 holds: the last
  line's ink, descenders included, sits on the bottom margin. Tighter tracking than the setter's default where the face
  allows (064 2A, Crimson Text Bold: gap 5, minGap 3), checked at 1:1.
- **Pieces can fly far, in depth, and difference with the type** (Ben, 5 Dec, on 064 2A): the cut lots burst out to
  far-flung places, bleeding off the sheet's edges, some scaling up towards us and some down away (z movement, nearest
  drawn on top), still drifting in depth while out. Where a moving piece crosses the still headline or small type, the
  type flips to the paper colour, and where two pieces overlap they cancel to the paper: a difference look kept inside
  the palette. On the way back they land exactly home with no overshoot or wobble (Ben: it looked untidy); save
  overshoot for things that spring, not for pieces fitting back together. Any line or mark that belongs to the pieces
  (the hairline cuts between lots) travels with them and is there on every frame, never drawn only at rest: one that
  blinks in a frame late reads as a glitch (Ben, 5 Dec).
- **The type doesn't have to move.** If the image carries the motion (064 2A's lots parting), the headline holds
  still (Ben, 5 Dec: "it doesn't need it"). Move the type only when the move is the story (1B's pressure).
- **Ranged left suits uneven small-type blocks** (Ben): the subline columns are different lengths, which looks
  unbalanced centred and purposeful ranged left. Prefer ranged left when the small-type blocks differ in length.

### Round 59 (5 Dec 2026): motion with more going on; type aligned with the focal point
Ben on 064's three moving versions ("feels a bit basic"): each moved one thing, linearly-ish, while everything else
held. And on 064 2A (A diamond in the rough): a centred image box over a left-ranged headline didn't sit together.
- **Motion: more dynamic, more eased, more movement, things overlapping.** Never one element moving on its own.
  Every loop has a main move plus at least two things that answer it, overlapping in time:
  - **Stagger:** elements join one after another (`stagger()` in `lib.js`), never all on the same frames; the way back
    runs in the reverse order or from the other end.
  - **Accelerate and settle:** `ease.inOutExpo`, `ease.outExpo`, `ease.outBack` (overshoot, then settle), an
    anticipation (`inBack`: a small pull the other way before it goes). Never linear, and smoothstep only for slow
    drifts. A spring past the rest and back reads as a thing clicking into place.
  - **Things react to each other** (Bolder's Huma film, Brands in Motion): what is pushed through bends (lines bowing
    round a moving object and rippling in its wake), what is hit takes the knock (the headline nudged by an arrival),
    what is cut lifts apart.
  - **Depth and layers:** pieces scale up a touch as they lift (towards us), the image inside drifts the other way
    (parallax), the image's plates slip out of register with the speed (chromatic separation in palette colours
    only), overlaps allowed while moving.
  - **Rhythm:** a clear rest on the finished poster (Round 17), one or two fast beats, a held beat between them
    ("breathing room"), never a constant pace. Still under the Round 41 rules (the ground moves too; foil light only).
  - Sources to keep reading: the weekly moodboard's Motion section (Brands in Motion, @brands.in.motion), which runs on
    Mondays; until it has run, read brandsinmotion.xyz entries directly.
- **Type follows the alignment of the focal point** (Ben, a standing rule). If the focal image or box is centred on
  the grid, centre the headline and centre the small-type blocks too (each block centred on its own columns, spread
  symmetrically across the full grid). If everything is ranged left, range the image box left as well, its edge on the
  same margin or column line as the type. Never a centred box over left-ranged type, or the reverse. Check it on every
  concept, every style.

### Round 58 (4 Dec 2026): name the typefaces in reel captions
- **Every reel and moving-poster caption has a Type line** (Ben, 4 Dec, after a comment on the 060 reel asking for the
  typeface): "Type: <faces>" just above "Made by Daily Poster, curated by @benjamin_harwood", the faces actually used on
  that poster (libre faces with their designer and foundry, as the grid-post captions do). `makingOfCaption()` in
  `scripts/instagram/post.mjs` does the same; set `typeUsed` on a showcase entry when a poster departs from the brief's
  pairing (060's Major Mono Display, 062's EB Garamond on its own).

### Round 57 (4 Dec 2026): no cut-outs plonked on a picture; everything in one visual language
Ben on 063 concept 1 (Bridge over / troubled traffic; picked 3C and 2B): the headline was strong but "the composition
feels a bit forced and artificial with the cut out deer plonked on top of the road", the road "having no real connection
stylistically with the background", and the images "slightly too busy".
- **Never drop a cut-out subject onto another picture to make the story** (a bronze deer pasted on a thresholded
  freeway, standing on a drawn band). Two images joined by placement read as a collage made by a machine. Find ONE image
  that carries the story, or merge the two properly (the subject inside a shape, in the type, through a mask: Round 39),
  so it reads as one made thing.
- **Everything on the sheet shares one visual language.** A thresholded photo, a flat vector band and a crisp silhouette
  are three styles; on 063 1 none of them belonged with the paper ground. Treat every element the same way (same
  threshold grain, same ink, same edge) or leave it out.
- **Busy images: calm them down.** A full photo threshold (hills, lanes, cars, specks) is too much detail next to a
  strong headline. Crop in to one clear thing, threshold coarser, or let the type carry the poster.
- **A repeated headline is one pattern** (Ben, on the 063 1 remakes): repeat the WHOLE headline in every row (not one line of it), with ONE leading across every row (varying it between the headline and the repeats looked silly), each row staggered along so they don't stack. Shapes (a strip, a silhouette) then act as masks over the pattern: inside them the same type prints in another colour, so they read as part of the typographic pattern, not things laid on top. Keep the type large (don't shrink it to fit the whole headline on a line): let the headline run on from row to row, cropped by the edges, fragments reading across two rows; only the highlighted part has to read clean.
- What worked that day: the sign turned round (3C, his favourite) and the type flipping over one big subject (2B), both
  a single image with one idea.

### Round 56 (3 Dec 2026): style A with giant hands and shoes where they fit; legible type on illustrations
- **Style A is the illustration style** (Ben: "more unique and ownable than B now"; "you don't want to lose what we have
  with A"). Keep its drawing, line and colour, the wardrobe and palette skin; borrow style B's giant hand or shoe camera
  ONLY in scenes where the story gives that hand or foot something to hold, reach for, kick or stand on; other scenes
  keep A's own dramatic cameras. Style B stays paused.
- **Giant hands enter from the edge, no elbows; nothing over the type** (Ben, 3 Dec: showing the elbow makes it more
  likely to go wrong): only the hand, wrist and a short sleeved forearm, the sleeve cut off by the frame. The hand (and
  everything else) stays out of the type's plain areas. The machine asks for both and the limb checker fails either.
- **Line breaks on illustrated posters** (Ben): never a one-word last line (bring the penultimate word down) and never a
  line ending on a little word (of, the, a, into ...): "A trillion / glimpses / of home". `illo_concept.py` tidies them.
- **Legibility** (Ben, revised the same day): where a headline word sits on drawing it doesn't contrast with (holes
  over the black hole), the WHOLE illustration is darkened 20% (lightened under dark type), not squares behind words; where the
  drawing behind any type is speckled (The Long Wait Ends), the specks are smoothed and snapped back to the palette.
  `illo-scamp.tpl.js` does both automatically (thresholds `C.legible`, `C.noise`).
- A purposeful panel squared to the layout is fine (The Dark Between the Stars, Born Into Warm Water); never a
  decorative frame. Type in a column stays inside the drawing's plain panel (measured on the scamp); never a lone word
  on either line of a two-line headline.
- **Tall panel (column) layouts: one word per line, ranged left, large** (Ben, 3 Dec): the longest word fills the panel's
  width; in a right-hand panel the type ranges left from the panel's left edge, small type under it, ranged left too.
- Small type keeps at least 56 px clear of an image box in the middle band (Forty Years Then One Calf touched).
- An empty bottom is space to use (Ben): when the bottom of a drawing is plain, the furniture and subline go there on the
  bottom margin; a large poster number is another option to try.

### Round 55 (3 Dec 2026): illustrations composed for every headline arrangement; copy clear of the drawing
- **Not only top and bottom** (Ben: "quite limiting that we only ever have copy at the top or bottom"). The machine picks
  an arrangement for each scene first and draws plain ground exactly where its type goes: top, bottom, top-and-bottom,
  column-left / column-right (a plain half, short stacked lines from the top margin, small type under them), middle (a
  plain band across the middle third, the subject above and below), stretch-sides (the subject in a central column, plain
  side strips, one word per line alternating left and right margin to margin, small type in the gaps). At least three
  different arrangements across a day's scamps; `illo_concept.py` sets the type to match (`C.layout`).
- **Copy sits clear above or below the drawing** (Ben, on the style B tests: like the other illustrated posters, "the
  6th option is closest"): `C.inset` slides the drawing away from the copy at full width, bleeding off the far edge, its
  own ground filling the copy's space; it shrinks only if sliding would lose more than a quarter.
- **The line signature** (Ben chose it as the next ownable element): `C.lineSig` reprints the scamp's thin black
  contours as our worn ink (`wornLines`: rough edges, faint mottle, breaks where the pen lifts, each break filled with
  the colour beneath). On trial with style B.

### Round 54 (3 Dec 2026): the limb checker
- Still missing things (Ben, on the six style B tests: a turkey-drop hand turned the wrong way, mismatched shoes on
  Clear Water): the hand check now also gets the whole picture with the hand boxed, so it can trace the arm; the shoe
  check is the weakest part. Look at every hand and pair of feet yourself before using a scamp.
- **Every scamp is checked before it's kept** (Ben: "some of the illustrations have three arms or legs!"). A vision check
  in `illo-gen.mjs` counts each person's arms, legs, hands and feet, traces every limb to exactly one body, and fails a
  drawing with extra or untraceable limbs, joints bending where there are none or the wrong way, looped or S-curved
  limbs, broken-looking elbows or wrists, hands without five fingers, shoes on the wrong feet, or one person in two skin
  colours (Ben: the face one colour, the giant swooping arm another). Two passes (Ben: a 7-fingered hand and swapped
  shoes got past one look at the whole picture): the whole drawing first, then every hand and every person's feet
  cropped out at full size and checked up close (fingers counted one by one; each foot's inner side, big toe and arch,
  facing the other foot). A failed scamp is redrawn up to twice with the problems named.
  Cost (Ben, 3 Dec): the checker runs on Sonnet; close-ups are skipped once the whole picture fails; the type-area
  check judges the plain area the drawing actually leaves, not exact percentages. The checker matters less for style A. `scamps.json` records each result
  (`check`: pass, problems, draws); `illo_concept.py` warns on a scamp that still failed, and the morning run skips it.

### Round 53 (3 Dec 2026): a cooler wardrobe, from Ben's menswear board
- **People wear outfits from Ben's own taste** (Ben: "the outfits need to look cooler too"). His Pinterest board
  "menswear" is read into `illo-wardrobe.md`, in words only (the look, 20 to 30 outfit recipes, what to avoid), and the
  illustration machine dresses every person from it, a different outfit each, in both styles: roomy boxy shapes,
  layering, tonal colour with one bright accent (often the beanie or cap), worn-in fabrics, chunky shoes, cuffed or
  cropped trousers showing socks. Never generic hoodie-and-jeans or stock office wear.
- Both illustration styles dress from it (Ben: the outfits "really elevate the reality of the illustrations").
- To reread or add boards: list them in `requests/pinterest-wardrobe.txt`, one per line (menswear now; womenswear once
  Ben has made it; a board that doesn't exist yet is skipped), and push; the Pinterest workflow rewrites the guide with
  one outfit list per board. Women are dressed from the womenswear board, men from the menswear board (Ben, 3 Dec). Outfits are written as roles (dark, light, accent) because the
  poster recolours everything to the day's palette.

### Round 52 (3 Dec 2026): skin in the lightest colour; limbs that could really bend
- **Skin is drawn in the palette, one colour per person** (Ben, on the style B tests; revised the same day from "always
  the lightest colour"): natural skin tones look ordinary, palette skin looks ownable. Each person gets ONE colour from the
  palette's tints and shades, pale tints for lighter skin and mid or deeper shades for darker skin, so the cast still
  ranges, the same colour on face, hands, arms, legs and feet. The machine asks for it by hex, the limb checker fails a
  person in two colours, and `illo-scamp.tpl.js` maps any natural skin that slips through onto the palette's tones by
  its depth (lighter skin to lighter tones), in every colourway.
- **Limbs bend only where and how real joints bend** (Ben). Stretch them, foreshorten them, but no loops, coils, knots,
  zigzags or backwards elbows and knees (the test's coiled pointing arm). In the style notes and the machine's prompt;
  check every scamp for it and skip one that fails, like a bad hand.
- **Faces with a mood, not the generic AI face** (Ben, with two crops of his style B references): heavy upper eyelids,
  eyes glancing sideways or narrowed, a real nose shape with a nostril, small drawn lips (deadpan, sullen, straining,
  never a beaming grin), age lines, hair in loose blown strands. Never dot eyes and a smile. In `illo-style-b.md` (Faces)
  and the machine's style B prompt; style A's faces section asks for the same specificity.

### Round 51 (3 Dec 2026): a second illustration style, alternating
- **PAUSED (Ben, 3 Dec, after six test posters): style B stays on test runs only until he's happy with it.** Every
  illustrated day uses style A. The alternation below is how it will work once switched back on (`ALTERNATE` in
  `illo-gen.mjs`).
- **Two illustration styles take turns on illustrated days** (style day 4): **A** (`illo-style.md`, the first
  reference pack: ink line, architectural perspective, cel shading) on 060, 070, 080 …, and **B** (`illo-style-b.md`,
  Ben's second reference pack, 3 Dec) on 065, 075, 085 … The days between follow the next illustrated day's style, so
  the combined day's spot illustrations match it. `illo-gen.mjs` picks the style; `scamps.json` records it (`style`).
- **Style B succeeds on two things** (Ben): super low or super high perspectives, and LARGE hands and feet. The camera
  sits on the ground looking up past a giant shoe sole, or high above looking down past a giant reaching hand; the
  nearest hand or foot fills a third of the picture or more and the person recedes to a small head; limbs lengthen
  but bend only at real joints (Round 52); the story's object is held, kicked or reached for by the giant hand or foot. Bold even black outline, flat
  saturated colour, speed lines and impact bursts, white or one flat colour ground. Rank B's scamps by how extreme the
  perspective and how big the near hand or foot is, before anything else; skip one that's eye level.
- B's references are other artists' work: only ever in the encrypted pack `illo-refs/b.tar.enc` (`scripts/illo-pack.mjs`
  encrypts to a key pair derived from the existing secret, so no new secret). Our own kept B illustrations go in
  `lab/illo-guide-b/`. Test runs: add `<date> <a|b> <count> <folder>` to `requests/illo-test.txt` and push.

### Round 50 (3 Dec 2026): poster headlines, not newspaper headlines
Ben on 062 (Quiet Black Holes, Loudly Found) and 060 (Unbreakable, On Paper Only): the words tacked on the end make a
headline weaker, "a bit pedantic", more newspaper than poster. The pattern: a statement, a comma, then a qualifier or
correction (Seen From Orbit, Cities Settle; Beneath the Chalk, a Current), or a trailing adverb (Slowly, Again, Only).
- **One clean thought, ending on its strongest word** (a noun or a strong verb). No comma turns, no hedges at the end.
  Accuracy and context go in the subline.
- **Borrow and twist:** the best headlines take a phrase people already know (a song or film title, a lyric, a nursery
  rhyme, a saying) and bend it to the story, ideally sounding almost the same. Ben's example: Muse's Supermassive Black
  Hole, which became Super Passive Black Hole for Gaia's dormant black holes (062 1A, re-set). Others for that story: How
  I Wonder Where You Are; Every Star You Take. It must still read for someone who doesn't know the source, and never make
  light of the story.
- The brief writer (`scripts/generate.mjs`) now asks for at least one borrowed-and-twisted headline a day, and rejects
  headlines with a comma or colon or that end on a qualifier. If a day's three headlines still read like news copy, a
  concept may set its own headline written to these rules, and the concept note says so.
- **Kerning: start from spacing that worked, change one thing, judge at 1:1** (Ben, 3 Dec, 062 1A, after many rounds).
  What went wrong: opening every line to push the widest word margin to margin; raising the minimum gap (which floors
  corner pairs, so P–A, A–S, A–C read loose); a heavier weight (clumsy); and a "fresh" tight setting that had every
  letter touching. That last one was judged on half-size crops, and `inkSafe`'s merge test printed with the Ink Machine
  preset, not the PF finish the poster uses, so it passed letters that touch in the real print. Fixed 3 Dec: `inkSafe`
  now tests the portfolio finishes through PF itself (`pfMask`), and since PF ignores wear and spread, it opens the
  minimum gap rather than "thinning" ink that the print never thins.
  - The widest line need not reach the right margin if that costs loose tracking: range it left.
  - Keep ONE tracking across every line. In `setOptical`, `gap` is steep: about 0.3 px of nearest gap per unit at 300 px
    type, so "marginally tighter" is a few units (062: 40 to 34), not halving it.
  - Then kern pairs by eye: corner and diagonal pairs (P–A, A–S, A–C, V–E, S–U) carry extra open space, so bring their
    nearest points in closer than the upright pairs'. `pairGaps(t)` in `lib.js` logs each pair's nearest distance / mean
    open gap as a guide, but the judgement is visual, per face and per headline: never carry kerning numbers over.
  - Look at every line at 1:1 on the full-size print before sending, pair by pair, and keep a visible gap in every pair.
- **Masks where type crosses an image: several tones along the image's own edge** (Ben, 3 Dec, 062 1A: "perfect"). Each
  part of a letter takes the colour that reads against what's under it, cut on the image's real rough edge, unsmoothed
  (062: pale over the ground, white over the grey halo, dark over the bright body). Avoid a tone that matches the
  neighbouring image colour (teal letters beside the teal ring lost their edges). Field stars or specks that touch a
  letter outside the masked area are dropped whole, never cut round the type. `C.multi` in `062-c1.tpl.js`.

### Round 49 (1 Dec 2026): The Twelve Posters of Christmas, 25 December to 5 January (briefs 24 Dec to 4 Jan, Round 108)
Ben's idea: a run of twelve festive posters across the traditional twelve days. The brief switches itself on
(`scripts/lib/festive.mjs`, `brief.festive`: day N of 12) and off again after 5 January.
- **The story is always Christmas** (from 1 January, New Year and winter festivities count too), treated as a cultural
  season; the usual avoid list still applies.
- **Each day has its own red-and-green palette** (Holly, Spruce, Cranberry, Ivy, Poinsettia, Mistletoe, Robin, Fir,
  Ruby, Mint, Scarlet, Laurel), a red lead and a green lead alternating, with tints and shades as usual. The
  highlight is Frost (icy blue) or Sugarplum (violet). **Still no gold**, in any finish: no gold foil, no
  gold-coloured lights.
- **Festive typefaces** (`FESTIVE_PAIRS`: blackletter, engraved and carol-book faces, no novelty Christmas fonts).
  Blackletter is caps-and-lowercase by nature: never all caps (unreadable). Serifs are fine as the headline these
  days, a welcome exception to Rule 3.
- **Fairy lights where they help (Round 108: no longer on every poster)**, from the brief's real fairy-light photos (`images` with `role: "fairy-lights"`,
  two a day) through `fairyLights(photo, cols, o)` in `lib.js`: the photo's brightest points are the bulbs, each
  keeping its photographed shape, recoloured in turn in the day's reds, greens and pale, with a soft glow. Never
  drawn in code. Where they go is part of each concept (strung along a grid line, round the headline, through the
  image, a field behind the type), different on each concept; they never sit over small type.
- **A festive asset on every poster as well as the lights**, from the library sourced ahead in `festive/` (see its
  README): a 3D bauble or decoration (smooth toned into the palette, like the brief's objects), a public-domain
  Christmas print or card from the Met (thresholded or toned, never pasted in its own colours), or a festive texture
  (paper, tinsel, pine, frost, satin). Pick what suits the day's story, a different one on each concept, and don't
  repeat an asset two days running (log which was used). Gold in any asset (the star, a gift ribbon) is toned into the
  palette, never shown as gold.
- **The style rotation keeps going** (Round 36), with the festive palette, faces and lights on top. Ben will adjust the
  styles as we see how the festive pieces work.
- Furniture adds the day: `(Day N of 12)` (illustrated concepts get it from `illo_concept.py`), and the subline
  balances to the furniture's line count as usual.
- The brief's site shows the twelve festive colours as the colour wheel on those days. The ordinary wheel keeps turning
  underneath (colour name, profile picture), so nothing jumps after 5 January.

### Round 48 (1 Dec 2026): even gaps, crops on the grid, and the doubled grid
- **Match the gaps around a block of small type** (Ben on 060 2B: it looked uneven and squashed at the bottom). When
  small type sits between an image and the headline, the gap from the image's edge to the small type's cap height
  equals the gap from its last line to the headline's ascenders. Measure ink to ink.
- **Crop the image square on a grid line** so that edge is clean and measurable (060 2B: the drawing cut on a half-row
  line, the floor below flat in the band's colour), then place the small type halfway between it and the headline
  (`cropRow` in `060-c2.tpl.js`). Or move things to suit, as long as the gaps match.
- **Double the grid when it's hard to place things** (16 columns by 16 rows: `COL2`, `ROW2` in `lib.js`): more lines
  to land on while the layout stays harmonious. Use it when there are lots of elements (several sublines, many image
  boxes). Every brief-grid line is still a line on the doubled grid.

### Round 47 (1 Dec 2026): in the reel, the fix comes after the problem
- **Shadows, knockouts and calmed patches behind small type arrive after the type** (Ben on the 060 reel: the dark
  shapes were there before the sublines were pasted in, as if predicted). A designer pastes the type, sees it doesn't
  read, then adds the shadow: snap `text-small` with the type over the untouched image first, then the shadow as a
  `step-shadow-n` with the type on top (`060-c4.tpl.js`, `illo-scamp.tpl.js`). The same goes for any fix made for
  legibility: show the problem, then the fix.

### Round 46 (1 Dec 2026): the stretched one-word-per-line headline, a standing move
- **Keep trying it** (Ben, 1 Dec, on 060 4B: "a technique that works really well time and time again for posters"):
  one word per line, the leading stretched so the lines run from the top margin to the bottom margin (first cap height
  on the top margin, last ink on the bottom margin, baselines evenly spaced), in one of three ways:
  - alternating left and right (060 4B: →CRACKS / IN / THE / PERFECT / LOCK_);
  - centred, every line on the centre line (the centred stretch);
  - top and bottom: the words split into a block on the top margin and a block on the bottom margin.
  The longest word runs edge to edge; the short words leave gaps where the small type can sit, first cap on a row line.
- It works best over a **full-bleed collage or glitchy image** (060 4B: the illustration full bleed, darkened for the
  type, with grid masks that duplicate it pixelated, zoomed and slit-scanned). Bring it into the mornings regularly,
  on any style day, alongside the other arrangements (it counts as its own arrangement under Round 33, so still only
  one concept a morning uses each variant). `stretchStack(dst, lines, sides)` in `lib.js` places the lines.

### Round 45 (1 Dec 2026): ask before making any video
- **Never make the making-of reel (or a moving version) without asking Ben first, every time** (Ben, 1 Dec: the 060
  2B reel was made the moment he picked, but he still wanted changes and a new concept 4 then became his favourite;
  renders burn credits). Once the picks are in the archive, ask "Shall I go ahead and make the making-of reel for
  <Title>?" and only on a yes run `extras.py <issue> <picks> --video`. Without `--video`, `extras.py` makes close-ups only.
- Ben doesn't want to edit automations himself: when a rule changes how the daily run works, update the scheduled task
  and the toolkit directly.

### Round 44 (1 Dec 2026): Major Mono Display has its own rules
Ben on 060 concept 1 ("I kind of hate it"): set in capitals it came out as the face's chunky alternate set, tightly
tracked, and it looked nothing like the specimen. From Emre Parlak's own posters (screenshots Ben sent from
emreparlak.com, not kept in the repo; borrow the moves): this face only works when it is used the way it was drawn.
- **Type it in lowercase.** Lowercase input gives the plain 400 set, thin even capitals (the Google Fonts specimen).
  Uppercase input gives the alternates (solid, half-solid and triangle letters). Never set a whole line in the alternates.
- **Alternates as accents only:** one to three letters in a headline swapped to a solid or half-solid form (Kraftwerk's
  K and T, the P of Computer, a few letters of Replay), ideally where it means something (the cracked letter, the lock).
- **Big and letterform-led:** large letters you look at one by one; a word or two per line stacked; one giant letter or
  numeral cropped by the edge or overprinted on another (the A, the 23); small type can be the same face, plain set.
- **Open spacing, not tight:** keep its monospaced rhythm and give it air (letter gap about 0.15 em, word space about 0.7
  em, generous leading). This face is the exception to the tight-tracking rules (4, Round 5).
- **Hairline weight:** pick a finish and ink that keep the strokes thin (crisp, riso, screen, flat foil); nothing that
  thickens it past the specimen's weight, and check it at full size.
- **Code marks:** arrows, underscores and asterisks in the line (→COMPUTER, WELT_), so it reads digital and
  "codey": a leading arrow, a trailing underscore like a cursor.
- **The whole sheet goes digital with it** (Ben, 1 Dec): glitchy and overlaid, like a code database or a hacker's
  screen. Parts of the image are pixelated inside squares on the grid, or slit-scanned into long lines (image stretch),
  with the type laid big over the composition. On an illustrated day that's the scamp, glitched (`glitch` in
  `060-c1.tpl.js`: `pixels` boxes and a `streakRow`).
- It's the brief's display face only some days; if a layout can't give it size and air, set the headline in the text
  face instead.

### Round 43 (1 Dec 2026): two sublines when one doesn't tell the story
- **Give the story its full context** (Ben on 060 2B, Unbreakable / on paper only): the subline in place ("no practical
  threat") didn't say what had happened, so the brief's first subline (what was found) went in too. When the chosen
  subline only makes sense after another, set both: a second block beside the first, the same number of lines as the
  furniture, the same first cap line and last baseline, its left edge on a column line, clear of both neighbours
  (`subline1` in `060-c2.tpl.js`). They read in the brief's order, left to right.

### Round 42 (30 Nov 2026): paper grounds, real marks, readable small type
From Ben on the Pinterest tests (test-pin-1..3 on briefs 053, 056, 058).
- **More posters on paper-white grounds.** Ben liked test 1 (the giant lime M on white) "particularly" for its ground:
  "a lot of your designs could be better if they were on white or off-white backgrounds that appeared more like paper
  stock in their colouring; this also allows for pops of colour to really stand out". So, not always a very colourful
  poster: every morning at least one concept sits on a paper ground, with black or the palette's dark for the type and
  ONE strong field of colour (the vivid, or the highlight) doing the work. Paper grounds: white, or an off-white that
  looks like real stock (a warm or cool near-white, or the day's pale taken to about 85 to 95% white). This extends
  Round 12's palette: paper whites are always allowed, like black and white. The stock() texture then reads as paper.
- **Painted marks come from real scans, not code** (Ben on test 2's swirl: "conceptually random" and "artificial rather
  than a real wash of paint"). `paint()` and drawn brush strokes, swirls and splatters are retired for focal marks. Use
  real scanned marks (paint washes, dry brush, charcoal, ink, crayon) from `experiments/claude-posters/marks/` (Ben is
  supplying scans), thresholded or tinted into the palette like any image. If there are none that fit, leave the mark
  out. And a mark must mean something in the story, not just decorate (a spiral for a circling plane was a stretch).
- **Small type must read, always.** On test 3 the sublines in grey boxes on photocopy stock were "very hard to read":
  never set small type on a mid-tone box, a busy texture or a heavy print effect. It sits on the clean ground or a
  flat, high-contrast field, and the paper and print effects stay light under it.
- Test 3's idea (a subject crushed to a three-colour threshold so only the eye and the waterline read, the brief's
  three sublines as text blocks mirrored top and bottom) is "thought provoking" and worth another go, with readable
  text and the subject still recognisable (Round 39).

### Inspiration digest (from 30 Nov 2026)
- Each Monday a scheduled task writes `inspiration/<year>-w<week>.md` (see `inspiration/README.md`): moves seen that
  week on Ben's Are.na channel, Siteinspire, The Brand Identity and Brands in Motion. Before designing, read the latest
  digest. Borrow a move only when it fits the day; each of its three "Try this week" moves runs at least once in the
  week, and the concept note, `log.md` and the message say which and when (Round 84, replacing "every morning"). It is one influence, never the whole morning: STYLE.md and Ben's feedback lead.

### Round 41 (30 Nov 2026, revised the same day): clean space, the editorial layout, and motion that moves the ground
Ben's notes on 059 in one place, so they never need repeating. Check every item before sending.
- **30 to 40% clean space** (first set at 50%, then Ben: "perhaps 50% is too much"). Every layout keeps roughly a third
  of the sheet clean: flat colour (light or dark), a pattern or texture at low contrast (tint on tint), or one very
  large piece of type. It stops layouts getting busy (059's full-bleed worms behind the stacked words were too busy).
  More than about 40% clean is too empty: fill it.
- **Use the clean space for the headline.** When a layout has a big clean field (059 concept 5), go bigger with the
  headline and run it over three lines rather than leaving a small two-line headline above an empty field.
- **Every classic (day 1) and moving (day 3) morning includes one editorial small-type concept** (Ben: among the best
  performers on likes, and it keeps those days varied). It puts more type on the sheet, like an editorial page, in
  ONE of two ways, never both:
  - **all three brief headlines**, or
  - **all three sublines** set as text columns (with our headline as the only headline).
  Two sets of three (three headlines AND three subline columns, 059 concept 4) is too much going on.
- **All three headlines at ONE size.** Rule 1 (one headline size) holds in the editorial layout too: never ours big and
  the others small. The hierarchy is colour alone: ours in the strong colour, the other two ghosted.
- **Columns of text share one top line.** Sublines or text columns start on the same grid line (first cap heights on
  one row line). No small stagger down the page (one text line per column looked incessant and awkward). If anything
  steps vertically, make it purposeful: a full grid row (or more) per step, one column across per step, travelling down
  the poster and, if it gets there, over the image.
- **Moving days: the ground moves too** (Ben on the 2C loop: "feels a little basic"). Don't move only the type over a
  frozen image: the background should be alive at the same time, gently distorting, drifting, rippling or re-thresholding
  (the worms photo crawling a little as the lines slide). One clear main movement, with the image under it never dead.
  The magnifying glass drifting over the ground (3A) was "cooler": the image itself changes as the lens moves.
- **Motion details** (Ben, 30 Nov, on 059's loops):
  - **Foil movement stays subtle:** move the foil's own reflection (`printHead`'s `light`) and nothing else. Never lay
    an added band or gradient of light over it: it looks fake and artificial. The subtlety is what makes it good.
  - **A turning object turns whole:** no strip or base that stays still while the rest rotates (059's stone kept its
    bottom strip still and looked odd). Use the brief's turntable (`spinFrames`, real turns from 1 Dec); if faking it,
    roll the entire silhouette.
  - **Stepped highlights run like a boomerang:** a highlight that steps through items goes out through every one and
    back through every one (1, 2, 3, 2, 1), never jumping from the last straight back to the first.
- **Marks beside type sit on the baseline, never the ink bottom** (Ben, 30 Nov: 059's lime square dropped below "A slow
  proof in stone" because the p's descender set the ink box). Position squares, asterisks and labels from the line's
  baseline (where it was placed), not from `place()`'s ink rect.

### Round 40 (30 Nov 2026): no drawn creatures; the type leads, not a template
- **Never draw the subject in code** (Ben on 059: "the worm is unsightly"). A creature or object built from code shapes
  (a tube with ring lines and a saddle) looks crude next to photos and prints. Show the subject from a real image (the
  brief's photos, museum images, 3D objects, the illo refs), thresholded, toned or masked, or through its real traces
  (the holes and casts in the soil), or inside an object (worms seen only through the magnifying glass). If there is no
  usable image of it, lead with the brief's object instead and say so.
- **Layouts were "clumsy and repetitive to things we have done before"** (all three on 059 were the same build: small
  type in the top corners, an image or box below, a ground line across the sheet). Make the TYPE the dominant image and
  let it interact with the picture, the way Ben's own grid does: words running round the four edges, rotated (Seeds
  Wake), one line repeated in rows and cropped by the edges (The King Who Wasn't), one word per line stacked big and
  centred (The Secret Rhythm of Talk), giant words with the object between and over them (Four Worlds). Before
  designing, read the last five days in `log.md` and do not reuse their structure (a ground line splitting the sheet,
  a box under the small type, type in a band over an image), not just their headline arrangement.

### Round 39 (29 Nov 2026): show the subject, and combine it with the idea
- **When the story has an obvious subject, every concept shows it clearly** (Ben on 058, the hippo calf: "not much of
  a reference to a hippopotamus visually across any concepts"). An animal, a person, an object or a place the story
  is about must be recognisable at a glance on every poster, not only implied by numbers, a pool or an hourglass.
  The test before sending: cover the headline; can someone still say what the story is about? If not, the concept
  has lost its subject.
- **Use the clearest view of it:** a side profile or full silhouette (snout, ears, legs) beats a lump or a crop of
  texture; pick the source image for its readable outline. When thresholding by brightness loses the outline (a pale
  figure on a grey studio sweep), lift it off its backdrop by colour with `cutout()` in `lib.js`, then draw its few
  telling details (eye, nostrils, folds) back over it in the ink.
- **Combine the subject with the idea, don't set them side by side** (Ben: an hourglass alone "just implies waiting
  and you could be waiting for anything"; hourglass + hippo = the long wait for a new calf). The strongest concepts
  merge two elements into one image: the subject masked inside the object (the hippo's head as the sand in the
  hourglass's lower bulb), the subject inside the type (the calf in the 0 of 40), the subject meeting the setting
  (the hippo wading into the water box). Write the equation in the concept note: object + subject = story.

- **The reel never shows something before it's made, or takes it away once it's there** (Ben on the 058 reel: the type
  slid in though it was already there, the hippo was drawn then removed, the small type floated in its text box).
  Every snap carries everything already made (the hippo stays through the text steps); a treatment's stages run
  photo, greys, cut, with all of the result arriving together; anything laid on after the print (tape, handwriting)
  isn't a build step (`reel.py` stops the build at the first headline line); and small type sits on a grid line,
  so the text box drawn line to line holds it on its edge, never floating in the middle.
- **The pencil grid is ruled in, on camera** (Ben, 29 Nov: the faint sketch lines are cool, show them being drawn).
  `pencilGrid()` snaps each line (`pencil-<n>`); the reel rules them one by one with a pencil cursor, the blue guides
  off meanwhile so the graphite shows, the camera following the point up close along the inner lines and the margin
  lines ruled quickly. Never snap the grid as a `shape-`: it would be dragged out like a box.

### Round 38 (28 Nov 2026): fewer words, cleaner joins, no outlines
- **Labels are numbers only:** (01) (02) (03), never "(01) Where it stood" or "(02) The reading" (Ben on 057: the
  explaining labels read like an AI narrating the picture and take away the poster's openness, so people can take it
  in their own way). Furniture and the subline stay; diagram-style captions go. Use labels sparingly.
- **A treated part of an image lines up with the untreated part.** When an object changes treatment across a line
  (smooth above, pixelated below), the pixel block is exactly as wide as the object where it meets the line, its
  cells dividing that width evenly and its grid starting on the object's edge and the line (057 concept 1's pillar).
- **No outline or halo round type.** Never clear a blurred margin round the headline's letters on an image (it
  reads as an outline, like the serif on 057 concept 2): set the headline straight over the image in a colour that
  reads, or put the image where the type isn't. Small type may sit in a clearing squared to the grid.
- **Every box, rectangle and shape sits exactly on grid lines** (Ben, 28 Nov), on the poster and in the making-of reel:
  clearings, bars, rules and image boxes run from one column or row line to another (or to the sheet's edge), never a
  size of our own like "the text plus 24 px". In the reel, the text boxes and the shapes being dragged out snap to the
  column and row lines too (`gridbox()` in `reel.py`), so the cursor draws them from line to line.
- **Show how every conversion happens in the reel** (Ben, 28 Nov, on the ASCII ball): never cut straight from the
  photo to the treated image. Snap the stages as a `step-<group>-n` run: for ASCII, the image to greys, sampled into
  character-sized cells, the characters set over the cells, then the cells gone (`055-c3.tpl.js`); for a threshold,
  greys then the cut; for pixels, the cell sizes tried back and forth.
- **A raised or pressed foil overrides the paper** (Ben, 28 Nov): the stock's grain and fibres don't print over a foil
  that is raised or pressed hard enough; it gets its own smoother texture (a soft sheen and a very fine, even grain),
  though scratches still catch on it. How far each finish overrides the paper is `FOIL_OVERRIDE` in `lib.js` (emboss,
  deboss and domed foil fully; every other foil and raised varnish almost fully, 0.85 to 0.95: Ben, 28 Nov, the satin
  foil at half still read as paper). Applied to every poster not yet posted when a rule like this changes.
  `printHead` remembers where the foil went and `stock()` does the rest.
- **The paper comes on up close in the reel** (Ben, 28 Nov): not at the end reveal, but zoomed in at the first ink-trial
  spot, just before the trials, so people see the texture up close; every ink trial after it is shown on that paper,
  and the reel cuts straight to the whole finished sheet (`reel.py`).

### Round 37 (27 Nov 2026): the illustrated making-of reel
- **Illustrated posters get the same close-ups and ink trials as the others** (Ben, 27 Nov: "I like those bits"):
  `illo-scamp.tpl.js` snaps `inkTrials`, so the reel zooms in and tries the finish lighter, much heavier and back.
- **Show how the illustration was made** as a simplified node graph (`reel.py`, chapter 2b): on a dark canvas the
  brief, the scene prompt, a style node, the brief's images as references and the palette are wired into a Generate
  node; Run, the picture resolves out of noise in the output node, and it's dragged onto the artboard. The style node
  only ever shows OUR kept illustrations (`illo-guide/ours-*`, none with close-up faces), never Ben's reference pack.
- **The node graph moves like the rest of the reel** (Ben, 27 Nov): drawn at 2x, the camera zooms in on each wire
  being connected and scrolls down the inputs, zooms into Run, scrolls down to the output as it resolves, then pulls
  back as the picture is dragged out. Its type matches the day's data typeface (the brief's text face) with node
  copy tracked -2%. All body copy inside the nodes (the brief, the prompt, the model line) is set in ONE style (Ben, 28 Nov:
  the brief and prompt boxes didn't match): mono (the text face if it's a mono, otherwise Azeret Mono), untracked, one
  size and leading; only the node titles are bigger, in the text face.

### Round 36 (27 Nov 2026): one style a day, in rotation; one grid post a day
- **The morning's concepts rotate through five styles, one style a day** (Ben, 27 Nov: so no two days are the same and
  it keeps interesting). Day = `(issue - 57) % 5 + 1`, starting with No. 057:
  1. **Classic:** thresholds, grid boxes and labels, shapes and bars on the grid, overprint and XOR, pixelation, image
     stretch, ASCII, data-driven type, objects in the type (the established rounds).
  2. **Type, scanned paper and handwriting:** type-led, the scanned one-sheet paste-up (Rounds 19 to 24: Vinho Verde
     moves, `sheet`, `fadedInk`, one piece of tape, `pencilGrid`, real handwriting from `site/media/<date>/hand-*.jpg`).
  3. **Moving:** every concept is a still plus its `.motion.tpl.js` (Rounds 17, 18, 25); the favourite moves. A
     different movement on every concept and from the last moving day. The stills can be in any style.
  4. **Illustrated:** every concept from the illustration machine's scamps (`illo_concept.py`), the boldest
     perspectives first (Round 34), full bleed (Round 35), a different finish and paper each. No scamps: say so and
     make the day classic.
  5. **Combined:** every concept in the combined style (scamp spot illustration printed on the sheet, textural
     stuck-on pieces, thresholded / pixelated boxes, scanned paste-up, our type), each a different variation, starting
     from Ben's last feedback on it (Round 31).
  Three concepts a day, three colourways each. This replaces "most days one concept is illustrated" (Round 30), the
  daily fourth combined concept (Round 31) and "a moving poster every third issue" (Round 17). Variety inside a day
  still comes from different headlines, headline arrangements (Round 33), images, moves, finishes and paper.
- **One grid post a day on Instagram** (Ben, 27 Nov: so as not to overwhelm the audience, even when he likes several).
  All his picks still go into the archive. They go out together as one carousel: his favourite as the cover, his other
  picks as the next slides, with "Swipe for ..." in the caption (`scripts/instagram/post.mjs`).
- **Every poster in the carousel gets its close-ups** (Ben, 27 Nov), each set straight after its own poster. Within
  Instagram's ten slides: two posters get all four quarters each; more than that, each gets its top pair (which joins
  up across the full width), and a poster that still doesn't fit goes in on its own.

### Round 35 (27 Nov 2026): illustrations stay full bleed, no copy box
- **Never paint a flat band or box across an illustration for the type** (Ben on 056: the copy box cut the illustration
  off, so the poster felt less full bleed and less impactful). This replaces Round 30's "make the headline band
  perfectly flat". The scamp already leaves a plain zone for the type: set the headline and small type straight onto
  it. Only right round the headline's letters is faint detail (snow texture, soft shading, anything close to the zone's
  own colour) calmed into that colour, and the drawing's real lines and shapes stay. The small type gets a tight
  knockout of a few pixels round each letter, never a patch or bubble behind the block (`illo-scamp.tpl.js`).
- **A faint gradient in the scamp's plain zone must not become a band.** Snapping to the palette (worse after a
  colourway swap) can turn two near-identical pales into two different tints with a hard edge behind the type. The
  plain area running into the headline zone is merged into the one colour most of it uses, and each spot near the
  letters calms towards its own surroundings, never one colour for the whole zone.

### Round 34 (27 Nov 2026): pick the scamp with the boldest perspective
- **Choose scamps for their viewpoint first.** Ben on 056: the eye-level village square (scamp 04, a "slight fish-eye"
  at street level) was "the most standard and boring"; the other three were far more interesting because of their
  perspectives: straight up from the ground at the plane and falling parcels, straight down on a winding river and a
  tiny village, and from inside the cockpit looking out. Rank the scamps by how unusual the camera is (worm's-eye,
  bird's-eye, inside-looking-out, extreme close-up) before story, cast or highlight; an eye-level, standing-height view
  comes last, even with a good cast. A "slight" fish-eye at eye level still counts as standard.
- When several scamps have strong viewpoints, it's fine to offer more than one illustrated concept that morning.

### Round 33 (27 Nov 2026): a different headline arrangement on every concept
- **Never the same headline layout twice in a morning** (Ben on 056: all four set the headline top left and bottom
  right, "the posters start to look really templated"). Before setting type, give each concept its own arrangement and
  write it in the concept note. The arrangements to pick from:
  - split top and bottom, ranged left/right (the old default; at most one concept a day);
  - centred top and bottom, or an hourglass (Round 15), best when the image is centred;
  - one block on the top margin, the image falling or hanging below it;
  - one block on the bottom margin, the sky or space above it left open;
  - words pushed into the four corners (`spreadWords`);
  - one block cascading down the whole sheet, lines alternating sides;
  - the headline in the middle band, over or through the image, the image owning top and bottom;
  - all three brief headlines set small together, stepping a column (Round 7);
  - one word giant, the rest small;
  - an illustrated concept's plain band, centred (`illo_concept.py`);
  - one word per line stretched margin to margin, alternating left and right, or centred (Round 46).
- Check it on the overview before sending: if two concepts' type sits in the same place, re-set one. And vary from
  yesterday's arrangements too (log the arrangement in `log.md`).

### Round 32 (26 Nov 2026): specific faces, a diverse cast
- **Generic faces read as AI and aren't ownable** (Ben on the food hall: everyone has the same pleasant face). Faces
  are drawn with very few lines and made individual by character detail (hair, glasses, hard hat, earrings, age, an odd
  nose or chin), mostly in profile or three-quarter, never a toothy smile, no two alike. Ben's face close-ups are in
  the encrypted reference pack (`face-*.jpg`) and 3 to 5 of them go to Nano Banana every run; the full description is
  in `illo-style.md` (Faces).
- **A diverse cast, true to the story's place,** whenever there are people: skin tones, ages, builds, genders, dress and
  head coverings; never a uniformly Western crowd. Check every scamp for it before using it; skip one that fails.

### Round 31 (26 Nov 2026): a fourth, combined concept every day; subline beside furniture
- **A fourth concept every morning that combines the styles** (Ben, 26 Nov): spot illustrations (a crop of the day's
  scamp, `spotIn()`, in a circle or frame, on a card, taped) among thresholded, masked and pixelated image boxes, the
  scanned paste-up (sheet, tape, card, pencil grid, `scan()`), and our typography. One colourway set like the others.
  Ben feeds back on it every day; the aim, over time, is a combined style that is unique and ownable. Log what each
  day's mix was and what Ben said, and change one thing at a time. First one: `concepts/test-055-mix.tpl.js`.
- **Ben on the first combined concept (055, Caught between road and rope):** "interesting but something feels a bit
  uncanny". For the next ones:
  - What's stuck on (cards, taped pieces) should be **textural**, like the thresholded road surface: scraps of
    texture, photocopies, thresholded image, not cute illustrations.
  - The illustration is **printed on the poster itself**, part of the sheet (in a box on the grid or bleeding under the
    type), not a picture on a card stuck on top.
  - No circle-in-a-square on a tilted card: it reads as "cute" and contrived. Pieces sit the way a real paste-up
    would happen: square to the grid or casually, the illustration never in a vignette.
  - We get there day by day: change one or two of these things each morning and see what works.
- **Subline beside the furniture:** the same number of lines as the furniture (usually four; `balance(..., { lines:
  [4, 4], strict: true })`, set wider), the same first cap line and the same last baseline, and a clear gap (28 px or
  more) from the headline. Never a narrow five-line subline touching the headline (Ben on One Hand, Two Wheels).

### Round 30 (26 Nov 2026): Nano Banana scamps work
- The first run of the illustration machine (Nano Banana 2.1, Ben's references, 4 scenes × 5 briefs) is a step change:
  right perspective, real figures and hands, depth, and it leaves the headline band plain as asked. 15 of 20 usable.
- Scamp → poster (`concepts/test-scamp.tpl.js`): snap every pixel to the palette + tints/shades + black/white + the
  highlight and print it as plates (`printAll`), make the headline band perfectly flat in its own commonest colour,
  set the headline there in the colour that reads best (`pinInterlock`, so lines never touch), the furniture and
  subline on an extension of the band, then `stock()`.
- **Ben kept 7 of the 8** (fish-eye road, giant trunk, telescope glow, rooftop high angle, food hall, canopy, lone
  bottle): "these are awesome". Dropped: the close-up pillion pair, "too cheesy and AI generated ... might be their
  faces". So: no close-up posed, smiling faces; people at a distance, from behind or in profile, simply drawn. The
  kept ones are now in `lab/illo-guide/` and go to Nano Banana alongside his references.
- **Most mornings, one of the three concepts is illustrated** (Ben, 26 Nov: "yes please"), via `lab/illo_concept.py`
  (README step 3b). The other two stay in the established styles.
- **Every illustration uses the highlight** (Ben, 26 Nov: "most of the time we didn't use the highlight colour"): one
  small focal element in it, named in each scene by the machine (`highlightElement`) and stated outright in the image
  prompt; `illo_concept.py` checks the scamp and flags one without it.
- Condensed faces in a single band go on one line (Six Caps two lines edge to edge filled 60% of the sheet).

### Round 29 feedback (26 Nov 2026): scamps first, calm headline zones, boxed illustrations
- **Work from a scamp, not from nothing:** perspective, figures and objects need a rough to draw over. Three routes:
  - **3D scamp** (`lab/3d/scene.py`, Blender via the bpy package): build the scene, shoot it from a super low/high
    angle, render ink lines + a part-ID map + light; `sceneArt()` fills each part with a palette colour, cel shadow from
    the light, Blender's lines as our worn ink. 049 redrawn this way is far stronger than the hand-built version.
  - **AI scamp** (`scripts/illo-gen.mjs`, the repo's version of Ben's Weavy "Illustration Machine" flow): Ben's
    reference illustrations (Ben, 26 Nov: they're closest to where he wants the style; they stay the source until we
    have enough of our own that he's happy with, then ours replace them) + `illo-style.md` + Claude-written scene
    prompts → Nano Banana 2.1 (`gemini-nano-banana-2.1`, GEMINI_API_KEY). The references are other artists' work and the
    repo is public, so they are only ever stored encrypted (`illo-refs/refs.tar.enc`, unlocked in CI by the
    ILLO_REFS_KEY secret) and never written out as images;
    `scampArt()` redraws the result in the day's palette with our ink and paper. Needs an image key as a secret.
  - **Photo reference** (refs pull): trace contours by hand (`refFill`), only for simple poses.
- **Hands, fingers and faces:** never improvise them from a few traced points (the 055 hand's thumb was too short and
  the knuckle folds read as missing fingers). Take them from an AI scamp or a posed 3D hand, or crop them out.
- **No ghost figures:** a figure is fully drawn (outline, flat fills, one shadow tone, features), never a pale traced
  blob.
- **Illustrate with the headline in mind:** where the headline sits the drawing goes calm (one flat colour, no line
  work, no texture): `calmZone(I, headZone(R), masks, colour)`, its edge drawn as the front of the mass (bumpy for
  foliage and cloud, straight for architecture). Better still, compose the scene so that area is sky or a plain wall.
- **Illustrations can sit in grid boxes,** combined with the other techniques (055 test 5: illustration box +
  pixelated bike box + thresholded road box, labelled (01)(02)(03)). Smooth illustration beside harsh pixels works.
- **Highlight:** the "pop" is called the **highlight** (Ben, 26 Nov): `brief.highlight` on the site and in the brief.

### Round 28 (26 Nov 2026): drawing from references, and the illustration moves library
- **Draw from photos, by hand:** the subject's contours are traced as clean curves from a gridded view of a reference
  photo (`refMap`, `closed`, `refFill`), and the photo supplies only the cel shadows inside them (`photoShade`).
  Fully automatic tracing (`traceArt`) gives a posterised-photo look, not illustration: use it only for texture, never
  for the subject. Scenery is drawn in code; ready-made objects (`ballArt`, `objectArt`) for simple things.
- **From Ben's larger reference set (26 Nov; other artists' work, not kept in the repo, borrow the moves only):**
  - line work is often a dark shade of the scene's own hue, not black (navy on a blue scene, bottle green on green);
  - whole scenes in one hue family with one highlight, like a red factory, a blue kitchen, a green street;
  - skies, glows and pools of light as stepped bands of tints (`bands`);
  - single objects on a flat colour field (a lipstick, a frog, a bulb), cleanly outlined and cel-shaded;
  - architectural perspective: interiors and streets in one- or two-point perspective, full of small detail;
  - fine thin-line texture everywhere (grass, bark, water, brick), never a flat empty fill for long.
- **The moves library** (rotate; never the same move two days running; log which was used):
  1. Lone object in a big sky (055 "The ball never landed": ball over a cloud bank). Works.
  2. Hero close-up from a reference, low angle against the sky (055 "One hand": the hand taking the ball). Works.
  3. Low angle under an overhead structure (051: the forecourt canopy at night, lamps rushing overhead). Works.
  4. Tiny figure, huge sky, stepped glow (053: a figure on a ridge, Mercury one dot). Works.
  5. Worm's-eye up something tall (054: a giant trunk with a person at its foot). Works once the subject is drawn
     with its own character (roots, knots, limbs); a plain tapering shape reads as a road.
  6. Figure at work, traced, low angle (052: the decorator on his scaffold). OK; keep traced shadows simple.
  7. Straight down from above (050: vineyard rows). OK as texture; people from above need to be bigger to read.
  8. Looking up a shaft (049). Reads as a corridor; needs light falling down it and things seen from below.
  9. To try: fish-eye street from a low angle; a cutaway; an interior in one-point perspective; isometric.

### Round 27 feedback (26 Nov 2026): illustration, angles, line, a pop colour, tints and shades
- **Test 1 (the ball over the clouds) is great; the flat road scene was not.** What makes the references work:
- **Dramatic angles for wide scenes:** a very high angle looking down, a very low angle looking up, or a fish-eye
  wide view where the bands bow with the lens. Never a flat, straight-on, one-point view of a road.
- **Gaps in the line:** the black line work breaks where the pen lifted, scattered along every line, so it feels
  organic (`wornLines` gaps, on by default in `illo().print`).
- **Thin-line shading** like the ripples in water and blades in grass: short, thin, slightly curved strokes in loose
  clusters, never an even fill (`ripples`, `blades`, `strata` in illo.js). Not ruled hatching across a whole area.
- **Draw from photographic references:** people, poses, hands and objects comped together from real photos and
  illustrated from them, rather than built from geometry. A separate pull of reference photos for illustrating, not
  shown on the site: `scripts/illo-refs.mjs` (the Illustration references workflow, after the brief) saves
  `experiments/claude-posters/refs/<date>/ref-*.jpg` with credits in `refs.json`. Search terms can be set by hand in
  `requests/illo-refs.txt`.
- **A highlight colour (first called the pop), used very sparingly** (applies to every style, not just illustration): one bright colour from across
  the colour wheel from the day's lead (orange with neon green, jade, teal or cobalt blue), on one small element only
  (the rope, a kite, a hat, a sign): a focal point. It's in the public brief too as the highlight (`brief.highlight`, from
  `scripts/lib/palette.mjs`, with the same guidance for everyone); `popFor(brief)` reads it. This loosens Round 12's "nothing
  outside the day's palette": the palette plus black and white, plus one pop, plus tints and shades.
- **Tints and shades of the palette colours** are allowed everywhere, for shading and to make illustrations feel
  complete (`shadesOf(hex)`: two shades, the colour, two tints; the brief lists them as `brief.shades`). Still no gold, rose, copper, holo or silver.

### Round 26 (26 Nov 2026): an illustration style for the roster (on trial)
- **Ben wants an illustrated option in the mix,** from references he sent on 26 Nov (contemporary editorial
  illustration, other artists' work, not kept in the repo; borrow the moves, never the pictures): clean black outlines
  of near-even weight that look a little worn, flat fills, one cel-shadow tone, hatching and dashes for texture
  (grass, falling water, stone), big outlined cumulus, one bold object or a small figure against a big space,
  one-point perspective scenes.
- **Colour:** only the day's palette plus black and white; black for the line work.
- **Relevant to the story:** the scene or object comes from the day's theme, images and story (the ball over the
  clouds that never landed; the road outside the ground with the motorbike coming up it). The brief's 3D objects
  become line drawings (`objectArt`), simple ones are drawn cleanly in code (`ballArt`); scenery (clouds, walls,
  roads, floodlights) is drawn in code for this style. This is the one exception to Round 22's "only the day's
  imagery": drawn scenery belongs to the illustration style only.
- **Printed like the rest:** fills go through `printAll` gently (wear about 0.12), the line work is printed last on its
  own layer as worn black ink (`illo().print`, `wornLines`), then the headline and `stock()` (paper and scratches).
- Toolkit: `lab/illo.js` (`illo`, `outline`, `dilate`, `inkLine`, `curve`, `poly`, `cumulus`, `hatch`, `objectArt`,
  `ballArt`, `wornLines`). Tests: `concepts/test-055-i1` (ball over clouds), `test-055-i2` (road scene).
- **Next, if it works:** an illustration inspiration library (moves and compositions, not pictures) so the scenes vary
  day to day.

### Round 25 feedback (26 Nov 2026): moving posters match the static ones in the grid
- **The 9:16 moving poster sits in the profile grid at the same size and crop as the static posters.** Instagram's
  grid shows every post as a 3:4 tile: a static post (the poster 1262 px tall on a 1080 × 1350 black frame) is cropped at
  the sides, and a reel is cropped to its centre 1080 × 1440. So the reel's poster is 1346 px tall and 952 px wide,
  centred on black (93.5% of the tile's height, like the static posts), not 1284 px as before, which looked smaller
  (`motion.py`). `motion.py` also writes `<name>-reel-cover.jpg`, a still in the same layout, to set as the reel's
  cover when posting.

### Round 24 feedback (25 Nov 2026): the scanned two-colour style is one style in the mix
- **Not a pivot.** The scanned, two-colour, one-sheet style (Rounds 19–23) is an extra style to bring in for variety,
  mostly when the day's face is a serif. Most days, most concepts stay in the established styles; at most one of
  the morning's three is in this style.
- **One piece of tape per poster, no more** (Ben, 25 Nov): a single straight strip over the top or bottom edge, sat
  on any grid line (it needn't be the centre).
- **Tape is its own material,** not the paper's texture: a fine crepe of ridges across the strip, a little fibre,
  slightly darker long edges, ends torn in ragged teeth with loose fibres (never a clean cut), and a palette colour
  that differs from the paper (`tape()`).
- **Handwriting over the top:** real handwriting from public-domain scans (letters, manuscripts, copybooks,
  calligraphy; the more calligraphic the better, best if it relates to the story), lifted out by luminance and laid
  over the faded paper in black like pen or biro (`handwriting()`, which finds the densest writing with `inkiest()`,
  clear of page edges and bindings). Never handwriting drawn or faked by code. The scans come each morning from
  `scripts/handwriting.mjs` (the Handwriting scans workflow, after the brief): `site/media/<date>/hand-*.jpg`, with
  titles and credits in `hand.json`. Search terms can be set by hand in `requests/handwriting.txt`.

### Round 23 feedback (25 Nov 2026): tape at A4 scale, headlines that line up
- **Tape is at A4 scale:** masking tape is about 24 mm wide on a 210 mm sheet, so about 120 px on the poster
  (`TAPE_W`, `vtape()`). It lies flat: almost no shadow, just a faint darkening along its long edges.
- **Tape never covers type** in a way that hides letters; keep strips short where a headline sits under them.
- **A small headline over a giant glyph** is centred over two or three lines, and the furniture lines up with it:
  the left block's first cap height on the headline's first cap line, the right block's last baseline on its last
  baseline.
- The faded paper colour and the pencil lines on the grid work: keep them.
- Toolkit for this style: `stylePoster()`, `housed()` (a day's image thresholded into the ink in a circle, square,
  triangle or diamond), `pencilGrid()`, `vtape()`, `styleFinish()`. Worked examples: `concepts/s054-01..10`.

### Round 22 feedback (25 Nov 2026): strip it back; one sheet, one ink; only the day's imagery
- **Fewer elements.** The paste-up tests had too much on them. Less is more.
- **Two colours** in this style: one paper colour and one ink (tone-on-tone), not two yellows, two darks and white.
  The ink is a mid tone, not the darkest dark (the dark looked too heavy for the style).
- **One sheet of paper, scanned:** the ground fades unevenly across the sheet with grain (`sheet()` instead of a
  flat fill), then `stock()` and `scan()`. Everything reads as one piece of paper.
- **The ink runs:** its density fades across the sheet in a broad gradient with a fine speckle, through the letters
  as in the swash A reference (`fadedInk()`), and the type and any image share the same ink.
- **Images match the type:** an image is thresholded by luminance into the same single ink as the type (the
  burgundy reference), and can be housed in a simple shape: a circle, a square, a triangle or a diamond.
- **Only the day's imagery.** Pictures come from the brief's photos, museum images and 3D objects, never drawn up
  (no invented leaves, burrs, ornaments or buds). Typographic flourishes and vines are fine; depictions of things
  are not.
- **Tape:** only straight strips, vertical, on the centre line or a grid line, top and/or bottom edge. Angled bits
  look fake. Tape is opaque: nothing shows through it (`tape()` is opaque by default).
- **Pencil lines look real; put them exactly on the grid lines** (margins, column and row lines).
- **No white fringe on torn paper; no shadows under paint** (both looked fake), and paint moves in smooth curves,
  never angular bends.
- **Vines like a snake or a whiplash** (`vine()`): long S-curves with small teardrop loops and a hooked tip,
  swelling and tapering; never perfect circles or spirals.
- **Painted lettering for headlines is worth exploring** (`brushLetters()`: a wobbling brush edge, paint pooling at
  the edges, faint vertical bristle streaks).

### Round 21 feedback (25 Nov 2026): no shadows on type; a hand-made paste-up, scanned
- **No drop shadows on type**, and nothing that reads like one (the faint offset after-image on "remembers" did).
  Shadows belong only to the physical layers.
- **Push the scanned paste-up** (Ben's references: Matt Willey's Stay Home, the Paler Fire paste-up with pencil
  rules and pink tape, a collage with white paint over a face and torn cigarette packets, brush-lettered type over a
  photo): layers of real material, each with the light and shade a scanner picks up:
  - torn paper pieces with a white fibre fringe and a contact shadow (`torn()`), card with a tight contact shadow
    and one corner lifting (`card()`), masking tape (`tape()`), including long strips down grid lines;
  - dry-brush paint swipes, white or a palette colour, solid in the body and streaky at the tail (`paint()`), e.g.
    painting out part of an image or ornament;
  - pencil construction lines on the grid with tick marks, a compass circle (`pencil()`);
  - the whole sheet scanned last (`scan()`).
  Shadows are contact shadows: tight along the edges, wider only where a corner lifts. Never a soft offset glow.
- **Big letters with drawn ornament** (the illuminated A) are worth pushing in this direction: more hand-rendered,
  layered on paper, tape and paint.

### Round 20 feedback (25 Nov 2026): on the serif tests
- **Condensed serifs fill the layouts.** The Vinho Verde moves work because the face is narrow (like Instrument
  Serif): words go bigger and fill the lines. With a wide serif (Gloock), use fewer, shorter lines, or the giant-glyph
  and top-and-bottom moves rather than the ledger.
- **Even subtler.** "giant" running off the edge and "blight" eaten by spots were too obvious. Aim for something you
  only catch on a second look: a faint after-image of one word, one letter a hair out of register or a touch lighter,
  one leaf in a mirrored ornament that isn't mirrored.
- **The scanned look.** The references feel real and human because the sheet looks scanned: light falling off
  unevenly, a darker lifted edge, faint scanner banding, dust. Use `scan(g, seed)` after `stock()` in this style
  (luminance only, so the palette holds).
- **Layers on the sheet, scanned with it:** masking tape (`tape()`), a piece of card laid on top with its shadow
  (`card()`), and long strips of tape running down grid lines to divide the sheet into columns. They give depth.
  Keep tape off small type.
- **Clean space is fine.** Empty paper between the type is part of the look.
- **Giant letters with illustration round them,** like the swash A in the reference: vines curling into spirals,
  leaves and seeds from the story, in an insular, Gaelic manuscript spirit, drawn in the type's colour and printed
  with it.

### Round 19 feedback (25 Nov 2026): serif layouts, and type-only posters
- **When the day's face is a serif** (Gloock, Instrument Serif, Young Serif and the like), work from Digital_Archive's
  Vinho Verde series (screenshots Ben sent on 25 Nov; not kept in the repo, as it's other designers' work). Borrow
  the moves, never the posters:
  - **Ledger lines:** big words stacked one per line, each sitting on a hairline rule that runs margin to margin,
    lines alternating their indent; small engraved ornaments (a diamond, a triangle, a shield) tucked into the gap at
    the end of a short line; a tiny note in mono in a leftover corner.
  - **Top and bottom words with a small picture between** (Quinta / Dourada): one word edge to edge on the top
    margin, one on the bottom, a small image centred in the middle, and two small caps words flanking it at mid height.
  - **Alphabet field:** the alphabet set huge in caps, rows cropped by the sheet's edges, tone-on-tone; a dark
    rectangle in the middle holding an image, with the letters running over it.
  - **One giant glyph or ligature** (an A with swashes, a "ga") filling the sheet, small columns of mono text tucked
    into its counters, a found label or stamp overlapping it.
  - **Archive page collage:** a scanned page (engraving, text) as the ground with a big glyph overprinted translucent
    in a palette colour; or specimen boxes, single letters cropped inside thin frames.
  - Throughout: tone-on-tone colour (the type a darker shade of the ground), fine grain and faded print, the serif's
    swash alternates where it has them, and a found label or stamp as the only colour accent.
- **Type-only options are welcome:** type, ink and a background texture, no image at all. They work best when one
  subtle change in the type carries the story, e.g. Ben's "She summoned them to Rome", where the S of She was
  blurred for a story about whether a king was a queen. One small change, still readable, that you notice on the
  second look.

### Round 18 feedback (25 Nov 2026): show how the motion was made
- **On moving days the making-of reel doesn't stop at the print.** After the poster is printed it goes into motion,
  and the reel shows the motion being made: a bare timeline slides up under the artboard (ruler, one track, keyframe
  diamonds, playhead; no labels), the playhead is dragged to each keyframe and the keyframe clicked in, a quick
  before/after flick between two keys, then the playhead scrubbed back and forth as if getting the timing right. The
  end card plays the finished loop instead of the still, started just before the movement so its rest falls at the
  end, then **lingers on the finished poster** (about 2.5 s of stillness in all) before the reel restarts. Still under 30 seconds (the build runs a little quicker on
  moving days to make room). In the toolkit: `reel.py` adds the chapter whenever the favourite's motion frames exist
  (`out/<issue>-<concept>-<pick>-motion-frames/`), and `extras.py` renders those frames before the reel; keyframes
  are found where the movement starts and stops.
- **The grid stays on while the poster is built** (every reel, not only moving days), so people see what lines up
  where: the guides come on with the empty artboard and stay through the layout and the type, switched off and back
  on a few times like a designer checking alignment (one a quick double toggle), then off for the print and the
  motion. (On 054 it had silently dropped out: the switch was a 0.01 s segment that no frame landed on; it's now timed.)

### Round 17 feedback (24 Nov 2026): moving posters
- **A moving poster every few days, not every day** (every issue divisible by 3), so it stays a treat.
- **Never the same movement twice in a row.** Pick a different move each time, from the poster's own elements and
  Ben's references: tracking breathing between tight and justified (Never the first choice); a shape sliding across
  another so the flipped overlap grows and shrinks (an eclipse); a slit-scan band sweeping across an image; a numeral
  sliding through a shape (00 3); a pixel size stepping between settings as if still being decided; a glow or bars
  climbing; foil catching and losing the light; letters assembling from scattered positions; a 3D object turning on
  its turntable; a single element running along a row of data (the 88 days); a whole-poster 3D flip.
- **Only move what moves properly.** A line that would only shift a few pixels stays still (THE SUN on 053): a tiny
  move looks like a mistake. Keep pairs symmetrical: if the top line holds, the bottom line holds.
- **Moving things never make type unreadable.** Where a moving shape or number passes under small type, the type
  flips colour over it (like the XOR crossings), so it can always be read (Ben on the 050 slide).
- Loops of about 4 seconds at 12 fps, printed frame by frame with the paper and ink seed held still.
- **The Instagram moving poster runs 30 seconds** (Ben, 26 Nov 2026: more of a good song fits, and people linger to hear
  it): the loop repeated and cut at 30 s (`motion.py`). The archive version stays a few loops.
- **Hold on the finished poster longer:** each loop rests on the finished poster for at least 2.5 s; `motion.py` finds
  the loop's still stretch and repeats it. Design movements with a clear rest on the finished poster.

### Round 16 feedback (24 Nov 2026): wear, and showing the work
- **Scratches and scuffs.** Every poster picks up a little handling wear (`scratches`, run by `stock()`, so it's on
  by default): hairline scratches that catch the light where they cross dark ink and barely show on pale paper,
  a few tiny nicks in loose clusters, and the odd faint rubbed patch. Mostly lone lines, sometimes two or three
  from one drag, never neatly parallel; lengths, angles, curves, breaks and placement all random, seeded per poster.
  Subtle: you find them in the zoom, you don't see them from across the room.
- **Instagram carousel** (`lab/carousel.py`): frame 1 the poster as usual, then the poster in quarters (top left,
  top right, bottom left, bottom right). Each pair spans exactly the full width with no overlap, so swiping across
  them joins up seamlessly (Ben, 24 Nov: no visible join); a strip across the middle is left out, which is fine.
- **Making-of reel** (`lab/reel.py`), one a day, of Ben's favourite pick. Shapes arrive as clean shapes and are
  then tried at different pixel sizes, back and forth, before settling (never dropped in already pixelated). a sped-up screen recording, like Ben's reference (an Illustrator build reel):
  the artboard on a dark pasteboard, a cursor doing the work, blue selection boxes with handles, magenta smart guides
  when something snaps, quick eased zooms and jump cuts, the finished poster on black at the end. No app chrome,
  menus, labels or colourways. In the real build order: background rectangle dragged out, image placed and dragged
  to centre, pixelated click by click up close, small type set in drawn text boxes (one box per
  separate block, set one after another; little marks like pixel runs and asterisks are dragged in, never typed), the first headline line typed loose, its tracking tightened in nudges
  and dragged onto its line, the other lines alt-dragged copies of it with the words retyped (style found once,
  then duplicated), select all, then ink trials up close in
  different spots (for a foil, the light moving across it) (lighter, much heavier, back down to the one kept), and the paper. Under 30 seconds. The cursor moves on curved, Fitts-timed paths (quick out,
  slow landing). Templates mark the steps with `snap(name, canvas)`; render with `CAP=1`.

### Round 15 feedback (24 Nov 2026): centred blocks as an hourglass
- **Centred headline in a top block and a bottom block: set it as an hourglass.** Break the lines so the widest ones
  sit on the outer edges (the first line on the top margin, the last on the bottom margin) and they narrow towards
  the middle, so the bottom block mirrors the top. And no short word stranded on the last line: "CHASING / LIGHT /
  NEAR / THE SUN", not "CHASING / LIGHT / NEAR THE / SUN". Within reason: the breaks still have to read naturally
  (Round 9).

### Round 14 feedback (24 Nov 2026): print the whole sheet, and words in the corners
- **If the headline is printed, everything is printed, to the same degree.** Shapes, pixel blocks, bars, box edges,
  rules and dots go through the same process as the headline: bleeding ink bleeds everywhere, a crisp print is crisp
  everywhere, a photocopy is a photocopy all over. A foiled or varnished headline sits on a crisp, clean print (the
  rest isn't foiled). A purely graphic headline can leave everything graphic. Within reason: tiny text (subline,
  furniture, labels) and hairlines only get a very light version that keeps them legible, and smooth images keep
  their tone but get printed edges. In the toolkit: draw everything except the headline, then
  `printAll(g, C, { keep, boxes })`, then `printHead`, then `stock`. It splits the sheet into its flat colour plates
  and prints each with the process that matches the headline's finish (`sheetProcess`).
- Nothing stays digital-crisp on an inked sheet (Ben on 052 Morris, 24 Nov): a toned or pixelated shape keeps its
  tones but its outline is printed too (`printAll`'s `boxes` and `shapes`, not `keep`).
- **Words in the corners.** When a headline sits in blocks pinned to both margins and a line of two or more words
  falls a little short of the measure (BEFORE SUNRISE under CATCH MERCURY), fake it: open the word spaces, never the
  letters, so the line runs margin to margin and the outer words sit exactly in the corners (`spreadWords`). Four
  words in four corners look sharp; one a few pixels off the corner looks like a mistake.

### Round 13 feedback (24 Nov 2026): track the small text
- **Subline and page furniture are tracked -2%** (-20/1000 em), every poster, from No. 053 on. It's the default in
  `lib.js` (`TEXT.track`, used by `block`, `balance` and `small`), so don't pass `track: 0`; only the headline is
  spaced by its own rules.

### Round 12 feedback (24 Nov 2026): vary the print and the paper
- **Never print everything the same way**; one ink style on every poster is a giveaway. Each of the three concepts
  gets a different print process for its headline (`printHead`), and change them day to day.
- **The finishes are Ben's own, from benharwood.design** (`lab/pf.js`, wrapping his site's `ink-worker.js`, kept
  unchanged as `lab/portfolio-ink-worker.js`; settings in `portfolio-ink-styles.md`):
  - Inks, calm (about Wear 0.07, Ink spread 0.15), with the paper's grain showing through the letters:
    `letterpress`, `riso`, `screen`, `stamp`, `inked-deboss`.
  - Monochrome foils, black on light paper and white on dark: `foil` (domed gloss), `foil-flat` (hot-foil),
    `foil-mirror`, `foil-satin` (graphite), `foil-emboss` (raised), `foil-debossed`.
  - `foil-colour`: a bright foil in a palette colour (the site's brighter colour stops, not the Machine's dark ones).
  - Spot varnishes, neutral, made from the colour underneath: `varnish`, `varnish-raised` (thick UV),
    `varnish-satin`, `varnish-ink` (gloss over solid ink). Use them where the letters can still be read.
  - From the Ink Machine, for rougher days: `bleed` (soaked), `copy` (photocopy), `crisp`, and the Machine's wilder
    presets `machine-letterpress`, `machine-riso`, `machine-screen`, `machine-stamp`.
- **Vary the paper stock too** (`stock`): smooth, uncoated, rough, newsprint, photocopy. Log the print and stock used
  each day in `log.md`.
- **Nothing outside the day's palette, plus black and white.** No gold, rose gold, copper or holographic foil. A
  coloured foil uses a palette colour. Left out as Ben asked: blind emboss and deboss (not realistic), silver foil
  (reads as mottled grey), hand-drawn marks.

### Round 11 feedback (24 Nov 2026): variety across the morning's options
- **Mix the type treatments across the three concepts.** Not every geometric sans in sentence case, and serifs
  not avoided: in the morning's options, try **a serif headline in sentence case** (tight leading and tracking) and
  **a sans in all caps**, alongside whatever else, so Ben can compare and refine. (A condensed face is still always
  caps.) This loosens rule 3 below: serifs are fair game when they're one of the options, not a default to avoid.
- **Don't default to overlapping pixelated circles.** Combine everything Ben has taught in different ways each day
  (thresholded full bleeds, grid boxes, shapes and circles, pixelation, image stretch, ASCII, data-driven type, small
  repeated headlines, objects in type, overprint, smooth vs harsh imagery). Some combinations won't work; that's
  fine, Ben refines them each morning. Check `log.md` and avoid repeating yesterday's mixes.

### Round 10 feedback (24 Nov 2026)
- Print the headline with the ink `inkSafe` returns (pass `HS.ink`'s wear and spread to `printHead`), never the
  finish's default: on 053 the default ink closed the gap between the E and A of NEAR. inkSafe now tests with a little
  extra ink on two seeds, so a gap that survives the test survives the print.
- **Ink must not run letters together, and the fix must not make the type gappy.** Set headlines with `inkSafe()`
  and print them with the ink it returns. It prints each line, counts the letters, and if any have merged it first
  **thins the ink** (the bleed is a fixed number of pixels, so it matters more as type gets smaller), and only then
  raises the minimum gap a touch. It never opens the overall tracking. Smaller headlines stay as tight as big ones.
- When the size snaps to a multiple of 8, the tracking may tighten freely to keep the widest line on the margins, but
  may only loosen slightly (more for big type than small). Small type would rather fall a few pixels short than look
  gappy.

### Round 9 feedback (24 Nov 2026)
- **Break headlines where you'd pause saying them aloud**, and never leave one word stranded from a block that
  holds everything else (unless that word *is* the natural pause). "Gravity learns / to speak", not "Gravity /
  learns to / speak"; "The message / nothing blocks", not "The message nothing / blocks".
  How to find the breaks (`breaks()` in lib.js ranks them): break between the subject and the verb phrase, and
  before prepositions, "to", conjunctions and relative words; prefer groups of similar word counts; when the
  headline is split into a top and bottom block, the split goes on the strongest pause.
- **Let the type mirror the shape of the image.** When the image is a centred or symmetrical shape (the bunch of
  grapes on 050 concept 3), centre the headline in the same position so the two echo each other.
- Credit in the archive: posters Claude designs are credited **Daily Poster** (Ben, 26 Nov 2026; Nebzokai before), and captions say "Made by Daily Poster, curated by @benjamin_harwood"; Ben's own are credited to him. Never "Claude".

### Round 8 feedback (23 Nov 2026)
- **Bottom margin: the last line's ink sits on it, descenders included** (revised 24 Nov: baselines on the margin
  with descenders cut off by the edge looked wrong). The first line's **cap height** sits on the top margin, so an
  apostrophe or accent can't push it down. Lines in a block are spaced by baseline and cap height.
- **Overlapping circles:** use a difference look where they cross (`xorShapes` keeps it in the palette), vary
  the sizes (circles and pixel sizes) so it isn't uniform, and roughen the edges (pixel steps, noise or ink),
  never a perfect vector circle.

### Round 7 feedback: the type system and collage rules (23 Nov 2026)
**Type sizes**
- Every type size is a multiple of 8: 8, 16, 24 for text; 160, 240 for headlines (`snap8`, `sameOptical8`).
  Snapping changes the width, so `sameOptical8` re-solves the tracking (never the glyphs) so the widest line still
  runs margin to margin. Always check the widest line touches both margins.

**Subline and furniture: one text style**
- Subline and furniture share one size, one leading, one tracking and usually one case (default 16px, leading 90%,
  tracking -2%).
- The subline is a **block**: lines of similar length, 3–4 short lines rather than 2 long ones, never an orphan
  or widow, never a last line much shorter than the rest (`balance`). The block must fit what's around it.
- Text **aligns to the grid**: the cap height of the first line on a grid line, or the last baseline on one.
- Where there are image boxes, text lines up with the box edges. **No indents**: the ink edge of the text sits
  exactly on the box or grid edge, never padded in (`block`).
- Furniture and labels go in brackets: (Daily Poster) (No. 049) (01). Add asterisks, little pixel runs and small
  boxes for colour and interest.

**Headlines**
- When all three headlines are set together, they share the same leading, and can step across the grid one
  column at a time.

**Numbers and shapes**
- Never centre a number inside a circle. Overlap a big number with the circle and use the number as a mask:
  change the circle's colour where they cross, or use a blend mode there.
- Duplicate circles and relate them across the page (same size, on the grid, overlapping); try blend modes
  (multiply, screen, difference) where they cross.

**Images**
- Repeating one image in several boxes with different treatments is good.
- Zoom right into objects (the lamp, the 3D renders) to find sculptural angles, not the whole product.
- In a collage, keep one image smooth (luminance/tone only, no threshold) so it contrasts with the harsh
  thresholded ones. Use the 3D objects sometimes, as with the solar panels on No. 047.
- Pixelation should go big and intense, until it reads as abstract pattern rather than a pixelated picture.
- Full-bleed thresholded texture posters are still in the rotation.

### Vary it day to day (round 7 feedback, 23 Nov 2026)
Never make two days in a row with the same system. Rotate between, and combine:
- **Composition systems:** full-bleed texture with big type; **grid boxes** (images in boxes on the 8×8 grid,
  layered, labelled (01)(02)(03), one column left empty for furniture, like No. 044); **graphic shapes** (rectangles,
  bars and circles that sit on the grid, overprinting images); **small type** (the headline repeated three times, or
  all three brief headlines set small, ours strongest and the others ghosted).
- **Image treatments:** threshold; **pixelation** (snapped to the palette); **image stretch** (slit-scan a band of
  the image into stripes, rows or columns); **ASCII** (characters chosen by brightness, or characters that carry
  the story, like the bits of "gravity"); duotone/tritone into the palette.
- Before designing, check the last poster's system and treatment and pick something different.

### Concept first (round 6 feedback, 23 Nov 2026)
Before any layout, write a short concept note in the poster file:
1. **The story in one line**: what changed, for whom (e.g. service stations: the stop is becoming the reason for
   the trip).
2. **The everyday thing people recognise** from it (the coffee, the lit sign, the forecourt at night), not
   an oblique or historical stand-in. If someone can't connect the image to the headline in a second, it's wrong.
3. **The visual idea** that joins headline and image (the OPEN sign is the bright middle; the dark is the nowhere).
4. **The image**, from the brief's photos, objects or museum images, with the reason it was chosen.
5. **Watch the mood**: thresholding dark subjects can turn them sinister (the 1790 inn read as haunted). Check the
   finished tone matches the story.

### Round 5 feedback (23 Nov 2026)
- **Sentence case: much tighter leading and tracking.** Set with `pinInterlock`: each line drops as close under the
  last as it can go without touching, so descenders and ascenders interlock; tracking close to touching, but never touching.
- **No commas part way through a headline.** The line break does the punctuating ("Pit stop / promoted to /
  destination", not "Pit stop, …").

### Round 4 feedback (23 Nov 2026)
- **Imagery must be relevant to the headline.** The 049 watch had no link to the story. Use the brief's own
  objects and images that carry the idea (the brick wall for "A whisper through brick", the coaching inn for
  "Pit stop", the wallpaper for "Every wall became a garden"). Say why the image was chosen.

### Round 3 feedback (23 Nov 2026)
- **Headline pinned to the margins, always**: every line's ink on the left or right margin, the first line on the
  top margin, the last on the bottom margin.
- **Kern properly**: tight, but letters never touch (THROUGH in 049 r3 had the O and U touching). Use optical
  kerning by the letter shapes (`setOptical`), then adjust by eye.
- **Avoid obvious tropes** (motion blur for speed, etc.). Find the less literal idea.

## Colour
7. **(Superseded by Round 83: paper is now the default ground; this structure is for the one colour-ground concept.)** **Default colour structure (corrected by Ben, 23 Nov 2026):** a **dark background** (the palette's dark), a
   **bright middle** made by the image marks (the thresholded image printed in the vivid colour, mid tone as a
   second layer), and **light type over the top** (the pale, or white for one accent). A full vivid wash is an
   option, not the default.

## Imagery
8. **Zoom right in.** Images become an abstract, textural ground, not a picture of the whole thing.
9. **Ben's texture method:** take an image, threshold it, and lay it as a luminance layer in a mid colour from the
   palette, so it makes a tonal layer between background and type. Its solid areas are the pockets where the
   subline and furniture sit. Layer a second threshold in another palette colour if it helps.

## Texture
10. **Use the Ink Machine's own print** (riso, screenprint, letterpress, stamp, photocopy) on type and image layers,
    plus its paper. Grain on top. (`inkm.js` is the machine's code, unchanged.)

## Ideas
11. **Data-driven, type-generated layers** in the spirit of the Opera Type Machine and Archive Machine, when they
    play into the story: fields of small type that bend, bunch or encode something from the brief.
12. Research references (Cosmos: "<subject> typographic poster") before designing; borrow layout and image ideas,
    never copy.
13. An object from the brief can stand in for part of a letter.
14. Aim: sharp, progressive, graphic-design-led. Fewer, bolder moves.

## References

Look at these before every poster. Borrow the move, never the poster.

### Ben's own posters (`site/showcase/`, Nos. 031–048; his Instagram grid is on @dailyposter.design)
The house style. What recurs:
- Headline as the image: condensed or grotesque caps, big, edge to edge, often bleeding off the top or bottom.
- Lines staggered left and right, or one word per grid row; the subline and furniture tucked into the gaps.
- One vivid colour as a full wash, the palette's dark for type, black and white for punch.
- Image used as texture: thresholded, posterised, duotoned, glitched or sliced into the grid (039, 041, 042, 044).
- An object from the brief interacting with the type: the crown in 034, the stone in 032, the solar panels in 047.
- Machine-made type fields for the moving posters (036, 040), and Ink Machine print or foil on the type (047, 048).
- Furniture always present and small: Daily Poster, No., date, source, in the corners.

### Cosmos, "typography poster" (screenshots Ben sent on 23 Nov 2026; not kept in the repo, as they're other designers' work)
Moves worth stealing:
- **Ink blocks behind type** (Design Museum "Where there is no order"): condensed caps staggered over rolled-ink bars;
  the print texture is the whole poster. Info set in four small columns along the bottom.
- **Crop the letters** (August, Vchop, Boom Room, Nitsa): giant type cut by the edges or by each other so it turns into
  shape; only just legible.
- **Object in the type** (FAST, Y, Joker): the type sits behind or around a single cut-out object or photo, and a
  stripe or colour runs through both.
- **Tiny notes in the gaps** (Extra Bold Upper-case, Somewhere In Be–tween, There Is Always A Bigger Picture):
  staggered condensed caps with small captions living in the negative space.
- **Edge furniture** (100 Graphic Design, Focus Absolute): information on all four edges, the side ones rotated.
- **Repetition and motion** (Pretty Fast, plane plane plane, Learning): the word repeated, blurred or overprinted
  to show movement or time.
- **Overprint** (yo la tengo, Paraíso): two flat inks multiplied where they cross.
- **Data as graphic** (How and Why to Resist Tyranny): a line graph and timestamps doing the work of an image.
- **Modular, filled letters** (Are You Lost, Love & Hope): letters drawn to fill the whole sheet in one colour on a
  wash, with grain.

## Earliest notes (No. 033, 4 Nov 2026)


### No. 033 v1, "Medicine Grown in Weightlessness" (4 Nov 2026), not posted
- Set type to its optical edges, not its font metrics. The baseline of "ness" was measured from
  the font's ascent and line height, so it sat well off the bottom margin. Measure the actual
  letter shapes (ink) and align those.
- Type always touches an edge. Cascade the parts left and right, each pushed hard against the
  left or right edge (and the big word onto the bottom margin), not floating in the middle.
- Keep the headline together. "Medicine grown in" read on its own, with the subline straight
  under it; the headline was split from its main word. The whole headline should read as one
  piece; the subline is separate and secondary.
- Colour: the obvious pairing (bright pink on the dark shade, pale tint for accents) felt
  crass and not harmonious. Be more considered: fewer colours at full strength, use the mid
  tone, think about weight and balance rather than the most contrasting pair.

### No. 033 v2 (4 Nov 2026)
- Better. Use fewer type sizes: aim for three across the headline.
- Wrong font: the big type had fallen back to a default serif. Canvas drawing only uses a web
  font once it's loaded, so load every face explicitly (document.fonts.load) before drawing.
- Idea from Ben: let an object from the brief stand in for part of a letter (the satellite as
  the dot of the i in "Weight").
