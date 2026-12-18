// v18: Amberveld, a savanna island west of Pine Hollow, joined to the end of the Hollow's main
// road by a stone causeway. Wind-blown grass, umbrella acacias, baobabs, granite kopjes, termite
// mounds and a waterhole; the wildlife lives in wildlife.js. Ideas from the user's
// interactive_3d_savanna_grassland.html; everything here is rebuilt for this world.
//
// The playable ground is flat (top at 0.17, like the rest of the map); the island's shape, the
// shore, the hills on its west side and the waterhole are what the terrain mesh shows.
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { MAIN, MAIN_Z } from './hollow.js'
import { addSway } from './sway.js'
import { buildLighthouse, lighthousePhysics } from './lighthouse.js'
import { rallyCourse, buildRallyArch } from './rally.js'

const { sin, cos, abs, max, min, sqrt, hypot, atan2, floor, PI } = Math
export const SEA = -0.32
export const NAME = 'Amberveld'
export const ISLE = { x: -1560, z: -90, rx: 250, rz: 190 }
export const POND = { x: ISLE.x - 40, z: ISLE.z + 50, r: 26 }
// The causeway runs west from the end of the Hollow's main road onto the island.
export const CAUSEWAY = { x0: MAIN.x1, x1: -1318, z: MAIN_Z, half: 4.6 }
export const WALL_E = 0.97
// Granite kopjes: x, z (offsets from the island's centre), radius, height. The lion rests on the first.
const KOPJES = [
  [60, -80, 15, 9],
  [-120, -40, 12, 7],
  [50, 30, 10, 6],
  [-110, 40, 9, 5],
]
// The safari track: a loop round the island, and a spur to the causeway.
const LOOP = [
  [200, -5],
  [150, -90],
  [40, -132],
  [-80, -122],
  [-180, -62],
  [-205, 38],
  [-122, 112],
  [-10, 122],
  [92, 92],
  [172, 52],
]

const sat = (x) => max(0, min(1, x))
const smooth = (x) => sat(x) ** 2 * (3 - 2 * sat(x))
function hash(x, z) {
  const s = sin(x * 127.1 + z * 311.7) * 43758.5453
  return s - floor(s)
}
function noise(x, z) {
  const ix = floor(x),
    iz = floor(z),
    fx = x - ix,
    fz = z - iz
  const ux = fx * fx * (3 - 2 * fx),
    uz = fz * fz * (3 - 2 * fz)
  const a = hash(ix, iz),
    b = hash(ix + 1, iz),
    c = hash(ix, iz + 1),
    d = hash(ix + 1, iz + 1)
  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz
}
function fbm(x, z, n = 4) {
  let s = 0,
    a = 0.5,
    t = 0
  for (let i = 0; i < n; i++, a *= 0.5, x *= 2.03, z *= 2.03) {
    s += a * noise(x, z)
    t += a
  }
  return s / t
}
export function rng(seed) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const wob = (a) => 1 + 0.07 * sin(3 * a + 0.5) + 0.05 * sin(5 * a + 2) + 0.03 * sin(8 * a + 4)
// 0 at the island's centre, 1 at its shore.
export function isleE(x, z) {
  const dx = (x - ISLE.x) / ISLE.rx,
    dz = (z - ISLE.z) / ISLE.rz
  return hypot(dx, dz) / wob(atan2(dz, dx))
}
// The point of the island's ring at angle a, at e times the shore.
export function ringPoint(a, e) {
  const w = wob(a) * e
  return [ISLE.x + cos(a) * ISLE.rx * w, ISLE.z + sin(a) * ISLE.rz * w]
}
export function pondD(x, z) {
  const a = atan2(z - POND.z, x - POND.x)
  return hypot(x - POND.x, z - POND.z) / (1 + 0.08 * sin(3 * a + 1) + 0.05 * sin(5 * a))
}
const kopjeList = KOPJES.map(([dx, dz, r, h]) => ({ x: ISLE.x + dx, z: ISLE.z + dz, r, h }))
export const kopjes = () => kopjeList

// Ground height. deep: keep going down past -10 (only the sea's depth map wants that).
export function isleGround(x, z, deep = false) {
  const e = isleE(x, z)
  const n = fbm(x * 0.021, z * 0.021)
  let y = 0.12 + 0.05 * (n - 0.5)
  // The beach, then the shelf down into the sea.
  y -= smooth((e - 0.965) / 0.1) * 1.4 + max(0, e - 1.06) * 32
  // Hills along the west and north-west, outside the wall.
  const a = atan2(z - ISLE.z, x - ISLE.x)
  const west = smooth((-cos(a - 0.35) - 0.05) / 0.55)
  if (west > 0) {
    const ridge = smooth((e - 0.975) / 0.08) * (1 - smooth((e - 1.17) / 0.16))
    y += west * ridge * (5 + 30 * fbm(x * 0.012 + 7, z * 0.012) ** 1.4 + 6 * (noise(x * 0.06, z * 0.06) - 0.5))
  }
  // The waterhole: a muddy bank, then a bowl a few metres deep.
  const pd = pondD(x, z) / POND.r
  if (pd < 1.4) {
    const k = 1 - pd
    y -= 0.45 * smooth((k + 0.2) / 0.3) + 2.8 * smooth(k / 0.6)
  }
  // The causeway's stone embankment runs across the strait.
  if (x > CAUSEWAY.x1 - 20 && x < CAUSEWAY.x0 - 10) {
    const dz = abs(z - CAUSEWAY.z)
    if (dz < 16) y = max(y, 0.1 - max(0, dz - CAUSEWAY.half - 1) * 0.9)
  }
  return deep ? max(-40, y) : max(-10, y)
}

