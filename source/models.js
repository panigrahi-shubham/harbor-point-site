// The user's Blender models (assets/*.glb): a sedan, a pickup truck and two pines.
// A small synchronous GLB reader turns them into BufferGeometry with the baked AO in the
// vertex colours, so the rest of the game keeps building meshes the way it always has.
// Every vehicle faces +x here (the files face +Z), with its wheels resting on y = 0.
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { TRUCK, CAR, PINES } from './assets/models.data.js'

const { PI } = Math

function bytes(b64) {
  const s = atob(b64),
    u = new Uint8Array(s.length)
  for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i)
  return u
}

const SIZE_OF = { 5120: 1, 5121: 1, 5122: 2, 5123: 2, 5125: 4, 5126: 4 }
const COUNT = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 }

// Returns the scene's nodes: { name, t: [x, y, z], prims: [{ mat, geo }] }.
// mat: { name, color: [r, g, b] linear, metal, rough }. geo has position, normal, ao and an index.
export function parseGLB(u8) {
  const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength)
  if (dv.getUint32(0, true) !== 0x46546c67) throw new Error('Not a GLB file')
  const jsonLen = dv.getUint32(12, true)
  const json = JSON.parse(new TextDecoder().decode(u8.subarray(20, 20 + jsonLen)))
  const binStart = 20 + jsonLen + 8
  function read(i) {
    const a = json.accessors[i],
      v = json.bufferViews[a.bufferView],
      n = COUNT[a.type],
      size = SIZE_OF[a.componentType],
      stride = v.byteStride || n * size,
      base = binStart + (v.byteOffset || 0) + (a.byteOffset || 0),
      out = new Float32Array(a.count * n)
    for (let k = 0; k < a.count; k++)
      for (let j = 0; j < n; j++) {
        const o = base + k * stride + j * size
        let x
        switch (a.componentType) {
          case 5126: x = dv.getFloat32(o, true); break
          case 5125: x = dv.getUint32(o, true); break
          case 5123: x = dv.getUint16(o, true); if (a.normalized) x /= 65535; break
          case 5121: x = dv.getUint8(o); if (a.normalized) x /= 255; break
          case 5122: x = dv.getInt16(o, true); if (a.normalized) x = Math.max(x / 32767, -1); break
          default: x = dv.getInt8(o); if (a.normalized) x = Math.max(x / 127, -1)
        }
        out[k * n + j] = x
      }
    return { data: out, n }
  }
  const mats = (json.materials || []).map((m) => {
    const p = m.pbrMetallicRoughness || {}
    const c = p.baseColorFactor || [1, 1, 1, 1]
    return { name: m.name, color: c.slice(0, 3), metal: p.metallicFactor ?? 1, rough: p.roughnessFactor ?? 1 }
  })
  return json.nodes
    .filter((nd) => nd.mesh != null)
    .map((nd) => ({
      name: nd.name,
      t: nd.translation || [0, 0, 0],
      prims: json.meshes[nd.mesh].primitives.map((p) => {
        const g = new T.BufferGeometry()
        const pos = read(p.attributes.POSITION)
        g.setAttribute('position', new T.BufferAttribute(pos.data, 3))
        if (p.attributes.NORMAL != null) g.setAttribute('normal', new T.BufferAttribute(read(p.attributes.NORMAL).data, 3))
        if (p.attributes.COLOR_0 != null) {
          const c = read(p.attributes.COLOR_0),
            rgb = new Float32Array(pos.data.length)
          for (let k = 0; k < rgb.length / 3; k++) for (let j = 0; j < 3; j++) rgb[k * 3 + j] = c.data[k * c.n + j]
          g.setAttribute('ao', new T.BufferAttribute(rgb, 3))
        }
        if (p.indices != null) g.setIndex(Array.from(read(p.indices).data))
        if (!g.attributes.normal) g.computeVertexNormals()
        return { mat: mats[p.material] || { name: 'Default', color: [1, 1, 1], metal: 0, rough: 1 }, geo: g }
      }),
    }))
}

const FILES = { car: CAR, truck: TRUCK }
const parsed = new Map()
function nodesOf(kind) {
  if (!parsed.has(kind)) parsed.set(kind, parseGLB(bytes(kind === 'pines' ? PINES : FILES[kind])))
  return parsed.get(kind)
}

