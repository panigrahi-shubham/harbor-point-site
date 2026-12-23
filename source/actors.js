// Armed people on foot: police officers, gang members and guards. They walk towards the
// player, take cover behind nothing in particular, and shoot when they have a clear view.
import * as T from 'three'
import { inEast, groundAt, NONE } from './east.js'
import { makeHuman, animate } from './people.js'
import { G } from './physics.js'
import { capsule } from './arsenal.js'
export { capsule }

export const LOOKS = {
  police: { skin: 0xc68e6a, hair: 0x1b1511, top: 0x1d3557, shirt: 0xe9eef5, legs: 0x1a2433, shoes: 0x111111, cap: 0x14243d },
  gang: { skin: 0x9a6543, hair: 0x111111, top: 0x7b2d26, shirt: 0x2b2b2b, legs: 0x2a2a2e, shoes: 0xe8e6e0, cap: 0x7b2d26 },
  guard: { skin: 0xe0b08a, hair: 0x4a3626, top: 0x3c4a3a, shirt: 0xd9d4c5, legs: 0x2e3329, shoes: 0x111111, cap: 0x2e3329 },
  tactical: { skin: 0xb07a55, hair: 0x1b1511, top: 0x2a3038, shirt: 0x1c2026, legs: 0x22272d, shoes: 0x111111, cap: 0x14171b },
  courier: { skin: 0x8d5a3b, hair: 0x1b1511, top: 0xd99b3a, shirt: 0x222222, legs: 0x2f3b52, shoes: 0x1c1d20 },
}
const gunGeo = new T.BoxGeometry(0.07, 0.12, 0.3),
  gunMat = new T.MeshLambertMaterial({ color: 0x1a1a1c })

export function gunFor(h) {
  const g = new T.Mesh(gunGeo, gunMat)
  g.position.set(0, -0.64, 0.1)
  h.arms[0].add(g)
  return g
}

