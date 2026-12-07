# Writes 066-colourways.json: three colourways per concept, only swapping which palette colours play which role.
import json
Y, P, G, D = '#F1CF43', '#F1E5B8', '#757265', '#261F01'
SH = {Y: ['#B1982F', '#D4B63A', '#F5DF9D', '#FAEDCF'], P: ['#B1A886', '#D4CAA2', '#F5EDD1', '#FAF5E6'],
      G: ['#545248', '#666458', '#AEADA8', '#D6D5D3'], D: ['#191401', '#201A01', '#989795', '#CDCCCB']}
HL = '#4CEBEB'
cols = [Y, P, G, D] + [h for k in (Y, P, G, D) for h in SH[k]] + ['#000000', '#FFFFFF', HL]
furn = ['(Daily Poster)', '(No. 066)', '(Monday 7 December)', '(The Guardian)']
subs = ["Madrid's 18th-century Palacio del Capricho opens to visitors for the first time after being rescued from decay.",
        "Built for the Duchess of Osuna, patron of Goya, its walls once carried his paintings.",
        "Restorers have brought back the salons where artists, thinkers and reformers once gathered to argue and dream."]
base = dict(cols=cols, hl=HL, furniture=furn)
def swap(a, b):   # a colour and its tints/shades swapped with another's
    m = {a: b, b: a}
    for x, y in zip(SH[a], SH[b]): m[x] = y; m[y] = x
    return m
c1 = dict(base, lines=['Salons rise', 'from ruin'], subline=subs[2], finish='inked-deboss', stock='uncoated',
          crop=[0.04, 0.0, 0.92, 1.0], fy=0.97, boxRows=[1.5, 6.75], split=5, cells=16)
c2 = dict(base, lines=['A FORGOTTEN', 'PALACE WAKES'], subline=subs[0], finish='screen', stock='rough')
c3 = dict(base, lines=['ONCE', 'UPON', 'A', 'WHIM'], subline=subs[1], finish='riso', stock='smooth')
out = {
 'c1': {'a': dict(c1, bg='#FAF5E6', type=D, text=D, remap={}),
        'b': dict(c1, bg=Y, type=D, text=D, remap={}),
        'c': dict(c1, bg=D, type=P, text=P, remap={})},
 'c2': {'a': dict(c2, tones=['#261F01', '#757265', '#AEADA8', '#FAF5E6'], gamma=1.0, type=D, text=D, tape='#FFFFFF', remap={}, top=60, sky='#F4DFB0', wakeRow=4.5),
        'b': dict(c2, tones=[D, '#B1982F', '#D4B63A', Y], gamma=1.0, type=D, text=D, tape='#FFFFFF', remap={}, top=60, sky='#F4DFB0', wakeRow=4.5),
        'c': dict(c2, tones=[P, '#AEADA8', '#545248', D], gamma=1.0, type=P, text=P, tape=G, remap={}, top=60, sky='#F4DFB0', wakeRow=4.5)},
}
c3x = dict(crop=[0.49, 0.0, 0.51, 0.53], fy=0.3, sides=['L', 'R', 'L', 'R'], maskAmount=0.2,
           masks=[dict(kind='stretch', box=[4, 2, 4, 1], dir='y', at=420),
                  dict(kind='pixel', box=[0, 4, 3, 2], n=6, hl=[3, 2]),
                  dict(kind='zoom', box=[5, 6, 3, 2], zoom=2.2, at=[870, 1290])])
out['c3'] = {'a': dict(c3, **c3x, veil=D, amount=0.62, type=P, text=P, remap={}),
             'b': dict(c3, **c3x, veil=D, amount=0.62, type=P, text=P, remap=swap(Y, P)),
             'c': dict(c3, **c3x, veil=P, amount=0.55, type=D, text=D, remap={})}
json.dump(out, open('066-colourways.json', 'w'), indent=1)
json.dump({'c1': 'salons-rise-from-ruin', 'c2': 'a-forgotten-palace-wakes', 'c3': 'once-upon-a-whim'}, open('066-names.json', 'w'), indent=1)