// ---------- Layout: where things stand (pure, used by physics and by the visuals) ----------
let lay = null
export function layout() {
  if (lay) return lay
  const r = rng(1808)
  // The track as a dense polyline (2 m steps): the loop, then the spur from the causeway.
  const cat = (p0, p1, p2, p3, t) => {
    const t2 = t * t,
      t3 = t2 * t
    return 0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3)
  }
  const loop = []
  const P = LOOP.map(([dx, dz]) => [ISLE.x + dx, ISLE.z + dz])
  for (let i = 0; i < P.length; i++) {
    const p0 = P[(i - 1 + P.length) % P.length],
      p1 = P[i],
      p2 = P[(i + 1) % P.length],
      p3 = P[(i + 2) % P.length]
    const len = hypot(p2[0] - p1[0], p2[1] - p1[1])
    const n = Math.ceil(len / 2)
    for (let k = 0; k < n; k++) {
      const t = k / n
      loop.push([cat(p0[0], p1[0], p2[0], p3[0], t), cat(p0[1], p1[1], p2[1], p3[1], t)])
    }
  }
  loop.push(loop[0])
  const spur = []
  const end = P[0]
  for (let x = CAUSEWAY.x1 + 4; x > end[0] + 1; x -= 2) {
    const t = (CAUSEWAY.x1 + 4 - x) / (CAUSEWAY.x1 + 4 - end[0])
    spur.push([x, CAUSEWAY.z + (end[1] - CAUSEWAY.z) * smooth(t)])
  }
  spur.push(end)
  const trackPts = [...loop, ...spur]
  const trackD = (x, z) => {
    let d = Infinity
    for (const [px, pz] of trackPts) {
      const q = (px - x) ** 2 + (pz - z) ** 2
      if (q < d) d = q
    }
    return sqrt(d)
  }
  // Kopje boulders: a low dome, then rounded blocks piled on it.
  const kops = kopjeList.map((k, ki) => {
    const stones = [{ x: k.x, z: k.z, y: -k.h * 0.15, rx: k.r, ry: k.h * 0.45, rz: k.r * 0.85, yaw: r() * PI, seed: ki * 10 }]
    const n = 4 + floor(r() * 3)
    for (let i = 0; i < n; i++) {
      const a = r() * PI * 2,
        d = k.r * (0.15 + r() * 0.55)
      const s = k.r * (0.22 + r() * 0.2)
      const yb = k.h * 0.3 * (1 - (d / k.r) ** 2) + s * 0.35
      stones.push({ x: k.x + cos(a) * d, z: k.z + sin(a) * d, y: yb, rx: s * 1.15, ry: s * 0.8, rz: s, yaw: r() * PI, seed: ki * 10 + i + 1 })
    }
    // A big boulder on top: the lion's seat.
    stones.push({ x: k.x + 1, z: k.z, y: k.h * 0.32 + k.r * 0.12, rx: k.r * 0.34, ry: k.r * 0.2, rz: k.r * 0.3, yaw: r() * PI, seed: ki * 10 + 9, top: true })
    return { ...k, stones }
  })
  const clearOfKopjes = (x, z, pad) => kopjeList.every((k) => hypot(x - k.x, z - k.z) > k.r + pad)
  const things = []
  // v20: the lighthouse stands on the south-east shore, facing the open sea.
  const [lx, lz] = ringPoint(1.15, 0.92)
  const lighthouse = { x: lx, z: lz, yaw: 1.15 }
  things.push({ x: lx, z: lz, r: 20 })
  const free = (x, z, pad) => things.every((t) => hypot(x - t.x, z - t.z) > t.r + pad)
  const okAt = (x, z, pad, e = 0.9) =>
    isleE(x, z) < e && pondD(x, z) > POND.r * 1.15 + pad && trackD(x, z) > 4 + pad && clearOfKopjes(x, z, pad + 2) && free(x, z, pad) && !(x > ISLE.x + 150 && abs(z - CAUSEWAY.z) < 12 + pad)
  // Baobabs: few, big, far apart. One stands by the track where the causeway arrives.
  const baobabs = [{ x: ISLE.x + 168, z: ISLE.z - 34, s: 1.15, yaw: 0.7, v: 0 }]
  things.push({ x: baobabs[0].x, z: baobabs[0].z, r: 6 })
  for (let i = 0; i < 400 && baobabs.length < 7; i++) {
    const x = ISLE.x + (r() * 2 - 1) * ISLE.rx,
      z = ISLE.z + (r() * 2 - 1) * ISLE.rz
    if (!okAt(x, z, 14, 0.82)) continue
    baobabs.push({ x, z, s: 0.8 + r() * 0.4, yaw: r() * PI * 2, v: baobabs.length % 2 })
    things.push({ x, z, r: 6 })
  }
  // Acacias: loose groves, thicker round the waterhole.
  const acacias = []
  for (let i = 0; i < 3000 && acacias.length < 46; i++) {
    let x, z
    if (i % 3 === 0) {
      const a = r() * PI * 2,
        d = POND.r * (1.5 + r() * 2.2)
      x = POND.x + cos(a) * d
      z = POND.z + sin(a) * d
    } else {
      x = ISLE.x + (r() * 2 - 1) * ISLE.rx
      z = ISLE.z + (r() * 2 - 1) * ISLE.rz
    }
    if (!okAt(x, z, 5)) continue
    acacias.push({ x, z, s: 0.75 + r() * 0.5, yaw: r() * PI * 2, v: floor(r() * 4) })
    things.push({ x, z, r: 3 })
    // A grove: one or two more close by.
    const extra = floor(r() * 3)
    for (let j = 0; j < extra; j++) {
      const a = r() * PI * 2,
        d = 9 + r() * 8
      const x2 = x + cos(a) * d,
        z2 = z + sin(a) * d
      if (!okAt(x2, z2, 3)) continue
      acacias.push({ x: x2, z: z2, s: 0.6 + r() * 0.45, yaw: r() * PI * 2, v: floor(r() * 4) })
      things.push({ x: x2, z: z2, r: 3 })
    }
  }
  const mounds = []
  for (let i = 0; i < 800 && mounds.length < 10; i++) {
    const x = ISLE.x + (r() * 2 - 1) * ISLE.rx,
      z = ISLE.z + (r() * 2 - 1) * ISLE.rz
    if (!okAt(x, z, 3)) continue
    mounds.push({ x, z, s: 0.7 + r() * 0.6, yaw: r() * PI * 2, seed: i })
    things.push({ x, z, r: 1.6 })
  }
  const bushes = []
  for (let i = 0; i < 3000 && bushes.length < 90; i++) {
    const x = ISLE.x + (r() * 2 - 1) * ISLE.rx,
      z = ISLE.z + (r() * 2 - 1) * ISLE.rz
    if (!okAt(x, z, 0.5, 0.93)) continue
    bushes.push({ x, z, s: 0.6 + r() * 0.8, yaw: r() * PI * 2, v: floor(r() * 3) })
    things.push({ x, z, r: 1 })
  }
  lay = { loop, spur, trackPts, trackD, lighthouse, kops, baobabs, acacias, mounds, bushes, clearOfKopjes }
  return lay
}

