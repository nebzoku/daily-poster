# Writes 073-colourways.json: three colourways per concept, only swapping which palette colours play which role.
import json
V, P, G, D = '#2987F1', '#D4E6FE', '#6A727D', '#041F3F'
SH = {V: ['#1B62B1', '#2376D4', '#98B6F5', '#CDD9FA'], P: ['#9BA9BB', '#BACAE0', '#E2EEFE', '#EFF5FF'],
      G: ['#4C525A', '#5C646D', '#AAADB2', '#D4D5D7'], D: ['#02142C', '#031A36', '#95979C', '#CBCCCE']}
HL = '#F33446'
cols = [V, P, G, D] + [h for k in (V, P, G, D) for h in SH[k]] + ['#000000', '#FFFFFF', HL]
furn = ['(Daily Poster)', '(No. 073)', '(Monday 14 December)', '(The Guardian)']
subs = ["A real house rose over southern California on Friday morning, carried by 609 helium-filled balloons.",
        "The Riverside County stunt recreated the Pixar film Up and stayed aloft for eight hours.",
        "Organisers staged the flight to chase two world records, turning a cartoon image into a floating structure."]
SC = '/experiments/claude-posters/scamps/2026-12-14/'
base = dict(cols=cols, hl=HL, furniture=furn)

def swap(a, b):   # a colour and its tints/shades swapped with another's
    m = {a: b, b: a}
    for x, y in zip(SH[a], SH[b]): m[x] = y; m[y] = x
    return m

c1 = dict(base, scamp=SC + 'scamp-02.png', lines=['Six hundred', 'balloons', 'lift a home'], subline=subs[0],
          finish='screen', stock='uncoated', crop=[0.53, 0.395, 0.40, 0.307], cloud=[0.38, 0.0, 0.57, 0.42],
          boxRow=19, midShift=0, pow=2.2, rMin=3, rMax=13)
c2 = dict(base, scamp=SC + 'scamp-04.png', lines=['NO', 'PLACE', 'LIKE', 'SKY'], subline=subs[2],
          subline0=subs[0], finish='copy', stock='photocopy', win=[12, 13, 8, 6], gamma=1.0, grit=0.03, dy=60, ceiling='#E2EEFE',
          winCols=[V, '#1B62B1', '#FFFFFF', D, '#000000'], redAt=[505, 712])
c3 = dict(base, scamp=SC + 'scamp-01.png', lines=['A HOUSE', 'LEARNS TO FLY'], subline=subs[1],
          subline0=subs[0], finish='letterpress', stock='rough', band=9, cell=[4, 3], soft=1.6, lineLum=24,
          drawCols=[V] + SH[V] + [P] + SH[P][1:] + [G, SH[G][0], SH[G][1], D, SH[D][0], SH[D][1], '#000000', '#FFFFFF', HL])
out = {
 'c1': {'a': dict(c1, paper='#EFF5FF', dot=V, type=D, text=D, remap={}),
        'b': dict(c1, paper=P, dot=D, type=D, text=D, remap={}),
        'c': dict(c1, paper='#FFFFFF', dot=G, type=V, text=D, remap=swap(V, G))},
 'c2': {'a': dict(c2, paper='#FFFFFF', tones=['#000000', G, '#D4D5D7', '#FFFFFF'], type='#000000', text='#000000', tape=P, remap={}),
        'b': dict(c2, paper='#EFF5FF', tones=[D, '#95979C', '#CBCCCE', '#EFF5FF'], type=D, text=D, tape=G, remap={}),
        'c': dict(c2, paper=P, tones=[D, G, '#BACAE0', P], type=D, text=D, tape='#FFFFFF', remap={})},
 'c3': {'a': dict(c3, ground=D, type=P, text=P, furn=D, remap={}),
        'b': dict(c3, ground=V, type=D, text=D, furn=D, remap=swap(V, D)),
        'c': dict(c3, ground=D, type=P, text=P, furn=D, remap=swap(P, G))},
}
json.dump(out, open('073-colourways.json', 'w'), indent=1)
json.dump({'c1': 'six-hundred-balloons-lift-a-home', 'c2': 'no-place-like-sky', 'c3': 'a-house-learns-to-fly'},
          open('073-names.json', 'w'), indent=1)

# D by hand (mono.py greys the highlight inside the colour lists, and turns c3's full-bleed drawing over because its
# ground is dark): c1 and c2 from mono() with the red kept in the lists; c3 keeps the drawing's own light and dark as
# greys, the dark foot, pale type, and the red door.
import sys; sys.path.insert(0, '..')
from mono import mono, grey, lum
def keep_hl(d):
    for k in ('cols', 'drawCols', 'winCols'):
        if k in d: d[k] = [HL if x == HL else y for x, y in zip(out[c][ 'a'][k], d[k])]
    return d
for c in ('c1', 'c2'):
    out[c]['d'] = keep_hl(mono(out[c]['a']))
g = lambda x: x if x == HL else grey(0.7) if x == V else grey(lum(x))   # the blue lifted so the pixel cells still step
a3 = out['c3']['a']
out['c3']['d'] = dict(a3, cols=[g(x) for x in a3['cols']], remap={x: g(x) for x in a3['drawCols'] if x != HL}, ground=g(D),
                      type='#ECECE8', text='#ECECE8', furn='#12120E', mono=True)
json.dump(out, open('073-colourways.json', 'w'), indent=1)
