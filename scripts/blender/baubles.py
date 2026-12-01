"""Designer baubles for the Twelve Posters of Christmas (Ben, 1 Dec 2026: "cooler, closer to the sort of thing you might
buy from Selfridges"). Each design is a shape built from a lathe profile (with optional ribs, twist or facets) and a
premium finish, rendered on a transparent ground in a palette's colours. Never gold or silver: caps are the bauble's
own dark colour.

  python scripts/blender/baubles.py --out DIR --colours "#D7263D,#0F3B2C,#F4EFE6" [--designs a,b] [--samples 96] [--size 900]
colours: A (lead), B (dark), P (pale). Writes DIR/<design>.png.
"""
import argparse, math, os, sys
import bpy, bmesh
from mathutils import Vector

ap = argparse.ArgumentParser()
ap.add_argument('--out', required=True); ap.add_argument('--colours', required=True)
ap.add_argument('--designs', default='all'); ap.add_argument('--samples', type=int, default=96); ap.add_argument('--size', type=int, default=900)
args = ap.parse_args(sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else sys.argv[1:])
A, B, P = [tuple(int(h.strip()[i:i + 2], 16) / 255 for i in (1, 3, 5)) for h in args.colours.split(',')]
lin = lambda c: tuple((v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4) for v in c) + (1,)
A, B, P = lin(A), lin(B), lin(P)

# ---------- shapes: r(t) along the height t in [0,1] (bottom to top), modulated round the axis ----------
def sphere(t): return math.sin(math.pi * t)
def onion(t):  # pointed tip at the bottom, full shoulder, small neck
    return (math.sin(math.pi * t ** 0.75) ** 1.4) * (1 - 0.25 * t ** 6)
def teardrop(t): return math.sin(math.pi * t) * (0.35 + 0.65 * t ** 0.6) * 1.15
def finial(t):  # a long spindle with two bulbs
    return 0.12 + 0.75 * math.exp(-((t - 0.62) / 0.16) ** 2) + 0.35 * math.exp(-((t - 0.28) / 0.07) ** 2) - 0.12 * (t < 0.02 or t > 0.98)
def stacked(t):  # three graduated spheres
    segs = [(0.0, 0.22, 0.42), (0.22, 0.56, 0.78), (0.56, 1.0, 1.0)]
    for a, b, s in segs:
        if a <= t <= b: return s * math.sin(math.pi * (t - a) / (b - a)) * 0.9
    return 0

SHAPES = {
    'sphere': dict(prof=sphere, h=2.0, round=True),
    'ribbed': dict(prof=sphere, h=2.0, ribs=(18, 0.07), round=True),
    'twist': dict(prof=teardrop, h=2.6, ribs=(12, 0.09), twist=2.2),
    'onion': dict(prof=onion, h=2.5),
    'faceted': dict(prof=sphere, h=2.0, seg=10, rings=7, flat=True, round=True),
    'finial': dict(prof=finial, h=3.6),
    'teardrop': dict(prof=teardrop, h=2.6),
    'disc': dict(prof=sphere, h=2.0, squash=0.32, round=True),
    'ribbed-onion': dict(prof=sphere, h=2.0, ribs=(18, 0.07)),
    'stacked': dict(prof=stacked, h=3.4),
}

def lathe(name, prof, h=2.0, ribs=None, twist=0.0, seg=96, rings=96, flat=False, squash=1.0, round=False):
    bm = bmesh.new(); grid = []
    for j in range(rings + 1):
        t = j / rings; r = max(0.0, prof(t)); z = (-math.cos(math.pi * t) / 2 if round else t - 0.5) * h; row = []
        for i in range(seg):
            a = 2 * math.pi * i / seg; m = 1.0
            if ribs: m += ribs[1] * math.cos(ribs[0] * (a + twist * t))
            row.append(bm.verts.new((r * m * math.cos(a), r * m * math.sin(a) * squash, z)))
        grid.append(row)
    for j in range(rings):
        for i in range(seg):
            bm.faces.new((grid[j][i], grid[j][(i + 1) % seg], grid[j + 1][(i + 1) % seg], grid[j + 1][i]))
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(ob)
    for p in me.polygons: p.use_smooth = not flat
    if not flat:
        mod = ob.modifiers.new('sub', 'SUBSURF'); mod.levels = mod.render_levels = 1
    return ob, h

def star(name):
    bm = bmesh.new(); pts = []
    for k in range(10):
        a = math.pi / 2 + k * math.pi / 5; r = 1.0 if k % 2 == 0 else 0.45
        pts.append(bm.verts.new((r * math.cos(a), 0, r * math.sin(a))))
    f = bm.faces.new(pts)
    ext = bmesh.ops.extrude_face_region(bm, geom=[f]); vs = [e for e in ext['geom'] if isinstance(e, bmesh.types.BMVert)]
    bmesh.ops.translate(bm, verts=vs, vec=(0, 0.32, 0))
    for v in bm.verts: v.co.y -= 0.16
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(ob)
    bev = ob.modifiers.new('bev', 'BEVEL'); bev.width = 0.06; bev.segments = 4
    return ob, 2.0

