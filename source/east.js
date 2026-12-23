// v21: the land across the water. Kingsway (an island city after New York), Akari (after Tokyo) and
// the mountain roads of the East Hills. This file knows their ground, walls, roads and pavements;
// areas.js draws them and citylife.js fills their streets.
//
// The numbers come from assets/east.data.js (tools/east/pack.py). Everything here works without a
// screen, so the tests can use it.
import * as C from 'cannon-es'
import { EAST } from './assets/east.data.js'

const { floor, min, max, abs, hypot } = Math
export const STREET = 2, // street level of both islands
  KERB = 0.14
export const NONE = -1e9

// ---------- Reading the packed numbers ----------
// Columns of 16 bit steps, each stored as the difference to the one before, low bytes first.
export function unpack(b64) {
  const s = atob(b64),
    n = s.length >> 1,
    out = new Int16Array(n)
  let v = 0
  for (let i = 0; i < n; i++) out[i] = v = (v + s.charCodeAt(i) + (s.charCodeAt(n + i) << 8)) & 65535
  return out
}
// A table as rows of plain numbers.
export function table(t) {
  const raw = unpack(t.data),
    w = t.step.length,
    out = []
  for (let i = 0; i < t.n; i++) {
    const row = new Array(w)
    for (let k = 0; k < w; k++) row[k] = raw[k * t.n + i] * t.step[k]
    out.push(row)
  }
  return out
}

// ---------- The land ----------
// Two grids of heights: the East Hills proper (near) and the coast north of them (far). They are the
// same grids that highlands.js draws, after the roads were cut into them.
function grid(g) {
  const raw = unpack(g.data)
  const { x0, z0, dx, dz, nx, nz } = g
  return {
    ...g,
    x1: x0 + dx * (nx - 1),
    z1: z0 + dz * (nz - 1),
    // Height at a corner.
    corner: (i, j) => raw[j * nx + i] * 0.01,
    // Height anywhere, on the same two triangles that are drawn. The slope goes into `out`.
    at(x, z, out) {
      const u = (x - x0) / dx,
        v = (z - z0) / dz
      if (!(u >= 0 && v >= 0 && u < nx - 1 && v < nz - 1)) return NONE
      const i = floor(u),
        j = floor(v),
        k = j * nx + i,
        s = u - i,
        t = v - j
      const a = raw[k] * 0.01,
        b = raw[k + nx] * 0.01,
        c = raw[k + nx + 1] * 0.01,
        d = raw[k + 1] * 0.01
      let gx, gz, y
      if (s + t <= 1) {
        gx = d - a
        gz = b - a
        y = a + gx * s + gz * t
      } else {
        gx = c - b
        gz = c - d
        y = c - gx * (1 - s) - gz * (1 - t)
      }
      if (out) {
        out.gx = gx / dx
        out.gz = gz / dz
      }
      return y
    },
  }
}
export const near = grid(EAST.near),
  far = grid(EAST.far)

// The tunnel under Granite Peak: the land above it stays, so a point inside must not hit the land.
const B = EAST.tunnel
export function tunnelFloor(x, z, wide = 0) {
  const ax = x - B.x,
    az = z - B.z,
    along = ax * B.tx + az * B.tz
  if (along < -7 || along > B.long + 7 || abs(az * B.tx - ax * B.tz) > B.half + 1.7 + wide) return null
  const q = (along - B.floor.s0) / B.floor.ds,
    i = max(0, min(B.floor.y.length - 2, floor(q)))
  return B.floor.y[i] + (B.floor.y[i + 1] - B.floor.y[i]) * (q - i)
}
// Must the drawn land be open at this point?
export function tunnelHole(x, y, z) {
  const f = tunnelFloor(x, z)
  if (f === null) return false
  const along = (x - B.x) * B.tx + (z - B.z) * B.tz,
    mouth = along < 4 || along > B.long - 4
  return y > f + (mouth ? 0.5 : -0.6) && y < f + 7.8
}