// ---------- Physics ----------
// Flat ground over the island inside the wall, the causeway's deck and parapets, a wall round the
// island and round the waterhole, and colliders for trunks, boulders and mounds.
export function savannaPhysics({ fixed, M, G }) {
  const C = CAUSEWAY
  // The causeway deck, from inside Pine Hollow's floor to inside the island's.
  fixed((C.x0 - 40 + C.x1 - 6) / 2, -0.83, C.z, (C.x0 - 40 - (C.x1 - 6)) / 2, 1, C.half + 0.4, 0, M.ground, G.GROUND)
  // Parapets (the visible ones are low; the colliders stand tall so nothing goes over).
  for (const s of [-1, 1]) fixed((-1142 + C.x1 + 4) / 2, 1.5, C.z + s * (C.half + 0.2), (-1142 - (C.x1 + 4)) / 2, 2.5, 0.25)
  // Island floor: strips 4 m wide, from the wall's north side to its south side.
  for (let x = ISLE.x - ISLE.rx * 1.2; x < ISLE.x + ISLE.rx * 1.2; x += 4) {
    let z0 = null,
      z1 = null
    for (let z = ISLE.z - ISLE.rz * 1.25; z <= ISLE.z + ISLE.rz * 1.25; z += 1) {
      if (min(isleE(x, z), isleE(x + 4, z)) < WALL_E + 0.03) {
        if (z0 === null) z0 = z
        z1 = z
      }
    }
    if (z0 !== null) fixed(x + 2, -0.83, (z0 + z1) / 2, 2, 1, (z1 - z0) / 2 + 1, 0, M.ground, G.GROUND)
  }
  // The island's wall, with a gap for the causeway.
  const gap = (x, z) => x > ISLE.x && abs(z - C.z) < C.half + 0.3
  ringWall(fixed, (a) => ringPoint(a, WALL_E), 220, gap, C.z, C.half + 0.3)
  // The waterhole: a low wall a little way up its muddy bank.
  {
    const N = 40
    for (let i = 0; i < N; i++) {
      const a0 = (i / N) * PI * 2,
        a1 = ((i + 1) / N) * PI * 2
      const p = (a) => {
        const k = 1 + 0.08 * sin(3 * a + 1) + 0.05 * sin(5 * a)
        return [POND.x + cos(a) * POND.r * 1.12 * k, POND.z + sin(a) * POND.r * 1.12 * k]
      }
      seg(fixed, p(a0), p(a1), 1.2)
    }
  }
  const L = layout()
  for (const k of L.kops)
    for (const s of k.stones) {
      const top = s.y + s.ry
      if (top < 0.4) continue
      const h = (top + 0.2) / 2
      fixed(s.x, h - 0.2, s.z, s.rx * 0.72, h, s.rz * 0.72, s.yaw)
    }
  for (const t of L.acacias) fixed(t.x, 1.5, t.z, 0.22 * t.s, 1.5, 0.22 * t.s)
  for (const t of L.baobabs) fixed(t.x, 3, t.z, 1.7 * t.s, 3, 1.7 * t.s, t.yaw)
  for (const m of L.mounds) fixed(m.x, 1, m.z, 0.7 * m.s, 1, 0.7 * m.s, m.yaw)
  lighthousePhysics(fixed, L.lighthouse)
}
function seg(fixed, [x0, z0], [x1, z1], hy = 12) {
  const len = hypot(x1 - x0, z1 - z0)
  if (len < 0.05) return
  fixed((x0 + x1) / 2, hy / 2, (z0 + z1) / 2, len / 2 + 0.4, hy, 0.6, atan2(-(z1 - z0), x1 - x0))
}
// A wall along a closed ring (point(a), a in 0..2pi) in n pieces, leaving out the part where
// gap(x, z) holds. Where it stops, a short wall runs to the gap's edge (z = gz +- half).
export function ringWall(fixed, point, n, gap, gz, half, drop = () => false) {
  const pts = []
  for (let i = 0; i <= n; i++) pts.push(point((i / n) * PI * 2))
  for (let i = 0; i < n; i++) {
    const a = pts[i],
      b = pts[i + 1]
    if (drop(a[0], a[1]) || drop(b[0], b[1])) continue
    const ga = gap(a[0], a[1]),
      gb = gap(b[0], b[1])
    if (ga && gb) continue
    if (!ga && !gb) {
      seg(fixed, a, b)
      continue
    }
    // One end is in the gap: wall from the other end to the gap's edge.
    const out = ga ? b : a
    const edge = [ga ? a[0] : b[0], gz + Math.sign(out[1] - gz) * half]
    seg(fixed, out, edge)
  }
}

// ---------- Visuals ----------
function canvas(w, h, draw) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  draw(c.getContext('2d'), w, h)
  return c
}
// Grass-and-earth detail for the ground: fine streaks and specks, tiled.
function groundTexture() {
  const c = canvas(256, 256, (g, w, h) => {
    const img = g.createImageData(w, h)
    for (let j = 0; j < h; j++)
      for (let i = 0; i < w; i++) {
        const n = fbm(i / 9, j / 9, 3) * 0.6 + hash(i, j) * 0.4
        const streak = sin(i * 0.9 + fbm(i / 20, j / 3, 2) * 9) * 0.5 + 0.5
        const v = 0.74 + n * 0.36 + streak * 0.08
        const k = (j * w + i) * 4
        img.data[k] = img.data[k + 1] = img.data[k + 2] = Math.min(255, v * 200)
        img.data[k + 3] = 255
      }
    g.putImageData(img, 0, 0)
  })
  const t = new T.CanvasTexture(c)
  t.wrapS = t.wrapT = T.RepeatWrapping
  t.colorSpace = T.SRGBColorSpace
  t.anisotropy = 4
  return t
}
const COL = {
  gold: new T.Color(0xc9a35c),
  straw: new T.Color(0xd8bd7a),
  green: new T.Color(0x8d9449),
  earth: new T.Color(0xa0714a),
  mud: new T.Color(0x5e4a36),
  sand: new T.Color(0xd9c49a),
  rock: new T.Color(0x9d8f80),
  scrub: new T.Color(0x8c8550),
}
export function groundColor(x, z, y, up, out) {
  const e = isleE(x, z)
  const n = fbm(x * 0.03, z * 0.03, 3),
    m = noise(x * 0.11, z * 0.11)
  out.copy(COL.gold).lerp(COL.straw, smooth((n - 0.35) * 2.4))
  // Greener round the waterhole.
  const pd = pondD(x, z) / POND.r
  out.lerp(COL.green, smooth((2.6 - pd) / 1.4) * 0.75)
  // Bare red earth in patches.
  out.lerp(COL.earth, smooth((m - 0.72) * 6) * 0.6)
  // Mud at the water's edge.
  out.lerp(COL.mud, smooth((1.12 - pd) / 0.18))
  // Sand on the beach, rock and scrub on the hills.
  const beach = smooth((e - 0.97) / 0.03) * (1 - smooth((y - 1.2) / 1.5))
  out.lerp(COL.sand, beach)
  if (y > 1.2) out.lerp(COL.scrub, smooth((y - 1.2) / 3)).lerp(COL.rock, smooth((0.75 - up) * 4 + (y - 22) * 0.04))
  out.multiplyScalar(0.92 + 0.16 * hash(floor(x * 0.7), floor(z * 0.7)))
  return out
}

