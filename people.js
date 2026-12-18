// Low-poly people: Nico (the player) and the pedestrians of Harbor Point.
import * as T from 'three'

const box = new T.BoxGeometry(1, 1, 1)
const blob = (() => {
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const g = c.getContext('2d'),
    r = g.createRadialGradient(32, 32, 0, 32, 32, 32)
  r.addColorStop(0, '#000a')
  r.addColorStop(0.6, '#0005')
  r.addColorStop(1, '#0000')
  g.fillStyle = r
  g.fillRect(0, 0, 64, 64)
  return new T.CanvasTexture(c)
})()
const blobMat = new T.MeshBasicMaterial({ map: blob, transparent: true, depthWrite: false })
const blobGeo = new T.PlaneGeometry(1.1, 1.1).rotateX(-Math.PI / 2)
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { register, repaint, noteLoco } from './figures.js'
const skinMat = new T.MeshLambertMaterial({ vertexColors: true })
const tint = new T.Color()
// Boxes on one pivot are merged into a single mesh with vertex colours, so a person is
// seven draw calls instead of twenty.
function part(parent, c, w, h, d, x, y, z, role = null) {
  const g = box.clone().scale(w, h, d).translate(x, y, z)
  g.userData = { role } // clone() shares userData with the source box, so give each part its own
  tint.set(c)
  const a = new Float32Array(g.attributes.position.count * 3)
  for (let i = 0; i < a.length; i += 3) a.set([tint.r, tint.g, tint.b], i)
  g.setAttribute('color', new T.BufferAttribute(a, 3))
  ;(parent.userData.parts ||= []).push(g)
}
function bake(obj) {
  obj.traverse((o) => {
    if (o.userData.parts) {
      const m = new T.Mesh(mergeGeometries(o.userData.parts), skinMat)
      // v15: which vertices are which piece of clothing, so outfits can be changed (recolor).
      m.userData.roles = o.userData.parts.map((g) => [g.userData.role, g.attributes.position.count])
      delete o.userData.parts
      o.add(m)
    }
  })
}
function pivot(parent, x, y, z) {
  const g = new T.Group()
  g.position.set(x, y, z)
  parent.add(g)
  return g
}

// Build a person 1.78 m tall, facing +z. Limbs hang from hip and shoulder pivots.
export function makeHuman(o) {
  const root = new T.Group(),
    body = pivot(root, 0, 0, 0)
  const s = o.scale || 1
  body.scale.setScalar(s)
  const torso = pivot(body, 0, 0.92, 0)
  part(torso, o.top, 0.44, 0.6, 0.25, 0, 0.3, 0, 'top')
  if (o.shirt) part(torso, o.shirt, 0.16, 0.5, 0.02, 0, 0.32, 0.13, 'shirt')
  part(torso, o.legs, 0.42, 0.12, 0.24, 0, 0.02, 0, 'legs')
  const head = pivot(torso, 0, 0.62, 0)
  part(head, o.skin, 0.1, 0.08, 0.1, 0, 0.03, 0, 'skin')
  part(head, o.skin, 0.25, 0.27, 0.25, 0, 0.2, 0, 'skin')
  part(head, o.hair, 0.27, 0.09, 0.27, 0, 0.35, -0.01, 'hair')
  part(head, o.hair, 0.27, 0.18, 0.08, 0, 0.25, -0.11, 'hair')
  if (o.glasses) part(head, 0x15181c, 0.22, 0.05, 0.03, 0, 0.23, 0.13)
  else for (let x of [-0.06, 0.06]) part(head, 0x20242a, 0.035, 0.035, 0.02, x, 0.23, 0.126)
  if (o.cap) {
    part(head, o.cap, 0.28, 0.08, 0.28, 0, 0.36, 0, 'cap')
    part(head, o.cap, 0.24, 0.03, 0.14, 0, 0.33, 0.17, 'cap')
  }
  const arms = [],
    legs = []
  for (let side of [-1, 1]) {
    const a = pivot(torso, side * 0.29, 0.56, 0)
    part(a, o.top, 0.13, 0.36, 0.15, 0, -0.16, 0, 'top')
    part(a, o.sleeve || o.top, 0.12, 0.24, 0.14, 0, -0.43, 0, 'sleeve')
    part(a, o.skin, 0.1, 0.1, 0.11, 0, -0.6, 0, 'skin')
    arms.push(a)
    const l = pivot(body, side * 0.11, 0.92, 0)
    part(l, o.legs, 0.18, 0.86, 0.2, 0, -0.45, 0, 'legs')
    part(l, o.shoes, 0.19, 0.08, 0.3, 0, -0.88, 0.04, 'shoes')
    legs.push(l)
  }
  bake(root)
  const shadow = new T.Mesh(blobGeo, blobMat)
  shadow.position.y = 0.03
  shadow.renderOrder = 1
  root.add(shadow)
  const h = { root, body, torso, head, arms, legs, shadow, phase: Math.random() * 6 }
  // v16: a Kenney character takes over near the camera (figures.js).
  register(h, o)
  return h
}

