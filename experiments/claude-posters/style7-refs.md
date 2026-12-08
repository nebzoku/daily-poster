# Style 7: the 32 x 32 grid, tiled and mosaic layouts (Ben, 8 Dec 2026, an idea to test)

Ben's idea: turn the grid up from 8 x 8 to 32 x 32 (each brief-grid cell split into 4 x 4) and build more complex tiled
and mosaic layouts on it. His six reference screenshots (other designers' work, from his Pinterest "Design" board) are
kept ENCRYPTED, never as images in this public repo: `illo-refs/style7.tar.enc`, sealed to the "b" pack's key
(open in a workflow with `node scripts/illo-pack.mjs decrypt b <out.tar> style7` and ILLO_REFS_KEY). The moves, in
words, so the morning runs can use them. Borrow moves, never the posters (Round 66).

1. **Contact sheet with a drawn line over it.** A dense grid of small black-and-white photo cells, varied sizes and
   aspect ratios on a fine grid, small captions under each cell, a big date block taking the space of four cells, and
   a long text column filling a cell run at the foot. Over everything, one bright line drawing (a branching outline,
   like roots or veins) in a single acid colour, crossing every cell.
2. **Outlined serif headline with numbered tags, over a collage of forms.** Huge serif words with a thick pale
   keyline round them, tiny black boxed numbers and x marks pinned round the letter outlines like registration or
   measuring points; behind, a collage of yellow forms, time cards and thresholded photo scraps squared to the grid;
   small type in black reversed boxes; a word running vertically up the edge.
3. **Sliding-puzzle tiles.** The sheet cut into a regular grid of square-cornered tiles (about 7 x 10), tiny black
   dots where tile corners meet; a big serif text set across the whole sheet, then tiles blanked, swapped or shifted so
   the words break mid-letter at the tile edges and only fragments read; a few tiles hold small notes; a fine hand line
   loops across several tiles; one tile at the corner missing (black), as in a puzzle with a gap.
4. **Repeated bands on a technical grid.** The same block of three heavy grotesque lines repeated down the sheet in
   bands, each sitting on a grey bar; flat colour blocks of different sizes snapped to a fine grid behind; thin guide
   lines, crosshair dots, ellipses and leader lines in red and blue; small info lines in a row above each band.
5. **Pixel mosaic over type.** A big outlined (inline) capital headline over layered small type; a bright cyan mosaic
   of stepped square cells (a shape built only from grid cells) grows across it, the letters switching colour inside
   the mosaic; some cells solid black, some letters boxed singly in black; clusters of small ringed dots.
6. **Board overview** (his Design board): fluorescent duotones, colour fields cut into tall grid cells with
   thresholded texture in a few, glitched/torn letterforms, rotated small type up the edges.

## What the 32 x 32 grid gives (for the toolkit)
- Cells of (W - 2M) / 32 x (H - 2M) / 32 = 32.75 x 46.75 px; every brief-grid line is every fourth line.
- Tiles, mosaics and image cells snap to it, so many small elements still line up (Round 48's doubled grid, taken
  further). Type sizes stay multiples of 8; small type still 16 px.

## Tests
- `lab/concepts/t7g-c1..c3.tpl.js` on old briefs (063, 061, 059): sliding tiles, a contact-sheet mosaic, a pixel mosaic
  over type.
