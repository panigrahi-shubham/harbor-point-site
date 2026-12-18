"""
Northwood trees for Harbor Point v19, made in Blender.

Game-ready versions of the realistic Blender forest (make_real_forest.py): the same kinds of
tree (fir, tall fir, oak, beech, autumn maple, bush, rock) with the same painted bark, leaf and
needle textures, cut down to a few hundred triangles each so a whole valley of them runs on a
phone. Leaves and needles are alpha-tested cards; card normals point out from the crown so the
canopy shades softly like a real one.

Run:   blender --background --python build_northwood.py      (or python with the bpy module)
Writes ../northwood.data.js (geometry + WebP textures, base64) and northwood-trees.blend.
"""
import base64, io, json, math, os, random, struct, sys
import numpy as np
import bpy  # noqa: F401  (also makes mathutils importable when bpy is a pip module)
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
OUT_JS = os.path.join(HERE, '..', 'northwood.data.js')
OUT_BLEND = os.path.join(HERE, 'northwood-trees.blend')

# ---------------------------------------------------------------- textures (numpy)
def seg_dist(px, py, ax, ay, bx, by):
    dx, dy = bx - ax, by - ay
    t = np.clip(((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy + 1e-9), 0, 1)
    return np.hypot(px - (ax + t * dx), py - (ay + t * dy))

def leaf_cluster(palette, rng, size=512, twigs=3, per=11):
    """Several leafy twigs radiating from the bottom centre: one card reads as a clump."""
    ys, xs = np.mgrid[0:size, 0:size] / size
    img = np.zeros((size, size, 4))
    for tw in range(twigs):
        ang = math.radians(90 + (tw - (twigs - 1) / 2) * 34 + rng.uniform(-6, 6))
        d0 = np.array([math.cos(ang), -math.sin(ang)])
        base = np.array([0.5, 0.97])
        tip = base + d0 * 0.8
        img[seg_dist(xs, ys, base[0], base[1], tip[0], tip[1]) < 0.006] = (0.2, 0.13, 0.07, 1)
        for i in range(per):
            t = 0.12 + 0.86 * i / per
            side = -1 if i % 2 else 1
            p = base + d0 * 0.8 * t
            a2 = ang + side * math.radians(rng.uniform(35, 65))
            d = np.array([math.cos(a2), -math.sin(a2)])
            n = np.array([-d[1], d[0]])
            L = rng.uniform(0.13, 0.2) * (1.1 - t * 0.35)
            W = L * rng.uniform(0.3, 0.42)
            u = (xs - p[0]) * d[0] + (ys - p[1]) * d[1]
            v = (xs - p[0]) * n[0] + (ys - p[1]) * n[1]
            un = np.clip(u / L, 0, 1)
            inside = (u > 0) & (u < L) & (np.abs(v) < W * np.sin(np.pi * un) ** 0.75)
            col = np.array(palette[rng.randrange(len(palette))]) * rng.uniform(0.82, 1.15)
            shade = 0.72 + 0.4 * (np.abs(v) / (W + 1e-6))
            leaf = np.dstack([col[0] * shade, col[1] * shade, col[2] * shade])
            vein = (np.abs(v) < 0.0035) & (un < 0.9)
            leaf[vein] *= 0.72
            img[inside, :3] = leaf[inside]
            img[inside, 3] = 1
    grain = np.random.default_rng(rng.randrange(1 << 30)).normal(1, 0.05, (size, size, 1))
    img[..., :3] = np.clip(img[..., :3] * grain, 0, 1)
    return img

def needle_sprig(rng, size=512):
    ys, xs = np.mgrid[0:size, 0:size] / size
    img = np.zeros((size, size, 4))
    twigs = [(0.5, 0.98, 0.5, 0.04)]
    for t in (0.22, 0.42, 0.62, 0.8):
        for s in (-1, 1):
            y0 = 0.98 - t * 0.92
            twigs.append((0.5, y0, 0.5 + s * 0.3 * (1.1 - t * 0.6), y0 - 0.2))
    for ax, ay, bx, by in twigs:
        img[seg_dist(xs, ys, ax, ay, bx, by) < 0.006] = (0.24, 0.16, 0.08, 1)
    for ax, ay, bx, by in twigs:
        L = math.hypot(bx - ax, by - ay)
        d = np.array([bx - ax, by - ay]) / L
        n = np.array([-d[1], d[0]])
        steps = int(L * 95)
        for k in range(steps):
            p = np.array([ax, ay]) + d * L * k / steps
            for s in (-1, 1):
                nl = rng.uniform(0.045, 0.07) * (1.1 - 0.45 * k / steps)
                q = p + (n * s * 0.8 + d * 0.6) * nl
                m = seg_dist(xs, ys, p[0], p[1], q[0], q[1]) < 0.005
                g = rng.uniform(0.75, 1.2)
                img[m] = (0.07 * g, 0.24 * g, 0.1 * g, 1)
    return img

def bark(rng, w=256, h=512):
    ys, xs = np.mgrid[0:h, 0:w].astype(np.float64)
    img = np.zeros((h, w, 4))
    v = np.zeros((h, w))
    # Vertical ridges (tile in x), broken up along the trunk.
    for f, a in ((3, 0.5), (7, 0.3), (15, 0.15)):
        ph = rng.uniform(0, 6.28)
        wob = np.sin(ys / h * 6.28 * rng.randint(2, 5) + rng.uniform(0, 6.28)) * 0.6
        v += a * np.sin(xs / w * 6.28 * f + ph + wob)
    noise = np.random.default_rng(rng.randrange(1 << 30)).normal(0, 1, (h // 8, w // 8))
    noise = np.kron(noise, np.ones((8, 8)))
    v = v + 0.35 * noise
    v = (v - v.min()) / (v.max() - v.min())
    cracks = (v < 0.22).astype(np.float64)
    base = np.array([0.32, 0.25, 0.19])
    col = base[None, None, :] * (0.55 + 0.7 * v[..., None])
    col *= 1 - 0.55 * cracks[..., None]
    img[..., :3] = np.clip(col, 0, 1)
    img[..., 3] = 1
    return img

def webp_b64(img, alpha=True, q=82):
    from PIL import Image
    a = (np.clip(img, 0, 1) * 255).astype(np.uint8)
    im = Image.fromarray(a if alpha else a[..., :3], 'RGBA' if alpha else 'RGB')
    buf = io.BytesIO()
    im.save(buf, 'WEBP', quality=q, method=6)
    return base64.b64encode(buf.getvalue()).decode()

# ---------------------------------------------------------------- geometry
class Part:
    def __init__(self):
        self.p, self.n, self.uv, self.i = [], [], [], []

    def vert(self, p, n, uv):
        self.p.append(tuple(p)); self.n.append(tuple(n.normalized())); self.uv.append(uv)
        return len(self.p) - 1

class Tree:
    def __init__(self, name):
        self.name = name
        self.bark = Part()
        self.leaf = Part()
        self.crown = Vector((0, 0, 0))

    def tube(self, pts, radii, sides, v_scale=0.35):
        A = None
        rings = []
        vlen = 0
        for i, p in enumerate(pts):
            T = (pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]).normalized()
            if A is None:
                A = T.cross(Vector((0, 0, 1)))
                if A.length < 1e-3:
                    A = T.cross(Vector((1, 0, 0)))
            A = (A - T * A.dot(T)).normalized()
            B = T.cross(A)
            if i:
                vlen += (pts[i] - pts[i - 1]).length
            ring = []
            for k in range(sides + 1):  # seam vertex duplicated for uv wrap
                a = 2 * math.pi * k / sides
                d = A * math.cos(a) + B * math.sin(a)
                ring.append(self.bark.vert(p + d * radii[i], d, (k / sides, vlen * v_scale / max(0.05, radii[0] * 2))))
            rings.append(ring)
        for i in range(len(rings) - 1):
            for k in range(sides):
                a, b, c, d = rings[i][k], rings[i][k + 1], rings[i + 1][k + 1], rings[i + 1][k]
                self.bark.i += [a, b, c, a, c, d]

    def card(self, center, normal, up, w, h, bottom=True):
        normal = normal.normalized()
        right = up.cross(normal).normalized()
        up = normal.cross(right).normalized()
        o = center if bottom else center - up * h / 2
        quad = [o - right * w / 2, o + right * w / 2, o + right * w / 2 + up * h, o - right * w / 2 + up * h]
        uvs = [(0, 0), (1, 0), (1, 1), (0, 1)]
        ids = []
        for q, uv in zip(quad, uvs):
            # Normals bent out from the crown centre: soft, rounded canopy lighting.
            out = (q - self.crown)
            out = out.normalized() if out.length > 1e-4 else normal
            ids.append(self.leaf.vert(q, (out * 0.75 + normal * 0.25), uv))
        self.leaf.i += [ids[0], ids[1], ids[2], ids[0], ids[2], ids[3]]

def rand_unit(r):
    return Vector((r.gauss(0, 1), r.gauss(0, 1), r.gauss(0, 1))).normalized()

def perp(v):
    a = v.cross(Vector((0, 0, 1)))
    if a.length < 1e-3:
        a = v.cross(Vector((1, 0, 0)))
    return a.normalized()

def broadleaf(name, height, spread, seed):
    r = random.Random(seed)
    t = Tree(name)
    t.crown = Vector((0, 0, height * 0.66))
    golden = 2.39996

    def grow(start, direction, length, radius, depth):
        segs = (5, 3, 2)[depth]
        pts, d, p = [start.copy()], direction.normalized(), start.copy()
        for i in range(segs):
            d = (d + rand_unit(r) * 0.16 + Vector((0, 0, 0.05))).normalized()
            p = p + d * (length / segs)
            pts.append(p.copy())
        end_r = radius * (0.5 if depth < 2 else 0.3)
        radii = [radius + (end_r - radius) * i / segs for i in range(segs + 1)]
        t.tube(pts, radii, (7, 5, 4)[depth])
        if depth == 2:
            for i in range(1, len(pts)):
                for _ in range(2):
                    c = pts[i] + rand_unit(r) * 0.35
                    n = (rand_unit(r) + (c - t.crown).normalized() * 0.8 + Vector((0, 0, 0.5))).normalized()
                    s = r.uniform(1.5, 2.0)
                    t.card(c - (pts[i] - pts[i - 1]).normalized() * s * 0.2, n,
                           (pts[i] - pts[i - 1]).normalized() + rand_unit(r) * 0.4, s, s)
            return
        kids = (6, 3)[depth]
        phase = r.uniform(0, 6.28)
        for k in range(kids):
            tt = r.uniform(0.45, 0.95) if depth == 0 else r.uniform(0.3, 0.95)
            idx = tt * segs
            i0 = int(idx); i1 = min(i0 + 1, segs); f = idx - i0
            pos = pts[i0].lerp(pts[i1], f)
            tan = (pts[i1] - pts[i0]).normalized()
            A = perp(tan); B = tan.cross(A)
            phi = phase + golden * k
            side = A * math.cos(phi) + B * math.sin(phi)
            ang = math.radians(r.uniform(35, 60))
            cdir = (tan * math.cos(ang) + side * math.sin(ang)).normalized()
            clen = length * r.uniform(0.48, 0.65) * (1.25 - tt * 0.5) * (spread if depth == 0 else 1)
            grow(pos, cdir, clen, radii[i0] * 0.55, depth + 1)

    grow(Vector((0, 0, -0.3)), Vector((r.uniform(-.04, .04), r.uniform(-.04, .04), 1)), height * 0.55, height * 0.03, 0)
    return t

def fir(name, height, seed):
    r = random.Random(seed)
    t = Tree(name)
    t.crown = Vector((0, 0, height * 0.45))
    segs = 8
    pts = [Vector((r.gauss(0, 0.02) * i, r.gauss(0, 0.02) * i, -0.3 + (height + 0.3) * i / segs)) for i in range(segs + 1)]
    radii = [height * 0.022 * (1 - i / segs) ** 1.1 + 0.02 for i in range(segs + 1)]
    t.tube(pts, radii, 7)
    z = height * 0.2
    while z < height - 0.5:
        rel = z / height
        n = r.randint(4, 5)
        phase = r.uniform(0, 6.28)
        L = (1 - rel) ** 0.9 * height * 0.28 + 0.5
        for k in range(n):
            a = phase + k * 2 * math.pi / n + r.uniform(-0.25, 0.25)
            out = Vector((math.cos(a), math.sin(a), 0))
            droop = Vector((0, 0, -0.28))
            along = (out + droop).normalized()
            base = Vector((0, 0, z))
            # One long sprig card lying along the branch, tilted up a little, plus a crossed one.
            nrm = (Vector((0, 0, 1)) + rand_unit(r) * 0.2 - along * 0.3).normalized()
            t.card(base, nrm, along, L * 0.75, L * 1.05)
            side = along.cross(Vector((0, 0, 1))).normalized()
            t.card(base + along * L * 0.15, (nrm + side * 0.9).normalized(), along, L * 0.55, L * 0.85)
        z += r.uniform(0.55, 0.75) * (0.8 + 0.4 * (1 - rel))
    for k in range(3):
        a = k * 2.1
        t.card(Vector((0, 0, height - 1.4)), Vector((math.cos(a), math.sin(a), 0.1)), Vector((0, 0, 1)), 0.9, 1.6)
    return t

def bush(name, seed):
    r = random.Random(seed)
    t = Tree(name)
    t.crown = Vector((0, 0, 0.5))
    for k in range(14):
        c = Vector((r.uniform(-0.6, 0.6), r.uniform(-0.6, 0.6), r.uniform(-0.1, 0.4)))
        n = (rand_unit(r) + Vector((0, 0, 0.6))).normalized()
        t.card(c, n, rand_unit(r) + Vector((0, 0, 1.2)), 1.1, 1.1)
    return t

def rock(name, seed):
    import bmesh
    r = random.Random(seed)
    from mathutils import noise
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=2, radius=1)
    off = Vector((seed * 3.1, seed * 1.7, 0))
    t = Tree(name)
    vid = {}
    for v in bm.verts:
        p = v.co.copy()
        p *= 1 + noise.noise(p * 1.3 + off) * 0.35 + noise.noise(p * 3.5 + off) * 0.1
        p.z = p.z * 0.6 if p.z > 0 else p.z * 0.3
        p.x *= 1.3
        vid[v.index] = p
    bm.verts.ensure_lookup_table()
    for f in bm.faces:
        vs = [vid[v.index] for v in f.verts]
        n = (vs[1] - vs[0]).cross(vs[2] - vs[0]).normalized()
        ids = [t.bark.vert(p, n, (p.x * 0.3 + 0.5, p.z * 0.3 + p.y * 0.3)) for p in vs]
        t.bark.i += ids
    bm.free()
    return t

# ---------------------------------------------------------------- pack
def pack_part(part):
    if not part.i:
        return None
    p = np.array(part.p, np.float32)
    n = np.clip(np.round(np.array(part.n, np.float32) * 127), -127, 127).astype(np.int8)
    uv = np.array(part.uv, np.float32)
    idx = np.array(part.i, np.uint16)
    b = lambda a: base64.b64encode(a.tobytes()).decode()
    return {'p': b(p), 'n': b(n), 'uv': b(uv), 'i': b(idx), 'tris': len(part.i) // 3}

def main():
    rng = random.Random(19)
    np.random.seed(19)
    print('painting textures...')
    tex = {
        'leaf': webp_b64(leaf_cluster([(0.13, 0.30, 0.05), (0.18, 0.37, 0.07), (0.1, 0.25, 0.04)], rng)),
        'autumn': webp_b64(leaf_cluster([(0.7, 0.24, 0.03), (0.8, 0.48, 0.06), (0.58, 0.13, 0.03), (0.66, 0.52, 0.1)], rng)),
        'needles': webp_b64(needle_sprig(rng)),
        'bark': webp_b64(bark(rng), alpha=False),
    }
    print('building trees...')
    trees = [
        (fir('fir', 13, 4), 'needles'),
        (fir('firTall', 18, 5), 'needles'),
        (broadleaf('oak', 10, 1.15, 1), 'leaf'),
        (broadleaf('beech', 12, 0.85, 2), 'leaf'),
        (broadleaf('maple', 9, 1.0, 3), 'autumn'),
        (bush('bush', 6), 'leaf'),
        (rock('rock', 1), None),
    ]
    data = {'textures': tex, 'trees': {}}
    for t, leaf in trees:
        rec = {'bark': pack_part(t.bark), 'leaf': pack_part(t.leaf), 'leafTex': leaf}
        tris = sum(x['tris'] for x in (rec['bark'], rec['leaf']) if x)
        print(f'  {t.name}: {tris} triangles')
        data['trees'][t.name] = rec
    with open(OUT_JS, 'w') as f:
        f.write('// Generated by assets/northwood/build_northwood.py (Blender). Do not edit.\n')
        f.write('export const NORTHWOOD = ' + json.dumps(data, separators=(',', ':')) + '\n')
    print('wrote', OUT_JS, os.path.getsize(OUT_JS) // 1024, 'KB')
    try:
        save_blend(trees)
    except Exception as e:  # the .blend is a bonus for opening the trees in Blender
        print('blend not saved:', e)

def save_blend(trees):
    import bpy
    bpy.ops.wm.read_factory_settings(use_empty=True)
    for k, (t, leaf) in enumerate(trees):
        for part, label in ((t.bark, 'bark'), (t.leaf, 'leaf')):
            if not part.i:
                continue
            me = bpy.data.meshes.new(f'{t.name}_{label}')
            faces = [tuple(part.i[j:j + 3]) for j in range(0, len(part.i), 3)]
            me.from_pydata([tuple(p) for p in part.p], [], faces)
            ob = bpy.data.objects.new(f'{t.name}_{label}', me)
            ob.location = (k * 12 - 36, 0, 0)
            bpy.context.scene.collection.objects.link(ob)
    bpy.ops.wm.save_as_mainfile(filepath=OUT_BLEND, compress=True)
    print('wrote', OUT_BLEND)

if __name__ == '__main__':
    main()