// Pose a person. speed is in m/s; wave lifts the right arm.
export function animate(h, dt, speed, opts = {}) {
  const run = Math.min(1, Math.max(0, (speed - 2.2) / 2.5))
  if (speed > 0.15) h.phase += dt * (3.2 + speed * 1.55)
  const k = Math.min(1, speed / 1.3),
    sw = Math.sin(h.phase)
  const legAmp = (0.5 + run * 0.45) * k,
    armAmp = (0.42 + run * 0.6) * k
  h.legs[0].rotation.x = sw * legAmp
  h.legs[1].rotation.x = -sw * legAmp
  h.arms[0].rotation.x = -sw * armAmp
  h.arms[1].rotation.x = sw * armAmp
  h.arms[0].rotation.z = h.arms[1].rotation.z = 0
  h.torso.position.y = 0.92 + Math.abs(Math.cos(h.phase)) * 0.045 * k
  h.torso.rotation.x = run * 0.18
  h.head.rotation.x = -run * 0.12
  if (opts.air) {
    h.legs[0].rotation.x = -0.7
    h.legs[1].rotation.x = 0.25
    h.arms[0].rotation.x = h.arms[1].rotation.x = -0.4
    h.arms[0].rotation.z = -0.5
    h.arms[1].rotation.z = 0.5
  }
  if (opts.wave) {
    h.arms[1].rotation.x = -0.2
    h.arms[1].rotation.z = 2.5 + Math.sin(performance.now() * 0.012) * 0.35
  }
  if (opts.kick) {
    h.legs[1].rotation.x = -1.4 * Math.sin(Math.min(1, opts.kick) * Math.PI)
  }
  if (opts.swim) {
    h.torso.rotation.x = 1.2
    h.arms[0].rotation.x = -2.6 + Math.sin(h.phase) * 1.2
    h.arms[1].rotation.x = -2.6 - Math.sin(h.phase) * 1.2
  }
  if (speed < 0.15 && !opts.air && !opts.wave) {
    const b = Math.sin(performance.now() * 0.002 + h.phase) * 0.012
    h.torso.position.y = 0.92 + b
  }
  noteLoco(h, speed, !!(opts.air || opts.wave || opts.kick || opts.swim))
}

export const HERO_NAME = 'Nico'
export const HERO = {
  skin: 0xb8805c,
  hair: 0x16110d,
  top: 0x1f3d3a,
  shirt: 0xe9e3d4,
  sleeve: 0x1f3d3a,
  legs: 0x2b2e33,
  shoes: 0xe8e6e0,
  glasses: false,
}

const SKIN = [0xf1c6a5, 0xd9a07b, 0xb57b55, 0x8d5a3b, 0x6a4028, 0xe8b894]
const HAIR = [0x1b1511, 0x3b2a1e, 0x6b4a2f, 0xb08b55, 0x8a8a86, 0x2a2420, 0xc9b07a]
const TOPS = [0xc94c3d, 0x3c6e9a, 0xe8d9b5, 0x4b7d4f, 0x2c2f38, 0xd99b3a, 0x8a4f7d, 0xf2f2ee, 0x5d8fa8, 0xa65b3a]
const LEGS = [0x2f3b52, 0x3d3d40, 0x6b5a44, 0x1f2a3a, 0xb9ab8e, 0x4c5a4a]
const SHOES = [0x1c1d20, 0xe8e6e0, 0x5b3a26, 0x2d3440]
export function randomLook(rnd) {
  const pick = (a) => a[Math.floor(rnd() * a.length)]
  return {
    skin: pick(SKIN),
    hair: pick(HAIR),
    top: pick(TOPS),
    legs: pick(LEGS),
    shoes: pick(SHOES),
    cap: rnd() < 0.18 ? pick([0xc0392b, 0x1f4e79, 0xf1c40f, 0x27ae60]) : 0,
    glasses: rnd() < 0.15,
    scale: 0.92 + rnd() * 0.14,
  }
}

// Skis and poles for Nico, hidden until he skis.
export function skiGear(h) {
  const m = new T.MeshLambertMaterial({ color: 0xd8432f })
  const pole = new T.MeshLambertMaterial({ color: 0x2c3036 })
  const skis = new T.Group()
  for (const x of [-0.13, 0.13]) {
    const s = new T.Mesh(new T.BoxGeometry(0.1, 0.03, 1.7), m)
    s.position.set(x, 0.02, 0.1)
    const tip = new T.Mesh(new T.BoxGeometry(0.1, 0.03, 0.18), m)
    tip.position.set(0, 0.05, 0.9)
    tip.rotation.x = -0.45
    s.add(tip)
    skis.add(s)
  }
  skis.visible = false
  h.root.add(skis)
  const poles = h.arms.map((a) => {
    const p = new T.Mesh(new T.CylinderGeometry(0.014, 0.014, 1.15, 5), pole)
    p.position.set(0, -0.62 - 0.5, 0.06)
    p.visible = false
    a.add(p)
    return p
  })
  return { skis, poles }
}

