// v16: packs the Kenney models in assets/kenney/src into assets/kenney.data.js in a compact form
// the game can turn into meshes synchronously (no GLTFLoader, no async decode):
//  - static models: node transforms baked in, positions int16, normals int8, uvs uint16, indices uint16
//  - characters: the same plus the node tree, joints, inverse bind matrices, skin joints/weights
//  - animations: rotation keys (int16 quaternions) for every bone, translation keys for Hips only
// Run after changing anything in assets/kenney/src: node pack-kenney.mjs
import fs from 'node:fs'
import * as T from 'three'

const SRC = 'assets/kenney/src/'
const SIZE = { 5120: 1, 5121: 1, 5122: 2, 5123: 2, 5125: 4, 5126: 4 }
const COUNT = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 }

function readGLB(file) {
  let buf, json, bin
  if (file.endsWith('.gltf')) {
    // v17: KayKit ships .gltf + one external .bin.
    json = JSON.parse(fs.readFileSync(file, 'utf8'))
    buf = fs.readFileSync(file.replace(/[^/]+$/, '') + json.buffers[0].uri)
    bin = 0
  } else {
    buf = fs.readFileSync(file)
    const jsonLen = buf.readUInt32LE(12)
    json = JSON.parse(buf.subarray(20, 20 + jsonLen).toString())
    bin = 20 + jsonLen + 8
  }
  const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength)
  json.read = (i) => {
    const a = json.accessors[i],
      v = json.bufferViews[a.bufferView],
      n = COUNT[a.type],
      size = SIZE[a.componentType],
      stride = v.byteStride || n * size,
      base = bin + (v.byteOffset || 0) + (a.byteOffset || 0),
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
    return out
  }
  return json
}
const localMatrix = (nd) =>
  nd.matrix
    ? new T.Matrix4().fromArray(nd.matrix)
    : new T.Matrix4().compose(
        new T.Vector3(...(nd.translation || [0, 0, 0])),
        new T.Quaternion(...(nd.rotation || [0, 0, 0, 1])),
        new T.Vector3(...(nd.scale || [1, 1, 1])),
      )
const b64 = (typed) => Buffer.from(typed.buffer, typed.byteOffset, typed.byteLength).toString('base64')

// Quantise one merged mesh and weld identical vertices. pos/nrm/uv are Float32Arrays, idx a plain
// array; skin (characters) is { sj, sw } Uint8Arrays with 4 entries per vertex.
function quantise(pos, nrm, uv, idx, extra = {}, skin = null) {
  const n0 = pos.length / 3
  const min = [1e9, 1e9, 1e9],
    max = [-1e9, -1e9, -1e9]
  for (let i = 0; i < n0; i++)
    for (let j = 0; j < 3; j++) {
      min[j] = Math.min(min[j], pos[i * 3 + j])
      max[j] = Math.max(max[j], pos[i * 3 + j])
    }
  const P = [],
    N = [],
    U = [],
    SJ = [],
    SW = [],
    seen = new Map(),
    remap = new Array(n0)
  for (let i = 0; i < n0; i++) {
    const p = [0, 1, 2].map((j) => Math.round(((pos[i * 3 + j] - min[j]) / (max[j] - min[j] || 1)) * 65535 - 32768))
    const q = [0, 1, 2].map((j) => Math.round(Math.max(-1, Math.min(1, nrm[i * 3 + j])) * 127))
    if (uv[i * 2] > 1.001) console.warn('uv out of range', uv[i * 2])
    const u = [0, 1].map((j) => Math.round(Math.max(0, Math.min(1, uv[i * 2 + j])) * 65535))
    const s = skin ? [...skin.sj.subarray(i * 4, i * 4 + 4), ...skin.sw.subarray(i * 4, i * 4 + 4)] : []
    const key = [...p, ...q, ...u, ...s].join()
    if (!seen.has(key)) {
      seen.set(key, P.length / 3)
      P.push(...p)
      N.push(...q, 0)
      U.push(...u)
      if (skin) {
        SJ.push(...s.slice(0, 4))
        SW.push(...s.slice(4))
      }
    }
    remap[i] = seen.get(key)
  }
  const n = P.length / 3
  const I = n > 65535 ? new Uint32Array(idx.map((x) => remap[x])) : new Uint16Array(idx.map((x) => remap[x]))
  const r = (a) => a.map((x) => +x.toFixed(5))
  const out = { n, min: r(min), max: r(max), pos: b64(new Int16Array(P)), nrm: b64(new Int8Array(N)), uv: b64(new Uint16Array(U)), idx: b64(I), big: n > 65535, ...extra }
  if (skin) {
    out.sj = b64(new Uint8Array(SJ))
    out.sw = b64(new Uint8Array(SW))
  }
  return out
}

