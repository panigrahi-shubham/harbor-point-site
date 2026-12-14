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
