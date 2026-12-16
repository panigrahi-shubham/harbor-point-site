// Smoke, fire, explosions and mission markers.
import * as T from 'three'

const vert = `
attribute float size;
attribute vec4 tint;
varying vec4 vTint;
uniform float scale;
void main() {
  vTint = tint;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = size * scale / max(0.1, -mv.z);
  gl_Position = projectionMatrix * mv;
}`
const frag = `
varying vec4 vTint;
void main() {
  vec2 d = gl_PointCoord - 0.5;
  float r = dot(d, d) * 4.0;
  if (r > 1.0) discard;
  gl_FragColor = vec4(vTint.rgb, vTint.a * (1.0 - r) * (1.0 - r));
}`

// A pool of soft round particles. Each has a position, velocity, life, size and colour.
function pool(scene, n, additive) {
  const g = new T.BufferGeometry()
  const pos = new Float32Array(n * 3),
    size = new Float32Array(n),
    tint = new Float32Array(n * 4)
  g.setAttribute('position', new T.BufferAttribute(pos, 3))
  g.setAttribute('size', new T.BufferAttribute(size, 1))
  g.setAttribute('tint', new T.BufferAttribute(tint, 4))
  const mat = new T.ShaderMaterial({
    vertexShader: vert,
    fragmentShader: frag,
    uniforms: { scale: { value: 600 } },
    transparent: true,
    depthWrite: false,
    blending: additive ? T.AdditiveBlending : T.NormalBlending,
  })
  const pts = new T.Points(g, mat)
  pts.frustumCulled = false
  pts.renderOrder = additive ? 6 : 5
  scene.add(pts)
  const p = Array.from({ length: n }, () => ({ life: 0, max: 1, vx: 0, vy: 0, vz: 0, s0: 1, s1: 1, c: [1, 1, 1], a: 1 }))
  let next = 0
  function emit(x, y, z, vx, vy, vz, life, s0, s1, c, a) {
    const i = next
    next = (next + 1) % n
    const q = p[i]
    pos[i * 3] = x
    pos[i * 3 + 1] = y
    pos[i * 3 + 2] = z
    Object.assign(q, { life, max: life, vx, vy, vz, s0, s1, c, a })
  }
  function update(dt, rise) {
    for (let i = 0; i < n; i++) {
      const q = p[i]
      if (q.life <= 0) {
        size[i] = 0
        continue
      }
      q.life -= dt
      const k = 1 - Math.max(0, q.life) / q.max
      q.vx *= 1 - dt * 1.2
      q.vz *= 1 - dt * 1.2
      q.vy += (rise - q.vy) * dt * 0.8
      pos[i * 3] += q.vx * dt
      pos[i * 3 + 1] += q.vy * dt
      pos[i * 3 + 2] += q.vz * dt
      size[i] = q.s0 + (q.s1 - q.s0) * k
      tint[i * 4] = q.c[0]
      tint[i * 4 + 1] = q.c[1]
      tint[i * 4 + 2] = q.c[2]
      tint[i * 4 + 3] = q.a * Math.min(1, k * 6) * (1 - k)
    }
    g.attributes.position.needsUpdate = g.attributes.size.needsUpdate = g.attributes.tint.needsUpdate = true
  }
  return { emit, update, mat }
}