# ---------- finishes ----------
def principled(name, **kw):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    for k, v in kw.items():
        if k in b.inputs: b.inputs[k].default_value = v
    return m, b

def split(m, b, top, bottom, at=0.5, h=2.0, steps=None):
    nt = m.node_tree; tc = nt.nodes.new('ShaderNodeTexCoord'); sep = nt.nodes.new('ShaderNodeSeparateXYZ')
    ramp = nt.nodes.new('ShaderNodeValToRGB'); ramp.color_ramp.interpolation = 'CONSTANT'
    mp = nt.nodes.new('ShaderNodeMapRange'); mp.inputs['From Min'].default_value = -h / 2; mp.inputs['From Max'].default_value = h / 2
    nt.links.new(tc.outputs['Object'], sep.inputs[0]); nt.links.new(sep.outputs['Z'], mp.inputs['Value']); nt.links.new(mp.outputs['Result'], ramp.inputs['Fac'])
    stops = steps or [(0.0, bottom), (at, top)]
    ramp.color_ramp.elements[0].position, ramp.color_ramp.elements[0].color = stops[0]
    ramp.color_ramp.elements[1].position, ramp.color_ramp.elements[1].color = stops[1]
    for pos, col in stops[2:]:
        e = ramp.color_ramp.elements.new(pos); e.color = col
    nt.links.new(ramp.outputs['Color'], b.inputs['Base Color'])

def glitter(m, b, scale=180):
    nt = m.node_tree; v = nt.nodes.new('ShaderNodeTexVoronoi'); v.inputs['Scale'].default_value = scale
    bump = nt.nodes.new('ShaderNodeBump'); bump.inputs['Strength'].default_value = 1.0; v.inputs['Randomness'].default_value = 1.0
    nt.links.new(v.outputs['Distance'], bump.inputs['Height']); nt.links.new(bump.outputs['Normal'], b.inputs['Normal'])

def finish(kind, h):
    if kind == 'lacquer': return principled('lacquer', **{'Base Color': A, 'Roughness': 0.1, 'Coat Weight': 1.0, 'Coat Roughness': 0.03})[0]
    if kind == 'lacquer-b': return principled('lacquer-b', **{'Base Color': B, 'Roughness': 0.1, 'Coat Weight': 1.0, 'Coat Roughness': 0.03})[0]
    if kind == 'mirror': return principled('mirror', **{'Base Color': A, 'Metallic': 1.0, 'Roughness': 0.05})[0]
    if kind == 'mirror-b': return principled('mirror-b', **{'Base Color': B, 'Metallic': 1.0, 'Roughness': 0.06})[0]
    if kind == 'matte': return principled('matte', **{'Base Color': A, 'Roughness': 0.75})[0]
    if kind == 'velvet': return principled('velvet', **{'Base Color': B, 'Roughness': 0.95, 'Sheen Weight': 1.0, 'Sheen Roughness': 0.35, 'Sheen Tint': P})[0]
    if kind == 'glass': return principled('glass', **{'Base Color': A, 'Transmission Weight': 1.0, 'Roughness': 0.02, 'IOR': 1.5})[0]
    if kind == 'frosted': return principled('frosted', **{'Base Color': A, 'Transmission Weight': 1.0, 'Roughness': 0.35, 'IOR': 1.5})[0]
    if kind == 'glitter':
        m, b = principled('glitter', **{'Base Color': A, 'Metallic': 0.9, 'Roughness': 0.38}); glitter(m, b, 70); return m
    if kind == 'iridescent':
        m, b = principled('irid', **{'Base Color': P, 'Metallic': 0.3, 'Roughness': 0.08, 'Thin Film Thickness': 520.0, 'Thin Film IOR': 1.6, 'Coat Weight': 1.0})
        return m
    if kind == 'two-tone':
        m, b = principled('two', **{'Roughness': 0.1, 'Coat Weight': 1.0, 'Coat Roughness': 0.03}); split(m, b, A, B, 0.5, h); return m
    if kind == 'stripes':
        m, b = principled('stripes', **{'Roughness': 0.12, 'Coat Weight': 1.0, 'Coat Roughness': 0.03})
        split(m, b, A, P, h=h, steps=[(0.0, A), (0.2, P), (0.4, A), (0.6, P), (0.8, A)]); return m
    if kind == 'tri':
        m, b = principled('tri', **{'Roughness': 0.12, 'Coat Weight': 1.0}); split(m, b, A, B, h=h, steps=[(0.0, B), (0.22, P), (0.56, A)]); return m
    raise ValueError(kind)

