#!/usr/bin/env python3
"""Picture to poster: a round-up reel of match cuts (Ben, 30 Dec 2026, from a reference reel he sent: a title, then raw image / design
pairs cut hard on the beat). python3 roundup.py [--sheet]   -> deliver/roundup/picture-to-poster.mp4 (1080 x 1920, 30 fps, silent)
Each raw picture is laid exactly where its poster's template put it (numbers from the concept's .tpl.js, in poster px, 1080 x 1528),
so the subject doesn't move on the cut. The look is ours (Ben, 30 Dec: match our reels and the site): the title is a story card (images.mjs:
white, EB Garamond, Geist Mono labels, a dot in the day's colour, pictures scattered round it); each raw picture sits on the making-of
reels' white artboard with its guides and blue selection box on the dark pasteboard (reel.py), each poster on their black end card. Every shot is one beat of the song (BPM=126 python3 roundup.py), the title is one bar, the whole loop six."""
import json, os, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont
os.chdir(os.path.dirname(os.path.abspath(__file__)))
S, W, H, FPS = '../../../site/', 1080, 1528, 30
BPM = float(os.environ.get('BPM', 126))   # the song's tempo (Flower In A Hurricane: 126 on most sites, Ben's pick, 30 Dec)
PW, PH = 952, 1347            # the poster at the size of the other reels (motion.py), so the profile grid matches
X0, Y0 = (1080 - PW) // 2, (1920 - PH) // 2
PASTE, BLUE, GUIDE = (52, 52, 52), (13, 153, 255), (60, 175, 225)   # as reel.py
INK, MUTED, FAINT = (17, 17, 17), (138, 138, 134), (196, 196, 192)      # as site/style.css
DATES = {'051': '2026-11-22', '064': '2026-12-05', '087': '2026-12-28', '070': '2026-12-11', '089': '2026-12-30', '068': '2026-12-09', '062': '2026-12-03', '069': '2026-12-10', '083': '2026-12-24'}
# issue, raw picture, poster, (x, y, width) of the whole picture in poster px; None = found by fit()
h69 = 1528 / 1404 * 2160; w70 = 1080 / 0.31; w68 = 1080 / 0.94; w83 = 1048 / 0.6
P = [
  ('064', 'roundup-src/064.jpg', '064-pressure-made-this-star', (540 - 945 - 21.6, 286.7, 1890)),
  ('087', 'roundup-src/087.png', '087-thirty-one-nights-of-music', None),
  ('070', 'roundup-src/070.jpg', '070-the-road-well-taken', (-0.28 * w70, -0.18 * w70 * 1561 / 2160, w70)),
  ('089', 'roundup-src/089.png', '089-the-polar-express-running-pattern', (0, 0, 1080)),
  ('068', 'roundup-src/068.jpg', '068-the-chemistry-of-stamina', (-0.03 * w68, 230 - 0.02 * w68 * 3074 / 2160, w68)),
  ('062', 'roundup-src/062.jpg', '062-a-trillion-glimpses-of-home', None),
  ('069', 'roundup-src/069.jpg', '069-a-room-with-a-past', (540 - 0.61 * h69, 0, h69)),
  ('051', 'roundup-src/051-hiroshige.jpg', '051-the-long-roads-quiet-pause', (-673.0, -396.5, 2854.1), (204, 1305)),
  ('083', 'roundup-src/083.jpg', '083-ninety-four-billion-letters-of-mistletoe', (16 - w83 * 0.24, 1376 - w83 * 1440 / 2160, w83)),
]

def fit(iss, poster):
    a = np.asarray(poster.resize((W, H)).convert('RGB')).astype(int)
    if iss == '062':     # the disc: the cyan's extents
        m = (a[..., 2] - a[..., 0] > 70) & (a[..., 1] > 120); ys = np.where(m.sum(1) > 60)[0]; ys = ys[ys < H * 0.6]
        cy, r = (ys[0] + ys[-1]) / 2, None
        xs = np.where(m[:int(H * 0.6)].sum(0) > 60)[0]; cx, r = (xs[0] + xs[-1]) / 2, (max(xs[-1] - xs[0], ys[-1] - ys[0])) / 2
        s = r / 690; print('062 disc', cx, cy, r); return (cx - 815 * s, cy - 965 * s, 1631 * s)
    red = ((a[..., 0] > 190) & (a[..., 1] < 110)).astype(float)      # 087: slide the trumpet's silhouette over the red ink
    # the template trims the render to its ink, then sets that 1.32 sheets wide from x = -0.03 W; only its height is searched for
    al = Image.open(P[1][1]).split()[3]; bx = al.point(lambda v: 255 if v > 20 else 0).getbbox(); k = 1080 * 1.32 / (bx[2] - bx[0]); x = -0.03 * W
    A = np.asarray(al.crop(bx).resize((round((bx[2] - bx[0]) * k), round((bx[3] - bx[1]) * k)))) > 128; best = (-1, 0)
    for y in range(300, 1100, 2):
        c = np.zeros((H, W)); t = A[:H - y, 32:32 + W]; c[y:y + t.shape[0], :t.shape[1]] = t
        v = (c * red).sum() / np.sqrt(c.sum() + 1)
        if v > best[0]: best = (v, y)
    print('087 fit', best); return (x - bx[0] * k, best[1] - bx[1] * k, al.width * k)

