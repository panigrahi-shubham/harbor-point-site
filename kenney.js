// v16: Kenney's CC0 models (www.kenney.nl), packed by pack-kenney.mjs into assets/kenney.data.js.
// Turns the packed data into Three.js geometry, skinned characters and animation samplers,
// synchronously, so the world and its people can be built the way they always were.
import * as T from 'three'
import { KENNEY } from './assets/kenney.data.js'

function bytes(b64) {
  const s = atob(b64),
    u = new Uint8Array(s.length)
  for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i)
  return u
}
const view = (b64, Type) => {
  const u = bytes(b64)
  return new Type(u.buffer, 0, u.byteLength / Type.BYTES_PER_ELEMENT)
}

// Packed mesh -> BufferGeometry (position, normal, uv, index; skinIndex/skinWeight for characters).
function geometry(rec) {
  const P = view(rec.pos, Int16Array),
    N = view(rec.nrm, Int8Array),
    U = view(rec.uv, Uint16Array),
    n = rec.n
  const pos = new Float32Array(n * 3),
    nrm = new Float32Array(n * 3),
    uv = new Float32Array(n * 2)
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < 3; j++) {
      pos[i * 3 + j] = rec.min[j] + ((P[i * 3 + j] + 32768) / 65535) * (rec.max[j] - rec.min[j])
      nrm[i * 3 + j] = N[i * 4 + j] / 127
    }
    uv[i * 2] = U[i * 2] / 65535
    uv[i * 2 + 1] = U[i * 2 + 1] / 65535
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.BufferAttribute(pos, 3))
  g.setAttribute('normal', new T.BufferAttribute(nrm, 3))
  g.setAttribute('uv', new T.BufferAttribute(uv, 2))
  g.setIndex(new T.BufferAttribute(rec.big ? view(rec.idx, Uint32Array) : view(rec.idx, Uint16Array), 1))
  if (rec.sj) {
    g.setAttribute('skinIndex', new T.BufferAttribute(new Uint16Array(view(rec.sj, Uint8Array)), 4))
    g.setAttribute('skinWeight', new T.BufferAttribute(new Uint8Array(view(rec.sw, Uint8Array)), 4, true))
  }
  g.computeBoundingSphere()
  g.computeBoundingBox()
  return g
}

const cache = new Map()
// A static model by kit and name ('industrial', 'building-a'). Its base sits on y = 0; Kenney units
// (a road tile is 1 x 1), so the caller scales it.
export function model(kit, name) {
  const key = kit + '/' + name
  if (!cache.has(key)) {
    const rec = KENNEY[kit][name]
    if (!rec) throw new Error('No Kenney model ' + key)
    cache.set(key, geometry(rec))
  }
  return cache.get(key)
}
export const modelNames = (kit) => Object.keys(KENNEY[kit])

function imageTexture(b64) {
  const img = new Image()
  const t = new T.Texture(img)
  img.onload = () => (t.needsUpdate = true)
  img.src = 'data:image/png;base64,' + b64
  t.colorSpace = T.SRGBColorSpace
  t.flipY = false
  return t
}
// The kits' colour atlases. Kenney's palette swatches are small, so no mipmap blur across them.
const atlases = new Map()
export function atlas(kit, variant = 0) {
  const key = kit + variant
  if (!atlases.has(key)) {
    const src = kit === 'roads' ? KENNEY.textures.roads : kit === 'forest' ? KENNEY.textures.forest : KENNEY.textures.industrial[variant]
    const t = imageTexture(src)
    t.minFilter = T.LinearFilter
    t.generateMipmaps = false
    atlases.set(key, t)
  }
  return atlases.get(key)
}

