// v19: Northwood, a forest valley across the channel north of the docks.
//
// A bridge carries a new road from the north end of 18th Street over the channel into a flat
// valley cut out of the northern hills. The road loops round the valley through a forest of
// trees made in Blender (assets/northwood/build_northwood.py): firs, tall firs, oaks, beeches,
// autumn maples, bushes and boulders, with painted bark, leaf and needle textures. Leaves and
// needles are alpha-tested cards whose normals point out from the crown, so the canopy shades
// softly. Trees in one 160 m world cell are merged into one mesh per material and stream like
// the rest of the world; the Phone preset drops half of them.
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { NORTHWOOD } from './assets/northwood.data.js'
import { addSway } from './sway.js'
import { cellKey } from './graphics.js'

const { PI, abs, min, max, hypot, floor, cos, sin, sqrt, atan2 } = Math
const smooth01 = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x))

// The flat valley floor (physics and terrain) and the bridge over the channel.
export const NW = { x0: -200, x1: 200, z0: -640, z1: -400, floor: 0.06 }
export const BRIDGE = { x: 18, z0: -366, z1: -404, half: 5.2 }
const ROAD_HALF = 3.6

// How much the terrain is flattened to the valley floor: 1 inside, fading out over the slopes.
// South of the valley (the channel side) the land instead slopes down into the water: nwBank.
export function nwMask(x, z) {
  if (z > NW.z1) return 0
  const dx = max(NW.x0 - x, x - NW.x1, 0),
    dzN = max(NW.z0 - z, 0)
  return 1 - smooth01(hypot(dx, dzN) / 46)
}
export function nwBank(x, z, y) {
  if (z <= NW.z1 || x < NW.x0 - 46 || x > NW.x1 + 46) return y
  const k = 1 - smooth01(max(NW.x0 - x, x - NW.x1, 0) / 46)
  return y + (min(y, NW.floor - (z - NW.z1) * 0.55) - y) * k
}
// Forest-floor shading: the valley and the wooded slopes round it are darker and browner.
export function nwShade(x, z) {
  const dx = max(NW.x0 - x, x - NW.x1, 0),
    dz = max(NW.z0 - z, z - NW.z1, 0)
  return 1 - smooth01(hypot(dx, dz) / 75)
}

// ---------- The road: a spur from town over the bridge, then a loop round the valley ----------
const LOOP_C = { x: 18, z: -522, rx: 150, rz: 88 }
function loopPoint(a) {
  const k = 1 + 0.08 * sin(3 * a + 0.6),
    m = 1 + 0.1 * cos(2 * a)
  return [LOOP_C.x + LOOP_C.rx * cos(a) * k, LOOP_C.z + LOOP_C.rz * sin(a) * m]
}
function resample(pts, step) {
  const out = [pts[0]]
  let carry = 0
  for (let i = 1; i < pts.length; i++) {
    const [ax, az] = pts[i - 1],
      [bx, bz] = pts[i]
    const L = hypot(bx - ax, bz - az)
    let d = step - carry
    while (d <= L) {
      out.push([ax + ((bx - ax) * d) / L, az + ((bz - az) * d) / L])
      d += step
    }
    carry = L - (d - step)
  }
  return out
}
const LOOP = (() => {
  const raw = []
  // Start at the south point (a = PI/2, where the spur meets it) and go round.
  for (let i = 0; i <= 720; i++) raw.push(loopPoint(PI / 2 + (i / 720) * PI * 2))
  const r = resample(raw, 4)
  r[r.length - 1] = r[0].slice()
  return r
})()
const JOIN_Z = loopPoint(PI / 2)[1] + ROAD_HALF - 0.1
export const SPUR = resample(
  [
    [18, -276],
    [18, JOIN_Z],
  ],
  4,
)
export const ROAD_LINES = [SPUR, LOOP]

// Distance from (x, z) to the nearest road centre line.
export function roadDist(x, z) {
  let best = Infinity
  for (const line of ROAD_LINES)
    for (let i = 1; i < line.length; i++) {
      const [ax, az] = line[i - 1],
        [bx, bz] = line[i]
      const dx = bx - ax,
        dz = bz - az
      const t = max(0, min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)))
      best = min(best, hypot(x - ax - dx * t, z - az - dz * t))
    }
  return best
}
// Points for the AI road graph (police chases): every 20 m along each line.
export function graphLines() {
  return ROAD_LINES.map((l) => l.filter((_, i) => i % 5 === 0 || i === l.length - 1))
}