def shot(raw, at, band=(0, H)):
    """The raw picture in place on the white artboard; returns it with its visible rect in poster px."""
    k = 2; im = Image.open(raw).convert('RGBA'); c = Image.new('RGB', (W * k, H * k), (255, 255, 255)); x, y, w = at; h = w * im.height / im.width
    box = (max(0, -x) / w * im.width, max(0, band[0] - y) / h * im.height, min(w, W - x) / w * im.width, min(h, band[1] - y) / h * im.height)
    r = [max(0, x), max(band[0], y), min(W, x + w), min(band[1], y + h)]
    im = im.resize((round((r[2] - r[0]) * k), round((r[3] - r[1]) * k)), Image.LANCZOS, box=box)
    if im.getchannel('A').getextrema()[0] == 0 and raw.startswith('roundup-src/087'):                       # an object render: the selection hugs its ink
        q = im.getchannel('A').point(lambda v: 255 if v > 20 else 0).getbbox(); ox, oy = r[0], r[1]
        c.paste(im, (round(ox * k), round(oy * k)), im); return c, [ox + q[0] / k, oy + q[1] / k, ox + q[2] / k, oy + q[3] / k]
    c.paste(im, (round(r[0] * k), round(r[1] * k))); return c, r

def face(slug, w, size):
    from fontTools.ttLib import TTFont
    out = f'/tmp/{slug}-{w}.ttf'
    if not os.path.exists(out): f = TTFont(f'node_modules/@fontsource/{slug}/files/{slug}-latin-{w}-normal.woff2'); f.flavor = None; f.save(out)
    return ImageFont.truetype(out, size)
MONO, HEAD = face('geist-mono', 500, 22), face('eb-garamond', 400, 168)
def width(d, t, f, tr): return d.textlength(t, font=f) + tr * (len(t) - 1)
def put(d, x, y, t, f, fill, tr):                                     # baseline y, tracked, the pair kerning kept
    for i, ch in enumerate(t):
        d.text((x, y), ch, font=f, fill=fill, anchor='ls')
        if i + 1 < len(t): x += d.textlength(t[i:i + 2], font=f) - d.textlength(t[i + 1], font=f) + tr
def mid(d, y, t, f, fill, tr): put(d, (1080 - width(d, t, f, tr)) / 2, y, t, f, fill, tr)
def dot(c, x, y, col, r=6):                                           # smooth at any size
    m = Image.new('L', (r * 16, r * 16)); ImageDraw.Draw(m).ellipse((0, 0, r * 16 - 1, r * 16 - 1), fill=255); m = m.resize((r * 2, r * 2), Image.LANCZOS); c.paste(col, (round(x - r), round(y - r)), m)
def kicker(c, y, t, col):
    d = ImageDraw.Draw(c); w = width(d, t, MONO, 0.44); x = (1080 - w - 24) / 2; dot(c, x + 6, y - 8, col); put(d, x + 24, y, t, MONO, INK, 0.44)
accent = lambda iss: tuple(int(json.load(open(f'{S}data/{DATES[iss]}.json'))['palette']['colours'][0][i:i + 2], 16) for i in (1, 3, 5))

