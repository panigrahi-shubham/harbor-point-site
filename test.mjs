import assert from 'node:assert/strict'
import * as T from 'three'
import { createPhysics, G } from './physics.js'
import { createPoles } from './poles.js'
import { bend, gate, length, width, buildHighlands } from './highlands.js'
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
