"""Packs Kingsway, Akari and the East Hills from the Godot project for the web game.

    python3 tools/east/pack.py <folder of the Godot project>

Writes two kinds of files:
  assets/east.data.js     what the game must know from the start: the shaped land, road surfaces, walls,
                          roads, pavements, lamps, trees. Numbers as 16 bit steps, in base64.
  assets/areas/*.bin      the looks: one gzip file per area with packed meshes, loaded when the player
                          comes near (areas.js reads them), and the sign pictures as WebP.
Needs numpy and Pillow."""
import base64, gzip, json, os, re, struct, sys
import numpy as np
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
ASSETS = os.path.join(HERE, '..', '..', 'assets')
GODOT = os.path.abspath(sys.argv[1])
sys.path.insert(0, os.path.join(GODOT, 'tools', 'hills'))
sys.path.insert(0, os.path.join(GODOT, 'tools', 'city'))
from relief import Relief  # noqa: E402
import plan  # noqa: E402
import shape  # noqa: E402

AREAS = {
    'kingsway': [r'ny_.*'],
    'akari': [r'jp_.*'],
    'links': [r'br_(gate|fan|arch|rail)'],
    'hills': [r'hl_.*', r'pl_.*'],
}
WEST = 165            # houses of the Godot town stand west of this line; the web game keeps its own


# ---- numbers as text
def planes(a):
    """Differences from one number to the next, low bytes first, then high bytes: packs far better."""
    a = np.asarray(a)
    d = np.diff(a.astype(np.int64), prepend=0).astype(np.uint16)
    return (d & 255).astype(np.uint8).tobytes() + (d >> 8).astype(np.uint8).tobytes()


def text(rows, step):
    """A table (one row per thing) as columns of 16 bit steps."""
    a = np.round(np.asarray(rows, float) / np.asarray(step)).astype(np.int64)
    assert abs(a).max() < 32768, abs(a).max()
    a = a.reshape(len(a), -1)
    return {'n': len(a), 'step': [float(s) for s in np.broadcast_to(step, a.shape[1])], 'data': base64.b64encode(planes(a.T.ravel())).decode()}


def lists(path):
    out = {}
    for m in re.finditer(r'metadata/(\w+) = Packed(?:Float32|Int32)Array\(([^)]*)\)', open(path).read()):
        out[m[1]] = np.array([float(v) for v in m[2].split(',')]) if m[2].strip() else np.zeros(0)
    return out


# ---- roads
def graph():
    src = open(os.path.join(GODOT, 'scripts', 'road_data.gd')).read()
    nodes = [(float(a), float(b), t) for a, b, t in re.findall(r'\[(-?[\d.]+), (-?[\d.]+), "(\w*)"\]', src.split('const NODES := [')[1].split('\n]\n')[0])]
    edges = [(int(a), int(b)) for a, b in re.findall(r'\[(\d+), (\d+)\]', src.split('const EDGES := [')[1].split('\n]\n')[0])]
    first = next(i for i, n in enumerate(nodes) if n[2] == 'kingsway')
    # The timber bridge to Kabutarpur is left out: that village is not in the web game yet.
    skip = {i for i in range(first, len(nodes)) if nodes[i][0] < WEST and nodes[i][1] > 262}
    keep = [i for i in range(first, len(nodes)) if i not in skip]
    num = {i: k for k, i in enumerate(keep)}
    out, joins = [], []
    for a, b in edges:
        if a in skip or b in skip or (a < first and b < first):
            continue
        if a in num and b in num:
            out.append((num[a], num[b]))
        else:
            a, b = (a, b) if a in num else (b, a)
            joins.append((num[a], nodes[b][0], nodes[b][1]))
    return [nodes[i] for i in keep], out, joins


def surfaces(W):
    """Triangles that can be stood on, with shared corners."""
    N = np.cross(W[:, 1] - W[:, 0], W[:, 2] - W[:, 0])
    up = np.abs(N[:, 1]) > 0.5 * np.linalg.norm(N, axis=1)
    T = W[up]
    q = np.round(T.reshape(-1, 3) * [48, 100, 48]).astype(int)
    P, idx = np.unique(q, axis=0, return_inverse=True)
    I = idx.reshape(-1, 3)
    I = I[(I[:, 0] != I[:, 1]) & (I[:, 1] != I[:, 2]) & (I[:, 0] != I[:, 2])]
    I = np.unique(np.sort(I, axis=1), axis=0)
    # Corners in the order of their use, so that the differences stay small.
    order = np.full(len(P), -1)
    n = 0
    for v in I.ravel():
        if order[v] < 0:
            order[v] = n
            n += 1
    Q = np.zeros((n, 3), int)
    Q[order[order >= 0]] = P[order >= 0]
    return Q, order[I]


