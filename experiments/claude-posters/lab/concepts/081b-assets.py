#!/usr/bin/env python3
"""Cut-outs for the 081b posters, made once from the day's scamps and the Met's fragment (run from lab/):
  081b-hand.png  scamp 03, the marble hand and forearm with its olive sprig, lifted out along the drawing's own outline and
                 snapped to four flat tones at 4x (black line, grey shade, white stone, green sprig)
  081b-frag.png  image-06 (Sasanian mosaic fragment, The Met), lifted off its pale backdrop
  081b-pit.png   scamp 02, the cut in the ground on its own (the hillside and the people above it left out): line work (black),
                 one flat shade on the soil, the pit floor as flat grey, the leaf green"""
from PIL import Image, ImageDraw, ImageFilter
import numpy as np
from scipy import ndimage as nd
SC = '../scamps/2026-12-22/'
def spline(p, n=12):
    p = np.array(p, float); q = np.vstack([2 * p[0] - p[1], p, 2 * p[-1] - p[-2]]); o = []
    for i in range(1, len(q) - 2):
        a, b, c, d = q[i - 1:i + 3]
        for t in np.linspace(0, 1, n, endpoint=False):
            o.append(.5 * ((2 * b) + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    return [tuple(x) for x in o] + [tuple(p[-1])]
def unline(L, ink, grow=5):   # the tones with the line work taken out: each line pixel takes the nearest tone beside it
    m = nd.binary_dilation(ink, iterations=grow); ij = nd.distance_transform_edt(m, return_distances=False, return_indices=True); return L[tuple(ij)]
# --- the hand (points in half-pixels of the scamp from 1080, 60)
F = 4; X0, Y0, X1, Y1 = 1130, 70, 1696, 700
a = Image.open(SC + 'scamp-03.png').convert('RGB').crop((X0, Y0, X1, Y1))
im = a.resize((a.width * F, a.height * F), Image.LANCZOS).filter(ImageFilter.GaussianBlur(2.4))
n = np.asarray(im).astype(float); r, g, b = n[..., 0], n[..., 1], n[..., 2]; L = .2126 * r + .7152 * g + .0722 * b
to = lambda pts: [((x / 2 + 1080 - X0) * F, (y / 2 + 60 - Y0) * F) for x, y in pts]
right = [(640,192),(660,192),(690,205),(724,234),(760,270),(792,296),(830,303),(848,318),(858,344),(872,361),(879,382),(882,410),(889,445),(894,500),(898,570),(902,630),(907,660),(919,690),(941,723),(958,750),(969,785),(987,825),(1005,858),(1031,900),(1056,939),(1081,975),(1106,1009),(1131,1049),(1156,1090),(1180,1132),(1199,1165),(1214,1200),(1230,1240),(1250,1290)]
left = [(695,742),(703,751),(716,771),(734,806),(751,850),(771,900),(789,945),(804,1000),(819,1045),(830,1090),(838,1130),(847,1180),(855,1225),(861,1260),(866,1300)]
poly = to(spline(right)) + to(list(reversed(spline(left)))) + to([(660,735),(570,650),(520,560),(440,430),(405,330),(430,280),(470,240),(560,205)])
def pm(p):
    m = Image.new('L', im.size, 0); ImageDraw.Draw(m).polygon([tuple(q) for q in p], fill=255); return np.asarray(m) > 0
hand = pm(poly); mx, mn = n.max(-1), n.min(-1); sat = (mx - mn) / np.maximum(mx, 1)
green = (g > r * 1.12) & (g > b * 1.08) & (g > 45); ink = L < 92
pink = (r > g * 1.38) & (r > 190) & ~ink                                # the sky
sprig_zone = pm(to([(120,40),(520,40),(520,250),(462,300),(300,310),(130,190)])) & ~hand
sprig = sprig_zone & (green | (ink & nd.binary_dilation(green, iterations=26)))
lab, k = nd.label(hand & ~pink); sz = nd.sum(hand & ~pink, lab, range(1, k + 1)); solid = lab == (1 + int(np.argmax(sz)))
solid = nd.binary_opening(solid, iterations=5) | (solid & nd.binary_dilation(nd.binary_opening(solid, iterations=5), iterations=6))
out = np.zeros(n.shape[:2] + (4,), np.uint8); col = lambda m, c: out.__setitem__(m, c)
mid = None
mid = nd.binary_opening(nd.gaussian_filter(unline(L, L < 125), 4) < 205, iterations=11)
ml, mk = nd.label(mid); mid &= np.concatenate([[0], nd.sum(mid, ml, range(1, mk + 1))])[ml] > 2500
tone = solid & ~ink; core = nd.binary_dilation(nd.binary_opening(tone, iterations=6), iterations=7) & tone
solid &= ~(tone & ~core & nd.binary_dilation(~solid, iterations=16))   # slivers of column or sky caught outside the outline
col(solid, (255, 255, 255, 255)); col(solid & mid, (128, 128, 128, 255)); stem = nd.binary_closing(green & ~ink, iterations=9) & ~ink & ~solid & sprig_zone; sprig |= stem; col(((solid | sprig) & green & ~ink) | stem, (0, 255, 0, 255)); col((solid | sprig) & ink, (0, 0, 0, 255))
Image.fromarray(out).save('concepts/081b-hand.png'); print('hand', out.shape)
# --- the fragment
f = Image.open('../../../site/media/2026-12-22/image-06-2160.jpg').convert('RGB').crop((400, 560, 1840, 2200)); m = np.asarray(f).astype(float)
bgc = np.array([238, 241, 243]); d = np.abs(m - bgc).max(-1); s = nd.binary_fill_holes(nd.binary_closing(nd.gaussian_filter(d, 2) > 17, iterations=5)); lab, k = nd.label(s); s = lab == 1 + int(np.argmax(nd.sum(s, lab, range(1, k + 1))))
s = nd.gaussian_filter(nd.binary_opening(s, iterations=4).astype(float), 1.5)
fr = np.dstack([m, s * 255]).clip(0, 255).astype(np.uint8); ys, xs = np.where(s > .5); print('frag bbox', xs.min(), xs.max(), ys.min(), ys.max())
Image.fromarray(fr).save('concepts/081b-frag.png')
# --- the pit (points at 1342 wide, the size the scamp was looked at; P = the drawing's width in poster pixels, enlarged once)
P = 3731; v = P / 1342; f = P / 2160; it = lambda k: max(1, round(k * f))
p = Image.open(SC + 'scamp-02.png').convert('RGB'); p = p.resize((P, round(P * p.height / p.width)), Image.LANCZOS).filter(ImageFilter.GaussianBlur(1.9)); n = np.asarray(p).astype(float)
r, g, b = n[..., 0], n[..., 1], n[..., 2]; L = .2126 * r + .7152 * g + .0722 * b; im = p
pv = lambda pts: pm([(x * v, y * v) for x, y in pts]); pq = lambda pts: pm([((x + 420) * f, (y + 1866) * f) for x, y in pts])
top = [(-9, 948), (60, 962), (120, 985), (200, 1015), (268, 1050), (330, 1030), (400, 1010), (500, 985), (600, 962), (672, 943), (740, 965), (850, 995), (950, 1030), (1062, 1078), (1150, 1050), (1230, 1012), (1342, 975), (1351, 972)]
foot = [(1351, 1315), (673, 1641), (-9, 1324)]
block = pv([(x, y - 13) for x, y in top] + foot); soil = pv(top + foot)
floor = pq([(33,262),(160,222),(262,172),(330,148),(390,129),(440,110),(500,95),(550,62),(640,62),(675,20),(700,25),(750,45),(800,62),(870,90),(910,112),(1010,140),(1100,175),(1210,215),(1287,264),(1272,288),(1202,315),(1130,351),(1050,394),(960,435),(880,476),(780,529),(662,588),(540,535),(480,498),(400,472),(320,443),(250,405),(205,370),(150,330),(90,300)])
green = (g > r * 1.5) & (g > b * 1.5) & pv([(620,1310),(735,1310),(735,1395),(620,1395)])
ink = L < 64; key = (nd.gaussian_filter(L, 2.6 * f) < 84) & floor
pots = nd.binary_dilation(nd.binary_opening((g > b * 1.03) & (r - b > 25) & floor, iterations=it(3)), iterations=it(2))
pots |= pq([(135,140),(165,105),(210,98),(245,130),(262,190),(240,235),(180,215),(150,180)]) | pq([(805,95),(835,12),(880,35),(858,102)]) | pq([(910,135),(945,75),(1000,85),(1015,125),(985,165),(940,172)]) | pq([(1125,235),(1150,202),(1220,200),(1242,250),(1180,265)]) | pq([(575,50),(605,22),(655,25),(670,50),(610,65)])
ink |= nd.binary_opening(key & ~pots, iterations=it(1))
ink |= (nd.gaussian_filter(L, 14) - nd.gaussian_filter(L, 1.2) > 17) & nd.binary_erosion(floor & ~pots, iterations=6) & ~nd.binary_dilation(key, iterations=5)   # the joints between the tesserae
o = np.zeros(n.shape[:2] + (4,), np.uint8); o[floor & ~pots] = (128, 128, 128, 255); o[green] = (0, 255, 0, 255)
# the two lower edges of the cut get the pen line its other edges have (the scamp left them to the dark ground)
edge = Image.new('L', im.size, 0); ImageDraw.Draw(edge).line([(x * v, y * v) for x, y in foot], fill=255, width=11, joint='curve'); e = nd.gaussian_filter(np.asarray(edge) / 255., 2.2); wob = nd.gaussian_filter(np.random.default_rng(81).random(ink.shape), 8)
ink = (ink & block) | ((e + (wob - .5) * 4) > .42) & (e > .1); o[ink] = (0, 0, 0, 255)
sh = nd.binary_opening(nd.gaussian_filter(unline(L, L < 64, it(3)), 3 * f) < 143, iterations=it(3)) & ~nd.binary_opening((r > 215) & (g < 150), iterations=it(2)) & soil & ~(o[..., 3] > 0); o[sh] = (64, 64, 64, 255)
Image.fromarray(o).save('concepts/081b-pit.png'); print('pit', o.shape)