// ---------- v20: the zipline, from a tall tower in the west woods down to the south-east ----------
// a, b: tower centres; ya, yb: cable height above the floor at each end; sag at the middle.
export const ZIP = { a: [-170, -470], b: [146, -606], ya: 31.5, yb: 9.5, sag: 4, deck: 2.6 }
ZIP.len = hypot(ZIP.b[0] - ZIP.a[0], ZIP.b[1] - ZIP.a[1])
// The cable at u (0 at the top tower, 1 at the landing).
export function zipPoint(u, out = {}) {
  out.x = ZIP.a[0] + (ZIP.b[0] - ZIP.a[0]) * u
  out.z = ZIP.a[1] + (ZIP.b[1] - ZIP.a[1]) * u
  out.y = NW.floor + ZIP.ya + (ZIP.yb - ZIP.ya) * u - 4 * ZIP.sag * u * (1 - u)
  return out
}
// Slope of the cable (dy per metre along it) at u.
export const zipSlope = (u) => ((ZIP.yb - ZIP.ya) - 4 * ZIP.sag * (1 - 2 * u)) / ZIP.len
// Facing down the line, in the hero's convention (atan2(dx, dz)).
export const ZIP_YAW = atan2(ZIP.b[0] - ZIP.a[0], ZIP.b[1] - ZIP.a[1])
// Where you climb on, at the foot of the top tower on the valley side.
export const ZIP_BOARD = { x: ZIP.a[0] + 4.2, z: ZIP.a[1] }
function zipDist(x, z) {
  const [ax, az] = ZIP.a,
    dx = ZIP.b[0] - ax,
    dz = ZIP.b[1] - az
  const t = max(0, min(1, ((x - ax) * dx + (z - az) * dz) / (ZIP.len * ZIP.len)))
  return hypot(x - ax - dx * t, z - az - dz * t)
}
function zipTowers(B, solids) {
  const wood = 0x6b4a32,
    dark = 0x3e2c20,
    plank = 0x8a6a48
  for (const [[x, z], h] of [
    [ZIP.a, ZIP.ya - ZIP.deck],
    [ZIP.b, ZIP.yb - ZIP.deck],
  ]) {
    const y0 = NW.floor,
      top = y0 + h
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) B(x + sx * 2, y0 + h / 2, z + sz * 2, 0.4, h, 0.4, wood)
    // Cross braces every 4 m (flat bars round the four sides).
    for (let y = y0 + 3; y < top - 1; y += 4) {
      for (const s of [-1, 1]) {
        B(x, y, z + s * 2, 4.2, 0.18, 0.14, dark)
        B(x + s * 2, y, z, 0.14, 0.18, 4.2, dark)
      }
    }
    B(x, top, z, 5.6, 0.3, 5.6, plank)
    for (const s of [-1, 1]) {
      B(x, top + 0.6, z + s * 2.7, 5.6, 0.1, 0.1, dark)
      B(x + s * 2.7, top + 0.6, z, 0.1, 0.1, 5.6, dark)
    }
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) B(x + sx * 2.7, top + 0.35, z + sz * 2.7, 0.12, 0.7, 0.12, dark)
    // The anchor frame the cable hangs from, and a ladder on the valley side.
    B(x, top + ZIP.deck / 2 + 0.3, z, 0.25, ZIP.deck + 0.6, 0.25, dark)
    for (const s of [-1, 1]) B(x + 2.2 + 0.06, y0 + h / 2, z + s * 0.35, 0.08, h, 0.08, dark)
    for (let y = y0 + 0.4; y < top; y += 0.45) B(x + 2.26, y, z, 0.06, 0.05, 0.7, dark)
    solids.push([new T.Vector3(x, h / 2, z), 2.2, h / 2, 2.2, 0])
  }
}
function zipCable(scene) {
  const pts = []
  const o = {}
  for (let i = 0; i <= 60; i++) {
    zipPoint(i / 60, o)
    pts.push(new T.Vector3(o.x, o.y, o.z))
  }
  const cable = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 120, 0.035, 4), new T.MeshLambertMaterial({ color: 0x2a2c2e }))
  cable.matrixAutoUpdate = false
  scene.add(cable)
  // The trolley Nico hangs from: a pulley block and two straps.
  const trolley = new T.Group()
  const metal = new T.MeshLambertMaterial({ color: 0xc23b2a })
  const strap = new T.MeshLambertMaterial({ color: 0x1d1f22 })
  const block = new T.Mesh(new T.BoxGeometry(0.42, 0.2, 0.16), metal)
  block.position.y = -0.08
  trolley.add(block)
  for (const s of [-1, 1]) {
    const st = new T.Mesh(new T.BoxGeometry(0.04, 0.55, 0.04), strap)
    st.position.set(s * 0.1, -0.45, 0)
    st.rotation.z = s * 0.12
    trolley.add(st)
  }
  trolley.visible = false
  scene.add(trolley)
  return trolley
}