// ---------- Roads, bridge decks, islands ----------
const corners = (() => {
  const raw = unpack(EAST.corners.data),
    n = EAST.corners.n,
    [sx, sy, sz] = EAST.corners.step,
    p = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    // x runs past 32767 steps, so it is read without a sign.
    p[i * 3] = (raw[i] & 65535) * sx
    p[i * 3 + 1] = raw[n + i] * sy
    p[i * 3 + 2] = raw[2 * n + i] * sz
  }
  return p
})()
const faces = (() => {
  const raw = unpack(EAST.faces.data),
    out = new Uint16Array(raw.length)
  let top = 0
  for (let i = 0; i < raw.length; i++) {
    out[i] = top - raw[i]
    if (!raw[i]) top++
  }
  return out
})()
const CELL = 5
const cellKey = (x, z) => floor(x / CELL) * 4096 + floor(z / CELL) + 2048
const cells = (() => {
  const m = new Map()
  for (let f = 0; f < faces.length; f += 3) {
    const a = faces[f] * 3,
      b = faces[f + 1] * 3,
      c = faces[f + 2] * 3
    const x0 = min(corners[a], corners[b], corners[c]),
      x1 = max(corners[a], corners[b], corners[c]),
      z0 = min(corners[a + 2], corners[b + 2], corners[c + 2]),
      z1 = max(corners[a + 2], corners[b + 2], corners[c + 2])
    for (let i = floor(x0 / CELL); i <= floor(x1 / CELL); i++)
      for (let j = floor(z0 / CELL); j <= floor(z1 / CELL); j++) {
        const k = i * 4096 + j + 2048,
          l = m.get(k)
        if (l) l.push(f)
        else m.set(k, [f])
      }
  }
  return m
})()
export const SHORES = EAST.shores,
  PAVED = EAST.paved
function inside(poly, x, z) {
  let c = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [ax, az] = poly[i],
      [bx, bz] = poly[j]
    if (az > z !== bz > z && x < ((bx - ax) * (z - az)) / (bz - az) + ax) c = !c
  }
  return c
}
export const onKingsway = (x, z) => x > 165 && x < 475 && z > 262 && z < 505
export const onAkari = (x, z) => x > 568 && x < 890 && z > 278 && z < 500
export const onIsland = (x, z) => (onKingsway(x, z) && inside(SHORES[0], x, z)) || (onAkari(x, z) && inside(SHORES[1], x, z))
// Everything this file has ground for.
export const BOX = { x0: 94, x1: 974, z0: -815, z1: 505 }
export const inEast = (x, z) => x > BOX.x0 && z > BOX.z0 && x < BOX.x1 && z < BOX.z1 && (x > 182 || z < -405)
// The part of it that is the player's "east": past the bridges.
export const pastBridges = (x, z) => (x > 246 && z < 505 && z > -640) || (x > 165 && z > 262 && z < 505)

