#!/usr/bin/env python3
"""Make a day's concepts: python3 make.py 053 (four colourways a concept: A-C from the colourways file, D black and white
with a hint of colour added by mono.py; STYLE.md Round 83)
Reads concepts/<issue>-c1..c3.tpl.js and concepts/<issue>-colourways.json ({"c1": {"a": {...}, "b": ..., "c": ...}, ...}),
writes posters/<issue>-cN-x.js, renders them (out/*.png), and builds deliver/<issue>/ with full-size JPGs and an overview.
Re-render one poster after an edit with: node render.mjs posters/<issue>-c2-b.js
"""
import json, os, subprocess, sys
from PIL import Image
os.chdir(os.path.dirname(os.path.abspath(__file__)))
issue = sys.argv[1]
ways = json.load(open(f"concepts/{issue}-colourways.json"))
# Ben, 13 Dec 2026 (STYLE.md Round 83): every concept also gets colourway D, black and white with one hint of colour
# (mono.py), unless its own colourways already have a D or A says "noD"; in greyscale January (6-31 Jan 2027) every
# colourway is mono, each on its own paper
from mono import mono, card, greyscale_january, PAPERS
try:
    _latest = json.load(open("../../../site/data/latest.json"))
    _date = _latest["date"] if issue.isdigit() and int(issue) == int(_latest.get("issue", -1)) else None
except Exception:
    _date = None
for c, cw in ways.items():
    if greyscale_january(_date):
        ways[c] = cw = {k: (v if v.get("mono") else mono(v, PAPERS.get(k, PAPERS["a"]))) for k, v in cw.items()}
    if "d" not in cw and "a" in cw and not cw["a"].get("noD"):
        cw["d"] = mono(cw["a"])
    # Ben, 15 Dec 2026 (STYLE.md Round 88): colourway E, D's black-and-white sheet printed in black ink on coloured
    # card. Give A "card": "<palette hex>" (usually the day's vivid) on a paper concept and E is made from D
    if "e" not in cw and "d" in cw and cw.get("a", {}).get("card"):
        cw["e"] = card(cw["d"], cw["a"]["card"])
json.dump(ways, open(f"concepts/{issue}-colourways.json", "w"), indent=1)   # so extras.py and re-renders see D too
from mono import poster_js
os.makedirs("posters", exist_ok=True)
files = []
for c, cw in ways.items():
    tpl = open(f"concepts/{issue}-{c}.tpl.js").read()
    if not any(k in tpl for k in ("printAll(", "printSheet(")) and "// crisp route:" not in tpl:   # STYLE.md Round 107
        print(f"WARNING {issue}-{c}: the sheet isn't inked (no printAll or printSheet) and no '// crisp route:' reason is given")
    for k, v in cw.items():
        f = f"posters/{issue}-{c}-{k}.js"; open(f, "w").write(poster_js(tpl, v)); files.append(f)
for i in range(0, len(files), 3):   # three at a time keeps each render well inside the time limits
    subprocess.run(["node", "render.mjs", *files[i:i + 3]], check=False)
names = json.load(open(f"concepts/{issue}-names.json")) if os.path.exists(f"concepts/{issue}-names.json") else {}
os.makedirs(f"deliver/{issue}", exist_ok=True)
cs = sorted(ways); w, h = 360, 509; nmax = max(len(v) for v in ways.values())
sheet = Image.new("RGB", (w * nmax + 10 * (nmax + 1), h * len(cs) + 10 * (len(cs) + 1)), "#ddd")
for r, c in enumerate(cs):
    for j, k in enumerate(sorted(ways[c])):
        p = f"out/{issue}-{c}-{k}.png"
        if not os.path.exists(p): print("missing", p); continue
        im = Image.open(p).convert("RGB")
        im.save(f"deliver/{issue}/{issue}-concept-{c[1:]}-{names.get(c, c)}-colourway-{k.upper()}.jpg", quality=90)
        sheet.paste(im.resize((w, h), Image.LANCZOS), (10 + j * (w + 10), 10 + r * (h + 10)))
sheet.save(f"deliver/{issue}/{issue}-all-concepts.jpg", quality=88)
print("done:", f"deliver/{issue}")