// ---------- Physics: the valley floor, the bridge deck, and walls round it all ----------
export function northwoodPhysics({ fixed, M, G }) {
  const top = 0.17
  fixed((NW.x0 + NW.x1) / 2, top - 1, (NW.z0 + NW.z1) / 2, (NW.x1 - NW.x0) / 2, 1, (NW.z1 - NW.z0) / 2, 0, M.ground, G.GROUND)
  // The bridge deck reaches back over the beach to the town's ground.
  const bz = (BRIDGE.z0 + BRIDGE.z1) / 2,
    bl = (BRIDGE.z0 - BRIDGE.z1) / 2
  fixed(BRIDGE.x, top - 0.5, bz, BRIDGE.half, 0.5, bl + 2, 0, M.ground, G.GROUND)
  // Parapets along the bridge.
  for (const s of [-1, 1]) fixed(BRIDGE.x + s * (BRIDGE.half - 0.2), 0.7, bz, 0.25, 0.7, bl)
  // Walls: the valley's sides, with a gap on the south side for the bridge.
  const wall = (x0, z0, x1, z1) =>
    fixed((x0 + x1) / 2, 9, (z0 + z1) / 2, abs(x1 - x0) / 2 + 1, 10, abs(z1 - z0) / 2 + 1)
  wall(NW.x0 - 1, NW.z0, NW.x0 - 1, NW.z1)
  // v21: the corner towards the East Hills is open for the mountain road.
  wall(NW.x1 + 1, NW.z0, NW.x1 + 1, NW.z1 - 14)
  wall(NW.x0, NW.z0 - 1, NW.x1, NW.z0 - 1)
  wall(NW.x0, NW.z1 + 1, BRIDGE.x - BRIDGE.half - 1, NW.z1 + 1)
  wall(BRIDGE.x + BRIDGE.half + 1, NW.z1 + 1, NW.x1 - 14, NW.z1 + 1)
  // The hills go on behind the valley, but only from here eastwards.
  fixed(95, 40, -728, 1, 60, 88)
}
// The town's north wall, with the gap the bridge leaves through.
export function townNorthWall(fixed) {
  const z = -374,
    a = BRIDGE.x - BRIDGE.half,
    b = BRIDGE.x + BRIDGE.half
  fixed((-270 + a) / 2, 10, z, (a + 270) / 2, 20, 2)
  // v21: at the corner it steps back a little, because the mountain road passes close by.
  fixed((b + 206) / 2, 10, z, (206 - b) / 2, 20, 2)
  fixed(206, 10, -369.5, 1, 20, 5.5)
  fixed(226, 10, -365, 20, 20, 1)
  // The beach either side of the bridge: walls along the deck so nobody walks into the channel.
  for (const s of [-1, 1]) fixed(BRIDGE.x + s * (BRIDGE.half + 0.3), 10, (BRIDGE.z0 + BRIDGE.z1) / 2, 0.3, 20, (BRIDGE.z0 - BRIDGE.z1) / 2)
}

