// Roadside scenery for the mountain pass: a pine forest on the slopes, grass tufts on the
// verges, white wooden fences, a line of power poles with sagging wires, and chevron signs
// on the outside of the sharp bends. Everything is instanced and has no physics.
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { gate, bend, width, length, landscape, seed } from './highlands.js'
import { addSway } from './sway.js'
import { clearOf } from './river.js'
import { pineGeometries } from './models.js'

const { PI, abs, atan, sign, max } = Math
const tangent = (t) => (bend(t + 0.5) - bend(t - 0.5)) // dz per metre of t
// Curvature of the road centre line; its sign says which way the bend turns.
const curve = (t) => bend(t + 3) - 2 * bend(t) + bend(t - 3)
const ground = (x, z) => landscape(x, z, true)

function painted(geo, hex) {
  const c = new T.Color(hex),
    n = geo.attributes.position.count,
    a = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3)
  geo.setAttribute('color', new T.BufferAttribute(a, 3))
  return geo
}

function canvasTex(w, h, draw) {
  if (typeof document === 'undefined') return null
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  draw(c.getContext('2d'), w, h)
  const t = new T.CanvasTexture(c)
  t.colorSpace = T.SRGBColorSpace
  t.anisotropy = 4
  return t
}

// The farmhouses in the valley (same placement as highlands.js), kept clear of trees.
const HOUSES = Array.from({ length: 14 }, (_, i) => {
  const t = 121 + seed(i, 282) * 418
  return [gate(t), bend(t) + (i % 2 ? 1 : -1) * (30 + seed(i, 20) * 31)]
})

