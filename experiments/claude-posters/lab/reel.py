#!/usr/bin/env python3
"""Making-of reel: python3 reel.py <issue> <concept> <picked colourway>
  e.g. python3 reel.py 053 c3 a
Needs the snapshots of the picked poster: CAP=1 node render.mjs posters/<issue>-<concept>-<x>.js → out/..-snaps/.

On moving days (when out/<issue>-<concept>-<pick>-motion-frames/ exists) it ends with the motion being made:
a timeline, keyframes clicked in, before/after, the playhead scrubbed back and forth, and the end card moving.

A sped-up screen recording of the poster being made, the way designers post them (Ben's reference, 24 Nov 2026):
an artboard on a dark pasteboard, a cursor doing the work, selection boxes with handles, magenta smart guides when
something snaps, quick zooms and jump cuts. No app chrome, no menus, no labels. In the order it was really made:
the background rectangle dragged out, the image placed and dragged into position, pixelated click by click, the
small type set in text boxes, the squares repeated along, the headline typed line by line (set loose, then dragged
onto its centre line), the whole sheet selected, the paper coming on up close, the ink trials on that paper, then
the finished poster on black.
1080 × 1920, 30 fps.
"""
import glob, math, os, re, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont
os.chdir(os.path.dirname(os.path.abspath(__file__)))
issue, concept, pick = sys.argv[1:4]
FPS, SW, SH = 30, 1080, 1920
PASTE, BLUE, MAGENTA, GUIDE = (52, 52, 52), (13, 153, 255), (255, 46, 191), (60, 175, 225)
rng = np.random.default_rng(int(issue) * 7 + 3)

snapdir = f'out/{issue}-{concept}-{pick}-snaps'
snaps = [(re.sub(r'^\d+-', '', os.path.basename(p)[:-4]), p) for p in sorted(glob.glob(f'{snapdir}/*.png'), key=lambda q: int(re.match(r'(\d+)-', os.path.basename(q)).group(1)) if re.match(r'\d+-', os.path.basename(q)) else 0)]   # numeric order: 100- after 99-, not after 10- (088 5E had 125 snaps)
class _Snaps(dict):
    # snaps load from disk when asked for, the last few kept (a grid 32 contact sheet has 60+ snaps: holding them all at
    # full size ran out of memory)
    def __init__(self, paths): super().__init__(); self.p = dict(paths); self.order = []
    def __contains__(self, n): return n in self.p
    def __getitem__(self, n):
        if not dict.__contains__(self, n):
            dict.__setitem__(self, n, np.asarray(Image.open(self.p[n]).convert('RGBA'))); self.order.append(n)
            while len(self.order) > 12: dict.__delitem__(self, self.order.pop(0))
        return dict.__getitem__(self, n)
S = _Snaps(snaps)
PH, PW = S['bg'].shape[:2]; K = PW / 1080; DW, DH = 1080, PH / K          # design units
rgb = lambda n: S[n][..., :3]
BLANK = np.full((PH, PW, 3), 246, np.uint8)
def font(w, size):
    path = f'out/work-sans-{w}.ttf'
    if not os.path.exists(path):
        from fontTools.ttLib import TTFont
        f = TTFont(f'node_modules/@fontsource/work-sans/files/work-sans-latin-{w}-normal.woff2'); f.flavor = None; f.save(path)
    return ImageFont.truetype(path, size)
TIP = font(500, 19)

def ease(t): t = min(1, max(0, t)); return t * t * (3 - 2 * t)
def ease_out(t): t = min(1, max(0, t)); return 1 - (1 - t) ** 3
def diffbox(a, b, thr=24):
    d = np.abs(a.astype(np.int16) - b.astype(np.int16)).sum(2) > thr; ys, xs = np.nonzero(d)
    if not len(xs): return None
    return [xs.min() / K, ys.min() / K, (xs.max() + 1) / K, (ys.max() + 1) / K]
def layer_of(a, b, thr=12):      # what b adds over a, as an RGBA layer
    d = np.abs(a.astype(np.int16) - b.astype(np.int16)).sum(2) > thr
    L = np.zeros((PH, PW, 4), np.uint8); L[..., :3] = b; L[..., 3] = d * 255; return L
def shift(L, dx, dy):            # move a layer by design units
    dx, dy = int(round(dx * K)), int(round(dy * K)); out = np.zeros_like(L)
    ys, yd = (slice(max(0, -dy), PH - max(0, dy)), slice(max(0, dy), PH - max(0, -dy)))
    xs, xd = (slice(max(0, -dx), PW - max(0, dx)), slice(max(0, dx), PW - max(0, -dx)))
    out[yd, xd] = L[ys, xs]; return out
def over(base, L, cut=None):
    a = L[..., 3:4].astype(np.float32) / 255
    if cut is not None: a = a.copy(); a[:, cut:] = 0
    return (base * (1 - a) + L[..., :3] * a).astype(np.uint8)
def bb_of(L):
    ys, xs = np.nonzero(L[..., 3] > 60); return [xs.min() / K, ys.min() / K, (xs.max() + 1) / K, (ys.max() + 1) / K]

# ---------- cursor paths: curved, quick out of the gate, settling with a small overshoot ----------
def path(p0, p1, t, bow=None):
    t = min(1, max(0, t)); (x0, y0), (x1, y1) = p0, p1; dx, dy = x1 - x0, y1 - y0; L = math.hypot(dx, dy) + 1e-6
    bow = (0.12 if bow is None else bow) * L
    u = 1 - (1 - t) ** 3.2                                         # fast start, slow landing
    u += math.sin(min(1, t * 1.15) * math.pi) * 0.025 * (t > 0.6)  # a hair past, then back
    px, py = -dy / L, dx / L; b = math.sin(u * math.pi) * bow
    return (x0 + dx * u + px * b, y0 + dy * u + py * b)
def tdur(p0, p1): return 0.18 + 0.12 * math.log2(1 + math.hypot(p1[0] - p0[0], p1[1] - p0[1]) / 40)   # Fitts-ish

# ---------- the timeline: segments that each say, for t in 0..1, what's on the artboard and screen ----------
segs = []   # (duration, fn(t) -> dict(poster, cursor, shape, over, cam, cut))
cur = [DW + 260, DH * 0.75]           # cursor starts off the artboard, bottom right
MF = sorted(glob.glob(f'out/{issue}-{concept}-{pick}-motion-frames/*.png'))   # moving day: the motion chapter at the end
SPEED = float(os.environ['REEL_SPEED']) if os.environ.get('REEL_SPEED') else (0.8 if not MF else 0.74)        # everything a touch quicker than real time (quicker still on moving days, to stay under 30 s); REEL_SPEED overrides for a long build
CAM_OVR = [None]   # a fixed camera for a fast run of small text boxes (the numbers under the photos)
PACE = [1.0]   # a run of the same move (27 photos placed one by one) speeds up after the first couple, like a sped-up recording
def seg(d, fn, cam, cut=False): segs.append((d * SPEED * PACE[0], fn, cam, cut))
FIT = (DW / 2, DH / 2, 0.78)
def move(to, cam, poster, ov=lambda t: [], shape='arrow', extra=0.0, bow=None):
    p0 = tuple(cur); d = tdur(p0, to) + extra
    seg(d, lambda t, p0=p0: dict(poster=poster(t) if callable(poster) else poster, cursor=path(p0, to, t, bow), shape=shape, over=ov(t)), cam)
    cur[:] = to
def hold(d, cam, poster, ov=lambda t: [], shape='arrow', cut=False, press=False):
    p = tuple(cur); seg(d, lambda t: dict(poster=poster(t) if callable(poster) else poster, cursor=p, shape=shape, over=ov(t), press=press), cam, cut)

guides = [('v', 16 + i * 131) for i in range(9)] + [('h', 16 + i * 187) for i in range(9)]
# grid 32 days (STYLE Round 67; Ben, 10 Dec: the cells and their numbers are aligned to the fine grid): GRID32=1 shows
# the 32 x 32 grid as fainter guides between the brief grid's lines, and text boxes snap to its lines
# Ben, 13 Dec 2026 (STYLE Round 82): described days (index 4) are on the 32 grid too, and so is any concept whose
# template says `// grid: 32` (one borrowing a move from the weekly moodboard digest)
_tpl = f'concepts/{issue}-{concept}.tpl.js'
G32 = (bool(os.environ.get('GRID32')) or (int(issue) >= 68 and (int(issue) - 68) % 8 in (1, 4))
       or (os.path.exists(_tpl) and re.search(r'grid: (32|64)', open(_tpl).read()) is not None))