// ---------- Characters ----------
const bodies = new Map()
function bodyData(name) {
  if (!bodies.has(name)) {
    const rec = KENNEY.characters[name]
    const geo = geometry(rec)
    const ibm = view(rec.ibm, Float32Array)
    const inverses = rec.joints.map((_, i) => new T.Matrix4().fromArray(ibm, i * 16))
    bodies.set(name, { rec, geo, inverses })
  }
  return bodies.get(name)
}
// A new skinned character: { root, mesh, bones: Map(name -> Bone) }. Geometry is shared.
export function character(name, material) {
  const { rec, geo, inverses } = bodyData(name)
  const jointSet = new Set(rec.joints)
  const objs = rec.nodes.map(([nm, , t, r, s], i) => {
    const o = i === rec.mesh ? new T.SkinnedMesh(geo, material) : jointSet.has(i) ? new T.Bone() : new T.Object3D()
    o.name = nm
    o.position.fromArray(t)
    o.quaternion.fromArray(r)
    o.scale.fromArray(s)
    return o
  })
  const root = new T.Group()
  rec.nodes.forEach(([, parent], i) => (parent < 0 ? root : objs[parent]).add(objs[i]))
  root.updateMatrixWorld(true)
  const mesh = objs[rec.mesh]
  const bones = rec.joints.map((j) => objs[j])
  mesh.bind(new T.Skeleton(bones, inverses), mesh.matrixWorld)
  // Bounds from the bind pose, padded for limbs that swing out; never recomputed per frame.
  mesh.frustumCulled = false
  return { root, mesh, bones: new Map(bones.map((b) => [b.name, b])) }
}
export const characterNames = () => Object.keys(KENNEY.characters)

// ---------- Animations ----------
// Each clip: { name, duration, step, tracks: Map(bone -> { t: Float32Array, q: Float32Array }), hips }
const clips = new Map()
export function clip(name) {
  if (!clips.has(name)) {
    const c = KENNEY.animations[name]
    const times = c.times.map((a) => Float32Array.from(a))
    const tracks = new Map()
    for (const [bone, [ti, q]] of Object.entries(c.rot)) {
      const raw = view(q, Int16Array),
        f = new Float32Array(raw.length)
      for (let i = 0; i < raw.length; i += 4) {
        const x = raw[i] / 32767,
          y = raw[i + 1] / 32767,
          z = raw[i + 2] / 32767,
          w = raw[i + 3] / 32767,
          l = Math.hypot(x, y, z, w) || 1
        f[i] = x / l
        f[i + 1] = y / l
        f[i + 2] = z / l
        f[i + 3] = w / l
      }
      tracks.set(bone, { t: times[ti], q: f })
    }
    let hips = null
    if (c.hips) hips = { t: times[c.hips[0]], p: view(c.hips[1], Float32Array) }
    let duration = 0
    for (const t of times) duration = Math.max(duration, t[t.length - 1])
    clips.set(name, { name, duration, step: c.step, tracks, hips })
  }
  return clips.get(name)
}
export const clipNames = () => Object.keys(KENNEY.animations)

const qa = new T.Quaternion(),
  qb = new T.Quaternion()
// Sample a track at time t into out (Quaternion or Vector3 via size 4/3).
function keyAt(times, t) {
  if (t <= times[0]) return [0, 0, 0]
  const last = times.length - 1
  if (t >= times[last]) return [last, last, 0]
  let i = 0
  while (times[i + 1] < t) i++
  return [i, i + 1, (t - times[i]) / (times[i + 1] - times[i])]
}
export function sampleRotation(track, t, out, step = false) {
  const [i, j, k] = keyAt(track.t, t)
  qa.fromArray(track.q, i * 4)
  if (step || i === j) return out.copy(qa)
  qb.fromArray(track.q, j * 4)
  return out.copy(qa).slerp(qb, k)
}
export function samplePosition(track, t, out) {
  const [i, j, k] = keyAt(track.t, t)
  const p = track.p
  return out.set(
    p[i * 3] + (p[j * 3] - p[i * 3]) * k,
    p[i * 3 + 1] + (p[j * 3 + 1] - p[i * 3 + 1]) * k,
    p[i * 3 + 2] + (p[j * 3 + 2] - p[i * 3 + 2]) * k,
  )
}

export const faceMask = (kind) => KENNEY.textures.face[kind]
