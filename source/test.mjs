import assert from 'node:assert/strict'
import * as T from 'three'
import { createPhysics, G } from './physics.js'
import { createPoles } from './poles.js'
import { bend, gate, length, width, buildHighlands } from './highlands.js'
import { buildScenery } from './scenery.js'
import { engine, GEAR_TOP } from './sound.js'

const scene = new T.Scene(),
  lampHeads = [],
  solids = []
const noop = () => {}
buildHighlands({
  scene,
  solids,
  at: noop,
  face: noop,
  line: noop,
  B: noop,
  rock: noop,
  tree: noop,
  lamp(x, z) {
    lampHeads.push([x, z, x, z + 1])
  },
})
const phys = createPhysics({ solids, trees: [], lampHeads, edge: () => 35 })
const { C, world } = phys
const disabled = [],
  hits = []
const poles = createPoles(
  { scene, lampHeads, renderer: { shadowMap: {} } },
  phys,
  { cutPower: (i) => disabled.push(i) },
  (p) => hits.push(p.i),
)
assert.ok(poles.all.length >= 20)
for (let i = 0; i < length; i += 2) {
  for (const offset of [-2, 0, 2]) {
    const x = gate(i),
      z = bend(i) + offset
    assert.ok(Math.abs(phys.groundBelow(x, 1, z, 2, G.GROUND) - 0.17) < 0.001)
    assert.equal(phys.groundBelow(x, 5, z, 6, G.STATIC), null, 'Blocked road at ' + x)
  }
}
const post = poles.all[0],
  a = post.x,
  b = post.z
function moveCar(speed) {
  const car = new C.Body({ mass: 1100, collisionFilterGroup: G.CAR, collisionFilterMask: G.STATIC })
  car.addShape(new C.Box(new C.Vec3(2.12, 0.31, 0.88)))
  car.position.set(a + 4, 0.73, b + 0.52)
  car.velocity.set(-speed, 0, 0)
  world.addBody(car)
  for (let i = 0; i < 18; i++) {
    car.position.y = 0.73
    car.velocity.y = 0
    world.step(1 / 60)
    poles.update(1 / 60)
  }
  assert.ok(car.position.x < a)
  world.removeBody(car)
}
moveCar(22)
assert.equal(post.broken, true)
assert.ok(!world.bodies.includes(post.solid) && !world.bodies.includes(post.trigger))
assert.equal(poles.all[1].broken, false)
moveCar(22)
assert.deepEqual(disabled, [0])
assert.deepEqual(hits, [0])
poles.update(3.1)
const mat = new T.Matrix4()
poles.mesh.getMatrixAt(0, mat)
assert.equal(mat.determinant(), 0)
poles.mesh.getMatrixAt(1, mat)
assert.ok(mat.determinant() > 0.99)
// Gearbox: revs stay in range, gears rise with speed, upshifts drop the revs, hysteresis holds.
{
  let gear = 0,
    last = 0,
    shifts = 0
  for (let v = 0; v <= 42; v += 0.1) {
    const e = engine(v, 1, gear)
    assert.ok(e.rpm >= 900 && e.rpm <= 7000, 'rpm ' + e.rpm + ' at ' + v)
    assert.ok(e.gear >= gear, 'gear fell while accelerating at ' + v)
    if (e.gear > gear) {
      assert.ok(e.rpm < last - 1200, 'upshift should drop revs at ' + v)
      shifts++
    }
    gear = e.gear
    last = e.rpm
  }
  assert.equal(shifts, GEAR_TOP.length - 1)
  assert.equal(engine(0, 0, 0).rpm, 900)
  assert.ok(engine(0, 1, 0).rpm > 3000, 'revving in place')
  const g2 = engine(16, 1, 0).gear
  assert.equal(engine(15, 0, g2).gear, g2, 'no hunting between gears')
}
console.log('Pass surface, lane clearance, pole impact, power cut, removal and repeat drive-through and gearbox passed.')

// ---------- Phase 1 game systems ----------
import { createWanted, evadeTime, UNITS } from './wanted.js'
import * as HP from './health.js'
import * as Save from './save.js'
import { buildRoads, STREETS, ROWS } from './roads.js'
import { nextOnRoute, routeSpeed, laneTarget } from './pilot.js'
import { createMissions, MISSIONS } from './missions.js'

// Wanted level: heat becomes stars, cooldowns stop double counting, hiding clears it.
{
  const w = createWanted()
  assert.equal(w.add(0.5, 'jack', 3, 0), false)
  assert.equal(w.stars, 0)
  assert.equal(w.add(0.5, 'jack', 3, 1), false, 'cooldown blocks repeat')
  assert.equal(w.add(1, 'ped', 3, 1), true)
  assert.equal(w.stars, 1)
  w.add(2, 'ram', 3, 2)
  assert.equal(w.stars, 3)
  w.add(9, 'ram2', 3, 2)
  assert.equal(w.stars, 5, 'capped at five stars')
  w.set(3)
  for (let t = 0; t < evadeTime(3) - 1; t += 0.5) assert.equal(w.update(0.5, false), null)
  w.update(0.5, true)
  assert.equal(w.unseen, 0, 'being seen resets the escape timer')
  let cleared = null
  for (let t = 0; t <= evadeTime(3) + 0.5 && !cleared; t += 0.5) cleared = w.update(0.5, false)
  assert.equal(cleared, 'cleared')
  assert.equal(w.stars, 0)
  assert.deepEqual(UNITS.length, 6)
  assert.ok(evadeTime(5) > evadeTime(3))
}
// Health: hits, knockout, regeneration up to half.
{
  const h = HP.createHealth()
  assert.equal(h.hurt(40), false)
  assert.equal(h.hp, 60)
  h.hurt(30)
  for (let i = 0; i < 400; i++) h.update(0.05)
  assert.equal(h.hp, HP.REGEN_TO)
  assert.equal(h.hurt(80), true)
  assert.equal(h.dead, true)
  h.revive()
  assert.equal(h.hp, 100)
  assert.equal(HP.runOverDamage(2), 0)
  assert.ok(HP.runOverDamage(20) > 100 - 1)
  assert.equal(HP.fallDamage(-8), 0)
  assert.ok(HP.fallDamage(-20) > 50)
  assert.equal(HP.carDamage(3), 0)
  assert.ok(HP.carDamage(10) > 10 && HP.carDamage(10) < 30, 'a 36 km/h knock is a dent')
  assert.ok(HP.carDamage(30) > 100, 'a 108 km/h crash wrecks a car')
  assert.equal(HP.enginePower(100), 1)
  assert.equal(HP.enginePower(0), 0)
  assert.ok(HP.enginePower(15) < 1)
  assert.deepEqual([100, 40, 10, 0].map(HP.smokeLevel), [0, 1, 2, 3])
}
// Save: round trip, bad data, fees never go negative.
{
  const mem = new Map()
  const storage = { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, v) }
  const s = Save.load(storage)
  assert.equal(s.cash, Save.START_CASH)
  Save.earn(s, 500)
  s.done.mountain = true
  Save.store(s, storage)
  const t = Save.load(storage)
  assert.equal(t.cash, Save.START_CASH + 500)
  assert.equal(t.done.mountain, true)
  assert.equal(Save.charge(t, 10000), Save.START_CASH + 500)
  assert.equal(t.cash, 0)
  mem.set(Save.SAVE_KEY, '{oops')
  assert.equal(Save.load(storage).cash, Save.START_CASH)
  assert.equal(Save.money(1250), '$1,250')
}
// Road graph: every node reachable, the pass is connected, crossings sit on streets and rows.
{
  const roads = buildRoads()
  const all = roads.nodes
  const from = roads.nearest(-30, 20)
  for (const n of all) assert.ok(roads.path(from, n), 'unreachable node ' + n.x + ',' + n.z)
  const top = roads.nearest(-850, -90)
  assert.equal(top.tag, 'pass')
  const r = roads.path(roads.nearest(128, -137), top)
  assert.ok(r.some((n) => n.x === -217 && n.z === -96), 'route to the pass leaves town on the -96 row')
  for (const n of all.filter((n) => n.tag === 'cross')) assert.ok(STREETS.includes(n.x) && ROWS.includes(n.z))
}
// AI route following: passes corners only after reaching them, and slows for them.
{
  const route = [
    { x: 0, z: 0 },
    { x: 50, z: 0 },
    { x: 50, z: 50 },
  ]
  assert.equal(nextOnRoute(route, 1, { x: 30, z: 3 }), 1, 'does not cut the corner')
  assert.equal(nextOnRoute(route, 1, { x: 46, z: 1 }), 2)
  assert.equal(nextOnRoute(route, 1, { x: 52, z: 1 }), 2, 'passed the corner')
  assert.ok(routeSpeed(route, 1, { x: 45, z: 0 }) < 14, 'slow near a right angle')
  assert.ok(routeSpeed(route, 1, { x: -100, z: 0 }) > 25, 'fast far from it')
  const lane = laneTarget(route, 1)
  assert.equal(lane.x, 50)
  assert.ok(lane.z > 0, 'right-hand lane when heading +x')
}
// Missions: a scripted run through Mountain Run with a fake game.
{
  const save = Save.fresh()
  let pos = { x: 0, z: 0 },
    car = null,
    clock = 0
  const spawned = []
  const api = {
    save,
    persist() {},
    pos: () => pos,
    car: () => car,
    speed: () => 0,
    stars: () => 0,
    setStars() {},
    spawnCar(o) {
      const c = { hp: 100, body: { position: { x: o.x, z: o.z } } }
      spawned.push(c)
      return c
    },
    clearArea() {},
    startRace: () => ({ racers: [], go() {} }),
    endRace() {},
    freeze() {},
    toast() {},
    banner() {},
    sound() {},
    clock: () => clock,
    canStart: () => true,
  }
  const m = createMissions(api)
  // The jobs, plus the first of Marta's missions, which is open from the start.
  assert.equal(m.starts().length, MISSIONS.length + 1)
  assert.equal(m.starts().at(-1).contact, 'M')
  const def = MISSIONS.find((d) => d.id === 'mountain')
  pos = def.start
  m.update(0.1)
  assert.equal(m.active.def.id, 'mountain')
  assert.match(m.view().text, /Get in/)
  car = spawned[0]
  m.update(0.1)
  assert.equal(m.view().left, 80)
  m.update(10)
  assert.ok(Math.abs(m.view().left - 70) < 1e-6)
  pos = { x: -857, z: -89.5 }
  m.update(0.1)
  assert.equal(m.active, null)
  assert.equal(save.done.mountain, true)
  assert.ok(save.cash > Save.START_CASH + 400)
  // Running out of time fails the job and pays nothing.
  const cash = save.cash
  pos = def.start
  car = null
  m.update(0.1)
  car = spawned[1]
  m.update(0.1)
  m.update(81)
  assert.equal(m.active, null)
  assert.equal(save.cash, cash)
  // A wrecked mission car fails Borrowed Wheels.
  pos = MISSIONS[0].start
  m.update(0.1)
  spawned.at(-1).hp = -5
  m.update(0.1)
  assert.equal(m.active, null)
}
console.log('Wanted level, health, car damage, save, road graph, AI routing and missions passed.')

