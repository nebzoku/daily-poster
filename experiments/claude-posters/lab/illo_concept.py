#!/usr/bin/env python3
"""The illustrated concept for the morning run: python3 illo_concept.py <issue> <cN> <scamp-number> [finish] [stock]
   e.g. python3 illo_concept.py 056 c3 02 screen newsprint
Reads today's brief (site/data/latest.json) and the machine's scamps (experiments/claude-posters/scamps/<date>/),
writes concepts/<issue>-<cN>.tpl.js (from concepts/illo-scamp.tpl.js, with the concept note on top) and adds the
three colourways to concepts/<issue>-colourways.json: A as drawn, B with the vivid and the mid swapped, C with the
vivid and the pale swapped (each colour's tints and shades follow it). Then make.py renders it with the others.
"""
import json, os, re, subprocess, sys, datetime
os.chdir(os.path.dirname(os.path.abspath(__file__)))
ROOT = os.path.abspath('../../..')
issue, cn, num = sys.argv[1], sys.argv[2], sys.argv[3].zfill(2)
finish = sys.argv[4] if len(sys.argv) > 4 else 'riso'; stock = sys.argv[5] if len(sys.argv) > 5 else 'uncoated'
# BRIEF_DATE=<date>: an earlier brief instead of today's; CONCEPT_PREFIX=<name>: write concepts/<name>-<cN>.tpl.js and
# <name>-colourways.json instead of the issue's own files (tests on old briefs never touch their real concepts)
b = json.load(open(f"{ROOT}/site/data/{os.environ['BRIEF_DATE']}.json" if os.environ.get('BRIEF_DATE') else f'{ROOT}/site/data/latest.json')); d = b['date']
PFX = os.environ.get('CONCEPT_PREFIX') or issue
# SCAMPS_SUB=<folder>: use scamps/<date>/<folder>/ (test runs, e.g. test-b) instead of the day's own scamps
SD = f"{d}/{os.environ['SCAMPS_SUB']}" if os.environ.get('SCAMPS_SUB') else d
sc = json.load(open(f'{ROOT}/experiments/claude-posters/scamps/{SD}/scamps.json'))
s = next(x for x in sc['scenes'] if x.get('file') == f'scamp-{num}.png')
if (s.get('check') or {}).get('pass') is False:   # the limb checker (STYLE.md Round 54)
    print(f"WARNING scamp-{num} failed the limb check: {'; '.join(s['check'].get('problems', []))} — pick another scamp")
pal = b['palette']['colours']
shades = b.get('shades') or json.loads(subprocess.run(['node', '-e', f"import('{ROOT}/scripts/lib/palette.mjs').then(m=>console.log(JSON.stringify(m.shadesFor({json.dumps(pal)}))))"], capture_output=True, text=True).stdout)
hl = (b.get('highlight') or b.get('pop') or {}).get('hex')
fam = {c: [c] + next(r['steps'] for r in shades if r['colour'] == c) for c in pal}
cols = [c for c in pal for c in fam[c]] + ['#000000', '#FFFFFF'] + ([hl] if hl else [])

# the headline: the brief's own words, broken at the most natural pause (before a preposition/conjunction, near the middle)
PAUSE = {'to', 'of', 'in', 'on', 'at', 'by', 'for', 'with', 'through', 'since', 'from', 'into', 'over', 'under', 'and', 'but', 'or', 'as', 'than', 'that', 'near', 'before', 'after', 'between'}
words = s['headline'].replace(',', '').split()
def score(i):
    nxt, prv = words[i].lower(), words[i - 1].lower()
    return (3 if nxt in PAUSE else 0) - (4 if prv in ('the', 'a', 'an', 'of', 'to', 'in') else 0) - abs(i - len(words) / 2) * 0.4
lines = [s['headline']] if len(words) < 3 else (lambda i: [' '.join(words[:i]), ' '.join(words[i:])])(max(range(1, len(words)), key=score))
t = b['type']; display, text = t['display'], t['text']
FONTS = {'Anton': (400, True), 'Oswald': (600, True), 'Big Shoulders Display': (800, True), 'Fraunces': (500, False), 'Six Caps': (400, True), 'Mattone': (900, True), 'Anybody': (900, True), 'Terminal Grotesque': (400, True), 'Schibsted Grotesk': (900, True), 'Work Sans': (800, True)}
weight, caps = FONTS.get(display, (400, False))
if caps or display in ('Six Caps',): lines = [l.upper() for l in lines]
else:   # sentence case, but proper nouns keep their capital (words the story itself capitalises mid-sentence: Alaskan)
    story = ' '.join([b['story'].get('summary', ''), b['story'].get('title', '')] + b.get('sublines', []))
    proper = {w for w in re.findall(r"(?<=[a-z,;:] )([A-Z][a-z']+)", story)}
    low = lambda l: ' '.join(w if w in proper else w.lower() for w in l.split())
    lines = [lines[0][0].upper() + low(lines[0])[1:]] + [low(l) for l in lines[1:]]
