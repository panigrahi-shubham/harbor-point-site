// Missions: a start marker, then a list of steps. Each step has objective text, an optional
// target that is marked on the map, an optional time limit, and a check that returns
// 'done', a failure reason, or nothing while it is still in progress.
import { gate, bend } from './highlands.js'
import { shore } from './roads.js'
import { earn, money } from './save.js'
import { STORY } from './story.js'

const near = (p, t, r) => Math.hypot(p.x - t.x, p.z - t.z) < r
const at = (x, z) => ({ x, z })
const carPos = (c) => at(c.body.position.x, c.body.position.z)

// Points along a road polyline, about every `step` metres, for AI drivers to follow.
function densify(points, step = 12) {
  const out = [points[0]]
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1],
      b = points[i],
      n = Math.max(1, Math.round(Math.hypot(b.x - a.x, b.z - a.z) / step))
    for (let k = 1; k <= n; k++) out.push(at(a.x + ((b.x - a.x) * k) / n, a.z + ((b.z - a.z) * k) / n))
  }
  return out
}
const coastLine = (x0, x1, step = 10) => {
  const out = []
  for (let x = x0; x <= x1; x += step) out.push(at(x, shore(x)))
  return out
}

// A step that asks the player to be in a particular car, and sends them back to it if
// they get out.
function inCar(car, text, then) {
  return {
    text: () => text,
    target: () => carPos(car()),
    check: (api) => (api.car() === car() ? 'done' : null),
    ...then,
  }
}
function wrecked(car) {
  return () => (car() && car().hp <= 0 ? 'The car was wrecked.' : null)
}