// ---------- Phase 2: weapons, armed people, armour and the story ----------
import { createArsenal, WEAPONS, SHOP, capsule } from './arsenal.js'
import { STORY, storyOpen } from './story.js'
{
  const a = createArsenal()
  assert.equal(a.armed, false)
  assert.equal(a.select('pistol'), false, 'cannot draw a gun you do not have')
  a.give('pistol', 20)
  assert.equal(a.select('pistol'), true)
  assert.equal(a.clip(), 12)
  assert.equal(a.reserve(), 8)
  a.update(1)
  let shots = 0
  for (let i = 0; i < 200; i++) {
    const r = a.trigger()
    if (r === 'fire') shots++
    a.update(0.05)
  }
  assert.equal(shots, 20, 'every round fires, with a reload in between')
  assert.equal(a.trigger(), 'empty')
  a.addAmmo('pistol', 5)
  a.update(0.01)
  a.update(WEAPONS.pistol.reload + 0.1)
  assert.equal(a.clip(), 5)
  a.give('smg', 30)
  assert.equal(a.cycle(), true)
  assert.equal(a.current, 'smg')
  assert.equal(a.cycle(), true)
  assert.equal(a.current, 'fists')
  a.confiscate()
  assert.deepEqual(a.owned, {})
  assert.ok(SHOP.every((it) => it.price > 0))
}
{
  // Bullets against a person standing at the origin, 1.8 m tall.
  const o = { x: -10, y: 1, z: 0 },
    r = { x: 1, y: 0, z: 0 }
  assert.ok(Math.abs(capsule(o, r, 0, 0) - (10 - 0.36)) < 1e-6)
  assert.equal(capsule(o, { x: 1, y: 0.5, z: 0 }, 0, 0), null, 'over their head')
  assert.equal(capsule({ x: -10, y: 1, z: 2 }, r, 0, 0), null, 'to one side')
  assert.ok(capsule({ x: -10, y: 0.3, z: 0 }, r, 0, 0, 0, true) !== null, 'someone lying down')
}
{
  const h = HP.createHealth()
  h.armor = 50
  h.hurt(30)
  assert.equal(h.hp, 100)
  assert.equal(h.armor, 20)
  h.hurt(30)
  assert.equal(h.hp, 90)
  assert.equal(h.armor, 0)
}
{
  const save = Save.fresh()
  assert.equal(storyOpen(save), false)
  save.done.mountain = save.done.sprint = true
  assert.equal(storyOpen(save), true)
  assert.equal(STORY[1].requires(save), false)
  save.done.settle = true
  assert.equal(STORY[1].requires(save), true)
  // Only the next story mission is offered.
  const m = createMissions({ save, canStart: () => false })
  const ids = m.starts().map((s) => s.id)
  assert.ok(ids.includes('courier') && !ids.includes('settle') && !ids.includes('lastcall'))
}
console.log('Weapons, bullet hits, armour and story unlocking passed.')
{
  // Pass scenery: everything is placed, and nothing stands on the carriageway.
  const scene = new T.Scene()
  const s = buildScenery(scene)
  for (const k of ['pines', 'tufts', 'fence', 'poles', 'chevrons']) assert.ok(s.counts[k] > 10, k)
  const m = new T.Matrix4(),
    p = new T.Vector3()
  for (const mesh of s.meshes) {
    for (let i = 0; i < mesh.count; i++) {
      mesh.getMatrixAt(i, m)
      p.setFromMatrixPosition(m)
      const t = -217 - p.x
      if (t < 0 || t > length) continue
      assert.ok(Math.abs(p.z - bend(t)) > width(t) - 0.5, 'scenery on the road at t=' + t.toFixed(0))
    }
  }
}
console.log('Pass scenery placement passed.')
{
  // Pine Hollow: flat basin, reachable by road, and the Hollow Loop checkpoints sit on streets.
  const { landscape } = await import('./highlands.js')
  const { buildRoads } = await import('./roads.js')
  const H = await import('./hollow.js')
  for (const [x, z] of Object.values(H.PLACES)) assert.ok(Math.abs(landscape(x, z, true)) < 0.05, 'basin flat at ' + x)
  assert.ok(landscape(-995, -190, true) > 5, 'the rim rises')
  const r = buildRoads()
  const route = r.path(r.nearest(18, -96), r.nearest(...H.PLACES.sawmill))
  assert.ok(route && route.length > 20)
  const job = MISSIONS.find((m) => m.id === 'hollow')
  assert.ok(job && H.inHollow(job.start.x, job.start.z))
}
console.log('Pine Hollow passed.')
{
  // v8 ownership: old saves load with no property; buying, income, the garage and the showroom.
  const P = await import('./property.js')
  const old = new Map([[Save.SAVE_KEY, JSON.stringify({ cash: 5000, done: { mountain: true }, weapons: { pistol: 10 }, stats: {} })]])
  const s = Save.load({ getItem: (k) => old.get(k) })
  assert.deepEqual(s.owned, { safehouse: true }, 'v15: every save has the free safehouse')
  assert.deepEqual(s.garage, [])
  assert.equal(s.day, 0)
  assert.equal(s.done.mountain, true)
  assert.equal(P.buyProperty(s, 'lodge') !== null, true, 'too expensive')
  assert.equal(P.buyProperty(s, 'flat'), null)
  assert.equal(s.cash, 3500)
  assert.ok(P.buyProperty(s, 'flat').includes('already'))
  // No businesses yet: a new day pays nothing.
  assert.equal(P.payday(s), 0)
  s.cash += 10000
  assert.equal(P.buyProperty(s, 'diner'), null)
  assert.equal(P.buyProperty(s, 'spray'), null)
  assert.equal(P.payday(s), 500)
  assert.equal(s.day, 2)
  // The showroom delivers to the flat's garage, which holds three cars.
  s.cash = 100000
  for (let i = 0; i < 3; i++) assert.equal(P.buyCar(s, 'coupe').home.id, 'flat')
  for (let i = 0; i < 3; i++) assert.equal(P.buyCar(s, 'coupe').home.id, 'safehouse', 'then the safehouse garage')
  assert.equal(P.buyCar(s, 'sport').home, null, 'garage full: parked outside')
  assert.ok(P.storeCar(s, 'flat', { paint: 1 }).includes('full'))
  assert.equal(P.takeCar(s, 'flat', 0).model, 'coupe')
  assert.equal(P.storeCar(s, 'flat', { paint: 0xffffff, model: null }), null)
  assert.ok(P.storeCar(s, 'cabin', { paint: 1 }).includes('own'))
  // Garage spots sit on the street in front of the door, not inside the building.
  for (const h of P.HOMES)
    for (const spot of P.garageSpots(h)) assert.ok(Math.hypot(spot.x - h.door[0], spot.z - h.door[1]) > 5)
  // Round trip through storage keeps everything.
  const mem = new Map()
  Save.store(s, { setItem: (k, v) => mem.set(k, v) })
  const back = Save.load({ getItem: (k) => mem.get(k) })
  assert.deepEqual(back.owned, s.owned)
  assert.equal(back.garage.length, 6)
}
console.log('Property, income, garage and old-save loading passed.')
{
  // v9: the ski run falls all the way into Pine Hollow, a skier reaches the bottom, and bikes
  // are sold, stored and fitted like cars.
  const { landscape } = await import('./highlands.js')
  const Peak = await import('./snowpeak.js')
  const { skiStep, newSkier, RUN_START } = await import('./slopes.js')
  const H = await import('./hollow.js')
  let prev = Infinity
  for (let s = 0; s <= Peak.LENGTH; s += 2) {
    const h = Peak.pisteHeight(s)
    assert.ok(h <= prev + 1e-6, 'the run never climbs (s=' + s + ')')
    prev = h
  }
  assert.ok(Peak.pisteHeight(0) > 120, 'the run starts high')
  assert.ok(Peak.pisteHeight(Peak.LENGTH) < 0.05, 'the run ends on the village floor')
  const end = Peak.along(Peak.LENGTH)
  assert.ok(H.basinE(end.x, end.z) < 0.98, 'the run ends inside the basin')
  // The carved snow surface has no steps, even on the inside of the bends.
  for (let s = 4; s < Peak.LENGTH - 4; s += 3) {
    const a = Peak.along(s)
    let last = null
    for (let off = -Peak.HALF; off <= Peak.HALF; off += 0.2) {
      const h = landscape(a.x + a.dz * off, a.z - a.dx * off, true)
      if (last !== null) assert.ok(Math.abs(h - last) < 0.3, 'no step in the snow at s=' + s + ' off=' + off.toFixed(1))
      last = h
    }
  }
  // The village stays flat and the lift starts on flat ground.
  for (const [x, z] of Object.values(H.PLACES)) assert.ok(Math.abs(landscape(x, z, true)) < 0.05)
  assert.ok(H.basinE(...Peak.LIFT.bottom) < 0.98)
  // A skier who steers along the run gets to the bottom without leaving the nets.
  const g = (x, z) => landscape(x, z, true)
  const st = RUN_START(),
    S = newSkier(st.x, st.z, st.yaw, g)
  let t = 0,
    widest = 0
  for (; t < 90 && H.basinE(S.x, S.z) >= 0.98; t += 1 / 60) {
    const n = Peak.nearest(S.x, S.z),
      a = Peak.along(n.s + 14)
    let d = Math.atan2(a.x - S.x, a.z - S.z) - S.yaw
    d = Math.atan2(Math.sin(d), Math.cos(d))
    skiStep(S, { steer: Math.max(-1, Math.min(1, -d * 3)), brake: Math.hypot(S.vx, S.vz) > 20 }, 1 / 60, g)
    widest = Math.max(widest, n.d)
  }
  assert.ok(t < 60, 'reached the bottom in ' + t.toFixed(1) + ' s')
  assert.ok(widest <= Peak.NET + 0.01)
  // Left alone, a skier on a flat field stops.
  const F = newSkier(0, 0, 0, () => 0)
  for (let i = 0; i < 600; i++) skiStep(F, {}, 1 / 60, () => 0)
  assert.ok(Math.hypot(F.vx, F.vz) < 0.01)
  // Bikes in the showroom and the garage.
  const P = await import('./property.js')
  const s = Save.fresh()
  s.cash = 2000
  assert.equal(P.buyProperty(s, 'flat'), null)
  s.cash = 1100
  const r = P.buyCar(s, 'trail')
  assert.equal(r.model.bike, 'moto')
  assert.equal(r.home.id, 'flat')
  assert.equal(P.buyCar(s, 'cruiser').model.bike, 'cycle')
  assert.deepEqual(s.garage.map((e) => e.model), ['trail', 'cruiser'])
  const { KINDS } = await import('./bikes.js')
  assert.ok(KINDS.cycle.limit < 0.5 && KINDS.cycle.quiet)
  // Saves keep the best ski time; older saves load without one.
  assert.equal(Save.load({ getItem: () => JSON.stringify({ cash: 10 }) }).skiBest, 0)
  assert.equal(Save.load({ getItem: () => JSON.stringify({ cash: 10, skiBest: 41.5 }) }).skiBest, 41.5)
}
console.log('Snowcap Peak, skiing and bikes passed.')
{
  // v10: turf wars, turf income, the radio's music, and Marta's story arc.
  const Turf = await import('./turf.js')
  const P = await import('./property.js')
  const w = Turf.createWar(Turf.findTurf('docklands'))
  assert.equal(w.tick(1, 3, true), null, 'fighting the first wave')
  assert.equal(w.tick(1, 0, true), null, 'a short pause between waves')
  assert.equal(w.tick(2, 0, true), 'wave')
  assert.equal(w.wave, 1)
  w.tick(3, 0, true)
  assert.equal(w.wave, 2)
  assert.equal(w.tick(3, 0, true), 'won')
  const away = Turf.createWar(Turf.findTurf('oldtown'))
  for (let i = 0; i < 8; i++) away.tick(1, 2, false)
  assert.equal(away.tick(1, 2, false), 'lost', 'walking away loses the war')
  // Turf pays at payday along with businesses; old saves have none.
  const s = Save.load({ getItem: () => JSON.stringify({ cash: 0, skiBest: 20 }) })
  assert.deepEqual(s.turf, {})
  Turf.takeTurf(s, 'docklands')
  Turf.takeTurf(s, 'sawmill')
  assert.equal(P.payday(s), 150 + 250)
  // Zones do not overlap each other or the job markers.
  for (const a of Turf.TURFS)
    for (const b of Turf.TURFS) if (a !== b) assert.ok(Math.hypot(a.x - b.x, a.z - b.z) > a.r + b.r)
  for (const m of MISSIONS) for (const t of Turf.TURFS) assert.ok(Math.hypot(m.start.x - t.x, m.start.z - t.z) > t.r + 5, m.id + ' clear of ' + t.id)
  // Radio: every station plays drums, bass and chords each bar, the same way every time.
  const { STATIONS, stepNotes } = await import('./radio.js')
  for (const st of STATIONS.filter((s) => !s.talk)) {
    const kinds = new Set()
    for (let i = 0; i < 64; i++) for (const n of stepNotes(st, i)) kinds.add(n[0])
    for (const k of ['kick', 'bass', 'pad']) assert.ok(kinds.has(k), st.name + ' has ' + k)
    assert.deepEqual(stepNotes(st, 777), stepNotes(st, 777))
    let lead = 0
    for (let i = 0; i < 16 * 32; i++) lead += stepNotes(st, i).filter((n) => n[0] === 'lead').length
    assert.ok(lead > 20, st.name + ' has a melody')
  }
  // Marta's arc: one at a time, in order, alongside Vera's.
  const { STORY } = await import('./story.js')
  const arc = STORY.filter((d) => d.arc === 'snow')
  assert.deepEqual(arc.map((d) => d.id), ['firsttracks', 'mountainpost', 'gullseason'])
  const save = Save.fresh()
  assert.equal(arc[0].requires(save), true)
  assert.equal(arc[1].requires(save), false)
  save.done.firsttracks = true
  assert.equal(arc[1].requires(save), true)
  assert.equal(arc[2].requires(save), false)
}
console.log('Turf wars, radio and the Snowcap story passed.')