// Static model: every mesh node, with its world transform, merged into one geometry.
function staticModel(file, uScale = 1) {
  const g = readGLB(file)
  const pos = [],
    nrm = [],
    uv = [],
    idx = []
  const visit = (i, parent) => {
    const nd = g.nodes[i],
      m = parent.clone().multiply(localMatrix(nd)),
      nm = new T.Matrix3().getNormalMatrix(m)
    if (nd.mesh != null)
      for (const p of g.meshes[nd.mesh].primitives) {
        const base = pos.length / 3
        const P = g.read(p.attributes.POSITION),
          N = g.read(p.attributes.NORMAL),
          U = p.attributes.TEXCOORD_0 != null ? g.read(p.attributes.TEXCOORD_0) : new Float32Array((P.length / 3) * 2)
        const v = new T.Vector3()
        for (let k = 0; k < P.length / 3; k++) {
          v.set(P[k * 3], P[k * 3 + 1], P[k * 3 + 2]).applyMatrix4(m)
          pos.push(v.x, v.y, v.z)
          v.set(N[k * 3], N[k * 3 + 1], N[k * 3 + 2]).applyMatrix3(nm).normalize()
          nrm.push(v.x, v.y, v.z)
          uv.push(U[k * 2] * uScale, U[k * 2 + 1])
        }
        for (const x of g.read(p.indices)) idx.push(base + x)
      }
    for (const c of nd.children || []) visit(c, m)
  }
  for (const r of g.scenes[g.scene || 0].nodes) visit(r, new T.Matrix4())
  return quantise(new Float32Array(pos), new Float32Array(nrm), new Float32Array(uv), idx)
}

// Character: node tree + skinned mesh.
function character(file) {
  const g = readGLB(file)
  const parent = new Array(g.nodes.length).fill(-1)
  g.nodes.forEach((nd, i) => (nd.children || []).forEach((c) => (parent[c] = i)))
  const skin = g.skins[0]
  const meshNode = g.nodes.findIndex((nd) => nd.mesh != null)
  const p = g.meshes[g.nodes[meshNode].mesh].primitives[0]
  const W = g.read(p.attributes.WEIGHTS_0),
    J = g.read(p.attributes.JOINTS_0)
  const n = W.length / 4
  const SJ = new Uint8Array(n * 4),
    SW = new Uint8Array(n * 4)
  for (let i = 0; i < n; i++) {
    const s = W[i * 4] + W[i * 4 + 1] + W[i * 4 + 2] + W[i * 4 + 3] || 1
    let left = 255
    for (let j = 0; j < 4; j++) {
      SJ[i * 4 + j] = J[i * 4 + j]
      const w = j === 3 ? left : Math.round((W[i * 4 + j] / s) * 255)
      SW[i * 4 + j] = Math.max(0, w)
      left -= SW[i * 4 + j]
    }
  }
  const nodes = g.nodes.map((nd, i) => [
    nd.name,
    parent[i],
    (nd.translation || [0, 0, 0]).map((x) => +x.toFixed(6)),
    (nd.rotation || [0, 0, 0, 1]).map((x) => +x.toFixed(7)),
    (nd.scale || [1, 1, 1]).map((x) => +x.toFixed(6)),
  ])
  return quantise(g.read(p.attributes.POSITION), g.read(p.attributes.NORMAL), g.read(p.attributes.TEXCOORD_0), Array.from(g.read(p.indices)), {
    nodes,
    mesh: meshNode,
    joints: skin.joints,
    ibm: b64(g.read(skin.inverseBindMatrices)),
  }, { sj: SJ, sw: SW })
}