const slope = { gx: 0, gz: 0 }
// The ground at x, z for somebody whose feet may be as high as `top`: the highest surface not above it.
// Land is solid all the way down, so a point below it is lifted out, except inside the tunnel.
// Returns NONE over open water. The normal goes into `out` (nx, ny, nz), and out.land says if it is
// soil (true) or something built.
export function groundAt(x, z, top = 1e9, out = null) {
  if (!inEast(x, z)) return NONE
  let best = NONE,
    nx = 0,
    ny = 1,
    nz = 0,
    land = false
  for (const g of [near, far]) {
    const y = g.at(x, z, slope)
    // Below the water line it is sea bed: whoever is out there swims.
    if (y > best && y > -0.5) {
      best = y
      const l = hypot(slope.gx, 1, slope.gz)
      nx = -slope.gx / l
      ny = 1 / l
      nz = -slope.gz / l
      land = true
    }
  }
  if (land) {
    const f = tunnelFloor(x, z, 0.6)
    // The land over the tunnel does not count for somebody inside, nor the piece left out at its mouths.
    if (f !== null && ((best > top && top < f + 9) || (best > f + 0.05 && best < f + 7.8))) {
      best = NONE
      land = false
      nx = nz = 0
      ny = 1
    }
  }
  if (x > 165 && z > 262 && onIsland(x, z)) {
    let y = STREET
    for (const [x0, z0, x1, z1] of PAVED) {
      // The kerb is a short ramp, so wheels and feet do not catch on it.
      const d = hypot(max(x0 - x, x - x1, 0), max(z0 - z, z - z1, 0))
      if (d < 0.3) y = max(y, STREET + KERB * (1 - d / 0.3))
    }
    if (y > best && y <= max(top, STREET + 0.3)) {
      best = y
      land = false
      nx = nz = 0
      ny = 1
    }
  }
  const list = cells.get(cellKey(x, z))
  if (list)
    for (const f of list) {
      const a = faces[f] * 3,
        b = faces[f + 1] * 3,
        c = faces[f + 2] * 3
      const ax = corners[a],
        az = corners[a + 2],
        ux = corners[b] - ax,
        uz = corners[b + 2] - az,
        vx = corners[c] - ax,
        vz = corners[c + 2] - az,
        det = ux * vz - uz * vx
      if (abs(det) < 1e-6) continue
      const px = x - ax,
        pz = z - az,
        s = (px * vz - pz * vx) / det,
        t = (ux * pz - uz * px) / det
      if (s < -0.004 || t < -0.004 || s + t > 1.004) continue
      const ay = corners[a + 1],
        uy = corners[b + 1] - ay,
        vy = corners[c + 1] - ay,
        y = ay + uy * s + vy * t
      if (y <= best || y > top) continue
      best = y
      land = false
      const mx = uy * vz - uz * vy,
        my = uz * vx - ux * vz,
        mz = ux * vy - uy * vx,
        l = (hypot(mx, my, mz) || 1) * (my < 0 ? -1 : 1)
      nx = mx / l
      ny = my / l
      nz = mz / l
    }
  if (out) {
    out.y = best
    out.nx = nx
    out.ny = ny
    out.nz = nz
    out.land = land
  }
  return best
}
// Only the soil, for lines of sight.
export const landAt = (x, z) => max(near.at(x, z), far.at(x, z))

// ---------- Physics ----------
// The ground is one shape of its own kind. For a wheel or a foot (a sphere) and for the corners of a
// box it asks groundAt and pushes along the normal there, so slopes, crests and joints are all smooth
// and a hundred thousand square metres of mountain cost nothing.
const LAND = 512
export class Land extends C.Shape {
  constructor() {
    super({ type: LAND })
    this.boundingSphereRadius = 1e6
  }
  calculateLocalInertia(mass, target = new C.Vec3()) {
    return target.set(0, 0, 0)
  }
  volume() {
    return 1
  }
  updateBoundingSphereRadius() {
    this.boundingSphereRadius = 1e6
  }
  calculateWorldAABB(pos, quat, lo, hi) {
    lo.set(BOX.x0, -60, BOX.z0)
    hi.set(BOX.x1, 260, BOX.z1)
  }
}
const hit = { y: 0, nx: 0, ny: 1, nz: 0, land: false },
  corner = new C.Vec3()
// How far something may be under a road or a deck and still be lifted onto it.
const REACH = 0.7
function push(np, bi, bj, si, sj, x, y, z, gap) {
  const r = np.createContactEquation(bi, bj, si, sj)
  r.ni.set(-hit.nx, -hit.ny, -hit.nz)
  // The point of the moving body that touches, and the point of the ground under it.
  r.ri.set(x - bi.position.x, y - bi.position.y, z - bi.position.z)
  r.rj.set(x - hit.nx * gap - bj.position.x, y - hit.ny * gap - bj.position.y, z - hit.nz * gap - bj.position.z)
  np.result.push(r)
  np.createFrictionEquationsFromContact(r, np.frictionResult)
}
C.Narrowphase.prototype[C.Shape.types.SPHERE | LAND] = function (si, sj, xi, xj, qi, qj, bi, bj, rsi, rsj, justTest) {
  const h = groundAt(xi.x, xi.z, xi.y + REACH, hit)
  if (h === NONE) return false
  const gap = (xi.y - h) * hit.ny - si.radius
  if (gap >= 0) return false
  if (justTest) return true
  const R = si.radius
  push(this, bi, bj, si, sj, xi.x - hit.nx * R, xi.y - hit.ny * R, xi.z - hit.nz * R, gap)
  return false
}
function points(si, sj, xi, xj, qi, qj, bi, bj, rsi, rsj, justTest) {
  const list = (si.convexPolyhedronRepresentation || si).vertices
  for (const v of list) {
    qi.vmult(v, corner)
    const x = corner.x + xi.x,
      y = corner.y + xi.y,
      z = corner.z + xi.z,
      h = groundAt(x, z, max(y + REACH, xi.y), hit)
    if (h === NONE) continue
    const gap = (y - h) * hit.ny
    if (gap >= 0) continue
    if (justTest) return true
    push(this, bi, bj, si, sj, x, y, z, gap)
  }
  return false
}
for (const t of [C.Shape.types.BOX, C.Shape.types.CONVEXPOLYHEDRON, C.Shape.types.CYLINDER]) C.Narrowphase.prototype[t | LAND] = points

