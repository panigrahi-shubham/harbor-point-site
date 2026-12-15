// Birds: small flocks wheeling over the bay, the pass and Pine Hollow by day. They rest at
// night and in heavy rain. One instanced mesh; each bird is a pair of flapping wings.
import * as T from 'three'

const FLOCKS = [
  [-40, 38, 90, 70, 14],
  [150, 30, -40, 45, 8],
  [-520, 75, -110, 60, 10],
  [-1000, 48, -70, 55, 12],
]

export function createBirds(scene) {
  // Wing tips sit above the body, so squashing the shape vertically flaps them.
  const g = new T.BufferGeometry()
  g.setAttribute(
    'position',
    new T.Float32BufferAttribute(
      [0, 0, -0.12, 0, 0, 0.18, -0.55, 0.3, 0.02, 0, 0, 0.18, 0, 0, -0.12, 0.55, 0.3, 0.02, -0.06, 0, -0.05, 0.06, 0, -0.05, 0, 0, 0.32],
      3,
    ),
  )
  g.computeVertexNormals()
  const birds = []
  FLOCKS.forEach(([x, y, z, r, n], f) => {
    for (let i = 0; i < n; i++)
      birds.push({
        cx: x,
        cy: y,
        cz: z,
        r: r * (0.55 + Math.random() * 0.5),
        a: Math.random() * Math.PI * 2,
        w: (0.18 + Math.random() * 0.1) * (f % 2 ? 1 : -1),
        h: (Math.random() - 0.5) * 12,
        ph: Math.random() * 10,
        s: 1.1 + Math.random() * 0.5,
      })
  })
  const mesh = new T.InstancedMesh(g, new T.MeshBasicMaterial({ color: 0x24282c, side: T.DoubleSide }), birds.length)
  mesh.frustumCulled = false
  scene.add(mesh)
  const m = new T.Matrix4(),
    q = new T.Quaternion(),
    e = new T.Euler(),
    p = new T.Vector3(),
    sc = new T.Vector3()
  let t = 0
  function update(dt, env) {
    const out = (env.state.night > 0.55 ? 1 : 0) || (env.weather.rain || 0) > 0.5
    mesh.visible = !out
    if (out) return
    t += dt
    birds.forEach((b, i) => {
      b.a += b.w * dt
      const wob = Math.sin(t * 0.3 + b.ph) * 0.25
      p.set(b.cx + Math.cos(b.a) * b.r * (1 + wob), b.cy + b.h + Math.sin(t * 0.5 + b.ph) * 3, b.cz + Math.sin(b.a) * b.r)
      // Fly along the circle, banking into the turn.
      e.set(Math.sign(b.w) * 0.35, -b.a - (b.w > 0 ? 0 : Math.PI), 0, 'YXZ')
      q.setFromEuler(e)
      const flap = Math.sin(t * 9 * b.s + b.ph)
      sc.set(b.s, flap * b.s, b.s)
      mesh.setMatrixAt(i, m.compose(p, q, sc))
    })
    mesh.instanceMatrix.needsUpdate = true
  }
  return { update, mesh }
}