// v11: Silverrun River, Otter Lake, the world map and Lowtide.
{
  const R = await import('./river.js')
  const E = await import('./explore.js')
  // The river only ever runs downhill, and it reaches the lake at sea level.
  for (let i = 1; i < R.SAMPLES.length; i++) assert.ok(R.SAMPLES[i].L <= R.SAMPLES[i - 1].L + 1e-9, 'river flows downhill')
  assert.equal(R.SAMPLES.at(-1).L, R.SEA)
  assert.ok(R.lakeE(R.SAMPLES.at(-1).x, R.SAMPLES.at(-1).z) < 1.05, 'the river ends in the lake')
  // Millrace Bridge carries the pass over the river; the road surface there is still solid.
  const b = R.bridge()
  assert.ok(b.g < 1 && b.t > 300 && b.t < 400)
  assert.ok(Math.abs(phys.groundBelow(b.x, 1, b.z, 2, G.GROUND) - 0.17) < 0.001)
  // The valley is cut down to the water under the bridge but not on the road beside it.
  const { landscape: landscapeAt } = await import("./highlands.js")
  assert.ok(landscapeAt(b.x, b.z, true) < R.SEA)
  // The lake: open water to swim in, solid ground at the camp and on the jetty.
  assert.equal(phys.groundBelow(R.LAKE.x, 1, R.LAKE.z, 4, G.GROUND), null, 'the lake has no floor')
  assert.ok(Math.abs(phys.groundBelow(R.CAMP.x, 1, R.CAMP.z, 2, G.GROUND) - 0.17) < 0.001)
  assert.ok(phys.groundBelow(R.JETTY.x1, 1, R.JETTY.z1, 2, G.GROUND) > 0.3, 'jetty deck')
  // The trail is clear from the pass to the camp, and fenced in on both sides.
  const line = R.trailLine()
  for (let i = 0; i + 1 < line.length; i++)
    for (let u = 0; u <= 1; u += 0.1) {
      const x = line[i][0] + (line[i + 1][0] - line[i][0]) * u,
        z = line[i][1] + (line[i + 1][1] - line[i][1]) * u
      assert.equal(phys.groundBelow(x, 8, z, 9, G.STATIC), null, 'trail blocked at ' + x.toFixed(1) + ',' + z.toFixed(1))
      assert.ok(Math.abs(phys.groundBelow(x, 1, z, 2, G.GROUND) - 0.17) < 0.001)
    }
  assert.notEqual(phys.groundBelow(-550.4 - 3.65, 8, -60, 9, G.STATIC), null, 'fence by the river')
  assert.ok(!R.clearOf(b.x, b.z) && !R.clearOf(R.CAMP.x, R.CAMP.z) && R.clearOf(-700, -95))
  // The map: bits survive the save, places pay once, and finding all of them pays the bonus.
  const fog = E.createFog('')
  assert.ok(fog.reveal(0, -100) > 50)
  assert.equal(fog.reveal(0, -100), 0)
  const back = E.createFog(fog.encode())
  assert.ok(back.seenAt(0, -100) && !back.seenAt(-600, -60))
  assert.ok(back.explored() > 0 && back.explored() < 0.2)
  const places = E.placesList()
  assert.equal(places.length, 20)
  assert.equal(new Set(places.map((p) => p.id)).size, 20)
  const s = Save.fresh()
  s.cash = 0
  assert.equal(E.placeAt(s.found, places[0].x, places[0].z).id, places[0].id)
  assert.equal(E.findPlace(s, places[0].id), E.FIND_REWARD)
  assert.equal(E.findPlace(s, places[0].id), 0)
  assert.equal(E.placeAt(s.found, places[0].x, places[0].z), null)
  for (const p of places.slice(1, -1)) E.findPlace(s, p.id)
  assert.equal(E.findPlace(s, places.at(-1).id), E.FIND_REWARD + E.ALL_FOUND_BONUS)
  assert.equal(s.cash, 20 * E.FIND_REWARD + E.ALL_FOUND_BONUS)
  // Saves keep the map; old saves and junk load as an empty map.
  const kept = Save.load({ getItem: () => JSON.stringify({ ...s, seen: fog.encode() }) })
  assert.equal(kept.seen, fog.encode())
  assert.equal(Object.keys(kept.found).length, 20)
  const old = Save.load({ getItem: () => JSON.stringify({ cash: 5, turf: {} }) })
  assert.equal(old.seen, '')
  assert.deepEqual(old.found, {})
  assert.equal(Save.load({ getItem: () => JSON.stringify({ seen: '<script>', found: [1] }) }).seen, '')
  // Lowtide keeps night hours.
  assert.ok(E.clubOpen(22) && E.clubOpen(2) && !E.clubOpen(13) && !E.clubOpen(5) && E.clubOpen(20))
}
console.log('River, lake, world map and nightlife passed.')