export const boxes = () => table(EAST.boxes)
export function eastPhysics({ fixed, world, M, G, ALL }) {
  const body = new C.Body({ mass: 0, material: M.ground, collisionFilterGroup: G.GROUND, collisionFilterMask: ALL })
  const land = new Land()
  land.material = M.ground
  body.addShape(land)
  world.addBody(body)
  for (const [x, y, z, w, h, d, a] of boxes()) fixed(x, y, z, w / 2, h / 2, d / 2, a)
  return body
}
// Does the soil block the line from a to b? Used with the walls for sight, shots and the camera.
export function landBlocks(a, b) {
  if (!inEast(a.x, a.z) && !inEast(b.x, b.z)) return null
  const d = hypot(b.x - a.x, b.y - a.y, b.z - a.z),
    n = Math.ceil(d / 1.5)
  for (let i = 1; i < n; i++) {
    const t = i / n,
      x = a.x + (b.x - a.x) * t,
      y = a.y + (b.y - a.y) * t,
      z = a.z + (b.z - a.z) * t
    if (y > 135) continue
    const h = landAt(x, z)
    if (h > y + 0.05) {
      const f = tunnelFloor(x, z, 0.6)
      if (f !== null && y < f + 9) continue
      const k = max(0, (i - 1) / n)
      return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, z: a.z + (b.z - a.z) * k }
    }
  }
  return null
}

