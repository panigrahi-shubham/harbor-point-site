// Street race opponents: AI cars that follow a route and pass checkpoints in order.
import { createPilot, steerTo, nextOnRoute, routeSpeed, laneTarget, avoid } from './pilot.js'

export function createRace({ route, checkpoints, grid, spawnCar, drive, phys, cars }) {
  let started = false
  const racers = grid.map((g, k) => {
    const c = spawnCar({ x: g.x, z: g.z, yaw: g.yaw ?? 0, paint: g.paint })
    c.state = 'racer'
    c.armor = 0.6
    return { c, pilot: createPilot(), idx: 0, cp: 0, finished: false, score: 0, skill: 0.9 + k * 0.03 }
  })
  function step(dt, leader) {
    for (const r of racers) {
      const b = r.c.body
      if (!started || r.finished || r.c.hp <= 0) {
        drive(b, { throttle: 0, steer: 0, hand: true, power: 0 }, dt, phys)
        if (!started) b.velocity.set(0, b.velocity.y, 0)
        continue
      }
      r.idx = nextOnRoute(route, r.idx, b.position, 9)
      const a = avoid(b, laneTarget(route, Math.min(route.length - 1, r.idx + 1)), cars)
      const input = steerTo(r.pilot, b, a.target, dt, {
        boost: false,
        limitSpeed: Math.min(a.limit, routeSpeed(route, r.idx, b.position)),
      })
      // Rubber band: racers well behind the player push harder.
      const behind = leader - r.cp
      input.limit = behind >= 2 ? 1.08 : behind >= 1 ? 1 : r.skill
      input.power = r.c.power ?? 1
      drive(b, input, dt, phys)
    }
  }
  function update() {
    for (const r of racers) {
      if (r.finished) continue
      const p = r.c.body.position,
        cp = checkpoints[r.cp]
      const d = Math.hypot(p.x - cp.x, p.z - cp.z)
      if (d < 11) {
        r.cp++
        if (r.cp >= checkpoints.length) r.finished = true
      }
      r.score = r.cp * 1e4 - (r.finished ? 0 : d)
    }
  }
  function end() {
    for (const r of racers) {
      r.c.state = 'parked'
      r.c.temp = true
    }
  }
  return {
    racers,
    step,
    update,
    end,
    go() {
      started = true
    },
  }
}

// A getaway driver: wanders the road graph, always picking the road that leads away from
// the player, until the car is too damaged to go on.
export function createRunner({ car, roads, drive, phys, cars }) {
  const pilot = createPilot()
  let route = [],
    idx = 0,
    gaveUp = false
  car.state = 'runner'
  car.armor = 0.35
  function plan(player) {
    const p = car.body.position
    let n = roads.nearest(p.x, p.z)
    const out = [n]
    let prev = null
    for (let k = 0; k < 6; k++) {
      // Prefer links that end far from the player, never straight back.
      const opts = n.links.filter(([m]) => m !== prev)
      if (!opts.length) break
      opts.sort((a, b) => Math.hypot(b[0].x - player.x, b[0].z - player.z) - Math.hypot(a[0].x - player.x, a[0].z - player.z))
      const pick = opts[Math.random() < 0.75 ? 0 : Math.floor(Math.random() * opts.length)][0]
      prev = n
      n = pick
      out.push(n)
    }
    route = out.map((q) => ({ x: q.x, z: q.z }))
    idx = 0
  }
  return {
    car,
    get gaveUp() {
      return gaveUp
    },
    step(dt, player, go) {
      const b = car.body
      if (gaveUp || !go || car.hp <= 25) {
        if (car.hp <= 25 && !gaveUp) {
          gaveUp = true
          car.state = 'parked'
        }
        drive(b, { throttle: 0, steer: 0, hand: true, power: 0 }, dt, phys)
        return
      }
      if (!route.length || idx >= route.length - 2) plan(player)
      idx = nextOnRoute(route, idx, b.position)
      const a = avoid(b, laneTarget(route, Math.min(route.length - 1, idx + (idx === 0 ? 1 : 0))), cars)
      const input = steerTo(pilot, b, a.target, dt, { limitSpeed: Math.min(a.limit, routeSpeed(route, idx, b.position)) })
      input.limit = 0.8
      input.power = car.power ?? 1
      drive(b, input, dt, phys)
    },
  }
}
