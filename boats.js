// v15: boats. A speedboat waits at the end of the bathing pier for the open sea, and a skiff at
// the Otter Lake jetty for the lake and the lower Silverrun River (up to the pool below
// Silverfall, under Millrace Bridge). Arcade handling: throttle, rudder, a keel that resists
// sliding sideways, and a hull that bobs, pitches and rolls on the water. Boats keep to water:
// they bump off beaches, banks and piers.
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { SEA, lakeE, nearest as riverNear } from './river.js'
import { hullMotion } from './seawater.js'

export const KINDS = {
  speedboat: { name: 'Gull 22 speedboat', len: 6.4, beam: 2.3, top: 21, accel: 7, reverse: 4, turn: 1.25, hull: 0xf2f0ea, stripe: 0x1f6fb2, seat: 0x2b3440 },
  skiff: { name: 'Otter skiff', len: 4.6, beam: 1.75, top: 12, accel: 5, reverse: 3, turn: 1.5, hull: 0x2f6b4f, stripe: 0xe8dcc0, seat: 0x6d5641 },
}
export const DOCKS = [
  // At the end of the bathing pier, east side, nose out to sea.
  { id: 'pier', name: 'Pier boat dock', kind: 'speedboat', x: 282, z: -176, yaw: Math.PI / 2, board: [277.6, -176], water: 'sea' },
  // Beside the Otter Lake jetty.
  { id: 'lake', name: 'Otter Lake jetty', kind: 'skiff', x: -558.7, z: 2.4, yaw: -Math.PI / 4, board: [-560.2, 0.7], water: 'lake' },
]

// Water a boat can be on. seaAt(x, z) comes from the town (the sea south and east of the beach).
// Lake and lower river sit at sea level; above Silverfall the river is too steep and shallow.
export function makeWaterAt(seaAt) {
  return function waterAt(x, z) {
    if (x > -700 && x < -440 && z > -400 && z < 120) {
      if (lakeE(x, z) < 0.94) return true
      const r = riverNear(x, z, 20)
      return !!r && r.L <= SEA + 0.01 && r.d < r.W - 0.9
    }
    return seaAt(x, z)
  }
}

export function newBoat(kind, x, z, yaw) {
  const k = KINDS[kind]
  return {
    kind, x, z, yaw, speed: 0, side: 0, turn: 0, y: SEA, pitch: 0, roll: 0, t: Math.random() * 10, bump: 0, len: k.len, beam: k.beam,
    // v17: the hull follows the waves through damped springs (Sierra Water's hull response).
    ride: { heave: hullMotion(6.5, 3.2), pitch: hullMotion(5.5, 2.6), roll: hullMotion(5, 1.9) },
  }
}