// ---------- Roads and pavements ----------
const TAGS = { k: 'kingsway', a: 'akari', g: 'gate', h: 'hills', c: 'climb', t: 'tunnel' }
export const NODES = EAST.nodes.map(([x, z, t, y]) => ({ x, z, tag: TAGS[t], y: y ?? groundAt(x, z) }))
// Where these roads leave the old ones: [node here, x, z of the old road].
export const JOINS = EAST.joins
// The mountain roads as points every 6 m: [x, z, y].
export const WAYS = Object.fromEntries(Object.entries(EAST.ways).map(([k, v]) => [k, table(v)]))
// The hill roads have a node every 30 m, which cuts the corners of a hairpin. So each piece of road
// gets the points of its real line in between, every 12 m.
export const EDGES = (() => {
  const out = [],
    lines = Object.values(WAYS)
  for (const [a, b] of EAST.edges) {
    const A = NODES[a],
      B = NODES[b],
      long = hypot(A.x - B.x, A.z - B.z)
    let best = null
    if (A.y !== undefined && long > 18 && (A.tag !== B.tag || A.tag !== 'kingsway'))
      for (const w of lines) {
        const at = [A, B].map((n) => {
          let k = -1,
            bd = 4
          w.forEach((p, i) => {
            const d = hypot(p[0] - n.x, p[1] - n.z)
            if (d < bd) {
              bd = d
              k = i
            }
          })
          return [k, bd]
        })
        if (at[0][0] < 0 || at[1][0] < 0 || abs(at[0][0] - at[1][0]) * 6 > long * 1.7) continue
        const off = at[0][1] + at[1][1]
        if (!best || off < best.off) best = { off, w, i: at[0][0], j: at[1][0] }
      }
    let last = a
    if (best) {
      const { w, i, j } = best,
        s = Math.sign(j - i)
      for (let k = i + 2 * s; (j - k) * s >= 2; k += 2 * s) {
        const [x, z, y] = w[k]
        NODES.push({ x, z, tag: A.tag === 'kingsway' || A.tag === 'akari' ? B.tag : A.tag, y })
        out.push([last, NODES.length - 1])
        last = NODES.length - 1
      }
    }
    out.push([last, b])
  }
  return out
})()
// The feet of the bridges stand in the water: boats keep off them.
export const PIERS = boxes().filter(([x, y, z, , h]) => y - h / 2 < -1 && y + h / 2 > 0.4 && !onIsland(x, z) && landAt(x, z) < -0.6)
export function pierAt(x, z, wide = 1.2) {
  for (const [px, , pz, w, , d, a] of PIERS) {
    const dx = x - px,
      dz = z - pz
    if (abs(dx) + abs(dz) > w + d + 4) continue
    const c = Math.cos(a),
      s = Math.sin(a)
    if (abs(dx * c - dz * s) < w / 2 + wide && abs(dx * s + dz * c) < d / 2 + wide) return true
  }
  return false
}
// How far the lanes of the road from a to b lie from its middle.
export function lanes(a, b) {
  const hill = (n) => n.tag === 'hills' || n.tag === 'tunnel' || n.tag === 'climb'
  if (a.tag === 'gate' || b.tag === 'gate') return [2.9]
  if (hill(a) || hill(b)) return a.tag === 'climb' || b.tag === 'climb' ? [2.2] : [2.6]
  if (a.tag === 'kingsway') return abs(a.x - b.x) < 0.1 ? [1.8, 5.1] : [1.9]
  if (a.tag === 'akari') return (a.x === 690 && b.x === 690) || (a.z === 395 && b.z === 395) ? [1.7, 4.9] : [2.7]
  return [2.4]
}
// Half the width of the road that crosses a city node, for somebody who comes along x (or along z).
export function crossHalf(n, alongX) {
  if (n.tag === 'kingsway') return alongX ? 7 : 5.6
  return (alongX && n.x === 690) || (!alongX && n.z === 395) ? 7 : 5.6
}
// Traffic lights: one round lasts 40 s: avenues, streets, then everybody on foot.
export const CYCLE = 40
export const SIGNALS = (() => {
  const out = new Map()
  for (let i = 0; i < EAST.signals.length; i += 4) out.set(EAST.signals[i] + ',' + EAST.signals[i + 1], EAST.signals[i + 2])
  return out
})()
// 0 red, 1 amber, 2 green for cars. axis 0 is north and south, 1 is east and west.
export function light(clock, start, axis) {
  const t = ((clock + start) % CYCLE) - (axis === 1 ? 13 : 0)
  return t >= 0 && t < 11 ? 2 : t >= 11 && t < 13 ? 1 : 0
}
// The pavements round each block as closed loops of [x, z].
export function loops() {
  const p = EAST.walk,
    e = EAST.paths,
    next = new Map()
  for (let i = 0; i < e.length; i += 3) {
    if (e[i + 2] !== -1) continue
    for (const [a, b] of [
      [e[i], e[i + 1]],
      [e[i + 1], e[i]],
    ]) {
      if (!next.has(a)) next.set(a, [])
      next.get(a).push(b)
    }
  }
  const seen = new Set(),
    out = []
  for (const first of next.keys()) {
    if (seen.has(first)) continue
    const ring = [first]
    seen.add(first)
    for (;;) {
      const n = next.get(ring[ring.length - 1]).find((k) => !seen.has(k))
      if (n === undefined) break
      seen.add(n)
      ring.push(n)
    }
    const closed = ring.length > 2 && next.get(ring[ring.length - 1]).includes(first)
    if (ring.length > 1) out.push({ pts: ring.map((k) => [p[k * 2], p[k * 2 + 1]]), closed })
  }
  return out
}
export const LAMPS = () => table(EAST.lamps)
export const PARKED = () => table(EAST.parked)
export const LEAVES = () => table(EAST.leaves)
export const PINES = () => table(EAST.pines)
export const TURBINES = EAST.turbines,
  LAKE = { x: EAST.lake[0], z: EAST.lake[1], y: EAST.lake[2] },
  SHORE = EAST.shore,
  STEAM = EAST.steam
const spot = (i) => ({ x: EAST.spots[i * 4], y: EAST.spots[i * 4 + 1], z: EAST.spots[i * 4 + 2] })
export const SUMMIT = spot(0),
  CAFE = spot(1),
  REST = spot(2)