def walls(W):
    """Upright pairs of triangles as thin boxes; pieces in one line are joined."""
    N = np.cross(W[:, 1] - W[:, 0], W[:, 2] - W[:, 0])
    flat = np.abs(N[:, 1]) <= 0.2 * np.linalg.norm(N, axis=1)
    segs, i = [], 0
    while i < len(W) - 1:
        if not (flat[i] and flat[i + 1]):
            i += 1
            continue
        P = np.unique(np.round(np.concatenate([W[i], W[i + 1]]), 3), axis=0)
        i += 2
        y0, y1 = P[:, 1].min(), P[:, 1].max()
        if y1 - y0 < 0.35:
            continue
        d = np.hypot(P[:, None, 0] - P[None, :, 0], P[:, None, 2] - P[None, :, 2])
        a, b = np.unravel_index(d.argmax(), d.shape)
        if d[a, b] < 0.05:
            continue
        segs.append([P[a, [0, 2]], P[b, [0, 2]], y0, y1])
    # Join: the ends meet, the direction stays, and the box does not get much higher than its parts.
    ends = {}
    key = lambda p: (round(p[0] * 20), round(p[1] * 20))
    used = [False] * len(segs)
    for k, s in enumerate(segs):
        for e in (0, 1):
            ends.setdefault(key(s[e]), []).append((k, e))
    out = []
    for k in range(len(segs)):
        if used[k]:
            continue
        used[k] = True
        a, b, y0, y1 = segs[k]
        tall = y1 - y0
        for turn in (0, 1):
            while True:
                hit = None
                for j, e in ends.get(key(b), []):
                    if used[j]:
                        continue
                    c = segs[j][1 - e]
                    u, v = (b - a) / np.hypot(*(b - a)), (c - b) / np.hypot(*(c - b))
                    lo, hi = min(y0, segs[j][2]), max(y1, segs[j][3])
                    if u @ v > 0.9985 and np.hypot(*(c - a)) < 20 and hi - lo < tall + 0.75 and abs((segs[j][3] - segs[j][2]) - tall) < 0.8:
                        hit = (j, c, lo, hi)
                        break
                if not hit:
                    break
                used[hit[0]] = True
                b, y0, y1 = hit[1:]
            a, b = b, a
        m, L = (a + b) / 2, np.hypot(*(b - a))
        out.append((m[0], (y0 + y1) / 2, m[1], L, y1 - y0, 0.18, np.arctan2(-(b - a)[1], (b - a)[0])))
    return out


# ---- meshes
def read(path):
    data = open(path, 'rb').read()
    n = struct.unpack('<I', data[12:16])[0]
    return json.loads(data[20:20 + n]), data[28 + n:]


KIND = {5126: '<f4', 5125: '<u4', 5123: '<u2', 5121: 'u1'}
WIDE = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}


def rows(j, blob, k):
    a = j['accessors'][k]
    v = j['bufferViews'][a['bufferView']]
    t, w = np.dtype(KIND[a['componentType']]), WIDE[a['type']]
    return np.frombuffer(blob, t, a['count'] * w, v.get('byteOffset', 0) + a.get('byteOffset', 0)).reshape(-1, w)


