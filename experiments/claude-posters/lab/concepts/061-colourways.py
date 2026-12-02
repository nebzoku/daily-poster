# Writes 061-colourways.json (python3 concepts/061-colourways.py). Colourways only swap which palette colours play
# background / middle / type; the scamps' colours are swapped the same way through `remap`.
import json, os
B = json.load(open(os.path.join(os.path.dirname(__file__), '../../../../site/data/latest.json')))
V, P, S, N = B['palette']['colours']   # vivid, pale, slate, navy
HL = B['highlight']['hex']
cols = [c for s in B['shades'] for c in [s['colour'], *s['steps']]] + ['#000000', '#FFFFFF', HL]
furn = ['(Daily Poster)', '(No. 061)', '(Wednesday 2 December)', '(BBC News)']
sub = B['sublines']
common = lambda **k: {'cols': cols, 'hl': HL, 'furniture': furn, **k}
swapVN = {V: N, '#1B62B1': '#02142C', '#2376D4': '#031A36', '#98B6F5': '#95979C', '#CDD9FA': '#CBCCCE',
          N: V, '#02142C': '#1B62B1', '#031A36': '#2376D4', '#95979C': '#98B6F5', '#CBCCCE': '#CDD9FA'}
swapVS = {V: S, '#1B62B1': '#4C525A', '#2376D4': '#5C646D', '#98B6F5': '#AAADB2', '#CDD9FA': '#D4D5D7',
          S: V, '#4C525A': '#1B62B1', '#5C646D': '#2376D4', '#AAADB2': '#98B6F5', '#D4D5D7': '#CDD9FA'}
W = {}
# c1: RARE / RIVERS / RUN / CLEAR / AGAIN, the scamp toned full bleed in one ink family, light type
c1 = dict(furniture5=['(Daily Poster)', '(No. 061)', '(Wednesday)', '(2 December)', '(BBC News)'], lines=['RARE', 'RIVERS', 'RUN', 'CLEAR', 'AGAIN'], subline=sub[0], finish='riso', stock='rough')
W['c1'] = {
  'a': common(**c1, bg=N, tone=['#02142C', N, '#1B62B1', V], type=P, clear=N, photo=[N, '#1B62B1'], pix=['#02142C', N, '#1B62B1', V, '#98B6F5', P], tape=S),
  'b': common(**c1, bg=V, tone=['#2376D4', V, '#98B6F5', P], type=N, clear=V, photo=[V, '#98B6F5'], pix=['#1B62B1', V, '#98B6F5', P, '#EFF5FF'], tape='#FFFFFF'),
  'c': common(**c1, bg=N, tone=['#02142C', N, '#4C525A', S], type='#FFFFFF', clear=N, photo=[N, '#4C525A'], pix=['#02142C', N, '#4C525A', S, '#AAADB2'], tape=P),
}
# c2: Clear water / remembers its way, paper ground, the scamp in a box
c2 = dict(lines=['Clear water', 'remembers its way'], subline=sub[0], finish='letterpress', stock='uncoated')
W['c2'] = {
  'a': common(**c2, paper='#EFF5FF', type=N, text=N, remap={}, scrap='#FFFFFF', grain=N, tape='#AAADB2'),
  'b': common(**c2, paper='#FFFFFF', type=V, text=N, remap={}, scrap=P, grain=N, tape='#D4D5D7'),
  'c': common(**c2, paper=P, type=N, text=N, remap=swapVN, scrap='#FFFFFF', grain=V, tape='#FFFFFF'),
}
# c3: Beneath the chalk / a current, middle band
c3 = dict(lines=['Beneath the chalk', 'a current'], subline=sub[1], finish='foil-colour', stock='smooth')
W['c3'] = {
  'a': common(**c3, bg=N, type=V, text=P, remap={}, water=[V, P], scrap='#FFFFFF', grain=N, tape=S),
  'b': common(**c3, bg=P, type=N, text=N, remap={}, water=[N, V], scrap='#FFFFFF', grain=N, tape='#FFFFFF'),
  'c': common(**c3, bg=V, type=N, text=N, remap=swapVS, water=[N, P], scrap='#FFFFFF', grain=N, tape=P),
}
json.dump(W, open(os.path.join(os.path.dirname(__file__), '061-colourways.json'), 'w'), indent=1)
json.dump({'c1': 'rare-rivers-run-clear-again', 'c2': 'clear-water-remembers-its-way', 'c3': 'beneath-the-chalk-a-current'},
          open(os.path.join(os.path.dirname(__file__), '061-names.json'), 'w'), indent=1)
print('ok')