// One step. inp: { throttle -1..1, steer -1..1 }. Returns the impact speed if it hit the shore.
export function boatStep(b, inp, dt, waterAt, surface = null) {
  const k = KINDS[b.kind]
  b.t += dt
  const th = inp.throttle || 0
  // Engine and drag.
  if (th > 0) b.speed += th * k.accel * (1 - Math.max(0, b.speed) / k.top) * dt
  else if (th < 0) b.speed += th * (b.speed > 0 ? k.accel * 1.4 : k.reverse) * dt
  b.speed -= b.speed * (th === 0 ? 0.45 : 0.12) * dt
  if (b.speed < -k.top * 0.3) b.speed = -k.top * 0.3
  // Rudder: turns harder with way on, needs some speed to bite.
  const grip = Math.min(1, Math.abs(b.speed) / 3.5)
  b.turn += ((inp.steer || 0) * k.turn * grip * Math.sign(b.speed || 1) - b.turn) * Math.min(1, dt * 4)
  b.yaw -= b.turn * dt
  // A little sideways slide in fast turns, which the keel then kills.
  b.side += (b.turn * b.speed * 0.08 - b.side) * Math.min(1, dt * 2)
  const fx = Math.sin(b.yaw),
    fz = Math.cos(b.yaw)
  let nx = b.x + (fx * b.speed + fz * b.side) * dt,
    nz = b.z + (fz * b.speed - fx * b.side) * dt
  // Keep to water: test the bow (or stern going astern) and both sides.
  const reach = (k.len / 2) * Math.sign(b.speed || 1)
  let hit = 0
  const ok = (x, z) => waterAt(x + fx * reach, z + fz * reach) && waterAt(x - fz * k.beam * 0.5, z + fx * k.beam * 0.5) && waterAt(x + fz * k.beam * 0.5, z - fx * k.beam * 0.5)
  if (!ok(nx, nz)) {
    hit = Math.abs(b.speed)
    b.speed *= -0.25
    b.side = 0
    b.bump = Math.min(1, hit / 10)
    nx = b.x
    nz = b.z
    // Nudge back the way it came so it never sticks in the bank.
    if (!ok(nx, nz)) {
      nx -= fx * Math.sign(reach) * 0.3
      nz -= fz * Math.sign(reach) * 0.3
    }
  }
  b.x = nx
  b.z = nz
  // Ride the waves: four probes (bow, stern, port, starboard) on the same surface the water
  // shader draws, then pitch with speed and roll into turns on top.
  b.bump = Math.max(0, b.bump - dt * 2)
  const sp = Math.abs(b.speed)
  let heave, wavePitch, waveRoll
  if (surface) {
    const a = k.len * 0.42,
      c = k.beam * 0.45
    const bow = surface(b.x + fx * a, b.z + fz * a),
      stern = surface(b.x - fx * a, b.z - fz * a),
      port = surface(b.x + fz * c, b.z - fx * c),
      stbd = surface(b.x - fz * c, b.z + fx * c),
      mid = surface(b.x, b.z)
    heave = (bow + stern + port + stbd + mid * 2) / 6
    wavePitch = Math.atan2(bow - stern, 2 * a)
    waveRoll = Math.atan2(port - stbd, 2 * c)
  } else {
    heave = SEA + 0.06 * Math.sin(b.t * 1.7) + 0.03 * Math.sin(b.t * 2.9)
    wavePitch = 0.025 * Math.sin(b.t * 1.3)
    waveRoll = 0.03 * Math.sin(b.t * 1.1)
  }
  // Planing: the hull lifts and the bow rises with speed.
  const plane = Math.min(0.18, sp * 0.012)
  const trim = (th > 0 ? 0.07 : 0) * Math.min(1, sp / 6) - Math.min(0.06, sp * 0.003)
  const bank = b.turn * Math.min(1, sp / 8) * 0.22 + b.bump * 0.1 * Math.sin(b.t * 30)
  if (dt > 0) {
    b.y = b.ride.heave(b.y, heave + plane, dt)
    b.pitch = b.ride.pitch(b.pitch, Math.max(-0.3, Math.min(0.3, wavePitch * 0.85 + trim)), dt)
    b.roll = b.ride.roll(b.roll, Math.max(-0.35, Math.min(0.35, waveRoll * 0.8 + bank)), dt)
  }
  return hit
}