if display == 'Six Caps': lines = [' '.join(lines)]                      # condensed faces in one band go on one line
z = s.get('headlineZone', 'top-and-bottom')
z = {'left': 'column-left', 'right': 'column-right'}.get(z, z)
split = {'top': len(lines), 'bottom': 0}.get(z, 1 if len(lines) > 1 else len(lines))
# Ben, 3 Dec: the arrangements beyond top and bottom (illo-scamp.tpl.js C.layout)
layout, sides, extra = 'block', ['C'] * len(lines), {}
if z in ('column-left', 'column-right'):
    ws = ' '.join(lines).split(); layout = z
    lines = [ws[i:i + 2] for i in range(0, len(ws), 2)] if len(ws) > 3 else [[w] for w in ws]   # short stacked lines in the half
    # no lone word in the middle of the stack (A PANEL / ON / EVERY ROOF): a one-word line joins the next one
    i = 0
    while len(ws) > 3 and i < len(lines) - 1:
        if len(lines[i]) == 1 and i > 0: lines[i + 1] = lines[i] + lines[i + 1]; lines.pop(i)
        else: i += 1
    lines = [' '.join(l) for l in lines]
elif z == 'middle':
    layout = 'middle'
elif z == 'stretch-sides':
    layout = 'stretch'; lines = ' '.join(lines).split(); sides = ['L' if i % 2 == 0 else 'R' for i in range(len(lines))]
    extra = {'maxW': 131 * 4}   # the widest word spans about half the sheet, the subject stays visible between
# Ben, 3 Dec: no orphans and no line ending on a little word: bring the penultimate word down to the last line, and
# carry a trailing 'of', 'the', 'a' (and the like) down to the next line
SMALL = PAUSE | {'the', 'a', 'an', 'of', 'to', 'and', 'or'}
def tidy(ls):
    ls = [l.split() for l in ls]
    for _ in range(6):
        changed = False
        for i in range(len(ls) - 1):
            if len(ls[i]) > 2 and ls[i][-1].lower() in SMALL: ls[i + 1].insert(0, ls[i].pop()); changed = True   # never leaves a one-word line
        if len(ls) > 1 and len(ls[-1]) == 1 and len(ls[-2]) > 1: ls[-1].insert(0, ls[-2].pop()); changed = True
        for i in range(1, len(ls) - 1):   # a lone word in the middle of a stack joins the line after it
            if len(ls[i]) == 1: ls[i + 1] = ls[i] + ls[i + 1]; ls[i] = []; changed = True; break
        ls = [l for l in ls if l]
        if not changed: break
    ls = [l for l in ls if l]
    if len(ls) == 2 and min(len(l) for l in ls) == 1:   # a lone word on either line: re-split, no one-word lines, prefer not ending on a little word
        ws = ls[0] + ls[1]
        opts = [i for i in range(2, len(ws) - 1)]
        if opts:
            i = min(opts, key=lambda i: ((ws[i - 1].lower() in SMALL) * 10 + abs(len(' '.join(ws[:i])) - len(' '.join(ws[i:])))))
            ls = [ws[:i], ws[i:]]
    return [' '.join(l) for l in ls]
if layout != 'stretch': lines = tidy(lines)
if layout != 'block': split = len(lines)
dt = datetime.date.fromisoformat(d)
base = {'scamp': f'/experiments/claude-posters/scamps/{SD}/scamp-{num}.png', 'font': display, 'weight': weight, 'text_font': text, 'caps': caps,
        'lines': lines, 'sides': sides, 'split': split, 'layout': layout, **extra, 'cols': cols, 'palette': pal,
        'furniture': ['(Daily Poster)', f'(No. {issue})', f"({dt.strftime('%A')} {dt.day} {dt.strftime('%B')})", f"({b['story']['source']})"]
                     + ([f"(Day {b['festive']['day']} of 12)"] if b.get('festive') else []),   # the Twelve Posters of Christmas
        'subline': b['sublines'][0], 'finish': finish, 'stock': stock}
swap = lambda a, c: {**{x: y for x, y in zip(fam[pal[a]], fam[pal[c]])}, **{y: x for x, y in zip(fam[pal[a]], fam[pal[c]])}}
ways_path = f'concepts/{PFX}-colourways.json'
ways = json.load(open(ways_path)) if os.path.exists(ways_path) else {}
ways[cn] = {'a': {**base, 'remap': {}}, 'b': {**base, 'remap': swap(0, 2)}, 'c': {**base, 'remap': swap(0, 1)}}
json.dump(ways, open(ways_path, 'w'), indent=1)
note = f"""// No. {issue} · Concept {cn[1:]} · "{' / '.join(lines)}" · {display}, {'caps' if caps else 'sentence case'}, in the plain band the scamp left
// ({z}). Illustrated: scamp-{num} from the illustration machine (Nano Banana, Ben's references + our kept set).
// Scene: {s['angle']}.
// Finish and paper: {finish} on {stock}. Colourways: A as drawn, B vivid and mid swapped, C vivid and pale swapped.
"""
open(f'concepts/{PFX}-{cn}.tpl.js', 'w').write(note + open('concepts/illo-scamp.tpl.js').read())
if hl:
    from PIL import Image
    im = Image.open(f'{ROOT}/experiments/claude-posters/scamps/{SD}/scamp-{num}.png').convert('RGB').resize((424, 632))
    H = [int(hl[i:i + 2], 16) for i in (1, 3, 5)]
    near = lambda p, c: sum((a - b) ** 2 for a, b in zip(p, c))
    others = [[int(c[i:i + 2], 16) for i in (1, 3, 5)] for c in cols if c != hl]
    n = sum(1 for p in im.get_flattened_data() if near(p, H) < min(near(p, c) for c in others))
    print(f'highlight {hl}: {n} px of {424 * 632} in the scamp' + ('' if n >= 6 else ' — MISSING: pick another scamp, or ask the machine for a re-draw'))
print(f'concepts/{PFX}-{cn}.tpl.js: "{" / ".join(lines)}" ({z}), colourways added to {ways_path}')