DESIGNS = {  # name: (shape, finish)
    'ribbed-lacquer': ('ribbed', 'lacquer'),
    'mirror-sphere': ('sphere', 'mirror'),
    'two-tone-onion': ('onion', 'two-tone'),
    'ribbed-onion-mirror': ('ribbed-onion', 'mirror'),
    'faceted-glass': ('faceted', 'glass'),
    'glitter-sphere': ('sphere', 'glitter'),
    'velvet-sphere': ('sphere', 'velvet'),
    'finial-mirror': ('finial', 'mirror-b'),
    'twist-lacquer': ('twist', 'lacquer-b'),
    'matte-disc': ('disc', 'matte'),
    'stacked-tri': ('stacked', 'tri'),
    'pearl-teardrop': ('teardrop', 'iridescent'),
    'frosted-sphere': ('sphere', 'frosted'),
    'striped-sphere': ('sphere', 'stripes'),
    'star-lacquer': ('star', 'lacquer'),
}

def cap(top_z, colour):
    m = principled('cap', **{'Base Color': colour, 'Metallic': 0.6, 'Roughness': 0.25})[0]
    bpy.ops.mesh.primitive_cylinder_add(radius=0.16, depth=0.22, location=(0, 0, top_z + 0.08)); c = bpy.context.object; c.data.materials.append(m)
    bpy.ops.mesh.primitive_torus_add(major_radius=0.1, minor_radius=0.022, location=(0, 0, top_z + 0.3), rotation=(math.pi / 2, 0, 0)); t = bpy.context.object; t.data.materials.append(m)

def scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.samples = args.samples; s.cycles.use_denoising = True
    s.cycles.device = 'CPU'; s.render.film_transparent = True
    s.render.resolution_x = args.size; s.render.resolution_y = int(args.size * 1.25); s.view_settings.view_transform = 'AgX'; s.view_settings.look = 'AgX - Punchy'; s.view_settings.exposure = -0.2
    w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True
    bg = w.node_tree.nodes['Background']; bg.inputs['Color'].default_value = (0.05, 0.05, 0.06, 1); bg.inputs['Strength'].default_value = 0.6
    def light(name, loc, size, power, rot):
        d = bpy.data.lights.new(name, 'AREA'); d.size = size; d.energy = power; d.shape = 'RECTANGLE'; d.size_y = size * 2.4
        o = bpy.data.objects.new(name, d); o.location = loc; o.rotation_euler = rot; s.collection.objects.link(o)
    light('key', (-3.2, -4, 2.6), 2.2, 900, (math.radians(60), 0, math.radians(-38)))
    light('rim', (3.4, 2.5, 1.5), 1.2, 600, (math.radians(-70), 0, math.radians(125)))
    light('fill', (3.5, -4, -1), 3.0, 260, (math.radians(100), 0, math.radians(40)))
    light('top', (0, 0, 5), 2.0, 300, (0, 0, 0))
    # softboxes seen only in reflections (camera can't see them): something for mirror and glass to reflect
    em = bpy.data.materials.new('softbox'); em.use_nodes = True; nt = em.node_tree; nt.nodes.clear()
    e = nt.nodes.new('ShaderNodeEmission'); e.inputs['Strength'].default_value = 3.0; o_ = nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(e.outputs[0], o_.inputs[0])
    for nm, loc, rot, sc in [('sb1', (-3.5, -2.5, 1.5), (math.radians(90), 0, math.radians(-55)), (1.6, 3.5, 1)), ('sb2', (3.8, -1.5, 0.5), (math.radians(90), 0, math.radians(60)), (0.7, 3.5, 1)),
                             ('sb3', (0, 0, 4.5), (0, 0, 0), (3, 3, 1)), ('floor', (0, 0, -4), (0, 0, 0), (8, 8, 1))]:
        bpy.ops.mesh.primitive_plane_add(location=loc, rotation=rot); pl = bpy.context.object; pl.scale = sc; pl.data.materials.append(em); pl.visible_camera = False; pl.visible_shadow = False
        if nm == 'floor': e2 = em.copy(); e2.node_tree.nodes['Emission'].inputs['Strength'].default_value = 0.35; pl.data.materials[0] = e2
    cam = bpy.data.cameras.new('cam'); cam.lens = 85; co = bpy.data.objects.new('cam', cam); s.collection.objects.link(co); s.camera = co
    return s, co

os.makedirs(args.out, exist_ok=True)
names = list(DESIGNS) if args.designs == 'all' else [d.strip() for d in args.designs.split(',')]
for name in names:
    s, co = scene()
    shape, fin = DESIGNS[name]
    ob, h = star(name) if shape == 'star' else lathe(name, **SHAPES[shape])
    ob.data.materials.append(finish(fin, h))
    top = max((ob.matrix_world @ Vector(v.co)).z for v in ob.data.vertices)
    cap(top, B if fin not in ('lacquer-b', 'mirror-b', 'velvet') else A)
    if shape == 'star': ob.rotation_euler = (0, 0, math.radians(18))
    if shape == 'disc': ob.rotation_euler = (0, 0, math.radians(52))
    total = h + 0.6
    co.location = (0, -total * 3.5, 0.2); co.rotation_euler = (math.radians(90), 0, 0)
    s.render.filepath = os.path.join(args.out, f'{name}.png')
    bpy.ops.render.render(write_still=True)
    print('rendered', name, flush=True)
