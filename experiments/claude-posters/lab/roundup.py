#!/usr/bin/env python3
"""Picture to poster: a round-up reel of match cuts (Ben, 30 Dec 2026, from a reference reel he sent: a title, then raw image / design
pairs cut hard on the beat). python3 roundup.py [--sheet]   -> deliver/roundup/picture-to-poster.mp4 (1080 x 1920, 30 fps, silent)
Each raw picture is laid exactly where its poster's template put it (numbers from the concept's .tpl.js, in poster px, 1080 x 1528),
so the subject doesn't move on the cut. 120 bpm: every shot is half a second (15 frames), the title is one bar."""
import os, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont
os.chdir(os.path.dirname(os.path.abspath(__file__)))
S, W, H, FPS, BEAT = '../../../site/', 1080, 1528, 30, 15
PW, PH = 952, 1347            # the poster at the size of the other reels (motion.py), so the profile grid matches
X0, Y0 = (1080 - PW) // 2, (1920 - PH) // 2
BG, PALE = (14, 14, 14), (244, 241, 236)
# issue, raw picture, poster, (x, y, width) of the whole picture in poster px; None = found by fit()
c67 = 912 / 0.472; h69 = 1528 / 1404 * 2160; w70 = 1080 / 0.31; w68 = 1080 / 0.94; w83 = 1048 / 0.6
P = [
  ('064', 'media/2026-12-05/design-05-2160.jpg', '064-pressure-made-this-star', (540 - 945 - 21.6, 286.7, 1890)),
  ('087', 'media/2026-12-28/object-3.png', '087-thirty-one-nights-of-music', None),
  ('070', 'media/2026-12-11/image-02-2160.jpg', '070-the-road-well-taken', (-0.28 * w70, -0.18 * w70 * 1561 / 2160, w70)),
  ('067', 'media/2026-12-08/image-09-2160.jpg', '067-twelve-months-of-luck', (84 - 0.243 * c67, 327 - 0.257 * c67, c67)),
  ('068', 'media/2026-12-09/image-01-2160.jpg', '068-the-chemistry-of-stamina', (-0.03 * w68, 230 - 0.02 * w68 * 3074 / 2160, w68)),
  ('062', 'media/2026-12-03/image-01-2160.jpg', '062-a-trillion-glimpses-of-home', None),
  ('069', 'media/2026-12-10/image-01-2160.jpg', '069-a-room-with-a-past', (540 - 0.61 * h69, 0, h69)),
  ('083', 'media/2026-12-24/design-01-2160.jpg', '083-ninety-four-billion-letters-of-mistletoe', (16 - w83 * 0.24, 1376 - w83 * 1440 / 2160, w83)),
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
    al = Image.open(S + P[1][1]).split()[3]; bx = al.point(lambda v: 255 if v > 20 else 0).getbbox(); k = 1080 * 1.32 / (bx[2] - bx[0]); x = -0.03 * W
    A = np.asarray(al.crop(bx).resize((round((bx[2] - bx[0]) * k), round((bx[3] - bx[1]) * k)))) > 128; best = (-1, 0)
    for y in range(300, 1100, 2):
        c = np.zeros((H, W)); t = A[:H - y, 32:32 + W]; c[y:y + t.shape[0], :t.shape[1]] = t
        v = (c * red).sum() / np.sqrt(c.sum() + 1)
        if v > best[0]: best = (v, y)
    print('087 fit', best); return (x - bx[0] * k, best[1] - bx[1] * k, al.width * k)

def shot(raw, poster, at, paper=(232, 232, 226)):
    """The raw picture in place, clipped to the poster's rect, on the reel's black (an object render gets a plain pale sheet)."""
    k = 2; im = Image.open(S + raw); obj = im.mode == 'RGBA'
    c = Image.new('RGB', (W * k, H * k), paper if obj else BG); x, y, w = at; h = w * im.height / im.width
    im = im.convert('RGBA')
    sx0, sy0 = max(0, -x) / w * im.width, max(0, -y) / h * im.height; sx1, sy1 = min(w, W - x) / w * im.width, min(h, H - y) / h * im.height
    dx, dy = max(0, x), max(0, y); dw, dh = min(W, x + w) - dx, min(H, y + h) - dy
    im = im.resize((round(dw * k), round(dh * k)), Image.LANCZOS, box=(sx0, sy0, sx1, sy1)); c.paste(im, (round(dx * k), round(dy * k)), im)
    return c

def ttf(name):
    from fontTools.ttLib import TTFont
    import glob
    out = f'/tmp/{name}.ttf'
    if not os.path.exists(out): f = TTFont(glob.glob(f'fonts-private/*/{name}.woff2')[0]); f.flavor = None; f.save(out)
    return out

BIG, SMALL = ImageFont.truetype(ttf('PPNeueMontreal-Medium'), 300), ImageFont.truetype(ttf('PPNeueMontreal-Medium'), 30)
def tracked(d, x, y, t, f, fill, tr):
    for i, ch in enumerate(t):
        d.text((x, y), ch, font=f, fill=fill, anchor='ls'); x += d.textlength(t[i:i + 2], font=f) - (d.textlength(t[i + 1], font=f) if i + 1 < len(t) else 0) + tr
def title(n):
    c = Image.new('RGB', (1080, 1920), BG); d = ImageDraw.Draw(c)
    for i, t in enumerate(['Picture', 'to', 'poster'][:n]): tracked(d, X0 - 14, 820 + i * 262, t, BIG, PALE, -11)
    return c
def frame(art, z, iss):
    c = Image.new('RGB', (1080, 1920), BG); w, h = round(PW * z), round(PH * z)
    c.paste(art.resize((w, h), Image.LANCZOS), ((1080 - w) // 2, (1920 - h) // 2))
    tracked(ImageDraw.Draw(c), X0, 250, f'(No. {iss})', SMALL, PALE, -0.6); return c

pairs = []
for iss, raw, slug, at in P:
    po = Image.open(f'{S}showcase/{slug}.jpg').convert('RGB'); at = at or fit(iss, po); pairs.append((iss, shot(raw, po, at), po.resize((W * 2, H * 2), Image.LANCZOS)))
if '--sheet' in sys.argv:
    s = Image.new('RGB', (len(pairs) * 250, 1080), '#333')
    for i, (iss, a, b) in enumerate(pairs):
        for j, im in enumerate((a, b, Image.blend(a, b, 0.5))): s.paste(im.resize((245, 347)), (i * 250, j * 357))
    s.save('/tmp/claude-0/roundup-sheet.jpg', quality=90); sys.exit()
os.makedirs('deliver/roundup', exist_ok=True); out = 'deliver/roundup/picture-to-poster.mp4'
ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '1080x1920', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '15', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], stdin=subprocess.PIPE)
n = 0
for w in (1, 2, 3, 3):
    b = title(w).tobytes()
    for _ in range(BEAT): ff.stdin.write(b); n += 1
for iss, a, b in pairs:
    for k in range(2 * BEAT): ff.stdin.write(frame(a if k < BEAT else b, 1 + 0.03 * k / (2 * BEAT - 1), iss).tobytes()); n += 1
ff.stdin.close(); ff.wait(); print(out, n / FPS, 's')