export const BOX = { x0: -1860, x1: -1181, z0: -330, z1: 150 }
function buildTerrain(scene, tileGeometry, terrainTiles, FOG, terrainFog) {
  const spacing = 2.5
  const nx = Math.ceil((BOX.x1 - BOX.x0) / spacing),
    nz = Math.ceil((BOX.z1 - BOX.z0) / spacing)
  const geo = new T.PlaneGeometry(BOX.x1 - BOX.x0, BOX.z1 - BOX.z0, nx, nz)
    .rotateX(-PI / 2)
    .translate((BOX.x0 + BOX.x1) / 2, 0, (BOX.z0 + BOX.z1) / 2)
  const pos = geo.attributes.position
  for (let i = 0; i < pos.count; i++) pos.setY(i, isleGround(pos.getX(i), pos.getZ(i)))
  geo.computeVertexNormals()
  const col = new Float32Array(pos.count * 3),
    c = new T.Color(),
    nrm = geo.attributes.normal
  for (let i = 0; i < pos.count; i++) {
    groundColor(pos.getX(i), pos.getZ(i), pos.getY(i), nrm.getY(i), c)
    col.set([c.r, c.g, c.b], i * 3)
  }
  geo.setAttribute('color', new T.BufferAttribute(col, 3))
  const uv = geo.attributes.uv
  for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / 9, pos.getZ(i) / 9)
  const mat = new T.MeshLambertMaterial({ vertexColors: true, map: groundTexture() })
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.terrainFog = terrainFog
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <fog_pars_fragment>', '#include <fog_pars_fragment>\nuniform float terrainFog;')
      .replace('#include <fog_fragment>', FOG)
  }
  mat.customProgramCacheKey = () => 'savanna-ground'
  const TILE = 32
  for (let j0 = 0; j0 < nz; j0 += TILE)
    for (let i0 = 0; i0 < nx; i0 += TILE) {
      const i1 = min(nx, i0 + TILE),
        j1 = min(nz, j0 + TILE)
      const fine = new T.Mesh(tileGeometry(geo, nx, i0, i1, j0, j1, 1), mat),
        coarse = new T.Mesh(tileGeometry(geo, nx, i0, i1, j0, j1, 4), mat)
      fine.receiveShadow = coarse.receiveShadow = true
      scene.add(fine, coarse)
      terrainTiles.push([fine, coarse])
    }
  geo.dispose()
  return mat
}

// A tapered limb between two points (open cylinder), with its colour.
const UP = new T.Vector3(0, 1, 0)
function limb(a, b, r0, r1, color, sides = 7) {
  const d = new T.Vector3().subVectors(b, a)
  const len = d.length()
  const g = new T.CylinderGeometry(r1, r0, len, sides, 1, true)
  g.translate(0, len / 2, 0)
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(UP, d.normalize()))
  g.translate(a.x, a.y, a.z)
  return paint(g, color)
}
// Vertex colours: a base colour, darker underneath (cheap ambient occlusion) and lower down.
function paint(g, color, { under = 0.6, low = null, jitter = 0 } = {}) {
  g = g.index ? g.toNonIndexed() : g
  if (g.attributes.uv) g.deleteAttribute('uv')
  g.computeVertexNormals()
  const n = g.attributes.normal,
    p = g.attributes.position,
    c = new Float32Array(p.count * 3),
    base = new T.Color(color),
    k = new T.Color()
  for (let i = 0; i < p.count; i++) {
    const s = (under + (1 - under) * (0.5 + 0.5 * n.getY(i))) * (low ? low(p.getY(i)) : 1) * (1 + (hash(i, 3.1) - 0.5) * jitter)
    k.copy(base).multiplyScalar(s)
    c.set([k.r, k.g, k.b], i * 3)
  }
  g.setAttribute('color', new T.BufferAttribute(c, 3))
  return g
}
// A lumpy blob: a subdivided icosahedron pushed about by noise.
function blob(rx, ry, rz, seedN, detail = 1, rough = 0.22) {
  const g = new T.IcosahedronGeometry(1, detail)
  const p = g.attributes.position,
    v = new T.Vector3()
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i)
    const k = 1 + rough * (noise(v.x * 1.7 + seedN * 3.1, v.z * 1.7 + v.y * 1.3 + seedN) - 0.5) * 2
    p.setXYZ(i, v.x * rx * k, v.y * ry * k, v.z * rz * k)
  }
  return g
}

