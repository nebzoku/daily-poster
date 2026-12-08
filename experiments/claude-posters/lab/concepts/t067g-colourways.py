# Test: three concepts from written descriptions (@grapharchive), reinterpreted for No. 067. Three colourways each.
import json
O, P, G, D = '#F1592A', '#FFDCD1', '#7D6E69', '#3A1004'
HL = '#2987F1'
def sh(h): return []
cols = [O, P, G, D, '#000000', '#FFFFFF', HL, '#B1411E', '#D44E25', '#F7A285', '#FBC9B6', '#5B504D', '#6C5F5B', '#B2AAA7', '#D8D4D3', '#1E0802', '#2C0C03', '#9A8A85', '#CCC4C1', '#FFE9E2', '#FFF3EF']
furn = ['(Daily Poster)', '(No. 067)', '(Tuesday 8 December)', '(The Guardian)']
subs = ["South Korean banks are running out of free new-year calendars that customers believe will bring them wealth.",
        "Branches have taped apologies to their doors as customers queue for a calendar that costs nothing.",
        "Prized as a good-luck charm for the year ahead, the giveaway is now being resold online."]
base = dict(cols=cols, hl=HL, furniture=furn)
c1 = dict(base, lines=['The', 'year', 'everyone', 'wanted'], sides=['L', 'R', 'L', 'R'], subline=subs[1], finish='letterpress', stock='uncoated')
c2 = dict(base, groups=[['FORTUNE', 'ON THE WALL'], ['TWELVE MONTHS', 'OF LUCK'], ['THE YEAR', 'EVERYONE WANTED']], groupRows=[0, 2.5, 5], sublines=subs, finish='screen', stock='rough')
c3 = dict(base, glyph='복', lines=['Fortune', 'on the wall'], subline=subs[0], heading='No. 067', coinCrop=[0.2, 0.2, 0.6, 0.6], fill=1.06, dy=24, headSize=128, headLead=0.86, finish='riso', stock='smooth')
out = {
 'c1': {'a': dict(c1, bg=P, ink=D), 'b': dict(c1, bg='#FFFFFF', ink=O), 'c': dict(c1, bg=D, ink=P)},
 'c2': {'a': dict(c2, bg='#B1411E', ink=D, faint='#C34922', mark=P, text=P),
        'b': dict(c2, bg=O, ink=D, faint='#F06A3F', mark='#FFFFFF', text=D),
        'c': dict(c2, bg=D, ink=O, faint='#2C0C03', mark=P, text=P)},
 'c3': {'a': dict(c3, bg=P, glyphCol=O, ink=D), 'b': dict(c3, bg='#FFFFFF', glyphCol=P, ink=D), 'c': dict(c3, bg=G, glyphCol=O, ink=D)},
}
json.dump(out, open('t067g-colourways.json', 'w'), indent=1, ensure_ascii=False)
json.dump({'c1': 'the-year-everyone-wanted', 'c2': 'fortune-on-the-wall-editorial', 'c3': 'fortune-on-the-wall-bok'}, open('t067g-names.json', 'w'), indent=1)
