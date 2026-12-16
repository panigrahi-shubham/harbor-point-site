// AI driving: turns a target point into throttle and steering, and backs out when stuck.
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

export function createPilot() {
  return { stuck: 0, reverse: 0, flipped: 0, revSteer: 0 }
}

// b: the car body. target: {x, z}. opts: { slowAt, stopAt, care } distances in metres.
export function steerTo(pilot, b, target, dt, opts = {}) {
  const q = b.quaternion
  // Car forward is local +x, its side is local +z.
  const fx = 1 - 2 * (q.y * q.y + q.z * q.z),
    fz = 2 * (q.x * q.z - q.w * q.y)
  const sx = 2 * (q.x * q.z + q.w * q.y),
    sz = 1 - 2 * (q.x * q.x + q.y * q.y)
  const dx = target.x - b.position.x,
    dz = target.z - b.position.z,
    dist = Math.hypot(dx, dz) || 1
  const f = (dx * fx + dz * fz) / dist,
    s = (dx * sx + dz * sz) / dist
  const angle = Math.atan2(s, f)
  const speed = Math.hypot(b.velocity.x, b.velocity.z)
  const vf = b.velocity.x * fx + b.velocity.z * fz
  let throttle = 1,
    steer = clamp(angle * 2.2, -1, 1),
    hand = false
  // Slow down for sharp turns.
  const corner = Math.abs(angle)
  const want = corner > 1.3 ? 9 : corner > 0.7 ? 15 : corner > 0.35 ? 24 : 99
  const cap = Math.min(want, opts.limitSpeed ?? 99)
  if (speed > cap) throttle = speed > cap + 4 ? -1 : 0
  if (opts.stopAt && dist < opts.stopAt) throttle = vf > 1 ? -1 : 0
  else if (opts.slowAt && dist < opts.slowAt && speed > dist * 0.8 + 4) throttle = -0.6
  // A target behind a slow car: turn around in a three-point turn.
  if (corner > 2.2 && speed < 6) {
    throttle = -1
    steer = -Math.sign(angle)
  }
  // Stuck against something: reverse with opposite lock for a moment.
  if (pilot.reverse > 0) {
    pilot.reverse -= dt
    return { throttle: -1, steer: pilot.revSteer, hand: false, boost: false, dist, angle }
  }
  if (throttle > 0 && speed < 1.2) pilot.stuck += dt
  else pilot.stuck = Math.max(0, pilot.stuck - dt * 2)
  if (pilot.stuck > 1.4) {
    pilot.stuck = 0
    pilot.reverse = 1.1
    pilot.revSteer = -Math.sign(angle || 1)
  }
  return { throttle, steer, hand, boost: !!opts.boost && corner < 0.3 && dist > 40, dist, angle }
}

// Walk a route of {x, z} points: advance once the car is close to the current one, or has
// driven past it along the road that leads to it.
export function nextOnRoute(route, idx, p, reach = 8) {
  while (idx < route.length - 1) {
    const a = route[idx],
      d = Math.hypot(a.x - p.x, a.z - p.z)
    if (d < reach) {
      idx++
      continue
    }
    if (idx > 0) {
      const prev = route[idx - 1],
        ix = a.x - prev.x,
        iz = a.z - prev.z,
        l = Math.hypot(ix, iz) || 1
      if (((p.x - a.x) * ix + (p.z - a.z) * iz) / l > 0) {
        idx++
        continue
      }
    } else if (d < 25) {
      // The first point is the nearest node, which may be just behind the car.
      const b = route[1],
        bx = b.x - a.x,
        bz = b.z - a.z
      if (((p.x - a.x) * bx + (p.z - a.z) * bz) / (bx * bx + bz * bz || 1) > 0.05) {
        idx++
        continue
      }
    }
    break
  }
  return idx
}

// The fastest a car may go now so it can still slow for the corners ahead on its route.
export function routeSpeed(route, idx, p, brake = 11) {
  let limit = 99,
    dist = 0,
    prev = p
  for (let i = idx; i < Math.min(route.length - 1, idx + 6); i++) {
    const a = route[i],
      b = route[i + 1]
    dist += Math.hypot(a.x - prev.x, a.z - prev.z)
    prev = a
    const inX = a.x - (i > idx ? route[i - 1].x : p.x),
      inZ = a.z - (i > idx ? route[i - 1].z : p.z),
      outX = b.x - a.x,
      outZ = b.z - a.z
    const turn = Math.abs(Math.atan2(inX * outZ - inZ * outX, inX * outX + inZ * outZ))
    if (turn < 0.25) continue
    const corner = turn > 1.2 ? 9 : turn > 0.7 ? 14 : 22
    limit = Math.min(limit, Math.sqrt(corner * corner + 2 * brake * dist))
    if (dist > 120) break
  }
  return limit
}

// A route point moved into the right-hand lane for the direction of travel.
export function laneTarget(route, idx, side = 2) {
  const a = route[idx],
    from = route[idx - 1] || a,
    to = idx > 0 ? a : route[idx + 1] || a
  const dx = to.x - from.x,
    dz = to.z - from.z,
    l = Math.hypot(dx, dz)
  if (!l) return a
  return { x: a.x - (dz / l) * side, z: a.z + (dx / l) * side }
}

// Look for a car in the way ahead and pick a side to pass it on. Returns a target moved
// sideways, and a speed limit if the car is too close to pass yet.
export function avoid(b, target, others) {
  const q = b.quaternion
  const fx = 1 - 2 * (q.y * q.y + q.z * q.z),
    fz = 2 * (q.x * q.z - q.w * q.y),
    sx = 2 * (q.x * q.z + q.w * q.y),
    sz = 1 - 2 * (q.x * q.x + q.y * q.y)
  let best = null
  for (const o of others) {
    const ob = o.body
    if (ob === b) continue
    const dx = ob.position.x - b.position.x,
      dz = ob.position.z - b.position.z
    if (dx * dx + dz * dz > 900) continue
    const along = dx * fx + dz * fz,
      lat = dx * sx + dz * sz
    if (along < 1.5 || along > 26 || Math.abs(lat) > 2.5) continue
    if (!best || along < best.along) best = { along, lat, ob }
  }
  if (!best) return { target, limit: 99 }
  const shift = best.lat >= 0 ? -3.8 : 3.8
  const their = best.ob.velocity.x * fx + best.ob.velocity.z * fz
  return {
    target: { x: target.x + sx * shift, z: target.z + sz * shift },
    limit: best.along < 9 ? Math.max(0, their) + best.along * 0.6 : 99,
  }
}