// Umbrella thorn: a leaning trunk forks into three or four limbs that hold up a flat crown of
// leaf pads; the pads are light on top and dark underneath.
function acaciaGeometry(seedN) {
  const r = rng(500 + seedN)
  const bark = 0x5b4a3d,
    parts = []
  const lean = new T.Vector3((r() - 0.5) * 0.9, 0, (r() - 0.5) * 0.9)
  const fork = new T.Vector3(lean.x, 2.2 + r() * 0.9, lean.z)
  parts.push(limb(new T.Vector3(0, -0.3, 0), fork, 0.3, 0.2, bark, 8))
  const top = 5.4 + r() * 1.3,
    n = 3 + floor(r() * 2)
  const ends = []
  for (let i = 0; i < n; i++) {
    const a = (i / n) * PI * 2 + r() * 0.8,
      out = 2 + r() * 1.8
    const mid = fork.clone().add(new T.Vector3(cos(a) * out * 0.45, (top - fork.y) * 0.55, sin(a) * out * 0.45))
    const end = fork.clone().add(new T.Vector3(cos(a) * out, top - fork.y - 0.3 + r() * 0.5, sin(a) * out))
    parts.push(limb(fork, mid, 0.17, 0.12, bark), limb(mid, end, 0.12, 0.06, bark, 6))
    // Twigs fanning out under the crown.
    for (let j = 0; j < 2; j++) {
      const b = a + (j ? 0.7 : -0.7) * (0.5 + r()),
        len = 1.2 + r() * 1.3
      parts.push(limb(mid, mid.clone().add(new T.Vector3(cos(b) * len, 1 + r() * 0.6, sin(b) * len)), 0.07, 0.035, bark, 5))
    }
    ends.push(end)
  }
  // The crown: overlapping flat pads round the limb ends, and a few above and between them.
  const leaf = new T.Color(0x667a33)
  const pads = []
  for (const e of ends) for (let k = 0; k < 3; k++) pads.push([e.x + (r() - 0.5) * 2.6, e.y + 0.1 + r() * 0.5, e.z + (r() - 0.5) * 2.6, 1.6 + r() * 1.1])
  for (let k = 0; k < 4; k++) {
    const a = r() * PI * 2,
      d = r() * 2.2
    pads.push([fork.x + cos(a) * d, top + 0.3 + r() * 0.4, fork.z + sin(a) * d, 1.8 + r() * 0.9])
  }
  pads.forEach(([x, y, z, s], i) => {
    const g = blob(s, s * 0.26, s * (0.8 + r() * 0.3), seedN * 13 + i, 1, 0.3)
    g.rotateY(r() * PI)
    g.translate(x, y, z)
    const tone = leaf.clone().multiplyScalar(0.85 + r() * 0.3)
    tone.offsetHSL((r() - 0.5) * 0.03, 0, 0)
    parts.push(paint(g, tone, { under: 0.38, jitter: 0.18 }))
  })
  return merge(parts)
}
// Baobab: a fat, fluted bottle of a trunk with a crown of stubby crooked limbs.
function baobabGeometry(seedN) {
  const r = rng(900 + seedN)
  const prof = [
    [1.9, -0.5],
    [2.15, 0.4],
    [2.2, 1.6],
    [2.05, 3.4],
    [1.75, 5.2],
    [1.3, 6.8],
    [1.0, 7.6],
    [0.75, 8.1],
  ]
  const pts = prof.map(([rad, y]) => new T.Vector2(rad * (0.9 + r() * 0.2), y))
  const trunk = new T.LatheGeometry(pts, 28)
  const p = trunk.attributes.position
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i)
    const a = atan2(z, x)
    const k = 1 + 0.07 * sin(a * 9 + y * 0.25) + 0.04 * sin(a * 17 - y * 0.4) + 0.05 * (noise(a * 2 + seedN, y * 0.4) - 0.5)
    p.setXYZ(i, x * k, y, z * k)
  }
  const bark = 0x9a8578
  const parts = [paint(trunk, bark, { under: 0.75, low: (y) => 0.7 + 0.3 * smooth((y + 0.5) / 3) })]
  const n = 6 + floor(r() * 3),
    tips = []
  for (let i = 0; i < n; i++) {
    const a = (i / n) * PI * 2 + r() * 0.5
    const s = new T.Vector3(cos(a) * 0.55, 7.7 + r() * 0.3, sin(a) * 0.55)
    const m = s.clone().add(new T.Vector3(cos(a) * (1 + r()), 0.8 + r() * 0.8, sin(a) * (1 + r())))
    const b = a + (r() - 0.5) * 0.9
    const e = m.clone().add(new T.Vector3(cos(b) * (0.9 + r()), 0.6 + r() * 1.1, sin(b) * (0.9 + r())))
    parts.push(limb(s, m, 0.42, 0.26, bark, 7), limb(m, e, 0.26, 0.1, bark, 6))
    tips.push(e)
    if (r() < 0.6) {
      const f = m.clone().add(new T.Vector3(cos(b + 1) * 0.9, 1 + r(), sin(b + 1) * 0.9))
      parts.push(limb(m, f, 0.14, 0.06, bark, 5))
      tips.push(f)
    }
  }
  // Sparse leaves: the dry season.
  tips.forEach((t, i) => {
    const g = blob(0.9, 0.5, 0.9, seedN * 7 + i, 1, 0.35)
    g.translate(t.x, t.y + 0.2, t.z)
    parts.push(paint(g, 0x6b7a38, { under: 0.45, jitter: 0.2 }))
  })
  return merge(parts)
}
function bushGeometry(seedN) {
  const r = rng(1300 + seedN),
    parts = []
  const n = 3 + floor(r() * 3)
  for (let i = 0; i < n; i++) {
    const a = r() * PI * 2,
      d = r() * 0.7,
      s = 0.55 + r() * 0.45
    const g = blob(s, s * 0.75, s, seedN * 5 + i, 1, 0.35)
    g.translate(cos(a) * d, s * 0.55, sin(a) * d)
    parts.push(paint(g, i % 2 ? 0x5d6a30 : 0x6c6c34, { under: 0.4, jitter: 0.25 }))
  }
  return merge(parts)
}
// A termite mound: a lumpy clay cone with a couple of chimneys.
function moundGeometry(seedN) {
  const r = rng(1700 + seedN),
    parts = []
  const spire = (h, rad, ox, oz) => {
    const pts = []
    for (let i = 0; i <= 10; i++) {
      const t = i / 10
      pts.push(new T.Vector2(max(0.04, rad * (1 - t) ** 0.8 * (1 + 0.12 * sin(t * 13 + ox))), t * h))
    }
    const g = new T.LatheGeometry(pts, 12)
    const p = g.attributes.position
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        y = p.getY(i),
        z = p.getZ(i)
      const k = 1 + 0.25 * (noise(atan2(z, x) * 2 + seedN, y * 1.4) - 0.5)
      p.setXYZ(i, x * k + ox, y - 0.1, z * k + oz)
    }
    return paint(g, 0xa4603f, { under: 0.7, low: (y) => 0.8 + 0.2 * smooth(y / 2), jitter: 0.12 })
  }
  parts.push(spire(1.6 + r() * 0.9, 1.0, 0, 0))
  const k = 1 + floor(r() * 2)
  for (let i = 0; i < k; i++) {
    const a = r() * PI * 2
    parts.push(spire(0.9 + r() * 1.1, 0.45 + r() * 0.2, cos(a) * 0.45, sin(a) * 0.45))
  }
  return merge(parts)
}
function merge(parts) {
  const g = mergeGeometries(parts.map((p) => (p.index ? p.toNonIndexed() : p)))
  parts.forEach((p) => p.dispose())
  g.computeBoundingSphere()
  return g
}
// Granite: grey-pink, with darker streaks and rusty lichen.
function kopjeGeometry(k) {
  const parts = []
  for (const s of k.stones) {
    const g = blob(1, 1, 1, s.seed + 0.37, s.rx > 6 ? 4 : 3, 0.18)
    const p = g.attributes.position
    for (let i = 0; i < p.count; i++) if (p.getY(i) < -0.55) p.setY(i, -0.55 - (p.getY(i) + 0.55) * 0.2)
    g.scale(s.rx, s.ry, s.rz)
    g.rotateY(s.yaw)
    g.translate(s.x, s.y, s.z)
    parts.push(g.index ? g.toNonIndexed() : g)
  }
  const g = mergeGeometries(parts)
  g.computeVertexNormals()
  const p = g.attributes.position,
    n = g.attributes.normal,
    c = new Float32Array(p.count * 3),
    base = new T.Color(0xc2b2a2),
    lichen = new T.Color(0xb48a4a),
    dark = new T.Color(0x5d554f),
    col = new T.Color()
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i)
    col.copy(base).lerp(dark, smooth((noise(x * 0.9 + y * 0.6, z * 0.9) - 0.6) * 4) * 0.5)
    col.lerp(lichen, smooth((noise(x * 0.5 + 9, z * 0.5 - y * 0.3) - 0.62) * 5) * 0.55 * (0.5 + 0.5 * n.getY(i)))
    col.multiplyScalar((0.72 + 0.28 * (0.5 + 0.5 * n.getY(i))) * (0.82 + 0.18 * smooth((y + 0.2) / 2)))
    c.set([col.r, col.g, col.b], i * 3)
  }
  g.setAttribute('color', new T.BufferAttribute(c, 3))
  parts.forEach((q) => q.dispose())
  return g
}

// A soft dark disc under trees and animals.
export function shadowTexture() {
  const c = canvas(64, 64, (g) => {
    const grad = g.createRadialGradient(32, 32, 2, 32, 32, 31)
    grad.addColorStop(0, 'rgba(0,0,0,0.55)')
    grad.addColorStop(0.6, 'rgba(0,0,0,0.3)')
    grad.addColorStop(1, 'rgba(0,0,0,0)')
    g.fillStyle = grad
    g.fillRect(0, 0, 64, 64)
  })
  return new T.CanvasTexture(c)
}
export function shadowMaterial() {
  return new T.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })
}

