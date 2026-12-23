// v21: life in Kingsway, Akari and on the East Hills roads.
//
// The town has fixed loops with fixed cars. Over here the streets are a net, so a small number of
// cars lives round the player: they appear out of sight, drive from crossing to crossing, stop at
// the lights, slow down for bends, and are taken away once they are far behind. The same goes for
// the cars at the kerb. The walkers are the town's own people: while the player is on an island
// nobody can see the town's pavements, so they come over and walk round the blocks here.
import { NODES, EDGES, PARKED, SIGNALS, loops, lanes, crossHalf, light, groundAt, NONE, onKingsway, onAkari, pastBridges } from './east.js'

const { min, max, abs, hypot, atan2, sin, cos, PI } = Math
const clamp = (v, a, b) => min(b, max(a, v))

// ---------- The net ----------
export const NET = (() => {
  const nodes = NODES.map((n, i) => ({ ...n, i, links: [] })),
    edges = []
  for (const [a, b] of EDGES) {
    const A = nodes[a],
      B = nodes[b],
      len = hypot(A.x - B.x, A.z - B.z)
    if (len < 0.5) continue
    A.links.push(B)
    B.links.push(A)
    const city = (A.tag === 'kingsway' || A.tag === 'akari') && A.tag === B.tag
    edges.push({ a: A, b: B, len, city, x: (A.x + B.x) / 2, z: (A.z + B.z) / 2 })
  }
  return { nodes, edges }
})()
const dir = (a, b) => {
  const l = hypot(b.x - a.x, b.z - a.z) || 1
  return [(b.x - a.x) / l, (b.z - a.z) / l]
}
const turn = (p, q) => abs(atan2(p[0] * q[1] - p[1] * q[0], p[0] * q[0] + p[1] * q[1]))

