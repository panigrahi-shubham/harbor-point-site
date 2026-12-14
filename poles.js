import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { G } from './physics.js'

// Cars use a trigger so the old static post cannot stop the vehicle during the hit.
// A separate small collider still makes it solid for people and loose objects.
export function createPoles(ctx, phys, env, onBreak) {
  const { C, world, M } = phys,
    { scene, lampHeads, renderer } = ctx
  const parts = []
  function piece(g, color) {
    const a = new T.Color(color),
      c = []
    for (let i = 0; i < g.attributes.position.count; i++) c.push(a.r, a.g, a.b)
    g.setAttribute('color', new T.Float32BufferAttribute(c, 3))
    parts.push(g)
  }
  piece(new T.CylinderGeometry(0.063, 0.104, 5.16, 9).translate(0, 2.58, 0), 0x596563)
  piece(new T.CylinderGeometry(0.143, 0.17, 0.64, 10).translate(0, 0.32, 0), 0x394c4d)
  piece(new T.CylinderGeometry(0.157, 0.157, 0.087, 10).translate(0, 0.61, 0), 0xf0bf57)
  piece(new T.CylinderGeometry(0.058, 0.065, 1.21, 8).rotateX(1.302).translate(0, 5.27, 0.57), 0x7a8986)
  piece(new T.BoxGeometry(0.32, 0.156, 0.74).translate(0, 5.39, 1.26), 0x34454c)
  piece(new T.BoxGeometry(0.29, 0.07, 0.62).translate(0, 5.28, 1.26), 0xf4eed8)
  const mesh = new T.InstancedMesh(
    mergeGeometries(parts),
    new T.MeshLambertMaterial({ vertexColors: true }),
    lampHeads.length,
  )
  mesh.castShadow = mesh.receiveShadow = true
  mesh.frustumCulled = false
  scene.add(mesh)
  const obj = new T.Object3D(),
    axis = new T.Vector3(),
    spin = new T.Quaternion()
  const active = [],
    pending = [],
    all = []
  const sparks = new T.InstancedMesh(
    new T.BoxGeometry(0.045, 0.055, 0.17),
    new T.MeshBasicMaterial({ color: 0xffce5c }),
    256,
  )
  sparks.count = 0
  sparks.frustumCulled = false
  scene.add(sparks)
  function transform(p, t) {
    const u = Math.min(1, t / 0.74),
      rot = u * u * (3 - 2 * u) * 1.57
    obj.position.set(
      p.x + p.dx * u * 0.8,
      0.15 + 0.26 * Math.sin(Math.PI * u) - Math.max(0, t - 2) * 1.8,
      p.z + p.dz * u * 0.8,
    )
    obj.rotation.set(0, p.yaw, 0)
    axis.set(p.dz, 0, -p.dx)
    obj.quaternion.premultiply(spin.setFromAxisAngle(axis, rot))
    obj.scale.setScalar(t >= 2.9 ? 0 : 1)
    obj.updateMatrix()
    mesh.setMatrixAt(p.i, obj.matrix)
  }
  function collider(x, z, mask, solid) {
    const b = new C.Body({
      type: C.Body.STATIC,
      material: M.wall,
      collisionFilterGroup: G.STATIC,
      collisionFilterMask: mask,
      collisionResponse: solid,
    })
    b.addShape(new C.Box(new C.Vec3(0.144, 2.58, 0.144)))
    b.position.set(x, 2.72, z)
    world.addBody(b)
    return b
  }
  for (let i = 0; i < lampHeads.length; i++) {
    const [x, z, hx, hz] = lampHeads[i]
    const trigger = collider(x, z, G.CAR, false),
      solid = collider(x, z, G.PLAYER | G.PROP | G.RAG, true)
    const post = { i, x, z, yaw: Math.atan2(hx - x, hz - z), trigger, solid, t: 0, broken: false, dx: 1, dz: 0 }
    all.push(post)
    transform(post, 0)
    trigger.addEventListener('collide', (e) => {
      if (post.broken) return
      const b = e.body,
        dx = b.velocity.x,
        dz = b.velocity.z,
        speed = Math.hypot(dx, dz)
      post.dx = speed > 0.001 ? dx / speed : 1
      post.dz = speed > 0.001 ? dz / speed : 0
      post.broken = true
      post.car = b
      post.speed = speed
      pending.push(post)
    })
  }
  function update(dt) {
    let count = 0
    if (!pending.length && !active.length) return
    for (let p of pending) {
      world.removeBody(p.trigger)
      world.removeBody(p.solid)
      env.cutPower(p.i)
      p.car.velocity.x *= 0.84
      p.car.velocity.z *= 0.84
      onBreak(p)
      active.push(p)
      renderer.shadowMap.needsUpdate = true
    }
    pending.length = 0
    for (let i = active.length - 1; i >= 0; i--) {
      let p = active[i]
      p.t += dt
      transform(p, p.t)
      if (p.t >= 2.9) {
        active.splice(i, 1)
        renderer.shadowMap.needsUpdate = true
        continue
      }
      for (let j = 0; j < 20 && count < 256; j++) {
        const life = 0.25 + (j % 7) * 0.067,
          u = p.t / life
        if (u >= 1) continue
        const a = j * 2.4
        obj.position.set(
          p.x + u * (p.dx * 2 + Math.sin(a) * 1.8),
          0.35 + (1 - u) * u * (3 + (j % 6)),
          p.z + u * (p.dz * 2 + Math.cos(a) * 1.8),
        )
        obj.rotation.set(a, u * 10, j + u * 7)
        obj.scale.setScalar(1 - u)
        obj.updateMatrix()
        sparks.setMatrixAt(count++, obj.matrix)
      }
    }
    sparks.count = count
    sparks.instanceMatrix.needsUpdate = true
    mesh.instanceMatrix.needsUpdate = true
  }
  return { all, mesh, update }
}