// The causeway: a gravel deck on a stone embankment, with low parapets of stone blocks.
function causewayGeometry() {
  const C = CAUSEWAY,
    parts = []
  const x0 = C.x0 + 2,
    x1 = C.x1 - 4,
    len = x0 - x1
  const deck = new T.BoxGeometry(len, 0.3, C.half * 2, Math.ceil(len / 4), 1, 1)
  deck.translate((x0 + x1) / 2, 0.02, C.z)
  parts.push(paint(deck, 0x9a917f, { under: 0.8, jitter: 0.06 }))
  // Wheel ruts.
  for (const s of [-1.1, 1.1]) {
    const rut = new T.BoxGeometry(len, 0.02, 0.7)
    rut.translate((x0 + x1) / 2, 0.175, C.z + s)
    parts.push(paint(rut, 0x7e7464, { under: 1 }))
  }
  // Embankment: big rounded stones down each side into the water, over the strait.
  const r = rng(4242)
  for (let x = -1140; x > C.x1 - 6; x -= 2.2) {
    for (const s of [-1, 1]) {
      for (let k = 0; k < 2; k++) {
        const sz = 1 + r() * 0.8
        const g = blob(sz * 1.2, sz * 0.8, sz, x * 0.1 + s + k, 1, 0.25)
        g.translate(x + (r() - 0.5) * 1.5, -0.4 - k * 1.1 + r() * 0.3, C.z + s * (C.half + 0.9 + k * 1.6 + r() * 0.5))
        parts.push(paint(g, 0x7f776d, { under: 0.55, jitter: 0.25 }))
      }
    }
  }
  // Parapets: rows of dressed stone blocks with gaps.
  for (let x = -1142; x > C.x1 + 3; x -= 2.6) {
    for (const s of [-1, 1]) {
      const b = new T.BoxGeometry(2.3, 0.55 + r() * 0.1, 0.45)
      b.translate(x - 1.15, 0.45, C.z + s * (C.half + 0.2))
      parts.push(paint(b, 0xb3a690, { under: 0.7, jitter: 0.12 }))
    }
  }
  // Two stone gate piers at the island end, with a timber name board between them.
  for (const s of [-1, 1]) {
    const pier = new T.BoxGeometry(1.1, 3.2, 1.1)
    pier.translate(C.x1 + 2, 1.6, C.z + s * (C.half + 0.6))
    parts.push(paint(pier, 0xa89a84, { under: 0.7 }))
  }
  const board = new T.BoxGeometry(0.25, 0.9, C.half * 2 + 1.2)
  board.translate(C.x1 + 2, 3.5, C.z)
  parts.push(paint(board, 0x6d4c32, { under: 0.8 }))
  return merge(parts)
}
// The name on the board, both faces.
function gateSign() {
  const c = canvas(512, 96, (g, w, h) => {
    g.fillStyle = '#6d4c32'
    g.fillRect(0, 0, w, h)
    g.font = 'bold 58px Georgia, serif'
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.fillStyle = '#f3dfb3'
    g.fillText(NAME.toUpperCase(), w / 2, h / 2 + 3)
  })
  const tex = new T.CanvasTexture(c)
  tex.colorSpace = T.SRGBColorSpace
  const mat = new T.MeshLambertMaterial({ map: tex })
  const group = new T.Group()
  for (const s of [-1, 1]) {
    const m = new T.Mesh(new T.PlaneGeometry(CAUSEWAY.half * 2 + 0.6, 0.75), mat)
    m.position.set(CAUSEWAY.x1 + 2 + s * 0.14, 3.5, CAUSEWAY.z)
    m.rotation.y = s * PI * 0.5
    group.add(m)
  }
  return group
}
// The track: a dusty ribbon with two worn ruts.
function trackGeometry(lines) {
  const pos = [],
    col = [],
    idx = []
  const dirt = new T.Color(0xa77f57),
    rut = new T.Color(0x8b6646),
    edge = new T.Color(0xb89a68)
  // Across the track: edge, rut, crown, rut, edge.
  const across = [
    [-2.4, edge, 0.01],
    [-1.6, dirt, 0.03],
    [-1.1, rut, 0.02],
    [-0.4, dirt, 0.04],
    [0.4, dirt, 0.04],
    [1.1, rut, 0.02],
    [1.6, dirt, 0.03],
    [2.4, edge, 0.01],
  ]
  for (const pts of lines) {
    const base = pos.length / 3
    for (let i = 0; i < pts.length; i++) {
      const a = pts[max(0, i - 1)],
        b = pts[min(pts.length - 1, i + 1)]
      let dx = b[0] - a[0],
        dz = b[1] - a[1]
      const l = hypot(dx, dz) || 1
      const nx = -dz / l,
        nz = dx / l
      for (const [o, c, lift] of across) {
        const x = pts[i][0] + nx * o,
          z = pts[i][1] + nz * o
        pos.push(x, max(isleGround(x, z), 0.1) + lift + 0.03, z)
        const k = 0.9 + 0.2 * hash(i, o)
        col.push(c.r * k, c.g * k, c.b * k)
      }
    }
    const w = across.length
    for (let i = 0; i < pts.length - 1; i++)
      for (let j = 0; j < w - 1; j++) {
        const a = base + i * w + j,
          b = a + w
        idx.push(a, a + 1, b, a + 1, b + 1, b)
      }
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  g.setAttribute('color', new T.Float32BufferAttribute(col, 3))
  g.setIndex(idx)
  g.computeVertexNormals()
  g.computeBoundingSphere()
  return g
}

// ---------- Grass ----------
// One camera-following field of grass tufts. Each tuft has a fixed spot on a lattice that repeats
// every S metres, so tufts stay put on the ground as the camera moves. A small map of the island
// says how high the ground is and how thick and how dry the grass is; the blades bend in the wind.
// Two fields per preset: a small dense one round the camera and a wide thin one.
const GRASS = {
  high: [
    [56, 26000],
    [170, 20000],
  ],
  balanced: [
    [46, 15000],
    [130, 11000],
  ],
  phone: [
    [32, 5000],
    [84, 3200],
  ],
}
const MAP = { x0: BOX.x0, z0: BOX.z0, cell: 2.5 }
function grassMap(L) {
  const nx = Math.ceil((BOX.x1 - BOX.x0) / MAP.cell),
    nz = Math.ceil((BOX.z1 - BOX.z0) / MAP.cell)
  const data = new Uint8Array(nx * nz * 4)
  // Track distance: a coarse grid of the nearest track point, so this stays fast.
  for (let j = 0; j < nz; j++)
    for (let i = 0; i < nx; i++) {
      const x = MAP.x0 + (i + 0.5) * MAP.cell,
        z = MAP.z0 + (j + 0.5) * MAP.cell
      const y = isleGround(x, z),
        e = isleE(x, z)
      let d = 0
      if (e < 1.02 && y > -0.1 && y < 1.5) {
        d = 1 - smooth((e - 0.95) / 0.05)
        const pd = pondD(x, z) / POND.r
        d *= smooth((pd - 1.12) / 0.18)
        for (const k of L.kops) d *= smooth((hypot(x - k.x, z - k.z) - k.r * 0.9) / 3)
        if (x > CAUSEWAY.x1 - 4 && abs(z - CAUSEWAY.z) < CAUSEWAY.half + 1) d = 0
        d *= 0.55 + 0.45 * smooth((fbm(x * 0.04 + 3, z * 0.04) - 0.3) * 3)
      }
      const dry = smooth((pondD(x, z) / POND.r - 1.4) / 2.5) * (0.6 + 0.4 * fbm(x * 0.02, z * 0.02 + 5, 3))
      const k = (j * nx + i) * 4
      data[k] = Math.round(sat((y + 1) / 2) * 255)
      data[k + 1] = Math.round(d * 255)
      data[k + 2] = Math.round(dry * 255)
      data[k + 3] = 255
    }
  // Clear the track (slower to do per cell above).
  for (const [px, pz] of L.trackPts) {
    const ci = floor((px - MAP.x0) / MAP.cell),
      cj = floor((pz - MAP.z0) / MAP.cell)
    for (let j = cj - 2; j <= cj + 2; j++)
      for (let i = ci - 2; i <= ci + 2; i++) {
        if (i < 0 || j < 0 || i >= nx || j >= nz) continue
        const x = MAP.x0 + (i + 0.5) * MAP.cell,
          z = MAP.z0 + (j + 0.5) * MAP.cell
        const dd = hypot(x - px, z - pz)
        const k = (j * nx + i) * 4 + 1
        data[k] = Math.min(data[k], Math.round(255 * smooth((dd - 2.2) / 2.5)))
      }
  }
  const tex = new T.DataTexture(data, nx, nz)
  tex.magFilter = tex.minFilter = T.LinearFilter
  tex.needsUpdate = true
  return { tex, nx, nz, data }
}
// A tuft: three blades, each four segments that taper to a point.
function tuftGeometry() {
  const pos = [],
    tip = [],
    idx = []
  const seg = 4
  for (let b = 0; b < 3; b++) {
    const a = (b / 3) * PI + 0.3 * b,
      ca = cos(a),
      sa = sin(a)
    const ox = cos(a * 2.3) * 0.08,
      oz = sin(a * 1.7) * 0.08
    const base = pos.length / 3
    for (let s = 0; s <= seg; s++) {
      const t = s / seg,
        w = 0.05 * (1 - t) ** 0.9 + 0.004
      const lean = t * t * 0.18
      for (const side of [-1, 1]) {
        pos.push(ox + ca * w * side + sa * lean * (b - 1), t, oz + sa * w * side - ca * lean * (b - 1))
        tip.push(t)
      }
    }
    for (let s = 0; s < seg; s++) {
      const i = base + s * 2
      idx.push(i, i + 1, i + 2, i + 1, i + 3, i + 2)
    }
  }
  const g = new T.InstancedBufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  g.setAttribute('normal', new T.Float32BufferAttribute(pos.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3))
  g.setAttribute('color', new T.Float32BufferAttribute(pos.map(() => 1), 3))
  g.setAttribute('aTip', new T.Float32BufferAttribute(tip, 1))
  g.setIndex(idx)
  return g
}
function buildGrass(scene, L, wind) {
  const map = grassMap(L)
  const base = tuftGeometry()
  const uniforms = {
    uCam: { value: new T.Vector2() },
    uSize: { value: 170 },
    uMap: { value: map.tex },
    uBox: { value: new T.Vector4(MAP.x0, MAP.z0, 1 / (map.nx * MAP.cell), 1 / (map.nz * MAP.cell)) },
    uWind: wind,
  }
  const meshes = {}
  function field(name, S, N) {
    const g = base.clone()
    g.instanceCount = N
    const r = rng(77 + N)
    const at = new Float32Array(N * 4)
    for (let i = 0; i < N; i++) at.set([r() * S, r() * S, r() * PI * 2, r()], i * 4)
    g.setAttribute('aAt', new T.InstancedBufferAttribute(at, 4))
    g.boundingSphere = new T.Sphere(new T.Vector3(), 1e5)
    const mat = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide })
    mat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, uniforms, { uSize: { value: S } })
      sh.vertexShader = sh.vertexShader
        .replace(
          '#include <common>',
          `#include <common>
          uniform vec2 uCam; uniform float uSize; uniform sampler2D uMap; uniform vec4 uBox; uniform vec2 uWind;
          attribute vec4 aAt; attribute float aTip; varying float vDry;`,
        )
        .replace(
          '#include <begin_vertex>',
          `vec2 spot = aAt.xy + uSize * floor((uCam - aAt.xy) / uSize + .5);
          vec4 m = texture2D(uMap, (spot - uBox.xy) * uBox.zw);
          float h = fract(aAt.w * 7.31);
          float dist = length(spot - uCam);
          float keep = step(h, m.g * 1.15 - .08) * (1. - smoothstep(uSize * .3, uSize * .48, dist));
          float tall = (.24 + .46 * aAt.w) * (.5 + .45 * m.g) * keep;
          float c = cos(aAt.z), s = sin(aAt.z);
          vec3 transformed = vec3(c * position.x - s * position.z, position.y * tall, s * position.x + c * position.z) * vec3(1. + .4 * aAt.w, 1., 1. + .4 * aAt.w);
          float ph = spot.x * .13 + spot.y * .09;
          float gust = sin(uWind.x * 1.7 + ph) * .6 + sin(uWind.x * 3.9 + ph * 2.1) * .25 + .5 * sin(uWind.x * .45 + spot.x * .02);
          float bend = aTip * aTip * tall * (.12 + uWind.y * .3) * gust;
          transformed.x += bend; transformed.z += bend * .5;
          transformed.y -= abs(bend) * .35;
          transformed.xz += spot;
          transformed.y += m.r * 2. - 1.;
          vDry = clamp(m.b + (aAt.w - .5) * .35, 0., 1.);`,
        )
        .replace(
          '#include <color_vertex>',
          `#include <color_vertex>
          vec3 lush = mix(vec3(.2,.22,.07), vec3(.55,.58,.24), aTip);
          vec3 straw = mix(vec3(.36,.25,.1), vec3(.95,.76,.42), aTip);
          vColor = mix(lush, straw, vDry) * (.9 + .2 * fract(aAt.w * 13.7));`,
        )
      // Grass lit mostly from above, like the ground it stands on.
      sh.vertexShader = sh.vertexShader.replace('#include <beginnormal_vertex>', 'vec3 objectNormal = vec3(0., 1., 0.);')
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vDry;')
    }
    mat.customProgramCacheKey = () => 'savanna-grass-' + S
    const mesh = new T.Mesh(g, mat)
    mesh.frustumCulled = false
    mesh.receiveShadow = true
    mesh.matrixAutoUpdate = false
    mesh.userData.size = S
    return mesh
  }
  let current = null
  function setDetail(name) {
    const list = meshes[name] || (meshes[name] = GRASS[name].map(([S, N]) => field(name, S, N)))
    if (current === list) return
    if (current) for (const m of current) scene.remove(m)
    for (const m of list) scene.add(m)
    current = list
  }
  return {
    uniforms,
    setDetail,
    get meshes() {
      return current
    },
    update(cam) {
      uniforms.uCam.value.set(cam.position.x, cam.position.z)
      const on = isleE(cam.position.x, cam.position.z) < 1.9 && cam.position.y < 160
      if (current) for (const m of current) m.visible = on
    },
  }
}