// Sizes the rest of the game needs: physics boxes, wheel spheres, light positions, roof height.
// Vehicle frame: +x forward, +z to the right, y up from the ground.
export const KINDS = {
  car: {
    shift: 0, lift: 0.02, mass: 1100,
    boxes: [[2.12, 0.3, 0.9, 0, 0.62], [1.05, 0.27, 0.78, -0.2, 1.15]],
    wheel: 0.36, axle: [1.35, 0.8],
    head: [2.12, 0.88, 0.62], tail: [-2.15, 0.9, 0.66],
    roof: 1.56, barX: -0.25, stripe: [2.6, 0.2, 1.88, 0.05, 0.72],
  },
  truck: {
    // The pickup's wheels sit at +1.75 and -1.55 in the file; shift so the wheelbase is centred.
    shift: -0.1, lift: 0.02, mass: 1600,
    boxes: [[2.62, 0.36, 1.0, 0.05, 0.92], [0.95, 0.36, 0.92, 0.55, 1.78]],
    wheel: 0.44, axle: [1.65, 0.92],
    head: [2.68, 0.9, 0.66], tail: [-2.6, 1.32, 0.9],
    roof: 2.24, barX: 0.55, stripe: [3.1, 0.24, 2.04, 0.1, 1.05],
  },
}
export const kindOf = (obj) => obj?.userData?.kind || 'car'

// How glossy each material's clear coat is (the car material's 'shine' attribute).
const SHINE = { Paint: 1, Glass: 1, Chrome: 0.75, Head: 0.6, Tail: 0.6, Dark: 0.12, Rubber: 0 }
const LIGHT = { Head: [1.1, 1.06, 0.95], Tail: [0.55, 0.04, 0.02] }

function linear(hex) {
  const c = new T.Color(hex)
  return [c.r, c.g, c.b]
}
// Colour = material colour (or the paint) times the baked AO, softened a little.
function dress(g, mat, paint) {
  const ao = g.attributes.ao.array,
    n = g.attributes.position.count,
    base = mat.name === 'Paint' ? paint : LIGHT[mat.name] || mat.color,
    rgb = new Float32Array(n * 3)
  for (let i = 0; i < n * 3; i++) rgb[i] = base[i % 3] * (0.18 + 0.82 * ao[i])
  const out = new T.BufferGeometry()
  out.setAttribute('position', g.attributes.position)
  out.setAttribute('normal', g.attributes.normal)
  out.setAttribute('color', new T.BufferAttribute(rgb, 3))
  out.setAttribute('shine', new T.BufferAttribute(new Float32Array(n).fill(SHINE[mat.name] ?? 0.3), 1))
  out.setIndex(g.index)
  return out
}
function place(g, kind, t = [0, 0, 0]) {
  const k = KINDS[kind]
  return g.translate(t[0], t[1], t[2]).rotateY(PI / 2).translate(k.shift, k.lift, 0)
}

const bodyCache = new Map(),
  wheelCache = new Map(),
  fullCache = new Map()
// The body alone, in one paint.
export function bodyGeometry(paint, kind = 'car') {
  const key = kind + paint
  if (!bodyCache.has(key)) {
    const node = nodesOf(kind).find((n) => !/wheel/i.test(n.name)),
      p = linear(paint)
    bodyCache.set(key, place(mergeGeometries(node.prims.map((q) => dress(q.geo, q.mat, p))), kind, node.t))
  }
  return bodyCache.get(key)
}
// The four detailed wheels, each centred on its hub with the axle along z (spin with rotation.z).
export function wheelParts(kind = 'car') {
  if (!wheelCache.has(kind)) {
    const list = nodesOf(kind)
      .filter((n) => /wheel/i.test(n.name))
      .map((n) => {
        const g = mergeGeometries(n.prims.map((q) => dress(q.geo, q.mat, [1, 1, 1]))).rotateY(PI / 2)
        const k = KINDS[kind]
        return { name: n.name, geo: g, at: new T.Vector3(n.t[2] + k.shift, n.t[1] + k.lift, -n.t[0]), front: n.t[2] > 0 }
      })
    wheelCache.set(kind, list)
  }
  return wheelCache.get(kind)
}
// A cheap wheel for distant cars: a tyre and a hub, a few dozen triangles.
function lowWheel(r, w, at) {
  const parts = []
  for (const [rad, wid, hex, shine] of [
    [r, w, 0x101113, 0],
    [r * 0.6, w + 0.02, 0x8d9094, 0.7],
  ]) {
    const g = new T.CylinderGeometry(rad, rad, wid, 12).rotateX(PI / 2).translate(at.x, at.y, at.z)
    const n = g.attributes.position.count,
      c = linear(hex)
    g.setAttribute('color', new T.BufferAttribute(new Float32Array(n * 3).map((_, i) => c[i % 3]), 3))
    g.setAttribute('shine', new T.BufferAttribute(new Float32Array(n).fill(shine), 1))
    g.deleteAttribute('uv')
    parts.push(g)
  }
  return mergeGeometries(parts)
}
// Body and simple wheels in one geometry: what every car uses unless it is close to the camera.
export function vehicleGeometry(paint, kind = 'car') {
  const key = kind + paint
  if (!fullCache.has(key)) {
    const body = bodyGeometry(paint, kind).clone()
    body.deleteAttribute('uv')
    const k = KINDS[kind],
      wheels = wheelParts(kind).map((w) => lowWheel(k.wheel - 0.01, kind === 'truck' ? 0.3 : 0.24, w.at))
    fullCache.set(key, mergeGeometries([body, ...wheels]))
  }
  return fullCache.get(key)
}