// v13: the pines are the user's Blender models (Pine_A and Pine_B), 1 m tall here.
function pineShape(i = 0) {
  const list = pineGeometries()
  return list[i % list.length]
}
// Far away a pine is a trunk and three cones of about the same size and colour (cheap to draw).
const farCache = []
function farPine(i = 0) {
  if (!farCache[i]) {
    const g = pineShape(i)
    g.computeBoundingBox()
    const r = Math.max(g.boundingBox.max.x, g.boundingBox.max.z, -g.boundingBox.min.x, -g.boundingBox.min.z) * 0.9
    const c = g.attributes.color.array,
      avg = [0, 0, 0]
    for (let k = 0; k < c.length; k++) avg[k % 3] += c[k] / (c.length / 3)
    const leaf = (f) => new T.Color().setRGB(avg[0] * f, avg[1] * f, avg[2] * f).getHex(T.LinearSRGBColorSpace)
    const tint = (geo, hex) => {
      const col = new T.Color().setHex(hex, T.LinearSRGBColorSpace)
      const n = geo.attributes.position.count,
        a = new Float32Array(n * 3)
      for (let k = 0; k < n; k++) a.set([col.r, col.g, col.b], k * 3)
      geo.setAttribute('color', new T.BufferAttribute(a, 3))
      geo.deleteAttribute('uv')
      return geo
    }
    farCache[i] = mergeGeometries([
      tint(new T.CylinderGeometry(0.012, 0.02, 0.3, 5).translate(0, 0.15, 0), new T.Color(0x4a3a2c).getHex(T.LinearSRGBColorSpace)),
      tint(new T.ConeGeometry(r, 0.5, 7).translate(0, 0.38, 0), leaf(1.05)),
      tint(new T.ConeGeometry(r * 0.78, 0.42, 7).translate(0, 0.62, 0), leaf(1.15)),
      tint(new T.ConeGeometry(r * 0.52, 0.34, 7).translate(0, 0.84, 0), leaf(1.3)),
    ])
  }
  return farCache[i]
}
export const pineMaterial = new T.MeshLambertMaterial({ vertexColors: true })
addSway(pineMaterial, 0.022)
// Pines go into one instanced mesh per model per 160 m cell, so the camera only draws
// the parts of the forest in view. items: [matrix, colour, model 0|1]
// v14: each cell has a model mesh and a cone mesh, and every pine is put in one or the other by
// its own distance from the camera (re-sorted a few times a second), so close pines are models
// and the rest of the cell stays cheap without extra draw calls.
const CELL = 160
function plantChunks(scene, items, out) {
  const cells = new Map()
  for (const it of items) {
    const e = it[0].elements,
      key = Math.floor(e[12] / CELL) + ',' + Math.floor(e[14] / CELL) + ',' + it[2]
    if (!cells.has(key)) cells.set(key, [])
    cells.get(key).push(it)
  }
  const meshes = []
  for (const list of cells.values()) {
    const pair = [pineShape(list[0][2]), farPine(list[0][2])].map((geo) => {
      const mesh = new T.InstancedMesh(geo, pineMaterial, list.length)
      list.forEach(([m, c], i) => {
        mesh.setMatrixAt(i, m)
        mesh.setColorAt(i, c)
      })
      mesh.computeBoundingSphere()
      mesh.castShadow = false
      mesh.userData.streamed = true
      scene.add(mesh)
      out?.push(mesh)
      return mesh
    })
    pair[1].visible = false
    pineCells.push({ near: pair[0], far: pair[1], at: pair[0].boundingSphere.center, r: pair[0].boundingSphere.radius, list, state: 'near' })
    meshes.push(pair[0])
  }
  return meshes
}
const pineCells = []
// Write a cell's pines into its two meshes: models for those within `near`, cones for the rest.
function sortCell(p, camPos, near) {
  const n2 = near * near
  let a = 0,
    b = 0
  for (const [m, c] of p.list) {
    const e = m.elements,
      dx = e[12] - camPos.x,
      dz = e[14] - camPos.z
    if (dx * dx + dz * dz < n2) {
      p.near.setMatrixAt(a, m)
      p.near.setColorAt(a++, c)
    } else {
      p.far.setMatrixAt(b, m)
      p.far.setColorAt(b++, c)
    }
  }
  for (const [mesh, n] of [
    [p.near, a],
    [p.far, b],
  ]) {
    mesh.count = n
    mesh.visible = n > 0
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  }
}
function fillCell(p, which) {
  const mesh = which === 'near' ? p.near : p.far,
    other = which === 'near' ? p.far : p.near
  p.list.forEach(([m, c], i) => {
    mesh.setMatrixAt(i, m)
    mesh.setColorAt(i, c)
  })
  mesh.count = p.list.length
  mesh.instanceMatrix.needsUpdate = true
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  mesh.visible = true
  other.visible = false
}
// v14: cells past the draw distance (`far`) are not drawn at all.
let lastSort = -1e9
const lastPos = new T.Vector3(1e9, 0, 0)
export function pineDetail(camPos, near = 230, far = Infinity) {
  const now = performance.now()
  const resort = now - lastSort > 250 && camPos.distanceToSquared(lastPos) > 4
  if (resort) {
    lastSort = now
    lastPos.copy(camPos)
  }
  for (const p of pineCells) {
    const d = camPos.distanceTo(p.at) - p.r
    if (d > far) {
      p.near.visible = p.far.visible = false
      p.state = 'off'
    } else if (d > near) {
      if (p.state !== 'far') fillCell(p, 'far')
      p.state = 'far'
    } else if (camPos.distanceTo(p.at) + p.r < near) {
      if (p.state !== 'near') fillCell(p, 'near')
      p.state = 'near'
    } else if (resort || p.state !== 'mixed') {
      sortCell(p, camPos, near)
      p.state = 'mixed'
    }
  }
}
// list: [x, y, z, height, shade 0..1]
export function plantPines(scene, list) {
  const up = new T.Vector3(0, 1, 0)
  return plantChunks(
    scene,
    list.map(([x, y, z, h, k], i) => {
      const w = h * (0.82 + k * 0.3),
        v = 0.72 + k * 0.45
      const m = new T.Matrix4().compose(new T.Vector3(x, y - 0.5, z), new T.Quaternion().setFromAxisAngle(up, k * 40), new T.Vector3(w, h, w))
      return [m, new T.Color(v, v, v), i % 2]
    }),
  )[0]
}