// ---------- Build ----------
export function buildSavanna({ scene, tileGeometry, terrainTiles, FOG, terrainFog, wind, streamCells, solids }) {
  const L = layout()
  buildTerrain(scene, tileGeometry, terrainTiles, FOG, terrainFog)
  const flat = new T.MeshLambertMaterial({ vertexColors: true })
  const add = (geo, mat, kind = 'big') => {
    const m = new T.Mesh(geo, mat)
    m.matrixAutoUpdate = false
    m.receiveShadow = true
    scene.add(m)
    streamCells.push([m, kind])
    return m
  }
  add(causewayGeometry(), flat)
  scene.add(gateSign())
  const track = add(trackGeometry([L.loop, L.spur]), new T.MeshLambertMaterial({ vertexColors: true, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }))
  track.receiveShadow = true
  // Kopjes, one mesh each.
  const granite = new T.MeshLambertMaterial({ vertexColors: true })
  const kopMeshes = L.kops.map((k) => add(kopjeGeometry(k), granite))
  // Trees, bushes and mounds: one instanced mesh per model variant.
  const leafy = new T.MeshLambertMaterial({ vertexColors: true })
  addSway(leafy, 0.16, 7)
  const solid = new T.MeshLambertMaterial({ vertexColors: true })
  const m4 = new T.Matrix4(),
    q = new T.Quaternion(),
    s3 = new T.Vector3(),
    p3 = new T.Vector3()
  const shadows = []
  function instances(list, geos, mat, shadow, kind = 'big', sink = 0.05) {
    geos.forEach((geo, v) => {
      const mine = list.filter((t) => t.v % geos.length === v)
      if (!mine.length) return
      const mesh = new T.InstancedMesh(geo, mat, mine.length)
      mine.forEach((t, i) => {
        m4.compose(p3.set(t.x, isleGround(t.x, t.z) - sink * t.s, t.z), q.setFromAxisAngle(UP, t.yaw), s3.set(t.s, t.s, t.s))
        mesh.setMatrixAt(i, m4)
        if (shadow) shadows.push([t.x, t.z, shadow * t.s])
      })
      mesh.receiveShadow = true
      mesh.matrixAutoUpdate = false
      scene.add(mesh)
      streamCells.push([mesh, kind])
    })
  }
  instances(L.acacias, [0, 1, 2, 3].map(acaciaGeometry), leafy, 5.2)
  instances(L.baobabs, [0, 1].map(baobabGeometry), leafy, 5.5, 'big', 0.3)
  instances(L.bushes, [0, 1, 2].map(bushGeometry), leafy, 1.3, 'mid')
  instances(
    L.mounds.map((m, i) => ({ ...m, v: i % 3 })),
    [0, 1, 2].map(moundGeometry),
    solid,
    1.2,
    'mid',
    0,
  )
  // Soft shadows on the ground under the trees.
  {
    const mat = shadowMaterial()
    const plane = new T.PlaneGeometry(2, 2).rotateX(-PI / 2)
    const mesh = new T.InstancedMesh(plane, mat, shadows.length)
    shadows.forEach(([x, z, r], i) => {
      m4.compose(p3.set(x, isleGround(x, z) + 0.06, z), q.identity(), s3.set(r, 1, r * 0.92))
      mesh.setMatrixAt(i, m4)
    })
    mesh.renderOrder = 1
    mesh.matrixAutoUpdate = false
    scene.add(mesh)
    streamCells.push([mesh, 'mid'])
  }
  const lighthouse = buildLighthouse({ scene, streamCells, ground: (x, z) => isleGround(x, z), lh: L.lighthouse })
  const rally = rallyCourse(L)
  buildRallyArch({ scene, course: rally, ground: (x, z) => isleGround(x, z) })
  const grass = buildGrass(scene, L, wind)
  grass.setDetail('high')
  // The lion's seat: the top of the first kopje's crowning boulder.
  // The lion's seat: the top of the first kopje's crowning boulder, found by dropping a ray on it.
  const seat = L.kops[0].stones[L.kops[0].stones.length - 1]
  kopMeshes[0].updateMatrixWorld(true)
  const hit = new T.Raycaster(new T.Vector3(seat.x, 80, seat.z), new T.Vector3(0, -1, 0)).intersectObject(kopMeshes[0])[0]
  const seatY = hit ? hit.point.y : seat.y + seat.ry
  return {
    layout: L,
    grass,
    lighthouse,
    rally,
    seat: { x: seat.x, z: seat.z, y: seatY - 0.05, yaw: seat.yaw },
    setDetail: (name) => grass.setDetail(name),
    update(cam) {
      grass.update(cam)
    },
  }
}

