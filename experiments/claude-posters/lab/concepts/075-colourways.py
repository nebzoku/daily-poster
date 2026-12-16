#!/usr/bin/env python3
"""Writes 075-colourways.json (A to C per concept; make.py adds D, and E for c1's card)."""
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
B = json.load(open('../../../../site/data/latest.json'))
pal = B['palette']['colours']            # vivid, pale, grey, dark
VIV, PALE, GREY, DARK = pal
HL = B['highlight']['hex']
cols = pal + [s for x in B['shades'] for s in x['steps']] + ['#000000', '#FFFFFF', HL]
furn = ['(Daily Poster)', '(No. 075)', '(Wednesday 16 December)', '(The Guardian)']
S = B['sublines']
PAPER = '#F2F4F0'
ways = {}

# c1: Mind over mould, pieced-together headline on creased paper
c1 = dict(cols=cols, hl=HL, furniture=furn, lines=['Mind', 'over', 'mould'], subline=S[0], finish='stamp', stock='uncoated',
          face='PPFormula-NarrowBold', pull=[27, 6], pullChar='d', subCol=7,
          blocks=[dict(line=0, r0=1, c0=19, rows=[3, 1, 0, 0, 1, 2]),
                  dict(line=1, r0=10, c0=23, rows=[2, 0, 0, 1]),
                  dict(line=2, r0=16, c0=22, rows=[3, 1, 0, 0, 0, 1, 1, 2, 4, 5, 7])],
          creases=[[540, -20, 540, 1548], [-20, 764, 1100, 764]])
ways['c1'] = {
    'a': {**c1, 'paper': PAPER, 'type': DARK, 'text': DARK, 'block': VIV, 'card': VIV},
    'b': {**c1, 'paper': '#FFFFFF', 'type': '#000000', 'text': '#000000', 'block': PALE},
    'c': {**c1, 'paper': '#E8EAE9', 'type': DARK, 'text': DARK, 'block': GREY},
}

# c2: ONE CELL FINDS THE WAY, scamp 02 pixelated except where the mould has been
SC = '/experiments/claude-posters/scamps/2026-12-16/'
c2 = dict(cols=cols, hl=HL, furniture=furn, lines=['ONE', 'CELL', 'FINDS', 'THE', 'WAY'], subline=S[0], finish='machine-letterpress',
          stock='rough', scamp=SC + 'scamp-02.png', inset=100, col0=16, soft=1.4, lineLum=40, minHit=6, grow=True, cell=[2, 2],
          drawCols=cols, ground=DARK)
ways['c2'] = {
    'a': {**c2, 'type': PALE, 'text': PALE, 'remap': {}},
    'b': {**c2, 'type': VIV, 'text': VIV, 'remap': {VIV: PALE, PALE: VIV}},
    'c': {**c2, 'ground': GREY, 'type': '#FFFFFF', 'text': '#FFFFFF', 'remap': {DARK: GREY, GREY: DARK}},
}

# c3: The blob that maps, the dish on a dotted grid (ben-13)
c3 = dict(cols=cols, hl=HL, furniture=furn, lines=['The blob', 'that maps'], subline1=S[0], subline2=S[1], finish='foil-flat',
          stock='board', scamp=SC + 'scamp-03.png', sc=[848, 879, 830], gapD=40, dot=3.2, drawCols=cols)
ways['c3'] = {
    'a': {**c3, 'paper': '#F4F5F2', 'type': '#000000', 'text': DARK, 'rule': '#D3D6D5', 'dotCol': GREY, 'remap': {}},
    'b': {**c3, 'paper': '#FFFFFF', 'type': '#000000', 'text': '#000000', 'rule': '#D6F6E7', 'dotCol': '#35B186', 'remap': {VIV: '#35B186'}},
    'c': {**c3, 'paper': '#E8FAF1', 'type': DARK, 'text': DARK, 'rule': '#A9D5C1', 'dotCol': DARK, 'remap': {PALE: '#FFFFFF', '#D6F6E7': '#FFFFFF'}},
}

# D by hand for the two scamp concepts (mono.py greyed the drawing's source palette, so the scamp's colours snapped to
# the wrong greys, the dark strip took the type, and the rose went grey): the source palette stays the day's colours
# and the remap sends each to the grey of its lightness, the rose kept as the one hint.
import sys; sys.path.insert(0, '..'); from mono import grey, lum
G = {h: grey(lum(h)) for h in cols if h != HL}
gcols = sorted(set(G.values())) + [HL]
ways['c2']['d'] = {**c2, 'cols': gcols, 'ground': grey(lum(DARK)), 'type': grey(lum(PALE)), 'text': grey(lum(PALE)), 'remap': G, 'mono': True}
ways['c3']['d'] = {**c3, 'cols': gcols, 'paper': '#EEECE6', 'type': '#12120E', 'text': grey(lum(DARK)), 'rule': '#C8C8C4', 'dotCol': grey(lum(GREY)),
                   'remap': G, 'finish': 'screen', 'stock': 'uncoated', 'mono': True}

# c1: D and E as make.py makes them (kept here so a re-run of this script doesn't drop them)
from mono import mono, card
ways['c1']['d'] = mono(ways['c1']['a'])
ways['c1']['e'] = card(ways['c1']['d'], ways['c1']['a']['card'])

json.dump(ways, open('075-colourways.json', 'w'), indent=1)
json.dump({'c1': 'mind-over-mould', 'c2': 'one-cell-finds-the-way', 'c3': 'the-blob-that-maps'}, open('075-names.json', 'w'), indent=1)
print('ok', list(ways))