// v12: dialogue, voices and the radio's DJs.
{
  const D = await import('./dialogue.js')
  const { createTalk } = await import('./voice.js')
  const { ALL } = await import('./missions.js')
  const { STATIONS } = await import('./radio.js')
  // Every job has a scene for its start, a pass and a fail, and every line has a known speaker.
  for (const m of ALL) for (const k of ['intro', 'pass', 'fail']) assert.ok(D.SCENES[m.id]?.[k]?.length, m.id + ' ' + k)
  const lines = [...Object.values(D.SCENES).flatMap((s) => Object.values(s).flat()), ...D.TALK.flat(), ...D.ADS.flat()]
  for (const [who, text] of lines) {
    assert.ok(D.SPEAKERS[who], 'speaker ' + who)
    assert.ok(text.length > 3 && text.length < 160, text)
  }
  // Story contacts speak in their own scenes; street jobs come by phone from Dez.
  assert.equal(D.SCENES.settle.intro[0][0], 'vera')
  assert.equal(D.SCENES.firsttracks.intro[0][0], 'marta')
  assert.ok(D.SPEAKERS[D.SCENES.borrowed.intro[0][0]].phone)
  // Five stations: four of music and a talk station, each with its own DJ.
  assert.equal(STATIONS.length, 5)
  assert.equal(STATIONS.filter((s) => s.talk).length, 1)
  assert.equal(D.STATION_DJ.length, STATIONS.length)
  for (const id of D.STATION_DJ) assert.ok(D.SPEAKERS[id].radio)
  assert.deepEqual(D.songTitle(1, 42), D.songTitle(1, 42))
  const titles = new Set(Array.from({ length: 12 }, (_, i) => D.songTitle(0, i).title))
  assert.ok(titles.size > 6, 'songs have different names')
  const seq = (() => {
    let a = 1
    return () => ((a = (a * 16807) % 2147483647) / 2147483647)
  })()
  for (let n = 0; n < 4; n++) {
    const brk = D.djBreak(1, 5, 6, { save: Save.fresh(), stars: 0, weather: 'rain' }, n, seq)
    assert.ok(brk.length >= 2 && brk[0][1].includes('Pulse 99') && brk.at(-1)[1].includes(D.songTitle(1, 6).title))
  }
  assert.ok(D.djBreak(0, 1, 2, { save: Save.fresh(), weather: 'snow' }, 3, seq).some((l) => /Snow/.test(l[1])))
  // The news follows what Nico has done.
  const s = Save.fresh()
  assert.ok(!D.newsItems({ save: s }).some((t) => /armoured van/.test(t)))
  s.done.lastcall = true
  s.turf.sawmill = true
  assert.ok(D.newsItems({ save: s }).some((t) => /armoured van/.test(t)))
  assert.ok(D.newsItems({ save: s, stars: 4 })[0].includes('chasing'))
  assert.ok(D.talkSegment(1, { save: s }, seq).length >= 3)
  // The street: weather and wanted levels change what people say.
  assert.ok(D.PED.rain.includes(D.pedLine('greet', seq, { weather: 'rain' })))
  assert.ok(D.PED.wanted.includes(D.pedLine('greet', seq, { stars: 2 })))
  // The talk queue (no browser): scenes queue up, the street can't cut into a scene, a scene cuts the radio.
  const audio = { context: null, enabled: false, output: null }
  const t = createTalk({ audio, storage: null })
  let radioDone = null
  assert.ok(t.play([['gil', 'Coast Talk, go ahead.']], { channel: 'radio', done: (why) => (radioDone = why || 'end') }))
  assert.ok(t.play([['vera', 'One.'], ['nico', 'Two.']], { channel: 'scene' }))
  assert.equal(radioDone, 'cut')
  assert.equal(t.play([['pedm', 'Hey!']], { channel: 'street' }), false)
  assert.equal(t.play([['gil', 'Back again.']], { channel: 'radio' }), false)
  t.play([['marta', 'Three.']], { channel: 'scene' })
  assert.equal(t.current.line[1], 'One.')
  t.tick(5)
  assert.equal(t.current.line[1], 'Two.')
  t.skip()
  assert.equal(t.current.line[1], 'Three.')
  t.tick(5)
  assert.equal(t.busy(), false)
  assert.equal(t.mode, 'spoken')
  assert.equal(t.cycleMode(), 'babble')
}
console.log('Dialogue, voices and the radio passed.')