// For the sea: the island's depth and which water is the still waterhole.
export function bakeIsleDepth(landscape) {
  const B = { x0: BOX.x0 - 40, x1: -1100, z0: BOX.z0 - 40, z1: BOX.z1 + 40, cell: 2.5 }
  const nx = Math.round((B.x1 - B.x0) / B.cell),
    nz = Math.round((B.z1 - B.z0) / B.cell)
  const data = new Uint8Array(nx * nz * 4)
  const depth = new Float32Array(nx * nz),
    calm = new Uint8Array(nx * nz)
  for (let j = 0; j < nz; j++)
    for (let i = 0; i < nx; i++) {
      const x = B.x0 + (i + 0.5) * B.cell,
        z = B.z0 + (j + 0.5) * B.cell
      let g = isleGround(x, z, true)
      // Pine Hollow's shore, east of the strait.
      if (x > -1180) {
        const h = landscape(x, z)
        g = h > -9.9 ? max(g, h) : g
      }
      let d = min(40, max(0, SEA - g))
      // Fade to open sea at the edges of the box.
      const edge = min(x - B.x0, B.x1 - x, z - B.z0, B.z1 - z)
      d = d + (40 - d) * (1 - smooth(edge / 40))
      if (x > -1150) d = min(d, max(0, SEA - landscape(x, z)))
      depth[j * nx + i] = d
      const pond = pondD(x, z) < POND.r * 1.3 ? 1 : 0
      calm[j * nx + i] = pond
      data[(j * nx + i) * 4] = Math.round(sqrt(d / 40) * 255)
      data[(j * nx + i) * 4 + 1] = pond * 255
      data[(j * nx + i) * 4 + 3] = 255
    }
  return { box: B, nx, nz, data, depth, calm }
}
