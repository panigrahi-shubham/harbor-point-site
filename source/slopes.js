// Snowcap Peak in the world: the chairlift, the run's marker poles and gates, and the skiing itself.
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { RUN, HALF, NET, LENGTH, LIFT, along, nearest, liftPoint, liftLength, pisteHeight } from './snowpeak.js'

const { hypot, max, min, sin, cos, atan2, exp, abs } = Math
const clamp = (v, a, b) => min(b, max(a, v))

// ---------- Skiing ----------
// A skier slides over the height field. Gravity pulls down the slope, the skis' edges stop most
// sideways sliding, and snow friction and air drag slow you. Controls: steer -1..1 (positive turns
// right), brake (snowplough), push (poling, only useful when slow), tuck (less drag), jump.
export const SKI = { g: 9.8, grip: 5.5, mu: 0.05, drag: 0.0062, tuckDrag: 0.0034, plough: 5.5, pole: 3.2, turn: 1.75, cap: 30 }
export function newSkier(x, z, yaw, ground) {
  return { x, z, y: ground(x, z), vx: sin(yaw) * 2, vz: cos(yaw) * 2, vy: 0, yaw, air: false, airTime: 0, crash: 0, land: 0 }
}
export function skiStep(S, inp, dt, ground) {
  const e = 0.6,
    h = ground(S.x, S.z)
  const gx = (ground(S.x + e, S.z) - ground(S.x - e, S.z)) / (2 * e),
    gz = (ground(S.x, S.z + e) - ground(S.x, S.z - e)) / (2 * e)
  const fx = sin(S.yaw),
    fz = cos(S.yaw)
  let speed = hypot(S.vx, S.vz)
  // Steering: turn the skis, faster when slow.
  S.yaw -= (inp.steer || 0) * SKI.turn * (S.air ? 0.4 : 1) * (1 / (1 + speed / 40)) * dt
  if (!S.air) {
    // Gravity along the slope (horizontal part of the downhill pull).
    const k = SKI.g / (1 + gx * gx + gz * gz)
    S.vx -= gx * k * dt
    S.vz -= gz * k * dt
    // Edges: bleed off sideways speed, keeping most of it by turning it into forward speed.
    let vf = S.vx * fx + S.vz * fz,
      vs = S.vx * fz - S.vz * fx
    const lost = vs * (1 - exp(-SKI.grip * dt))
    vs -= lost
    vf += Math.sign(vf || 1) * abs(lost) * 0.55
    if (inp.push && abs(vf) < 7) vf += SKI.pole * dt
    // Snow friction and the snowplough.
    const fric = (SKI.mu * SKI.g + (inp.brake ? SKI.plough : 0)) * dt
    vf = abs(vf) <= fric ? 0 : vf - Math.sign(vf) * fric
    S.vx = vf * fx + vs * fz
    S.vz = vf * fz - vs * fx
    // Deep snow away from the groomed run.
    const off = nearest(S.x, S.z).d - HALF - 6
    if (off > 0) {
      const slow = exp(-min(2.5, off * 0.05) * dt)
      S.vx *= slow
      S.vz *= slow
    }
  }
  speed = hypot(S.vx, S.vz)
  const drag = (inp.tuck ? SKI.tuckDrag : SKI.drag) * speed * dt
  S.vx *= 1 - min(0.5, drag)
  S.vz *= 1 - min(0.5, drag)
  speed = hypot(S.vx, S.vz)
  if (speed > SKI.cap) {
    S.vx *= SKI.cap / speed
    S.vz *= SKI.cap / speed
  }
  const ox = S.x,
    oz = S.z
  S.x += S.vx * dt
  S.z += S.vz * dt
  // Safety nets along both sides of the run keep you off the cliffs.
  const n = nearest(S.x, S.z)
  S.net = 0
  if (n.d > NET) {
    const a = along(n.s),
      dx = S.x - a.x,
      dz = S.z - a.z,
      l = hypot(dx, dz) || 1
    S.x = a.x + (dx / l) * NET
    S.z = a.z + (dz / l) * NET
    const out = (S.vx * dx + S.vz * dz) / l
    if (out > 0) {
      S.net = out
      S.vx -= (dx / l) * out * 1.3
      S.vz -= (dz / l) * out * 1.3
    }
  }
  const nh = ground(S.x, S.z)
  S.land = 0
  if (!S.air) {
    if (inp.jump) {
      S.vy = (nh - h) / dt + 5.2
      S.air = true
      S.airTime = 0
      S.y = h + 0.02
    } else {
      // Follow the ground unless it falls away faster than you can drop: then you fly.
      const vy = (nh - h) / dt,
        ballistic = S.y + S.vy * dt - 0.5 * SKI.g * dt * dt
      if (nh < ballistic - 0.06 && S.vy - vy > 3) {
        S.air = true
        S.airTime = 0
        S.y = ballistic
        S.vy -= SKI.g * dt
      } else {
        S.y = nh
        S.vy = vy
      }
    }
  }
  if (S.air) {
    S.airTime += dt
    S.vy -= SKI.g * dt
    S.y += S.vy * dt
    if (S.y <= nh) {
      // Landing: how hard depends on how steeply you meet the slope.
      const slopeVy = (nh - ground(ox, oz)) / dt
      S.land = max(0, slopeVy - S.vy)
      S.y = nh
      S.vy = slopeVy
      S.air = false
    }
  }
  return S
}