// ---------- Close-up detail: real wheels that turn and steer ----------
// Cars within `near` metres of the camera swap to the body-only geometry and get four
// child wheel meshes; the rest stay a single draw call each.
export function createWheels({ near = 55, cap = 14 } = {}) {
  const tmp = new T.Vector3(),
    nose = new T.Vector3()
  let timer = 0
  const detailed = new Set()
  function on(c) {
    const o = c.obj,
      kind = kindOf(o)
    o.geometry = bodyGeometry(o.userData.paint, kind)
    const ws = wheelParts(kind).map((w) => {
      const pivot = new T.Group(),
        m = new T.Mesh(w.geo, o.material)
      pivot.position.copy(w.at)
      pivot.add(m)
      pivot.userData.front = w.front
      o.add(pivot)
      return pivot
    })
    o.userData.wheels = ws
    o.userData.spin = 0
    o.userData.last = o.position.clone()
    detailed.add(c)
  }
  function off(c) {
    const o = c.obj
    for (const w of o.userData.wheels || []) o.remove(w)
    o.userData.wheels = null
    o.geometry = vehicleGeometry(o.userData.paint, kindOf(o))
    detailed.delete(c)
  }
  // Repaint a car (respray, liveries): keeps the detail level it has now.
  function paint(c, hex) {
    const o = c.obj
    o.userData.paint = hex
    o.geometry = o.userData.wheels ? bodyGeometry(hex, kindOf(o)) : vehicleGeometry(hex, kindOf(o))
  }
  // steer(c) gives the front wheel angle in radians (positive turns right) or 0.
  function tick(cars, cam, dt, steer = () => 0) {
    timer -= dt
    if (timer <= 0) {
      timer = 0.3
      const want = cars
        .filter((c) => !c.bike && c.obj.parent && c.obj.userData.paint != null)
        .map((c) => [c, c.obj.position.distanceToSquared(cam.position)])
        .filter(([, d]) => d < near * near)
        .sort((a, b) => a[1] - b[1])
        .slice(0, cap)
        .map(([c]) => c)
      const keep = new Set(want)
      for (const c of [...detailed]) if (!keep.has(c) || !c.obj.parent) off(c)
      for (const c of want) if (!detailed.has(c)) on(c)
    }
    for (const c of detailed) {
      const o = c.obj,
        u = o.userData,
        r = KINDS[kindOf(o)].wheel
      // Distance moved along the car's nose since the last frame turns the wheels.
      tmp.subVectors(o.position, u.last)
      u.last.copy(o.position)
      const fwd = tmp.dot(nose.setFromMatrixColumn(o.matrixWorld, 0))
      if (Math.abs(fwd) < 5) u.spin -= fwd / r
      const s = steer(c)
      for (const w of u.wheels) {
        const m = w.children[0]
        m.rotation.z = u.spin
        if (m.material !== o.material) m.material = o.material
        w.rotation.y = w.userData.front ? -s : 0
      }
    }
  }
  // v14: graphics presets change how close and how many cars get real wheels.
  function set([n, c]) {
    near = n
    cap = c
    timer = 0
  }
  return { tick, paint, on, off, detailed, set }
}

// ---------- Pines ----------
// Each pine normalised to 1 m tall, base at y = 0, a little slimmer than the file so the
// forest keeps its old footprint along the roads.
let pineList = null
export function pineGeometries() {
  if (!pineList)
    pineList = nodesOf('pines').map((n) => {
      const g = mergeGeometries(n.prims.map((q) => q.geo.clone()))
      g.computeBoundingBox()
      const b = g.boundingBox,
        h = b.max.y - b.min.y
      g.translate(0, -b.min.y, 0).scale(0.82 / h, 1 / h, 0.82 / h)
      const ao = g.attributes.ao
      g.setAttribute('color', new T.BufferAttribute(ao.array.slice(), 3))
      g.deleteAttribute('ao')
      return g
    })
  return pineList
}