// ---------- Geometry data from Blender ----------
const b64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)).buffer
const parts = new Map()
function part(name, which) {
  const key = name + '|' + which
  if (parts.has(key)) return parts.get(key)
  const rec = NORTHWOOD.trees[name][which]
  let g = null
  if (rec) {
    g = new T.BufferGeometry()
    const p = new Float32Array(b64(rec.p)),
      n8 = new Int8Array(b64(rec.n)),
      n = new Float32Array(n8.length)
    for (let i = 0; i < n8.length; i++) n[i] = n8[i] / 127
    // Blender is z-up; the game is y-up (x, y, z) -> (x, z, -y).
    for (let i = 0; i < p.length; i += 3) {
      const y = p[i + 1]
      p[i + 1] = p[i + 2]
      p[i + 2] = -y
      const ny = n[i + 1]
      n[i + 1] = n[i + 2]
      n[i + 2] = -ny
    }
    g.setAttribute('position', new T.BufferAttribute(p, 3))
    g.setAttribute('normal', new T.BufferAttribute(n, 3))
    g.setAttribute('uv', new T.BufferAttribute(new Float32Array(b64(rec.uv)), 2))
    g.setIndex(new T.BufferAttribute(new Uint16Array(b64(rec.i)), 1))
    g.computeBoundingBox()
  }
  parts.set(key, g)
  return g
}
function texture(name, opts = {}) {
  const tex = new T.Texture()
  const img = new Image()
  img.onload = () => {
    tex.image = img
    tex.needsUpdate = true
  }
  img.src = 'data:image/webp;base64,' + NORTHWOOD.textures[name]
  tex.colorSpace = T.SRGBColorSpace
  tex.anisotropy = 4
  if (opts.repeat) tex.wrapS = tex.wrapT = T.RepeatWrapping
  return tex
}
// Foliage cards are lit with their bent normals on both sides (no flip for back faces).
function foliage(map) {
  const m = new T.MeshLambertMaterial({ map, vertexColors: true, alphaTest: 0.42, side: T.DoubleSide })
  m.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace('normal *= faceDirection;', '')
  }
  m.customProgramCacheKey = () => 'nw-foliage'
  addSway(m, 0.05, 8)
  return m
}
let mats = null
export function materials() {
  if (mats) return mats
  const bark = new T.MeshLambertMaterial({ map: texture('bark', { repeat: true }), vertexColors: true })
  mats = {
    bark,
    leaf: foliage(texture('leaf')),
    autumn: foliage(texture('autumn')),
    needles: foliage(texture('needles')),
    rock: new T.MeshLambertMaterial({ color: 0x8a867e, vertexColors: true, flatShading: true }),
  }
  return mats
}

// Which kinds grow, how big, and which material their leaves use.
const KINDS = {
  fir: { scale: [0.8, 1.25], leaf: 'needles' },
  firTall: { scale: [0.85, 1.2], leaf: 'needles' },
  oak: { scale: [0.85, 1.25], leaf: 'leaf' },
  beech: { scale: [0.85, 1.2], leaf: 'leaf' },
  maple: { scale: [0.85, 1.2], leaf: 'autumn' },
  bush: { scale: [0.8, 1.5], leaf: 'leaf' },
  rock: { scale: [0.6, 2.2], leaf: null },
}
const MIX = [
  ['fir', 0.4],
  ['firTall', 0.22],
  ['oak', 0.13],
  ['beech', 0.13],
  ['maple', 0.12],
]

// Small deterministic random numbers.
function hash(i, salt) {
  let h = (i * 374761393 + salt * 668265263) | 0
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296
}

