// v20: Amberveld's lighthouse on the island's south-east shore, with a keeper's cottage. Its
// lamp lights up with the street lights (dusk, night, storms and fog) and two beams sweep round.
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

const { sin, cos, PI } = Math
export const TOWER = { h: 22, r0: 3.0, r1: 2.15 }
const LAMP_Y = TOWER.h + 1.75

// Where the cottage stands: inland from the tower, turned to face it.
function cottageAt(lh) {
  const a = lh.yaw + PI
  const x = lh.x + cos(a) * 12 + sin(a) * 5,
    z = lh.z + sin(a) * 12 - cos(a) * 5
  return { x, z, yaw: Math.atan2(lh.x - x, lh.z - z) }
}

const tint = (g, color) => {
  const c = new T.Color(color),
    n = g.attributes.position.count,
    a = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    // A little darker low down on each part, so the pieces read in flat light.
    const k = 0.9 + 0.1 * Math.min(1, Math.max(0, (g.attributes.position.getY(i) + 1) / 2))
    a[i * 3] = c.r * k
    a[i * 3 + 1] = c.g * k
    a[i * 3 + 2] = c.b * k
  }
  g.setAttribute('color', new T.BufferAttribute(a, 3))
  const ng = g.index ? g.toNonIndexed() : g
  ng.deleteAttribute('uv')
  return ng
}
const at = (g, x, y, z, ry = 0) => g.rotateY(ry).translate(x, y, z)

function towerGeometry() {
  const parts = []
  const { h, r0, r1 } = TOWER
  const rAt = (y) => r0 + (r1 - r0) * (y / h)
  // Stone plinth and steps.
  parts.push(tint(at(new T.CylinderGeometry(r0 + 0.9, r0 + 1.2, 1.0, 20), 0, 0.3, 0), 0x9b968a))
  parts.push(tint(at(new T.CylinderGeometry(r0 + 1.4, r0 + 1.6, 0.35, 20), 0, 0.05, 0), 0x8a857a))
  // Red and white bands.
  const bands = 6
  for (let i = 0; i < bands; i++) {
    const y0 = 0.8 + ((h - 0.8) * i) / bands,
      y1 = 0.8 + ((h - 0.8) * (i + 1)) / bands
    const g = new T.CylinderGeometry(rAt(y1), rAt(y0), y1 - y0, 24, 1, true)
    parts.push(tint(at(g, 0, (y0 + y1) / 2, 0), i % 2 ? 0xb3332b : 0xeeebe2))
  }
  // Door and small windows climbing the stair.
  parts.push(tint(at(new T.BoxGeometry(1.3, 2.3, 0.4), 0, 2.0, r0 - 0.05), 0x3b2a20))
  parts.push(tint(at(new T.BoxGeometry(1.7, 0.25, 0.7), 0, 3.25, r0 + 0.05), 0x6f6a60))
  for (let i = 0; i < 4; i++) {
    const y = 6 + i * 4,
      a = i * 1.7 + 0.6
    const r = rAt(y) - 0.02
    parts.push(tint(at(new T.BoxGeometry(0.55, 0.95, 0.3), sin(a) * r, y, cos(a) * r, a), 0x22303a))
  }
  // Gallery: a ledge, railing posts and a rail.
  parts.push(tint(at(new T.CylinderGeometry(r1 + 1.05, r1 + 0.6, 0.45, 24), 0, h + 0.1, 0), 0x2d3436))
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * PI * 2
    parts.push(tint(at(new T.BoxGeometry(0.08, 1.0, 0.08), sin(a) * (r1 + 0.95), h + 0.8, cos(a) * (r1 + 0.95)), 0x1f2527))
  }
  parts.push(tint(at(new T.TorusGeometry(r1 + 0.95, 0.06, 4, 36).rotateX(PI / 2), 0, h + 1.3, 0), 0x1f2527))
  // Lantern room: base wall, glazing bars, a roof and a vane.
  parts.push(tint(at(new T.CylinderGeometry(1.55, 1.6, 0.7, 16), 0, h + 0.65, 0), 0xeeebe2))
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * PI * 2
    parts.push(tint(at(new T.BoxGeometry(0.09, 2.2, 0.09), sin(a) * 1.45, LAMP_Y, cos(a) * 1.45), 0x1f2527))
  }
  parts.push(tint(at(new T.CylinderGeometry(1.75, 1.75, 0.2, 16), 0, h + 2.95, 0), 0x1f2527))
  parts.push(tint(at(new T.SphereGeometry(1.7, 16, 6, 0, PI * 2, 0, PI / 2).scale(1, 0.75, 1), 0, h + 3.0, 0), 0xa02c25))
  parts.push(tint(at(new T.SphereGeometry(0.22, 8, 6), 0, h + 4.45, 0), 0x2d3436))
  parts.push(tint(at(new T.BoxGeometry(0.05, 1.0, 0.05), 0, h + 4.9, 0), 0x2d3436))
  return mergeGeometries(parts)
}

