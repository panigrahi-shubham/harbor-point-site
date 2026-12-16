// Two-wheelers: the Trail Bike (a motorbike) and the Hollow Cruiser (a bicycle).
// Each is a group facing +x: a lean group holds the frame, both wheels and the rider's seat.
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

export const KINDS = {
  moto: { name: 'Trail Bike', seat: [-0.22, 0.86], bar: [0.46, 1.02], wheel: 0.33, base: 0.72, accel: 1.15, limit: 1, boost: 1.12, quiet: false },
  cycle: { name: 'Hollow Cruiser', seat: [-0.2, 0.98], bar: [0.4, 1.05], wheel: 0.34, base: 0.55, accel: 0.42, limit: 0.3, boost: 1, quiet: true },
}
export const bikeMat = new T.MeshLambertMaterial({ vertexColors: true })
const glowMat = new T.MeshBasicMaterial({ color: 0xfff3cf })
const tint = new T.Color()
function paint(g, c) {
  tint.set(c)
  const a = new Float32Array(g.attributes.position.count * 3)
  for (let i = 0; i < a.length; i += 3) a.set([tint.r, tint.g, tint.b], i)
  g.setAttribute('color', new T.BufferAttribute(a, 3))
  if (g.index) g = g.toNonIndexed()
  return g
}
const up = new T.Vector3(0, 1, 0)
function box(list, c, w, h, d, x, y, z, rz = 0) {
  const g = new T.BoxGeometry(w, h, d)
  if (rz) g.rotateZ(rz)
  list.push(paint(g.translate(x, y, z), c))
}
// A tube between two points.
function tube(list, c, a, b, r) {
  const A = new T.Vector3(...a),
    B = new T.Vector3(...b),
    len = A.distanceTo(B)
  const g = new T.CylinderGeometry(r, r, len, 6, 1)
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(up, B.clone().sub(A).normalize()))
  g.translate((A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2)
  list.push(paint(g, c))
}
function wheel(r, width, tyre, rim, spokes) {
  const list = []
  const t = new T.TorusGeometry(r - 0.05, 0.05 + width * 0.25, 6, 18)
  list.push(paint(t, tyre))
  const hub = new T.CylinderGeometry(0.05, 0.05, width + 0.04, 8).rotateX(Math.PI / 2)
  list.push(paint(hub, rim))
  for (let i = 0; i < spokes; i++) {
    const a = (i / spokes) * Math.PI,
      g = new T.BoxGeometry(0.018, (r - 0.07) * 2, 0.018).rotateZ(a)
    list.push(paint(g, rim))
  }
  return new T.Mesh(mergeGeometries(list), bikeMat)
}