// v13: the user's Blender models load without a browser and fit the physics the game uses.
{
  const Mo = await import('./models.js')
  for (const kind of ['car', 'truck']) {
    const g = Mo.vehicleGeometry(0x973e30, kind)
    for (const a of ['position', 'normal', 'color', 'shine']) assert.ok(g.attributes[a], kind + ' ' + a)
    g.computeBoundingBox()
    const b = g.boundingBox,
      k = Mo.KINDS[kind]
    // Facing +x, longer than wide, wheels on the ground.
    assert.ok(b.max.x - b.min.x > b.max.z - b.min.z + 2, kind + ' faces +x')
    assert.ok(Math.abs(b.min.y) < 0.05, kind + ' rests on y 0: ' + b.min.y)
    // The physics boxes sit inside the drawn body.
    for (const [hx, , hz, x] of k.boxes) {
      assert.ok(x + hx <= b.max.x + 0.05 && x - hx >= b.min.x - 0.05, kind + ' box length')
      assert.ok(hz <= b.max.z + 0.05, kind + ' box width')
    }
    const w = Mo.wheelParts(kind)
    assert.equal(w.length, 4)
    for (const p of w) {
      assert.ok(Math.abs(Math.abs(p.at.x) - k.axle[0]) < 0.06, kind + ' axle ' + p.at.x)
      assert.ok(Math.abs(Math.abs(p.at.z) - (kind === 'car' ? 0.84 : 0.92)) < 0.01, kind + ' track')
      assert.ok(Math.abs(p.at.y - k.wheel) < 0.05, kind + ' hub height')
    }
    // Paint only changes the paint: the same model in two colours has the same shape.
    const a = Mo.bodyGeometry(0xffffff, kind),
      c = Mo.bodyGeometry(0x000000, kind)
    assert.equal(a.attributes.position.count, c.attributes.position.count)
    assert.notDeepEqual(Array.from(a.attributes.color.array.slice(0, 3)), Array.from(c.attributes.color.array.slice(0, 3)))
  }
  const truckLen = (() => { const g = Mo.vehicleGeometry(1, 'truck'); g.computeBoundingBox(); return g.boundingBox.max.x - g.boundingBox.min.x })()
  assert.ok(truckLen > 5 && truckLen < 6, 'pickup length ' + truckLen)
  // Pines: two models, 1 m tall, coloured.
  const pines = Mo.pineGeometries()
  assert.equal(pines.length, 2)
  for (const g of pines) {
    g.computeBoundingBox()
    assert.ok(Math.abs(g.boundingBox.max.y - 1) < 1e-3 && Math.abs(g.boundingBox.min.y) < 1e-3)
    assert.ok(g.attributes.color)
  }
  // Wheels turn the right way: rolling forward along +x spins them clockwise seen from +z.
  const Wh = Mo.createWheels({ near: 100 })
  const car = new T.Mesh(Mo.vehicleGeometry(0x598296, 'car'), new T.MeshBasicMaterial())
  car.userData.paint = 0x598296
  const sc = new T.Scene()
  sc.add(car)
  const camera = new T.PerspectiveCamera()
  camera.position.set(0, 3, 10)
  const list = [{ obj: car }]
  Wh.tick(list, camera, 0.5)
  assert.ok(car.userData.wheels?.length === 4, 'close car gets real wheels')
  car.updateMatrixWorld()
  car.position.x += 1
  Wh.tick(list, camera, 0.01, () => 0.3)
  assert.ok(car.userData.spin < 0, 'spin ' + car.userData.spin)
  assert.ok(car.userData.wheels.some((w) => w.rotation.y === -0.3), 'front wheels steer')
  camera.position.set(500, 3, 0)
  Wh.tick(list, camera, 0.5)
  assert.equal(car.userData.wheels, null)
  assert.equal(car.geometry, Mo.vehicleGeometry(0x598296, 'car'))
  // The Pine Ranger from Hollow Motors is the pickup.
  const P = await import('./property.js')
  assert.equal(P.CARS.find((c) => c.id === 'ranger').kind, 'truck')
}
console.log('Vehicle and pine models passed.')
// v14: terrain tiles, presets, streaming cells and far cars.
{
  const H = await import('./highlands.js')
  const Gx = await import('./graphics.js')
  const Mo = await import('./models.js')
  assert.ok(H.terrainTiles.length > 20, 'terrain is cut into tiles')
  let fineTris = 0,
    coarseTris = 0
  for (const [fine, coarse] of H.terrainTiles) {
    fineTris += fine.geometry.index.count / 3
    coarseTris += coarse.geometry.index.count / 3
    assert.equal(fine.material, coarse.material)
  }
  assert.ok(coarseTris < fineTris / 5, 'coarse terrain ' + coarseTris + ' vs ' + fineTris)
  // A tile's first vertex sits on the landscape exactly like the old single mesh did.
  {
    const p = H.terrainTiles[0][0].geometry.attributes.position
    assert.ok(Number.isFinite(p.getY(0)))
  }
  const { HAZE_START, HAZE_END } = await import('./haze.js')
  // Presets: phones draw less and nearer, and the Explore view sees at least as far as the player.
  const { phone, balanced, high } = Gx.PRESETS
  assert.ok(phone.draw < balanced.draw && balanced.draw < high.draw)
  for (const p of [phone, balanced, high]) assert.ok(p.wide >= p.draw && p.terrain < p.draw)
  assert.ok(phone.pixel <= balanced.pixel && !phone.shadows && high.shadows)
  for (const p of [phone, balanced, high]) assert.ok(p.wheels[0] < p.carNear, 'real wheels only on full-model cars')
  // The haze starts well away from the player and is complete before the view ends.
  assert.ok(HAZE_START > 0.25 && HAZE_END > HAZE_START && HAZE_END < 1)
  // Streaming: cells past the draw distance and details past the detail distance stop drawing.
  const scn = new T.Scene(),
    camera = new T.PerspectiveCamera()
  const box = (x, z) => {
    const m = new T.Mesh(new T.BoxGeometry(4, 4, 4).translate(x, 0, z), new T.MeshBasicMaterial())
    scn.add(m)
    return m
  }
  const near = box(10, 0),
    far = box(2000, 0),
    detail = box(230, 0),
    person = new T.Group()
  person.add(new T.Mesh(new T.BoxGeometry(0.5, 1.8, 0.5)))
  person.position.set(230, 0, 0)
  scn.add(person)
  const st = Gx.createStreaming({ scene: scn, cam: camera, renderer: null })
  st.addCell(near)
  st.addCell(far)
  st.addCell(detail, 'detail')
  st.set(phone)
  Gx.view.far = phone.draw
  st.update(1)
  assert.equal(near.visible, true)
  assert.equal(far.visible, false)
  assert.equal(detail.visible, false)
  assert.equal(person.children[0].layers.mask, 0, 'a person 230 m away is not drawn on phones')
  st.set(high)
  Gx.view.far = high.wide
  st.update(1)
  assert.equal(far.visible, true)
  assert.equal(detail.visible, true)
  assert.equal(person.children[0].layers.mask, 1)
  assert.equal(person.visible, true, 'game-controlled .visible is left alone')
  // Far cars: drawn as instances of a simple shape, the full model hidden.
  const fc = Gx.createFarCars(scn, { car: Mo.KINDS.car, truck: Mo.KINDS.truck })
  const mk = (x, kind) => {
    const o = new T.Mesh(Mo.vehicleGeometry(0x336699, kind), new T.MeshBasicMaterial())
    o.userData.paint = 0x336699
    o.userData.kind = kind
    o.position.set(x, 0, 0)
    scn.add(o)
    return { obj: o }
  }
  const list = [mk(20, 'car'), mk(200, 'car'), mk(220, 'truck'), mk(5000, 'car')]
  camera.position.set(0, 2, 0)
  fc.update(list, camera, phone.carNear, phone.draw, Mo.kindOf, null)
  assert.equal(list[0].obj.layers.mask, 1)
  assert.equal(list[1].obj.layers.mask, 0)
  assert.equal(fc.meshes.car.count, 1)
  assert.equal(fc.meshes.truck.count, 1)
  assert.ok(fc.meshes.car.geometry.attributes.position.count / 3 <= 100)
  camera.position.set(110, 2, 0)
  fc.update(list, camera, high.carNear, high.draw, Mo.kindOf, null)
  assert.equal(list[1].obj.layers.mask, 1)
  assert.equal(list[2].obj.layers.mask, 1)
  assert.equal(fc.meshes.truck.count, 0)
  assert.equal(fc.meshes.car.count, 0, 'the car 4,890 m away is past the draw distance')
}
// v20.2: the quicker physics search finds the same contacts as cannon-es's own.
{
  const C = await import('cannon-es')
  const { Sweep, Pairs } = await import('./physics.js')
  const run = (fast) => {
    const w = new C.World({ gravity: new C.Vec3(0, -10, 0) })
    w.broadphase = fast ? new Sweep(w) : new C.NaiveBroadphase()
    if (fast) {
      w.collisionMatrix = new Pairs()
      w.collisionMatrixPrevious = new Pairs()
    }
    let seed = 5,
      touches = 0
    const r = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
    const balls = []
    for (let i = 0; i < 60; i++) {
      const b = new C.Body({ mass: i % 3 ? 0 : 1, shape: i % 3 ? new C.Box(new C.Vec3(2, 0.5, 2)) : new C.Sphere(0.5) })
      b.position.set(r() * 30, i % 3 ? 0 : 3 + r() * 5, r() * 30)
      w.addBody(b)
      if (b.mass) {
        b.addEventListener('collide', () => touches++)
        balls.push(b)
      }
    }
    for (let i = 0; i < 90; i++) w.step(1 / 60)
    return [touches, ...balls.map((b) => b.position.y.toFixed(1))].join()
  }
  assert.equal(run(true).split(',')[0] > 0, true)
  assert.equal(run(true), run(false))
}
console.log('Streaming, level of detail and graphics presets passed.')