# the title: a story card; a word and a picture arrive on each beat, everything already in its final place
SCATTER = [('068', 70, 258, 300), ('062', 690, 258, 320), ('087', 150, 1370, 290), ('083', 640, 1340, 350)]
def title(n):
    c = Image.new('RGB', (1080, 1920), (255, 255, 255)); d = ImageDraw.Draw(c)
    for iss, x, y, w in SCATTER[:n + 1]:
        im = Image.open(next(p[1] for p in P if p[0] == iss)).convert('RGBA'); g = Image.new('RGBA', im.size, (242, 242, 240, 255)); g.alpha_composite(im); im = g.convert('RGB'); h = round(w * im.height / im.width); c.paste(im.resize((w, h), Image.LANCZOS), (x, y))
    kicker(c, 754, 'OUR 2026 IN POSTERS', accent('083')); mid(d, 794, '60 BRIEFS · 152 POSTERS', MONO, MUTED, 0.44)
    tr = -2.5; l1, l2 = 'Picture', 'to poster'
    mid(d, 972, l1, HEAD, INK, tr)
    if n > 1: put(d, (1080 - width(d, l2, HEAD, tr)) / 2, 1118, l2 if n > 2 else 'to', HEAD, INK, tr)
    mid(d, 1227, 'dailyposter.design', MONO, MUTED, 0.44); return c

def label(c, iss, word, i):
    d = ImageDraw.Draw(c); y = 250; dot(c, X0 + 6, y - 8, accent(iss)); put(d, X0 + 24, y, f'NO. {iss}', MONO, (255, 255, 255), 0.44)
    put(d, X0 + PW - width(d, word, MONO, 0.44), y, word, MONO, (255, 255, 255), 0.44)
def frame(art, z, iss, i, sel=None):
    c = Image.new('RGB', (1080, 1920), PASTE if sel else (0, 0, 0)); w, h = PW * z, PH * z; x0, y0 = (1080 - w) / 2, (1920 - h) / 2
    c.paste(art.resize((round(w), round(h)), Image.LANCZOS), (round(x0), round(y0)))
    if sel:
        g = c.copy(); d = ImageDraw.Draw(g); X, Y = (lambda v: x0 + v * w / W), (lambda v: y0 + v * h / H)
        for q in range(9): d.line([(X(16 + 131 * q), y0), (X(16 + 131 * q), y0 + h - 1)], fill=GUIDE); d.line([(x0, Y(16 + 187 * q)), (x0 + w - 1, Y(16 + 187 * q))], fill=GUIDE)
        c = Image.blend(c, g, 0.45); d = ImageDraw.Draw(c); a, b, e, f = X(sel[0]), Y(sel[1]), X(sel[2]) - 1, Y(sel[3]) - 1
        d.rectangle((a, b, e, f), outline=BLUE, width=3)
        for hx in (a, (a + e) / 2, e):
            for hy in (b, (b + f) / 2, f):
                if (hx, hy) != ((a + e) / 2, (b + f) / 2): d.rectangle((hx - 7, hy - 7, hx + 7, hy + 7), fill=(255, 255, 255), outline=BLUE, width=3)
    label(c, iss, 'PICTURE' if sel else 'POSTER', i); return c

pairs = []
for iss, raw, slug, at, *band in P:
    po = Image.open(f'{S}showcase/{slug}.jpg').convert('RGB'); at = at or fit(iss, po); a, sel = shot(raw, at, *band); pairs.append((iss, a, po.resize((W * 2, H * 2), Image.LANCZOS), sel))
if '--sheet' in sys.argv:
    s = Image.new('RGB', (len(pairs) * 250, 1080), '#333')
    for i, (iss, a, b, _) in enumerate(pairs):
        for j, im in enumerate((a, b, Image.blend(a, b, 0.5))): s.paste(im.resize((245, 347)), (i * 250, j * 357))
    s.save('/tmp/claude-0/roundup-sheet.jpg', quality=90); sys.exit()
os.makedirs('deliver/roundup', exist_ok=True); out = 'deliver/roundup/picture-to-poster.mp4'
ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '1080x1920', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '15', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], stdin=subprocess.PIPE)
at_beat = lambda b: round(b * 60 / BPM * FPS)                          # the frame each beat starts on, so the cuts never drift from the song
n = 0
for b, w in enumerate((1, 2, 3, 3)):
    f = title(w).tobytes()
    while n < at_beat(b + 1): ff.stdin.write(f); n += 1
for i, (iss, a, b, sel) in enumerate(pairs):
    s0, cut, end = (at_beat(4 + 2 * i + q) for q in (0, 1, 2))
    while n < end: ff.stdin.write(frame(a if n < cut else b, 1 + 0.03 * (n - s0) / (end - s0 - 1), iss, i, sel if n < cut else None).tobytes()); n += 1
f = frame(pairs[-1][2], 1.03, pairs[-1][0], 0).tobytes()                # the last poster holds, so the loop is six whole bars
while n < at_beat(24): ff.stdin.write(f); n += 1
ff.stdin.close(); ff.wait(); print(out, n / FPS, 's')