// v21: the ground is not flat everywhere any more. y: where the feet were.
function footing(x, z, y) {
  if (!inEast(x, z)) return 0.17
  const h = groundAt(x, z, y + 1.2)
  return h === NONE ? 0.17 : h
}
export function createActors({ scene, phys }) {
  const list = []
  const eye = new T.Vector3(),
    at = new T.Vector3()
  function spawn({ x, z, team, look, hp = 60, hostile = false, accuracy = 0.5, damage = 7, rate = 0.7, range = 34, yaw = 0, y = 3 }) {
    const h = makeHuman(LOOKS[look || team] || LOOKS.gang)
    gunFor(h)
    scene.add(h.root)
    const a = {
      h,
      team,
      hp,
      max: hp,
      hostile,
      accuracy,
      damage,
      rate,
      range,
      x,
      z,
      y: footing(x, z, y),
      yaw,
      mode: 'idle',
      cool: Math.random() * rate,
      los: false,
      losT: 0,
      down: 0,
      speed: 0,
      age: 0,
      side: Math.random() < 0.5 ? 1 : -1,
    }
    h.root.position.set(x, a.y, z)
    list.push(a)
    return a
  }
  function remove(a) {
    const i = list.indexOf(a)
    if (i >= 0) list.splice(i, 1)
    scene.remove(a.h.root)
  }
  // Returns true when this hit takes them down.
  function hit(a, dmg, dx = 0, dz = 0) {
    if (a.mode === 'down') return false
    a.hp -= dmg
    a.hostile = true
    a.x += dx * 0.15
    a.z += dz * 0.15
    if (a.hp > 0) return false
    a.mode = 'down'
    a.down = 0
    a.fallYaw = Math.atan2(dx, dz)
    return true
  }
  function clearTeam(team) {
    for (const a of [...list]) if (!team || a.team === team) remove(a)
  }
  // Can a walk from (x, z) one step along (dx, dz) go ahead without hitting a wall?
  function free(x, z, dx, dz, y) {
    eye.set(x, y + 0.73, z)
    at.set(x + dx * 1.2, y + 0.73, z + dz * 1.2)
    return !phys.rayHit(eye, at, G.STATIC)
  }

  // s: { player {x, y, z}, onFoot, hazards, shoot(a, target), alertAt }
  function update(dt, s) {
    const p = s.player
    for (const a of [...list]) {
      a.age += dt
      if (a.mode === 'down') {
        a.down += dt
        const k = Math.min(1, a.down * 3)
        a.h.root.rotation.set(-1.45 * k, a.fallYaw || a.yaw, 0, 'YXZ')
        a.h.root.position.set(a.x, a.y + 0.25 * k, a.z)
        animate(a.h, dt, 0, {})
        continue
      }
      // Struck by a moving car.
      for (const c of s.hazards) {
        const cp = c.body.position,
          dx = a.x - cp.x,
          dz = a.z - cp.z
        if (dx * dx + dz * dz > 25) continue
        const lx = dx * c.fx + dz * c.fz,
          lz = dx * c.sx + dz * c.sz
        if (Math.abs(lx) < 2.4 && Math.abs(lz) < 1.15 && c.speed > 3.5) {
          s.runOver?.(a, c)
          hit(a, (c.speed - 3) * 8, c.fx, c.fz)
          break
        }
      }
      if (a.mode === 'down') continue
      const dx = p.x - a.x,
        dz = p.z - a.z,
        d = Math.hypot(dx, dz) || 1
      a.losT -= dt
      if (a.losT <= 0) {
        a.losT = 0.25 + Math.random() * 0.1
        eye.set(a.x, a.y + 1.5, a.z)
        at.set(p.x, (p.y ?? 0) + 1.2, p.z)
        a.los = d < a.range + 15 && !phys.rayHit(eye, at, G.STATIC)
      }
      // Alerted by gunfire nearby.
      if (!a.hostile && s.alertAt && a.team !== 'police' && Math.hypot(s.alertAt.x - a.x, s.alertAt.z - a.z) < 35) a.hostile = true
      if (!a.hostile && a.team !== 'police' && d < 14 && a.los) a.hostile = true
      let want = 0,
        mx = dx / d,
        mz = dz / d
      const engaged = a.hostile || a.team === 'police'
      if (a.leaving) {
        // Walk away and vanish once nobody is looking.
        want = 1.6
        mx = -mx
        mz = -mz
      } else if (engaged) {
        const close = a.hostile ? 11 + (a.age % 7) : 1.6
        if (!a.los || d > close) want = d > 25 ? 4.2 : 2.6
        // Circle a little while shooting, so they are not sitting ducks.
        if (a.hostile && a.los && d < a.range) {
          want = Math.max(want, 1.1)
          const sx = -mz * a.side,
            sz = mx * a.side
          if (d < close) {
            mx = sx
            mz = sz
          }
          if (Math.random() < dt * 0.3) a.side *= -1
        }
      }
      if (want) {
        if (!free(a.x, a.z, mx, mz, a.y)) {
          // Try to step around the wall.
          const c = Math.cos(1.1 * a.side),
            sn = Math.sin(1.1 * a.side)
          const rx = mx * c - mz * sn,
            rz = mx * sn + mz * c
          if (free(a.x, a.z, rx, rz, a.y)) {
            mx = rx
            mz = rz
          } else {
            a.side *= -1
            want = 0
          }
        }
        a.x += mx * want * dt
        a.z += mz * want * dt
      }
      a.speed += (want - a.speed) * Math.min(1, dt * 6)
      const face = engaged && a.los && !a.leaving ? Math.atan2(dx, dz) : Math.atan2(mx, mz)
      let dy = face - a.yaw
      dy = Math.atan2(Math.sin(dy), Math.cos(dy))
      a.yaw += dy * Math.min(1, dt * 8)
      a.h.root.rotation.set(0, a.yaw, 0)
      a.y = footing(a.x, a.z, a.y)
      a.h.root.position.set(a.x, a.y, a.z)
      animate(a.h, dt, a.speed, {})
      const aiming = engaged && a.los && !a.leaving && (a.hostile || d < 6)
      if (aiming) {
        a.h.arms[0].rotation.x = -Math.PI / 2
        a.h.arms[0].rotation.z = 0
      }
      // Shoot.
      a.cool -= dt
      if (a.hostile && a.los && !a.leaving && d < a.range && a.cool <= 0 && Math.abs(dy) < 0.4) {
        a.cool = a.rate * (0.8 + Math.random() * 0.5)
        s.shoot(a, d)
      }
    }
  }
  // The person nearest to a ray (origin o, unit direction r) within reach, and how far along it.
  function pick(o, r, reach, filter = () => true) {
    let best = null,
      bt = reach
    for (const a of list) {
      if (!filter(a)) continue
      const hit = capsule(o, r, a.x, a.z, a.y, a.mode === 'down')
      if (hit !== null && hit < bt) {
        bt = hit
        best = a
      }
    }
    return best ? { a: best, t: bt } : null
  }
  return { list, spawn, remove, hit, update, pick, clearTeam }
}