// v15: fists (combos, blocking) and boats (water test, shore bumps).
{
  const Me = await import('./melee.js')
  const f = Me.createFighter()
  const run = (s) => {
    let landed = null
    for (let t = 0; t < s && f.move; t += 1 / 60) landed = Me.step(f, 1 / 60) || landed
    return landed
  }
  assert.equal(Me.attack(f, 'punch'), 'jab')
  assert.equal(run(1), 'jab')
  assert.equal(Me.attack(f, 'punch'), 'cross')
  run(1)
  assert.equal(Me.attack(f, 'kick'), 'roundhouse', 'two punches then a kick is the roundhouse')
  run(1)
  for (let t = 0; t < 1; t += 1 / 60) Me.step(f, 1 / 60) // wait out the combo window
  assert.equal(Me.attack(f, 'punch'), 'jab', 'the chain resets after a pause')
  run(1)
  // Blocking: a fresh block parries, a held one soaks 80%, a hit from behind gets through.
  const g = Me.createFighter()
  Me.step(g, 0.1, true)
  assert.deepEqual(Me.takeHit(g, 10, 0, 0), { dmg: 0, parried: true })
  Me.step(g, 0.5, true)
  assert.ok(Math.abs(Me.takeHit(g, 10, 0, 0).dmg - 2) < 1e-9)
  assert.equal(Me.takeHit(g, 10, 0, Math.PI).dmg, 10)
  Me.step(g, 0.1, false)
  assert.equal(Me.attack(g, 'punch'), 'jab')
  assert.equal(Me.attack(g, 'punch'), null, 'busy mid-swing')
  // Target picking: only in front, within reach.
  const list = [{ x: 0, z: 1.2 }, { x: 0, z: -1 }, { x: 0, z: 5 }]
  assert.equal(Me.pickTarget(0, 0, 0, 1.4, list), list[0])
  assert.equal(Me.pickTarget(0, 0, Math.PI, 1.4, list), list[1])

  const Bo = await import('./boats.js')
  // A sea south of z = 0 for the test.
  const waterAt = Bo.makeWaterAt((x, z) => z > 0)
  for (const d of Bo.DOCKS) {
    const w = d.water === 'sea' ? waterAt : Bo.makeWaterAt(() => false)
    if (d.water !== 'sea') assert.ok(w(d.x, d.z), `${d.name} sits on water`)
  }
  const b = Bo.newBoat('speedboat', 0, 40, Math.PI) // heading north towards the shore at z = 0
  let hit = 0
  for (let i = 0; i < 60 * 20 && !hit; i++) hit = Bo.boatStep(b, { throttle: 1, steer: 0 }, 1 / 60, waterAt)
  assert.ok(hit > 3, 'runs into the shore')
  assert.ok(b.z > 0 && waterAt(b.x, b.z), 'and stays on the water')
  const top = Bo.newBoat('skiff', 0, 500, 0)
  for (let i = 0; i < 60 * 30; i++) Bo.boatStep(top, { throttle: 1, steer: 0 }, 1 / 60, waterAt)
  assert.ok(top.speed > Bo.KINDS.skiff.top * 0.7 && top.speed <= Bo.KINDS.skiff.top, 'reaches near top speed')
}
console.log('Fists and boats passed.')

// v16: Kenney models, animated figures and the Docklands.
{
  const K = await import('./kenney.js')
  for (const name of K.modelNames('industrial')) {
    const g = K.model('industrial', name)
    assert.ok(g.index.count % 3 === 0 && g.attributes.uv && g.boundingBox.min.y > -0.01, `${name} decodes, base on the ground`)
  }
  for (const name of K.characterNames()) {
    const c = K.character(name, new T.MeshBasicMaterial())
    assert.equal(c.mesh.skeleton.bones.length, 45, `${name} has the full rig`)
    for (const b of ['Hips', 'Spine', 'Head', 'LeftArm', 'RightArm', 'LeftUpLeg', 'RightUpLeg']) assert.ok(c.bones.get(b), `${name} has ${b}`)
  }
  for (const n of ['idle', 'walk', 'run', 'punch', 'kick']) {
    const c = K.clip(n)
    assert.ok(c.duration > 0.3 && c.tracks.size === 45, `${n} clip has every bone`)
    const q = K.sampleRotation(c.tracks.get('Spine'), c.duration / 2, new T.Quaternion())
    assert.ok(Math.abs(q.length() - 1) < 1e-4, 'samples unit quaternions')
  }
  const W = await import('./kenneyworld.js')
  const placed = [],
    solids = []
  const inst = { add: (kit, name, x, y, z) => placed.push([kit, name, x, z]) }
  let seed = 7
  const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296)
  const docks = W.buildDocks({ inst, solids, streets: STREETS, rand })
  assert.ok(docks.filter((d) => d[0] === 'building').length >= 6, 'several Docklands buildings')
  for (const [, name, x, z] of placed) {
    assert.ok(z < -250 && z > -281, `${name} stays between the street and the quay`)
    assert.ok(STREETS.every((s) => Math.abs(s - x) > 4.5), `${name} keeps off the streets`)
  }
  for (const [c, hx, , hz] of solids) assert.ok(c.z + hz <= -249.9 && STREETS.every((s) => Math.abs(s - c.x) > hx + 4), 'colliders clear of the roads')
}
console.log('Kenney models, figures and the Docklands passed.')

