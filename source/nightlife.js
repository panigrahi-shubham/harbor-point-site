// Harbor Point after dark: neon signs over shop doors, the Lowtide Club's front with its queue
// and bouncer, string lights on the boardwalk and across Pine Hollow's main street, and small
// crowds out on the town. Signs are dim tubes by day and glow at night.
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { makeHuman, randomLook } from './people.js'
import { MAIN_Z, MAIN } from './hollow.js'
import { CLUB_DOOR, clubOpen } from './explore.js'

export const NEON = [
  ['BAR', '#ff4fa3'],
  ['NOODLES', '#ffb347'],
  ['OPEN 24H', '#6dff8a'],
  ['PIZZA', '#ff5a4d'],
  ['LIVE MUSIC', '#b76bff'],
  ['HOTEL', '#46d6ff'],
  ['ARCADE', '#ffe066'],
  ['TATTOO', '#ff4fa3'],
  ['KARAOKE', '#46d6ff'],
  ['COCKTAILS', '#b76bff'],
  ['TACOS', '#ffb347'],
  ['JAZZ', '#46d6ff'],
  ['RAMEN', '#ff5a4d'],
  ['POOL HALL', '#6dff8a'],
  ['DINER', '#ffe066'],
  ['VINYL', '#ff4fa3'],
]

function neonTexture(text, color, w = 512, h = 128, big = false) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const g = c.getContext('2d')
  g.fillStyle = '#0c0a12'
  g.globalAlpha = 0.85
  g.beginPath()
  g.roundRect(4, 4, w - 8, h - 8, 18)
  g.fill()
  g.globalAlpha = 1
  g.font = `bold ${big ? 86 : 70}px "Trebuchet MS", system-ui, sans-serif`
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  g.shadowColor = color
  g.shadowBlur = 22
  g.lineWidth = 6
  g.strokeStyle = color
  g.strokeText(text, w / 2, h / 2 + 4)
  g.shadowBlur = 8
  g.fillStyle = '#fff6fb'
  g.fillText(text, w / 2, h / 2 + 4)
  g.shadowBlur = 0
  g.strokeStyle = color
  g.lineWidth = 4
  g.beginPath()
  g.roundRect(10, 10, w - 20, h - 20, 14)
  g.stroke()
  const t = new T.CanvasTexture(c)
  t.colorSpace = T.SRGBColorSpace
  t.anisotropy = 4
  return t
}

function painted(geo, hex) {
  const c = new T.Color(hex),
    n = geo.attributes.position.count,
    a = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3)
  geo.setAttribute('color', new T.BufferAttribute(a, 3))
  return geo
}

// Pick doors for neon: shops on the seafront and in Old Town, not homes or other uses.
export function neonDoors(doors, avoid) {
  const out = []
  let i = 0
  for (const d of doors) {
    const [x, z] = d
    if (x < -200 || x > 180 || z < -150) continue
    if (avoid.some(([ax, az]) => Math.hypot(ax - x, az - z) < 4)) continue
    if (i++ % 2) continue
    out.push(d)
    if (out.length >= NEON.length) break
  }
  return out
}