// ---------- Building it ----------
export function buildSlopes(scene, ground) {
  const lambert = new T.MeshLambertMaterial({ vertexColors: true })
  const tint = new T.Color()
  const colored = (g, c) => {
    if (g.index) g = g.toNonIndexed()
    tint.set(c)
    const a = new Float32Array(g.attributes.position.count * 3)
    for (let i = 0; i < a.length; i += 3) a.set([tint.r, tint.g, tint.b], i)
    g.setAttribute('color', new T.BufferAttribute(a, 3))
    return g
  }
  const parts = []
  const box = (x, y, z, w, h, d, c, yaw = 0) =>
    parts.push(colored(new T.BoxGeometry(w, h, d).rotateY(yaw).translate(x, y, z), c))
  const up = new T.Vector3(0, 1, 0)
  const rod = (a, b, r, c) => {
    const A = new T.Vector3(...a),
      B = new T.Vector3(...b)
    const g = new T.CylinderGeometry(r, r, A.distanceTo(B), 6)
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(up, B.clone().sub(A).normalize()))
    g.translate((A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2)
    parts.push(colored(g, c))
  }

  // The lift line: towers go wherever the cable would come too close to the snow.
  const [ax, az] = LIFT.bottom,
    [bx, bz] = LIFT.top
  const dirX = (bx - ax) / liftLength,
    dirZ = (bz - az) / liftLength
  const yaw = atan2(dirX, dirZ),
    sideX = dirZ,
    sideZ = -dirX
  const g0 = (u) => {
    const p = liftPoint(u)
    return ground(p.x, p.z)
  }
  const supports = [
    [0, max(0.2, g0(0)) + 6.2],
    [1, g0(1) + 6.2],
  ]
  const cableAt = (u) => {
    for (let i = 0; i < supports.length - 1; i++) {
      const [u0, h0] = supports[i],
        [u1, h1] = supports[i + 1]
      if (u <= u1) {
        const t = (u - u0) / (u1 - u0 || 1)
        return h0 + (h1 - h0) * t - sin(t * Math.PI) * 0.9
      }
    }
    return supports[supports.length - 1][1]
  }
  for (let pass = 0; pass < 14; pass++) {
    let worst = 0,
      wu = -1
    for (let u = 0.02; u < 0.98; u += 0.005) {
      const need = g0(u) + 6.5 - cableAt(u)
      if (need > worst) (worst = need), (wu = u)
    }
    if (wu < 0) break
    supports.push([wu, g0(wu) + 10.5])
    supports.sort((a, b) => a[0] - b[0])
  }
  const towers = supports.slice(1, -1)
  for (const [u, hTop] of towers) {
    const p = liftPoint(u),
      base = g0(u) - 0.5
    rod([p.x, base, p.z], [p.x, hTop + 0.4, p.z], 0.28, 0x6d747c)
    box(p.x, hTop + 0.5, p.z, 4.2, 0.3, 0.35, 0x4d545b, yaw)
    box(p.x, base + 0.3, p.z, 1.6, 0.6, 1.6, 0x8d9196)
  }
  // Stations: a hut, a canopy over the bull wheel, and a sign.
  const station = (u, top) => {
    const p = liftPoint(u),
      y = top ? g0(u) : max(0.17, g0(u)),
      back = top ? 1 : -1
    const cx = p.x + dirX * back * 4,
      cz = p.z + dirZ * back * 4
    box(cx, y + 0.15, cz, 9, 0.3, 11, 0x9aa0a6, yaw)
    // A concrete footing down to the lowest ground under the deck.
    let low = y
    for (const a of [-4.5, 4.5]) for (const b of [-5.5, 5.5]) low = min(low, ground(cx + sideX * a + dirX * b, cz + sideZ * a + dirZ * b))
    if (low < y - 0.2) box(cx, (y + low) / 2 - 0.5, cz, 8.6, y - low + 1, 10.6, 0x8d9196, yaw)
    box(cx + sideX * 6, y + 1.6, cz + sideZ * 6, 3.2, 3.2, 3.6, 0xb5462f, yaw)
    box(cx + sideX * 6, y + 3.4, cz + sideZ * 6, 3.8, 0.35, 4.2, 0x3a3f45, yaw)
    for (const s of [-1, 1])
      for (const f of [-1, 1]) rod([cx + sideX * s * 2.4 + dirX * f * 3, y, cz + sideZ * s * 2.4 + dirZ * f * 3], [cx + sideX * s * 2.4 + dirX * f * 3, y + 6.6, cz + sideZ * s * 2.4 + dirZ * f * 3], 0.14, 0x5c636a)
    box(cx, y + 6.75, cz, 5.6, 0.3, 7.2, 0x3a3f45, yaw)
    const wheelY = (top ? g0(1) : max(0.2, g0(0))) + 6.2
    parts.push(colored(new T.CylinderGeometry(1.7, 1.7, 0.25, 18).translate(p.x, wheelY - 0.3, p.z), 0x2f3439))
    return { x: p.x, y, z: p.z }
  }
  const bottom = station(0, false),
    topSt = station(1, true)

  // Cables, up one side and down the other.
  const cableMat = new T.LineBasicMaterial({ color: 0x23272b })
  for (const s of [-1, 1]) {
    const pts = []
    for (let u = 0; u <= 1.0001; u += 0.01) {
      const p = liftPoint(u)
      pts.push(new T.Vector3(p.x + sideX * s * 1.7, cableAt(u), p.z + sideZ * s * 1.7))
    }
    scene.add(new T.Line(new T.BufferGeometry().setFromPoints(pts), cableMat))
  }

  // Marker poles down both edges of the run, and a start banner at the top.
  for (let s = 6; s < LENGTH - 4; s += 16) {
    const a = along(s)
    for (const side of [-1, 1]) {
      const x = a.x + a.dz * side * (HALF + 0.8),
        z = a.z - a.dx * side * (HALF + 0.8),
        y = ground(x, z)
      rod([x, y - 0.2, z], [x, y + 1.5, z], 0.045, (s / 16) % 2 < 1 ? 0xf06a1d : 0x1d58c4)
    }
  }
  for (let s = 0; s < LENGTH - 10; s += 6) {
    const a = along(s),
      b = along(s + 6)
    for (const side of [-1, 1]) {
      const x0 = a.x + a.dz * side * NET,
        z0 = a.z - a.dx * side * NET,
        x1 = b.x + b.dz * side * NET,
        z1 = b.z - b.dx * side * NET
      const y0 = ground(x0, z0),
        y1 = ground(x1, z1)
      rod([x0, y0 - 0.3, z0], [x0, y0 + 1.3, z0], 0.04, 0x3a3f45)
      const g = new T.BoxGeometry(hypot(x1 - x0, z1 - z0), 0.55, 0.03)
      const m = new T.Matrix4().lookAt(new T.Vector3(x0, y0, z0), new T.Vector3(x1, y1, z1), up)
      g.applyMatrix4(new T.Matrix4().makeRotationY(Math.PI / 2))
      g.applyMatrix4(m)
      g.translate((x0 + x1) / 2, (y0 + y1) / 2 + 0.95, (z0 + z1) / 2)
      parts.push(colored(g, 0xf58a3c))
    }
  }
  {
    const a = along(4),
      y = pisteHeight(4)
    for (const side of [-1, 1]) {
      const x = a.x + a.dz * side * 6,
        z = a.z - a.dx * side * 6
      rod([x, ground(x, z) - 0.2, z], [x, y + 3.6, z], 0.1, 0x3a3f45)
    }
    box(a.x, y + 3.4, a.z, 12, 0.9, 0.12, 0xd8432f, atan2(a.dx, a.dz))
    box(a.x, y + 3.4, a.z, 11, 0.4, 0.14, 0xfaf6ee, atan2(a.dx, a.dz))
  }
  const fixed = new T.Mesh(mergeGeometries(parts), lambert)
  fixed.castShadow = true
  fixed.receiveShadow = true
  scene.add(fixed)

  // Chairs travel round the loop.
  const chairParts = []
  const add = (g, c) => chairParts.push(colored(g, c))
  add(new T.BoxGeometry(0.06, 2.0, 0.06).translate(0, -1.0, 0), 0x3a3f45)
  add(new T.BoxGeometry(1.5, 0.1, 0.6).translate(0, -2.0, 0.1), 0x2f6fb0)
  add(new T.BoxGeometry(1.5, 0.6, 0.08).translate(0, -1.7, -0.18), 0x2f6fb0)
  add(new T.BoxGeometry(1.5, 0.05, 0.05).translate(0, -1.55, 0.55), 0x3a3f45)
  const chairGeo = mergeGeometries(chairParts)
  const spacing = 22,
    loop = liftLength * 2,
    count = Math.floor(loop / spacing)
  const chairs = new T.InstancedMesh(chairGeo, lambert, count)
  chairs.castShadow = true
  scene.add(chairs)
  const m4 = new T.Matrix4(),
    q = new T.Quaternion(),
    one = new T.Vector3(1, 1, 1),
    pos = new T.Vector3()
  const speed = liftLength / LIFT.ride
  let travel = 0
  function cablePoint(u, side, out) {
    const p = liftPoint(clamp(u, 0, 1))
    return out.set(p.x + sideX * side * 1.7, cableAt(clamp(u, 0, 1)), p.z + sideZ * side * 1.7)
  }
  function update(dt, near) {
    travel = (travel + dt * speed) % loop
    if (!near) return
    for (let i = 0; i < count; i++) {
      const d = (travel + i * spacing) % loop
      const goingUp = d < liftLength,
        u = goingUp ? d / liftLength : 1 - (d - liftLength) / liftLength
      cablePoint(u, goingUp ? 1 : -1, pos)
      q.setFromAxisAngle(up, yaw + (goingUp ? 0 : Math.PI))
      chairs.setMatrixAt(i, m4.compose(pos, q, one))
    }
    chairs.instanceMatrix.needsUpdate = true
  }
  update(0, true)
  // Nico's own chair, which carries him up.
  const ride = new T.Mesh(chairGeo, lambert)
  ride.visible = false
  scene.add(ride)
  return { update, cablePoint, ride, yaw, side: [sideX, sideZ], dir: [dirX, dirZ], bottom, top: topSt, towers: towers.length, cableAt }
}
export const RUN_START = () => {
  const a = along(2)
  return { x: a.x, z: a.z, yaw: atan2(a.dx, a.dz) }
}
export { RUN, LENGTH }
void cos
