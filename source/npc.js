// Pedestrians: they stroll the promenade, the beach and the town pavements, wave at Nico,
// jump out of the way of fast cars, and tumble (then get back up) if they are hit.
import { MAIN, MAIN_Z } from './hollow.js'
import * as T from 'three'
import { inEast, groundAt as eastGround, NONE } from './east.js'
import { makeHuman, animate, randomLook } from './people.js'

export function createNPCs(ctx, phys, rnd) {
  const { scene, shore, tangent, rows, streets } = ctx
  const { C, world, M, G, landEdge } = phys
  const list = []
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
  const SAND = -0.18
  // y: where the feet were, because over in the east there are bridges and tunnels.
  const groundAt = (x, z, y = 3) => {
    if (inEast(x, z)) {
      const h = eastGround(x, z, y + 1)
      if (h !== NONE) return h
    }
    return z > landEdge(x) + 1.9 ? SAND : 0.17
  }

  // A path maps a distance u to a point and a heading.
  function pose(path, u, out) {
    if (path.type === 'coast') {
      const t = tangent(u)
      out.x = u
      out.z = shore(u) + path.k / Math.cos(t)
      out.dx = Math.cos(t)
      out.dz = -Math.sin(t)
    } else if (path.type === 'loop') {
      // v21: round a block of Kingsway or Akari, k metres beside the line.
      const d = ((u % path.long) + path.long) % path.long,
        at = path.at
      let i = 1
      while (i < at.length - 1 && at[i] < d) i++
      const [ax, az] = path.ring[i - 1],
        [bx, bz] = path.ring[i],
        l = at[i] - at[i - 1] || 1,
        t = (d - at[i - 1]) / l
      out.dx = (bx - ax) / l
      out.dz = (bz - az) / l
      out.x = ax + (bx - ax) * t - out.dz * path.k
      out.z = az + (bz - az) * t + out.dx * path.k
    } else if (path.type === 'row') {
      out.x = u
      out.z = path.z
      out.dx = 1
      out.dz = 0
    } else {
      out.x = path.x
      out.z = u
      out.dx = 0
      out.dz = 1
    }
    return out
  }
  const paths = []
  for (let i = 0; i < 16; i++) paths.push({ type: 'coast', k: -6.9 + rnd() * 1.3, min: -205, max: 196 })
  for (let i = 0; i < 10; i++) paths.push({ type: 'coast', k: 11 + rnd() * 19, min: -200, max: 175 })
  for (let i = 0; i < 22; i++) {
    const r = rows[i % rows.length],
      hw = r === -96 ? 6.5 : 4,
      end = Math.min(211, Math.sqrt((29 - r - 11) / 0.00208) - 42)
    paths.push({ type: 'row', z: r + (rnd() < 0.5 ? -1 : 1) * (hw + 0.95), min: -212, max: end - 8 })
  }
  // Villagers on the pavements of Pine Hollow's main street.
  for (let i = 0; i < 8; i++)
    paths.push({ type: 'row', z: MAIN_Z + (i % 2 ? 1 : -1) * (MAIN.half + 1.6), min: MAIN.x1 + 6, max: MAIN.x0 - 24 })
  for (let i = 0; i < 8; i++) {
    const x = streets[i % streets.length]
    paths.push({ type: 'col', x: x + (rnd() < 0.5 ? -1 : 1) * 4.95, min: -270, max: shore(x) - 12 })
  }

  const P = { x: 0, z: 0, dx: 1, dz: 0 }
  // The distance along a path that is closest to x, z.
  function nearestU(path, x, z) {
    if (path.type !== 'loop') return clamp(path.type === 'col' ? z : x, path.min, path.max)
    let best = 0,
      bd = Infinity
    for (let i = 1; i < path.at.length; i++) {
      const [ax, az] = path.ring[i - 1],
        [bx, bz] = path.ring[i],
        l = path.at[i] - path.at[i - 1] || 1,
        t = clamp(((x - ax) * (bx - ax) + (z - az) * (bz - az)) / (l * l), 0, 1),
        d = Math.hypot(ax + (bx - ax) * t - x, az + (bz - az) * t - z)
      if (d < bd) {
        bd = d
        best = path.at[i - 1] + l * t
      }
    }
    return best
  }
  // Somebody walks somewhere else from now on.
  function move(n, path, u) {
    n.path = path
    n.u = u
    n.off = 0
    n.y = 3
    place(n, 0)
  }
  function spawn(path, u, opts = {}) {
    const h = makeHuman(randomLook(rnd))
    scene.add(h.root)
    const n = {
      h,
      path,
      u,
      dir: rnd() < 0.5 ? -1 : 1,
      speed: 1.05 + rnd() * 0.55,
      cur: 0,
      off: opts.off || 0,
      offGoal: 0,
      mode: opts.flee ? 'flee' : 'walk',
      timer: opts.flee ? 3 : 4 + rnd() * 20,
      waveCd: rnd() * 5,
      hp: 30,
      // v15: about one in four will fight back if Nico starts something.
      tough: rnd() < 0.27,
      yaw: 0,
      body: null,
      x: 0,
      z: 0,
      y: 0,
    }
    list.push(n)
    place(n, 0)
    return n
  }
  paths.forEach((p) => spawn(p, p.min + rnd() * (p.max - p.min)))

  function place(n, dt) {
    pose(n.path, n.u, P)
    // The normal points to the left of the path direction.
    n.x = P.x - P.dz * n.off
    n.z = P.z + P.dx * n.off
    n.y = groundAt(n.x, n.z, n.y)
    n.h.root.position.set(n.x, n.y, n.z)
    n.dx = P.dx
    n.dz = P.dz
  }
  const yawTo = (a, b, k) => {
    let d = ((b - a + Math.PI) % (2 * Math.PI)) - Math.PI
    if (d < -Math.PI) d += 2 * Math.PI
    return a + d * k
  }

  function ragdoll(n, vx, vy, vz, by = null) {
    const b = new C.Body({
      mass: 65,
      material: M.prop,
      linearDamping: 0.1,
      angularDamping: 0.3,
      collisionFilterGroup: G.RAG,
      allowSleep: false,
    })
    b.addShape(new C.Box(new C.Vec3(0.24, 0.86, 0.16)))
    b.position.set(n.x, n.y + 0.92, n.z)
    b.quaternion.setFromAxisAngle(new C.Vec3(0, 1, 0), n.yaw)
    b.velocity.set(vx, vy, vz)
    b.angularVelocity.set((rnd() - 0.5) * 8, (rnd() - 0.5) * 6, (rnd() - 0.5) * 8)
    world.addBody(b)
    n.body = b
    n.mode = 'rag'
    n.timer = 2.2
    n.h.shadow.visible = false
    ctx.onHit && ctx.onHit(n, by)
  }
  const q = new T.Quaternion(),
    up = new T.Quaternion(),
    off = new T.Vector3()
  function getUp(n) {
    const b = n.body
    world.removeBody(b)
    n.body = null
    n.x = b.position.x
    n.z = b.position.z
    if (b.position.y < -0.8 || (Math.abs(n.x) > 300 && !inEast(n.x, n.z))) {
      // Fell into the sea: walk back out of the water from the path.
      n.off = 0
      n.mode = 'walk'
      n.h.root.quaternion.identity()
      place(n, 0)
      n.h.shadow.visible = true
      return
    }
    n.mode = 'getup'
    n.timer = 0.8
    if (n.hp <= 0) {
      // Back on their feet after being shot down, and running.
      n.hp = 30
      n.scared = true
    }
    n.from = n.h.root.quaternion.clone()
    const e = new T.Euler().setFromQuaternion(n.from, 'YXZ')
    n.yaw = e.y
    n.y = groundAt(n.x, n.z, b.position.y)
    rejoin(n)
  }
  // Pick the path back up from wherever the person is now.
  function rejoin(n) {
    n.u = nearestU(n.path, n.x, n.z)
    pose(n.path, n.u, P)
    n.off = clamp((n.x - P.x) * -P.dz + (n.z - P.z) * P.dx, -12, 12)
  }
  // v15: modes off the path. 'fight' and 'follow' walk to n.goal; 'return' walks back to the
  // path after being let go; 'cower' stands with hands up. The game sets n.goal each frame.
  const FREE = new Set(['fight', 'follow', 'return', 'cower'])
  const isFree = (n) => FREE.has(n.mode)
  function setMode(n, mode, timer = 6) {
    if (n.mode === 'rag' || n.mode === 'getup') return false
    const was = isFree(n)
    if (!FREE.has(mode) && was) {
      // Too far from the path to snap back: walk back first.
      const g = pathPoint(n)
      if (Math.hypot(g.x - n.x, g.z - n.z) > 3 && mode === 'walk') {
        n.mode = 'return'
        n.goal = g
        return true
      }
      rejoin(n)
    }
    n.mode = mode
    n.timer = timer
    n.windup = 0
    n.h.torso.rotation.y = 0
    if (!FREE.has(mode)) n.goal = null
    return true
  }
  function pathPoint(n) {
    pose(n.path, nearestU(n.path, n.x, n.z), P)
    return { x: P.x, z: P.z }
  }
  const eyeA = new T.Vector3(),
    eyeB = new T.Vector3()
  function freeStep(n, dt, info) {
    n.stagger = Math.max(0, (n.stagger || 0) - dt)
    n.cool = (n.cool || 0) - dt
    n.strikeT = Math.max(0, (n.strikeT || 0) - dt)
    let speed = 0
    const g = n.goal
    if (n.mode === 'cower') {
      n.timer -= dt
      if (n.timer < 0) setMode(n, 'flee', 7)
    } else if (g && n.stagger <= 0 && !n.windup) {
      const dx = g.x - n.x,
        dz = g.z - n.z,
        d = Math.hypot(dx, dz) || 1
      const stop = n.mode === 'fight' ? 1.0 : n.mode === 'return' ? 0.5 : 2.2
      if (d > stop) {
        speed = d > 7 ? 4.4 : n.mode === 'fight' ? 2.4 : 1.7
        const stepLen = Math.min(speed * dt, d - stop),
          nx = n.x + (dx / d) * stepLen,
          nz = n.z + (dz / d) * stepLen
        // Walls stop them, and nobody wades out to sea.
        const eyes = n.y + 0.73
        eyeA.set(n.x, eyes, n.z)
        eyeB.set(nx + (dx / d) * 0.4, eyes, nz + (dz / d) * 0.4)
        const over = inEast(nx, nz) && eastGround(nx, nz, n.y + 1) !== NONE
        const wet = !over && phys.sandEdge && nx > -262 && nx < 241 && nz > phys.sandEdge(nx) - 1
        if (!wet && !phys.rayHit(eyeA, eyeB, G.STATIC)) {
          n.x = nx
          n.z = nz
        } else speed = 0
      } else if (n.mode === 'return') {
        rejoin(n)
        n.mode = 'walk'
        n.timer = 6 + rnd() * 10
        n.goal = null
      }
      n.yaw = yawTo(n.yaw, Math.atan2(dx, dz), Math.min(1, dt * 8))
      if (n.mode === 'fight' && d < 1.55 && n.cool <= 0) {
        n.windup = 0.45
        n.cool = 1.1 + rnd() * 0.8
      }
    }
    if (n.windup > 0) {
      n.windup -= dt
      if (n.windup <= 0) {
        n.windup = 0
        n.strikeT = 0.22
        ctx.onStrike?.(n)
      }
    }
    n.y = groundAt(n.x, n.z, n.y)
    n.h.root.position.set(n.x, n.y, n.z)
    n.h.root.rotation.set(0, n.yaw, 0)
    n.cur = speed
    if (info.camDist2(n.x, n.z) > 120 * 120) return
    animate(n.h, dt, speed, {})
    const h = n.h
    h.torso.rotation.y = 0
    if (n.mode === 'cower') {
      h.arms[0].rotation.x = h.arms[1].rotation.x = -2.9
      h.torso.rotation.x = 0.25
    } else if (n.mode === 'fight') {
      h.arms[0].rotation.x = h.arms[1].rotation.x = -1.55
      h.arms[0].rotation.z = 0.45
      h.arms[1].rotation.z = -0.45
      if (n.windup > 0) {
        h.arms[0].rotation.x = -0.9
        h.arms[0].rotation.z = 0.9
        h.torso.rotation.y = 0.4
      } else if (n.strikeT > 0) {
        h.arms[0].rotation.x = -1.65
        h.arms[0].rotation.z = 0
        h.torso.rotation.y = -0.35
      }
    }
    if (n.stagger > 0) {
      h.torso.rotation.x = -0.4
      h.head.rotation.x = -0.3
    }
  }

  const tmpV = new T.Vector3()
  function update(dt, info) {
    const { hero, hazards } = info
    for (let n of list) {
      if (n.mode === 'rag') {
        const b = n.body
        n.h.root.quaternion.set(b.quaternion.x, b.quaternion.y, b.quaternion.z, b.quaternion.w)
        off.set(0, 0.92, 0).applyQuaternion(n.h.root.quaternion)
        n.h.root.position.set(b.position.x - off.x, b.position.y - off.y, b.position.z - off.z)
        n.timer -= dt
        if ((n.timer < 0 && b.velocity.length() < 0.6) || n.timer < -5) getUp(n)
        continue
      }
      if (n.mode === 'getup') {
        n.timer -= dt
        const k = 1 - Math.max(0, n.timer) / 0.8
        up.setFromAxisAngle(tmpV.set(0, 1, 0), n.yaw)
        n.h.root.quaternion.slerpQuaternions(n.from, up, k * k * (3 - 2 * k))
        n.h.root.position.set(n.x, n.y, n.z)
        animate(n.h, dt, 0, {})
        if (n.timer <= 0) {
          n.mode = 'walk'
          n.h.shadow.visible = true
        }
        continue
      }
      // Struck by a car?
      let hit = null,
        threat = null,
        threatD = 11
      for (let c of hazards) {
        const p = c.body.position,
          dx = n.x - p.x,
          dz = n.z - p.z
        if (dx * dx + dz * dz > 400) continue
        const lx = dx * c.fx + dz * c.fz,
          lz = dx * c.sx + dz * c.sz
        if (Math.abs(lx) < 2.45 && Math.abs(lz) < 1.15 && Math.abs(n.y + 0.4 - p.y) < 1) {
          hit = c
          break
        }
        // A car heading this way: step aside.
        const along = lx * Math.sign(c.vf)
        if (c.speed > 4 && along > 0 && along < threatD && Math.abs(lz) < 3.2) {
          threat = c
          threatD = along
          n.threatSide = lz >= 0 ? 1 : -1
          n.threatSx = c.sx
          n.threatSz = c.sz
        }
      }
      if (hit) {
        const v = hit.body.velocity
        ragdoll(n, v.x * 1.05 + (rnd() - 0.5), 3 + hit.speed * 0.18, v.z * 1.05 + (rnd() - 0.5), hit.body)
        continue
      }
      if (isFree(n)) {
        freeStep(n, dt, info)
        continue
      }
      if (threat && n.mode !== 'flee') {
        n.mode = 'flee'
        n.timer = 1.6
      }
      n.waveCd -= dt
      const jx = hero.x - n.x,
        jz = hero.z - n.z,
        jd = Math.hypot(jx, jz)
      if (n.mode === 'walk' && hero.onFoot && jd < 2.6 && hero.speed < 1 && n.waveCd <= 0) {
        n.mode = 'wave'
        n.timer = 2.6
        n.waveCd = 25
        ctx.onGreet && ctx.onGreet(n)
      }
      // Step around Nico when he walks into someone.
      if (hero.onFoot && jd < 0.75 && jd > 0.01) {
        n.off += (-jx * -n.dz + -jz * n.dx) > 0 ? dt * 2 : -dt * 2
      }

      let speed = 0
      n.timer -= dt
      if (n.mode === 'walk') {
        speed = n.speed
        if (n.timer < 0) {
          if (rnd() < 0.35) {
            n.mode = 'idle'
            n.timer = 2 + rnd() * 5
          } else {
            n.timer = 6 + rnd() * 20
            if (rnd() < 0.25) n.dir *= -1
          }
        }
      } else if (n.mode === 'idle') {
        if (n.timer < 0) {
          n.mode = 'walk'
          n.timer = 6 + rnd() * 20
        }
      } else if (n.mode === 'wave') {
        if (n.timer < 0) n.mode = 'walk'
      } else if (n.mode === 'flee') {
        speed = 4.3
        if (threat) {
          // Run sideways, away from the car's path.
          const s = n.threatSide || 1
          const sx = n.threatSx * s,
            sz = n.threatSz * s
          n.off += (sx * -n.dz + sz * n.dx) * 4.3 * dt
          n.off = clamp(n.off, -9, 9)
          speed = 0.6
        }
        if (n.timer < 0) {
          n.mode = 'walk'
          n.scared = false
        }
      }
      n.cur += (speed - n.cur) * Math.min(1, dt * 5)
      if (n.mode === 'walk' || (n.mode === 'flee' && !threat)) {
        const scale = n.path.type === 'coast' ? Math.cos(tangent(n.u)) : 1
        n.u += n.dir * n.cur * dt * scale
        if (n.u < n.path.min) {
          n.u = n.path.min
          n.dir = 1
        }
        if (n.u > n.path.max) {
          n.u = n.path.max
          n.dir = -1
        }
        if (n.mode === 'walk') n.off *= 1 - Math.min(1, dt * 0.35)
      }
      place(n, dt)
      // Face the walking direction, or Nico while waving.
      let goal = Math.atan2(n.dx * n.dir, n.dz * n.dir)
      if (n.mode === 'wave') goal = Math.atan2(jx, jz)
      if (n.mode === 'flee' && threat) goal = Math.atan2(threat.fx * Math.sign(threat.vf || 1), threat.fz * Math.sign(threat.vf || 1)) + Math.PI
      n.yaw = yawTo(n.yaw, goal, Math.min(1, dt * 6))
      n.h.root.rotation.set(0, n.yaw, 0)
      if (info.camDist2(n.x, n.z) < 180 * 180)
        animate(n.h, dt, n.mode === 'flee' && !threat ? 4.3 : n.cur, { wave: n.mode === 'wave' })
    }
  }
  function spawnDriver(x, z, path) {
    const n = spawn(path, nearestU(path, x, z), { flee: true })
    pose(path, n.u, P)
    n.off = clamp((x - P.x) * -P.dz + (z - P.z) * P.dx, -12, 12)
    n.dir = rnd() < 0.5 ? 1 : -1
    place(n, 0)
    return n
  }
  // Shot: returns true if this knocks them down.
  function shoot(n, dmg, dx, dz) {
    if (n.mode === 'rag' || n.mode === 'getup') return false
    n.hp -= dmg
    if (isFree(n)) rejoin(n)
    if (n.hp > 0) {
      n.mode = 'flee'
      n.timer = 8
      n.goal = null
      return false
    }
    ragdoll(n, dx * 2.5, 1.5, dz * 2.5)
    n.timer = 18 + rnd() * 10
    return true
  }
  // Gunfire or an explosion: everyone nearby runs away from it along their path.
  function panic(x, z, r) {
    for (const n of list) {
      if (n.mode === 'rag' || n.mode === 'getup' || isFree(n)) continue
      const dx = n.x - x,
        dz = n.z - z
      if (dx * dx + dz * dz > r * r) continue
      n.mode = 'flee'
      n.timer = 7 + rnd() * 5
      n.dir = dx * n.dx + dz * n.dz >= 0 ? 1 : -1
    }
  }
  // v15: a punch or kick from Nico (or someone fighting for him). Returns 'down', 'hurt' or null.
  function punch(n, dmg, dx, dz, push = 2, knock = false) {
    if (n.mode === 'rag' || n.mode === 'getup') return null
    n.hp -= dmg
    if (n.hp <= 0 || knock) {
      const out = n.hp <= 0
      if (isFree(n)) rejoin(n)
      ragdoll(n, dx * push, 1.6 + push * 0.25, dz * push)
      n.timer = out ? 7 + rnd() * 5 : 1.8
      if (out) n.angry = false
      return 'down'
    }
    n.stagger = 0.35
    n.windup = 0
    return 'hurt'
  }
  return { list, update, spawnDriver, paths, ragdoll, shoot, panic, punch, setMode, isFree, move }
}