export const MISSIONS = [
  {
    id: 'borrowed',
    title: 'Borrowed Wheels',
    blurb: 'A buyer wants the teal coupe parked in Old Town. Bring it to the Docklands garage in one piece.',
    start: at(-42, -34),
    build(api) {
      let car = null
      const garage = at(18, -262)
      return {
        setup() {
          api.clearArea(130.4, -165, 6)
          car = api.spawnCar({ x: 130.4, z: -165, yaw: Math.PI / 2, paint: 0x17a589 })
        },
        watch: wrecked(() => car),
        steps: [
          inCar(() => car, 'Steal the teal coupe parked in Old Town.', {
            leave: () => {
              api.setStars(1)
              api.toast('The alarm is going off! Lose the police.', 3)
              api.sound('radio')
            },
          }),
          {
            text: () =>
              api.car() !== car
                ? 'Get back in the teal coupe.'
                : api.stars()
                  ? 'Lose the police before you go to the garage.'
                  : 'Take the coupe to the Docklands garage.',
            target: () => (api.car() !== car ? carPos(car) : garage),
            check: () => {
              if (api.car() === car && api.stars() === 0 && near(api.pos(), garage, 6)) return 'done'
            },
          },
        ],
        reward: () => 300 + Math.round(Math.max(0, car.hp) * 3),
        cleanup() {
          if (car) car.temp = true
        },
      }
    },
  },
  {
    id: 'mountain',
    title: 'Mountain Run',
    blurb: 'A parcel has to reach the lookout at the top of Verdant Pass. The clock starts when you drive off.',
    start: at(-148, -75),
    build(api) {
      let car = null
      const top = at(gate(640), bend(640))
      return {
        setup() {
          car = api.spawnCar({ x: -145.6, z: -66, yaw: Math.PI / 2, paint: 0xe8e4da })
        },
        watch: wrecked(() => car),
        steps: [
          inCar(() => car, 'Get in the white delivery car.'),
          {
            text: () =>
              api.car() !== car ? 'Get back in the delivery car.' : 'Drive the parcel to the lookout at the top of the pass.',
            target: () => (api.car() !== car ? carPos(car) : top),
            time: 80,
            check: () => {
              if (api.car() === car && near(api.pos(), top, 10)) return 'done'
            },
          },
        ],
        reward: (left) => 400 + Math.round(left * 6),
        cleanup() {
          if (car) car.temp = true
        },
      }
    },
  },
  {
    id: 'heatwave',
    title: 'Heat Wave',
    blurb: 'The getaway car is hot. Shake off the police, then hide it in the Docklands lock-up.',
    start: at(73, -115),
    build(api) {
      let car = null
      const lockup = at(-95, -262)
      return {
        setup() {
          car = api.spawnCar({ x: 75.4, z: -106, yaw: Math.PI / 2, paint: 0x973e30 })
        },
        watch: wrecked(() => car),
        steps: [
          inCar(() => car, 'Get in the red getaway car.', {
            leave: () => {
              api.setStars(2)
              api.sound('radio')
            },
          }),
          {
            text: () => (api.car() !== car ? 'Get back in the getaway car.' : 'Lose the police.'),
            target: () => (api.car() !== car ? carPos(car) : null),
            check: () => (api.stars() === 0 ? 'done' : null),
          },
          {
            text: () =>
              api.car() !== car
                ? 'Get back in the getaway car.'
                : api.stars()
                  ? 'Lose the police again.'
                  : 'Hide the car in the Docklands lock-up.',
            target: () => (api.car() !== car ? carPos(car) : lockup),
            check: () => {
              if (api.car() === car && api.stars() === 0 && near(api.pos(), lockup, 6)) return 'done'
            },
          },
        ],
        reward: () => 750,
        cleanup() {
          if (car) car.temp = true
        },
      }
    },
  },
  {
    id: 'sprint',
    title: 'Coastline Sprint',
    blurb: 'Two local racers. Coast road, up through Old Town and back to the beach. Only first place pays.',
    start: at(-148, 14),
    build(api) {
      let car = null,
        race = null
      const checkpoints = [
        ...[-100, -42, 18, 73, 128, 184].map((x) => at(x, shore(x))),
        at(184, -137),
        at(73, -137),
        at(-42, -137),
        at(-42, -55),
        at(-42, 18),
      ]
      const route = densify([...coastLine(-170, 184), at(184, -137), at(-42, -137), at(-42, 18)])
      let cp = 0,
        start = 0,
        shown = 3
      const position = () => {
        if (!race) return 1
        const mine = cp * 1e4 - Math.hypot(api.pos().x - checkpoints[cp]?.x, api.pos().z - checkpoints[cp]?.z)
        return 1 + race.racers.filter((r) => r.finished || r.score > mine).length
      }
      return {
        setup() {
          api.clearArea(-150, 29, 40)
          car = api.spawnCar({ x: -150, z: 30.6, yaw: 0, paint: 0xf8b719 })
          race = api.startRace(route, checkpoints, [
            { x: -158, z: 27.4, paint: 0x2e627f },
            { x: -166, z: 30.6, paint: 0xc0392b },
          ])
        },
        watch: wrecked(() => car),
        steps: [
          inCar(() => car, 'Get in the yellow race car on the coast road.'),
          {
            text: () => '3',
            target: () => null,
            enter: () => {
              api.freeze(true)
              api.sound('beep')
            },
            check: (api, t) => {
              const n = 3 - Math.floor(t)
              if (n > 0 && n !== shown) {
                shown = n
                api.sound('beep')
              }
              if (t >= 3) {
                api.freeze(false)
                api.sound('go')
                race.go()
                start = api.clock()
                return 'done'
              }
            },
            countdown: true,
          },
          {
            text: () => (api.car() !== car ? 'Get back in your race car!' : 'Win the race. Drive through the checkpoints.'),
            target: () => (api.car() !== car ? carPos(car) : checkpoints[cp]),
            next: () => checkpoints[cp + 1] || null,
            race: () => ({ position: position(), of: race.racers.length + 1, cp, total: checkpoints.length }),
            check: () => {
              if (api.car() === car && near(api.pos(), checkpoints[cp], 10)) {
                cp++
                api.sound('check')
                if (cp === checkpoints.length) {
                  const place = 1 + race.racers.filter((r) => r.finished).length
                  if (place > 1) return 'You finished ' + ['', '1st', '2nd', '3rd'][place] + '.'
                  return 'done'
                }
              }
            },
          },
        ],
        reward: () => 600,
        time: () => api.clock() - start,
        cleanup() {
          if (car) car.temp = true
          api.endRace()
          api.freeze(false)
        },
      }
    },
  },
  {
    id: 'hollow',
    title: 'Hollow Loop',
    blurb: 'Hollow Motors in Pine Hollow wants its new coupe shaken down. Take it round the village checkpoints and bring it back.',
    start: at(-962, -88),
    build(api) {
      let car = null,
        next = 0
      const points = [at(-990, -150), at(-1065, -122), at(-1048, -40), at(-990, -36), at(-944, -95)]
      const names = ['the water tower road', 'the sawmill gate', 'the chapel lane', 'the chapel corner', 'Hollow Motors']
      return {
        setup() {
          api.clearArea(-934, -91, 6)
          car = api.spawnCar({ x: -934, z: -91, yaw: Math.PI, paint: 0x355f8a })
        },
        watch: wrecked(() => car),
        steps: [
          inCar(() => car, 'Get in the blue coupe outside Hollow Motors.'),
          {
            text: () =>
              api.car() !== car
                ? 'Get back in the coupe.'
                : 'Checkpoint ' + (next + 1) + ' of ' + points.length + ': ' + names[next] + '.',
            target: () => (api.car() !== car ? carPos(car) : points[next]),
            time: 70,
            check: () => {
              if (api.car() !== car || !near(api.pos(), points[next], 8)) return
              next++
              if (next >= points.length) return 'done'
              api.sound('check')
            },
          },
        ],
        reward: (left) => 350 + Math.round(left * 10 + Math.max(0, car.hp) * 2),
        cleanup() {
          if (car) car.temp = true
        },
      }
    },
  },
]

