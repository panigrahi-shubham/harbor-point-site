// Police: patrol cars that spawn out of sight, route along the road graph to the player,
// ram them when close, and arrest them once they are boxed in or stopped on foot.
import * as T from 'three'
import { createPilot, steerTo, nextOnRoute, routeSpeed, laneTarget, avoid } from './pilot.js'
import { UNITS, TACTICAL } from './wanted.js'
import { G } from './physics.js'
import { KINDS, kindOf } from './models.js'

export const POLICE_PAINT = 0xf2f4f6,
  TACTICAL_PAINT = 0x232a33
const barGeo = new T.BoxGeometry(0.34, 0.12, 0.62),
  stripeGeo = new T.BoxGeometry(1, 1, 1),
  red = new T.MeshBasicMaterial({ color: 0xff2a2a }),
  blue = new T.MeshBasicMaterial({ color: 0x2a5bff }),
  ink = new T.MeshLambertMaterial({ color: 0x14284a })

// Add a light bar and a dark door stripe to a car mesh, sized to its model.
export function liveried(obj) {
  const k = KINDS[kindOf(obj)],
    [w, h, d, x, y] = k.stripe
  const stripe = new T.Mesh(stripeGeo, ink)
  stripe.scale.set(w, h, d)
  stripe.position.set(x, y, 0)
  const a = new T.Mesh(barGeo, red),
    b = new T.Mesh(barGeo, blue)
  a.position.set(k.barX, k.roof, -0.33)
  b.position.set(k.barX, k.roof, 0.33)
  obj.add(stripe, a, b)
  obj.userData.bar = [a, b]
}

