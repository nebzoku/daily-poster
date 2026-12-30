#!/usr/bin/env python3
"""No. 089 colourways (A to C; make.py adds D, and E where A has "card"). Run: python3 concepts/089-colourways.py"""
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
B = json.load(open("../../../../site/data/latest.json"))
RED, PALE, SAGE, DARK = B["palette"]["colours"]
HL = B["highlight"]["hex"]
SH = {s["colour"]: s["steps"] for s in B["shades"]}
COLS = [RED, PALE, SAGE, DARK] + [x for c in (RED, PALE, SAGE, DARK) for x in SH[c]] + ["#000000", "#FFFFFF", HL]
FURN = ["(Daily Poster)", "(No. 089)", "(Wednesday 30 December)", "(The Guardian)", "(Day 7 of 12)"]
S1, S2, S3 = B["sublines"]
SC = "/experiments/claude-posters/scamps/2026-12-30/scamp-0{}.png"


def swap(a, b):
    """Swap two palette colours and their tints and shades step for step."""
    m = {a: b, b: a}
    for x, y in zip(SH[a], SH[b]):
        m[x] = y; m[y] = x
    return m


c1 = dict(scamp=SC.format(1), fy=0, soft=1.2, lineLum=40, line="#000000", cols=COLS, hl=HL,
          font="PPRightGrotesk-CompactBlack", small="PPRightGroteskText-Regular", gap=8, minGap=6,
          lines=["The Polar Express", "arrives"], furniture=FURN, subline=S1,
          tops=[4, 5, 7, 9, 11, 13, 15, 16], checkFrom=1, checkCols=5, dock=24, smallRow=5, furnCol=18,
          finish="stamp", stock="uncoated", calm=0.6)
C1 = {
    "a": {**c1, "paper": "#FCF8F6", "type": DARK, "text": DARK, "remap": {}},
    "b": {**c1, "paper": "#FCF8F6", "type": RED, "text": DARK, "remap": swap(DARK, RED)},
    "c": {**c1, "paper": "#D5D8D6", "type": "#000000", "text": "#000000", "remap": {}},
}

c2 = dict(scamp=SC.format(2), fy=0.5, soft=1.2, lineLum=40, line="#000000", cols=COLS, hl=HL,
          font="PPEditorialOld-Regular", small="PPNeueMontrealText-Bold", gap=10, minGap=15, lineGap=10,
          lines=["Frost", "at midnight"], furniture=FURN, subline=S2,
          noiseScale=90, fy2=1.0, fx2=0.45, wob=0.35, fz=0.29, px=0.43, smallCol=4,
          finish="inked-deboss", stock="rough", calm=0.6)
C2 = {
    "a": {**c2, "ground": DARK, "type": PALE, "text": PALE, "ice": ["#F9F3EF"], "remap": {}},
    "b": {**c2, "ground": RED, "type": PALE, "text": PALE, "ice": ["#F9F3EF"], "remap": swap(DARK, RED)},
    "c": {**c2, "ground": DARK, "type": PALE, "text": PALE, "ice": ["#FFFFFF"], "remap": swap(SAGE, RED)},
}

SPOT = [RED] + SH[RED] + [HL]
c3 = dict(scamp=SC.format(3), fy=0.5, cols=COLS, hl=HL, font="IM Fell English SC", small="Spectral", gap=8, minGap=6,
          lineGap=8, minLead=1.18, lines=["THE YEAR", "ENDS IN WHITE"], furniture=FURN, subline1=S1, subline3=S3,
          band=[434, 764], gamma=1.0, fadeA=880, fadeB=1240, blot=0.45, noiseScale=60, spot=SPOT, spotY=764, pad=6, spotMap={},
          s1Col=3, tape=[16 + 6 * 131 - 60, 150], finish="bleed", stock="newsprint", calm=0.6)
C3 = {
    "a": {**c3, "paper": "#FCF8F6", "tones": [DARK, "#606F65", "#ABB3AE", "#FCF8F6"], "type": DARK, "text": DARK,
          "tapeCol": "#F3D0CD", "card": SAGE},
    "b": {**c3, "paper": "#F9F3EF", "tones": [RED, "#C54028", "#EA9F99", "#F9F3EF"], "type": RED, "text": RED,
          "tapeCol": "#D5D8D6", "spotMap": {x.upper(): y for x, y in zip([RED] + SH[RED], [DARK] + SH[DARK])}},
    "c": {**c3, "paper": "#D5D8D6", "tones": ["#000000", "#4F5C53", "#ABB3AE", "#D5D8D6"], "type": "#000000", "text": "#000000",
          "tapeCol": "#F7EEE8"},
}

ways = {"c1": C1, "c2": C2, "c3": C3}
# D by hand for c2 (mono.py turned the dark-ground drawing over onto paper with dark type on it): the drawing in greys on
# its own near-black wall, pale type and frost, the paper snowflake the hint
C2["d"] = {**c2, "ground": "#2B2B28", "type": "#F4F1EC", "text": "#F4F1EC", "line": "#000000", "ice": ["#F4F1EC"], "remap": {}, "mono": True}
if os.path.exists("089-colourways.json"):
    old = json.load(open("089-colourways.json"))
    for k, v in old.items():
        ways.setdefault(k, v)
        for kk in ("d", "e"):   # keep make.py's D and E unless set here
            if kk in v and kk not in ways[k]: ways[k][kk] = v[kk]
json.dump(ways, open("089-colourways.json", "w"), indent=1)
print("wrote", list(ways))