export const ALL = [...MISSIONS, ...STORY]

export function createMissions(api) {
  let active = null
  const m = {
    list: ALL,
    get active() {
      return active
    },
    // Markers for missions that can be started now.
    starts() {
      if (active) return []
      // Each story mission shows once it is unlocked; only the next one to play is offered.
      // Each story arc (Vera's in town, Marta's in Pine Hollow) offers its next mission.
      const arcs = {}
      for (const d of STORY) (arcs[d.arc || 'vera'] ||= []).push(d)
      const stories = Object.values(arcs)
        .map((list) => list.find((d) => d.requires(api.save) && !api.save.done[d.id]) || list.filter((d) => api.save.done[d.id]).at(-1))
        .filter((d) => d && d.requires(api.save))
      return [...MISSIONS, ...stories].map((d) => ({
        ...d.start,
        id: d.id,
        done: !!api.save.done[d.id],
        title: d.title,
        story: !!d.story,
        contact: d.contact || (d.story ? 'V' : ''),
      }))
    },
    start(def) {
      const run = def.build(api)
      active = { def, run, i: -1, t: 0, total: 0 }
      run.setup?.()
      api.banner(def.title, def.blurb, 4.5)
      api.sound('start')
      api.scene?.(def.id, 'intro')
      next()
    },
    fail(reason, quiet = false) {
      if (!active) return
      const def = active.def
      end()
      if (quiet) return api.scene?.(def.id, null)
      api.banner('Mission failed', reason || def.title, 3.5)
      api.scene?.(def.id, 'fail')
      api.sound('fail')
    },
    abandon() {
      if (active) m.fail('You walked away from the job.')
    },
    update(dt) {
      if (!active) {
        if (!api.canStart()) return
        const p = api.pos()
        for (const s of m.starts())
          if (near(p, s, api.car() ? 4.5 : 2.6)) {
            m.start(ALL.find((d) => d.id === s.id))
            return
          }
        return
      }
      const step = active.run.steps[active.i]
      active.t += dt
      active.total += dt
      const lost = active.run.watch?.()
      if (lost) return m.fail(lost)
      if (step.time && active.t > step.time) return m.fail('Out of time.')
      const r = step.check(api, active.t)
      if (r === 'done') {
        step.leave?.()
        next()
      } else if (r) m.fail(r)
    },
    // What the HUD shows.
    view() {
      if (!active) return null
      const step = active.run.steps[active.i]
      return {
        title: active.def.title,
        text: step.text(),
        target: step.target?.() || null,
        next: step.next?.() || null,
        left: step.time ? Math.max(0, step.time - active.t) : null,
        race: step.race?.() || null,
        enemies: step.enemies?.() || null,
        bar: step.bar?.() || null,
        story: !!active.def.story,
        countdown: step.countdown ? Math.max(1, 3 - Math.floor(active.t)) : null,
      }
    },
  }
  function next() {
    active.i++
    active.t = 0
    if (active.i >= active.run.steps.length) return pass()
    active.run.steps[active.i].enter?.()
  }
  function pass() {
    const { def, run } = active
    const prev = active.run.steps[active.i - 1]
    const left = prev?.time ? Math.max(0, prev.time - active.t) : 0
    const time = run.time ? run.time() : active.total
    const pay = earn(api.save, run.reward(left))
    const first = !api.save.done[def.id]
    api.save.done[def.id] = true
    if (!api.save.best[def.id] || time < api.save.best[def.id]) api.save.best[def.id] = Math.round(time * 10) / 10
    end()
    api.persist()
    api.banner('Mission passed', money(pay) + (first ? '' : ' · replay') + ' · ' + time.toFixed(1) + ' s', 4)
    api.scene?.(def.id, 'pass')
    api.sound('pass')
  }
  function end() {
    const run = active.run
    active = null
    run.cleanup?.()
  }
  return m
}
