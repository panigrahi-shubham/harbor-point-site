// Physics world for Harbor Point: ground, sand, buildings, trees, lamp posts and the pier.
import * as C from 'cannon-es'

export const G = { GROUND: 1, STATIC: 2, PROP: 4, PLAYER: 8, CAR: 16, TRAFFIC: 32, RAG: 64 }
export const ALL = 127
export const SAND = -0.18

import { BASIN, MAIN_Z } from './hollow.js'
import { riverPhysics } from './river.js'
import { savannaPhysics, ringWall, CAUSEWAY } from './savanna.js'
import { eastPhysics, groundAt, landBlocks, inEast, NONE } from './east.js'
import { northwoodPhysics, townNorthWall } from './northwood.js'

// The world has about a thousand bodies, nearly all of them walls that never move. cannon-es
// compares every wall with every other one each step; these two do the same job without that.

// Bodies are sorted along x, so the search stops at the first one that starts past this one's end.
export class Sweep extends C.SAPBroadphase {
  collisionPairs(world, p1, p2) {
    const list = this.axisList,
      n = list.length
    // cannon-es does not notice when the game puts a body somewhere else by hand.
    for (let i = 0; i < n; i++) {
      const b = list[i],
        p = b.position,
        q = b.quaternion,
        s = (b.swept ||= {})
      if (s.x === p.x && s.y === p.y && s.z === p.z && s.a === q.x && s.b === q.y && s.c === q.z && s.d === q.w) continue
      b.aabbNeedsUpdate = true
      s.x = p.x
      s.y = p.y
      s.z = p.z
      s.a = q.x
      s.b = q.y
      s.c = q.z
      s.d = q.w
    }
    this.sortList()
    for (let i = 0; i < n; i++) {
      const a = list[i],
        lo = a.aabb.lowerBound,
        hi = a.aabb.upperBound
      for (let j = i + 1; j < n; j++) {
        const b = list[j],
          blo = b.aabb.lowerBound,
          bhi = b.aabb.upperBound
        if (blo.x > hi.x) break
        if (blo.z > hi.z || bhi.z < lo.z || blo.y > hi.y || bhi.y < lo.y) continue
        if (this.needBroadphaseCollision(a, b)) this.intersectionTest(a, b, p1, p2)
      }
    }
  }
}
// Which pairs touched in a step: only the pairs that did, not a table of all half a million.
export class Pairs {
  on = new Set()
  key(a, b) {
    return a.index > b.index ? a.index * 65536 + b.index : b.index * 65536 + a.index
  }
  get(a, b) {
    return this.on.has(this.key(a, b)) ? 1 : 0
  }
  set(a, b, value) {
    if (value) this.on.add(this.key(a, b))
    else this.on.delete(this.key(a, b))
  }
  reset() {
    this.on.clear()
  }
  setNumObjects() {}
}