// ---------- Build: road (through town's face() batching), bridge, trees ----------
// ctx: { scene, face, road, plain, B, solids, ground(x, z) -> terrain height }
export function buildNorthwood({ scene, face, road, plain, B, solids, ground }) {
  // Road ribbon. Offsets use the average normal at each point so the edges don't overlap.
  for (const line of ROAD_LINES) {
    const n = line.length
    const nor = line.map((_, i) => {
      const a = line[max(0, i - 1)],
        b = line[min(n - 1, i + 1)]
      const dx = b[0] - a[0],
        dz = b[1] - a[1],
        l = hypot(dx, dz) || 1
      return [-dz / l, dx / l]
    })
    const at = (i, off, y) => [line[i][0] + nor[i][0] * off, y, line[i][1] + nor[i][1] * off]
    const strip = (i, l, r, y, c, m = plain, u = 1, v = 1) => face([at(i, l, y), at(i + 1, l, y), at(i + 1, r, y), at(i, r, y)], c, m, u, v)
    for (let i = 0; i + 1 < n; i++) {
      // Over the bridge the deck is the road; the parapet boxes are added below.
      strip(i, -ROAD_HALF, ROAD_HALF, 0.143, 0x747478, road, 4 / 7, (ROAD_HALF * 2) / 7)
      if (i % 2 === 0) strip(i, -0.075, 0.075, 0.157, 0xfff7d7)
      for (const s of [-1, 1]) strip(i, s * (ROAD_HALF - 0.4) - 0.08, s * (ROAD_HALF - 0.4) + 0.08, 0.159, 0xfff8e5)
      // A gravel shoulder off the valley floor's grass.
      const [x, z] = line[i]
      if (z < NW.z1 - 2) for (const s of [-1, 1]) strip(i, s * ROAD_HALF, s * (ROAD_HALF + 1.4), 0.13, 0x8d8575)
    }
  }
  // The bridge: deck slab, parapets, piers in the water, lamps on posts.
  const bz = (BRIDGE.z0 + BRIDGE.z1) / 2,
    bl = BRIDGE.z0 - BRIDGE.z1
  B(BRIDGE.x, -0.25, bz, BRIDGE.half * 2, 0.76, bl + 4, 0x9a968c)
  for (const s of [-1, 1]) {
    B(BRIDGE.x + s * (BRIDGE.half - 0.2), 0.55, bz, 0.4, 0.8, bl + 4, 0xb8b4a8)
    B(BRIDGE.x + s * (BRIDGE.half - 0.2), 0.98, bz, 0.55, 0.08, bl + 4, 0xd8d4c8)
  }
  for (let z = BRIDGE.z1 + 6; z < BRIDGE.z0 - 3; z += 10)
    for (const s of [-1, 1]) B(BRIDGE.x + s * 3.2, -3.5, z, 1.4, 6, 1.4, 0x7d7a72)

  zipTowers(B, solids)
  const trolley = zipCable(scene)
  // Trees: a jittered grid over the valley floor and up the surrounding slopes.
  const M = materials()
  const cells = new Map()
  const counts = {}
  const m4 = new T.Matrix4(),
    q = new T.Quaternion(),
    up = new T.Vector3(0, 1, 0),
    pos = new T.Vector3(),
    scl = new T.Vector3()
  function add(key, mat, g) {
    const k = key + '|' + mat
    if (!cells.has(k)) cells.set(k, [])
    cells.get(k).push(g)
  }
  function place(kind, i, x, z, { tint = 1, collide = false } = {}) {
    const K = KINDS[kind]
    const s = K.scale[0] + hash(i, 11) * (K.scale[1] - K.scale[0])
    const y = ground(x, z) - (kind === 'rock' ? 0.35 * s : 0.05)
    m4.compose(pos.set(x, y, z), q.setFromAxisAngle(up, hash(i, 12) * PI * 2), scl.set(s, s * (0.92 + hash(i, 13) * 0.16), s))
    const k = tint * (0.82 + hash(i, 14) * 0.32),
      warm = 0.95 + hash(i, 15) * 0.1
    // Half of everything is tier b, which the Phone preset leaves out.
    const tier = hash(i, 16) < 0.5 ? 'b' : 'a'
    const key = cellKey(x, z) + '|' + tier
    for (const which of ['bark', 'leaf']) {
      const src = part(kind, which)
      if (!src) continue
      const g = src.clone().applyMatrix4(m4)
      const bb = src.boundingBox,
        H = bb.max.z - bb.min.z || 1 // Blender z (height) before the swap is y now
      const ys = src.attributes.position,
        cnt = ys.count,
        c = new Float32Array(cnt * 3)
      for (let v = 0; v < cnt; v++) {
        const hn = (ys.getY(v) - bb.min.y) / ((bb.max.y - bb.min.y) || H)
        // Darker low down and inside the crown: light comes from the sky.
        const ao = which === 'leaf' && kind !== 'bush' ? 0.55 + 0.55 * smooth01(hn * 1.2) : which === 'bark' && kind !== 'rock' ? 0.75 + 0.3 * hn : 1
        c[v * 3] = k * warm * ao
        c[v * 3 + 1] = k * ao
        c[v * 3 + 2] = k * (2 - warm) * 0.95 * ao
      }
      g.setAttribute('color', new T.BufferAttribute(c, 3))
      add(key, which === 'bark' ? (kind === 'rock' ? 'rock' : 'bark') : K.leaf, g)
    }
    if (collide && kind !== 'bush') solids.push([new T.Vector3(x, 2, z), kind === 'rock' ? 0.9 * s : 0.32 * s, 2, kind === 'rock' ? 0.9 * s : 0.32 * s, 0])
    counts[kind] = (counts[kind] || 0) + 1
  }
  const pick = (r) => {
    let acc = 0
    for (const [k, w] of MIX) if (r < (acc += w)) return k
    return 'fir'
  }
  const clearing = (x, z) => sin(x * 0.021 + 1.3) * cos(z * 0.027 - 0.4) + sin(x * 0.051 + z * 0.043) * 0.5
  let i = 0
  const SPACE = 9.5
  for (let gx = NW.x0 - 70; gx <= NW.x1 + 70; gx += SPACE)
    for (let gz = NW.z0 - 70; gz <= NW.z1 + 6; gz += SPACE) {
      i++
      const x = gx + (hash(i, 1) - 0.5) * SPACE * 0.9,
        z = gz + (hash(i, 2) - 0.5) * SPACE * 0.9
      const inside = x > NW.x0 + 2 && x < NW.x1 - 2 && z > NW.z0 + 2 && z < NW.z1 - 4
      const y = ground(x, z)
      if (!inside) {
        // Slopes round the valley: only where the land is above the sea, and not on the beach.
        if (y < 1 || z > NW.z1 - 6) continue
        if (hash(i, 3) > 0.62) continue
      } else {
        const rd = roadDist(x, z)
        if (rd < ROAD_HALF + 3.2 + hash(i, 4) * 3) {
          // A bush or a rock now and then by the road.
          if (rd > ROAD_HALF + 2 && hash(i, 5) < 0.25) place(hash(i, 6) < 0.8 ? 'bush' : 'rock', i, x, z, { collide: true })
          continue
        }
        if (abs(x - BRIDGE.x) < 14 && z > NW.z1 - 24) continue
        // The zipline's corridor and the clearings round its towers.
        if (zipDist(x, z) < 6 + hash(i, 20) * 3) continue
        if (hypot(x - ZIP.a[0], z - ZIP.a[1]) < 10 || hypot(x - ZIP.b[0], z - ZIP.b[1]) < 9) continue
        if (clearing(x, z) > 0.95 && hash(i, 7) < 0.8) {
          if (hash(i, 8) < 0.3) place('bush', i, x, z)
          continue
        }
      }
      place(pick(hash(i, 9)), i, x, z, { collide: inside })
      // Undergrowth between the trees.
      if (hash(i, 10) < 0.45) place('bush', i + 50000, x + (hash(i, 17) - 0.5) * 6, z + (hash(i, 18) - 0.5) * 6)
      if (hash(i, 19) < 0.08) place('rock', i + 90000, x + 3, z - 2, { collide: inside })
    }

  // Merge each cell's pieces into one mesh per material.
  const out = [],
    tierB = []
  let tris = 0
  for (const [key, list] of cells) {
    const mat = key.split('|')[2]
    const geo = mergeGeometries(list)
    list.forEach((g) => g.dispose())
    geo.computeBoundingSphere()
    tris += geo.index.count / 3
    const mesh = new T.Mesh(geo, M[mat])
    mesh.castShadow = true
    mesh.receiveShadow = mat !== 'needles' && mat !== 'leaf' && mat !== 'autumn'
    mesh.matrixAutoUpdate = false
    scene.add(mesh)
    if (key.split('|')[1] === 'b') tierB.push(mesh)
    out.push([mesh, 'mid'])
  }
  function setDetail(preset) {
    const lite = preset === 'phone'
    for (const [mesh] of out) {
      const off = lite && tierB.includes(mesh)
      if (off && mesh.parent) scene.remove(mesh)
      else if (!off && !mesh.parent) scene.add(mesh)
    }
  }
  return { cells: out, counts, tris, materials: M, setDetail, trolley }
}
