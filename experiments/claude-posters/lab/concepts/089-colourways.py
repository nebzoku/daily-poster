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

FURN3 = ["(Daily Poster)", "(No. 089, Day 7 of 12, The Guardian)", "(Wednesday 30 December)"]
c4 = dict(scamp=SC.format(2), fy=0.5, soft=1.2, lineLum=40, cols=COLS, hl=HL, lines=["Frost at", "midnight"],
          labels=[["Tuesday 29", "th"], ["Wednesday 30", "th"], ["Thursday 31", "st"]], furn3=FURN3, sublines=[S1],
          rows=[3.5, 16.5, 27], shift=[3, 0, 4], maxW=760, subCol=11, gap=6, lgap=2, labS=64,
          holes=[], wob=[0.05, 0.03, 0.015], chip=0,
          burn=["#FFFFFF", "#FCF8F6", "#F9F3EF"], burnOp="source-over", burnA=[0.85, 0.55, 0.3], burnR=[3, 12, 30],
          focus=[0.5, 0.39], frost=0.62, focusR0=0.06, focusR1=0.62, softIn=0.8, softOut=4.2, finish="riso", stock="uncoated", calm=0.6)
C4 = {
    "a": {**c4, "paper": PALE, "trace": "#FCF8F6", "grid": "#ABB3AE", "type": DARK, "typeU": "#FFFFFF", "text": DARK, "box": RED, "boxText": PALE,
          "boxU": SAGE, "boxTextU": PALE, "remap": {}},
    "b": {**c4, "paper": PALE, "trace": "#FCF8F6", "grid": "#ABB3AE", "type": RED, "typeU": "#FFFFFF", "text": DARK, "box": DARK, "boxText": PALE,
          "boxU": SAGE, "boxTextU": PALE, "remap": swap(DARK, RED)},
    "c": {**c4, "paper": PALE, "trace": "#FFFFFF", "grid": "#ABB3AE", "type": "#000000", "typeU": "#FFFFFF", "text": "#000000", "box": HL, "boxText": "#000000",
          "boxU": "#ABB3AE", "boxTextU": "#FFFFFF", "remap": {}},
}

c6 = dict(scamp=SC.format(3), hl=HL, sublines=[S1], hlines=["The year", "ends in white"], headPad=40,
          rows=[["Wed.", "30", "12"], ["No. 089"], ["Day 7 of 12"]], crop=[0.03, 0.52, 0.94, 0.47], beacon=[0.703, 0.786],
          crop2=[0.3, 0.0, 0.3], crop3=[0.42, 0.22, 0.3], thr=0.3, thr2=0.32, thr3=0.42, fadeA=940, fadeB=1300, blot=0.55,
          finish="riso", stock="newsprint", lead=1.04, centre=True, split=True)
C6 = {
    "a": {**c6, "paper": "#FCF8F6", "ink": DARK, "ring": RED, "type": RED, "shape": "oval"},
    "b": {**c6, "paper": "#F9F3EF", "ink": RED, "ring": DARK, "type": DARK, "shape": "oval"},
    "c": {**c6, "paper": "#FCF8F6", "ink": "#000000", "ring": RED, "type": RED, "shape": "pill"},
}

c5 = dict(scamp=SC.format(1), fy=0, soft=1.2, lineLum=40, cols=COLS, hl=HL, lines=["THE POLAR", "EXPRESS", "ARRIVES"],
          rows=[1, 16, 31], align=["L", "R", "R"], vy=2, dotR=0.42, boardRows=64,
          pillSize=24, pillRows=2, pills=[["Polar air from Canada and Greenland", 54, 0], ["moves south as the last", 56, 22],
          ["days of 2026 begin.", 58, 6], ["(Daily Poster)", 60, 0], ["(No. 089)", 60, 17], ["(Day 7 of 12)", 60, "R"],
          ["(Wednesday 30 December)", 62, 9], ["(The Guardian)", 62, "R"]],
          smearN=12, reach=34, trailA=0.5, halo=7, glowA=0.6, finish="screen", stock="uncoated", calm=0.6)
C5 = {
    "a": {**c5, "ground": DARK, "sky": [DARK] + SH[DARK][:2], "socket": "#4F5C53", "lamp": PALE, "core": "#FFFFFF", "flip": DARK,
          "pill": DARK, "pillText": PALE, "remap": {}},
    "b": {**c5, "ground": RED, "sky": [RED] + SH[RED][:2], "socket": "#A43420", "lamp": PALE, "core": "#FFFFFF", "flip": RED,
          "pill": RED, "pillText": PALE, "remap": swap(DARK, RED)},
    "c": {**c5, "ground": DARK, "sky": [DARK] + SH[DARK][:2], "socket": "#4F5C53", "lamp": RED, "core": "#F3D0CD", "flip": RED,
          "pill": RED, "pillText": PALE, "remap": {}},
}

c7 = dict(scamp=SC.format(1), fy=0, zoom=1, soft=5.0, hl=HL, phrase="The Polar Express arrives", size=64, lead=0.9, track=-25,
          step=0.37, sharp=4, stoneThr=0.3, maskBlur=5, redBlur=14, redThr=0.06, smallGap=16, furniture=FURN, subline=S1, finish="letterpress", stock="smooth")
C7 = {
    "a": {**c7, "paper": "#FCF8F6", "ghost": "#D5D8D6", "stoneInk": DARK, "redInk": RED, "type": DARK, "fill": HL, "text": DARK},
    "b": {**c7, "paper": "#FCF8F6", "ghost": "#F3D0CD", "stoneInk": RED, "redInk": DARK, "type": RED, "fill": HL, "text": RED},
    "c": {**c7, "paper": "#D5D8D6", "ghost": "#F9F3EF", "stoneInk": "#000000", "redInk": RED, "type": "#000000", "fill": HL, "text": "#000000"},
}

ways = {"c1": C1, "c2": C2, "c3": C3, "c4": C4, "c5": C5, "c6": C6, "c7": C7}
# D by hand for c2 (mono.py turned the dark-ground drawing over onto paper with dark type on it): the drawing in greys on
# its own near-black wall, pale type and frost, the paper snowflake the hint
C2["d"] = {**c2, "ground": "#2B2B28", "type": "#F4F1EC", "text": "#F4F1EC", "line": "#000000", "ice": ["#F4F1EC"], "remap": {}, "mono": True}
if os.path.exists("089-colourways.json"):
    old = json.load(open("089-colourways.json"))
    for k, v in old.items():
        ways.setdefault(k, v)
        for kk in ("d", "e"):   # keep make.py's D and E unless set here
            if kk in v and kk not in ways[k]: ways[k][kk] = v[kk]
        for kk, vv in v.items():   # keep keys set by hand in the json (tape, tapeCol, split, centre, D's fill)
            if kk in ways[k] and isinstance(vv, dict):
                for key in ("tape", "tapeCol", "fill"):
                    if key in vv and key not in ways[k][kk]: ways[k][kk][key] = vv[key]
json.dump(ways, open("089-colourways.json", "w"), indent=1)
print("wrote", list(ways))

# Ben, 30 Dec: folds and one strip of masking tape on every concept (set in the json by hand for c1, c2, c6, c7; c3 already had both)