export function buildScenery(scene, houses = HOUSES) {
  const m4 = new T.Matrix4(),
    q = new T.Quaternion(),
    pos = new T.Vector3(),
    scl = new T.Vector3(),
    col = new T.Color(),
    up = new T.Vector3(0, 1, 0)
  const nearHouse = (x, z, r) => houses.some(([hx, hz]) => abs(hx - x) < r && abs(hz - z) < r)
  const lambert = (o = {}) => new T.MeshLambertMaterial({ vertexColors: true, ...o })
  const meshes = []
  function instanced(geo, mat, list) {
    const mesh = new T.InstancedMesh(geo, mat, list.length)
    list.forEach(([m, c], i) => {
      mesh.setMatrixAt(i, m)
      if (c) mesh.setColorAt(i, c)
    })
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    mesh.computeBoundingSphere()
    scene.add(mesh)
    meshes.push(mesh)
    return mesh
  }

  // ---- Pines: a trunk and three stacked cones, merged into one shape, 1 m tall. ----
  const pines = []
  for (let i = 0; i < 2600 && pines.length < 1100; i++) {
    const t = 45 + seed(i, 3301) * (length - 40),
      side = seed(i, 3302) < 0.5 ? -1 : 1
    // Dense near the road, thinning out up the slopes.
    const off = width(t) + 7 + seed(i, 3303) ** 1.6 * 110
    const x = gate(t) + (seed(i, 3304) - 0.5) * 3,
      z = bend(t) + side * off
    const y = ground(x, z)
    if (y < 0.05 || nearHouse(x, z, 9) || !clearOf(x, z, 2)) continue
    const h = 7 + seed(i, 3305) * 9 + Math.min(4, off * 0.03)
    const w = h * (0.82 + seed(i, 3306) * 0.3)
    m4.compose(
      pos.set(x, y - 0.5, z),
      q.setFromAxisAngle(up, seed(i, 3307) * PI * 2),
      scl.set(w, h, w),
    )
    const k = 0.72 + seed(i, 3308) * 0.45
    pines.push([m4.clone(), col.setRGB(k, k * (0.96 + seed(i, 3309) * 0.1), k).clone()])
  }
  plantChunks(scene, pines.map(([m, c], i) => [m, c, i % 2]), meshes)

  // ---- Grass tufts: crossed cards with blades painted on, on both verges. ----
  const bladeTex = canvasTex(128, 128, (g, w, h) => {
    for (let i = 0; i < 46; i++) {
      const x = 8 + Math.random() * (w - 16),
        top = 10 + Math.random() * 60,
        lean = (Math.random() - 0.5) * 34
      const v = 150 + Math.random() * 90
      g.strokeStyle = `rgb(${v * 0.8 | 0},${v | 0},${v * 0.55 | 0})`
      g.lineWidth = 2 + Math.random() * 2.5
      g.beginPath()
      g.moveTo(x, h)
      g.quadraticCurveTo(x + lean * 0.3, (h + top) / 2, x + lean, top)
      g.stroke()
    }
  })
  const tuftGeo = mergeGeometries([
    new T.PlaneGeometry(1, 1).translate(0, 0.5, 0),
    new T.PlaneGeometry(1, 1).translate(0, 0.5, 0).rotateY(PI / 2),
  ])
  const tuftMat = new T.MeshLambertMaterial({ map: bladeTex, alphaTest: 0.45, side: T.DoubleSide })
  addSway(tuftMat, 0.16, 1, false)
  const tufts = []
  for (let i = 0; i < 9000 && tufts.length < 6500; i++) {
    const t = 30 + seed(i, 4401) * (length - 30),
      side = i % 2 ? 1 : -1
    const off = width(t) + 0.7 + seed(i, 4402) ** 1.3 * 16
    const x = gate(t) + (seed(i, 4403) - 0.5) * 2,
      z = bend(t) + side * off
    let y = off < width(t) + 4 ? 0.02 : ground(x, z)
    if (y < -0.3 || !clearOf(x, z)) continue
    const s = 0.6 + seed(i, 4404) * 0.8
    m4.compose(pos.set(x, max(y, 0.02) - 0.05, z), q.setFromAxisAngle(up, seed(i, 4405) * PI), scl.set(s * 1.3, s, s * 1.3))
    const k = 0.75 + seed(i, 4406) * 0.4
    tufts.push([m4.clone(), col.setRGB(k * 0.78, k * 0.92, k * 0.5).clone()])
  }
  const tuftMesh = instanced(tuftGeo, tuftMat, tufts)

  // ---- White wooden fences: posts and two rails, in a few stretches. ----
  const box = painted(new T.BoxGeometry(1, 1, 1), 0xffffff)
  const fence = []
  const white = new T.Color(0xeeeae0)
  for (const [a, b, side] of [
    [70, 150, 1],
    [190, 260, -1],
    [300, 380, 1],
    [430, 520, -1],
    [560, 620, 1],
  ]) {
    for (let t = a; t < b; t += 2.6) {
      const z0 = bend(t) + side * (width(t) + 5.2),
        z1 = bend(t + 2.6) + side * (width(t + 2.6) + 5.2)
      const x0 = gate(t),
        x1 = gate(t + 2.6)
      const y0 = max(0.02, ground(x0, z0)),
        y1 = max(0.02, ground(x1, z1))
      if (abs(y1 - y0) > 1.2 || !clearOf(x0, z0, 1) || !clearOf(x1, z1, 1)) continue
      fence.push([m4.compose(pos.set(x0, y0 + 0.55, z0), q.identity(), scl.set(0.12, 1.2, 0.12)).clone(), white])
      const yaw = Math.atan2(-(z1 - z0), x1 - x0)
      const len = Math.hypot(x1 - x0, z1 - z0)
      const pitch = Math.atan2(y1 - y0, len)
      q.setFromEuler(new T.Euler(0, yaw, pitch, 'YXZ'))
      for (const hgt of [0.55, 1.0])
        fence.push([
          m4.compose(pos.set((x0 + x1) / 2, (y0 + y1) / 2 + hgt, (z0 + z1) / 2), q, scl.set(len + 0.1, 0.12, 0.05)).clone(),
          white,
        ])
    }
  }
  instanced(box, lambert(), fence)

  // ---- Power line: wooden poles with a cross arm, three sagging wires. ----
  const poleGeo = mergeGeometries([
    painted(new T.CylinderGeometry(0.11, 0.15, 10, 6).translate(0, 5, 0), 0x5c4a39),
    painted(new T.BoxGeometry(0.12, 0.14, 2.4).translate(0, 9.3, 0), 0x4f4033),
  ])
  const poles = [],
    tops = []
  const brown = new T.Color(1, 1, 1)
  for (let t = 20; t <= length - 10; t += 38) {
    const side = -1
    const x = gate(t),
      z = bend(t) + side * (width(t) + 9.5)
    if (!clearOf(x, z, 2)) continue
    const y = max(0.02, ground(x, z))
    const yaw = atan(tangent(t))
    poles.push([m4.compose(pos.set(x, y - 0.3, z), q.setFromAxisAngle(up, yaw), scl.set(1, 1, 1)).clone(), brown])
    tops.push([x, y + 9.4, z, yaw])
  }
  instanced(poleGeo, lambert(), poles)
  const wire = []
  for (let i = 0; i + 1 < tops.length; i++) {
    const [ax, ay, az, aw] = tops[i],
      [bx, by, bz, bw] = tops[i + 1]
    for (const o of [-1.05, 0, 1.05]) {
      // Arm offsets run across the road direction.
      const pax = ax + Math.sin(aw) * o,
        paz = az + Math.cos(aw) * o
      const pbx = bx + Math.sin(bw) * o,
        pbz = bz + Math.cos(bw) * o
      const N = 10
      for (let k = 0; k < N; k++) {
        for (const f of [k / N, (k + 1) / N]) {
          const sag = 4 * f * (1 - f) * 1.3
          wire.push(pax + (pbx - pax) * f, ay + (by - ay) * f - sag, paz + (pbz - paz) * f)
        }
      }
    }
  }
  const wg = new T.BufferGeometry()
  wg.setAttribute('position', new T.Float32BufferAttribute(wire, 3))
  const wires = new T.LineSegments(wg, new T.LineBasicMaterial({ color: 0x1d1f21 }))
  scene.add(wires)

  // ---- Chevron signs on the outside of sharp bends. ----
  const chevTex = canvasTex(128, 128, (g, w, h) => {
    g.fillStyle = '#1b1b1b'
    g.fillRect(0, 0, w, h)
    g.fillStyle = '#f39a1e'
    g.fillRect(6, 6, w - 12, h - 12)
    g.fillStyle = '#111'
    g.beginPath()
    g.moveTo(34, 22)
    g.lineTo(64, 22)
    g.lineTo(98, 64)
    g.lineTo(64, 106)
    g.lineTo(34, 106)
    g.lineTo(68, 64)
    g.closePath()
    g.fill()
  })
  const boardMat = new T.MeshLambertMaterial({ map: chevTex, side: T.DoubleSide })
  const boards = [],
    posts = []
  const grey = new T.Color(0x9a9a96)
  for (let t = 60; t < length - 10; t += 9) {
    const c = curve(t)
    if (abs(c) < 0.075) continue
    const side = -sign(c) // the outside of the bend
    const x = gate(t),
      z = bend(t) + side * (width(t) + 1.1)
    if (!clearOf(x, z)) continue
    const y = max(0.15, ground(x, z))
    const yaw = atan(tangent(t))
    // The board faces the road; its arrow points the way westbound traffic turns.
    const face = side > 0 ? PI : 0
    q.setFromAxisAngle(up, yaw + face)
    // Flip the arrow when the board faces the other way so it still points west.
    const flip = side > 0 ? 1 : -1
    boards.push([m4.compose(pos.set(x, y + 1.45, z), q, scl.set(0.95 * flip, 0.95, 1)).clone(), null])
    posts.push([m4.compose(pos.set(x, y + 0.5, z), q, scl.set(0.07, 1.4, 0.07)).clone(), grey])
  }
  instanced(new T.PlaneGeometry(1, 1), boardMat, boards)
  instanced(box, lambert(), posts)

  // Classic quality draws half the grass (the list is in random order, so it thins evenly).
  // Grass tufts: 0 none (phones), 1 half, 2 all (also accepts true/false as before).
  const setDetail = (level) => {
    level = level === true ? 2 : level === false ? 1 : level
    tuftMesh.count = level >= 2 ? tufts.length : level === 1 ? tufts.length >> 1 : 0
    tuftMesh.visible = level > 0
  }
  return { meshes, wires, setDetail, houses, counts: { pines: pines.length, tufts: tufts.length, fence: fence.length, poles: poles.length, chevrons: boards.length } }
}