export function createEffects(scene, cam, renderer) {
  const buf = new T.Vector2()
  const smoke = pool(scene, 1200, false),
    fire = pool(scene, 400, true)
  const flash = new T.PointLight(0xffa040, 0, 40, 1.6)
  scene.add(flash)
  let flashT = 0
  const R = Math.random
  const tmp = new T.Vector3()

  // Smoke from a damaged engine. level: 1 grey, 2 black, 3 fire.
  function carSmoke(obj, level, dt) {
    const rate = [0, 9, 16, 26][level]
    if (!rate || R() > rate * dt) return
    tmp.set(1.6, 0.95, (R() - 0.5) * 0.6).applyMatrix4(obj.matrixWorld)
    const grey = level === 1 ? 0.62 : 0.12
    smoke.emit(tmp.x, tmp.y, tmp.z, (R() - 0.5) * 0.8, 1.4 + R(), (R() - 0.5) * 0.8, 2.2 + R(), 0.6, 3.4, [grey, grey, grey], level === 1 ? 0.45 : 0.7)
    if (level === 3)
      for (let i = 0; i < 2; i++)
        fire.emit(tmp.x + (R() - 0.5), tmp.y, tmp.z + (R() - 0.5), 0, 1.6 + R() * 1.4, 0, 0.45 + R() * 0.3, 1.1, 0.3, [1, 0.42, 0.1], 0.85)
  }
  function explode(x, y, z) {
    for (let i = 0; i < 70; i++) {
      const a = R() * Math.PI * 2,
        u = R() * 2 - 1,
        s = 4 + R() * 9,
        r = Math.sqrt(1 - u * u)
      fire.emit(x, y + 0.6, z, Math.cos(a) * r * s, Math.abs(u) * s + 2, Math.sin(a) * r * s, 0.5 + R() * 0.6, 2.6, 0.6, [1, 0.55, 0.18], 1)
    }
    for (let i = 0; i < 45; i++) {
      const a = R() * Math.PI * 2,
        s = 1 + R() * 4
      smoke.emit(x, y + 0.8, z, Math.cos(a) * s, 2 + R() * 4, Math.sin(a) * s, 3 + R() * 2.5, 2, 7, [0.1, 0.1, 0.1], 0.8)
    }
    flash.position.set(x, y + 2, z)
    flashT = 0.6
  }
  // Puff of tyre smoke or dust.
  function puff(x, y, z) {
    smoke.emit(x, y, z, (R() - 0.5) * 1.5, 0.6, (R() - 0.5) * 1.5, 1.2, 0.8, 2.6, [0.85, 0.85, 0.85], 0.35)
  }

  // Tyres: a fine mist kicked up off wet roads, and white smoke when the tyres slide.
  // obj is the car; speed in m/s; slip is the sideways speed; wet 0..1.
  function tyres(obj, speed, slip, spin, wet, dt) {
    const mist = wet > 0.25 ? Math.min(1, (speed - 5) / 20) * wet : 0
    const burn = Math.max(0, (slip - 3.5) / 6, spin ? Math.min(1, speed / 10) : 0) * (1 - wet * 0.6)
    if (mist <= 0 && burn <= 0) return
    for (const s of [-1, 1]) {
      if (mist > 0 && R() < mist * 34 * dt) {
        tmp.set(-1.75, 0.25, s * 0.8).applyMatrix4(obj.matrixWorld)
        const vx = (tmp.x - obj.position.x) * 0.6,
          vz = (tmp.z - obj.position.z) * 0.6
        smoke.emit(tmp.x, tmp.y, tmp.z, vx + (R() - 0.5), 0.5 + R() * 0.5, vz + (R() - 0.5), 0.7 + R() * 0.5, 0.9, 3.2 + mist * 2, [0.78, 0.82, 0.86], 0.18 + mist * 0.14)
      }
      if (burn > 0 && R() < burn * 30 * dt) {
        tmp.set(-1.35, 0.2, s * 0.8).applyMatrix4(obj.matrixWorld)
        smoke.emit(tmp.x, tmp.y, tmp.z, (R() - 0.5) * 1.2, 0.7, (R() - 0.5) * 1.2, 1.6 + R(), 0.7, 3.8, [0.9, 0.9, 0.9], 0.32 * Math.min(1, burn + 0.3))
      }
    }
  }

  // Bullet tracers: short-lived bright lines from the muzzle to the hit.
  const TRACERS = 48
  const tpos = new Float32Array(TRACERS * 6),
    tcol = new Float32Array(TRACERS * 6),
    tlife = new Float32Array(TRACERS)
  const tg = new T.BufferGeometry()
  tg.setAttribute('position', new T.BufferAttribute(tpos, 3))
  tg.setAttribute('color', new T.BufferAttribute(tcol, 3))
  const tracers = new T.LineSegments(
    tg,
    new T.LineBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending }),
  )
  tracers.frustumCulled = false
  scene.add(tracers)
  let tnext = 0
  function tracer(a, b) {
    const i = tnext
    tnext = (tnext + 1) % TRACERS
    tpos.set([a.x, a.y, a.z, b.x, b.y, b.z], i * 6)
    tlife[i] = 0.07
  }
  function muzzle(p) {
    for (let i = 0; i < 3; i++) fire.emit(p.x, p.y, p.z, (R() - 0.5) * 2, R(), (R() - 0.5) * 2, 0.06, 0.5, 0.15, [1, 0.8, 0.4], 1)
  }
  // Where a bullet lands: sparks on metal and stone, dust elsewhere.
  function impact(p, metal) {
    for (let i = 0; i < (metal ? 6 : 3); i++)
      fire.emit(p.x, p.y, p.z, (R() - 0.5) * 6, R() * 4, (R() - 0.5) * 6, 0.15 + R() * 0.1, 0.18, 0.05, [1, 0.75, 0.35], 1)
    smoke.emit(p.x, p.y, p.z, 0, 0.5, 0, 0.6, 0.2, 0.9, [0.7, 0.68, 0.62], 0.5)
  }

  // Mission markers: glowing columns of light with a ring on the ground.
  const beamTex = (() => {
    const c = document.createElement('canvas')
    c.width = 4
    c.height = 128
    const g = c.getContext('2d'),
      r = g.createLinearGradient(0, 0, 0, 128)
    r.addColorStop(0, '#fff0')
    r.addColorStop(0.7, '#fff6')
    r.addColorStop(1, '#fffd')
    g.fillStyle = r
    g.fillRect(0, 0, 4, 128)
    return new T.CanvasTexture(c)
  })()
  const beamGeo = new T.CylinderGeometry(1, 1, 1, 28, 1, true).translate(0, 0.5, 0)
  const ringGeo = new T.RingGeometry(0.82, 1, 40).rotateX(-Math.PI / 2)
  const markers = []
  function marker(i) {
    if (markers[i]) return markers[i]
    const mat = new T.MeshBasicMaterial({
      map: beamTex,
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      blending: T.AdditiveBlending,
    })
    const ringMat = new T.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0.8 })
    const g = new T.Group()
    const beam = new T.Mesh(beamGeo, mat),
      ring = new T.Mesh(ringGeo, ringMat)
    ring.position.y = 0.25
    beam.renderOrder = ring.renderOrder = 4
    g.add(beam, ring)
    scene.add(g)
    markers[i] = { g, beam, ring, mat, ringMat }
    return markers[i]
  }
  // list: [{ x, z, y, r, h, color }]
  function setMarkers(list, t) {
    list.forEach((m, i) => {
      const k = marker(i)
      k.g.visible = true
      k.g.position.set(m.x, m.y ?? 0, m.z)
      const pulse = 1 + Math.sin(t * 4 + i) * 0.06
      k.beam.scale.set(m.r * pulse, m.h ?? 4, m.r * pulse)
      k.ring.scale.setScalar(m.r * pulse)
      k.mat.color.set(m.color).multiplyScalar(1.6)
      k.ringMat.color.set(m.color).multiplyScalar(2)
    })
    for (let i = list.length; i < markers.length; i++) markers[i].g.visible = false
  }

  function update(dt) {
    smoke.update(dt, 1.1)
    fire.update(dt, 2.5)
    renderer.getDrawingBufferSize(buf)
    const s = buf.y / (2 * Math.tan((cam.fov * Math.PI) / 360))
    smoke.mat.uniforms.scale.value = fire.mat.uniforms.scale.value = s
    for (let i = 0; i < TRACERS; i++) {
      tlife[i] = Math.max(0, tlife[i] - dt)
      const k = tlife[i] / 0.07
      tcol.set([k, k * 0.85, k * 0.5, k * 0.4, k * 0.3, k * 0.15], i * 6)
    }
    tg.attributes.position.needsUpdate = tg.attributes.color.needsUpdate = true
    flashT = Math.max(0, flashT - dt)
    flash.intensity = flashT > 0 ? 900 * flashT * flashT : 0
  }
  return { carSmoke, explode, puff, setMarkers, update, tracer, muzzle, impact, tyres }
}