export function bikeMesh(kind, color = 0xc0392b) {
  const k = KINDS[kind],
    obj = new T.Group(),
    lean = new T.Group()
  obj.add(lean)
  const f = [],
    dark = 0x24262a,
    steel = 0xa9adb3
  const r = k.wheel,
    L = k.base
  if (kind === 'moto') {
    // Engine, tank, seat, forks, swingarm, mudguards, exhaust and lamp.
    box(f, 0x3b3e43, 0.42, 0.3, 0.26, 0.02, 0.5, 0, 0)
    box(f, steel, 0.16, 0.16, 0.3, -0.05, 0.42, 0)
    box(f, color, 0.5, 0.22, 0.3, 0.16, 0.8, 0, -0.12)
    box(f, dark, 0.56, 0.08, 0.26, -0.26, 0.84, 0, 0.05)
    box(f, color, 0.36, 0.1, 0.22, -0.58, 0.82, 0, 0.18)
    box(f, color, 0.36, 0.05, 0.16, L + 0.04, r + 0.36, 0, 0.15)
    tube(f, steel, [L, r, -0.09], [0.42, 0.98, -0.09], 0.028)
    tube(f, steel, [L, r, 0.09], [0.42, 0.98, 0.09], 0.028)
    tube(f, dark, [-L, r, -0.08], [-0.05, 0.5, -0.08], 0.03)
    tube(f, dark, [-L, r, 0.08], [-0.05, 0.5, 0.08], 0.03)
    tube(f, dark, [-0.1, 0.55, 0], [0.42, 0.9, 0], 0.04)
    tube(f, steel, [0.1, 0.38, 0.17], [-0.6, 0.55, 0.17], 0.04)
    box(f, dark, 0.06, 0.04, 0.72, k.bar[0], k.bar[1], 0)
    box(f, dark, 0.1, 0.12, 0.16, 0.5, 0.92, 0)
  } else {
    // A step-through town bike: frame tubes, basket, seat, chain guard and crank.
    const bb = [0, 0.32, 0],
      seat = [-0.18, 0.88, 0],
      head = [0.38, 0.9, 0]
    tube(f, color, [-L, r, 0.06], bb, 0.02)
    tube(f, color, [-L, r, -0.06], bb, 0.02)
    tube(f, color, [-L, r, 0.06], seat, 0.018)
    tube(f, color, [-L, r, -0.06], seat, 0.018)
    tube(f, color, bb, [-0.2, 0.92, 0], 0.028)
    tube(f, color, bb, head, 0.03)
    tube(f, steel, [L, r, 0.05], head, 0.02)
    tube(f, steel, [L, r, -0.05], head, 0.02)
    tube(f, steel, head, [k.bar[0], k.bar[1], 0], 0.02)
    box(f, 0x5b3a26, 0.28, 0.06, 0.16, seat[0] - 0.02, seat[1] + 0.03, 0)
    box(f, dark, 0.05, 0.03, 0.6, k.bar[0], k.bar[1], 0)
    box(f, 0x8a6a42, 0.28, 0.18, 0.3, k.bar[0] + 0.2, 0.9, 0)
    box(f, dark, 0.36, 0.12, 0.02, -0.18, 0.34, 0.08)
  }
  const frame = new T.Mesh(mergeGeometries(f), bikeMat)
  frame.castShadow = true
  lean.add(frame)
  const wheels = []
  for (const x of [-L, L]) {
    const w = wheel(r, kind === 'moto' ? 0.14 : 0.05, 0x1c1c1e, kind === 'moto' ? 0x6b6f75 : steel, kind === 'moto' ? 3 : 8)
    w.position.set(x, r, 0)
    w.castShadow = true
    lean.add(w)
    wheels.push(w)
  }
  // Pedals turn with the crank on the bicycle.
  let crank = null
  if (kind === 'cycle') {
    const c = []
    box(c, dark, 0.03, 0.34, 0.03, 0, 0, 0.1)
    box(c, dark, 0.03, 0.34, 0.03, 0, 0, -0.1)
    box(c, dark, 0.1, 0.03, 0.1, 0, 0.17, 0.15)
    box(c, dark, 0.1, 0.03, 0.1, 0, -0.17, -0.15)
    crank = new T.Mesh(mergeGeometries(c), bikeMat)
    crank.position.set(0, 0.32, 0)
    lean.add(crank)
  }
  let lamp = null
  if (kind === 'moto') {
    lamp = new T.Mesh(new T.BoxGeometry(0.04, 0.1, 0.12), glowMat)
    lamp.position.set(0.56, 0.92, 0)
    lean.add(lamp)
  }
  obj.userData.bike = { kind, lean, wheels, crank, lamp, spin: 0, roll: 0 }
  return obj
}

// Turn the wheels and lean into corners. speed in m/s along the bike, turn in rad/s (positive left).
export function animateBike(obj, dt, speed, turn) {
  const u = obj.userData.bike
  const k = KINDS[u.kind]
  u.spin -= (speed / k.wheel) * dt
  for (const w of u.wheels) w.rotation.z = u.spin
  if (u.crank) u.crank.rotation.z = u.spin * 0.45
  // Positive x rotation tips the top towards +z, which is the bike's right.
  const want = Math.max(-0.55, Math.min(0.55, -turn * Math.abs(speed) * 0.07))
  u.roll += (want - u.roll) * Math.min(1, dt * 6)
  u.lean.rotation.x = u.roll
  return u
}
