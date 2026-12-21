# Inspiration digests

Every Monday a scheduled task (the "Weekly moodboard") reads the sources below, looks at the new work, and writes
`inspiration/<YYYY>-w<NN>.md`: the MOVES worth borrowing, never copies of the work. Ben gets a private moodboard of
the week's picks. The morning poster runs read the latest digest (STYLE.md, "Inspiration digest").

These are other designers' works and this repo is public: the digests hold descriptions of moves and a link to each
source, never the images, frames or films themselves.

## Sources (edit this list to change what the agent reads)
- Ben's Pinterest board (his own picks, saved from Savee, Cosmos and anywhere else):
  https://www.pinterest.com/benharwood/design/ . Pinterest refuses automated reading of the page, so it's read through
  the API: the "Pinterest moodboard" workflow (`.github/workflows/inspiration-pinterest.yml`,
  `scripts/inspiration-pinterest.mjs`, Ben's "Daily Poster Moodboard" app, read-only) writes the moves in words to
  `inspiration/pinterest/<year>-w<week>.md` early each Monday. Fold them in; they are Ben's own eye, so weight them most.
  **The pictures themselves** (Ben, 21 Dec 2026: the descriptions don't do it on their own) are saved by the same workflow
  to `pinterest/` in the private repo nebzoku/daily-poster-fonts, as `<pin id>.<ext>` with an `index.json` (date, title,
  link, file). Clone it outside this repo (or run `python3 lab/private_fonts.py`, which puts it in the gitignored
  `lab/fonts-private/`), look at every pin before writing about it, trust the picture over the words, and put the pins in
  Ben's private moodboard. If the repo or a picture can't be reached, use the words and say so. Never copy a pin into
  this repo, `site/` or a poster.
- Are.na channel (optional, if Ben starts one): ADD-LINK-HERE
- Siteinspire: https://www.siteinspire.com
- The Brand Identity: https://the-brandidentity.com
- Brands in Motion (motion, brand films): https://www.brandsinmotion.xyz (dated index; each entry has a GIF preview)
- Instagram @brands.in.motion (motion): read early each Monday by the "Instagram motion notes" workflow
  (`.github/workflows/inspiration-ig.yml`, `scripts/inspiration-ig.mjs`) through the Instagram API's business
  discovery, from the auto-poster's account. It looks at a strip of frames from each new film and writes the moves in
  words to `inspiration/instagram/<year>-w<week>.md`; the moodboard folds them into the Motion section. More accounts:
  add them to IG_ACCOUNTS in that workflow.

## Digest format
One heading per category, 3 to 6 moves each, one line per move, each with its source link:
Typography · Layout and grid · Imagery and treatment · Collage and material · Colour and print · Motion (what moves,
timing and easing, transitions, what holds still) · One wildcard. Then "Try this week": three concrete moves for the
morning concepts, written so the poster run can act on them with the toolkit in lab/.