def pack(name, files, lights=None):
    head, body = [], []
    size = 0
    seeds = {}

    def put(b):
        nonlocal size
        body.append(b)
        size += len(b)

    def bytes_(a):   # columns of single bytes as differences
        a = np.asarray(a).astype(np.int64).T.ravel()
        put(np.diff(a, prepend=0).astype(np.uint8).tobytes())
    tris = 0
    for f in files:
        j, blob = read(f)
        for node in j['nodes']:
            if 'mesh' not in node:
                continue
            for p in j['meshes'][node['mesh']]['primitives']:
                kind = j['materials'][p['material']]['name']
                P, N = rows(j, blob, p['attributes']['POSITION']).astype(float), rows(j, blob, p['attributes']['NORMAL'])
                I = rows(j, blob, p['indices']).ravel().astype(np.int64)
                assert len(P) < 65536, (f, len(P))
                lo, hi = P.min(0), P.max(0)
                step = np.maximum((hi - lo) / 65535, 1e-6)
                Q = np.round((P - lo) / step).astype(np.int64)
                head.append({'k': kind, 'n': len(P), 'i': len(I), 'lo': [round(float(v), 4) for v in lo], 'st': [float('%.8g' % v) for v in step], 'f': os.path.basename(f)[:-4]})
                for c in range(3):
                    put(planes(Q[:, c]))
                bytes_(np.round(N * 127).astype(int) + 128)
                if kind in ('wall', 'sign'):
                    U, V = rows(j, blob, p['attributes']['TEXCOORD_0']), rows(j, blob, p['attributes']['TEXCOORD_1'])
                    u = np.round(U * (64 if kind == 'wall' else 65535)).astype(np.int64)
                    assert np.abs(u).max() < (32768 if kind == 'wall' else 65536)
                    for c in range(2):
                        put(planes(u[:, c]))
                    s = np.array([seeds.setdefault(round(float(v), 3), len(seeds)) for v in V[:, 1]]) % 251
                    bytes_(np.column_stack([np.round(V[:, 0]), s]))
                if kind != 'sign':
                    C = rows(j, blob, p['attributes']['COLOR_0'])
                    bytes_(np.round(C / 257.0))
                top, way = 0, np.zeros(len(I), np.int64)
                for x, i in enumerate(I):         # how far below the highest number so far; 0 is a new corner
                    way[x] = top - i
                    if i == top:
                        top += 1
                d = way.astype(np.uint16)
                put((d & 255).astype(np.uint8).tobytes() + (d >> 8).astype(np.uint8).tobytes())
                tris += len(I) // 3
    text_ = json.dumps({'meshes': head, 'lights': lights}, separators=(',', ':')).encode()
    raw = struct.pack('<I', len(text_)) + text_ + b''.join(body)
    out = gzip.compress(raw, 9, mtime=0)
    open(os.path.join(ASSETS, 'areas', name + '.bin'), 'wb').write(out)
    print('%-9s %4d meshes %7d triangles, %5d KB raw, %4d KB packed' % (name, len(head), tris, len(raw) >> 10, len(out) >> 10))