function cottageGeometry() {
  const parts = []
  const w = 7.5,
    d = 5.2,
    hw = 3.0
  parts.push(tint(at(new T.BoxGeometry(w + 0.4, 0.5, d + 0.4), 0, 0.1, 0), 0x8f8a7f))
  parts.push(tint(at(new T.BoxGeometry(w, hw, d), 0, hw / 2 + 0.3, 0), 0xe9e3d3))
  // A pitched roof from a stretched triangular prism.
  const roof = new T.CylinderGeometry(1, 1, w + 0.8, 3, 1).rotateZ(PI / 2).rotateX(PI / 6)
  roof.scale(1, 1.05, (d + 0.9) / 1.73)
  parts.push(tint(at(roof, 0, hw + 0.3 + 0.52, 0), 0x8a3a2a))
  parts.push(tint(at(new T.BoxGeometry(0.7, 1.6, 0.7), -w * 0.3, hw + 1.4, -0.6), 0x8a7f72))
  parts.push(tint(at(new T.BoxGeometry(1.1, 2.1, 0.12), 0.8, 1.35, d / 2 + 0.02), 0x4a3426))
  for (const x of [-2.2, 2.6]) parts.push(tint(at(new T.BoxGeometry(1.0, 0.9, 0.12), x, 2.0, d / 2 + 0.02), 0x2a3a46))
  for (const x of [-1.8, 1.8]) parts.push(tint(at(new T.BoxGeometry(1.0, 0.9, 0.12), x, 2.0, -d / 2 - 0.02), 0x2a3a46))
  return mergeGeometries(parts)
}

// Physics: the tower and the cottage are solid.
export function lighthousePhysics(fixed, lh) {
  fixed(lh.x, TOWER.h / 2, lh.z, TOWER.r0 * 0.9, TOWER.h / 2, TOWER.r0 * 0.9, 0)
  const c = cottageAt(lh)
  fixed(c.x, 1.8, c.z, 3.9, 1.8, 2.8, c.yaw)
}

const beamVert = /* glsl */ `
  varying float vK;
  void main() {
    vK = clamp(position.x / 90.0, 0.0, 1.0); // 0 at the lamp, 1 at the far end
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`
const beamFrag = /* glsl */ `
  uniform float uOpacity;
  uniform vec3 uColor;
  varying float vK;
  void main() {
    float a = uOpacity * pow(1.0 - vK, 2.2) * smoothstep(0.0, 0.03, vK);
    gl_FragColor = vec4(uColor * a, a);
  }`

function glowTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const g = c.getContext('2d'),
    r = g.createRadialGradient(32, 32, 0, 32, 32, 32)
  r.addColorStop(0, 'rgba(255,250,225,1)')
  r.addColorStop(0.25, 'rgba(255,226,150,0.55)')
  r.addColorStop(1, 'rgba(255,200,120,0)')
  g.fillStyle = r
  g.fillRect(0, 0, 64, 64)
  return new T.CanvasTexture(c)
}

export function buildLighthouse({ scene, streamCells, ground, lh }) {
  const y0 = ground(lh.x, lh.z) - 0.05
  const mat = new T.MeshLambertMaterial({ vertexColors: true })
  const tower = new T.Mesh(towerGeometry(), mat)
  tower.position.set(lh.x, y0, lh.z)
  // Door (local +z) faces inland.
  tower.rotation.y = Math.atan2(-cos(lh.yaw), -sin(lh.yaw))
  const c = cottageAt(lh)
  const cottage = new T.Mesh(cottageGeometry(), mat)
  cottage.position.set(c.x, ground(c.x, c.z) - 0.05, c.z)
  cottage.rotation.y = c.yaw
  for (const m of [tower, cottage]) {
    m.castShadow = m.receiveShadow = true
    m.updateMatrix()
    m.matrixAutoUpdate = false
    scene.add(m)
    streamCells.push([m, 'big'])
  }
  // The lamp: warm glass, a glow and two sweeping beams. Not streamed, so the light is seen from
  // across the strait at night.
  const glassMat = new T.MeshLambertMaterial({ color: 0x9fb7bd, emissive: 0xffd27a, emissiveIntensity: 0, transparent: true, opacity: 0.75 })
  const glass = new T.Mesh(new T.CylinderGeometry(1.4, 1.4, 2.1, 16, 1, true), glassMat)
  glass.position.set(lh.x, y0 + LAMP_Y, lh.z)
  scene.add(glass)
  const glow = new T.Sprite(new T.SpriteMaterial({ map: glowTexture(), color: 0xffe2a0, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0, fog: false }))
  glow.scale.set(9, 9, 1)
  glow.position.copy(glass.position)
  scene.add(glow)
  const uniforms = { uOpacity: { value: 0 }, uColor: { value: new T.Color(0xfff0c8) } }
  const beamMat = new T.ShaderMaterial({ uniforms, vertexShader: beamVert, fragmentShader: beamFrag, transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide })
  // A cone 90 m long with its tip at the lamp, lying along +x, then its twin pointing the other way.
  const cone = new T.ConeGeometry(9, 90, 20, 1, true).rotateZ(PI / 2).translate(45, 0, 0)
  const sweep = new T.Group()
  sweep.position.copy(glass.position)
  for (const s of [0, PI]) {
    const b = new T.Mesh(cone, beamMat)
    b.rotation.y = s
    b.rotation.z = -0.04
    b.frustumCulled = false
    b.renderOrder = 3
    sweep.add(b)
  }
  scene.add(sweep)
  let on = 0
  return {
    tower,
    cottage,
    lamp: glass.position.clone(),
    update(dt, lights) {
      on += (lights - on) * Math.min(1, dt * 1.5)
      sweep.rotation.y += dt * 0.55
      sweep.visible = on > 0.02
      uniforms.uOpacity.value = on * 0.5
      glow.material.opacity = on
      glow.visible = on > 0.02
      glassMat.emissiveIntensity = 0.15 + on * 1.4
    },
  }
}