export function createPolice({ roads, spawnCar, removeCar, drive, phys, cam, cars }) {
  const units = []
  let spawnT = 0,
    seenT = 0,
    seen = false,
    bust = 0,
    flashT = 0
  const tmp = new T.Vector3(),
    head = new T.Vector3(),
    eye = new T.Vector3()

  function visible(x, z, y = 0.17) {
    tmp.set(x, y + 0.8, z).project(cam)
    return tmp.z < 1 && Math.abs(tmp.x) < 1.1 && Math.abs(tmp.y) < 1.1
  }
  function spawn(player, stars) {
    // A road node out of sight, 80 to 170 m away by road.
    const goal = roads.nearest(player.x, player.z)
    const options = roads.nodes.filter((n) => {
      const d = Math.hypot(n.x - player.x, n.z - player.z)
      return d > 80 && d < 170 && !visible(n.x, n.z, n.y) && units.every((u) => Math.hypot(u.c.body.position.x - n.x, u.c.body.position.z - n.z) > 25)
    })
    if (!options.length) return null
    const n = options[Math.floor(Math.random() * options.length)]
    const route = roads.path(n, goal)
    if (!route) return null
    const ahead = route[1] || goal
    const yaw = Math.atan2(-(ahead.z - n.z), ahead.x - n.x)
    const tactical = stars >= TACTICAL && units.filter((u) => u.c.tactical).length < 2
    // Tactical teams roll up in pickups.
    const c = spawnCar({ x: n.x, y: n.y, z: n.z, yaw, paint: tactical ? TACTICAL_PAINT : POLICE_PAINT, police: true, clear: 8, kind: tactical ? 'truck' : 'car' })
    if (!c) return null
    c.state = 'police'
    c.armor = tactical ? 0.3 : 0.5
    c.tactical = tactical
    c.pilot = createPilot()
    c.route = route.map((r) => ({ x: r.x, z: r.z }))
    c.idx = 0
    c.repath = 0
    c.lost = 0
    units.push({ c })
    return c
  }
  function recycle(u) {
    units.splice(units.indexOf(u), 1)
    removeCar(u.c)
  }

  // Per frame: spawn and recycle units, line of sight, arrests. Returns 'busted' once.
  function update(dt, s) {
    const { player, stars, playerCar, speed } = s
    flashT += dt
    for (const u of [...units]) {
      const c = u.c
      // A stolen or abandoned police car stops being a unit.
      if (c.state !== 'police' && c.state !== 'retreat') {
        units.splice(units.indexOf(u), 1)
        c.temp = true
        continue
      }
      const p = c.body.position,
        d = Math.hypot(p.x - player.x, p.z - player.z)
      const lost = (d > 60 && !visible(p.x, p.z, p.y)) || d > 200 || p.y < -3
      if (c.state === 'retreat' && lost) recycle(u)
      else if (c.hp <= 0 || c.upright < 0.3) {
        c.lost += dt
        if (c.lost > 5 && !visible(p.x, p.z, p.y)) recycle(u)
      } else c.lost = 0
      const on = Math.floor(flashT * 5 + units.indexOf(u)) % 2
      if (c.obj.userData.bar) c.obj.userData.bar.forEach((m, i) => (m.visible = c.state === 'police' && c.hp > 0 && (i ^ on) === 1))
    }
    const active = units.filter((u) => u.c.state === 'police')
    if (!stars) {
      for (const u of active) u.c.state = 'retreat'
      bust = 0
      seen = false
      return null
    }
    spawnT -= dt
    if (active.length < UNITS[stars] && spawnT <= 0) {
      spawnT = 2.5
      spawn(player, stars)
    }
    // Officers see the player up close, or farther with a clear view.
    seenT -= dt
    if (seenT <= 0) {
      seenT = 0.2
      seen = false
      head.set(player.x, (player.y ?? 0) + 1.4, player.z)
      for (const u of active) {
        const p = u.c.body.position,
          d = Math.hypot(p.x - player.x, p.z - player.z)
        if (d < 24) seen = true
        else if (d < 80) {
          eye.set(p.x, p.y + 1, p.z)
          if (!phys.rayHit(eye, head, G.STATIC)) seen = true
        }
        if (seen) break
      }
    }
    // Arrest: a police car stopped next to the player on foot, or the player's car boxed in.
    let close = false
    for (const u of active) {
      const p = u.c.body.position,
        d = Math.hypot(p.x - player.x, p.z - player.z),
        sp = Math.hypot(u.c.body.velocity.x, u.c.body.velocity.z)
      if (u.c.hp <= 0) continue
      if (!playerCar && d < 12 && sp < 4 && u.c.los) close = true
      if (playerCar && speed < 2 && d < 7.5) close = true
    }
    bust = close ? bust + dt : Math.max(0, bust - dt * 1.5)
    const limit = playerCar ? 3 : 1.6
    if (bust >= limit) {
      bust = 0
      return 'busted'
    }
    return null
  }

  // Fixed step: drive each unit towards the player.
  function step(dt, player, playerCar) {
    for (const u of units) {
      const c = u.c,
        b = c.body,
        p = b.position
      if (c.state === 'retreat' || c.hp <= 0) {
        c.upright = drive(b, { throttle: 0, steer: 0, hand: true, power: 0 }, dt, phys).upright
        continue
      }
      const d = Math.hypot(p.x - player.x, p.z - player.z)
      c.repath -= dt
      if (c.repath <= 0) {
        c.repath = 0.8
        const r = roads.path(roads.nearest(p.x, p.z), roads.nearest(player.x, player.z))
        if (r) {
          c.route = r.map((n) => ({ x: n.x, z: n.z }))
          c.idx = 0
        }
      }
      // Head straight for the player when there is a clear view, otherwise follow the roads.
      c.losT = (c.losT || 0) - dt
      if (c.losT <= 0) {
        c.losT = 0.3
        eye.set(p.x, p.y + 0.6, p.z)
        head.set(player.x, (player.y ?? 0) + 0.8, player.z)
        c.los = d < 45 && !phys.rayHit(eye, head, G.STATIC)
      }
      let target,
        limit = 99
      if (c.los) target = player
      else {
        c.idx = nextOnRoute(c.route, c.idx, p)
        target = c.route.length > 1 ? laneTarget(c.route, c.idx) : player
        limit = routeSpeed(c.route, c.idx, p)
        const a = avoid(b, target, cars)
        target = a.target
        limit = Math.min(limit, a.limit)
      }
      const input = steerTo(c.pilot, b, target, dt, {
        boost: d > 50,
        // Off-road player with no clear view: wait at the end of the road.
        stopAt: !c.los && c.idx >= c.route.length - 1 ? 7 : playerCar ? 0 : 4.5,
        slowAt: playerCar ? 0 : 14,
        limitSpeed: limit,
      })
      input.power = c.power ?? 1
      c.upright = drive(b, input, dt, phys).upright
    }
  }
  function clear() {
    for (const u of [...units]) recycle(u)
    bust = 0
  }
  return {
    units,
    update,
    step,
    clear,
    get seen() {
      return seen
    },
    get bust() {
      return bust
    },
  }
}