def main():
    os.makedirs(os.path.join(ASSETS, 'areas'), exist_ok=True)
    C, H = lists(os.path.join(GODOT, 'city', 'city.tres')), lists(os.path.join(GODOT, 'hills', 'hills.tres'))

    # The land, as it lies after the roads were cut into it. The web game makes the same two grids itself.
    R = Relief(os.path.join(GODOT, 'world'))
    far, near = R.now['75'], R.now['76']
    west = int(np.argmin(np.abs(R.far.xs - 94)))
    grid = lambda h, xs, zs: {'x0': float(xs[0]), 'z0': float(zs[0]), 'dx': float((xs[-1] - xs[0]) / (len(xs) - 1)), 'dz': float((zs[-1] - zs[0]) / (len(zs) - 1)),
                              'nx': len(xs), 'nz': len(zs), 'data': base64.b64encode(planes(np.round(np.maximum(h, -25) * 100).ravel())).decode()}
    out = {'far': grid(far[:, west:], R.far.xs[west:], R.far.zs), 'near': grid(near, R.near.xs, R.near.zs)}

    # What can be stood on, and what stops a car.
    ways = np.concatenate([C['ways'].reshape(-1, 3, 3), H['ways'].reshape(-1, 3, 3)])
    ways = ways[~((ways[:, :, 0].max(1) < 166) & (ways[:, :, 2].min(1) > 262))]
    P, I = surfaces(ways)
    out['corners'] = {'n': len(P), 'step': [1 / 48, 0.01, 1 / 48], 'data': base64.b64encode(planes(P.T.ravel())).decode()}
    flat = I.ravel()
    top, way = 0, []
    for i in flat:
        way.append(top - i)
        top += i == top
    out['faces'] = {'n': len(I), 'data': base64.b64encode(planes(np.array(way))).decode()}
    S = np.concatenate([C['solids'].reshape(-1, 7), H['solids'].reshape(-1, 7)])
    S = S[S[:, 0] > WEST]
    paved = (np.abs(S[:, 1] - 1.92) < 0.01) & (np.abs(S[:, 4] - 0.44) < 0.01)
    out['paved'] = [[round(float(v), 2) for v in (x - w / 2, z - d / 2, x + w / 2, z + d / 2)] for x, _, z, w, _, d, _ in S[paved]]
    boxes = np.concatenate([S[~paved], np.array(walls(ways))])
    boxes[:, 6] = (boxes[:, 6] + np.pi) % (2 * np.pi) - np.pi
    out['boxes'] = text(boxes, (0.05, 0.01, 0.05, 0.05, 0.01, 0.02, 0.0002))
    out['shores'] = [plan.NY_SHORE, plan.JP_SHORE]

    # Roads for traffic, police and the map; pavements for people.
    nodes, edges, joins = graph()
    line = {k[4:]: v.reshape(-1, 3) for k, v in H.items() if k.startswith('way_')}
    every = np.concatenate(list(line.values()))
    heights = []
    for x, z, t in nodes:
        L = line['tunnel'] if t == 'tunnel' else every
        d = np.hypot(L[:, 0] - x, L[:, 1] - z)
        near2 = np.argsort(d)[:2]
        w = 1 / (d[near2] + 0.01)
        if d[near2[0]] < 7:
            heights.append(float((L[near2, 2] * w).sum() / w.sum()))
        else:
            heights.append(2.0 if t in ('kingsway', 'akari') else None)     # None: a bridge, the game looks it up
    out['nodes'] = [[x, z, t[0] if t != 'tunnel' else 't', None if y is None else round(y, 2)] for (x, z, t), y in zip(nodes, heights)]
    out['edges'], out['joins'] = edges, joins
    out['ways'] = {k: text(v, (0.05, 0.05, 0.02)) for k, v in line.items()}
    out['walk'] = [round(float(v), 2) for v in C['walk']]
    out['paths'] = [int(v) for v in C['paths']]
    out['signals'] = [round(float(v), 2) for v in C['signals']]
    out['steam'] = [round(float(v), 2) for v in C['steam']]
    on = lambda a, w: np.concatenate([a.reshape(-1, w)[a.reshape(-1, w)[:, 0] > WEST]])
    out['lamps'] = text(np.concatenate([on(C['lamps'], 3), H['lamps'].reshape(-1, 3)]), (0.05, 0.05, 0.05))
    out['parked'] = text(np.concatenate([on(C['parked'], 6), H['parked'].reshape(-1, 6)])[:, :4], (0.05, 0.02, 0.05, 0.001))
    out['leaves'] = text(on(C['leaves'], 9), (0.05, 0.02, 0.05, 0.01, 0.01, 0.01, 0.001, 0.001, 0.001))
    out['pines'] = text(H['pines'].reshape(-1, 5), (0.05, 0.02, 0.05, 0.005, 0.005))
    for k in ('turbines', 'lake', 'shore', 'spots'):
        out[k] = [round(float(v), 3) for v in H[k]]
    a, t, long, floor = bore()
    out['tunnel'] = {'half': 4.6, 'x': a[0], 'z': a[1], 'tx': t[0], 'tz': t[1], 'long': long, 'floor': floor}
    with open(os.path.join(ASSETS, 'east.data.js'), 'w') as f:
        f.write('// Written by tools/east/pack.py from the Godot project. Do not edit.\nexport const EAST = ' + json.dumps(out, separators=(',', ':')) + '\n')
    print('east.data.js %d KB; corners %d, faces %d, boxes %d, nodes %d' % (os.path.getsize(os.path.join(ASSETS, 'east.data.js')) >> 10, len(P), len(I), len(boxes), len(nodes)))
    for k, v in out.items():
        n = len(json.dumps(v))
        if n > 9000:
            print('   %-8s %4d KB' % (k, n >> 10))

    # The looks.
    quads = C['lights'].reshape(-1, 4, 9)
    for area, names in AREAS.items():
        folder = 'hills' if area == 'hills' else 'city'
        files = [os.path.join(GODOT, folder, f) for f in sorted(os.listdir(os.path.join(GODOT, folder))) if f.endswith('.glb') and any(re.fullmatch(n, f[:-4]) for n in names)]
        lights = None
        if area in ('kingsway', 'akari'):
            q = quads[(quads[:, 0, 0] < 520) == (area == 'kingsway')]
            lights = text(q.reshape(-1, 9), (0.028, 0.004, 0.028, 0.01, 0.01, 0.01, 1, 1, 0.01))
        pack(area, files, lights)
    for src, dst, q in (('city/signs.png', 'signs.webp', 82), ('city/spill.png', 'spill.webp', 88), ('hills/signs.png', 'boards.webp', 86)):
        im = Image.open(os.path.join(GODOT, src)).convert('RGB')
        im.save(os.path.join(ASSETS, 'areas', dst), quality=q, method=6)
        print(dst, im.size, os.path.getsize(os.path.join(ASSETS, 'areas', dst)) >> 10, 'KB')


def bore():
    """Axis of the tunnel, from the lamps that hang along it: start, direction, length, height of the road."""
    data = json.load(open(os.path.join(GODOT, 'tools', 'hills', 'routes.json')))
    R = Relief(os.path.join(GODOT, 'world'))
    R.heal()
    road = shape.plan(R)['tunnel']
    a, t, long, floor = shape.bore(road)
    s = np.arange(-9, long + 9.01, 3)
    return [round(float(v), 3) for v in a], [round(float(v), 6) for v in t], round(long, 3), {'s0': -9, 'ds': 3, 'y': [round(float(v), 2) for v in floor(s)]}


if __name__ == '__main__':
    main()
