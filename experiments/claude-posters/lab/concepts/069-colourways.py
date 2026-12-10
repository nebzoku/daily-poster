#!/usr/bin/env python3
# No. 069 colourways: python3 concepts/069-colourways.py  → concepts/069-colourways.json
# Only the roles change between a, b and c (which palette colours play ground / middle / type).
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
VIVID, PALE, GREY, DARK = '#F33496', '#FFD9E6', '#7C6D72', '#370E21'
PAPER = '#FFF1F5'          # the pale taken towards white: a paper ground (Round 42)
HL = '#4BF761'
FURN = ['(Daily Poster)', '(No. 069)', '(Thursday 10 December)', '(The Guardian)']
S1 = "Museum of the Home director Sonia Solicari explores why recreated rooms move visitors in her new book, Real Rooms."
S2 = "From a poet's bedroom window to a stranger's kitchen table, museums rebuild homes so visitors can stand inside them."
S3 = "Are we simply nosy, or do rebuilt rooms let us feel a life once lived there?"
day = '2026-12-10'
IM = [f'media/{day}/image-01-2160.jpg', f'media/{day}/image-02-2160.jpg', f'media/{day}/image-06-2160.jpg',
      f'media/{day}/design-03-2160.jpg', f'media/{day}/design-04-2160.jpg', f'media/{day}/design-05-2160.jpg',
      f'media/{day}/design-07-2160.jpg', f'media/{day}/design-08-2160.jpg', f'media/{day}/design-09-2160.jpg',
      f'media/{day}/design-10-2160.jpg']

import random
random.seed(69)
BANDS = [[5, 4, 6, 5, 7, 5], [6, 5, 4, 7, 4, 6], [4, 7, 5, 4, 6, 6], [6, 4, 5, 6, 5, 6], [5, 6, 5, 16]]
order = [4, 0, 7, 5, 6, 2, 3, 1, 8]   # the open door, the 1857 bedroom, the cane chair ... (design-10, almost all shadow, left out)
cells = []
for i in range(sum(len(b) for b in BANDS)):
    im = order[i % len(order)]
    cells.append([im, round(random.uniform(0.25, 0.75), 2), round(random.uniform(0.3, 0.7), 2), round(random.uniform(1.0, 1.2), 2)])
c1 = dict(images=IM, bands=BANDS, bandH=5, cells=cells,
          bedroom=0, q=0.45, ropeRow=2, ropeSag=3.2, ropeW=12,
          furniture=FURN, subline=S2, finish='riso', stock='uncoated', hl=HL)
c2 = dict(crop=[0.3, 0.0, 0.62, 1.0], fx=0.5, q=0.2,
          split=[[3, 7], [6, 3], [7, 6], [0, 7]], slide=[5, 0, 3], gap=[30, 12, 2],
          swaps=[[[4, 16, 4], [20, 16, 4]], [[16, 28, 4], [24, 28, 4]]],
          extra=[[[8, 20, 4], [12, 8, 4], 'rot180'], [[16, 20, 4], [24, 8, 4], 'flipX']],
          ops=[[24, 4, 4, 'flipX'], [8, 8, 4, 'rot180'], [12, 12, 4, 'flipY'], [14, 26, 2, 'flipX']],
          blank=[[12, 0, 4], [16, 0, 4], [20, 0, 4], [24, 0, 4], [28, 0, 2], [30, 0, 2], [28, 2, 2], [30, 2, 2]], note=[12, 1],
          furniture=FURN, subline=S1, finish='foil-colour', stock='smooth', hl=HL)
c3 = dict(crop=[0.05, 0.05, 0.9, 0.87], fy=0.5, lo=0.02, hi=0.98, greenTag=0, furCol=1.25,
          furniture=FURN, subline=S3, finish='stamp', stock='photocopy', hl=HL)
ways = {
    'c1': {
        'a': {**c1, 'bg': PAPER, 'ink': DARK, 'type': DARK, 'rope': VIVID},
        'b': {**c1, 'bg': DARK, 'ink': PALE, 'type': PALE, 'rope': VIVID, 'lightInk': True},
        'c': {**c1, 'bg': PALE, 'ink': GREY, 'type': DARK, 'rope': VIVID},
    },
    'c2': {
        'a': {**c2, 'bg': PAPER, 'mid': '#F79ABE', 'type': VIVID, 'slot': DARK, 'edge': '#B1ABAD', 'dot': DARK, 'text': DARK},
        'b': {**c2, 'bg': DARK, 'mid': '#594E52', 'type': VIVID, 'slot': '#000000', 'edge': '#594E52', 'dot': PALE, 'text': PALE},
        'c': {**c2, 'bg': PALE, 'mid': '#BC9FA9', 'type': DARK, 'slot': VIVID, 'edge': '#BC9FA9', 'dot': DARK, 'text': DARK},
    },
    'c3': {
        'a': {**c3, 'bg': DARK, 'tones': [DARK, VIVID, PALE], 'type': '#FFFFFF', 'strip': PALE, 'text': DARK, 'tagBg': '#000000', 'tagInk': '#FFFFFF', 'tagX': '#FFFFFF'},
        'b': {**c3, 'bg': '#000000', 'tones': ['#000000', GREY, PALE], 'type': VIVID, 'strip': PALE, 'text': DARK, 'tagBg': PALE, 'tagInk': DARK, 'tagX': PALE},
        'c': {**c3, 'bg': DARK, 'tones': [DARK, GREY, VIVID], 'type': PALE, 'strip': PALE, 'text': DARK, 'tagBg': PALE, 'tagInk': DARK, 'tagX': PALE},
    },
}
json.dump(ways, open('069-colourways.json', 'w'), indent=1)
json.dump({'c1': 'the-bedroom-behind-the-rope', 'c2': 'a-room-with-a-past', 'c3': 'lie-down-in-history'}, open('069-names.json', 'w'), indent=1)
print('ok')
