// The police helicopter: joins the chase at five stars, circles overhead with a searchlight,
// and a marksman in the door shoots at Nico. Enough bullets bring it down.
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

const { sin, cos, atan2, hypot, min, max, PI } = Math
export const HELI_HP = 420
export const ORBIT = 30,
  ALTITUDE = 34

function heliMesh() {
  const tint = new T.Color()
  const parts = []
  const add = (g, c) => {
    if (g.index) g = g.toNonIndexed()
    tint.set(c)
    const a = new Float32Array(g.attributes.position.count * 3)
    for (let i = 0; i < a.length; i += 3) a.set([tint.r, tint.g, tint.b], i)
    g.setAttribute('color', new T.BufferAttribute(a, 3))
    parts.push(g)
  }
  const navy = 0x1d2f4f,
    white = 0xe8ecf2,
    dark = 0x1a1d22
  // Forward is +x.
  add(new T.SphereGeometry(1.5, 12, 8).scale(1.6, 1, 1), navy)
  add(new T.BoxGeometry(2.6, 0.5, 2.6).translate(0.2, -0.15, 0), white)
  add(new T.SphereGeometry(1.1, 10, 6, 0, PI * 2, 0, PI / 2).scale(1.2, 0.9, 1.15).translate(1.1, 0.15, 0), 0x9ec3dc)
  add(new T.CylinderGeometry(0.22, 0.42, 5.4, 8).rotateZ(PI / 2).translate(-4.3, 0.35, 0), navy)
  add(new T.BoxGeometry(0.9, 1.4, 0.12).translate(-6.8, 1.0, 0), navy)
  add(new T.BoxGeometry(1.2, 0.1, 1.6).translate(-6.3, 0.5, 0), white)
  add(new T.CylinderGeometry(0.18, 0.18, 0.6, 8).translate(0, 1.6, 0), dark)
  for (const z of [-1.1, 1.1]) {
    add(new T.BoxGeometry(3.6, 0.1, 0.1).translate(0.1, -1.45, z), dark)
    add(new T.BoxGeometry(0.1, 0.6, 0.1).translate(1, -1.15, z), dark)
    add(new T.BoxGeometry(0.1, 0.6, 0.1).translate(-0.8, -1.15, z), dark)
  }
  const mat = new T.MeshLambertMaterial({ vertexColors: true })
  const body = new T.Mesh(mergeGeometries(parts), mat)
  body.castShadow = true
  const g = new T.Group()
  g.add(body)
  const bladeMat = new T.MeshLambertMaterial({ color: 0x15171a, transparent: true, opacity: 0.85 })
  const rotor = new T.Group()
  rotor.position.set(0, 1.95, 0)
  for (let i = 0; i < 4; i++) {
    const b = new T.Mesh(new T.BoxGeometry(6.2, 0.06, 0.32).translate(3.1, 0, 0), bladeMat)
    b.rotation.y = (i * PI) / 2
    rotor.add(b)
  }
  g.add(rotor)
  const tail = new T.Group()
  tail.position.set(-6.8, 1.0, 0.12)
  for (let i = 0; i < 2; i++) {
    const b = new T.Mesh(new T.BoxGeometry(1.3, 0.16, 0.04), bladeMat)
    b.rotation.z = (i * PI) / 2
    tail.add(b)
  }
  g.add(tail)
  // Searchlight: a soft cone pointing at the ground, and a red and blue strobe.
  const beamMat = new T.MeshBasicMaterial({ color: 0xfff4d6, transparent: true, opacity: 0.12, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide })
  const beam = new T.Mesh(new T.ConeGeometry(4, 1, 20, 1, true).translate(0, -0.5, 0), beamMat)
  beam.position.set(1.6, -0.8, 0)
  g.add(beam)
  const strobeR = new T.Mesh(new T.SphereGeometry(0.16, 6, 4), new T.MeshBasicMaterial({ color: 0xff2a2a }))
  const strobeB = new T.Mesh(new T.SphereGeometry(0.16, 6, 4), new T.MeshBasicMaterial({ color: 0x2a5bff }))
  strobeR.position.set(-1, -0.4, 1.35)
  strobeB.position.set(-1, -0.4, -1.35)
  g.add(strobeR, strobeB)
  return { g, rotor, tail, beam, beamMat, strobeR, strobeB }
}