// Fixed poses: skiing (a crouch; lean is -1..1 into a turn, push poles when poling),
// sitting on the chairlift, and riding a motorbike or pedalling a bicycle.
// v15: re-dye a person's clothes (and hair) without rebuilding them. look: same keys as makeHuman.
export function recolor(h, look) {
  repaint(h, look)
  h.root.traverse((m) => {
    const roles = m.userData.roles
    if (!roles) return
    const col = m.geometry.attributes.color
    let i = 0
    for (const [role, n] of roles) {
      const hex = role === 'sleeve' ? (look.sleeve ?? look.top) : role ? look[role] : undefined
      if (hex !== undefined) {
        tint.set(hex)
        for (let k = i; k < i + n; k++) col.setXYZ(k, tint.r, tint.g, tint.b)
      }
      i += n
    }
    col.needsUpdate = true
  })
}
// Nico's wardrobe at the safehouse. The first is his usual jacket.
export const OUTFITS = [
  { name: 'Harbor jacket' },
  { name: 'Dock worker', top: 0x9c5a2a, shirt: 0xe8e0cc, legs: 0x2f3b52, shoes: 0x3a2a1c, sleeve: 0x9c5a2a },
  { name: 'Night out', top: 0x16161a, shirt: 0x8a1f2b, legs: 0x16161a, shoes: 0x0c0c0e, sleeve: 0x16161a },
  { name: 'Beach day', top: 0xf0c75a, shirt: 0xffffff, legs: 0x5d8fb5, shoes: 0xece8e0, sleeve: 0xc68e6a },
  { name: 'Mountain shell', top: 0xc23b2a, shirt: 0x2a2a2a, legs: 0x3a4030, shoes: 0x4a3626, sleeve: 0xc23b2a },
  { name: 'Low profile', top: 0x4b5258, shirt: 0x2b2f33, legs: 0x23262a, shoes: 0x111111, sleeve: 0x4b5258 },
]

export function pose(h, kind, dt, o = {}) {
  h.arms[0].rotation.z = h.arms[1].rotation.z = 0
  h.head.rotation.x = 0
  h.body.rotation.z = 0
  if (kind === 'ski') {
    const tuck = o.tuck ? 1 : 0
    h.torso.position.y = 0.86 - tuck * 0.12
    h.torso.rotation.x = 0.32 + tuck * 0.4
    h.head.rotation.x = -0.3 - tuck * 0.35
    h.legs[0].rotation.x = h.legs[1].rotation.x = -0.28 - tuck * 0.2
    h.body.rotation.z = -(o.lean || 0) * 0.35
    if (o.push) {
      h.phase += dt * 5
      const s = Math.sin(h.phase)
      h.arms[0].rotation.x = h.arms[1].rotation.x = -0.5 + s * 0.6
    } else h.arms[0].rotation.x = h.arms[1].rotation.x = tuck ? -0.9 : -0.55
    h.arms[0].rotation.z = -0.22
    h.arms[1].rotation.z = 0.22
    if (o.air) h.legs[0].rotation.x = h.legs[1].rotation.x = -0.6
  } else if (kind === 'zip') {
    // Hanging from the zipline trolley: arms up on the straps, legs swinging a little.
    h.phase += dt * 2.2
    const s = Math.sin(h.phase)
    h.torso.position.y = 0.9
    h.torso.rotation.x = -0.08
    h.head.rotation.x = -0.15
    h.arms[0].rotation.x = h.arms[1].rotation.x = -2.95
    h.arms[0].rotation.z = 0.12
    h.arms[1].rotation.z = -0.12
    h.legs[0].rotation.x = -0.35 + s * 0.12 * (o.speed || 0)
    h.legs[1].rotation.x = -0.2 - s * 0.12 * (o.speed || 0)
  } else if (kind === 'chair') {
    h.torso.position.y = 0.92
    h.torso.rotation.x = -0.05
    h.legs[0].rotation.x = h.legs[1].rotation.x = -1.35
    h.arms[0].rotation.x = h.arms[1].rotation.x = -0.35
    h.arms[0].rotation.z = -0.15
    h.arms[1].rotation.z = 0.15
  } else {
    // Riding: hands on the bars; on the bicycle the legs go round with the pedals.
    const cycle = kind === 'cycle'
    h.torso.position.y = 0.92
    h.torso.rotation.x = cycle ? 0.28 : 0.42
    h.head.rotation.x = cycle ? -0.2 : -0.35
    h.arms[0].rotation.x = h.arms[1].rotation.x = cycle ? -1.05 : -1.15
    h.arms[0].rotation.z = -0.12
    h.arms[1].rotation.z = 0.12
    if (cycle) {
      const a = o.crank || 0
      h.legs[0].rotation.x = -1.05 + Math.sin(a) * 0.38
      h.legs[1].rotation.x = -1.05 - Math.sin(a) * 0.38
    } else h.legs[0].rotation.x = h.legs[1].rotation.x = -1.2
  }
}
