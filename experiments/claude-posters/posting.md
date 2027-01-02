# Posting schedule

Ben's cadence (25 Nov 2026), once the account is up to date:

- **Day D:** the brief comes out (08:00 stories) and the morning concepts go to Ben; he picks.
- **Day D + 1:** the picked posters go out on the grid as ONE post (Ben, 27 Nov): a carousel with his favourite as the
  cover, then his other picks, each poster followed by its own close-ups (all four quarters for two posters, the top pair
  each when there are more, within Instagram's ten slides), in the 13:00 slot (the later slots are back-ups). On moving days the favourite's moving poster replaces its still on the grid, and Ben posts it by hand
  (with music), ideally in the 13:00 slot.
- **Day D + 2:** the favourite's making-of reel, posted by hand by Ben (with music), around 17:00. One reel a day.

A reel never goes out before its poster. Every morning run checks this file and the auto-poster's state
(`instagram/state.json`), and the concepts message tells Ben exactly what he has to post by hand that day (and
flags anything overdue). When Ben says he's posted something, mark it here.

**Nudges** (Ben, 25 Nov 2026): at the time of each by-hand post, nudge him with a push notification and resurface the
file to post (SendUserFile of the mp4, plus its caption in a code block). The morning run schedules these with
`send_later` into its own session for that day's by-hand items, at the planned times above.

## Reel trial, 28 Nov to 11 Dec 2026 (Ben, 28 Nov)

The making-of reels alternate day by day: one opens on the finished poster (finished-first, `REVEAL=1`), the next on
the empty artboard (artboard-first). By post date: 28 Nov 055 finished-first, 29 Nov 056 artboard-first, 30 Nov 057
finished-first, and so on to 11 Dec 068 artboard-first (the full list is `instagram/reel-trial.json`; `extras.py`
follows it). Post each reel with its caption as given (the #dailyposterNNN tag is how the numbers are matched).
The Instagram workflow snapshots every reel's views and engagement at 22:00 each day into `instagram/insights.json`;
on 14 Dec, `node scripts/instagram/insights.mjs --report` compares the two openings at about 72 hours old.

## By hand (Ben)

| Item | Brief | Due (D+1 poster / D+2 reel) | Plan | Posted |
| --- | --- | --- | --- | --- |
| 050 The Summer Bottled Early, making-of reel | 21 Nov | 23 Nov | | posted (over 1,000 views) |
| 051 The Long Road's Quiet Pause, making-of reel | 22 Nov | 24 Nov (overdue) | Wed 25 Nov, 12:00 | posted (Ben, 26 Nov) |
| 052 Morris by Day Himself by Night, making-of reel | 23 Nov | 25 Nov (its poster goes out 13:00 today) | Wed 25 Nov, 17:00 | posted (Ben, 26 Nov) |
| 054 Back From Functional Extinction, moving poster (9:16) | 25 Nov | 26 Nov | Thu 26 Nov, 13:00 | posted (Ben, 26 Nov) |
| 053 Catch Mercury Before Sunrise, making-of reel | 24 Nov | 26 Nov | Thu 26 Nov, 17:00 | posted (Ben, 26 Nov) |
| 054 Back From Functional Extinction, making-of reel | 25 Nov | 27 Nov | Fri 27 Nov, 17:00 | posted (Ben, 28 Nov) |
| 055 Caught Between Road and Rope, making-of reel (Ben, 28 Nov: this one instead of The Ball Never Landed; first trial opening on the finished poster, REVEAL=1) | 26 Nov | 28 Nov | Sat 28 Nov, 17:00 | posted (Ben, 29 Nov: did worse than the artboard-first reels; a Saturday) |
| 056 Where No Road Reaches (illustrated), making-of reel | 27 Nov | 29 Nov | Sun 29 Nov, 17:00 | |
| 057 A Millimetre at a Time, making-of reel | 28 Nov | 30 Nov | Mon 30 Nov, 17:00 | |
| 058 Born Into Warm Water, making-of reel (artboard-first) | 29 Nov | 1 Dec | Tue 1 Dec, 17:00 | |
| 059 Patience Beneath Our Feet, making-of reel (finished-first; Ben, 30 Nov: the other pick gets the making-of, so people see both) | 30 Nov | 2 Dec | Wed 2 Dec, 17:00 | |
| 059 Worms Moved the Earth, moving poster as a Reel (9:16, deliver/motion/059-c5-a-motion-reel.mp4; Ben, 30 Nov: 059's one grid post) | 30 Nov | 1 Dec | Tue 1 Dec, 13:00 | |
| 060 Cracks in the Perfect Lock, making-of reel | 1 Dec | 3 Dec | Thu 3 Dec, 17:00 | |
| 061 Beneath the Chalk a Current, making-of reel (finished-first) | 2 Dec | 4 Dec | Fri 4 Dec, 17:00 | |
| 062 A Trillion Glimpses of Home, making-of reel (artboard-first) | 3 Dec | 5 Dec | Sat 5 Dec, 17:00 | |
| 063 The Wild Gets Right of Way, making-of reel (finished-first; Ben, 4 Dec: the reel stays with concept 3 though 1B leads the carousel) | 4 Dec | 6 Dec | Sun 6 Dec, 17:00 | |
| 064 A Diamond in the Rough, moving poster as a Reel (9:16, deliver/motion/064-c2-a-motion-reel.mp4; Ben, 5 Dec: 2A moves, 1B gets the making-of, so the two reels differ) | 5 Dec | 6 Dec | Sun 6 Dec, 13:00 (the day's grid post; no carousel on a moving day) | |
| 064 Pressure Made This Star, making-of reel (artboard-first) | 5 Dec | 7 Dec | Mon 7 Dec, 17:00 | |
| 065 Soft Gold From Angus, making-of reel (finished-first; site/media/ig/065-soft-gold-from-angus-making-of.mp4) | 6 Dec | 8 Dec | Tue 8 Dec, 17:00 | |
| 066 A Forgotten Palace Wakes, making-of reel (artboard-first; site/media/ig/066-a-forgotten-palace-wakes-making-of.mp4) | 7 Dec | 9 Dec | Wed 9 Dec, 17:00 | |
| 067 Twelve Months of Luck, making-of reel (finished-first; Ben, 8 Dec: 3C leads the carousel, the reel is concept 1's; site/media/ig/067-twelve-months-of-luck-making-of.mp4) | 8 Dec | 10 Dec | Thu 10 Dec, 17:00 | |
| 068 The Chemistry of Stamina, making-of reel (artboard-first; site/media/ig/068-the-chemistry-of-stamina-making-of.mp4) | 9 Dec | 11 Dec | Fri 11 Dec, 17:00 | |
| 069 The Bedroom Behind the Rope, making-of reel (artboard-first; Ben, 10 Dec: the reel is 1B's though 2A leads the carousel; site/media/ig/069-the-bedroom-behind-the-rope-making-of.mp4) | 10 Dec | 12 Dec | Sat 12 Dec, 17:00 | |
| 070 The Road Well Taken, making-of reel (artboard-first; the carousel's lead; site/media/ig/070-the-road-well-taken-making-of.mp4) | 11 Dec | 13 Dec | Sun 13 Dec, 17:00 | posted (Ben, 13 Dec; a comment asked how the pixel-to-ASCII was done) |
| 071 A Sky Full of Geminids, moving poster as a Reel (9:16, lab/deliver/motion/071-c2-b-motion-reel.mp4, the threshold version; Ben, 12 Dec: chosen over the moving 1B and the luminance 2D; the two stills go out as the 13:00 carousel) | 12 Dec | 13 Dec | Sun 13 Dec, 19:30 (Ben, 12 Dec: the 13:00 slot goes to the carousel of the two stills) | |
| 071 December's Slow Rain of Light, making-of reel ending on its motion (artboard-first; Ben, 14 Dec: the Geminids reel felt repetitive after its moving poster, so the rain poster gets the making-of; site/media/ig/071-decembers-slow-rain-of-light-making-of.mp4) | 14 Dec | 14 Dec | Mon 14 Dec, evening | sent to Ben 14 Dec |
| 072 A Fir Built Atom by Atom, making-of reel (artboard-first; site/media/ig/072-a-fir-built-atom-by-atom-making-of.mp4) | 13 Dec | 15 Dec | Tue 15 Dec, 17:00 | |
| 073 Six Hundred Balloons Lift a Home, making-of reel (artboard-first; Ben, 14 Dec: the reel is 1C's though 3A leads the carousel; site/media/ig/073-six-hundred-balloons-lift-a-home-making-of.mp4) | 14 Dec | 16 Dec | Wed 16 Dec, 17:00 | |
| 074 A River Runs Through Money, making-of reel (artboard-first; Ben, 15 Dec: the reel is 2A's though 3A leads the carousel; site/media/ig/074-a-river-runs-through-money-making-of.mp4) | 15 Dec | 17 Dec | Thu 17 Dec, 17:00 | |
| 075 Mind Over Mould, making-of reel (artboard-first; Ben, 16 Dec: the reel is 1A's though 2B leads the carousel; site/media/ig/075-mind-over-mould-making-of.mp4) | 16 Dec | 18 Dec | Fri 18 Dec, 17:00 | sent to Ben 16 Dec |
| 076 Fly Me to Mexico, making-of reel (artboard-first; Ben, 17 Dec: the reel is 1E's though 2B leads the carousel; site/media/ig/076-fly-me-to-mexico-making-of.mp4) | 17 Dec | 19 Dec | Sat 19 Dec, 17:00 | sent to Ben 17 Dec |
| 077 Time Flies When You're Older, making-of reel of 1C (dark ground; Ben, 18 Dec: the reel is 1C's while 1A leads the carousel and is the archive image; artboard-first, 28.7 s; site/media/ig/077-time-flies-when-youre-older-making-of.mp4) | 18 Dec | 20 Dec | Sun 20 Dec, 17:00 | sent to Ben 18 Dec |
| 078 Ice Age Survivor Underfoot, making-of reel of 3C (artboard-first, no node graph by the trial; Ben, 19 Dec: moved from 1A to 3C after 1A's leg; 3C also leads the carousel, his call; site/media/ig/078-ice-age-survivor-underfoot-making-of.mp4) | 19 Dec | 21 Dec | Mon 21 Dec, 17:00 | sent to Ben 19 Dec |
| 079 The Moon Draws Near, moving poster as a Reel (1B, the turning moon with the words drawing in, Ben 20 Dec; 9:16: lab/deliver/motion/079-c1-b-motion-reel.mp4, cover 079-c1-b-motion-reel-cover.jpg; no carousel on a moving day, Round 61) | 20 Dec | 21 Dec | Mon 21 Dec, 13:00 | sent to Ben 20 Dec |
| 079 Closest Moon in Eight Years, making-of reel of 3C (Ben, 20 Dec: the reel goes to concept 3, not the moving poster; artboard-first, 23.1 s; site/media/ig/079-closest-moon-in-eight-years-making-of.mp4) | 20 Dec | 22 Dec | Tue 22 Dec, 17:00 | sent to Ben 20 Dec |
| 080 First Seaside Visitors, making-of reel of 8C (Ben, 21 Dec: in place of 9B's, "more interesting to see"; 7A leads the carousel, Round 86; artboard-first, 29.1 s, with the texture close-up; site/media/ig/080-first-seaside-visitors-making-of.mp4; 9B's reel is out of date: the poster is now 9E; remake it, with the texture close-up, before using it) | 21 Dec | 23 Dec | Wed 23 Dec, 17:00 | sent to Ben 21 Dec |
| 081 Beneath Alexander's Classroom Floor, making-of reel of 2A (3B leads the carousel, Round 86; artboard-first, 26.5 s, with the node graph by the trial; site/media/ig/081-beneath-alexanders-classroom-floor-making-of.mp4) | 22 Dec | 24 Dec | Thu 24 Dec, 17:00 | sent to Ben 22 Dec |
| 082 Both Halves Come Home, making-of reel of 1C (3E leads the carousel, Round 86; artboard-first, 22.6 s, with the texture close-up; site/media/ig/082-both-halves-come-home-making-of.mp4) | 23 Dec | 25 Dec | Fri 25 Dec, 17:00 | sent to Ben 23 Dec |
| 083 Ninety-Four Billion Letters of Mistletoe, making-of reel of 3C (Ben, 24 Dec: the reel is 3C's; made 26 Dec when he asked for today's reel; artboard-first, 23.9 s, with the ink close-up; site/media/ig/083-ninety-four-billion-letters-of-mistletoe-making-of.mp4) | 24 Dec | 26 Dec | Sat 26 Dec, evening | sent to Ben 26 Dec |
| 084 When the Crabs Come Marching, making-of reel of 1B (2B leads the carousel, Round 86; artboard-first, 23.3 s, with the ink close-up; site/media/ig/084-when-the-crabs-come-marching-making-of.mp4) | 25 Dec | 27 Dec | Sun 27 Dec, 17:00 | sent to Ben 25 Dec |
| 085 Dreaming of a White Summer, making-of reel of 3A (Ben, 26 Dec: concept 3 gets the reel; 1B leads the carousel, Round 86; artboard-first, remade 26 Dec (Ben: the grid lines and dots going in, then only the changed rectangles, STYLE Round 110), 29.4 s, with the ink close-up; site/media/ig/085-dreaming-of-a-white-summer-making-of.mp4) | 26 Dec | 28 Dec | Mon 28 Dec, 17:00 | sent to Ben 26 Dec (remade version) |
| 086 Deck the Glass with Brine, making-of reel of 1B (3C leads the carousel, Round 86; artboard-first, 17.1 s, the no-graph arm of the node-graph trial; site/media/ig/086-deck-the-glass-with-brine-making-of.mp4) | 27 Dec | 29 Dec | Tue 29 Dec, 17:00 | sent to Ben 27 Dec |
| 087 Party Like It's December, moving poster as a Reel (1B, the lamps going out and on again row by row; 9:16: lab/deliver/motion/087-c1-b-motion-reel.mp4, cover 087-c1-b-motion-reel-cover.jpg; no carousel on a moving day, Round 61; 3A and 2C also move in the archive, Ben 28 Dec) | 28 Dec | 29 Dec | Tue 29 Dec, 13:00 | sent to Ben 28 Dec |
| 087 Thirty-One Nights of Music, making-of reel of 3A (Round 86: the reel goes to another pick than the moving poster; artboard-first, 28.7 s at REEL_SPEED 0.69, ending on its motion; site/media/ig/087-thirty-one-nights-of-music-making-of.mp4) | 28 Dec | 30 Dec | Wed 30 Dec, 17:00 | sent to Ben 28 Dec |
| 088 Let It Glow, making-of reel of 5E (4A leads the carousel, Round 86; artboard-first, 28.5 s at REEL_SPEED 0.7, built element by element on the doubled grid; site/media/ig/088-let-it-glow-making-of.mp4) | 29 Dec | 31 Dec | Thu 31 Dec, 17:00 | sent to Ben 29 Dec |
| 089 The Year Ends in White, making-of reel of 6H (7C leads the carousel, Round 86; artboard-first, 28.8 s at REEL_SPEED 0.6, remade 30 Dec without the node graph (Ben: the pictures are minor here; not in the trial) and with the pills drawn one at a time; site/media/ig/089-the-year-ends-in-white-evening-paper-making-of.mp4) | 30 Dec | 1 Jan | Fri 1 Jan, 11:00 (New Year's Day, staggered with Picture to poster at 17:00, Ben 30 Dec) | posted (Ben, 1 Jan) |
| Picture to poster, round-up reel (064, 087, 070, 089, 068, 062, 069, 051, 083; 11.4 s, silent, cut to 126 bpm for Justice's Flower In A Hurricane, which Ben adds in the app from a downbeat; lab/roundup.py, caption in lab/roundup-src/caption.txt; site/media/ig/roundup-picture-to-poster.mp4) | n/a | n/a | Fri 1 Jan, 17:00 (New Year's Day, after 089's reel at 11:00, Ben 30 Dec) | sent to Ben 30 Dec |
| 090 Five Thousand Lights Rewrite the Sky, making-of reel of 3A (Ben, 31 Dec: concept 2 or 3 gets the reel as the more complex builds; 2A leads the carousel, 1E his favourite; artboard-first, 28.1 s at REEL_SPEED 0.74, remade 31 Dec with the strip copied and pulled down (Round 116), with the ink close-up; site/media/ig/090-five-thousand-lights-rewrite-the-sky-making-of.mp4) | 31 Dec | 2 Jan | Sat 2 Jan, 17:00 | sent to Ben 31 Dec |
| 091 Thousands Meet the Winter Sea, making-of reel of 2I (3J leads the 2 Jan carousel, Round 86; artboard-first, 21.7 s, the first row typed whole in one box and duplicated down the page, six dots copied one by one then a jump cut to the whole crowd, the frost hat drawn in by hand (Ben, 1 Jan), with the ink close-up; not from a scamp, so not in the graph trial; site/media/ig/091-thousands-meet-the-winter-sea-making-of.mp4) | 1 Jan | 3 Jan | Sun 3 Jan, 17:00 | sent to Ben 1 Jan |
| 092 A Thousand Roses Hold Their Breath, making-of reel of 2A (3D leads the 3 Jan carousel, Round 86; artboard-first, 28.6 s, the three rose photos dropped into place and cut to two tones before the headline is typed round them; not from a scamp, so not in the graph trial; site/media/ig/092-a-thousand-roses-hold-their-breath-making-of.mp4) | 2 Jan | 4 Jan | Mon 4 Jan, 17:00 | sent to Ben 2 Jan |

## Automatic (auto-poster), as queued on 25 Nov

- Wed 25 Nov: 052 Every Wall Became a Garden 10:30, 052 Morris by Day Himself by Night 13:00, 052 A Workman's House
  of Wonder 16:00, 053 Catch Mercury Before Sunrise 19:00, 053 The Smallest Planet Steps Out 21:30.
- Thu 26 Nov: 053 Chasing Light Near the Sun (first slot, a day late). From Fri 27 Nov the grid is on the normal
  rhythm: No. 055's picks (brief 26 Nov) go out on 27 Nov: 1A The Ball Never Landed, 3C Caught Between Road and Rope (stills, automatic).
- From 27 Nov, one grid post a day: 055's picks (1A, 3C) together at 13:00 on 27 Nov; 056's on Sat 28 Nov: 6B illustrated Where No Road Reaches as the cover, then 7A, 2B and 3A.
- Mon 30 Nov, 13:00: 058's picks as one carousel: 2C Born Into Warm Water as the cover, then 1C Forty Years Then One Calf, each with all four close-ups.
- Sun 29 Nov, 13:00: 057's picks as one carousel: 1B A Millimetre at a Time as the cover, then 2C The Ground Gives Way Slowly and 3C Seen From Orbit Cities Settle, each with its close-ups.
- Wed 2 Dec, 13:00: 060's picks as one carousel: 4B Cracks in the Perfect Lock as the cover, then 2B Unbreakable on Paper Only, each with all four close-ups.
- Tue 1 Dec: 059 posts nothing automatically. Ben posts 5A Worms Moved the Earth by hand as a Reel; 4A Patience Beneath Our Feet stays in the archive and is seen through its making-of reel on Wed.
- Thu 3 Dec, 13:00: 061's picks as one carousel: 3C Beneath the Chalk a Current as the cover, then 2A Clear Water Remembers Its Way and 1A Rare Rivers Run Clear Again, each with its top pair of close-ups.
- Fri 4 Dec, 13:00: 062's picks as one carousel: 1A Super Passive Black Hole as the cover (Ben, 3 Dec: leads now the headline is stronger), then 2A A Trillion Glimpses of Home, each with all four close-ups (Ben, 3 Dec: ten slides at most, so two posters; 3C The Dark Between the Stars is archive only).
- Sat 5 Dec, 13:00: 063's picks as one carousel (Ben, 4 Dec: all three): 1B Bridge Over Troubled Traffic as the cover, then 3C The Wild Gets Right of Way and 2B A Bridge for the Wild, each with its top pair of close-ups.
- Sun 6 Dec: 064 posts nothing automatically (a moving day, like 059: Ben, 5 Dec). Ben posts 2A A Diamond in the Rough by hand as a Reel at 13:00; 1B Pressure Made This Star and 3A Born One Hundred Miles Down stay in the archive (archiveOnly), 1B seen through its making-of reel on Mon 7 Dec.
- Mon 7 Dec, 13:00: 065's picks as one carousel: 5A Soft Gold From Angus as the cover, then 6A The Softest Comeback and 7A Have You Any Cashmere?, each with its top pair of close-ups.
- Tue 8 Dec, 13:00: 066's picks as one carousel: 2B A Forgotten Palace Wakes as the cover, then 1C Salons Rise From Ruin and 3C Once Upon a Whim, each with its top pair of close-ups.
- Wed 9 Dec, 13:00: 067's picks as one carousel: 3C Fortune on the Wall as the cover, then 2A The Year Everyone Wanted and 1A Twelve Months of Luck, each with its top pair of close-ups.
- Thu 10 Dec, 13:00: 068's picks as one carousel: 3B The Chemistry of Stamina as the cover, then 1C A Horse of Another Fuel and 2A Born to Run on Sulfur, each with its top pair of close-ups.
- Fri 11 Dec, 13:00: 069's picks as one carousel: 2A A Room With a Past as the cover (re-set with tiles of the type swapped and turned, Ben, 10 Dec), then 1B The Bedroom Behind the Rope and 3A Lie Down in History, each with its top pair of close-ups.
- Sat 12 Dec, 13:00: 070's picks as one carousel: 3A The Road Well Taken as the cover, then 1B An Hour of Headlights and 2A Ode to the M62, each with its top pair of close-ups.
- Sun 13 Dec, 13:00: 071's two stills as one carousel (Ben, 12 Dec, overriding Round 61 for this day): 4A Make a Wish on Gemini (the photograph as shot) as the cover, then 1B December's Slow Rain of Light, each with its close-ups. Ben posts 2B A Sky Full of Geminids (threshold, moving) by hand at 19:30.
- Mon 14 Dec, 13:00: 072's picks as one carousel: 2C A Fir Built Atom by Atom as the cover, then 1C The Smallest Tree Twinkles (the photograph as shot, re-set with the tree straightened), each with its close-ups.
- Tue 15 Dec, 13:00: 073's picks as one carousel: 3A A House Learns to Fly as the cover (Ben, 14 Dec: concept 3 leads so the grid's covers vary; the making-of reel is 1C's), then 1C Six Hundred Balloons Lift a Home and 2D No Place Like Sky, each with its top pair of close-ups.
- Wed 16 Dec, 13:00: 074's picks as one carousel: 3A Wings Over the Water as the cover (the banknote-in-the-beak version, 4A; Ben, 15 Dec: it leads; the making-of reel is 2A's), then 2A A River Runs Through Money and 1E Notes of a Feather (black ink on turquoise card, in place of 1A), each with its top pair of close-ups.
- Thu 17 Dec, 13:00: 075's picks as one carousel: 2B One Cell Finds the Way as the cover (Round 86: the making-of reel is 1A's), then 1A Mind Over Mould and 3C The Blob That Maps, each with its top pair of close-ups.
- Fri 18 Dec, 13:00: 076's picks as one carousel: 2B Millions Arrive on Paper Wings as the cover (Round 86: the making-of reel is 1E's), then 1E Fly Me to Mexico (black on the vivid card) and 3C They Give Us Joy (quotation marks removed), each with its top pair of close-ups.
- Sat 19 Dec, 13:00: 077's picks as one carousel: 1A Time Flies When You're Older as the cover (Ben, 18 Dec: 1A leads and is the archive image; the making-of reel is 1C's), then 3A The Long Shortening of Years (re-set 18 Dec: one word per line centred, one dark-green ink, the words revealed by the year mosaic), each with all four close-ups.
- Sun 20 Dec, 13:00: 078's picks as one carousel: 3C Ice Age Survivor Underfoot as the cover (Ben, 19 Dec: 3 leads, and the making-of reel is 3C's too), then 2B The Naming of the Shrew, each with all four close-ups (1A Small Enough to Miss removed, Ben, 19 Dec: not up to standard).
- Mon 21 Dec: 079 posts nothing automatically (a moving day, Round 61). Ben posts 1B The Moon Draws Near by hand as a Reel at 13:00; 2A Bright Moon Rising and 3C Closest Moon in Eight Years stay in the archive (archiveOnly).
- Tue 22 Dec, 13:00: 080's four picks as one carousel: 7A Harbours Full of Sail as the cover (Round 86: the making-of reel is 8C's), then 9E Before the Traffic Came and 8C First Seaside Visitors, each with its top pair of close-ups, then 10C Once Upon a Townscape on its own (ten slides at most).
- Fri 18 Dec, 08:00 stories: posted TWICE (runs 50253453596 at 08:07 and 50253856157 at 08:13 London). Two queued runs; the second checked out the commit it was triggered at, before the first saved state.json, and its own save then failed silently. Fixed the same day in .github/workflows/instagram.yml (read the latest log before posting; fail loudly when the log can't be saved). Instagram's API can't delete stories: Ben can delete the second set in the app, or let it expire.
- Wed 23 Dec, 13:00: 081's picks as one carousel: 3B Stones That Remember Aristotle as the cover (Ben, 22 Dec, left the order to us; the making-of reel is 2A's, Round 86), then 2A Beneath Alexander's Classroom Floor, each with all four close-ups.
- Thu 24 Dec, 13:00: 082's picks as one carousel: 3E Catch a Falling Starship (black on the magenta card) as the cover (Round 86: the making-of reel is 1C's), then 1C Both Halves Come Home, each with all four close-ups.
- Fri 25 Dec, 13:00: 083's picks as one carousel: 1B Mistletoe and Genome as the cover (Ben, 24 Dec: 1 leads; the making-of reel is 3C's), then 2B Kiss Me Under 94 Billion Letters and 3C Ninety-Four Billion Letters of Mistletoe, each with its top pair of close-ups. 2B does not move (Ben).
- Sat 26 Dec, 13:00: 084's picks as one carousel: 2B Deck the Island in Red as the cover (Round 86: the making-of reel is 1B's), then 1B When the Crabs Come Marching, each with all four close-ups.
- Sun 27 Dec, 13:00: 085's picks as one carousel: 1B Snow Falls on the Southern Summer as the cover (Ben, 26 Dec: concept 3 gets the making-of reel, so 1B leads, Round 86), then 3A Dreaming of a White Summer, each with all four close-ups.
- Mon 28 Dec, 13:00: 086's picks as one carousel: 3C Pass the Brine as the cover (Round 86: the making-of reel is 1B's), then 1B Deck the Glass with Brine, each with all four close-ups.
- Tue 29 Dec: 087 posts nothing automatically (a moving day, Round 61). Ben posts 1B Party Like It's December by hand as a Reel at 13:00; 3A Thirty-One Nights of Music and 2C The Month That Never Sleeps stay in the archive (archiveOnly), 3A seen through its making-of reel on Wed 30 Dec.
- Wed 30 Dec, 13:00: 088's picks as one carousel: 4F Fireballs Ring in the Year (magenta burns; folds added 30 Dec) as the cover (Round 86: the making-of reel is 5E's), then 5E Let It Glow and 6B The Year Ends in Fire, each with its top pair of close-ups.
- Thu 31 Dec, 13:00: 089's picks as one carousel: 7G The Polar Express Arrives (the marker on blue tape over a running paragraph) as the cover (Ben, 30 Dec; the making-of reel is 6H's, Round 86), then 6H The Year Ends in White and 2A Frost at Midnight, each with its top pair of close-ups.
- Fri 1 Jan, 13:00: 090's picks as one carousel: 2A A Harbour Full of Stars as the cover (Ben: the making-of reel is 3A's), then 1E Twinkle Twinkle Little Drone (black on the green card, sugarplum drone and strip) and 3A Five Thousand Lights Rewrite the Sky, each with its top pair of close-ups.
- Sat 2 Jan, 13:00: 091's picks as one carousel: 3J A New Year Begins in Ice (fold lines added, the top reflective band in frost) as the cover (Round 86: the making-of reel is 2I's, his favourite), then 2I Thousands Meet the Winter Sea (ruby ground, the day's copy as a running wall, fold lines added), each with all four close-ups.
- Sun 3 Jan, 13:00: 092's picks as one carousel: 3D The Floats Wait for Sunshine as the cover (Round 86: the making-of reel is 2A's, his favourite), then 2A A Thousand Roses Hold Their Breath, each with all four close-ups.
