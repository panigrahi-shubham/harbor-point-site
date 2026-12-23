// A road through a tropical valley. Positive distance runs west from the town.
import * as T from 'three'
import { basinMask } from './hollow.js'
import { carve, setGround, pisteWeight, snowLine } from './snowpeak.js'
import { nwMask, nwBank, nwShade, NW } from './northwood.js'
import { far, near, tunnelHole } from './east.js'
import { shapeLand, wetness, clearOf, nearest as riverNear, TRAIL_T } from './river.js'
const { sin, cos, abs, max, min, sqrt, PI } = Math
export const start = -217,
  length = 660
export const gate = (t) => start - t
const sat = (x) => max(0, min(1, x))
const smooth = (x) => sat(x) ** 2 * (3 - 2 * sat(x))
export function bend(t) {
  const s = max(0, t - 54)
  return -96 + 34 * (1 - cos(s * 0.0205)) + 11 * (1 - cos(s * 0.042))
}
export const slope = (t) => (bend(t + 0.1) - bend(t - 0.1)) * 5
export const width = (t) => 6.15 * Math.hypot(1, slope(t)) + 8 * smooth((t - 610) / 34)
export const postZ = (t, side) => bend(t) + side * (width(t) - 0.83)
export const seed = (x, z) => {
  let n = Math.imul(x, 198491317) ^ Math.imul(z, 6542989)
  n = Math.imul(n ^ (n >>> 16), 1274126177)
  return ((n ^ (n >>> 15)) >>> 0) / 4294967296
}
function noise(x, z) {
  const i = Math.floor(x),
    j = Math.floor(z),
    a = smooth(x - i),
    b = smooth(z - j)
  return (
    (seed(i, j) * (1 - a) + seed(i + 1, j) * a) * (1 - b) +
    (seed(i, j + 1) * (1 - a) + seed(i + 1, j + 1) * a) * b
  )
}
const peaks = [
  [-354, -232, 59, 158, 119],
  [-455, -228, 101, 142, 137],
  [-592, -191, 137, 144, 122],
  [-613, -109, 107, 132, 97],
  [-747, -196, 182, 172, 138],
  [-827, -135, 95, 120, 89],
  [-360, 107, 72, 168, 125],
  [-491, 76, 103, 179, 129],
  [-613, 116, 146, 163, 178],
  [-723, 91, 130, 148, 123],
  [-867, 114, 187, 195, 170],
  [-938, -160, 136, 143, 161],
  [-1030, -20, 182, 178, 174],
  [-1110, -287, 235, 236, 208],
  [-180, -565, 204, 201, 176],
  [24, -548, 132, 168, 137],
  [165, -560, 173, 173, 156],
  [310, -489, 159, 183, 125],
  [469, -381, 139, 149, 158],
  [553, -231, 208, 196, 165],
  [429, -131, 128, 129, 147],
  [510, -12, 98, 120, 125],
  [602, 39, 170, 134, 180],
  [702, -93, 214, 160, 220],
  [748, -347, 239, 197, 194],
]
export function rawLandscape(x, z, west) {
  const t = start - x,
    dist = abs(z - bend(t))
  const rx = x + 36 * (noise(x * 0.014, z * 0.014) - 0.5) + 10 * (noise(x * 0.05, z * 0.03) - 0.5)
  const rz = z + 32 * (noise(x * 0.011 + 20, z * 0.011) - 0.5)
  let top = -90,
    second = -90
  for (const [px, pz, h, w, d] of peaks) {
    if (abs(px - x) > w * 1.7 || abs(pz - z) > d * 1.7) continue
    const r = sqrt(((rx - px) / w) ** 2 + ((rz - pz) / d) ** 2)
    const height = h * (1 - r)
    if (height > top) {
      second = top
      top = height
    } else second = max(second, height)
  }
  let detail = 0
  for (let i = 0, f = 0.014, a = 25; i < 6; i++, f *= 2.04, a *= 0.52)
    detail += a * (0.6 - abs(noise(x * f, z * f) * 2 - 1))
  let y = top + max(0, 18 - abs(top - second)) * 0.34 + detail
  if (west) {
    const side = dist - width(t)
    let k = smooth((side - 2) / 55) * smooth((t - 24) / 95)
    if (t > length) k = max(k, smooth((t - length) / 75))
    const foothill = (5 + noise(x * 0.027, z * 0.02) * 14) * smooth((t - 24) / 137)
    y = max(y, foothill - max(0, dist - 115) * 0.92)
    y = -0.2 + (max(0, y) + 0.2) * k
    if (t < 20) y = -1
    if (dist < width(t) + 2 && t <= length) y = -0.24
    if (t > length + 150) y -= t - length - 150
    // Pine Hollow sits on flat ground in a basin at the end of the road.
    const m = basinMask(x, z)
    if (m < 1) y = y * m
  }
  if (west) return max(-10, y)
  // v19: the Northwood valley is cut flat out of the northern hills.
  const v = nwBank(x, z, max(-10, y * 0.54)),
    m = nwMask(x, z)
  return m > 0 ? v + (NW.floor - v) * m : v
}
// The ski run on Snowcap Peak is carved into the natural slope (snowpeak.js).
setGround((x, z) => rawLandscape(x, z, true))
export function landscape(x, z, west) {
  const y = rawLandscape(x, z, west)
  return west ? shapeLand(x, z, carve(x, z, y)) : y
}
let rockMap
function vegetation() {
  if (typeof document === 'undefined') return null
  if (rockMap) return rockMap
  const n = 512,
    canvas = document.createElement('canvas')
  canvas.width = canvas.height = n
  const ctx = canvas.getContext('2d'),
    pixels = ctx.createImageData(n, n)
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      let v = 0
      for (let f = 8; f <= 256; f *= 2) {
        const a = (x * f) / n,
          b = (y * f) / n,
          i = Math.floor(a),
          j = Math.floor(b),
          s = smooth(a - i),
          t = smooth(b - j)
        const r = (a, b) => seed(a % f, b % f)
        v +=
          ((r(i, j) * (1 - s) + r(i + 1, j) * s) * (1 - t) +
            (r(i, j + 1) * (1 - s) + r(i + 1, j + 1) * s) * t -
            0.5) *
          54
      }
      const k = (y * n + x) * 4
      const light = 204 + v + 74 * (seed(x + 567, y + 184) - 0.5)
      pixels.data[k] = light
      pixels.data[k + 1] = light
      pixels.data[k + 2] = light - 6
      pixels.data[k + 3] = 255
    }
  ctx.putImageData(pixels, 0, 0)
  rockMap = new T.CanvasTexture(canvas)
  rockMap.wrapS = rockMap.wrapT = T.RepeatWrapping
  rockMap.anisotropy = 4
  return rockMap
}
// v21: `east` holds the heights of the East Hills with the mountain roads cut in (east.js). It covers
// the last columns of the grid; the rest is still worked out here.
function land(scene, x0, x1, z0, z1, spacing, west, east = null) {
  const nx = Math.ceil((x1 - x0) / spacing),
    nz = Math.ceil((z1 - z0) / spacing)
  const geo = new T.PlaneGeometry(x1 - x0, z1 - z0, nx, nz)
    .rotateX(-PI / 2)
    .translate((x1 + x0) * 0.5, 0, (z1 + z0) * 0.5)
  const pos = geo.attributes.position
  for (let j = 0; j < pos.count; j++) {
    let x = pos.getX(j),
      z = pos.getZ(j)
    const col = j % (nx + 1) - (east ? nx + 1 - east.nx : 0)
    if (east && col >= 0) {
      pos.setY(j, east.corner(col, Math.floor(j / (nx + 1))))
      continue
    }
    const border = min(x - x0, x1 - x, z - z0, z1 - z)
    pos.setY(j, min(landscape(x, z, west), border * 1.2 - 6))
  }
  geo.computeVertexNormals()
  const tint = [],
    rock = new T.Color(0x716c63),
    snow = new T.Color(0xf4f7fb),
    groomed = new T.Color(0xffffff),
    grass = new T.Color(0x97b855),
    pine = new T.Color(0x38683a),
    gravel = new T.Color(0x857c6a),
    moss = new T.Color(0x3f5a26),
    litter = new T.Color(0x5b4a32),
    floorC = new T.Color(),
    c = new T.Color()
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      z = pos.getZ(i),
      h = pos.getY(i),
      up = geo.attributes.normal.getY(i)
    let v = noise(x * 0.045, z * 0.04) * 0.6 + noise(x * 0.17, z * 0.13) * 0.4
    c.copy(pine).lerp(grass, sat(0.19 + 0.8 * v + (h - 42) * 0.0012))
    c.lerp(rock, smooth((0.7 - up + v * 0.21 - 0.12) * 3.7)).multiplyScalar(
      (0.54 + 0.75 * seed(i, 2) + 0.32 * v) * (0.75 + 0.3 * up),
    )
    if (west) {
      // Snow above the snow line, except on the steepest rock; the ski run is groomed white.
      const line = snowLine(x, z) + (v - 0.5) * 22
      let k = smooth((h - line) / 14) * (1 - smooth((0.62 - up) * 5))
      const run = pisteWeight(x, z)
      if (run > 0.35 && h > 0.5) k = Math.max(k, smooth((run - 0.35) * 2.6))
      if (k > 0) c.lerp(run > 0.5 ? groomed : snow, k).multiplyScalar(1 + 0.18 * k - 0.06 * k * seed(i, 5))
      // River banks and the lake shore are grey-brown gravel.
      const wet = wetness(x, z)
      if (wet > 0) c.lerp(gravel, wet * 0.85)
    } else {
      // v19: Northwood's forest floor, moss and leaf litter.
      const f = nwShade(x, z)
      if (f > 0 && h > -0.5) c.lerp(floorC.copy(moss).lerp(litter, sat(v * 1.3 - 0.2)), f * 0.8 * (0.6 + 0.4 * up))
    }
    tint.push(c.r, c.g, c.b)
  }
  geo.setAttribute('color', new T.Float32BufferAttribute(tint, 3))
  const uv = geo.attributes.uv
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, (pos.getX(i) + 0.42 * pos.getY(i)) / 36, (pos.getZ(i) + 0.68 * pos.getY(i)) / 36)
  }
  const mat = new T.MeshLambertMaterial({ vertexColors: true, map: vegetation() })
  // v14: the grid is cut into tiles of TILE quads. Each tile has its full mesh and a coarse one
  // with every fourth row and column; graphics.js shows the coarse one away from the camera.
  for (let j0 = 0; j0 < nz; j0 += TILE)
    for (let i0 = 0; i0 < nx; i0 += TILE) {
      const i1 = Math.min(nx, i0 + TILE),
        j1 = Math.min(nz, j0 + TILE)
      const open = east ? { hit: 0 } : null,
        full = tileGeometry(geo, nx, i0, i1, j0, j1, 1, open)
      // A tile with a tunnel mouth in it keeps its full mesh far away too, or the hole would close.
      const fine = new T.Mesh(full, mat),
        coarse = new T.Mesh(open && open.hit ? full : tileGeometry(geo, nx, i0, i1, j0, j1, 4), mat)
      scene.add(fine, coarse)
      terrainTiles.push([fine, coarse])
    }
  geo.dispose()
  return mat
}
const TILE = 32
export const terrainTiles = []
// One tile of a PlaneGeometry grid (row length nx + 1), every `step`th vertex, with a skirt
// hanging 7 m down its edges so tiles of different detail never show a crack between them.
// Does any part of this triangle lie inside the tunnel?
function holed(p, [a, b, c]) {
  a *= 3
  b *= 3
  c *= 3
  for (let i = 0; i <= 5; i++)
    for (let j = 0; i + j <= 5; j++) {
      const u = i / 5,
        v = j / 5,
        w = 1 - u - v
      if (tunnelHole(p[a] * w + p[b] * u + p[c] * v, p[a + 1] * w + p[b + 1] * u + p[c + 1] * v, p[a + 2] * w + p[b + 2] * u + p[c + 2] * v)) return true
    }
  return false
}
// `open` asks for holes where the tunnel comes out of the mountain, and counts the triangles left out.
export function tileGeometry(src, nx, i0, i1, j0, j1, step, open = null) {
  const steps = (a, b) => {
    const out = []
    for (let k = a; k < b; k += step) out.push(k)
    out.push(b)
    return out
  }
  const xs = steps(i0, i1),
    zs = steps(j0, j1)
  const names = ['position', 'normal', 'color', 'uv'],
    data = names.map(() => []),
    index = []
  const put = (v, drop = 0) => {
    names.forEach((n, k) => {
      const a = src.attributes[n],
        size = a.itemSize
      for (let c = 0; c < size; c++) data[k].push(a.array[v * size + c] - (n === 'position' && c === 1 ? drop : 0))
    })
    return data[0].length / 3 - 1
  }
  const grid = []
  for (const j of zs) for (const i of xs) grid.push(put(j * (nx + 1) + i))
  const w = xs.length,
    at = (x, z) => grid[z * w + x]
  for (let z = 0; z < zs.length - 1; z++)
    for (let x = 0; x < w - 1; x++) {
      const a = at(x, z),
        b = at(x, z + 1),
        c = at(x + 1, z + 1),
        d = at(x + 1, z)
      for (const t of [
        [a, b, d],
        [b, c, d],
      ])
        if (open && holed(data[0], t)) open.hit++
        else index.push(...t)
    }
  // Skirts, both windings so they show from either side.
  const edge = (list) => {
    for (let k = 0; k < list.length - 1; k++) {
      const p = list[k],
        q = list[k + 1]
      const pv = put(p.v, 7),
        qv = put(q.v, 7)
      index.push(p.g, q.g, qv, p.g, qv, pv, p.g, qv, q.g, p.g, pv, qv)
    }
  }
  const ref = (x, z) => ({ g: at(x, z), v: zs[z] * (nx + 1) + xs[x] })
  edge(xs.map((_, x) => ref(x, 0)))
  edge(xs.map((_, x) => ref(x, zs.length - 1)))
  edge(zs.map((_, z) => ref(0, z)))
  edge(zs.map((_, z) => ref(w - 1, z)))
  const g = new T.BufferGeometry()
  names.forEach((n, k) => g.setAttribute(n, new T.Float32BufferAttribute(data[k], src.attributes[n].itemSize)))
  g.setIndex(index)
  g.computeBoundingSphere()
  return g
}
export function buildHighlands(ctx) {
  const { scene, at, face, road, grass, plain, line, B, rock, tree, lamp, solids } = ctx
  const hills = [
    land(scene, -1180, -228, -416, 316, 3.05, true),
    land(scene, -496, 974, -815, -359, 5, false, far),
    land(scene, 299, 944, -453, 267, 3.9, false, near),
  ]
  // Road ribbons share vertices with the stone shoulder and lane markings.
  const point = (t, z, h) => [gate(t), h, bend(t) + z]
  function strip(a, b, l, r, ll, rr, y, c, m = plain) {
    face([point(a, l, y), point(b, ll, y), point(b, rr, y), point(a, r, y)], c, m, (b - a) / 7, (r - l) / 7)
  }
  for (let t = 0; t < length; t += 2) {
    let u = t + 2,
      w = width(t),
      v = width(u)
    // Over Silverrun the verge is left out: Millrace Bridge carries the road.
    const over = riverNear(gate(t + 1), bend(t + 1), 20)
    if (!over || over.d > over.W + 6) strip(t, u, -w - 4, w + 4, -v - 4, v + 4, 0.026, 0x80985b, grass)
    strip(t, u, -w, w, -v, v, 0.143, 0x747478, road)
    if (t % 8 < 4) strip(t, u, -0.075, 0.075, -0.075, 0.075, 0.157, 0xfff7d7)
    for (let s of [-1, 1]) {
      // The trail to Otter Lake leaves through a gap in the south barrier.
      const gap = s > 0 && t >= TRAIL_T - 3 && t < TRAIL_T + 3
      const l = s * (w - 1.05),
        k = s * (v - 1.05)
      strip(t, u, l - 0.08, l + 0.08, k - 0.08, k + 0.08, 0.159, 0xfff8e5)
      let a = point(t, s * w, 0.5),
        b = point(u, s * v, 0.5)
      let yaw = Math.atan2(b[2] - a[2], 2)
      let len = Math.hypot(2, b[2] - a[2])
      const x = gate(t + 1),
        z = (a[2] + b[2]) * 0.5
      if (!gap) {
        B(x, 0.425, z, len + 0.08, 0.72, 0.38, t % 6 === 2 ? 0x807e6d : 0x76776a, yaw)
        B(x, 0.813, z, len + 0.1, 0.093, 0.47, 0xbcbbaa, yaw)
      }
      if (t % 6 === 0 && !gap) {
        const end = min(length, t + 6),
          zz = bend(end) + s * width(end)
        solids.push([
          new T.Vector3(gate((t + end) / 2), 0.45, (a[2] + zz) / 2),
          Math.hypot(end - t, zz - a[2]) * 0.5 + 0.14,
          0.43,
          0.23,
          Math.atan2(zz - a[2], end - t),
        ])
      }
      if (t % 18 === 0 && !gap) B(x, 0.94, z, 0.14, 0.34, 0.16, 0xf3ce72, yaw)
      if (t % 5 === 0 && t > 50 && clearOf(gate(t), bend(t) + s * (w + 4), 3)) {
        const dz = s * (w + 2.1 + seed(t, s) * 4)
        const y = landscape(gate(t), bend(t) + dz, true)
        rock(gate(t), y + 0.4, bend(t) + dz, 1.9, 1.8, 2.1, seed(t, 54) > 0.54 ? 0x44682e : 0x36562d)
        if (t % 20 === 0) tree(gate(t), bend(t) + dz, 7 + 6 * seed(t, s))
      }
    }
  }
  for (let t = 16; t < 633; t += 31) {
    const side = t % 2 === 0 ? -1 : 1
    lamp(gate(t), postZ(t, side), Math.atan(slope(t)) + (side > 0 ? PI : 0))
  }
  // The road carries on into Pine Hollow (village.js).
  // Broken bands of vegetation mark the folds of the valley.
  for (let i = 0; i < 3350; i++) {
    const t = 65 + seed(i, 409) * 590,
      x = gate(t),
      z = bend(t) + (i % 2 ? 1 : -1) * (width(t) + 3 + seed(i, 809) ** 1.75 * 123)
    const y = landscape(x, z, true)
    if (y < 0.2 || seed(i, 71) < 0.16 || !clearOf(x, z, 2)) continue
    const r = 1.5 + seed(i, 133) * 2
    rock(x, y + 0.26, z, r, r * 0.98, r, [0x345832, 0x476f2e, 0x416938, 0x527934, 0x294d2d][i % 5])
  }
  for (let i = 0; i < 14; i++) {
    const t = 121 + seed(i, 282) * 418,
      x = gate(t),
      z = bend(t) + (i % 2 ? 1 : -1) * (30 + seed(i, 20) * 31)
    const y = landscape(x, z, true)
    if (!clearOf(x, z, 26)) continue
    B(x, y - 1, z, 8, 9, 6, [0xf6d599, 0xf5e7cc, 0xe59872, 0xd1e2c4][i % 4])
    B(x, y + 3.63, z, 8.5, 0.43, 6.5, 0x9f5038)
    for (let j of [-1, 0, 1])
      for (let k of [-1, 1]) {
        B(x + j * 2.39, y + 2.1, z + k * 3.05, 1.23, 1.54, 0.1, 0x334a52)
        B(x + k * 4.03, y + 2.1, z + j * 1.94, 0.11, 1.58, 1.21, 0x324451)
      }
  }
  // Slender palms with arching fronds along the valley floor.
  for (let i = 0; i < 55; i++) {
    const t = 38 + seed(i, 81) * 590,
      side = i % 2 === 0 ? 1 : -1
    const x = gate(t),
      z = bend(t) + side * (width(t) + 4 + seed(i, 90) * 9)
    const h = 5 + seed(i, 99) * 6,
      y = landscape(x, z, true)
    if (!clearOf(x, z, 3)) continue
    line([x, y - 1, z], [x + 0.88, y + h, z], 0.19, 0x736044)
    for (let k = 0; k < 13; k++) {
      const a = k * 2.4 + i,
        dx = cos(a),
        dz = sin(a),
        reach = 3.3 + seed(i, k) * 2.1
      const pt = (u, v) => [
        x + 0.88 + dx * reach * u - dz * v,
        y + h + u * (3.6 + k * 0.11) - 6 * u * u,
        z + dz * reach * u + dx * v,
      ]
      for (let j = 0; j < 4; j++) {
        const a = j / 4,
          b = a + 0.25,
          w = sin(PI * a) * 0.53,
          v = sin(PI * b) * 0.53
        face([pt(a, -w), pt(b, -v), pt(b, v), pt(a, w)], k % 3 === 0 ? 0x678937 : 0x365d2c)
      }
    }
  }
  at(0, 0)
  return hills
}
