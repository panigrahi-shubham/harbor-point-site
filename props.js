// Loose physics props: benches, bins, cones, crates, barrels and beach balls.
import * as T from 'three'

export function createProps(ctx, phys, rnd) {
  const { scene, shore, tangent } = ctx
  const { C, world, M, G, sync } = phys
  const list = []
  const L = (c) => new T.MeshLambertMaterial({ color: c })
  const coastAt = (x, k) => [x, shore(x) + k / Math.cos(tangent(x)), tangent(x)]

  function add(mesh, shape, mass, x, y, z, yaw = 0, kind = 'prop', material = M.prop) {
    const b = new C.Body({
      mass,
      material,
      allowSleep: true,
      sleepSpeedLimit: 0.15,
      sleepTimeLimit: 0.6,
      linearDamping: 0.08,
      angularDamping: 0.2,
      collisionFilterGroup: G.PROP,
    })
    b.addShape(shape)
    b.position.set(x, y, z)
    b.quaternion.setFromAxisAngle(new C.Vec3(0, 1, 0), yaw)
    b.sleep()
    world.addBody(b)
    // Props move, and the shadow map is only refreshed now and then, so they only receive shadows.
    mesh.traverse((o) => (o.receiveShadow = !!o.isMesh))
    scene.add(mesh)
    sync(b, mesh)
    const item = { body: b, mesh, kind, home: [x, y, z, yaw] }
    list.push(item)
    return item
  }

  // Bench: seat, back and legs as one group around the body's centre.
  const wood = L(0x8a5a3a),
    metal = L(0x3d4446)
  function bench(x, z, yaw) {
    const g = new T.Group()
    const box = (w, h, d, px, py, pz, m) => {
      const o = new T.Mesh(new T.BoxGeometry(w, h, d), m)
      o.position.set(px, py, pz)
      g.add(o)
    }
    box(1.8, 0.07, 0.45, 0, 0.02, 0.05, wood)
    box(1.8, 0.4, 0.06, 0, 0.27, -0.2, wood)
    for (let s of [-0.78, 0.78]) {
      box(0.07, 0.45, 0.42, s, -0.22, 0.03, metal)
      box(0.07, 0.5, 0.06, s, 0.15, -0.2, metal)
    }
    add(g, new C.Box(new C.Vec3(0.9, 0.42, 0.27)), 45, x, 0.17 + 0.45, z, yaw)
  }
  const bin = new T.CylinderGeometry(0.3, 0.26, 0.9, 12),
    binMat = L(0x2f5d46)
  function trash(x, z) {
    const g = new T.Group()
    g.add(new T.Mesh(bin, binMat))
    const lid = new T.Mesh(new T.CylinderGeometry(0.32, 0.32, 0.06, 12), L(0x23463a))
    lid.position.y = 0.46
    g.add(lid)
    add(g, new C.Cylinder(0.3, 0.3, 0.9, 10), 14, x, 0.17 + 0.46, z)
  }
  const coneGeo = new T.ConeGeometry(0.21, 0.66, 12),
    coneMat = L(0xf26b1d),
    band = L(0xf4f1e8)
  function cone(x, z, onSand = false) {
    const g = new T.Group(),
      c = new T.Mesh(coneGeo, coneMat)
    g.add(c)
    const b = new T.Mesh(new T.CylinderGeometry(0.135, 0.165, 0.1, 12), band)
    b.position.y = 0.02
    g.add(b)
    const base = new T.Mesh(new T.BoxGeometry(0.46, 0.05, 0.46), coneMat)
    base.position.y = -0.31
    g.add(base)
    add(g, new C.Cylinder(0.08, 0.23, 0.66, 8), 2.5, x, (onSand ? -0.18 : 0.17) + 0.34, z)
  }
  const crateTex = (() => {
    const c = document.createElement('canvas')
    c.width = c.height = 64
    const g = c.getContext('2d')
    g.fillStyle = '#a87a4a'
    g.fillRect(0, 0, 64, 64)
    g.fillStyle = '#8a5f35'
    for (let i = 0; i < 4; i++) g.fillRect(0, i * 16 + 14, 64, 2)
    g.strokeStyle = '#6e4826'
    g.lineWidth = 6
    g.strokeRect(3, 3, 58, 58)
    g.beginPath()
    g.moveTo(6, 6)
    g.lineTo(58, 58)
    g.stroke()
    const t = new T.CanvasTexture(c)
    t.colorSpace = T.SRGBColorSpace
    return t
  })()
  const crateMat = new T.MeshLambertMaterial({ map: crateTex }),
    crateGeo = new T.BoxGeometry(1, 1, 1)
  function crate(x, y, z, yaw = 0) {
    add(new T.Mesh(crateGeo, crateMat), new C.Box(new C.Vec3(0.5, 0.5, 0.5)), 22, x, y, z, yaw)
  }
  function pyramid(x, z, base, ground = 0.17, yaw = 0) {
    const cs = Math.cos(yaw),
      sn = Math.sin(yaw)
    for (let row = 0; row < base; row++)
      for (let i = 0; i < base - row; i++) {
        const lx = (i - (base - row - 1) / 2) * 1.02
        crate(x + lx * cs, ground + 0.5 + row * 1.0, z - lx * sn, yaw)
      }
  }
  const barrelGeo = new T.CylinderGeometry(0.34, 0.34, 0.95, 14)
  function barrel(x, z, c = 0xb5372b) {
    const g = new T.Group(),
      m = L(c)
    g.add(new T.Mesh(barrelGeo, m))
    for (let y of [-0.3, 0.3]) {
      const r = new T.Mesh(new T.CylinderGeometry(0.35, 0.35, 0.05, 14), L(0x55585a))
      r.position.y = y
      g.add(r)
    }
    add(g, new C.Cylinder(0.34, 0.34, 0.95, 10), 28, x, 0.17 + 0.48, z, rnd() * 6)
  }
  const ballTex = (() => {
    const c = document.createElement('canvas')
    c.width = 128
    c.height = 64
    const g = c.getContext('2d'),
      cols = ['#e74c3c', '#f4f1e8', '#3498db', '#f1c40f', '#f4f1e8', '#2ecc71']
    cols.forEach((k, i) => {
      g.fillStyle = k
      g.fillRect((i * 128) / 6, 0, 128 / 6 + 1, 64)
    })
    const t = new T.CanvasTexture(c)
    t.colorSpace = T.SRGBColorSpace
    return t
  })()
  const ballGeo = new T.SphereGeometry(0.36, 18, 12),
    ballMat = new T.MeshLambertMaterial({ map: ballTex })
  function beachBall(x, z) {
    const it = add(new T.Mesh(ballGeo, ballMat), new C.Sphere(0.36), 0.45, x, 0.2, z, 0, 'ball', M.ball)
    it.body.linearDamping = 0.25
    it.body.angularDamping = 0.3
  }
  function football(x, z) {
    const t = (() => {
      const c = document.createElement('canvas')
      c.width = 128
      c.height = 64
      const g = c.getContext('2d')
      g.fillStyle = '#f4f4f0'
      g.fillRect(0, 0, 128, 64)
      g.fillStyle = '#1d1f22'
      for (let i = 0; i < 9; i++) {
        g.beginPath()
        g.arc((i * 37) % 128, 10 + ((i * 23) % 44), 7, 0, 6.3)
        g.fill()
      }
      const tx = new T.CanvasTexture(c)
      tx.colorSpace = T.SRGBColorSpace
      return tx
    })()
    const it = add(
      new T.Mesh(new T.SphereGeometry(0.22, 16, 10), new T.MeshLambertMaterial({ map: t })),
      new C.Sphere(0.22),
      0.43,
      x,
      0.45,
      z,
      0,
      'ball',
      M.ball,
    )
    it.body.linearDamping = 0.2
  }

  // Benches face the sea along the promenade, with a bin beside every other one.
  let n = 0
  for (let x = -198; x < 186; x += 23) {
    const [bx, bz, a] = coastAt(x + 9, -7.25)
    bench(bx, bz, a)
    if (n++ % 2 === 0) {
      const [tx, tz] = coastAt(x + 11, -7.2)
      trash(tx, tz)
    }
  }
  for (let i = 0; i < 12; i++) {
    const [x, z] = coastAt(-170 + i * 30 + rnd() * 12, 12 + rnd() * 18)
    beachBall(x, z)
  }
  // Slalom cones on the beach, close to where John starts.
  for (let i = 0; i < 10; i++) {
    const [x, z] = coastAt(-130 + i * 9, 18 + (i % 2) * 3)
    cone(x, z, true)
  }
  // Road works on the main avenue.
  for (let i = 0; i < 9; i++) cone(52 + i * 2.2, -96 + 2.6, false)
  for (let i = 0; i < 4; i++) barrel(52 + i * 6, -96 + 4.4, i % 2 ? 0xe8a33a : 0xb5372b)
  // Crates on the beach and at the warehouses, barrels by the pier.
  {
    const [x, z, a] = coastAt(-62, 17)
    pyramid(x, z, 4, -0.18, a)
  }
  {
    const [x, z, a] = coastAt(-8, 20)
    pyramid(x, z, 3, -0.18, a)
  }
  pyramid(-95, -250.5, 4)
  pyramid(85, -251, 3)
  for (let i = 0; i < 8; i++) barrel(170 + (i % 4) * 0.8, -177 - Math.floor(i / 4) * 0.8, i % 3 ? 0x2d6e8e : 0xb5372b)
  {
    const [x, z] = coastAt(-27, -4.2)
    football(x, z - 0.4)
  }
  return list
}