// Animation: the clip that isn't Kenney's '0.Targeting Pose'.
function animation(file) {
  const g = readGLB(file)
  const a = g.animations.find((x) => !x.name.startsWith('0.'))
  const times = [],
    keyOf = new Map(),
    timeIndex = (t) => {
      const k = Array.from(t, (x) => x.toFixed(4)).join()
      if (!keyOf.has(k)) {
        keyOf.set(k, times.length)
        times.push(Array.from(t, (x) => +x.toFixed(4)))
      }
      return keyOf.get(k)
    }
  const rot = {},
    hips = {}
  for (const ch of a.channels) {
    const s = a.samplers[ch.sampler],
      name = g.nodes[ch.target.node].name,
      t = g.read(s.input),
      v = g.read(s.output)
    if (ch.target.path === 'rotation') {
      const q = new Int16Array(v.length)
      for (let i = 0; i < v.length; i++) q[i] = Math.round(v[i] * 32767)
      rot[name] = [timeIndex(t), b64(q)]
    } else if (ch.target.path === 'translation' && name === 'Hips') hips.t = [timeIndex(t), b64(new Float32Array(v))]
  }
  return { name: a.name, step: a.samplers[0].interpolation === 'STEP', times, rot, hips: hips.t }
}

const list = (dir) => fs.readdirSync(SRC + dir).filter((f) => f.endsWith('.glb')).sort()
const png = (f) => fs.readFileSync(SRC + f).toString('base64')
const out = {
  characters: Object.fromEntries(list('characters').map((f) => [f.replace('character-', '').replace('.glb', ''), character(SRC + 'characters/' + f)])),
  animations: Object.fromEntries(list('animations').map((f) => [f.replace('.glb', ''), animation(SRC + 'animations/' + f)])),
  industrial: Object.fromEntries(list('industrial').map((f) => [f.replace('.glb', ''), staticModel(SRC + 'industrial/' + f)])),
  // v17: KayKit Forest Nature Pack (Kay Lousberg, CC0): trees, bushes, rocks and grass.
  forest: Object.fromEntries(
    fs.readdirSync('assets/kaykit/src').filter((f) => f.endsWith('.gltf')).sort()
      .map((f) => [f.replace('_Color1.gltf', '').replace('_Singlesided', ''), staticModel('assets/kaykit/src/' + f, 8)]),
  ),
  roads: Object.fromEntries(list('roads').map((f) => [f.replace('.glb', ''), staticModel(SRC + 'roads/' + f)])),
  textures: {
    industrial: ['colormap', 'variation-a', 'variation-b', 'variation-c'].map((n) => png(`industrial/${n}.png`)),
    roads: png('roads/colormap.png'),
    forest: fs.readFileSync('assets/kaykit/forest.png').toString('base64'),
    face: { m: fs.readFileSync('assets/kenney/face-m.png').toString('base64'), f: fs.readFileSync('assets/kenney/face-f.png').toString('base64') },
  },
}
const text =
  '// Generated by pack-kenney.mjs from assets/kenney/src (Kenney, CC0). Do not edit.\nexport const KENNEY = ' + JSON.stringify(out) + '\n'
fs.writeFileSync('assets/kenney.data.js', text)
console.log('assets/kenney.data.js', (text.length / 1024).toFixed(0) + ' KB')
for (const [k, v] of Object.entries(out)) if (k !== 'textures') console.log(' ', k, (JSON.stringify(v).length / 1024).toFixed(0) + ' KB')