export function createPhysics(ctx) {
  const { solids, trees, lampHeads, edge } = ctx
  const world = new C.World({ gravity: new C.Vec3(0, -14, 0) })
  world.broadphase = new Sweep(world)
  world.collisionMatrix = new Pairs()
  world.collisionMatrixPrevious = new Pairs()
  world.allowSleep = true
  world.solver.iterations = 8
  world.defaultContactMaterial.friction = 0.35
  world.defaultContactMaterial.restitution = 0.12

  const M = {
    ground: new C.Material('ground'),
    wall: new C.Material('wall'),
    wheel: new C.Material('wheel'),
    body: new C.Material('body'),
    player: new C.Material('player'),
    prop: new C.Material('prop'),
    ball: new C.Material('ball'),
  }
  const pair = (a, b, friction, restitution) =>
    world.addContactMaterial(new C.ContactMaterial(a, b, { friction, restitution }))
  // Wheels slide freely: the car controller supplies grip and drive forces itself.
  pair(M.wheel, M.ground, 0, 0)
  pair(M.wheel, M.wall, 0, 0.1)
  pair(M.wheel, M.prop, 0.1, 0.1)
  pair(M.body, M.ground, 0.45, 0.05)
  pair(M.body, M.wall, 0.15, 0.25)
  pair(M.body, M.body, 0.25, 0.3)
  pair(M.player, M.ground, 0, 0)
  pair(M.player, M.wall, 0, 0)
  pair(M.player, M.prop, 0, 0.1)
  pair(M.player, M.body, 0, 0.05)
  pair(M.prop, M.ground, 0.55, 0.15)
  pair(M.prop, M.wall, 0.3, 0.2)
  pair(M.ball, M.ground, 0.4, 0.82)
  pair(M.ball, M.wall, 0.3, 0.8)
  pair(M.ball, M.player, 0.2, 0.6)

  const yawQ = (a) => new C.Quaternion().setFromAxisAngle(new C.Vec3(0, 1, 0), a)
  // Static colliders are grouped into one body per 40 m cell (and per material), so the
  // broadphase deals with a few hundred bodies rather than a couple of thousand.
  const cells = new Map()
  function fixed(x, y, z, hx, hy, hz, yaw = 0, material = M.wall, group = G.STATIC, orient = null) {
    const key = [Math.floor(x / 40), Math.floor(z / 40), material.id, group].join()
    let b = cells.get(key)
    if (!b) {
      b = new C.Body({ mass: 0, material, collisionFilterGroup: group, collisionFilterMask: ALL })
      cells.set(key, b)
      world.addBody(b)
    }
    const shape = new C.Box(new C.Vec3(hx, hy, hz))
    // Shape materials matter: cannon only uses the wheel/ground pair when both shapes have one.
    shape.material = material
    b.addShape(shape, new C.Vec3(x, y, z), orient || yawQ(yaw))
    return b
  }

  // Land is cut into thin strips along x. Each strip ends at the grass edge, then a sand strip
  // continues to the water. Beyond the sand there is no floor, so things fall into the sea.
  const landEdge = (x) => {
    if (x <= 205) return edge(Math.max(x, -215))
    const t = Math.asin(Math.min(1, (x - 205) / 35))
    return edge(205) - 60 * (1 - Math.cos(t))
  }
  const sandEdge = (x) => (x <= 205 ? landEdge(x) + 34 : landEdge(x) + 30)
  for (let x = -262; x < 241; x += 3) {
    const cx = x + 1.5,
      e = landEdge(cx)
    fixed(cx, 0.17 - 1, (e + -372) / 2, 1.5, 1, (e + 372) / 2, 0, M.ground, G.GROUND)
    const se = sandEdge(cx)
    fixed(cx, SAND - 1, (e + se) / 2, 1.5, 1, (se - e) / 2, 0, M.ground, G.GROUND)
    // A short ramp joins the road shoulder to the sand, so people and cars can cross.
    const tilt = new C.Quaternion().setFromAxisAngle(new C.Vec3(1, 0, 0), Math.atan2(0.17 - SAND, 1.9))
    fixed(cx, (0.17 + SAND) / 2 - 0.06, e + 0.95, 1.55, 0.06, 1.05, 0, M.ground, G.GROUND, tilt)
  }
  // The boardwalk and the bathing pier reach out over the water.
  fixed(203, 0.16, -183, 52.5, 0.235, 3, 0, M.ground, G.GROUND)
  fixed(260, 0.23, -183, 15.5, 0.28, 6, 0, M.ground, G.GROUND)
  fixed(276, 0.25, -183, 3, 0.335, 17.5, 0, M.ground, G.GROUND)

  for (let [p, hx, hy, hz, a] of solids) fixed(p.x, p.y, p.z, hx, hy, hz, a)
  for (let [p, h] of trees) if (h > 4) fixed(p.x, h * 0.35, p.z, 0.22, h * 0.35, 0.22)

  // Ferris wheel legs
  fixed(155, 7, -181, 6.3, 7, 3.4, -0.46)
  // Invisible boundary on the three landward sides.
  // Leave a gap in the west wall for the road to the highlands.
  fixed(-264, 10, -242, 2, 20, 138)
  fixed(-264, 10, -9, 2, 20, 79)
  // Verdant Pass: flat ground with a hole for Otter Lake, and walls round the lake trail (river.js).
  riverPhysics({ fixed, M, G })
  // Pine Hollow: flat ground in the basin past the end of the pass, walled in by the slopes.
  fixed(-1016, -0.83, -70, 139, 1, 118, 0, M.ground, G.GROUND)
  {
    // v18: the ring is in finer pieces and leaves a gap where the causeway to Amberveld leaves.
    const e = 1.06
    const point = (a) => [BASIN.x + Math.cos(a) * BASIN.rx * e, BASIN.z + Math.sin(a) * BASIN.rz * e]
    const gap = (x, z) => x < BASIN.x && Math.abs(z - CAUSEWAY.z) < CAUSEWAY.half + 0.3
    // The pass comes in from the east: no wall where the ring lies over the pass.
    ringWall(fixed, point, 112, gap, CAUSEWAY.z, CAUSEWAY.half + 0.3, (x) => x > -880)
    // Short walls close the gaps between the ends of the pass walls and the ring.
    const zn = BASIN.z - BASIN.rz * e * Math.sqrt(1 - ((-880 - BASIN.x) / (BASIN.rx * e)) ** 2)
    const zs = BASIN.z + BASIN.rz * e * Math.sqrt(1 - ((-880 - BASIN.x) / (BASIN.rx * e)) ** 2)
    fixed(-879, 6, (zn + MAIN_Z - 14.4) / 2, 1, 12, (MAIN_Z - 14.4 - zn) / 2)
    fixed(-879, 6, (zs + MAIN_Z + 14.4) / 2, 1, 12, (zs - MAIN_Z - 14.4) / 2)
  }
  // v18: Amberveld, the savanna island, and the causeway out to it.
  savannaPhysics({ fixed, M, G })
  // v21: the bridge to the East Hills leaves through the east wall.
  fixed(244, 10, -254.8, 2, 20, 110.2)
  fixed(244, 10, -113.2, 2, 20, 18.2)
  // v19: the north wall has a gap for the bridge to Northwood.
  townNorthWall(fixed)
  northwoodPhysics({ fixed, M, G })
  // v21: Kingsway, Akari and the East Hills.
  eastPhysics({ fixed, world, M, G, ALL })
  // Kingsway's westernmost street ends at the water: a barrier closes it.
  fixed(166.2, 3.2, 284, 0.4, 1.4, 6.5)

  const synced = []
  function sync(body, obj, offset = null) {
    synced.push({ body, obj, offset })
  }
  function unsync(body) {
    const i = synced.findIndex((s) => s.body === body)
    if (i >= 0) synced.splice(i, 1)
  }
  const tmp = new C.Vec3()
  function update() {
    for (let s of synced) {
      const { body, obj, offset } = s
      if (body.sleepState === C.Body.SLEEPING && s.done) continue
      s.done = body.sleepState === C.Body.SLEEPING
      obj.quaternion.set(body.quaternion.x, body.quaternion.y, body.quaternion.z, body.quaternion.w)
      if (offset) {
        body.quaternion.vmult(offset, tmp)
        obj.position.set(body.position.x - tmp.x, body.position.y - tmp.y, body.position.z - tmp.z)
      } else obj.position.set(body.position.x, body.position.y, body.position.z)
    }
  }
  const ray = new C.RaycastResult()
  function groundBelow(x, y, z, depth = 2, mask = G.GROUND | G.STATIC | G.PROP | G.CAR | G.TRAFFIC) {
    ray.reset()
    world.raycastClosest(
      new C.Vec3(x, y, z),
      new C.Vec3(x, y - depth, z),
      { collisionFilterMask: mask, skipBackfaces: true },
      ray,
    )
    let best = ray.hasHit ? ray.hitPointWorld.y : null
    // v21: the ground across the water is not made of boxes, so the ray does not see it.
    if (mask & G.GROUND && inEast(x, z)) {
      const h = groundAt(x, z, y)
      if (h !== NONE && h >= y - depth && (best === null || h > best)) best = h
    }
    return best
  }
  const from = new C.Vec3(),
    to = new C.Vec3()
  function rayHit(a, b, mask = G.STATIC) {
    ray.reset()
    from.set(a.x, a.y, a.z)
    to.set(b.x, b.y, b.z)
    world.raycastClosest(from, to, { collisionFilterMask: mask, skipBackfaces: true }, ray)
    const land = landBlocks(a, b)
    if (!ray.hasHit) return land
    const p = ray.hitPointWorld
    if (land && Math.hypot(land.x - a.x, land.y - a.y, land.z - a.z) < Math.hypot(p.x - a.x, p.y - a.y, p.z - a.z)) return land
    return p
  }
  return { C, world, M, G, fixed, sync, unsync, update, groundBelow, rayHit, landEdge, sandEdge, yawQ }
}
