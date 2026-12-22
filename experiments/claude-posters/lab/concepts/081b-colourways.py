"""Writes 081b-colourways.json. Run from lab/."""
import json
F = ["(Daily Poster)", "(No. 081)", "(Tuesday 22 December)", "(BBC News)"]
S = json.load(open('../../../site/data/latest.json'))['sublines']
V, PALE, MID, DARK, HL, BLK, WHT = '#F33496', '#FFD9E6', '#7C6D72', '#370E21', '#4BF761', '#000000', '#FFFFFF'
way = lambda base, **k: {**base, **k}
c1 = dict(hl=HL, furniture=F, subline=S[0], lines=["Lessons", "set", "in stone"], hand=dict(x=166, y=200, s=.533), edge=dict(row=43, slope=.25, loose=5), joint=.8, smallRow=8)
c2 = dict(hl=HL, furniture=F, subline=S[2], lines=["Stones that", "remember", "Aristotle"], step=[4, 2], lead=10, pick=5, subW=220, subLines=6,
  frag=dict(c=9, r=14.5, cols=19, thr=.42, noise=.1, red=.74, dusty=.88), dusty=6,
  tess=[[(238,368),(480,388),(492,520),(506,684),(420,676),(226,614)],[(496,362),(560,350),(788,346),(782,440),(790,600),(700,606),(640,612),(518,626),(506,520)],[(820,336),(1050,350),(1036,480),(1030,612),(900,584),(812,556)],[(330,694),(480,696),(560,656),(690,648),(738,740),(716,840),(706,966),(500,950),(330,952)],[(764,664),(940,676),(922,820),(926,946),(760,934)],[(958,632),(1204,632),(1204,760),(1196,896),(960,912),(944,800),(966,740)],[(700,980),(940,968),(980,1150),(960,1220),(900,1258),(680,1220)]])
c3 = dict(hl=HL, furniture=F + ["(Aristotle's school,", "Mieza, Greece)"][:0], subline=S[0], lines=["Beneath Alexander’s", "classroom floor"], scale=1.39, smallRow=6.5)
W = {
 'c1': {
  'a': way(c1, paper='#F6F3F1', type=V, text=DARK, line=DARK, shade='#E1BFCA', shade2='#BC9FA9', stone=WHT, stone2=PALE, grout='#BC9FA9'),
  'b': way(c1, paper=PALE, type=DARK, text=DARK, line=DARK, shade=V, shade2='#D62D83', stone=WHT, stone2='#FFF1F5', grout='#E1BFCA'),
  'c': way(c1, paper='#E9E7E8', type=BLK, text=BLK, line=BLK, shade=V, shade2='#F79ABE', stone='#FFF1F5', stone2=PALE, grout='#B1ABAD'),
  # D by hand: on mono.py's off-white the pale stone and the paper were one tone
  'd': way(c1, paper='#D9D7D1', type='#1C1C18', text='#1C1C18', line='#1C1C18', shade='#A9A7A1', shade2='#8A8882', stone=WHT, stone2='#EEECE6', grout='#A9A7A1', mono=True)},
 'c2': {
  'a': way(c2, paper='#F3F0F0', type=BLK, text=BLK, echo='#FACDDD', stone=WHT, ink=BLK, tile=V),
  'b': way(c2, paper='#FFF1F5', type=V, text=DARK, echo='#FACDDD', stone=WHT, ink=DARK, tile=V),
  'c': way(c2, paper=PALE, type=DARK, text=DARK, echo='#F79ABE', stone=WHT, ink=DARK, tile=V),
  # D by hand: on mono.py's off-white the white stone disappeared into the paper
  'd': way(c2, paper='#D3D1CB', type='#1C1C18', text='#1C1C18', echo='#B4B2AC', stone=WHT, ink='#1C1C18', tile='#6E6C68', mono=True)},
 'c3': {
  'a': way(c3, bg=V, type=BLK, text=BLK, line=BLK, shade='#B3236D', floor=WHT),
  'b': way(c3, bg='#F9F7F6', type=V, text=BLK, line=BLK, shade='#D7D4D5', floor=V),
  'c': way(c3, bg=PALE, type=DARK, text=DARK, line=DARK, shade='#F79ABE', floor=WHT),
  # D by hand: mono.py put a white floor on white paper, so nothing was left lit; a grey sheet keeps the floor the one bright thing
  'd': way(c3, bg='#CFCDC7', type='#1C1C18', text='#1C1C18', line='#1C1C18', shade='#A3A19B', floor=WHT, mono=True)}}
json.dump(W, open('concepts/081b-colourways.json', 'w'), indent=1)