# `grid: 64` in the template (080 8C): the 32 grid with every cell halved, as guides and for snapping
NF = 64 if os.path.exists(_tpl) and 'grid: 64' in open(_tpl).read() else 32
G32X = [16 + i * (DW - 32) / NF for i in range(NF + 1)]; G32Y = [16 + i * (DH - 32) / NF for i in range(NF + 1)]
fine = ([('v', x) for i, x in enumerate(G32X) if i % (NF // 8)] + [('h', y) for i, y in enumerate(G32Y) if i % (NF // 8)]) if G32 else []
show_guides = {'on': False}
# Boxes drawn in the reel (text boxes, shapes dragged out) always run exactly from grid line to grid line (Ben, 28 Nov:
# no rogue boxes of our own size): each edge goes out to the nearest column / row line (or the sheet's edge), and an
# edge within 6 px of a line takes that line.
GX = sorted({0.0, DW, *[16 + i * 131 for i in range(9)], *(G32X if G32 else [])}); GY = sorted({0.0, DH, *[16 + i * 187 for i in range(9)], *(G32Y if G32 else [])})
def gridbox(x0, y0, x1, y1, tol=6):
    lo = lambda v, G: max([g for g in G if g <= v + tol] or [G[0]])
    hi = lambda v, G: min([g for g in G if g >= v - tol] or [G[-1]])
    return lo(x0, GX), lo(y0, GY), hi(x1, GX), hi(y1, GY)
bg = rgb('bg'); bgc = tuple(int(v) for v in bg[PH // 2, PW // 2])

# 0. REVEAL=1: open on the finished poster for a beat, then cut to the empty artboard (testing whether showing the
#    result first changes how many people watch to the end)
if os.environ.get('REVEAL'): hold(0.75, 'end', rgb('final'))
# 1. an empty artboard; the grid comes on
hold(0.5, FIT, BLANK, cut=True)
grid_seg = len(segs)   # the grid comes on here (timed by segment, so a frame can't skip it)
seg(0.01, lambda t: (show_guides.update(on=True), dict(poster=BLANK, cursor=tuple(cur), shape='arrow', over=[]))[1], FIT)
move((-8, -8), FIT, BLANK)
# 2. the background: a rectangle dragged out corner to corner
def rect_poster(t):
    img = BLANK.copy(); x1, y1 = path((-8, -8), (DW + 8, DH + 8), t, 0.04)
    yk, xk = int(min(DH, max(0, y1)) * K), int(min(DW, max(0, x1)) * K); img[:yk, :xk] = bg[:yk, :xk]; return img
seg(0.9, lambda t: dict(poster=rect_poster(t), cursor=path((-8, -8), (DW + 8, DH + 8), t, 0.04), shape='cross',
                        over=[('box', -8, -8, *path((-8, -8), (DW + 8, DH + 8), t, 0.04), False)]), FIT)
cur[:] = [DW + 8, DH + 8]
hold(0.25, FIT, bg, lambda t: [('box', 0, 0, DW, DH, True)])
# 2b. illustrated posters (Ben, 27 Nov 2026): how the illustration was made, as a simplified node graph on a dark canvas,
#     like the Illustration Machine flow: the brief, the scene prompt, a style node (only OUR kept illustrations, never
#     Ben's reference pack, which is other artists' work), the brief's images as references and the palette are wired
#     into a Generate node; Run is clicked, the picture resolves out of noise in the output node, and it's dragged out
#     onto the artboard, where the build carries on.
def node_chapter():
    import json as _json
    from PIL import ImageFilter
    try: cw = _json.load(open(f'concepts/{issue}-colourways.json'))[concept][pick]
    except Exception: return
    if not cw.get('scamp'): return
    root = '../../..'; sp = root + cw['scamp']
    if not os.path.exists(sp): return
    scdir = os.path.dirname(sp); meta = {}
    try: meta = next((x for x in _json.load(open(f'{scdir}/scamps.json'))['scenes'] if x.get('file') == os.path.basename(sp)), {})
    except Exception: pass
    brief = {}
    for bp in (f'{root}/site/data/{os.path.basename(scdir)}.json', f'{root}/site/data/latest.json'):
        try: brief = _json.load(open(bp)); break
        except Exception: pass
    # Ben, 27 Nov: the graph's type matches the day's data typeface (the brief's text face), node copy tracked -2%;
    # the prompt is set in mono (the text face if it is a mono, otherwise Azeret Mono), untracked. Ben, 28 Nov: ALL body
    # copy in the nodes (the brief, the prompt, the model line) in that one style: same face, size, tracking and leading;
    # only the node titles are in the text face
    def face(family, w, size):
        slug = family.lower().replace(' ', '-')
        for ww in (w, 500, 400, 600, 700):
            src = f'node_modules/@fontsource/{slug}/files/{slug}-latin-{ww}-normal.woff2'
            if os.path.exists(src):
                dst = f'out/{slug}-{ww}.ttf'
                if not os.path.exists(dst):
                    from fontTools.ttLib import TTFont
                    f = TTFont(src); f.flavor = None; f.save(dst)
                return ImageFont.truetype(dst, size)
        return font(w if w in (500, 600) else 500, size)
    F = 2                                                     # the canvas is drawn at 2x, so the zooms stay sharp
    tf = ((brief.get('type') or {}).get('text') or 'Work Sans')
    mono = tf if 'mono' in tf.lower() else 'Azeret Mono'
    BODY = 15   # one size for all body copy inside the nodes (Ben, 27 Nov)
    T1, T2, T3, TM = face(tf, 600, 22 * F), face(tf, 500, 18 * F), face(tf, 500, BODY * F), face(mono, 400, BODY * F)
    TRK = -0.02
    BGc, DOT, NODE, EDGE, TXT, DIM, WIRE = (22, 22, 25), (46, 46, 52), (38, 38, 43), (72, 72, 80), (232, 232, 236), (150, 150, 158), (170, 170, 180)
    meas = ImageDraw.Draw(Image.new('RGB', (1, 1)))
    def tlen(t, f, trk): return sum(meas.textlength(ch, font=f) for ch in t) + trk * f.size * max(0, len(t) - 1)
    def ttext(d, xy, t, f, fill, trk=TRK):
        x, y = xy
        for ch in t: d.text((x, y), ch, font=f, fill=fill); x += meas.textlength(ch, font=f) + trk * f.size
    def wrap(text, f, w, n, trk=TRK):
        out, line = [], ''
        for wd in text.split():
            t = (line + ' ' + wd).strip()
            if tlen(t, f, trk) > w * F and line: out.append(line); line = wd
            else: line = t
            if len(out) >= n: break
        if line and len(out) < n: out.append(line)
        return out
    def thumb(path, w, h):
        im = Image.open(path).convert('RGBA'); bgt = Image.new('RGBA', im.size, (58, 58, 64, 255)); bgt.alpha_composite(im); im = bgt.convert('RGB')
        r = max(w / im.width, h / im.height); im = im.resize((max(w, round(im.width * r)), max(h, round(im.height * r))), Image.LANCZOS)
        x, y = (im.width - w) // 2, (im.height - h) // 2; return im.crop((x, y, x + w, y + h))
    # our own kept illustrations without close-up faces (Round 32: the food hall's faces read as generic)
    ours = [p for p in ['illo-guide/ours-050-lone-bottle.jpg', 'illo-guide/ours-051-canopy-low-angle.jpg', 'illo-guide/ours-054-giant-trunk.jpg'] if os.path.exists(p)] or sorted(glob.glob('illo-guide/ours-*.jpg'))[:3]
    # the brief's own photos, from the brief's date folder (Ben, 6 Dec: the panel was empty on 065, whose scamps came from
    # a redo run in scamps/<date>/redo, so the folder was looked up as site/media/redo); the brief's images in its own order
    # (design copies and the Met's images), then the 3D renders, skipping any render that is almost all black (065's spindle)
    dm = re.search(r'\d{4}-\d{2}-\d{2}', scdir); med = os.path.join(root, 'site', 'media', dm.group(0) if dm else os.path.basename(scdir))
    def _blank(pth):
        try: return np.asarray(Image.open(pth).convert('L').resize((32, 32))).mean() < 12
        except Exception: return True
    photos = sorted(glob.glob(f'{med}/design-*.jpg') + glob.glob(f'{med}/image-*.jpg'), key=lambda q: int(re.search(r'-(\d+)-', os.path.basename(q)).group(1)))
    refs = [q for q in photos + sorted(glob.glob(f'{med}/object-[0-9].png')) if not _blank(q)][:3]
    cols = (cw.get('palette') or [])[:4] + ([brief.get('highlight', {}).get('hex')] if brief.get('highlight') else [])
    X0, X1 = 56, 476
    nodes = [('Brief', 250, 420), ('Prompt', 450, 780), ('Style', 810, 1010), ('References', 1040, 1240), ('Palette', 1270, 1370)]
    G = (590, 760, 1024, 930)
    scamp = Image.open(sp).convert('RGB'); ow = 1024 - 590 - 32; oh = round(ow * scamp.height / scamp.width)
    OUT = (590, 990, 1024, 990 + 52 + oh + 16)
    simg = scamp.resize((ow * F, oh * F), Image.LANCZOS)
    noise = Image.fromarray((rng.random((oh // 6 + 1, ow // 6 + 1, 3)) * 255).astype(np.uint8)).resize((ow * F, oh * F), Image.NEAREST)
    tw = (X1 - X0 - 36 - 20) // 3
    thumbs = {nm: [thumb(pth, tw * F, (y1 - y0 - 70) * F) for pth in (ours if nm == 'Style' else refs)] for nm, y0, y1 in nodes if nm in ('Style', 'References')}
    port_in = lambda i: (G[0], G[1] + 64 + i * 20)
    port_out = lambda i: (X1, (nodes[i][1] + nodes[i][2]) / 2)
    def bez(a, b, u=1.0, n=40):
        (x0, y0), (x1, y1) = a, b; c0, c1 = (x0 + 110, y0), (x1 - 110, y1); pts = []
        for j in range(int(n * u) + 1):
            t = j / n; mt = 1 - t
            pts.append((mt ** 3 * x0 + 3 * mt * mt * t * c0[0] + 3 * mt * t * t * c1[0] + t ** 3 * x1, mt ** 3 * y0 + 3 * mt * mt * t * c0[1] + 3 * mt * t * t * c1[1] + t ** 3 * y1))
        return pts
    title = (brief.get('story') or {}).get('title', '') or meta.get('headline', '')
    prompt = meta.get('prompt', '') or meta.get('angle', '')
    brief_lines, prompt_lines = wrap(title, TM, X1 - X0 - 36, 4, 0), wrap(prompt, TM, X1 - X0 - 36, 13, 0)
    # the static canvas (dots, nodes and their contents), drawn once
    base = Image.new('RGB', (SW * F, SH * F), BGc); bd = ImageDraw.Draw(base)
    for y in range(16, SH, 32):
        for x in range(16, SW, 32): bd.ellipse([x * F - 1, y * F - 1, x * F + 1, y * F + 1], fill=DOT)
    def box(d, x0, y0, x1, y1, name):
        d.rounded_rectangle([x0 * F, y0 * F, x1 * F, y1 * F], 14 * F, fill=NODE, outline=EDGE, width=2 * F)
        ttext(d, ((x0 + 18) * F, (y0 + 14) * F), name, T1, TXT)
    def node_layer(i):
        nm, y0, y1 = nodes[i]; L = Image.new('RGBA', base.size, (0, 0, 0, 0)); d = ImageDraw.Draw(L)
        box(d, X0, y0, X1, y1, nm); iy = y0 + 52
        if nm == 'Brief':
            for k, ln in enumerate(brief_lines): d.text(((X0 + 18) * F, (iy + k * 20) * F), ln, font=TM, fill=DIM)
        elif nm == 'Prompt':
            for k, ln in enumerate(prompt_lines): d.text(((X0 + 18) * F, (iy + k * 20) * F), ln, font=TM, fill=DIM)
        elif nm in thumbs:
            for k, th in enumerate(thumbs[nm]): L.paste(th, ((X0 + 18 + k * (tw + 10)) * F, iy * F))
        elif nm == 'Palette':
            for k, c in enumerate(cols):
                c = tuple(int(c[j:j + 2], 16) for j in (1, 3, 5)); d.rounded_rectangle([(X0 + 18 + k * 74) * F, iy * F, (X0 + 80 + k * 74) * F, (iy + 34) * F], 6 * F, fill=c)
        d.ellipse([(X1 - 7) * F, ((y0 + y1) / 2 - 7) * F, (X1 + 7) * F, ((y0 + y1) / 2 + 7) * F], fill=WIRE)
        return L
    layers = [node_layer(i) for i in range(len(nodes))]
    gl = Image.new('RGBA', base.size, (0, 0, 0, 0)); gd = ImageDraw.Draw(gl)
    box(gd, *G, 'Generate'); gd.text(((G[0] + 18) * F, (G[1] + 50) * F), 'Image model', font=TM, fill=DIM)
    for i in range(len(nodes)): gd.ellipse([(G[0] - 7) * F, (port_in(i)[1] - 7) * F, (G[0] + 7) * F, (port_in(i)[1] + 7) * F], fill=WIRE)
    gd.line([((G[0] + G[2]) / 2 * F, G[3] * F), ((G[0] + G[2]) / 2 * F, OUT[1] * F)], fill=WIRE, width=3 * F)
    box(gd, *OUT, 'Output')
    ox, oy = OUT[0] + 16, OUT[1] + 52
    gd.rounded_rectangle([ox * F, oy * F, (ox + ow) * F, (oy + oh) * F], 6 * F, outline=EDGE, width=2 * F)
    bx = (G[2] - 140, G[3] - 58, G[2] - 18, G[3] - 18)
    def canvas_img(shown=5, wires=0.0, run=0.0, reveal=0.0, drag=None):
        im = base.copy()
        for i in range(min(shown, len(layers))): im.paste(layers[i], (0, 0), layers[i])
        im.paste(gl, (0, 0), gl); d = ImageDraw.Draw(im)
        for i in range(len(nodes)):
            u = min(1, max(0, wires - i))
            if u > 0: d.line([(x * F, y * F) for x, y in bez(port_out(i), port_in(i), u)], fill=WIRE, width=3 * F, joint='curve')
        d.rounded_rectangle([v * F for v in bx], 10 * F, fill=BLUE if run > 0 else (64, 64, 72))
        ttext(d, ((bx[0] + 40) * F, (bx[1] + 9) * F), 'Run', T2, (255, 255, 255))
        if run > 0:
            d.rounded_rectangle([(G[0] + 18) * F, (G[3] - 40) * F, (bx[0] - 20) * F, (G[3] - 32) * F], 4 * F, fill=(60, 60, 66))
            d.rounded_rectangle([(G[0] + 18) * F, (G[3] - 40) * F, (G[0] + 18 + (bx[0] - 38 - G[0]) * min(1, run)) * F, (G[3] - 32) * F], 4 * F, fill=BLUE)
        if reveal > 0:
            blur = float(max(0, 18 * F * (1 - reveal)))
            pic = Image.blend(noise, simg.filter(ImageFilter.GaussianBlur(blur)) if blur > 0.6 else simg, min(1.0, float(reveal) * 1.4))
            if drag is None: im.paste(pic, (ox * F, oy * F))
            else:
                sc = drag[2]; pw_, ph_ = max(1, round(ow * F * sc)), max(1, round(oh * F * sc))
                im.paste(simg.resize((pw_, ph_)), (round(drag[0] * F - pw_ / 2), round(drag[1] * F - ph_ / 2)))
        return im
    # the camera: (centre x, centre y, zoom) in canvas px, eased between keys like the rest of the reel
    def view(im, cam, cursor, press=False):
        cx, cy, z = cam; w, h = SW / z, SH / z
        cx = min(max(cx, w / 2), SW - w / 2); cy = min(max(cy, h / 2), SH - h / 2)
        out = im.crop((round((cx - w / 2) * F), round((cy - h / 2) * F), round((cx + w / 2) * F), round((cy + h / 2) * F))).resize((SW, SH), Image.LANCZOS)
        sx_, sy_ = (cursor[0] - cx) * z + SW / 2, (cursor[1] - cy) * z + SH / 2
        return out, (sx_, sy_)
    camk = [(540, 960, 1.0)]
    def sseg(dur, scene, cam_to, cut=False):
        c0 = camk[-1]; camk.append(cam_to)
        def fn(t, scene=scene, c0=c0, c1=cam_to):
            u = ease(min(1, t / 0.75)); cam = tuple(a + (b - a) * u for a, b in zip(c0, c1))
            sc = scene(t); im, cpos = view(sc['img'], cam, sc['cursor'])
            return dict(screen=im, cursor=cpos, shape='arrow', press=sc.get('press', False), over=[])
        segs.append((dur * SPEED, fn, FIT, cut))
    sc0 = (SW + 80, SH * 0.6)
    sseg(0.6, lambda t: dict(img=canvas_img(shown=min(5, int(t * 6.5))), cursor=sc0), (540, 960, 1.0), cut=True)
    pc = sc0
    for i in range(len(nodes)):
        a, b = port_out(i), port_in(i); c = (X0 + (G[0] + 60 - X0) / 2 - 20, (a[1] + b[1]) / 2, 1.6 if i else 1.5)   # node titles on the left and the Generate node both in view
        sseg(0.24, lambda t, p0=pc, a=a, i=i: dict(img=canvas_img(wires=i), cursor=path(p0, a, t)), c)
        sseg(0.32, lambda t, a=a, b=b, i=i: dict(img=canvas_img(wires=i + ease(t)), cursor=bez(a, b, ease(t))[-1], press=True), c)
        pc = b
    run_at = (G[2] - 80, G[3] - 38)
    sseg(0.28, lambda t, p0=pc: dict(img=canvas_img(wires=5), cursor=path(p0, run_at, t)), (G[2] - 120, G[3] - 40, 2.1))
    sseg(0.16, lambda t: dict(img=canvas_img(wires=5, run=0.01), cursor=run_at, press=True), (G[2] - 120, G[3] - 40, 2.1))
    mid = (ox + ow / 2, oy + oh / 2)
    sseg(1.4, lambda t: dict(img=canvas_img(wires=5, run=ease(min(1, t * 1.25)), reveal=ease(t)), cursor=run_at), (mid[0] - 40, mid[1] - 60, 1.45))
    sseg(0.25, lambda t: dict(img=canvas_img(wires=5, run=1, reveal=1), cursor=path(run_at, mid, t)), (mid[0] - 60, mid[1] - 40, 1.45))
    end = (SW / 2, SH / 2 - 200)
    sseg(0.45, lambda t: dict(img=canvas_img(wires=5, run=1, reveal=1, drag=(mid[0] + (end[0] - mid[0]) * ease(t), mid[1] + (end[1] - mid[1]) * ease(t), 1 + 0.25 * ease(t))),
                              cursor=(mid[0] + (end[0] - mid[0]) * ease(t), mid[1] + (end[1] - mid[1]) * ease(t)), press=True), (540, 960, 1.0))
# GRAPH=0 leaves the node graph out (Ben, 13 Dec 2026: an A/B test over the next ten reels that include an illustration,
# instagram/graph-trial.json, in case showing the workflow makes people read the illustration as machine-made)
if 'place-illustration' in S and os.environ.get('GRAPH', '1') != '0':
    _n0 = len(segs); node_chapter()
    if len(segs) > _n0: hold(0.2, FIT, bg, cut=True)

# 3-5. the build, step by step, from the template's snaps (named by what kind of move made them):
#   place-*  an image or object placed, then dragged into position (snaps to centre)
#   step-<group>-*  a treatment applied click by click (pixelate, threshold...), watched up close
#   shape-*  a shape drawn: dragged out from its corner
#   text-*   small type set in text boxes (one per separate block)
def scaled(L, pb, sc, dx, dy):     # the layer's box scaled about its centre and moved (design units)
    x0, y0, x1, y1 = [int(round(v * K)) for v in pb]; crop = Image.fromarray(L[y0:y1, x0:x1], 'RGBA')
    w, h = max(1, round((x1 - x0) * sc)), max(1, round((y1 - y0) * sc)); im = crop.resize((w, h), Image.BILINEAR)
    out = Image.new('RGBA', (PW, PH)); cx, cy = (x0 + x1) / 2 + dx * K, (y0 + y1) / 2 + dy * K
    out.paste(im, (round(cx - w / 2), round(cy - h / 2))); return np.asarray(out)
def fit_step(n, state, cam):
    # Ben, 10 Dec 2026 (069 1B): a photo is never already the right size; it's dropped in big, sized down into its cell
    # by a corner handle, and dragged onto the grid (magenta guides when it lands), one photo at a time. Only the cell's
    # own crop is kept (memory); the frames are composed when drawn.
    full = rgb(n); L = layer_of(state, full); pb = bb_of(L); w, h = pb[2] - pb[0], pb[3] - pb[1]; S0 = 1.55
    x0, y0, x1, y1 = [int(round(v * K)) for v in pb]; crop = Image.fromarray(L[y0:y1, x0:x1].copy(), 'RGBA'); del L
    base = state
    def comp(sc, dx, dy):
        im = Image.fromarray(base); ww, hh = max(1, round((x1 - x0) * sc)), max(1, round((y1 - y0) * sc)); c = crop.resize((ww, hh), Image.BILINEAR)
        cx, cy = (x0 + x1) / 2 + dx * K, (y0 + y1) / 2 + dy * K; im.paste(c, (round(cx - ww / 2), round(cy - hh / 2)), c); return np.asarray(im)
    off = (rng.uniform(40, 90) * rng.choice([-1, 1]), rng.uniform(30, 70))
    drop = ((pb[0] + pb[2]) / 2 + off[0], (pb[1] + pb[3]) / 2 + off[1])
    move(drop, cam, base, extra=0.02)
    bx = lambda sc, o: (drop[0] - off[0] + o[0] - w * sc / 2, drop[1] - off[1] + o[1] - h * sc / 2, drop[0] - off[0] + o[0] + w * sc / 2, drop[1] - off[1] + o[1] + h * sc / 2)
    hold(0.08, cam, lambda t: comp(S0, *off), lambda t: [('box', *bx(S0, off), True)], cut=True)
    c0 = bx(S0, off)
    move((c0[2], c0[3]), cam, lambda t: comp(S0, *off), lambda t: [('box', *c0, True)])
    def size(t):
        sc = S0 + (1 - S0) * ease(t); b = bx(sc, off)
        return dict(poster=comp(sc, *off), cursor=(b[2], b[3]), shape='arrow', press=True, over=[('box', *b, True)])
    seg(0.32, size, cam)
    c1 = bx(1, off); move(((c1[0] + c1[2]) / 2, (c1[1] + c1[3]) / 2), cam, lambda t: comp(1, *off), lambda t: [('box', *c1, True)])
    def drag(t):
        u = path((0, 0), (1, 1), t, 0.1)[0]; o = (off[0] * (1 - u), off[1] * (1 - u)); b = bx(1, o)
        return dict(poster=comp(1, *o), cursor=((b[0] + b[2]) / 2, (b[1] + b[3]) / 2), shape='arrow', press=True,
                    over=[('box', *b, True)] + ([('vline', pb[0]), ('hline', pb[1])] if t > 0.8 else []))
    seg(0.4, drag, cam)
    cur[:] = [(pb[0] + pb[2]) / 2, (pb[1] + pb[3]) / 2]
    hold(0.08, cam, lambda t: rgb(n), lambda t: [('box', *pb, True)])
    return full
def place_step(n, state):
    L = layer_of(state, rgb(n)); pb = bb_of(L)
    if n == 'place-card':   # a card is a solid piece: whole rectangle, no holes where its picture matches what's under it (081 2A)
        y0, y1, x0, x1 = (int(round(v * K)) for v in (pb[1], pb[3], pb[0], pb[2])); L[y0:y1, x0:x1, 3] = 255
    off = (rng.uniform(120, 200) * rng.choice([-1, 1]), rng.uniform(80, 140))
    grab = ((pb[0] + pb[2]) / 2 + off[0], (pb[1] + pb[3]) / 2 + off[1])
    cam = ((pb[0] + pb[2]) / 2 + off[0] / 2, (pb[1] + pb[3]) / 2 + off[1] / 2, max(0.7, min(1.3, SH * 0.7 / (pb[3] - pb[1] + 200), SW * 0.85 / (pb[2] - pb[0] + 200))))
    move(grab, cam, state, extra=0.05)
    hold(0.12, cam, over(state, shift(L, *off)), lambda t: [('box', pb[0] + off[0], pb[1] + off[1], pb[2] + off[0], pb[3] + off[1], True)], cut=True)
    def drag(t, state=state, L=L, pb=pb, off=off, grab=grab):
        u = path((0, 0), (1, 1), t, 0.1)[0]; o = (off[0] * (1 - u), off[1] * (1 - u))
        return dict(poster=over(state, shift(L, *o)), cursor=(grab[0] - off[0] + o[0], grab[1] - off[1] + o[1]), shape='arrow', press=True,
                    over=[('box', pb[0] + o[0], pb[1] + o[1], pb[2] + o[0], pb[3] + o[1], True)] + ([('vline', (pb[0] + pb[2]) / 2)] if t > 0.82 else []))
    seg(0.6, drag, cam)
    cur[:] = [grab[0] - off[0], grab[1] - off[1]]
    hold(0.15, cam, rgb(n), lambda t: [('box', *pb, True)])
    return rgb(n)
def step_group(names, state):
    pbx = diffbox(state, rgb(names[-1]))
    if pbx is None: return rgb(names[-1])   # a step that changed nothing (e.g. no shadow needed behind small type on a clean ground): skip it
    bw, bh = pbx[2] - pbx[0], pbx[3] - pbx[1]
    z = max(1.0, min(1.7, SW * 0.9 / bw, SH * 0.7 / bh))
    zc = ((pbx[0] + pbx[2]) / 2 + rng.uniform(-0.15, 0.15) * bw, (pbx[1] + pbx[3]) / 2 + rng.uniform(-0.15, 0.15) * bh)
    ZOOM = (zc[0], zc[1], z)
    move((zc[0] + 90, zc[1] + 30), ZOOM, state)
    for n in names:
        hold(0.1, ZOOM, rgb(n), press=True)
        hold(0.18 if NF == 32 else 0.36, ZOOM, rgb(n))   # a grid 64 mosaic is the event: a longer look at each setting
    return rgb(names[-1])
def shape_step(n, state):
    b = gridbox(*diffbox(state, rgb(n))); cam = ((b[0] + b[2]) / 2, (b[1] + b[3]) / 2, max(0.75, min(1.4, SW * 0.7 / (b[2] - b[0] + 60), SH * 0.6 / (b[3] - b[1] + 60))))
    move((b[0], b[1]), cam, state, shape='cross')
    L = layer_of(state, rgb(n))
    def grow(t, b=b, L=L, state=state):
        x, y = path((b[0], b[1]), (b[2], b[3]), t, 0.03); m = L.copy(); m[int(y * K):, :, 3] = 0; m[:, int(x * K):, 3] = 0
        return dict(poster=over(state, m), cursor=(x, y), shape='cross', press=True, over=[('box', b[0], b[1], x, y, False)])
    seg(0.55, grow, cam)
    cur[:] = [b[2], b[3]]
    hold(0.12, cam, rgb(n), lambda t: [('box', *b, True)])
    return rgb(n)
# Ben, 29 Dec 2026 (088 5E): repeated elements are made the way a designer makes them: the first one drawn, then each next
# one an alt-drag copy of the one before, dropped into place, its width pulled out where it's longer, and now and then nudged
# back and forth against its neighbour to try the overlap. Template snaps: shape-<x> for the first, dup-<series>-NN for each
# copy (the layer it adds is the copy); LASTBOX holds where the last drawn or copied element sits.
LASTBOX = [None]; PREVN = ['bg']
def dup_step(n, state):
    # frames are loaded from the snaps when drawn (S keeps the last few), never held: a run of 100+ copies holding two
    # full frames each ran out of memory (088 5E)
    pn = PREVN[0]; L = layer_of(state, rgb(n))
    if not (L[..., 3] > 60).any(): return rgb(n)   # a copy that adds nothing visible (hidden behind another)
    pb = bb_of(L); src = LASTBOX[0] or pb
    x0, y0, x1, y1 = [int(round(v * K)) for v in pb]; crop = Image.fromarray(L[y0:y1, x0:x1].copy(), 'RGBA'); del L; w, h = pb[2] - pb[0], pb[3] - pb[1]
    ws = min(w, src[2] - src[0]) if (src[2] - src[0]) < w - 2 else w   # a copy of a shorter element is pulled out after it lands
    def comp(wd, dx, dy):
        im = Image.fromarray(rgb(pn)); c = crop.resize((max(1, round(wd * K)), y1 - y0), Image.BILINEAR) if abs(wd - w) > 0.5 else crop
        im.paste(c, (x0 + round(dx * K), y0 + round(dy * K)), c); return np.asarray(im)
    base = lambda t: rgb(pn); fin = lambda t: rgb(n)
    off = (src[0] - pb[0], src[1] - pb[1])
    mid = ((src[0] + pb[2]) / 2, (src[1] + pb[3]) / 2); span = max(abs(off[0]) + w, abs(off[1]) + h)
    z = max(0.85, min(1.6, SW * 0.7 / (span + 160), SH * 0.55 / (span + 160))); hw, hh = SW / 2 / z, SH / 2 / z
    cam = CAM_OVR[0] or (min(DW - hw + 60, max(hw - 60, mid[0])), min(DH - hh + 60, max(hh - 60, mid[1])), z)   # keep the artboard filling the frame
    grab = (src[0] + min(ws, src[2] - src[0]) / 2, (src[1] + src[3]) / 2)
    move(grab, cam, base, lambda t: [('box', *src, True)])
    hold(0.05, cam, base, lambda t: [('box', *src, True)], press=True)
    def drag(t):
        u = path((0, 0), (1, 1), t, 0.06)[0]; dx, dy = off[0] * (1 - u), off[1] * (1 - u); b = (pb[0] + dx, pb[1] + dy, pb[0] + dx + ws, pb[3] + dy)
        return dict(poster=comp(ws, dx, dy), cursor=(grab[0] - off[0] * u, grab[1] - off[1] * u), shape='arrow', press=True,
                    over=[('box', *b, True)] + ([('hline', (pb[1] + pb[3]) / 2)] if t > 0.8 else []))
    seg(0.3, drag, cam)
    cur[:] = [grab[0] - off[0], grab[1] - off[1]]
    if ws < w - 0.5:   # pull the right handle out to the element's own length
        hp = (pb[0] + ws, (pb[1] + pb[3]) / 2); move(hp, cam, lambda t: comp(ws, 0, 0), lambda t: [('box', pb[0], pb[1], pb[0] + ws, pb[3], True)])
        def pull(t):
            ww = ws + (w - ws) * path((0, 0), (1, 1), t, 0.02)[0]
            return dict(poster=comp(ww, 0, 0), cursor=(pb[0] + ww, hp[1]), shape='arrow', press=True, over=[('box', pb[0], pb[1], pb[0] + ww, pb[3], True)])
        seg(0.26, pull, cam); cur[:] = [pb[2], hp[1]]
    if n.startswith('dup-part') and rng.random() < 0.16:   # try it against its neighbour: in, out, settle
        a = (h * 0.45) * rng.choice([-1, 1]); c0 = tuple(cur)
        for dxa in (a, -a * 0.6):
            seg(0.14, lambda t, dxa=dxa: dict(poster=comp(w, dxa, 0), cursor=(c0[0] + dxa, c0[1]), shape='arrow', press=True, over=[('box', pb[0] + dxa, pb[1], pb[2] + dxa, pb[3], True)]), cam)
    hold(0.06, cam, fin, lambda t: [('box', *pb, True)])
    LASTBOX[0] = pb
    return rgb(n)
# Ben, 31 Dec 2026 (090 3A): an image stretch is made the way a designer makes it: a thin strip of the picture marqueed
# across it at the slice, copied in place, then its bottom handle pulled down so the strip stretches into the long lines.
# Template snap: stretch-<x>, whose new layer is the stretched strip (its top row is the slice).
def stretch_step(n, state):
    L = layer_of(state, rgb(n)); pb = bb_of(L); sh = 8.0
    _m = re.search(r'at-(\d+)', n)   # the slice row, from the snap's name (the strip starts inside the picture, where the layer adds nothing new)
    x0, x1, ys, ye = pb[0] - 24, pb[2] + 24, (float(_m[1]) if _m else pb[1]), pb[3]
    cam = ((pb[0] + pb[2]) / 2, ys + 40, max(0.9, min(1.6, SW * 0.75 / (x1 - x0 + 120))))
    def strip(h):
        m = L.copy(); m[int(round((ys + h) * K)):, :, 3] = 0; return over(state, m)
    move((x0, ys - sh / 2), cam, state, shape='cross')
    def marq(t):
        x, y = path((x0, ys - sh / 2), (x1, ys + sh / 2), t, 0.02)
        return dict(poster=state, cursor=(x, y), shape='cross', press=True, over=[('box', x0, ys - sh / 2, x, y, False)])
    seg(0.4, marq, cam)
    cur[:] = [x1, ys + sh / 2]
    hold(0.12, cam, state, lambda t: [('box', x0, ys - sh / 2, x1, ys + sh / 2, True)], press=True)   # copy
    hold(0.14, cam, strip(sh), lambda t: [('box', pb[0], ys, pb[2], ys + sh, True)])                  # paste in place
    hp = ((pb[0] + pb[2]) / 2, ys + sh)
    move(hp, cam, strip(sh), lambda t: [('box', pb[0], ys, pb[2], ys + sh, True)])
    cam2 = ((pb[0] + pb[2]) / 2, (ys + ye) / 2, max(0.55, min(1.1, SH * 0.85 / (ye - ys + 160))))
    def pull(t):
        u = path((0, 0), (1, 1), t, 0.02)[0]; y = ys + sh + (ye - ys - sh) * u
        return dict(poster=strip(y - ys), cursor=(hp[0], y), shape='arrow', press=True,
                    over=[('box', pb[0], ys, pb[2], y, True)] + ([('hline', ye)] if t > 0.85 else []))
    seg(0.9, pull, cam2)
    cur[:] = [hp[0], ye]
    hold(0.15, cam2, rgb(n), lambda t: [('box', *pb, True)])
    return rgb(n)
# Ben, 16 Dec 2026 (075 Mind Over Mould): a stepped / pixel shape never just appears in one drag ("looks fake"). It's
# built the way a designer builds it: ONE grid cell dragged out, its edge pulled out as far as the row goes, then that
# rectangle alt-dragged down as a copy and its edges pulled in or out to the next row, and so on, copy after copy.
# Used for any shape snap that is made of axis-aligned rectangles (two or more of them); a plain rectangle or a curved
# shape keeps shape_step's single drag.
def rect_strips(L):
    """The shape layer as rectangles (design units), top to bottom, one per run of rows with the same horizontal runs,
    per connected piece. None if it isn't rectilinear (a circle, a drawing) or is a single rectangle."""
    from scipy import ndimage
    a = L[..., 3] > 128; lab, nc = ndimage.label(a); pieces = []
    for i in range(1, nc + 1):
        m = lab == i
        if m.sum() < (400 if NF == 32 else 300) * K * K: continue
        ys = np.nonzero(m.any(1))[0]; strips = []
        for y in range(ys[0], ys[-1] + 1):
            r = m[y]; d = np.diff(np.concatenate([[0], r.astype(np.int8), [0]])); runs = list(zip(np.nonzero(d == 1)[0], np.nonzero(d == -1)[0]))
            if strips and len(runs) == len(strips[-1][2]) and all(abs(p - q) <= 2 * K and abs(s - t) <= 2 * K for (p, s), (q, t) in zip(runs, strips[-1][2])):
                strips[-1][1] = y + 1
            else: strips.append([y, y + 1, runs])
        strips = [s for s in strips if s[1] - s[0] > 4 * K]   # anti-aliased seams between rows
        if len(strips) > 40: return None
        rects = []
        for y0, y1, runs in strips:
            for x0, x1 in runs: rects.append(gridbox(x0 / K, y0 / K, x1 / K, y1 / K))
        # rectilinear? the rectangles must cover the piece
        R = np.zeros_like(m)
        for x0, y0, x1, y1 in rects: R[int(y0 * K):int(y1 * K), int(x0 * K):int(x1 * K)] = True
        if (R & m).sum() / max(1, (R | m).sum()) < 0.93: return None
        pieces.append(rects)
    if not pieces or sum(len(p) for p in pieces) < 2: return None
    return sorted(pieces, key=lambda p: (p[0][1], p[0][0]))
def pixel_shape_step(n, state, pieces):
    full = rgb(n); L = layer_of(state, full)
    a = L[..., 3] > 200; cols_, cnt = np.unique(L[..., :3][a].reshape(-1, 3), axis=0, return_counts=True); tc = cols_[np.argmax(cnt)]
    def paint(img, r):
        if r is None: return img
        x0, y0, x1, y1 = [int(round(v * K)) for v in r]; x0, x1 = sorted((x0, x1)); y0, y1 = sorted((y0, y1))
        out = img.copy(); out[max(0, y0):max(0, y1), max(0, x0):max(0, x1)] = tc; return out
    cw, ch = (G32X[1] - G32X[0], G32Y[1] - G32Y[0]) if G32 else (131 / 4, 187 / 4)
    done = state; nr = 0
    def pace():
        PACE[0] = 1.0 if nr < 2 else max(0.22, 0.62 * 0.8 ** (nr - 2))   # working speed for the first copies, then quicker and quicker
    def edge(r, side, to, cam, last=False):
        # grab a side handle of the selected rectangle and pull it to `to`
        x0, y0, x1, y1 = r; my, mx = (y0 + y1) / 2, (x0 + x1) / 2
        hp = {'r': (x1, my), 'l': (x0, my), 'b': (mx, y1)}[side]
        move(hp, cam, paint(done, r), lambda t, r=r: [('box', *r, True)])
        def fn(t, r=r, side=side, hp=hp, base=done):
            u = path((0, 0), (1, 1), t, 0.02)[0]; v = hp[0 if side in 'rl' else 1]; v = v + (to - v) * u
            rr = (v, y0, x1, y1) if side == 'l' else (x0, y0, v, y1) if side == 'r' else (x0, y0, x1, v)
            g = ([('vline', to)] if side in 'rl' else [('hline', to)]) if t > 0.8 else []
            return dict(poster=paint(base, rr), cursor=(v, hp[1]) if side in 'rl' else (hp[0], v), shape='arrow', press=True, over=[('box', *rr, True)] + g)
        seg(0.34, fn, cam)
        r2 = (to, y0, x1, y1) if side == 'l' else (x0, y0, to, y1) if side == 'r' else (x0, y0, x1, to)
        cur[:] = [to, hp[1]] if side in 'rl' else [hp[0], to]
        return r2
    for rects in pieces:
        bx0 = min(r[0] for r in rects); by0 = min(r[1] for r in rects); bx1 = max(r[2] for r in rects); by1 = max(r[3] for r in rects)
        cam = ((bx0 + bx1) / 2, (by0 + by1) / 2, max(0.6, min(1.5, SW * 0.8 / (bx1 - bx0 + 120), SH * 0.62 / (by1 - by0 + 120))))
        if NF == 64 and nr and all(len(q) == 1 for q in pieces): cam = (DW / 2, DH / 2, 0.92)   # single pixels filled all over the sheet: the camera stays put
        prev = None
        for r in rects:
            pace()
            if prev is None:
                # one cell, dragged out from its corner on the grid
                c = (r[0], r[1], min(r[2], r[0] + cw), min(r[3], r[1] + ch))
                camc = (c[0] + 60, c[1] + 40, max(cam[2], 1.6) if nr == 0 else cam[2])
                if cam[:2] == (DW / 2, DH / 2): camc = cam
                move((c[0], c[1]), camc, done, shape='cross')
                seg(0.3, lambda t, c=c, base=done: (lambda p: dict(poster=paint(base, (c[0], c[1], *p)), cursor=p, shape='cross', press=True,
                                                         over=[('box', c[0], c[1], *p, False)]))(path((c[0], c[1]), (c[2], c[3]), t, 0.03)), camc)
                cur[:] = [c[2], c[3]]
                hold(0.1, camc, paint(done, c), lambda t, c=c: [('box', *c, True)])
                cr = c
                if r[2] > cr[2] + 1: cr = edge(cr, 'r', r[2], cam)
                if r[3] > cr[3] + 1: cr = edge(cr, 'b', r[3], cam)
            else:
                # select the rectangle above, alt-drag a copy down onto the next row
                dy = r[1] - prev[1]; grab = ((prev[0] + min(prev[2], DW)) / 2, (prev[1] + prev[3]) / 2)
                move(grab, cam, done, lambda t, p=prev: [('box', *p, True)])
                hold(0.06, cam, done, lambda t, p=prev: [('box', *p, True)], press=True)
                def dup(t, p=prev, dy=dy, grab=grab, base=done):
                    yy = dy * path((0, 0), (1, 1), t, 0.05)[0]; q = (p[0], p[1] + yy, p[2], p[3] + yy)
                    return dict(poster=paint(base, q), cursor=(grab[0], grab[1] + yy), shape='arrow', press=True,
                                over=[('box', *q, True)] + ([('hline', p[1] + dy)] if t > 0.8 else []))
                seg(0.32, dup, cam)
                cur[:] = [grab[0], grab[1] + dy]
                cr = (prev[0], prev[1] + dy, prev[2], prev[3] + dy)
                if abs(cr[0] - r[0]) > 1: cr = edge(cr, 'l', r[0], cam)
                if abs(cr[2] - r[2]) > 1: cr = edge(cr, 'r', r[2], cam)
                if abs(cr[3] - r[3]) > 1: cr = edge(cr, 'b', r[3], cam)
            done = paint(done, r); prev = r; nr += 1
    PACE[0] = 1.0
    hold(0.15, cam, full, lambda t: [])
    return full
# the pencil grid (Ben, 29 Nov 2026): each faint line ruled in along its length with a pencil, one after another,
# the edge lines first, quickly (they're construction lines, not the event)
PENCIL_SPANS = []   # segments where the blue guides are off, so the pencil lines themselves show
def pencil_step(n, state):
    L = layer_of(state, rgb(n), thr=6); ys, xs = np.nonzero(L[..., 3])
    if not len(xs): return rgb(n)
    x0, y0, x1, y1 = xs.min() / K, ys.min() / K, (xs.max() + 1) / K, (ys.max() + 1) / K
    vert = (y1 - y0) > (x1 - x0)
    if vert: a, b = ((x0 + x1) / 2, y0), ((x0 + x1) / 2, y1)
    else: a, b = (x0, (y0 + y1) / 2), (x1, (y0 + y1) / 2)
    inner = (a[0] > 40 and a[0] < DW - 40) if vert else (a[1] > 40 and a[1] < DH - 40)
    i0 = len(segs); close = inner and pencil_step.count < 2   # up to two inner lines (not the margins) up close, following the point
    if close: pencil_step.count += 1
    def rule_part(u0, u1, state=state, L=L, a=a, b=b, vert=vert):
        def fn(t):
            u = u0 + (u1 - u0) * (ease(t) if u0 == 0 and u1 == 1 else t); m = L.copy()
            if vert: m[int((a[1] + (b[1] - a[1]) * u) * K):, :, 3] = 0
            else: m[:, int((a[0] + (b[0] - a[0]) * u) * K):, 3] = 0
            return dict(poster=over(state, m), cursor=(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u), shape='pencil', press=True, over=[])
        return fn
    pt = lambda u: (a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u)
    if close:
        move(a, (*pt(0.08), 2.2), state, shape='pencil')
        for j in range(5): seg(0.14, rule_part(j / 5, (j + 1) / 5), (*pt((j + 0.5) / 5), 2.2))
    else:
        move(a, FIT, state, shape='pencil')
        seg(0.26, rule_part(0, 1), FIT)
    PENCIL_SPANS.append((i0, len(segs)))
    cur[:] = list(b)
    return rgb(n)
pencil_step.count = 0
# 5. the small type in text boxes, the squares repeated along
# Ben, 17 Dec 2026 (STYLE Round 91): the type sits at the TOP of its text box (first cap on the box's top edge), at the
# BOTTOM (last baseline on the bottom edge) or exactly in the middle, never two thirds of the way down. The aligned edge
# is the grid line the type sits on; the other edge runs to the next grid line. Posters put small type on grid lines;
# if one doesn't, the box still hugs the type's top so it never floats, and the reel says so.
GYF = sorted(set(GY) | {16 + i * 93.5 for i in range(17)})   # the doubled grid's rows too (Round 48)
def text_frame(part, ys, y0, y1, name, tol=3.5):
    top = ys[0] / K
    rows = part.sum(1); mx = rows.max(); base = next((y for y in ys[::-1] if rows[y] > 0.25 * mx), ys[-1]) / K
    near = lambda v: min(GYF, key=lambda g: abs(g - v))
    below = lambda v: min([g for g in GYF if g >= v + 4] or [DH])
    above = lambda v: max([g for g in GYF if g <= v - 4] or [0.0])
    if abs(near(top) - top) <= tol: return near(top), below(ys[-1] / K)            # top-aligned on its line
    if abs(near(base) - base) <= tol: return above(top), near(base)                 # bottom-aligned on its line
    a, b = above(top), below(ys[-1] / K)
    if abs((a + b) / 2 - (top + base) / 2) <= tol: return a, b                      # truly centred
    print(f'warning: {name}: small type off the grid (cap {top:.1f}, baseline {base:.1f}); box hugs its top', file=sys.stderr)
    return top, below(ys[-1] / K)
def textbox(name, state):
    # one text box per separate block (a subline and a label side by side are two boxes, set one after the other)
    d = np.abs(state.astype(np.int16) - rgb(name).astype(np.int16)).sum(2) > 24
    cols = np.nonzero(d.any(0))[0]; groups = [[cols[0], cols[0]]]
    for x in cols[1:]:
        # a whole row of display-sized type is one text box (Ben, 1 Jan 2027, the 091 2I reel: "the whole first row of copy
        # would be typed out, then duplicated down the page"), never split at a wide word space
        if x - groups[-1][1] > (20 if G32 else 60) * K and not name.startswith('text-row'): groups.append([x, x])
        else: groups[-1][1] = x
    for gx0, gx1 in groups:
        part = np.zeros_like(d); part[:, gx0:gx1 + 1] = d[:, gx0:gx1 + 1]; ys = np.nonzero(part.any(1))[0]
        x0, y0, x1, y1 = gridbox(gx0 / K, ys[0] / K, (gx1 + 1) / K, (ys[-1] + 1) / K)
        side = (ys[-1] - ys[0]) > 2.5 * (gx1 - gx0)   # type set on end, reading upwards: its box is a tall one and it fills from the bottom
        if not side: y0, y1 = text_frame(part, ys, y0, y1, name)
        cam = CAM_OVR[0] or ((x0 + x1) / 2, (y0 + y1) / 2, max(0.9, min(1.9, SW * 0.6 / (x1 - x0))))
        move((x0, y0), cam, state, shape='ibeam')
        seg(0.3, lambda t, state=state, x0=x0, y0=y0, x1=x1, y1=y1: dict(poster=state, cursor=path((x0, y0), (x1, y1), t, 0.02), shape='cross', over=[('box', x0, y0, *path((x0, y0), (x1, y1), t, 0.02), False)]), cam)
        cur[:] = [x1, y1]
        L = layer_of(state, rgb(name)); L[..., 3] *= part.astype(np.uint8)
        def fill(t, state=state, L=L, x0=x0, y0=y0, x1=x1, y1=y1, side=side):
            if not side: return over(state, L, int(x0 * K + (x1 - x0) * K * ease(t)))
            m = L.copy(); m[:max(0, int(y1 * K - (y1 - y0) * K * ease(t))), :, 3] = 0; return over(state, m)
        seg(0.38, lambda t, fill=fill, x0=x0, y0=y0, x1=x1, y1=y1: dict(poster=fill(t), cursor=(x1, y1), shape='ibeam', over=[('box', x0, y0, x1, y1, False)]), cam)
        state = over(state, L)
        hold(0.12, cam, state, lambda t, x0=x0, y0=y0, x1=x1, y1=y1: [('box', x0, y0, x1, y1, True)])
    return rgb(name)
state = bg
# only the snaps taken before the headline: anything snapped after it (tape, handwriting laid on the printed sheet)
# already carries the printed headline, so building from it would drop the type in before it's typed (Ben, 29 Nov)
_first_line = next((i for i, (n, _) in enumerate(snaps) if n.startswith('line-') or n in ('ink-light', 'printed')), len(snaps))
build = [n for n, _ in snaps[:_first_line] if n.split('-')[0] in ('place', 'step', 'shape', 'text', 'pencil', 'dup', 'stretch', 'jump')]
k = 0
while k < len(build):
    n = build[k]; kind = n.split('-')[0]
    if kind == 'step':
        grp = n.split('-')[1]; names = []
        while k < len(build) and build[k].startswith(f'step-{grp}-'): names.append(build[k]); k += 1
        state = step_group(names, state); continue
    if kind == 'jump':   # Ben, 1 Jan 2027 (091 2I): once a long run of copies has set the idea, cut forward to the finished set
        hold(0.08, FIT, state, cut=True); hold(0.45, FIT, rgb(n), cut=True); state = rgb(n); k += 1; continue
    if kind == 'shape' and diffbox(state, rgb(n)) is None: k += 1; continue   # nothing new (e.g. an old shape-grid snap after pencil-*)
    if kind == 'shape':
        _pcs = rect_strips(layer_of(state, rgb(n)))
        if _pcs: state = pixel_shape_step(n, state, _pcs); k += 1; continue   # Ben, 16 Dec 2026: stepped shapes cell by cell
    ser = re.sub(r'-\d+$', '', n); idx = sum(1 for m in build[:k] if re.sub(r'-\d+$', '', m) == ser) if ser != n else 0
    PACE[0] = 1.0 if idx < 1 else max(0.12, 0.5 * 0.72 ** (idx - 1))   # the first at working speed, then faster and faster
    if ser == 'place-cell':
        b = diffbox(state, rgb(n)); zx = 1.45 if idx >= 1 else 2.1; hw = SW / 2 / zx
        cam = (min(DW - hw + 60, max(hw - 60, (b[0] + b[2]) / 2)), (b[1] + b[3]) / 2 + 30, zx)   # close in on each cell, the camera panning along the rows
        state = fit_step(n, state, cam); k += 1; PACE[0] = 1.0; continue
    if ser == 'text-label' and idx >= 1: b = diffbox(state, rgb(n)); hw = SW / 2 / 1.45; CAM_OVR[0] = (min(DW - hw + 60, max(hw - 60, (b[0] + b[2]) / 2)), (b[1] + b[3]) / 2 - 130, 1.45)
    if kind == 'shape': LASTBOX[0] = bb_of(layer_of(state, rgb(n)))
    PREVN[0] = build[k - 1] if k else 'bg'
    state = {'place': place_step, 'shape': shape_step, 'text': textbox, 'pencil': pencil_step, 'dup': dup_step, 'stretch': stretch_step}[kind](n, state); k += 1
    PACE[0] = 1.0; CAM_OVR[0] = None
# 6. the headline: the first line typed loose, its tracking tightened, dragged onto its place (a magenta guide when it
#    snaps); the other lines are duplicates of it, dragged into place and retyped
lines = [n for n, _ in snaps if n.startswith('line-')]
def flat_of(L):
    a = L[..., 3] > 200; cols, cnt = np.unique(L[..., :3][a].reshape(-1, 3), axis=0, return_counts=True); tc = cols[np.argmax(cnt)]
    f = L.copy(); f[..., :3] = tc; return f, tc
# A headline block repeated down the sheet (STYLE Round 70, Ben 9 Dec 2026, on 068 3B): found from the lines themselves
# (lines i and i-B the same letters, every line of a block moved by the same amount). The first block is set as usual;
# each later block is ONE alt-drag of the whole block above it (both lines at once), the way a designer would, never
# rebuilt line by line.
def _ink(L):
    b = bb_of(L); x0, y0, x1, y1 = [int(round(v * K)) for v in b]; return b, (L[y0:y1, x0:x1, 3] > 128)
def _blk():
    if len(lines) < 4: return 0
    ink = [_ink(S[n]) for n in lines]
    for B in range(2, len(lines) // 2 + 1):
        if len(lines) % B: continue
        ok = True
        for k in range(1, len(lines) // B):
            dys = []
            for j in range(B):
                (ba, ma), (bb, mb) = ink[k * B + j], ink[(k - 1) * B + j]
                if abs(ma.shape[0] - mb.shape[0]) > 12 or abs(ma.shape[1] - mb.shape[1]) > 12 or abs(ba[0] - bb[0]) > 2: ok = False; break
                h_, w_ = min(ma.shape[0], mb.shape[0]), min(ma.shape[1], mb.shape[1])   # placed on sub-pixels, so a pixel or two of slack
                if (ma[:h_, :w_] != mb[:h_, :w_]).mean() > 0.08: ok = False; break
                dys.append(ba[1] - bb[1])
            if not ok or max(dys) - min(dys) > 4: ok = False; break
        if ok: return B
    return 0
BLK = _blk()
if BLK: print(f'headline block of {BLK} lines repeated {len(lines) // BLK} times: duplicated block by block')
for i, n in enumerate(lines):
    L = S[n]; lb = bb_of(L)
    if BLK and i >= BLK:
        if i % BLK: continue
        prev, nxt = lines[i - BLK:i], lines[i:i + BLK]
        Fp = np.zeros_like(L)
        for m in prev: f, _ = flat_of(S[m]); Fp = np.where(f[..., 3:4] > 0, f, Fp)
        bp = [min(v) if q < 2 else max(v) for q, v in enumerate(zip(*[bb_of(S[m]) for m in prev]))]
        bc = [min(v) if q < 2 else max(v) for q, v in enumerate(zip(*[bb_of(S[m]) for m in nxt]))]
        dx, dy = bc[0] - bp[0], bc[1] - bp[1]; grab0 = ((bp[0] + bp[2]) / 2, (bp[1] + bp[3]) / 2)
        span = abs(dy) + (bp[3] - bp[1]) + 140
        camd = (DW / 2, grab0[1] + dy / 2, max(0.5, min(1.1, SH * 0.7 / span, SW * 0.92 / (bp[2] - bp[0] + 60))))
        # select the block above (click, its box comes up round both lines), then alt-drag the copy down
        move(grab0, camd, state)
        hold(0.14, camd, state, lambda t, bp=bp: [('box', *bp, True)], press=True)
        last = i + BLK >= len(lines)
        def bdup(t, state=state, dx=dx, dy=dy, grab0=grab0, bp=bp, bc=bc, Fp=Fp, last=last):
            u = path((0, 0), (1, 1), t, 0.06)[0]; yy = dy * u; xx = dx * u
            g = [('vline', DW / 2)] if t > 0.8 else []
            if t > 0.8 and last: g.append(('hline', bc[3]))
            return dict(poster=over(state, shift(Fp, xx, yy)), cursor=(grab0[0] + xx, grab0[1] + yy), shape='arrow', press=True,
                        over=[('box', bp[0], bp[1], bp[2], bp[3], False), ('box', bp[0] + xx, bp[1] + yy, bp[2] + xx, bp[3] + yy, True)] + g)
        seg(0.6, bdup, camd)
        cur[:] = [grab0[0] + dx, grab0[1] + dy]
        for m in nxt: state = over(state, S[m])
        hold(0.2, camd, state, lambda t, bc=bc: [('box', *bc, True)])
        continue
    # flat in the type's colour while it's being set; the crossings only flip once it lands on the image
    flat, tc = flat_of(L)
    if i > 0:
        # once the first line's style is found, the rest are duplicates of it: alt-drag a copy into place, then
        # retype the words (already tracked, so no tightening again)
        dy = (lb[1] + lb[3]) / 2 - (lb0[1] + lb0[3]) / 2; dx = (lb[0] + lb[2] - lb0[0] - lb0[2]) / 2; grab0 = ((lb0[0] + lb0[2]) / 2, (lb0[1] + lb0[3]) / 2)
        span = abs(dy) + (lb0[3] - lb0[1]) + 120
        camd = (DW / 2, grab0[1] + dy / 2, max(0.62, min(1.15, SH * 0.62 / span, SW * 0.92 / (lb0[2] - lb0[0] + 60))))
        move(grab0, camd, state)
        def dup(t, state=state, dy=dy, dx=dx, grab0=grab0, lb=lb, i=i):
            u = path((0, 0), (1, 1), t, 0.06)[0]; yy = dy * u; xx = dx * u
            g = [('vline', DW / 2)] if t > 0.8 else []
            if t > 0.8 and i == len(lines) - 1: g.append(('hline', lb[3]))
            return dict(poster=over(state, shift(F0, xx, yy)), cursor=(grab0[0] + xx, grab0[1] + yy), shape='arrow', press=True,
                        over=[('box', lb0[0] + xx, lb0[1] + yy, lb0[2] + xx, lb0[3] + yy, True)] + g)
        seg(0.5, dup, camd)
        cur[:] = [grab0[0] + dx, grab0[1] + dy]
        camt = ((lb[0] + lb[2]) / 2, (lb[1] + lb[3]) / 2, max(0.7, min(1.25, SW * 0.86 / (lb[2] - lb[0] + 80))))
        copy_ = shift(F0, dx, dy)
        move((lb[0] - 10, (lb[1] + lb[3]) / 2), camt, over(state, copy_), lambda t, lb=lb, dy=dy: [('box', lb0[0] + dx, lb0[1] + dy, lb0[2] + dx, lb0[3] + dy, True)], shape='ibeam')
        cols_on = np.nonzero(flat[..., 3].max(0) > 80)[0]; ends = []; prev = cols_on[0]
        for x in cols_on[1:]:
            if x - prev > 3 * K: ends.append(prev + 1)
            prev = x
        ends.append(cols_on[-1] + 1); dur = 0.1 + 0.05 * len(ends)
        def retype(t, state=state, flat=flat, ends=ends, lb=lb, dur=dur, tc=tuple(int(v) for v in tc)):
            k = min(len(ends), int(t * (len(ends) + 0.6))); cut = ends[k - 1] if k else int(lb[0] * K)
            ov = [('caret', cut / K + 4, lb[1], lb[3], tc)] if int(t * dur * 3) % 2 == 0 or t < 0.9 else []
            return dict(poster=over(state, flat, cut), cursor=(lb[0] - 10, (lb[1] + lb[3]) / 2 + 26), shape='ibeam', over=ov)
        seg(dur, retype, camt)
        state = over(state, L)
        hold(0.14, camt, state, lambda t, lb=lb: [('box', *lb, True)], shape='arrow')
        continue
    F0, lb0 = flat, lb
    o = (rng.uniform(-90, 90), rng.uniform(40, 90) * (1 if i < len(lines) / 2 else -1))
    fb = [lb[0] + o[0], lb[1] + o[1], lb[2] + o[0], lb[3] + o[1]]
    cam = ((lb[0] + lb[2]) / 2, (lb[1] + lb[3]) / 2 + o[1] / 2, max(0.78, min(1.25, SW * 0.86 / (lb[2] - lb[0] + abs(o[0]) + 80))))
    move((fb[0] - 10, (fb[1] + fb[3]) / 2), cam, state, shape='ibeam')
    hold(0.08, cam, state, shape='ibeam', press=True)
    cols_on = np.nonzero(flat[..., 3].max(0) > 80)[0]; ends = []
    prev = cols_on[0]
    for x in cols_on[1:]:
        if x - prev > 3 * K: ends.append(prev + 1)
        prev = x
    ends.append(cols_on[-1] + 1)
    starts_ = [cols_on[0]] + ends[:-1]; nL = len(ends)
    ys_ = np.nonzero(flat[..., 3].max(1) > 0)[0]; ry0, ry1 = ys_[0], ys_[-1] + 1
    LOOSE = 26                                                      # extra space per letter while it's set loose
    PADD = 260; PADp = int(PADD * K)                                # the loose line can run off the artboard
    def spaced(extra, flat=flat, starts_=starts_, ends=ends, nL=nL, ry0=ry0, ry1=ry1):
        # the line with `extra` design units between letters, spread about its centre (never scales the glyphs),
        # as a strip that floats over the canvas, so it can hang off the artboard onto the pasteboard
        out = np.zeros((ry1 - ry0, PW + 2 * PADp, 4), np.uint8); band = flat[ry0:ry1]
        for j, (s0, e0) in enumerate(zip(starts_, ends)):
            off = int(round((j - (nL - 1) / 2) * extra * K)) + PADp
            # a dotted face (072's Doto) splits into many column runs, so a wide line can push the last ones past
            # the strip's edge: clip them to it
            d0, d1 = max(0, s0 + off), min(out.shape[1], e0 + off)
            if d1 > d0: out[:, d0:d1] = np.maximum(out[:, d0:d1], band[:, d0 - off:d1 - off])
        return out
    org = (-PADD + o[0], ry0 / K + o[1])                            # the strip's top-left, design units
    loose = spaced(LOOSE)
    lends = [int(e + round((j - (nL - 1) / 2) * LOOSE * K) + PADp) for j, e in enumerate(ends)]
    dur = 0.12 + 0.06 * nL
    fb = [lb[0] + o[0] - (nL - 1) / 2 * LOOSE, lb[1] + o[1], lb[2] + o[0] + (nL - 1) / 2 * LOOSE, lb[3] + o[1]]
    cam = ((fb[0] + fb[2]) / 2, (fb[1] + fb[3]) / 2, max(0.62, min(1.2, SW * 0.9 / (fb[2] - fb[0] + 60))))
    def typing(t, loose=loose, ends=lends, fb=fb, state=state, dur=dur, org=org, tc=tuple(int(v) for v in tc)):
        k = min(len(ends), int(t * (len(ends) + 0.6))); cut = ends[k - 1] if k else 0
        ov = [('caret', org[0] + cut / K + 4, fb[1], fb[3], tc)] if int(t * dur * 3) % 2 == 0 or t < 0.9 else []
        return dict(poster=state, float=(loose, org, cut), cursor=(fb[0] - 10, (fb[1] + fb[3]) / 2 + 26), shape='ibeam', over=ov)
    seg(dur, typing, cam)
    # select it, then tighten the tracking: the letters close up in a few nudges, the box shrinking with them
    def tighten(t, state=state, o=o, lb=lb, nL=nL, LOOSE=LOOSE, spaced=spaced, org=org):
        u = ease(min(1, t * 1.15)); u = min(1, (math.floor(u * 4) / 4) * 0.35 + u * 0.65)   # a little stepped, like nudges
        ex = LOOSE * (1 - u); half = (nL - 1) / 2 * ex
        box = [lb[0] + o[0] - half, lb[1] + o[1], lb[2] + o[0] + half, lb[3] + o[1]]
        return dict(poster=state, float=(spaced(ex), org, None), cursor=(box[2] + 30, box[3] + 34), shape='arrow', over=[('box', *box, True)])
    seg(0.75 if i < 2 else 0.6, tighten, cam)
    shifted = shift(flat, *o); fb = [lb[0] + o[0], lb[1] + o[1], lb[2] + o[0], lb[3] + o[1]]
    cur[:] = [fb[2] + 34, fb[3] + 30]
    grabp = ((fb[0] + fb[2]) / 2, (fb[1] + fb[3]) / 2)
    hold(0.12, cam, over(state, shifted), lambda t, fb=fb: [('box', *fb, True)], shape='arrow')
    move(grabp, cam, over(state, shifted), lambda t, fb=fb: [('box', *fb, True)])
    def drag(t, o=o, lb=lb, flat=flat, state=state, grabp=grabp, i=i):
        u = path((0, 0), (1, 1), t, 0.12)[0]; dx, dy = o[0] * (1 - u), o[1] * (1 - u)
        g = [('vline', DW / 2)] if t > 0.8 else []
        if t > 0.8 and i in (0, len(lines) - 1): g.append(('hline', lb[1] if i == 0 else lb[3]))
        return dict(poster=over(state, shift(flat, dx, dy)), cursor=(grabp[0] - o[0] + dx, grabp[1] - o[1] + dy), shape='arrow', press=True,
                    over=[('box', lb[0] + dx, lb[1] + dy, lb[2] + dx, lb[3] + dy, True)] + g)
    seg(0.45, drag, cam)
    cur[:] = [grabp[0] - o[0], grabp[1] - o[1]]
    state = over(state, L)
    hold(0.18, cam, state, lambda t, lb=lb: [('box', *lb, True)])
# 7. select all, print
move((DW + 40, DH + 40), FIT, state)
seg(0.45, lambda t: dict(poster=state, cursor=path((DW + 40, DH + 40), (-40, -40), t, 0.03), shape='arrow', press=True,
                         over=[('marquee', *path((DW + 40, DH + 40), (-40, -40), t, 0.03), DW + 40, DH + 40)]), FIT)
cur[:] = [-40, -40]
hold(0.3, FIT, state, lambda t: [('box', 0, 0, DW, DH, True)])
show_off = len(segs)
dif = np.abs(rgb('printed').astype(np.int16) - state.astype(np.int16)).sum(2) > 30
yy, xx = np.unravel_index(np.argmax(np.asarray(Image.fromarray(dif.astype(np.uint8) * 255).resize((PW // 64, PH // 64), Image.BOX))), (PH // 64, PW // 64))
INK = ((xx + 0.5) * 64 / K, (yy + 0.5) * 64 / K, 2.2)
# trying inks: up close in different places, each setting a scrub of the hand, heavier then lighter, settling
def spots(img_a, img_b, n=3):
    d = np.abs(img_a.astype(np.int16) - img_b.astype(np.int16)).sum(2) > 30
    g = np.asarray(Image.fromarray(d.astype(np.uint8) * 255).resize((PW // 96, PH // 96), Image.BOX)).astype(float)
    out = []
    for _ in range(n):
        yy, xx = np.unravel_index(np.argmax(g), g.shape); out.append(((xx + 0.5) * 96 / K, (yy + 0.5) * 96 / K))
        g[max(0, yy - 9):yy + 10, max(0, xx - 9):xx + 10] = 0
    return out
P = spots(state, rgb('ink-heavy' if 'ink-heavy' in S else 'printed'))
if NF == 64 and 'shape-marks' in S:   # a mosaic is the same grain all over: look at it round three of the labels, spread through the list
    _lb = [n for n, _ in snaps if n.startswith('text-label-')]; _i = [int(round((len(_lb) - 1) * q)) for q in (0.3, 0.72, 0.07)]
    _bx = [diffbox(rgb(_lb[j - 1]) if j else rgb('shape-marks'), rgb(_lb[j])) for j in _i]; P = [((b[0] + b[2]) / 2, (b[1] + b[3]) / 2 + 24) for b in _bx]
if 'ink-heavy' not in S: print('warning: no ink-light / ink-heavy / ink-mid snaps, so no close-up of the texture going on (Ben wants that beat in every reel: STYLE Round 106)', file=sys.stderr)
trials = [] if 'ink-heavy' not in S else [(P[0], 2.3, 'ink-light'), (P[0], 2.3, 'ink-heavy'), (P[1], 2.0, 'ink-heavy'), (P[1], 2.0, 'ink-mid'), (P[2], 2.1, 'ink-mid'), (P[2], 2.1, 'printed')]
# The paper comes on up close, before the ink trials (Ben, 28 Nov: so people see the texture while we're zoomed in),
# and every trial is then shown on that paper. The paper is the difference the stock made (final - printed), laid
# over each stage.
PAPER = rgb('final').astype(np.int16) - rgb('printed').astype(np.int16)
paper = lambda im: np.clip(im.astype(np.int16) + PAPER, 0, 255).astype(np.uint8)
prev_img = state
if trials:
    pt, z = trials[0][0], trials[0][1]; cam = (pt[0], pt[1], z)
    cur[:] = [pt[0] + 120 / z, pt[1] + 140 / z]
    hold(0.3, cam, state, cut=True)
    seg(0.55, lambda t, st=state: dict(poster=(st * (1 - ease(t)) + paper(st) * ease(t)).astype(np.uint8), cursor=tuple(cur), shape='arrow', over=[]), cam)
    prev_img = paper(state)
    hold(0.3, cam, prev_img)
for k, (pt, z, nm) in enumerate(trials):
    cam = (pt[0], pt[1], z); cut_ = k % 2 == 0
    if cut_:
        cur[:] = [pt[0] + 120 / z, pt[1] + 140 / z]
        hold(0.25, cam, prev_img, cut=True)
    p0 = tuple(cur)
    seg(0.32, lambda t, p0=p0, pv=prev_img, nm=nm: dict(poster=pv if t < 0.55 else paper(rgb(nm)), cursor=(p0[0] + math.sin(t * math.pi) * 34, p0[1]), shape='arrow', press=0.1 < t < 0.9, over=[]), cam)
    hold(0.45, cam, paper(rgb(nm)))
    prev_img = paper(rgb(nm))
if trials: hold(0.5, FIT, rgb('final'), cut=True)   # the paper is already on: straight to the whole sheet
else:
    hold(0.35, FIT, rgb('printed'), cut=True)
    seg(0.6, lambda t: dict(poster=(rgb('printed') * (1 - ease(t)) + rgb('final') * ease(t)).astype(np.uint8), cursor=(DW + 300, DH + 200), shape='arrow', over=[]), FIT)
cur[:] = [DW + 300, DH + 200]
hold(0.6, (DW / 2, DH / 2, 0.74), rgb('final'))
# 8b. moving days (Ben, 25 Nov 2026): the poster goes into motion and the reel shows how the motion was made. A
#     timeline slides up under the artboard; the playhead is dragged to each keyframe and a keyframe clicked in; a
#     before/after flick between two keys; then the playhead scrubbed back and forth, getting the timing right. The
#     end card plays the finished loop instead of the still. Needs the moving poster's frames
#     (out/<issue>-<concept>-<pick>-motion-frames/, which extras.py renders before the reel).
MOTION_FPS = 12
if MF:
    NM = len(MF); _mc = {}
    def mframe(i):
        i = int(round(i)) % NM
        if i not in _mc:
            if len(_mc) > 16: _mc.pop(next(iter(_mc)))
            _mc[i] = np.asarray(Image.open(MF[i]).convert('RGB').resize((PW, PH), Image.LANCZOS))
        return _mc[i]
    # keyframes: where the movement starts and stops (from how much each frame differs from the one before)
    small_ = [np.asarray(Image.open(f).convert('L').resize((108, 153), Image.BILINEAR)).astype(np.float32) for f in MF]
    speed = np.array([np.abs(small_[i] - small_[i - 1]).mean() for i in range(NM)])
    mv = speed > 0.3 * speed.max()
    keys = sorted({i for i in range(NM) if mv[i] != mv[i - 1]})
    if len(keys) > 3: keys = [keys[int(round(j * (len(keys) - 1) / 2))] for j in range(3)]
    if len(keys) < 2:
        d0 = np.array([np.abs(f - small_[0]).mean() for f in small_]); keys = sorted({0, int(np.argmax(d0)), NM // 2})
    TLC = (DW / 2, DH / 2 + 150, 0.72)                     # the artboard nudged up to make room for the timeline
    TX0, TX1, TY = 120, SW - 80, 1560                      # timeline in screen pixels: track from TX0 to TX1 at TY
    def sx(f): return TX0 + (TX1 - TX0) * f / (NM - 1)
    def to_design(px, py): s_ = TLC[2]; return (TLC[0] + (px - SW / 2) / s_, TLC[1] + (py - SH / 2) / s_)
    def tl(ph, ks, rise=0.0, sel=None): return dict(ph=ph, keys=list(ks), rise=rise, sel=sel)
    PHY = TY - 70                                          # the playhead's handle sits on the ruler
    state_k = []
    # the timeline slides up; the artboard shows the poster's first frame
    seg(0.45, lambda t: dict(poster=mframe(0), cursor=to_design(SW - 140, SH - 120), shape='arrow', over=[], tl=tl(0, [], 1 - ease_out(t))), TLC, cut=True)
    cur[:] = to_design(SW - 140, SH - 120); ph = 0.0
    for k in keys:
        # grab the playhead, drag it to the key, click the diamond in
        p0 = tuple(cur); g = to_design(sx(ph), PHY)
        seg(tdur(p0, g), lambda t, p0=p0, g=g, ph=ph, ks=tuple(state_k): dict(poster=mframe(ph), cursor=path(p0, g, t), shape='arrow', over=[], tl=tl(ph, ks)), TLC)
        seg(0.26, lambda t, a=ph, b=k, ks=tuple(state_k): (lambda f: dict(poster=mframe(f), cursor=to_design(sx(f), PHY), shape='arrow', press=True, over=[], tl=tl(f, ks)))(a + (b - a) * ease(t)), TLC)
        kd = to_design(sx(k), TY)
        seg(tdur(to_design(sx(k), PHY), kd) * 0.7, lambda t, k=k, kd=kd, ks=tuple(state_k): dict(poster=mframe(k), cursor=path(to_design(sx(k), PHY), kd, t), shape='arrow', over=[], tl=tl(k, ks)), TLC)
        state_k.append(k)
        hold_k = tuple(state_k)
        seg(0.16, lambda t, k=k, kd=kd, ks=hold_k: dict(poster=mframe(k), cursor=kd, shape='arrow', press=t < 0.5, over=[], tl=tl(k, ks, sel=k)), TLC)
        cur[:] = kd; ph = float(k)
    # before and after: flick between the first and the busiest key
    a_, b_ = keys[0], keys[min(len(keys) - 1, 1)]
    for f in (a_, b_):
        seg(0.13, lambda t, f=f, ks=tuple(state_k): dict(poster=mframe(f), cursor=tuple(cur), shape='arrow', press=t < 0.3, over=[], tl=tl(f, ks, sel=f)), TLC)
    ph = float(b_)
    # scrub: the playhead dragged back and forth, quick then slower, settling at the start
    p0 = tuple(cur); g = to_design(sx(ph), PHY)
    seg(tdur(p0, g), lambda t, p0=p0, g=g, ph=ph, ks=tuple(state_k): dict(poster=mframe(ph), cursor=path(p0, g, t), shape='arrow', over=[], tl=tl(ph, ks)), TLC)
    for nxt, d in [(NM * 0.85, 0.42), (NM * 0.25, 0.4), (NM - 1, 0.45)]:
        seg(d, lambda t, a=ph, b=nxt, ks=tuple(state_k): (lambda f: dict(poster=mframe(f), cursor=to_design(sx(f), PHY), shape='arrow', press=True, over=[], tl=tl(f, ks)))(a + (b - a) * ease(t)), TLC)
        ph = nxt
    cur[:] = to_design(sx(ph), PHY)
    # 8. the finished poster, on black, moving: one full loop at its own speed (durations are scaled by SPEED)
    #    The loop is started just before the movement begins, so all of its rest falls at the end, and then the
    #    finished poster holds still a beat longer before the reel restarts (Ben, 25 Nov 2026).
    loop_s = NM / MOTION_FPS; s0 = max(0, keys[0] - 2) if mv.any() and not mv.all() else 0
    hold(loop_s / SPEED, 'end', lambda t: mframe(s0 + min(NM - 1, int(t * loop_s * MOTION_FPS))), cut=True)
    hold(1.0 / SPEED, 'end', mframe(s0 + NM - 1))
else:
    # 8. the finished poster, on black
    hold(1.9, 'end', rgb('final'), cut=True)

# ---------- camera: quick eased zooms and pans between segment targets (like keyboard zoom), jump cuts where set ----------
starts = np.cumsum([0] + [d for d, *_ in segs]); total = starts[-1]
def cam_at(i, T):
    d, fn, cam, cut = segs[i]
    if cam == 'end': return cam
    if cut or i == 0: return cam
    prev = cam_at(i - 1, starts[i]) if segs[i - 1][2] != cam else segs[i - 1][2]
    if prev == 'end': return cam
    u = ease((T - starts[i]) / 0.32)
    return tuple(p + (c - p) * u for p, c in zip(prev, cam)) if prev != cam else cam

def draw_cursor(d, x, y, shape, press):
    if shape == 'arrow':
        pts = [(0, 0), (0, 25), (6, 19.5), (10, 29), (14, 27), (10, 18), (18, 18)]
        sc = 0.92 if press else 1
        P = [(x + px * sc, y + py * sc) for px, py in pts]
        d.polygon(P, fill=(0, 0, 0), outline=(255, 255, 255), width=2)
    elif shape == 'pencil':   # a pencil held at an angle, its point on (x, y)
        L_, w_ = 46, 7; ang = math.radians(-50); ux, uy = math.cos(ang), math.sin(ang); px_, py_ = -uy, ux
        tip = (x + ux * 9, y + uy * 9)
        body = [(tip[0] + px_ * w_ / 2, tip[1] + py_ * w_ / 2), (tip[0] + ux * L_ + px_ * w_ / 2, tip[1] + uy * L_ + py_ * w_ / 2),
                (tip[0] + ux * L_ - px_ * w_ / 2, tip[1] + uy * L_ - py_ * w_ / 2), (tip[0] - px_ * w_ / 2, tip[1] - py_ * w_ / 2)]
        d.polygon(body, fill=(0, 0, 0), outline=(255, 255, 255), width=1)
        d.polygon([(x, y), body[0], body[3]], fill=(255, 255, 255), outline=(0, 0, 0), width=1)
    elif shape == 'ibeam':
        for dx in (-1, 0, 1): d.line([(x + dx, y - 12), (x + dx, y + 12)], fill=(255, 255, 255) if dx else (0, 0, 0), width=1)
        d.line([(x - 5, y - 12), (x + 5, y - 12)], fill=(0, 0, 0), width=2); d.line([(x - 5, y + 12), (x + 5, y + 12)], fill=(0, 0, 0), width=2)
    else:
        d.line([(x - 11, y), (x + 11, y)], fill=(0, 0, 0), width=2); d.line([(x, y - 11), (x, y + 11)], fill=(0, 0, 0), width=2)
        d.line([(x - 10, y), (x + 10, y)], fill=(255, 255, 255), width=1); d.line([(x, y - 10), (x, y + 10)], fill=(255, 255, 255), width=1)

# The grid: on while the poster is built, off for the print and the motion. Like a designer checking alignment,
# it's switched off and on now and then (Ben, 25 Nov 2026): a few short blinks spread through the build, one of them
# a quick double toggle.
GRID_A, GRID_B = starts[grid_seg], starts[show_off]
_span = GRID_B - GRID_A
GRID_OFF = []
for q, kind in ((0.22, 1), (0.41, 2), (0.6, 1), (0.8, 1)):
    t0 = GRID_A + _span * q + rng.uniform(-0.04, 0.04) * _span
    GRID_OFF += [(t0, t0 + 0.3)] if kind == 1 else [(t0, t0 + 0.14), (t0 + 0.26, t0 + 0.4)]
GRID_OFF += [(starts[i0], starts[i1]) for i0, i1 in PENCIL_SPANS]
def grid_on(T): return GRID_A <= T < GRID_B and not any(a <= T < b for a, b in GRID_OFF)

def draw_timeline(d, T_):
    # a bare timeline, no labels: a panel, a ruler of frame ticks, one track with its keyframe diamonds, the playhead
    off = T_['rise'] * 420; y = TY + off
    d.rounded_rectangle([40, y - 130, SW - 40, y + 90], 14, fill=(30, 30, 30))
    for f in range(NM):
        x = sx(f); h = 16 if f % 12 == 0 else 8
        d.line([(x, y - 92), (x, y - 92 + h)], fill=(110, 110, 110), width=2 if f % 12 == 0 else 1)
    d.rounded_rectangle([TX0 - 14, y - 22, TX1 + 14, y + 22], 6, fill=(58, 58, 58))
    if len(T_['keys']) > 1:
        ks = sorted(T_['keys']); d.line([(sx(ks[0]), y), (sx(ks[-1]), y)], fill=(90, 90, 90), width=2)
    for k in T_['keys']:
        x = sx(k); r = 11; sel = T_['sel'] == k
        d.polygon([(x, y - r), (x + r, y), (x, y + r), (x - r, y)], fill=BLUE if sel else (225, 225, 225), outline=(255, 255, 255) if sel else (20, 20, 20))
    x = sx(T_['ph'])
    d.line([(x, y - 76), (x, y + 70)], fill=BLUE, width=2)
    d.polygon([(x - 10, y - 96), (x + 10, y - 96), (x + 10, y - 82), (x, y - 72), (x - 10, y - 82)], fill=BLUE)

def frame(fi):
    T = fi / FPS; i = min(len(segs) - 1, int(np.searchsorted(starts, T, 'right') - 1))
    d, fn, cam, cut = segs[i]; t = min(1, max(0, (T - starts[i]) / d)); st = fn(t)
    if st.get('screen') is not None:                                # a full-screen view (the node graph), cursor in screen px
        img = st['screen'].copy(); cx_, cy_ = st['cursor']; draw_cursor(ImageDraw.Draw(img), cx_, cy_, st.get('shape', 'arrow'), st.get('press', False)); return img
    poster = st['poster']; c = cam_at(i, T)
    if c == 'end':                                                  # the finished poster on black
        img = Image.new('RGB', (SW, SH), (0, 0, 0)); s = SW * 0.84 / DW
        pim = Image.fromarray(poster).resize((round(DW * s), round(DH * s)), Image.LANCZOS); img.paste(pim, ((SW - pim.width) // 2, (SH - pim.height) // 2)); return img
    cx, cy, s = c
    jit = (math.sin(T * 0.9) * 1.5, math.sin(T * 0.7 + 1) * 1.5)
    cx += jit[0] / s; cy += jit[1] / s
    img = Image.new('RGB', (SW, SH), PASTE); dr = ImageDraw.Draw(img)
    vx0, vy0 = cx - SW / 2 / s, cy - SH / 2 / s
    X = lambda x: (x - vx0) * s; Y = lambda y: (y - vy0) * s
    px0, py0, px1, py1 = max(0, vx0), max(0, vy0), min(DW, vx0 + SW / s), min(DH, vy0 + SH / s)
    if px1 > px0 and py1 > py0:
        crop = Image.fromarray(poster[int(py0 * K):int(math.ceil(py1 * K)), int(px0 * K):int(math.ceil(px1 * K))])
        img.paste(crop.resize((max(1, round((px1 - px0) * s)), max(1, round((py1 - py0) * s))), Image.LANCZOS if s < K else Image.BICUBIC), (round(X(px0)), round(Y(py0))))
    if st.get('float') is not None:
        F, (ox_, oy_), cutp = st['float']; F = F if cutp is None else np.where((np.arange(F.shape[1]) < cutp)[None, :, None], F, 0).astype(np.uint8)
        fim = Image.fromarray(F, 'RGBA'); fw, fh = round(F.shape[1] / K * s), round(F.shape[0] / K * s)
        if fw > 0 and fh > 0: img.paste(fim.resize((fw, fh), Image.LANCZOS if s < K else Image.BICUBIC), (round(X(ox_)), round(Y(oy_))), fim.resize((fw, fh), Image.LANCZOS if s < K else Image.BICUBIC))
    if grid_on(T):
        fd, fc_ = (ImageDraw.Draw(img, 'RGBA'), (46, 96, 122, 80)) if NF == 64 else (dr, (46, 96, 122))   # 64 lines each way: fainter, so the picture shows
        for k, p in fine:
            if k == 'v': fd.line([(X(p), Y(0)), (X(p), Y(DH))], fill=fc_, width=1)
            else: fd.line([(X(0), Y(p)), (X(DW), Y(p))], fill=fc_, width=1)
        for k, p in guides:
            if k == 'v': dr.line([(X(p), Y(0)), (X(p), Y(DH))], fill=GUIDE, width=1)
            else: dr.line([(X(0), Y(p)), (X(DW), Y(p))], fill=GUIDE, width=1)
    for o in st.get('over', []):
        if o[0] == 'box':
            x0, y0, x1, y1, handles = o[1:]; x0, x1 = sorted((X(x0), X(x1))); y0, y1 = sorted((Y(y0), Y(y1)))
            dr.rectangle([x0, y0, x1, y1], outline=BLUE, width=2)
            if handles:
                for hx in (x0, (x0 + x1) / 2, x1):
                    for hy in (y0, (y0 + y1) / 2, y1):
                        if hx == (x0 + x1) / 2 and hy == (y0 + y1) / 2: continue
                        dr.rectangle([hx - 5, hy - 5, hx + 5, hy + 5], fill=(255, 255, 255), outline=BLUE, width=2)
        elif o[0] == 'marquee':
            x0, y0, x1, y1 = o[1:]; x0, x1 = sorted((X(x0), X(x1))); y0, y1 = sorted((Y(y0), Y(y1)))
            for a, b in [((x0, y0), (x1, y0)), ((x1, y0), (x1, y1)), ((x1, y1), (x0, y1)), ((x0, y1), (x0, y0))]:
                n = int(math.hypot(b[0] - a[0], b[1] - a[1]) / 8)
                for j in range(0, n, 2): dr.line([(a[0] + (b[0] - a[0]) * j / max(1, n), a[1] + (b[1] - a[1]) * j / max(1, n)), (a[0] + (b[0] - a[0]) * (j + 1) / max(1, n), a[1] + (b[1] - a[1]) * (j + 1) / max(1, n))], fill=(200, 200, 200), width=1)
        elif o[0] == 'vline': dr.line([(X(o[1]), Y(-40)), (X(o[1]), Y(DH + 40))], fill=MAGENTA, width=2)
        elif o[0] == 'hline': dr.line([(X(-40), Y(o[1])), (X(DW + 40), Y(o[1]))], fill=MAGENTA, width=2)
        elif o[0] == 'caret': dr.line([(X(o[1]), Y(o[2])), (X(o[1]), Y(o[3]))], fill=o[4], width=max(2, round(1.2 * s)))
    if st.get('tl') is not None: draw_timeline(dr, st['tl'])
    cx_, cy_ = st['cursor']; draw_cursor(dr, X(cx_) + 0.0, Y(cy_), st.get('shape', 'arrow'), st.get('press', False))
    return img

os.makedirs('deliver/reel', exist_ok=True)
outp = f'deliver/reel/{issue}-{concept}-{pick}-making-of{"-reveal" if os.environ.get("REVEAL") else ""}.mp4'
n = int(total * FPS)
ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{SW}x{SH}', '-r', str(FPS), '-i', '-',
                       '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'medium', '-movflags', '+faststart', outp], stdin=subprocess.PIPE)
keep = set(int(n * q) for q in (0.05, 0.12, 0.2, 0.3, 0.42, 0.55, 0.62, 0.7, 0.8, 0.9, 0.99))
for fi in range(n):
    fr = frame(fi); ff.stdin.write(fr.tobytes())
    if fi in keep: fr.save(f'deliver/reel/still-{fi:04d}.jpg', quality=80)
ff.stdin.close(); ff.wait()
print(outp, f'{total:.1f}s', n, 'frames')