// A car's way through the net: points along its lane, made a little ahead of where it is.
export class Way {
  constructor(a, b, t, rnd, side = 0) {
    this.rnd = rnd
    this.side = side // which lane where there are two
    this.a = a
    this.b = b
    this.at = 0 // metres along the points
    this.end = false
    this.pts = []
    const [dx, dz] = dir(a, b),
      o = this.lane(a, b)
    this.put(a.x + (b.x - a.x) * t - dz * o, a.z + (b.z - a.z) * t + dx * o)
    this.extend(70)
  }
  // How far the lane lies to the right of the road's middle.
  lane(a, b) {
    const l = lanes(a, b)
    return l[min(l.length - 1, this.side)]
  }
  put(x, z, stop = null) {
    const q = this.pts[this.pts.length - 1],
      d = q ? hypot(x - q.x, z - q.z) : 0
    if (q && d < 0.05) return
    this.pts.push({ x, z, d: q ? q.d + d : 0, stop })
  }
  get long() {
    return this.pts[this.pts.length - 1].d
  }
  extend(ahead) {
    while (!this.end && this.long < this.at + ahead) {
      const { a, b } = this,
        d0 = dir(a, b),
        ways = b.links.filter((n) => n !== a)
      if (!ways.length) {
        // The net ends here (the road goes on into the town).
        const o = this.lane(a, b)
        this.put(b.x - d0[1] * o, b.z + d0[0] * o)
        this.end = true
        break
      }
      // Mostly straight on, sometimes round the corner.
      let c = ways[0]
      if (ways.length > 1) {
        const w = ways.map((n) => 0.35 + max(0, 1 - turn(d0, dir(b, n))) * 1.3)
        let r = this.rnd() * w.reduce((s, v) => s + v, 0)
        for (let i = 0; i < w.length; i++) if ((r -= w[i]) <= 0 || i === w.length - 1) {
          c = ways[i]
          break
        }
      }
      const d1 = dir(b, c),
        o0 = this.lane(a, b),
        o1 = this.lane(b, c),
        r0 = [-d0[1], d0[0]],
        r1 = [-d1[1], d1[0]],
        bend = turn(d0, d1),
        sign = SIGNALS.get(b.x + ',' + b.z)
      if (b.links.length > 2 || bend > 0.7) {
        const alongX = abs(d0[0]) > abs(d0[1]),
          city = b.tag === 'kingsway' || b.tag === 'akari',
          h0 = min(city ? crossHalf(b, alongX) + 3.4 : 6, hypot(a.x - b.x, a.z - b.z) * 0.48),
          h1 = min(city ? crossHalf(b, abs(d1[0]) > abs(d1[1])) + 2 : 6, hypot(c.x - b.x, c.z - b.z) * 0.48),
          p0 = [b.x - d0[0] * h0 + r0[0] * o0, b.z - d0[1] * h0 + r0[1] * o0],
          p2 = [b.x + d1[0] * h1 + r1[0] * o1, b.z + d1[1] * h1 + r1[1] * o1]
        this.put(p0[0], p0[1], sign === undefined ? null : { start: sign, axis: alongX ? 1 : 0 })
        if (bend > 0.2) {
          // Round the corner: a curve whose middle point is where the two lanes meet.
          const k = (h0 + h1) * 0.25,
            m = bend > 0.7 && bend < 2.4 ? [b.x + r0[0] * o0 + r1[0] * o1, b.z + r0[1] * o0 + r1[1] * o1] : [(p0[0] + p2[0]) / 2 + (d0[0] - d1[0]) * k, (p0[1] + p2[1]) / 2 + (d0[1] - d1[1]) * k]
          for (let i = 1; i < 6; i++) {
            const t = i / 6,
              u = 1 - t
            this.put(u * u * p0[0] + 2 * u * t * m[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * m[1] + t * t * p2[1])
          }
        }
        this.put(p2[0], p2[1])
      } else {
        const nx = r0[0] + r1[0],
          nz = r0[1] + r1[1],
          l = hypot(nx, nz) || 1,
          o = (o0 + o1) / 2
        this.put(b.x + (nx / l) * o, b.z + (nz / l) * o)
      }
      this.a = b
      this.b = c
    }
    // Forget what lies well behind.
    let k = 0
    while (k < this.pts.length - 2 && this.pts[k + 1].d < this.at - 12) k++
    if (k) this.pts.splice(0, k)
  }
  point(d, out) {
    const p = this.pts
    let i = 1
    while (i < p.length - 1 && p[i].d < d) i++
    const a = p[i - 1],
      b = p[i] || a,
      t = (d - a.d) / (b.d - a.d || 1)
    out.x = a.x + (b.x - a.x) * t
    out.z = a.z + (b.z - a.z) * t
    return out
  }
  // Metres to the next red or amber light, or Infinity.
  toLight(clock) {
    for (const p of this.pts) {
      const d = p.d - this.at
      if (d < 1.5 || !p.stop) continue
      if (d > 40) break
      const l = light(clock, p.stop.start, p.stop.axis)
      return l === 0 || (l === 1 && d > 9) ? d : Infinity
    }
    return Infinity
  }
}

const POINT = { x: 0, z: 0 },
  FRONT = { x: 0, z: 0 },
  BACK = { x: 0, z: 0 }

// ---------- Traffic, kerbs and pavements ----------
// g: what the game lends us (see game.js): makeCar, dropCar, parkCar, removeCar, npcs, rnd, seen.
export function createCityLife(g) {
  const { rnd, npcs, C } = g
  const active = [], // cars on the road
    spare = []
  let wait = 0,
    clock = 0,
    size = { cars: 22, kerb: 24, people: 26 }
  const SIZES = {
    high: { cars: 22, kerb: 24, people: 28 },
    balanced: { cars: 14, kerb: 14, people: 18 },
    phone: { cars: 8, kerb: 7, people: 10 },
  }

  // Where a car on the net is and which way it points; y is the road under its wheels.
  function pose(c) {
    const w = c.way
    w.point(w.at + 1.3, FRONT)
    w.point(w.at - 1.3, BACK)
    w.point(w.at, POINT)
    const top = c.y + 1.4
    let f = groundAt(FRONT.x, FRONT.z, top),
      b = groundAt(BACK.x, BACK.z, top)
    if (f === NONE) f = c.y
    if (b === NONE) b = c.y
    c.y = (f + b) / 2
    c.x = POINT.x
    c.z = POINT.z
    c.yaw = atan2(-(FRONT.z - BACK.z), FRONT.x - BACK.x)
    c.pitch = atan2(f - b, 2.6)
  }
  const qy = new C.Quaternion(),
    qz = new C.Quaternion(),
    Y = new C.Vec3(0, 1, 0),
    Z = new C.Vec3(0, 0, 1),
    off = new C.Vec3()
  // Put the body where the pose is. The car's own origin is on the road, its body a little above.
  function set(c, out) {
    qy.setFromAxisAngle(Y, c.yaw)
    qz.setFromAxisAngle(Z, c.pitch)
    qy.mult(qz, c.body.quaternion)
    c.body.quaternion.vmult(off.set(0, g.COM, 0), off)
    out.set(c.x + off.x, c.y - 0.02 + off.y, c.z + off.z)
  }
  // Fixed step, called for every car of ours that still drives itself.
  const next = new C.Vec3()
  function step(c, dt) {
    set(c, c.body.position)
    c.way.at += c.speed * dt
    pose(c)
    set(c, next)
    c.body.velocity.set((next.x - c.body.position.x) / dt, (next.y - c.body.position.y) / dt, (next.z - c.body.position.z) / dt)
    c.body.angularVelocity.setZero()
  }
  function start(c, e, t) {
    const back = rnd() < 0.5,
      a = back ? e.b : e.a,
      b = back ? e.a : e.b
    c.way = new Way(a, b, back ? 1 - t : t, rnd, rnd() < 0.5 ? 0 : 1)
    c.y = a.y + (b.y - a.y) * (back ? 1 - t : t)
    c.way.at = 1.4
    c.base = e.city ? 7 + rnd() * 2.5 : 10 + rnd() * 3
    c.speed = c.base * 0.7
    c.blocked = 0
    c.push = 0
    pose(c)
    set(c, c.body.position)
  }
  // Take a car off the road (it is kept for later).
  function rest(c) {
    const i = active.indexOf(c)
    if (i < 0 || c === g.mine()) return
    active.splice(i, 1)
    g.dropCar(c)
    spare.push(c)
  }
  const reachOf = () => clamp(g.view() * 0.85, 150, 330)

  function bring(me, near) {
    const reach = reachOf(),
      list = []
    let road = 0
    for (const e of NET.edges) {
      const d = hypot(e.x - me.x, e.z - me.z)
      if (d > reach || d < 30) continue
      const k = e.len * (e.city ? 1 : 0.35)
      road += k
      list.push([e, k])
    }
    const want = min(size.cars, Math.round((road / 55) * (g.hour() < 5 ? 0.5 : 1)))
    for (let tries = 0; active.length < want && tries < 10; tries++) {
      let r = rnd() * road,
        e = null
      for (const [x, k] of list)
        if ((r -= k) <= 0) {
          e = x
          break
        }
      if (!e) continue
      const t = 0.2 + rnd() * 0.6,
        x = e.a.x + (e.b.x - e.a.x) * t,
        z = e.a.z + (e.b.z - e.a.z) * t,
        d = hypot(x - me.x, z - me.z)
      // Not in plain view: behind the camera, or far off where the haze begins.
      if (!near && (d < 55 || (d < reach * 0.72 && g.seen(x, e.a.y + 1, z)))) continue
      if (g.cars.some((c) => hypot(c.body.position.x - x, c.body.position.z - z) < 14)) continue
      const c = spare.pop() || g.makeCar()
      start(c, e, t)
      g.addCar(c)
      active.push(c)
    }
  }

  // ---------- Cars at the kerb ----------
  // (In the Godot game a car looks along z, here along x.)
  const spots = PARKED().map(([x, y, z, yaw]) => ({ x, y, z, yaw: yaw + PI / 2, car: null, gone: 0 }))
  function kerbs(me) {
    let n = 0
    for (const s of spots) {
      if (!s.car) continue
      const p = s.car.body.position,
        mine = s.car.state === 'parked' && hypot(p.x - s.x, p.z - s.z) < 3 && s.car.hp > 0
      if (!mine) {
        // Somebody took it. It is their car now; tidy it up like any other spare one.
        if (s.car.state === 'parked' && s.car !== g.mine()) s.car.temp = true
        if (s.car.state !== 'driven') s.car = null
        s.gone = clock + 90
      } else if (hypot(s.x - me.x, s.z - me.z) > 170) {
        g.removeCar(s.car)
        s.car = null
      } else n++
    }
    if (n >= size.kerb) return
    let best = null,
      bd = 135
    for (const s of spots) {
      if (s.car || s.gone > clock) continue
      const d = hypot(s.x - me.x, s.z - me.z)
      if (d < bd && (d > 45 || !g.seen(s.x, s.y + 1, s.z)) && !g.cars.some((c) => hypot(c.body.position.x - s.x, c.body.position.z - s.z) < 5)) {
        bd = d
        best = s
      }
    }
    if (best) best.car = g.parkCar(best)
  }

  // ---------- People ----------
  const blocks = loops().map(({ pts, closed }) => {
    const ring = closed ? [...pts, pts[0]] : [...pts, ...pts.slice(0, -1).reverse()],
      at = [0]
    for (let i = 1; i < ring.length; i++) at.push(at[i - 1] + hypot(ring[i][0] - ring[i - 1][0], ring[i][1] - ring[i - 1][1]))
    return { ring, at, long: at[at.length - 1] }
  })
  const lent = new Map() // town person -> where they came from
  const loopPath = (b) => ({ type: 'loop', ring: b.ring, at: b.at, long: b.long, k: (rnd() - 0.5) * 2, min: -1e9, max: 1e9 })
  function sendHome() {
    for (const [n, home] of lent) if (npcs.list.includes(n)) npcs.move(n, home.path, home.u)
    lent.clear()
  }
  function people(me, near) {
    if (!onKingsway(me.x, me.z) && !onAkari(me.x, me.z)) {
      if (lent.size && !blocks.some((b) => b.ring.some(([x, z]) => hypot(x - me.x, z - me.z) < 120))) sendHome()
      return
    }
    const idle = npcs.list.filter((n) => n.mode === 'walk' || n.mode === 'idle')
    for (let k = 0; k < (near ? 40 : 3); k++) {
      // Somebody who is of no use where they are.
      let n = idle.find((n) => lent.has(n) && hypot(n.x - me.x, n.z - me.z) > 125)
      if (!n && lent.size < size.people) n = idle.find((n) => !lent.has(n) && n.path.type !== 'loop')
      if (!n) return
      idle.splice(idle.indexOf(n), 1)
      for (let tries = 0; tries < 14; tries++) {
        const b = blocks[Math.floor(rnd() * blocks.length)],
          u = rnd() * b.long
        let i = 1
        while (i < b.at.length - 1 && b.at[i] < u) i++
        const t = (u - b.at[i - 1]) / (b.at[i] - b.at[i - 1] || 1),
          x = b.ring[i - 1][0] + (b.ring[i][0] - b.ring[i - 1][0]) * t,
          z = b.ring[i - 1][1] + (b.ring[i][1] - b.ring[i - 1][1]) * t,
          d = hypot(x - me.x, z - me.z)
        if (d > 110 || d < 9 || (!near && d < 75 && g.seen(x, 3, z))) continue
        if (!lent.has(n)) lent.set(n, { path: n.path, u: n.u })
        npcs.move(n, loopPath(b), u)
        break
      }
    }
  }

  let was = null
  function update(dt, me, seconds) {
    clock = seconds
    wait -= dt
    const here = pastBridges(me.x, me.z) || (me.x > 200 && me.z > -160 && me.z < 262) || (me.x > 90 && me.z < -395)
    // Far from where we were a moment ago: the player was put here, so fill the streets at once.
    const jumped = !was || hypot(me.x - was.x, me.z - was.z) > 90
    was = { x: me.x, z: me.z }
    if (!here) {
      for (const c of [...active]) if (hypot(c.body.position.x - me.x, c.body.position.z - me.z) > 200) rest(c)
      if (lent.size) people(me, false)
      return
    }
    if (wait <= 0 || jumped) {
      wait = 0.3
      const far = reachOf() + 50
      for (const c of [...active]) {
        if (c.state) continue
        const d = hypot(c.body.position.x - me.x, c.body.position.z - me.z)
        if (d > far || (c.way.end && c.way.at > c.way.long - 3) || (c.blocked > 25 && !g.seen(c.x, c.y + 1, c.z))) rest(c)
      }
      bring(me, jumped)
      for (let i = 0; i < (jumped ? 30 : 1); i++) kerbs(me)
      people(me, jumped)
    }
  }
  // obstacles: [x, z, gap, width, y] of everybody and everything else that may be in the way.
  function brains(dt, obstacles) {
    for (const c of active) {
      if (c.state) continue
      const w = c.way
      w.extend(60)
      let limit = c.base
      // Slow down for the bend ahead.
      const ahead = 5 + c.speed * 0.9
      w.point(w.at + ahead, FRONT)
      w.point(w.at + ahead - 2, BACK)
      const goes = atan2(-(FRONT.z - BACK.z), FRONT.x - BACK.x),
        bend = abs(atan2(sin(goes - c.yaw), cos(goes - c.yaw)))
      limit /= 1 + 1.25 * bend
      const red = w.toLight(clock)
      if (red < Infinity) limit = min(limit, max(0, (red - 2.6) * 0.8))
      if (w.end) limit = min(limit, max(2.5, w.long - w.at))
      c.push = max(0, c.push - dt)
      const check = (x, z, gap, wide, y) => {
        const dx = x - c.x,
          dz = z - c.z,
          d2 = dx * dx + dz * dz
        if (d2 > 460 || (y !== undefined && abs(y - c.y) > 2.6)) return
        const along = dx * cos(c.yaw) - dz * sin(c.yaw)
        if (along < 0.5) return
        const d = Math.sqrt(d2)
        w.point(w.at + d, POINT)
        if (hypot(POINT.x - x, POINT.z - z) < wide) limit = min(limit, max(0, (d - gap) * 0.9))
      }
      for (const o of obstacles) check(o[0], o[1], o[2], o[3], o[4])
      if (!c.push) for (const o of active) if (o !== c && !o.state) check(o.x, o.z, 6.6, 1.9, o.y)
      c.speed += clamp(limit - c.speed, -11 * dt, 2.6 * dt)
      if (c.speed < 0.01) c.speed = 0
      c.blocked = limit < 0.5 && red > 8 ? c.blocked + dt : 0
      // Two cars that wait for each other: after a while one of them goes first.
      if (c.blocked > 5 + (active.indexOf(c) % 5)) {
        c.push = 2.5
        c.blocked = 0
      }
    }
  }
  return {
    active,
    spare,
    spots,
    lent,
    update,
    brains,
    step,
    rest,
    pose,
    setQuality(name) {
      size = SIZES[name] || SIZES.high
      for (const c of active.slice(size.cars)) if (!c.state) rest(c)
    },
    // The nearest pavement, for a driver who had to leave their car.
    pavement(x, z) {
      let best = blocks[0],
        bd = 1e9
      for (const b of blocks)
        for (const [px, pz] of b.ring) {
          const d = hypot(px - x, pz - z)
          if (d < bd) {
            bd = d
            best = b
          }
        }
      return bd < 60 ? loopPath(best) : null
    },
  }
}