export function createHeli(scene) {
  const m = heliMesh()
  m.g.visible = false
  scene.add(m.g)
  const h = {
    mode: 'off',
    hp: HELI_HP,
    x: 0,
    y: 0,
    z: 0,
    vx: 0,
    vz: 0,
    vy: 0,
    yaw: 0,
    angle: 0,
    cool: 3,
    seen: false,
    wait: 0,
    spin: 0,
    get active() {
      return h.mode === 'arrive' || h.mode === 'chase'
    },
  }
  const look = new T.Vector3(),
    at = new T.Vector3()
  // s: { stars, player {x, y, z}, clear(from, to) -> line of sight, shoot(h), crash(h) }
  function update(dt, s) {
    const p = s.player
    h.wait = max(0, h.wait - dt)
    if (h.mode === 'off') {
      if (s.stars >= 5 && h.wait <= 0) {
        // Fly in from out of sight, high up.
        const a = Math.random() * PI * 2
        h.x = p.x + cos(a) * 220
        h.z = p.z + sin(a) * 220
        h.y = p.y + ALTITUDE + 30
        h.vx = h.vz = h.vy = 0
        h.hp = HELI_HP
        h.mode = 'arrive'
        h.angle = a
        m.g.visible = true
        m.g.rotation.set(0, 0, 0)
      } else return h
    }
    if (h.mode === 'falling') {
      h.vy -= 9.8 * dt
      h.y += h.vy * dt
      h.x += h.vx * dt
      h.z += h.vz * dt
      h.spin += dt * 4
      m.g.rotation.set(0.3, h.yaw + h.spin, 0.25)
      if (h.y <= s.ground(h.x, h.z) + 1) {
        s.crash(h)
        h.mode = 'off'
        h.wait = 45
        m.g.visible = false
      }
      m.g.position.set(h.x, h.y, h.z)
      m.rotor.rotation.y += dt * 12
      return h
    }
    if (h.mode !== 'leave' && s.stars < 5) h.mode = 'leave'
    // Where it wants to be: circling the player, or climbing away.
    let tx, ty, tz
    if (h.mode === 'leave') {
      tx = h.x + (h.x - p.x)
      tz = h.z + (h.z - p.z)
      ty = h.y + 20
      if (hypot(h.x - p.x, h.z - p.z) > 320) {
        h.mode = 'off'
        m.g.visible = false
        return h
      }
    } else {
      h.angle += dt * 0.32
      tx = p.x + cos(h.angle) * ORBIT
      tz = p.z + sin(h.angle) * ORBIT
      ty = max(p.y, 0) + ALTITUDE
      if (h.mode === 'arrive' && hypot(h.x - tx, h.z - tz) < 30) h.mode = 'chase'
    }
    // Above the towers and hills under it and just ahead.
    if (s.tops) for (const u of [0, 1, 2]) ty = max(ty, s.tops(h.x + h.vx * u, h.z + h.vz * u) + 11)
    const fast = h.mode === 'arrive' ? 34 : 22
    const dx = tx - h.x,
      dz = tz - h.z,
      d = hypot(dx, dz) || 1,
      want = min(fast, d * 0.9)
    h.vx += ((dx / d) * want - h.vx) * min(1, dt * 1.4)
    h.vz += ((dz / d) * want - h.vz) * min(1, dt * 1.4)
    h.vy += ((ty - h.y) * 0.8 - h.vy) * min(1, dt * 1.5)
    h.x += h.vx * dt
    h.y += h.vy * dt
    h.z += h.vz * dt
    // Nose towards the player while circling, tilted in the direction of travel.
    const face = h.mode === 'leave' ? atan2(-h.vz, h.vx) : atan2(-(p.z - h.z), p.x - h.x)
    let dy = face - h.yaw
    dy = atan2(sin(dy), cos(dy))
    h.yaw += dy * min(1, dt * 1.5)
    const fwd = h.vx * cos(h.yaw) - h.vz * sin(h.yaw),
      side = h.vx * sin(h.yaw) + h.vz * cos(h.yaw)
    m.g.position.set(h.x, h.y, h.z)
    m.g.rotation.set(-side * 0.012, h.yaw, -fwd * 0.012, 'YXZ')
    m.rotor.rotation.y += dt * 28
    m.tail.rotation.z += dt * 40
    // Searchlight follows the player.
    look.set(p.x, max(0, p.y), p.z)
    m.g.updateMatrixWorld()
    at.setFromMatrixPosition(m.beam.matrixWorld)
    const len = at.distanceTo(look)
    m.beam.scale.set(1, len, 1)
    m.beam.quaternion.setFromUnitVectors(new T.Vector3(0, -1, 0), look.clone().sub(at).normalize().applyQuaternion(m.g.quaternion.clone().invert()))
    m.beamMat.opacity = 0.06 + 0.1 * s.night
    const on = Math.floor(performance.now() / 160) % 2
    m.strobeR.visible = !!on
    m.strobeB.visible = !on
    // It sees the player from up to 110 m with a clear line.
    h.seen = false
    if (h.mode === 'chase' || h.mode === 'arrive') {
      const dd = hypot(p.x - h.x, p.z - h.z)
      at.set(h.x, h.y - 1.5, h.z)
      look.set(p.x, p.y + 1, p.z)
      h.seen = dd < 110 && s.clear(at, look)
      h.cool -= dt
      if (h.mode === 'chase' && h.seen && h.cool <= 0) {
        h.cool = 1.4 + Math.random() * 0.8
        s.shoot(h)
      }
    }
    return h
  }
  // A bullet from o along unit r: distance to the helicopter body, or null.
  function pick(o, r, reach) {
    if (!h.active) return null
    const ox = h.x - o.x,
      oy = h.y - o.y,
      oz = h.z - o.z
    const t = ox * r.x + oy * r.y + oz * r.z
    if (t < 0 || t > reach) return null
    const d = hypot(ox - r.x * t, oy - r.y * t, oz - r.z * t)
    return d < 2.6 ? t : null
  }
  // Returns true when this shot brings it down.
  function hit(dmg) {
    if (!h.active) return false
    h.hp -= dmg
    if (h.hp > 0) return false
    h.mode = 'falling'
    h.vy = 2
    h.spin = 0
    return true
  }
  function reset() {
    h.mode = 'off'
    h.wait = 0
    m.g.visible = false
  }
  return { h, update, pick, hit, reset, mesh: m.g }
}