export function buildNightlife({ scene, doors, avoid }) {
  if (typeof document === 'undefined') return { update() {} }
  const signs = []
  const out = (a) => [Math.sin(a), Math.cos(a)]
  // Neon over doors.
  neonDoors(doors, [...avoid, [CLUB_DOOR.x, CLUB_DOOR.z]]).forEach(([x, z, a], i) => {
    const [ox, oz] = out(a)
    const [text, color] = NEON[i % NEON.length]
    const mat = new T.MeshBasicMaterial({ map: neonTexture(text, color), transparent: true, toneMapped: false })
    const m = new T.Mesh(new T.PlaneGeometry(2.6, 0.65), mat)
    // Above the porch roof, flat on the wall.
    m.position.set(x - ox * 1.0, 3.98, z - oz * 1.0)
    m.rotation.y = a
    scene.add(m)
    signs.push({ m, mat, flicker: i % 5 === 3, base: new T.Color(1, 1, 1) })
  })
  // The Lowtide Club's front: a big sign, neon tubes either side of the door, a rope line.
  const C = CLUB_DOOR,
    [ox, oz] = out(C.a),
    wx = C.x - ox * 1.2,
    wz = C.z - oz * 1.2
  {
    const mat = new T.MeshBasicMaterial({ map: neonTexture('LOWTIDE', '#b76bff', 512, 128, true), transparent: true, toneMapped: false })
    const m = new T.Mesh(new T.PlaneGeometry(5.2, 1.3), mat)
    m.position.set(wx + ox * 0.22, 4.15, wz + oz * 0.22)
    m.rotation.y = C.a
    scene.add(m)
    signs.push({ m, mat, flicker: false, base: new T.Color(1, 1, 1) })
  }
  const tubeMat = new T.MeshBasicMaterial({ color: 0x46d6ff, toneMapped: false })
  for (const s of [-1, 1]) {
    const t = new T.Mesh(new T.BoxGeometry(0.08, 2.6, 0.08), tubeMat)
    t.position.set(wx + ox * 0.12 + Math.cos(C.a) * s * 1.15, 1.5, wz + oz * 0.12 - Math.sin(C.a) * s * 1.15)
    scene.add(t)
  }
  const parts = []
  const side = [Math.cos(C.a), -Math.sin(C.a)] // along the wall
  for (let k = 0; k < 5; k++) {
    const d = 1.8 + k * 1.5
    const px = C.x + side[0] * d + ox * 0.4,
      pz = C.z + side[1] * d + oz * 0.4
    parts.push(painted(new T.CylinderGeometry(0.05, 0.07, 1, 8).translate(px, 0.67, pz), 0xd9b24c))
    parts.push(painted(new T.SphereGeometry(0.08, 8, 6).translate(px, 1.2, pz), 0xd9b24c))
    if (k < 4)
      parts.push(
        painted(
          new T.BoxGeometry(1.5, 0.05, 0.05).rotateY(-C.a).translate(px + side[0] * 0.75, 1.02, pz + side[1] * 0.75),
          0x9a1c2c,
        ),
      )
  }
  scene.add(new T.Mesh(mergeGeometries(parts), new T.MeshLambertMaterial({ vertexColors: true })))

  // String lights: bulbs hanging in sagging lines between two points.
  const bulbs = []
  const string = (a, b, sag = 0.7, n = 0) => {
    const len = Math.hypot(b[0] - a[0], b[2] - a[2])
    n = n || Math.max(6, Math.round(len / 0.9))
    for (let i = 0; i <= n; i++) {
      const u = i / n
      bulbs.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - sag * 4 * u * (1 - u), a[2] + (b[2] - a[2]) * u, i])
    }
  }
  const posts = []
  // Along the boardwalk, both sides, post to post.
  for (const z of [-180.4, -185.6]) {
    for (let x = 152; x < 252; x += 10) {
      string([x, 3.2, z], [x + 10, 3.2, z], 0.45)
      posts.push([x, z])
    }
    posts.push([252, z])
  }
  // Across the street outside the club.
  string([C.x - 6, 4.4, wz + oz * 0.2], [C.x - 6 + ox * 9, 4.4, wz + oz * 9], 0.6)
  string([C.x + 6, 4.4, wz + oz * 0.2], [C.x + 6 + ox * 9, 4.4, wz + oz * 9], 0.6)
  // Across Pine Hollow's main street by the lodge and the diner.
  for (const x of [-935, -965, -1000, -1030]) {
    string([x, 4.6, MAIN_Z - MAIN.half - 0.6], [x - 3, 4.6, MAIN_Z + MAIN.half + 0.6], 0.9)
    posts.push([x, MAIN_Z - MAIN.half - 0.6], [x - 3, MAIN_Z + MAIN.half + 0.6])
  }
  const postGeo = painted(new T.CylinderGeometry(0.06, 0.08, 4.6, 6).translate(0, 2.3, 0), 0x3a3a3a)
  const postMesh = new T.InstancedMesh(postGeo, new T.MeshLambertMaterial({ vertexColors: true }), posts.length)
  const m4 = new T.Matrix4()
  posts.forEach(([x, z], i) => postMesh.setMatrixAt(i, m4.makeTranslation(x, 0, z)))
  scene.add(postMesh)
  const bulbMat = new T.MeshBasicMaterial({ toneMapped: false })
  const bulbMesh = new T.InstancedMesh(new T.SphereGeometry(0.075, 6, 4), bulbMat, bulbs.length)
  const hues = [0xffd38a, 0xff8f6b, 0x8fd8ff, 0xb6ff8f, 0xff9fe0]
  const bulbCol = bulbs.map((b, i) => new T.Color(hues[i % hues.length]))
  bulbs.forEach(([x, y, z], i) => {
    bulbMesh.setMatrixAt(i, m4.makeTranslation(x, y, z))
    bulbMesh.setColorAt(i, bulbCol[i])
  })
  scene.add(bulbMesh)

  // People out at night: a queue at the club, a bouncer, and groups chatting nearby.
  const crowd = []
  const person = (x, z, yaw, kind = 'idle') => {
    const p = makeHuman(randomLook(Math.random))
    p.root.position.set(x, 0.17, z)
    p.root.rotation.y = yaw
    p.root.visible = false
    scene.add(p.root)
    crowd.push({ p, kind, off: Math.random() * 6 })
  }
  for (let k = 0; k < 6; k++) person(C.x + side[0] * (1.9 + k * 1.1) + ox * 0.95, C.z + side[1] * (1.9 + k * 1.1) + oz * 0.95, Math.atan2(-side[0], -side[1]) + (Math.random() - 0.5) * 0.6)
  person(C.x - side[0] * 1.4 + ox * 0.5, C.z - side[1] * 1.4 + oz * 0.5, C.a, 'bouncer')
  const groups = [
    [C.x - 9, C.z + 3],
    [C.x + 14, C.z + 2.5],
    [150, -177],
    [214, -182.6],
    [-1003, -100.5],
  ]
  for (const [gx, gz] of groups)
    for (let k = 0; k < 3; k++) {
      const a = (k / 3) * Math.PI * 2
      person(gx + Math.cos(a) * 0.8, gz + Math.sin(a) * 0.8, Math.atan2(-Math.cos(a), -Math.sin(a)))
    }

  let t = 0,
    lastOpen = null
  return {
    signs,
    crowd,
    update(dt, { lights, hour, camPos }) {
      t += dt
      // Neon: dim glass by day, bright at night; a few tubes stutter.
      const k = 0.3 + 0.95 * lights
      for (const s of signs) {
        let f = k
        if (s.flicker && lights > 0.3) {
          const q = Math.sin(t * 23 + s.m.position.x) * Math.sin(t * 3.1 + s.m.position.z)
          if (q > 0.82) f *= 0.25
        }
        s.mat.color.setScalar(f)
      }
      tubeMat.color.setRGB(0.27 * k, 0.84 * k, 1 * k)
      bulbMat.color.setScalar(0.25 + 0.9 * lights)
      // The crowd turns out when the club opens.
      const open = clubOpen(hour)
      if (open !== lastOpen) {
        lastOpen = open
        for (const c of crowd) c.p.root.visible = open
      }
      if (open && camPos && Math.hypot(camPos.x - C.x, camPos.z - C.z) < 140)
        for (const c of crowd) {
          const b = t * 1.3 + c.off
          c.p.torso.position.y = 0.92 + Math.abs(Math.sin(b)) * (c.kind === 'bouncer' ? 0 : 0.015)
          c.p.head.rotation.y = Math.sin(b * 0.4) * 0.5
          c.p.arms[1].rotation.x = c.kind === 'idle' ? -0.3 - Math.max(0, Math.sin(b * 0.7)) * 0.8 : 0
          if (c.kind === 'bouncer') c.p.arms[0].rotation.z = c.p.arms[1].rotation.z = 0
        }
    },
  }
}