// ---------- Meshes ----------
function colour(g, hex) {
  g = g.index ? g.toNonIndexed() : g
  const c = new T.Color(hex),
    n = g.attributes.position.count,
    a = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3)
  g.setAttribute('color', new T.BufferAttribute(a, 3))
  g.deleteAttribute('uv')
  return g
}
// A V-bottomed hull lofted from stern to a raked bow, facing +z, waterline at y = 0.
function hull(len, beam, depth, hex) {
  const st = 9,
    rows = []
  for (let i = 0; i <= st; i++) {
    const u = i / st // 0 stern .. 1 bow
    const z = -len / 2 + u * len
    const half = (beam / 2) * (u < 0.55 ? 1 : Math.sqrt(Math.max(0, 1 - ((u - 0.55) / 0.45) ** 2)))
    const keel = -depth * (u < 0.7 ? 1 : 1 - ((u - 0.7) / 0.3) * 0.6)
    const sheer = 0.45 + u * u * 0.35
    rows.push([
      [-half, sheer, z],
      [-half * 0.92, -depth * 0.25, z],
      [0, keel, z],
      [half * 0.92, -depth * 0.25, z],
      [half, sheer, z],
    ])
  }
  const pos = []
  const quad = (a, b, c, d) => pos.push(...a, ...b, ...c, ...a, ...c, ...d)
  for (let i = 0; i < st; i++)
    for (let j = 0; j < 4; j++) {
      const a = rows[i][j],
        b = rows[i][j + 1],
        c = rows[i + 1][j + 1],
        d = rows[i + 1][j]
      quad(a, b, c, d)
      quad(a, d, c, b)
    }
  // Transom.
  const s = rows[0]
  for (let j = 0; j < 4; j++) pos.push(...s[2], ...s[j], ...s[j + 1], ...s[2], ...s[j + 1], ...s[j])
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  g.computeVertexNormals()
  return colour(g, hex)
}
export function boatGeometry(kind) {
  const k = KINDS[kind],
    L = k.len,
    W = k.beam
  const parts = [hull(L, W, 0.45, k.hull)]
  const box = (w, h, d, x, y, z, hex) => parts.push(colour(new T.BoxGeometry(w, h, d).translate(x, y, z), hex))
  // Deck, stripe and gunwales.
  box(W * 0.86, 0.06, L * 0.62, 0, 0.36, -L * 0.12, kind === 'skiff' ? 0x8a6a4c : 0xd9d4c8)
  box(W * 1.01, 0.09, L * 0.7, 0, 0.3, -L * 0.08, k.stripe)
  box(0.08, 0.14, L * 0.62, -W * 0.47, 0.5, -L * 0.1, k.hull)
  box(0.08, 0.14, L * 0.62, W * 0.47, 0.5, -L * 0.1, k.hull)
  // Seats, console, windscreen, outboard motor.
  box(W * 0.7, 0.32, 0.55, 0, 0.55, -L * 0.18, k.seat)
  box(W * 0.7, 0.45, 0.12, 0, 0.75, -L * 0.18 - 0.3, k.seat)
  if (kind === 'speedboat') {
    box(0.7, 0.62, 0.5, -0.35, 0.68, L * 0.06, 0xe9e6de)
    const glass = colour(new T.BoxGeometry(W * 0.8, 0.42, 0.05).rotateX(-0.5).translate(0, 1.12, L * 0.1), 0x4d6a7a)
    parts.push(glass)
    box(W * 0.6, 0.06, L * 0.24, 0, 0.62, L * 0.3, 0xf2f0ea)
  } else box(W * 0.62, 0.28, 0.4, 0, 0.5, L * 0.15, k.seat)
  box(0.42, 0.62, 0.38, 0, 0.62, -L / 2 - 0.12, 0x222428)
  box(0.18, 0.55, 0.16, 0, 0.05, -L / 2 - 0.16, 0x2c2e33)
  const g = mergeGeometries(parts)
  g.computeBoundingSphere()
  return g
}
export function createBoats({ scene, seaAt, sea }) {
  const waterAt = makeWaterAt(seaAt)
  const surface = sea ? sea.heightAt : null
  const mat = new T.MeshLambertMaterial({ vertexColors: true })
  const geos = {}
  const list = []
  for (const d of DOCKS) {
    geos[d.kind] ||= boatGeometry(d.kind)
    const mesh = new T.Mesh(geos[d.kind], mat)
    mesh.castShadow = false
    mesh.receiveShadow = false
    mesh.rotation.order = 'YXZ'
    scene.add(mesh)
    const b = newBoat(d.kind, d.x, d.z, d.yaw)
    b.dock = d
    b.mesh = mesh
    b.water = d.water
    list.push(b)
    place(b)
  }
  function place(b) {
    b.mesh.position.set(b.x, b.y, b.z)
    b.mesh.rotation.set(-b.pitch, b.yaw, b.roll)
  }
  // Boats nobody drives drift to a stop. A boat left far from its dock goes back there once the
  // player is well away from both.
  function update(dt, driven, me) {
    for (const b of list) {
      if (b !== driven) {
        boatStep(b, {}, dt, waterAt, surface)
        const away = Math.hypot(b.x - b.dock.x, b.z - b.dock.z) > 12
        if (away && Math.hypot(me.x - b.x, me.z - b.z) > 180 && Math.hypot(me.x - b.dock.x, me.z - b.dock.z) > 180) {
          Object.assign(b, { x: b.dock.x, z: b.dock.z, yaw: b.dock.yaw, speed: 0, side: 0, turn: 0 })
        }
      }
      place(b)
    }
  }
  // The boat Nico can board from (x, z): standing on its dock or swimming beside it.
  function near(x, z, r = 3.6) {
    let best = null,
      bd = r
    for (const b of list) {
      const d = Math.min(Math.hypot(b.x - x, b.z - z), b.dock && Math.hypot(b.x - b.dock.x, b.z - b.dock.z) < 3 ? Math.hypot(b.dock.board[0] - x, b.dock.board[1] - z) + 0.5 : Infinity)
      if (d < bd) {
        bd = d
        best = b
      }
    }
    return best
  }
  return { list, update, near, waterAt, place, step: (b, inp, dt) => boatStep(b, inp, dt, waterAt, surface) }
}