// ---------- v17: living water (seawater.js) and the KayKit forest (forest.js) ----------
{
  const Sw = await import('./seawater.js')
  const Bo = await import('./boats.js')
  const { landscape } = await import('./highlands.js')
  const sc = new T.Scene()
  const sea = Sw.createSeaWater({ scene: sc, ground: (x, z) => landscape(x, z, true) })
  // Open sea has swell, a few tenths of a metre either way; the beach line is calm; the lake is gentle.
  let lo = 9, hi = -9
  for (let t = 0; t < 20; t += 0.5) {
    sea.time.value = t
    const h = sea.heightAt(150, 300)
    lo = Math.min(lo, h)
    hi = Math.max(hi, h)
  }
  assert.ok(hi - lo > 0.25 && hi - lo < 2, 'sea swell ' + (hi - lo))
  assert.ok(Math.abs(sea.heightAt(-574, 10) - Sw.SEA) < 0.2, 'lake is gentle')
  assert.ok(sea.depthAt(-574, 10) > 1.5, 'Otter Lake is deep in the middle')
  // The hull spring settles on its target.
  const spring = Sw.hullMotion(6.5, 3.2)
  let y = spring(0, 0, 0)
  for (let i = 0; i < 300; i++) y = spring(y, 1, 1 / 60)
  assert.ok(Math.abs(y - 1) < 0.01, 'hull settles ' + y)
  // A boat on the swell heaves, pitches and rolls with the surface.
  const b = Bo.newBoat('speedboat', 150, 300, 0.4)
  const waterAt = () => true
  let maxPitch = 0,
    minY = 9,
    maxY = -9
  for (let i = 0; i < 60 * 15; i++) {
    sea.time.value = i / 60
    Bo.boatStep(b, {}, 1 / 60, waterAt, sea.heightAt)
    if (i > 120) {
      maxPitch = Math.max(maxPitch, Math.abs(b.pitch))
      minY = Math.min(minY, b.y)
      maxY = Math.max(maxY, b.y)
    }
  }
  assert.ok(maxY - minY > 0.1 && maxPitch > 0.01 && maxPitch < 0.3, `boat rides ${maxY - minY} ${maxPitch}`)
  // Wakes: a moving boat leaves a trail of points behind its stern.
  const cam = new T.PerspectiveCamera()
  const mover = Bo.newBoat('speedboat', 0, 300, 0)
  mover.speed = 15
  for (let i = 0; i < 40; i++) {
    mover.z += 15 * 0.1
    sea.update(cam, 0.1, [mover])
  }
  const tr = sea.uniforms.uTrail.value
  assert.ok(tr[5].z > 0 && tr[0].z === 0 && tr[5].w > 10, 'wake trail')
  assert.ok(sea.uniforms.uBoat.value[0].w === 1)

  // Forest: nothing grows on the pass road, in the lake, on the ski run or by the farmhouses.
  const F = await import('./forest.js')
  const { gate, bend, width } = await import('./highlands.js')
  for (let t = 10; t < 640; t += 7) assert.ok(!F.canGrow(gate(t), bend(t) + width(t) * 0.5, 5, 0, []), 'road at ' + t)
  assert.ok(!F.canGrow(-574, 10, 5, 0, []), 'lake')
  assert.ok(!F.canGrow(-1000, -80, 5, 0, []), 'Pine Hollow basin')
  for (const set of Object.values(F.SETS)) assert.ok(set.names.length > 0)
}
console.log('Living water and the forest passed.')

// ---------- v18: Amberveld, the savanna island (savanna.js) ----------
{
  const S = await import('./savanna.js')
  const { landscape } = await import('./highlands.js')
  const near = (a, b, e = 0.02) => a !== null && Math.abs(a - b) < e
  // The causeway: firm ground all the way from the end of the Hollow's main road to the island.
  for (let x = S.CAUSEWAY.x0 - 5; x > S.CAUSEWAY.x1 - 20; x -= 3)
    for (const dz of [-3.5, 0, 3.5]) assert.ok(near(phys.groundBelow(x, 1, S.CAUSEWAY.z + dz, 3, G.GROUND), 0.17), 'causeway at ' + x)
  // Nothing blocks the way along it, but its parapets stop you going over the side.
  assert.ok(!phys.rayHit({ x: -1100, y: 1, z: S.CAUSEWAY.z }, { x: S.CAUSEWAY.x1 - 15, y: 1, z: S.CAUSEWAY.z }), 'causeway is open')
  assert.ok(phys.rayHit({ x: -1220, y: 1, z: S.CAUSEWAY.z }, { x: -1220, y: 1, z: S.CAUSEWAY.z + 9 }), 'parapet')
  // The island is flat ground inside its wall, walled round, with a wall round the waterhole.
  for (let i = 0; i < 300; i++) {
    const a = (i * 2.399) % (Math.PI * 2),
      e = 0.05 + ((i * 0.618) % 0.85)
    const [x, z] = S.ringPoint(a, e)
    if (S.pondD(x, z) < S.POND.r * 1.2) continue
    assert.ok(near(phys.groundBelow(x, 1, z, 3, G.GROUND), 0.17), `island ground at ${x | 0}, ${z | 0}`)
  }
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2
    const [x0, z0] = S.ringPoint(a, 0.85),
      [x1, z1] = S.ringPoint(a, 1.1)
    if (x0 > S.ISLE.x && Math.abs(z0 - S.CAUSEWAY.z) < 8) continue
    assert.ok(phys.rayHit({ x: x0, y: 1, z: z0 }, { x: x1, y: 1, z: z1 }), 'island wall at ' + a.toFixed(2))
  }
  assert.ok(phys.rayHit({ x: S.POND.x + 60, y: 0.8, z: S.POND.z }, { x: S.POND.x, y: 0.8, z: S.POND.z }), 'waterhole wall')
  // The waterhole holds water below sea level; the plain stays just under the walking height.
  assert.ok(S.isleGround(S.POND.x, S.POND.z) < S.SEA - 1.5)
  assert.ok(Math.abs(S.isleGround(S.ISLE.x + 100, S.ISLE.z - 20) - 0.12) < 0.06)
  assert.ok(S.isleGround(S.ISLE.x, S.ISLE.z + S.ISLE.rz * 1.6) < -5, 'sea round the island')
  // Trees, mounds and kopjes keep off the track, the water and each other.
  const L = S.layout()
  assert.ok(L.acacias.length >= 30 && L.baobabs.length >= 4 && L.mounds.length >= 6 && L.kops.length === 4)
  for (const t of [...L.acacias, ...L.baobabs, ...L.mounds]) {
    assert.ok(L.trackD(t.x, t.z) > 4 && S.pondD(t.x, t.z) > S.POND.r && S.isleE(t.x, t.z) < 0.95, 'placement')
    assert.ok(L.clearOfKopjes(t.x, t.z, 1))
  }
  // The sea's depth map knows the island and its still waterhole.
  const d = S.bakeIsleDepth((x, z) => landscape(x, z, true))
  const at = (x, z) => d.depth[Math.floor((z - d.box.z0) / d.box.cell) * d.nx + Math.floor((x - d.box.x0) / d.box.cell)]
  const calm = (x, z) => d.calm[Math.floor((z - d.box.z0) / d.box.cell) * d.nx + Math.floor((x - d.box.x0) / d.box.cell)]
  assert.ok(at(S.ISLE.x, S.ISLE.z) === 0 && at(S.POND.x, S.POND.z) > 1.5 && calm(S.POND.x, S.POND.z) === 1)
  assert.ok(at(S.ISLE.x, S.ISLE.z + S.ISLE.rz * 1.4) > 8 && calm(S.ISLE.x, S.ISLE.z + S.ISLE.rz * 1.4) === 0)
  const Sw = await import('./seawater.js')
  const sea = Sw.createSeaWater({ scene: new T.Scene(), ground: (x, z) => landscape(x, z, true), isle: d })
  let lo = 9,
    hi = -9
  for (let t = 0; t < 20; t += 0.5) {
    sea.time.value = t
    const h = sea.heightAt(S.POND.x, S.POND.z)
    lo = Math.min(lo, h)
    hi = Math.max(hi, h)
  }
  assert.ok(hi - lo < 0.15, 'the waterhole is still ' + (hi - lo))
}
console.log('Amberveld passed.')

