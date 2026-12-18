// v20: the Amberveld rally, a one-lap time trial round the island's dirt loop. Drive any car or
// bike through the arch where the causeway track meets the loop and the clock starts; pass the
// checkpoints in order and come back through the arch.
import * as T from 'three'

const CHECKS = 10
export const fmtTime = (t) => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0') + '.' + Math.floor((t % 1) * 10)

// The course from the savanna layout: the start on the loop, checkpoints along it in order, and
// the finish back at the start.
export function rallyCourse(L) {
  const loop = L.loop,
    n = loop.length - 1
  // A little way up the loop from where the causeway track joins it, so the arch's posts stand
  // clear of the junction.
  const o = 9
  const s = loop[o],
    a = loop[o + 3]
  const start = { x: s[0], z: s[1], dx: a[0] - s[0], dz: a[1] - s[1] }
  const l = Math.hypot(start.dx, start.dz) || 1
  start.dx /= l
  start.dz /= l
  const cps = []
  for (let k = 1; k < CHECKS; k++) {
    const p = loop[(o + Math.round((k * n) / CHECKS)) % n]
    cps.push({ x: p[0], z: p[1] })
  }
  cps.push({ x: s[0], z: s[1], finish: true })
  return { start, cps, trackD: L.trackD }
}

function bannerTexture() {
  const c = document.createElement('canvas')
  c.width = 512
  c.height = 96
  const g = c.getContext('2d')
  for (let i = 0; i < 32; i++)
    for (let j = 0; j < 6; j++) {
      g.fillStyle = (i + j) % 2 ? '#111' : '#f4f1e8'
      g.fillRect(i * 16, j * 16, 16, 16)
    }
  g.fillStyle = '#c7462c'
  g.fillRect(70, 14, 372, 68)
  g.fillStyle = '#fff6e0'
  g.font = 'bold 42px system-ui, sans-serif'
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  g.fillText('AMBERVELD RALLY', 256, 50)
  const t = new T.CanvasTexture(c)
  t.colorSpace = T.SRGBColorSpace
  t.anisotropy = 4
  return t
}

// The start arch over the track: two timber posts and a chequered banner.
export function buildRallyArch({ scene, course, ground }) {
  const { start } = course
  const g = new T.Group()
  const wood = new T.MeshLambertMaterial({ color: 0x6b4a32 })
  const half = 5.6
  for (const s of [-1, 1]) {
    const post = new T.Mesh(new T.BoxGeometry(0.35, 5.6, 0.35), wood)
    post.position.set(s * half, 2.8, 0)
    g.add(post)
    const tyre = new T.Mesh(new T.TorusGeometry(0.42, 0.18, 6, 12).rotateX(Math.PI / 2), new T.MeshLambertMaterial({ color: 0x222222 }))
    tyre.position.set(s * (half + 0.9), 0.18, 0.6)
    g.add(tyre)
  }
  const tex = bannerTexture()
  const ban = new T.Mesh(new T.PlaneGeometry(half * 2 + 0.4, 1.9), new T.MeshLambertMaterial({ map: tex, side: T.DoubleSide }))
  ban.position.y = 4.7
  g.add(ban)
  const beam = new T.Mesh(new T.BoxGeometry(half * 2 + 0.6, 0.18, 0.18), wood)
  beam.position.y = 5.7
  g.add(beam)
  // Across the track: the arch's x axis runs perpendicular to the driving direction.
  g.position.set(start.x, ground(start.x, start.z) - 0.05, start.z)
  g.rotation.y = Math.atan2(start.dx, start.dz) + Math.PI // the banner faces the cars coming up the loop
  g.traverse((m) => {
    if (m.isMesh) m.castShadow = m.receiveShadow = true
  })
  // A handful of meshes: not worth streaming.
  scene.add(g)
  return g
}

// Pure progress logic, so it can be tested: feed it the car's position each tick.
export function createRally(course) {
  let run = null,
    cool = 0
  return {
    get run() {
      return run
    },
    // Returns an event: 'start', 'check', 'finish', 'lost' or null.
    tick(dt, p, speed) {
      if (!run) {
        cool -= dt
        if (!p || cool > 0) return null
        const { start } = course
        if (Math.hypot(p.x - start.x, p.z - start.z) < 7 && speed > 2) {
          run = { t: 0, cp: 0 }
          return 'start'
        }
        return null
      }
      run.t += dt
      if (!p) return this.cancel()
      if (course.trackD(p.x, p.z) > 45 || run.t > 900) return this.cancel()
      const c = course.cps[run.cp]
      if (Math.hypot(p.x - c.x, p.z - c.z) < 12) {
        run.cp++
        if (run.cp === course.cps.length) {
          run.done = true
          cool = 4
          return 'finish'
        }
        return 'check'
      }
      return null
    },
    cancel() {
      run = null
      cool = 3
      return 'lost'
    },
    clear() {
      run = null
      cool = 4
    },
  }
}
