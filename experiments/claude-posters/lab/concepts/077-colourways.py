#!/usr/bin/env python3
"""No. 077 colourways: A-C swap which palette colours play ground / middle / type. make.py adds D (and E on c1)."""
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))

LIME, PALE, MID, DARK, HL = '#B5E643', '#DBECC1', '#6F7467', '#192400', '#473CED'
PAPER, WHITE = '#F2F5EC', '#FFFFFF'
FURN = ['(Daily Poster)', '(No. 077)', '(Friday 18 December)', '(The Guardian)']
SUB1 = 'Physicist Jim Al-Khalili explains why the years seem to shorten as we grow older.'

c1 = dict(finish='crisp', stock='newsprint', lines=['TIME FLIES WHEN', 'YOU\u2019RE OLDER'], gap=30,
          ages=[8, 32, 64], info=['One year is 1/8 of a life so far', 'One year is 1/32 of a life so far',
                                  'One year is 1/64 of a life so far'],
          infoCol=4, furnCol=16, subCol=23, smallRow=9, furniture=FURN, subline=SUB1, hl=HL)
cw1 = {
    'a': {**c1, 'paper': PAPER, 'bar': LIME, 'type': DARK, 'typeOn': DARK, 'text': DARK, 'marks': '#ACAEA9', 'card': LIME},
    'b': {**c1, 'paper': PALE, 'bar': DARK, 'type': DARK, 'typeOn': PALE, 'text': DARK, 'marks': '#A1AD8D'},
    'c': {**c1, 'paper': DARK, 'bar': LIME, 'type': PALE, 'typeOn': DARK, 'text': PALE, 'marks': '#50534A'},
}

c2 = dict(finish='copy', stock='photocopy', lines=['ANATOMY OF A', 'PASSING HOUR'], gap=60, word=0.5, lead=0.22,
          scale=0.66, axis=0.49, frameTop=0.15, tableCut=0.79, sideCut=[0.7, 0.33, 0.67], neckY=0.54, gapTop=40, lo=0.02, hi=0.9, thr=0.3,
          band=3, minor=1, barW=6, labels=[0, 15, 45, 60], furniture=FURN, subline=SUB1, hl=HL)
cw2 = {
    'a': {**c2, 'bg': DARK, 'ink': LIME, 'type': LIME, 'text': PALE},
    'b': {**c2, 'bg': MID, 'ink': PALE, 'type': PALE, 'text': PALE},
    'c': {**c2, 'bg': LIME, 'ink': DARK, 'type': DARK, 'text': DARK},
}

L3, L5 = ['The long', 'shortening', 'of years'], ['The', 'long', 'shortening', 'of', 'years']
# Ben, 18 Dec: option 3 (one word per line, the centred stretch) replaces the split layout as 3A-D
c3 = dict(finish='screen', stock='uncoated', lines=L5, layout='stretch5', small={'mode': 'beside', 'i': 3}, gap=20, years=80,
          tags=[1, 2, 3, 5, 10, 20, 40], smallRow=26, furnCol=16, subCol=23, strips=True,
          furniture=FURN, subline=SUB1, hl=HL)
cw3 = {
    'a': {**c3, 'paper': PAPER, 'years1': LIME, 'type': '#000000', 'text': DARK, 'strip': PAPER},
    'b': {**c3, 'paper': WHITE, 'years1': PALE, 'type': DARK, 'text': DARK, 'strip': WHITE},
    'c': {**c3, 'paper': LIME, 'years1': PALE, 'type': DARK, 'text': DARK, 'strip': LIME},
}

# Ben, 18 Dec: 3A is the one-green-ink masked version in the dark green (option g3); the black-ink A is option o3
cw3_black_a = dict(cw3['a'])
cw3['a'] = {**cw3['a'], 'mask': True, 'years1': DARK, 'hl': DARK, 'text': DARK, 'type': DARK}

ways = {'c1': cw1, 'c2': cw2, 'c3': cw3}
extra = os.environ.get('ONLY')
json.dump(ways if not extra else {extra: ways[extra]}, open('077-colourways.json', 'w'), indent=1)
opts = {
    'o1': {**cw3_black_a, 'layout': 'split', 'lines': L3, 'small': {'mode': 'split'}},
    'o2': {**cw3_black_a, 'layout': 'stretch3', 'lines': L3, 'small': {'mode': 'between', 'a': 0, 'b': 1}},
    'o3': {**cw3_black_a, 'layout': 'stretch5', 'lines': L5, 'small': {'mode': 'beside', 'i': 3}},
    'o4': {**cw3_black_a, 'layout': 'centredTB', 'lines': L3, 'small': {'mode': 'between', 'a': 1, 'b': 2}},
    'o5': {**cw3_black_a, 'layout': 'stretchLR', 'lines': L5, 'small': {'mode': 'between', 'a': 0, 'b': 1}},
}
# Ben, 18 Dec: one green ink and paper, the words revealed by masking (three greens to compare)
for k, ink in (('g1', LIME), ('g2', '#84A92F'), ('g3', DARK)):
    opts[k] = {**cw3_black_a, 'mask': True, 'years1': ink, 'hl': ink, 'text': ink, 'type': ink}
json.dump(opts, open('077-c3-options.json', 'w'), indent=1)
json.dump({'c1': 'time-flies-when-youre-older', 'c2': 'anatomy-of-a-passing-hour', 'c3': 'the-long-shortening-of-years'},
          open('077-names.json', 'w'), indent=1)