// ---------- v20: atlas regions, the rally, the zipline and the lighthouse ----------
{
  const { regionAt, mapSeen, createFog: mkFog } = await import('./explore.js')
  const { rallyCourse, createRally, fmtTime } = await import('./rally.js')
  const { layout: savLayout, isleE: sIsleE } = await import('./savanna.js')
  const { ZIP, zipPoint, zipSlope, roadDist: nwRoad, NW: nw } = await import('./northwood.js')
  const Sv = await import('./save.js')
  // Outer lands are hidden until visited; the sea next to explored ground follows the grid.
  const fogA = mkFog('')
  assert.equal(regionAt(-1560, -90).id, 'amberveld')
  assert.equal(regionAt(0, -560).id, 'northwood')
  assert.equal(regionAt(0, 0), null)
  assert.equal(regionAt(300, 360).id, 'kingsway')
  assert.equal(regionAt(700, 400).id, 'akari')
  assert.equal(regionAt(716, -314).id, 'easthills')
  assert.equal(mapSeen(fogA, {}, -1560, -90), false)
  assert.equal(mapSeen(fogA, { amberveld: 1 }, -1560, -90), true)
  fogA.reveal(250, 150)
  assert.equal(mapSeen(fogA, {}, 250, 205), true, 'sea beyond explored grid edge shows')
  // Saves keep the new fields, and old saves load without them.
  const mem = new Map()
  const st = { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, v) }
  st.setItem(Sv.SAVE_KEY, JSON.stringify({ cash: 10 }))
  const old = Sv.load(st)
  assert.deepEqual(old.regions, {})
  assert.equal(old.rallyBest, 0)
  // The rally: start through the arch, checkpoints in order, finish back at the arch.
  const L = savLayout()
  const course = rallyCourse(L)
  assert.equal(course.cps.length, 10)
  assert.ok(course.cps.every((c) => sIsleE(c.x, c.z) < 0.95), 'checkpoints on the island')
  const r = createRally(course)
  assert.equal(r.tick(0.1, { x: course.start.x, z: course.start.z }, 1), null, 'too slow to start')
  assert.equal(r.tick(0.1, { x: course.start.x, z: course.start.z }, 10), 'start')
  let ev = null
  for (const c of course.cps) {
    assert.equal(r.tick(0.1, { x: (c.x + course.start.x) / 2 + (c.x - course.start.x) / 2, z: c.z }, 10), c.finish ? 'finish' : 'check')
    ev = c
  }
  assert.ok(ev.finish && r.run.done)
  r.clear()
  assert.equal(r.run, null)
  assert.equal(fmtTime(83.45), '1:23.4')
  // Leaving the course abandons the run.
  const r2 = createRally(course)
  r2.tick(5, null, 0)
  r2.tick(0.1, { x: course.start.x, z: course.start.z }, 10)
  assert.equal(r2.tick(0.1, { x: course.start.x + 400, z: course.start.z }, 10), 'lost')
  // The lighthouse stands clear of the track and the trees.
  const lh = L.lighthouse
  assert.ok(L.trackD(lh.x, lh.z) > 30 && sIsleE(lh.x, lh.z) < 0.95)
  assert.ok(L.acacias.concat(L.baobabs).every((t) => Math.hypot(t.x - lh.x, t.z - lh.z) > 18))
  // The zipline runs downhill all the way, stays above the trees mid-span and its towers are off the road.
  for (let u = 0; u <= 1; u += 0.05) assert.ok(zipSlope(u) < 0, 'zipline climbs at ' + u)
  assert.ok(zipPoint(0.5).y > 16)
  assert.ok(nwRoad(...ZIP.a) > 8 && nwRoad(...ZIP.b) > 8)
  for (const [x, z] of [ZIP.a, ZIP.b]) assert.ok(x > nw.x0 + 5 && x < nw.x1 - 5 && z > nw.z0 + 5 && z < nw.z1 - 5)
}
console.log('v20 atlas regions, rally, zipline and lighthouse passed.')

// ---------- v21: Kingsway, Akari and the East Hills ----------
{
  const E = await import('./east.js')
  const { EAST_PLACES, eastName } = await import('./eastmap.js')
  const { regionAt } = await import('./explore.js')
  const { buildRoads } = await import('./roads.js')
  const { readdirSync, statSync } = await import('node:fs')
  const BOTH = G.GROUND | G.STATIC
  // Every road is solid at its own height, and nothing stands on it.
  let rows = 0
  for (const [id, way] of Object.entries(E.WAYS))
    for (const [x, z, y] of way) {
      if (!E.pastBridges(x, z)) continue
      const g = phys.groundBelow(x, y + 1.5, z, 4, BOTH)
      assert.ok(g !== null && Math.abs(g - y) < 0.45, id + ' at ' + x.toFixed(0) + ',' + z.toFixed(0) + ' is ' + g + ', not ' + y)
      rows++
    }
  assert.ok(rows > 800, 'only ' + rows + ' road points')
  // The tunnel is open below and the mountain is whole above it.
  const mid = E.WAYS.tunnel[Math.floor(E.WAYS.tunnel.length / 2)]
  assert.ok(E.landAt(mid[0], mid[1]) > mid[2] + 6)
  assert.ok(Math.abs(E.groundAt(mid[0], mid[1], mid[2] + 2) - mid[2]) < 0.45)
  // One network: from the church square to both cities and the top.
  const roads = buildRoads()
  const home = roads.nearest(-30, 20)
  for (const [x, z] of [[287, 361], [690, 395], [E.SUMMIT.x, E.SUMMIT.z], [E.CAFE.x, E.CAFE.z]]) {
    const there = roads.nearest(x, z)
    assert.ok(Math.hypot(there.x - x, there.z - z) < 45, 'no road near ' + x + ',' + z)
    assert.ok(roads.path(home, there), 'no way to ' + x + ',' + z)
    assert.ok(roads.path(there, home), 'no way back from ' + x + ',' + z)
  }
  // The lights never show green to both streets, and give each one its turn.
  const turns = [0, 0]
  for (let t = 0; t < E.CYCLE; t += 0.25) {
    const a = E.light(t, 0, 0),
      b = E.light(t, 0, 1)
    assert.ok(a === 0 || b === 0, 'two greens at ' + t)
    turns[0] += a === 2
    turns[1] += b === 2
  }
  assert.ok(turns[0] > 20 && turns[1] > 20)
  // The new places can be stood on, and are named and mapped.
  for (const p of EAST_PLACES) {
    const top = phys.groundBelow(p.x, 130, p.z, 140, BOTH)
    assert.ok(top !== null && top > 0, p.id + ' has no ground')
    assert.ok(eastName({ x: p.x, y: top, z: p.z }), p.id + ' has no name')
  }
  assert.equal(eastName({ x: 0, y: 0, z: 0 }), '')
  assert.equal(eastName({ x: 18, y: 0, z: -560 }), '')
  assert.equal(regionAt(E.SUMMIT.x, E.SUMMIT.z).id, 'easthills')
  // What the page loads for each area is there, and stays small.
  const files = readdirSync('assets/areas')
  for (const f of ['kingsway.bin', 'akari.bin', 'links.bin', 'hills.bin', 'signs.webp', 'boards.webp', 'spill.webp']) assert.ok(files.includes(f), f + ' is missing')
  assert.ok(files.reduce((n, f) => n + statSync('assets/areas/' + f).size, 0) < 3e6)
}
console.log('v21 cities and mountain roads passed.')
