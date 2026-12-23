// v18: Amberveld's animals: giraffes, elephants, zebras, lions and circling vultures.
// Each animal is one skinned mesh (one draw call) on a small skeleton of rigid parts, so legs,
// neck, head, ears, trunk and tail move on their joints. Walks are real gait cycles: every leg
// has its own phase, the stance foot sweeps back as fast as the body moves forward (so feet
// don't skate), and swinging legs fold at the knee. Giraffes pace (both legs on one side move
// together), the others walk in the usual four-beat order, and zebras gallop when they bolt.
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { isleGround, isleE, pondD, POND, ISLE, rng, shadowMaterial } from './savanna.js'

const { sin, cos, abs, max, min, hypot, atan2, floor, PI } = Math
const sat = (x) => max(0, min(1, x))
const smooth = (x) => sat(x) ** 2 * (3 - 2 * sat(x))
const wrap = (a) => ((((a + PI) % (2 * PI)) + 2 * PI) % (2 * PI)) - PI

// ---------- Coat textures (left 7/8 is the pattern; the right edge is plain white) ----------
const PAT = 0.875
function coat(kind) {
  const n = 256,
    c = document.createElement('canvas')
  c.width = c.height = n
  const g = c.getContext('2d'),
    img = g.createImageData(n, n),
    w = floor(n * PAT)
  const r = rng(kind.length * 31 + 7)
  let cells = []
  if (kind === 'giraffe') for (let i = 0; i < 70; i++) cells.push([r() * w, r() * n, 0.8 + r() * 0.3])
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      let R = 255,
        G = 255,
        B = 255
      const u = x / w,
        v = y / n
      if (x < w) {
        const grain = r() * 0.08
        if (kind === 'giraffe') {
          // Reticulated patches: dark orange-brown polygons in a net of cream lines.
          let d1 = 1e9,
            d2 = 1e9,
            tone = 1
          for (const [cx, cy, t] of cells)
            for (const ox of [-w, 0, w]) {
              const d = (x - cx - ox) ** 2 + (y - cy) ** 2
              if (d < d1) {
                d2 = d1
                d1 = d
                tone = t
              } else if (d < d2) d2 = d
            }
          const line = smooth((Math.sqrt(d2) - Math.sqrt(d1) - 2.2) / 2)
          const k = (1 - grain) * tone
          R = 238 + (165 - 238) * line * k
          G = 222 + (88 - 222) * line * k
          B = 178 + (38 - 178) * line * k
        } else if (kind === 'zebra') {
          // Stripes round the body (along v), wavy across it.
          const s = sin((v * 15 + 0.35 * sin(u * 12.6) + 0.15 * sin(u * 31 + v * 9)) * PI * 2)
          const k = smooth((s + 0.1) * 5)
          R = G = B = 245 - 225 * k
          R -= grain * 40
          G -= grain * 40
          B -= grain * 30
        } else if (kind === 'lion') {
          const k = 0.85 + 0.15 * sin(u * 40 + sin(v * 30)) * sin(v * 23) + grain
          R = 205 * k
          G = 158 * k
          B = 98 * k
        } else if (kind === 'elephant') {
          // Wrinkled grey hide.
          const k = 0.86 + 0.08 * sin(v * 140 + 3 * sin(u * 20)) * sin(u * 50) + grain - 0.04
          R = 158 * k
          G = 150 * k
          B = 142 * k
        } else if (kind === 'vulture') {
          const k = 0.8 + 0.2 * sin(v * 60) * sin(u * 9) + grain
          R = 92 * k
          G = 74 * k
          B = 58 * k
        }
      }
      const i = (y * n + x) * 4
      img.data[i] = R
      img.data[i + 1] = G
      img.data[i + 2] = B
      img.data[i + 3] = 255
    }
  g.putImageData(img, 0, 0)
  const t = new T.CanvasTexture(c)
  t.colorSpace = T.SRGBColorSpace
  t.anisotropy = 4
  return t
}

// ---------- Rig building ----------
// A bone list: [name, parent, position, rotation]. Parts are geometries made in their bone's own
// frame, then put into the bind pose and tied to that bone.
function makeBones(def) {
  const bones = {},
    list = []
  for (const [name, parent, p, r = [0, 0, 0]] of def) {
    const b = new T.Bone()
    b.name = name
    b.position.set(...p)
    b.rotation.set(...r)
    if (parent) bones[parent].add(b)
    bones[name] = b
    list.push(b)
  }
  list[0].updateMatrixWorld(true)
  return { bones, list }
}
const ell = (rx, ry, rz, w = 16, h = 12) => new T.SphereGeometry(1, w, h).rotateX(PI / 2).scale(rx, ry, rz)
// A limb hanging down from the joint (len, radius at the top, at the bottom).
const down = (len, r0, r1, s = 10) => new T.CylinderGeometry(r0, r1, len, s, 3).translate(0, -len / 2, 0)
// A limb rising from the joint.
const rise = (len, r0, r1, s = 10) => new T.CylinderGeometry(r1, r0, len, s, 4).translate(0, len / 2, 0)
function build(def, parts) {
  const { bones, list } = makeBones(def)
  const index = new Map(list.map((b, i) => [b.name, i]))
  const geos = []
  for (const p of parts) {
    let g = p.geo.index ? p.geo.toNonIndexed() : p.geo
    if (p.at) g.translate(...p.at)
    if (p.rot) g.rotateX(p.rot[0]).rotateY(p.rot[1] || 0).rotateZ(p.rot[2] || 0)
    if (p.at2) g.translate(...p.at2)
    g.applyMatrix4(bones[p.bone].matrixWorld)
    g.computeVertexNormals()
    const n = g.attributes.position.count
    const uv = g.attributes.uv,
      nrm = g.attributes.normal
    const col = new Float32Array(n * 3),
      si = new Uint16Array(n * 4),
      sw = new Float32Array(n * 4)
    const base = new T.Color(p.color ?? 0xffffff)
    const [v0, v1] = p.v || [0, 1]
    for (let i = 0; i < n; i++) {
      if (p.color === undefined || p.coat) uv.setXY(i, uv.getX(i) * PAT * (p.u || 1), v0 + uv.getY(i) * (v1 - v0))
      else uv.setXY(i, 0.95, 0.5)
      // Darker underneath: light from the sky.
      const k = (p.ao ?? 0.55) + (1 - (p.ao ?? 0.55)) * (0.5 + 0.5 * nrm.getY(i))
      col.set([base.r * k, base.g * k, base.b * k], i * 3)
      si[i * 4] = index.get(p.bone)
      sw[i * 4] = 1
    }
    g.setAttribute('color', new T.BufferAttribute(col, 3))
    g.setAttribute('skinIndex', new T.Uint16BufferAttribute(si, 4))
    g.setAttribute('skinWeight', new T.Float32BufferAttribute(sw, 4))
    geos.push(g)
  }
  const geo = mergeGeometries(geos)
  geos.forEach((g) => g.dispose())
  return geo
}

// ---------- Species ----------
// Each has its bones, its parts, and how it moves.
function legs(F, H) {
  // F/H: [x, y, z, upper, lower, r0, r1, r2, hoof, hoofColor]
  const def = [],
    parts = []
  for (const [tag, L, zig] of [
    ['F', F, 0],
    ['H', H, 1],
  ])
    for (const s of [-1, 1]) {
      const side = s < 0 ? 'L' : 'R'
      const [x, y, z, up, lo, r0, r1, r2, hoof, hc, thigh] = L
      const u = tag + side + 'u',
        l = tag + side + 'l'
      def.push([u, 'body', [s * x, y, z], [zig ? -0.16 : 0.02, 0, 0]], [l, u, [0, -up, 0], [zig ? 0.34 : -0.04, 0, 0]])
      parts.push({ bone: u, geo: down(up, r0, r1), v: [0.55, 0.8] })
      if (thigh) parts.push({ bone: u, geo: ell(thigh[0], thigh[1], thigh[2]), at: [0, -thigh[1] * 0.45, zig ? -0.02 : 0.02], v: [0.2, 0.6] })
      parts.push({ bone: l, geo: down(lo - hoof, r1, r2), v: [0.8, 1] })
      parts.push({ bone: l, geo: new T.CylinderGeometry(r2 * 1.05, r2 * 1.25, hoof, 10).translate(0, -lo + hoof / 2, 0), color: hc, ao: 0.7 })
      // The knee joint.
      parts.push({ bone: l, geo: new T.SphereGeometry(r1 * 1.08, 10, 8), v: [0.8, 0.85] })
    }
  return { def, parts }
}
const SPECIES = {
  giraffe() {
    const L = legs([0.28, -0.22, 0.78, 1.0, 1.25, 0.13, 0.07, 0.06, 0.12, 0x2b241f, [0.16, 0.36, 0.2]], [0.25, -0.32, -0.8, 0.96, 1.18, 0.15, 0.07, 0.06, 0.12, 0x2b241f, [0.18, 0.42, 0.24]])
    const def = [['root', null, [0, 0, 0]], ['body', 'root', [0, 2.48, 0]], ...L.def, ['neck', 'body', [0, 0.42, 0.92], [0.42, 0, 0]], ['head', 'neck', [0, 2.05, 0], [-0.42 + 0.55, 0, 0]], ['tail', 'body', [0, 0.22, -1.12], [3.42, 0, 0]], ['earL', 'head', [-0.11, 0.12, -0.02]], ['earR', 'head', [0.11, 0.12, -0.02]]]
    const dark = 0x3a2a1c
    const parts = [
      { bone: 'body', geo: ell(0.47, 0.6, 1.15, 20, 14), rot: [-0.2] },
      { bone: 'body', geo: ell(0.42, 0.5, 0.5), at: [0, 0.15, 0.62], v: [0.1, 0.5] },
      { bone: 'neck', geo: rise(2.1, 0.27, 0.12, 12), v: [0, 0.7] },
      { bone: 'neck', geo: new T.BoxGeometry(0.05, 1.95, 0.09), at: [0, 1.02, -0.15], color: dark, ao: 0.8 },
      { bone: 'head', geo: ell(0.12, 0.14, 0.24), at: [0, 0.04, 0.1], v: [0.3, 0.5] },
      { bone: 'head', geo: ell(0.085, 0.1, 0.16), at: [0, -0.02, 0.36], color: 0xc9a882 },
      { bone: 'head', geo: new T.SphereGeometry(0.028, 8, 6), at: [-0.105, 0.07, 0.16], color: 0x111111, ao: 1 },
      { bone: 'head', geo: new T.SphereGeometry(0.028, 8, 6), at: [0.105, 0.07, 0.16], color: 0x111111, ao: 1 },
      { bone: 'earL', geo: ell(0.03, 0.05, 0.1), rot: [0.3, 0.6], color: 0xd9c19a },
      { bone: 'earR', geo: ell(0.03, 0.05, 0.1), rot: [0.3, -0.6], color: 0xd9c19a },
      { bone: 'tail', geo: rise(0.95, 0.045, 0.02, 6), v: [0.5, 0.7] },
      { bone: 'tail', geo: ell(0.06, 0.1, 0.06), at: [0, 1.02, 0], rot: [PI / 2], color: 0x1c1712 },
      ...L.parts,
    ]
    // Ossicones: the knobbed horns.
    for (const s of [-1, 1]) {
      parts.push({ bone: 'head', geo: rise(0.16, 0.03, 0.025, 6), at: [s * 0.05, 0.13, 0.0], rot: [-0.25, 0, -s * 0.15], color: 0x9c7a52 })
      parts.push({ bone: 'head', geo: new T.SphereGeometry(0.038, 8, 6), at: [s * 0.075, 0.29, -0.04], color: 0x241a12 })
    }
    return {
      def,
      parts,
      coat: 'giraffe',
      walk: 1.25,
      run: 3.6,
      shy: 16,
      turn: 0.9,
      gait: { stride: 2.6, duty: 0.6, A: 0.32, K: 0.7, off: [0, 0.06, 0.5, 0.56], bob: 0.05, nod: 0.07 }, // LF RF LH RH -> pace
      gallop: { stride: 6, duty: 0.38, A: 0.55, K: 1.0, off: [0.55, 0.62, 0, 0.08], bob: 0.12, nod: 0.18 },
      graze: { neck: -0.25, head: -0.2 }, // browsing: neck up
      drink: { neck: 1.75, head: 0.4, splay: 0.32, low: 0.35 },
      scale: [0.9, 1.08],
    }
  },
  zebra() {
    const L = legs([0.15, -0.14, 0.52, 0.48, 0.56, 0.09, 0.05, 0.045, 0.08, 0x1c1c1c, [0.11, 0.2, 0.14]], [0.15, -0.16, -0.54, 0.48, 0.55, 0.1, 0.05, 0.045, 0.08, 0x1c1c1c, [0.13, 0.26, 0.17]])
    const def = [['root', null, [0, 0, 0]], ['body', 'root', [0, 1.13, 0]], ...L.def, ['neck', 'body', [0, 0.16, 0.64], [0.78, 0, 0]], ['head', 'neck', [0, 0.66, 0], [-0.78 + 1.0, 0, 0]], ['tail', 'body', [0, 0.18, -0.78], [3.3, 0, 0]], ['earL', 'head', [-0.06, 0.14, -0.02]], ['earR', 'head', [0.06, 0.14, -0.02]]]
    const parts = [
      { bone: 'body', geo: ell(0.29, 0.34, 0.76, 20, 14), rot: [-0.04] },
      { bone: 'neck', geo: rise(0.72, 0.19, 0.11, 12), v: [0, 0.45] },
      { bone: 'neck', geo: new T.BoxGeometry(0.05, 0.75, 0.1), at: [0, 0.38, -0.12], rot: [0.08], v: [0, 0.4], coat: true, u: 0.05 },
      { bone: 'head', geo: ell(0.1, 0.12, 0.2), at: [0, 0.02, 0.08], v: [0.2, 0.5] },
      { bone: 'head', geo: ell(0.075, 0.08, 0.15), at: [0, -0.04, 0.3], v: [0.5, 0.6] },
      { bone: 'head', geo: ell(0.07, 0.07, 0.06), at: [0, -0.05, 0.42], color: 0x161616 },
      { bone: 'head', geo: new T.SphereGeometry(0.02, 8, 6), at: [-0.085, 0.05, 0.12], color: 0x0a0a0a, ao: 1 },
      { bone: 'head', geo: new T.SphereGeometry(0.02, 8, 6), at: [0.085, 0.05, 0.12], color: 0x0a0a0a, ao: 1 },
      { bone: 'earL', geo: ell(0.03, 0.09, 0.045), rot: [-0.2, 0, 0.3], color: 0xe8e8e8 },
      { bone: 'earR', geo: ell(0.03, 0.09, 0.045), rot: [-0.2, 0, -0.3], color: 0xe8e8e8 },
      { bone: 'tail', geo: rise(0.5, 0.03, 0.02, 6), v: [0.3, 0.5] },
      { bone: 'tail', geo: ell(0.04, 0.12, 0.04), at: [0, 0.55, 0], rot: [PI / 2], color: 0x151515 },
      ...L.parts,
    ]
    return {
      def,
      parts,
      coat: 'zebra',
      walk: 1.3,
      run: 7.5,
      shy: 18,
      turn: 1.8,
      gait: { stride: 1.45, duty: 0.62, A: 0.34, K: 0.8, off: [0.25, 0.75, 0, 0.5], bob: 0.03, nod: 0.08 },
      gallop: { stride: 4.2, duty: 0.36, A: 0.6, K: 1.2, off: [0.52, 0.6, 0, 0.1], bob: 0.09, nod: 0.2 },
      graze: { neck: 1.05, head: 0.5 },
      drink: { neck: 1.2, head: 0.55, splay: 0.05, low: 0.06 },
      scale: [0.92, 1.06],
    }
  },
  elephant() {
    const L = legs([0.42, -0.5, 0.82, 0.76, 0.74, 0.29, 0.25, 0.27, 0.1, 0x8f877d], [0.42, -0.55, -0.85, 0.74, 0.7, 0.31, 0.25, 0.26, 0.1, 0x8f877d, [0.33, 0.42, 0.4]])
    const def = [
      ['root', null, [0, 0, 0]],
      ['body', 'root', [0, 2.0, 0]],
      ...L.def,
      ['head', 'body', [0, 0.42, 1.28], [0.1, 0, 0]],
      ['earL', 'head', [-0.38, 0.22, 0.12], [0, -0.25, 0]],
      ['earR', 'head', [0.38, 0.22, 0.12], [0, 0.25, 0]],
      ['trunk0', 'head', [0, -0.22, 0.72], [0.18, 0, 0]],
      ['trunk1', 'trunk0', [0, -0.5, 0], [0.12, 0, 0]],
      ['trunk2', 'trunk1', [0, -0.45, 0], [0.08, 0, 0]],
      ['tail', 'body', [0, 0.35, -1.42], [3.2, 0, 0]],
    ]
    const parts = [
      // Barrel, high shoulders, a sloping back.
      { bone: 'body', geo: ell(0.82, 0.9, 1.42, 22, 16), rot: [-0.06] },
      { bone: 'body', geo: ell(0.74, 0.72, 0.72), at: [0, 0.22, 0.72], v: [0.2, 0.5] },
      { bone: 'body', geo: ell(0.7, 0.7, 0.6), at: [0, 0.05, -0.8], v: [0.5, 0.8] },
      { bone: 'head', geo: ell(0.48, 0.58, 0.5, 18, 14), at: [0, 0.05, 0.3], v: [0, 0.5] },
      { bone: 'head', geo: ell(0.34, 0.36, 0.34), at: [0, -0.18, 0.6], v: [0.5, 0.8] },
      { bone: 'head', geo: new T.SphereGeometry(0.04, 8, 6), at: [-0.36, 0.06, 0.58], color: 0x161310, ao: 1 },
      { bone: 'head', geo: new T.SphereGeometry(0.04, 8, 6), at: [0.36, 0.06, 0.58], color: 0x161310, ao: 1 },
      // Big African ears: flat, hanging back along the shoulders.
      { bone: 'earL', geo: ell(0.06, 0.72, 0.6, 18, 10), at2: [-0.06, -0.25, -0.45], v: [0, 0.3] },
      { bone: 'earR', geo: ell(0.06, 0.72, 0.6, 18, 10), at2: [0.06, -0.25, -0.45], v: [0, 0.3] },
      { bone: 'trunk0', geo: down(0.52, 0.21, 0.16, 12), v: [0.6, 0.8] },
      { bone: 'trunk1', geo: down(0.47, 0.16, 0.11, 12), v: [0.6, 0.8] },
      { bone: 'trunk2', geo: down(0.48, 0.11, 0.065, 10), v: [0.6, 0.8] },
      { bone: 'trunk2', geo: new T.SphereGeometry(0.07, 8, 6), at: [0, -0.48, 0], color: 0x7a736c },
      { bone: 'tail', geo: rise(0.85, 0.05, 0.025, 6), v: [0.3, 0.4] },
      { bone: 'tail', geo: ell(0.04, 0.12, 0.04), at: [0, 0.9, 0], rot: [PI / 2], color: 0x2a2622 },
      ...L.parts,
    ]
    // Tusks: two curved pieces each.
    for (const s of [-1, 1]) {
      parts.push({ bone: 'head', geo: rise(0.42, 0.07, 0.055, 8), rot: [2.3, 0, s * 0.15], at2: [s * 0.22, -0.32, 0.72], color: 0xefe6cf, ao: 0.75 })
      parts.push({ bone: 'head', geo: rise(0.36, 0.055, 0.02, 8), rot: [1.45, 0, s * 0.2], at2: [s * 0.25, -0.6, 1.02], color: 0xefe6cf, ao: 0.75 })
    }
    return {
      def,
      parts,
      coat: 'elephant',
      walk: 1.15,
      run: 2.8,
      shy: 9,
      turn: 0.55,
      gait: { stride: 2.1, duty: 0.66, A: 0.24, K: 0.5, off: [0.25, 0.75, 0, 0.5], bob: 0.04, nod: 0.03 },
      gallop: { stride: 3.2, duty: 0.5, A: 0.34, K: 0.7, off: [0.25, 0.75, 0, 0.5], bob: 0.07, nod: 0.05 },
      graze: { neck: 0.12, head: 0.1 },
      drink: { neck: 0.25, head: 0.2, splay: 0, low: 0.05 },
      scale: [0.88, 1.08],
    }
  },
  lion() {
    const paw = 0xc79a62
    const L = legs([0.16, -0.12, 0.56, 0.37, 0.35, 0.1, 0.07, 0.06, 0.07, paw, [0.12, 0.2, 0.14]], [0.16, -0.14, -0.6, 0.37, 0.36, 0.11, 0.06, 0.055, 0.07, paw, [0.14, 0.24, 0.18]])
    const def = [['root', null, [0, 0, 0]], ['body', 'root', [0, 0.84, 0]], ...L.def, ['neck', 'body', [0, 0.12, 0.72], [0.65, 0, 0]], ['head', 'neck', [0, 0.32, 0], [-0.65 + 0.25, 0, 0]], ['tail', 'body', [0, 0.18, -0.84], [2.35, 0, 0]], ['tail2', 'tail', [0, 0.45, 0], [-0.5, 0, 0]], ['earL', 'head', [-0.13, 0.15, 0]], ['earR', 'head', [0.13, 0.15, 0]]]
    const mane = 0x6e4320
    const parts = [
      { bone: 'body', geo: ell(0.29, 0.33, 0.84, 20, 14), rot: [0.03] },
      { bone: 'body', geo: ell(0.3, 0.36, 0.42), at: [0, 0.06, 0.48], v: [0.1, 0.4] },
      { bone: 'neck', geo: rise(0.36, 0.24, 0.2, 12), v: [0, 0.3] },
      { bone: 'neck', geo: ell(0.36, 0.36, 0.3), at: [0, 0.22, -0.02], color: mane, ao: 0.5 },
      { bone: 'head', geo: ell(0.42, 0.44, 0.3, 16, 12), at: [0, -0.02, -0.05], color: mane, ao: 0.45 },
      { bone: 'head', geo: ell(0.19, 0.2, 0.22), at: [0, 0, 0.12], v: [0.2, 0.5] },
      { bone: 'head', geo: ell(0.12, 0.1, 0.13), at: [0, -0.08, 0.3], color: 0xd2ad7c },
      { bone: 'head', geo: ell(0.05, 0.035, 0.03), at: [0, -0.04, 0.42], color: 0x3a2620 },
      { bone: 'head', geo: new T.SphereGeometry(0.022, 8, 6), at: [-0.08, 0.06, 0.29], color: 0x2a1a08, ao: 1 },
      { bone: 'head', geo: new T.SphereGeometry(0.022, 8, 6), at: [0.08, 0.06, 0.29], color: 0x2a1a08, ao: 1 },
      { bone: 'earL', geo: ell(0.05, 0.05, 0.025), color: 0x8a6034 },
      { bone: 'earR', geo: ell(0.05, 0.05, 0.025), color: 0x8a6034 },
      { bone: 'tail', geo: rise(0.46, 0.035, 0.028, 6), v: [0.3, 0.4] },
      { bone: 'tail2', geo: rise(0.42, 0.028, 0.022, 6), v: [0.3, 0.4] },
      { bone: 'tail2', geo: ell(0.05, 0.1, 0.05), at: [0, 0.45, 0], rot: [PI / 2], color: 0x24160c },
      ...L.parts,
    ]
    return {
      def,
      parts,
      coat: 'lion',
      walk: 1.1,
      run: 6,
      shy: 0,
      turn: 1.4,
      gait: { stride: 1.15, duty: 0.62, A: 0.36, K: 0.85, off: [0.25, 0.75, 0, 0.5], bob: 0.025, nod: 0.05 },
      gallop: { stride: 3.6, duty: 0.36, A: 0.6, K: 1.2, off: [0.5, 0.58, 0, 0.1], bob: 0.08, nod: 0.1 },
      graze: { neck: 0, head: 0 },
      drink: { neck: 0.9, head: 0.4, splay: 0.12, low: 0.18 },
      scale: [0.95, 1.05],
    }
  },
  vulture() {
    const def = [['root', null, [0, 0, 0]], ['body', 'root', [0, 0, 0]], ['wingL', 'body', [-0.12, 0.05, 0.05]], ['wingR', 'body', [0.12, 0.05, 0.05]], ['tipL', 'wingL', [-0.85, 0, 0]], ['tipR', 'wingR', [0.85, 0, 0]], ['tail', 'body', [0, 0, -0.38]], ['head', 'body', [0, 0.05, 0.42]]]
    const parts = [
      { bone: 'body', geo: ell(0.16, 0.14, 0.42) },
      { bone: 'head', geo: ell(0.06, 0.06, 0.1), at: [0, 0.02, 0.05], color: 0xc9a0a0 },
      { bone: 'head', geo: ell(0.1, 0.06, 0.06), at: [0, -0.02, -0.04], color: 0xe9e0d0 },
      { bone: 'tail', geo: new T.BoxGeometry(0.34, 0.03, 0.3).translate(0, 0, -0.14) },
      { bone: 'wingL', geo: new T.BoxGeometry(0.88, 0.04, 0.56).translate(-0.44, 0, -0.02) },
      { bone: 'wingR', geo: new T.BoxGeometry(0.88, 0.04, 0.56).translate(0.44, 0, -0.02) },
      { bone: 'tipL', geo: new T.BoxGeometry(0.7, 0.03, 0.46).translate(-0.33, 0, -0.04), color: 0x2a211b },
      { bone: 'tipR', geo: new T.BoxGeometry(0.7, 0.03, 0.46).translate(0.33, 0, -0.04), color: 0x2a211b },
    ]
    return { def, parts, coat: 'vulture', scale: [0.9, 1.1] }
  },
}

// ---------- The herd ----------
// Where each kind spends its time, and how many there are (phone shows fewer).
const POP = [
  ['giraffe', 3, [70, -30], 60, 2],
  ['elephant', 3, [-100, 10], 55, 2],
  ['zebra', 8, [10, 70], 45, 5],
  ['lion', 2, [-120, -40], 25, 2],
]

export function buildWildlife({ scene, savanna, kopjeList }) {
  const r = rng(2718)
  const kinds = {}
  function kind(name) {
    if (kinds[name]) return kinds[name]
    const sp = SPECIES[name]()
    const geo = build(sp.def, sp.parts)
    geo.computeBoundingSphere()
    const mat = new T.MeshLambertMaterial({ map: coat(sp.coat), vertexColors: true })
    kinds[name] = { sp, geo, mat }
    return kinds[name]
  }
  function spawn(name, x, z, home, homeR) {
    const { sp, geo, mat } = kind(name)
    const { bones, list } = makeBones(sp.def)
    const mesh = new T.SkinnedMesh(geo, mat)
    mesh.frustumCulled = false
    mesh.add(list[0])
    mesh.bind(new T.Skeleton(list), new T.Matrix4())
    const s = sp.scale[0] + r() * (sp.scale[1] - sp.scale[0])
    mesh.scale.setScalar(s)
    scene.add(mesh)
    const bind = {}
    for (const b of list) bind[b.name] = b.rotation.clone()
    const bodyY = bones.body.position.y
    return {
      name,
      sp,
      mesh,
      b: bones,
      bind,
      bodyY,
      s,
      x,
      z,
      yaw: r() * PI * 2,
      v: 0,
      goal: 0,
      ph: r(),
      t: 2 + r() * 6,
      clock: r() * 100,
      state: 'idle',
      tx: x,
      tz: z,
      home: { x: home[0], z: home[1], r: homeR },
      thirst: r() * 120,
      g: 0, // grazing amount
      d: 0, // drinking amount
      lie: 0,
      look: 0,
      run: 0,
      hidden: false,
    }
  }
  const animals = []
  const okSpot = (x, z, pad = 0) => isleE(x, z) < 0.88 && pondD(x, z) > POND.r * 1.2 + pad && kopjeList.every((k) => hypot(x - k.x, z - k.z) > k.r + 3 + pad)
  for (const [name, n, [hx, hz], hr, lite] of POP) {
    const home = [ISLE.x + hx, ISLE.z + hz]
    for (let i = 0; i < n; i++) {
      let x = home[0],
        z = home[1]
      for (let k = 0; k < 40; k++) {
        x = home[0] + (r() * 2 - 1) * hr * 0.6
        z = home[1] + (r() * 2 - 1) * hr * 0.6
        if (okSpot(x, z)) break
      }
      const a = spawn(name, x, z, home, hr)
      a.lite = i < lite
      animals.push(a)
    }
  }
  // Lion one lies on the first kopje's top boulder; lion two walks round the second kopje.
  const lions = animals.filter((a) => a.name === 'lion')
  if (lions[0]) {
    const L = lions[0]
    L.seat = savanna.seat
    L.x = L.seat.x
    L.z = L.seat.z
    L.state = 'perch'
    L.lie = 1
    L.yaw = 2.2
  }
  if (lions[1]) {
    const k = kopjeList[1]
    lions[1].patrol = { x: k.x, z: k.z, r: k.r + 9 }
    lions[1].x = k.x + k.r + 9
    lions[1].z = k.z
  }
  // Vultures circling high over the kopjes.
  const birds = []
  for (let i = 0; i < 5; i++) {
    const { sp, geo, mat } = kind('vulture')
    const { bones, list } = makeBones(sp.def)
    const mesh = new T.SkinnedMesh(geo, mat)
    mesh.frustumCulled = false
    mesh.add(list[0])
    mesh.bind(new T.Skeleton(list), new T.Matrix4())
    mesh.scale.setScalar(1.3)
    scene.add(mesh)
    const k = kopjeList[i % 2]
    birds.push({ mesh, b: bones, c: { x: k.x + (r() - 0.5) * 30, z: k.z + (r() - 0.5) * 30 }, rad: 22 + r() * 25, h: 28 + r() * 20, a: r() * PI * 2, w: (0.18 + r() * 0.1) * (i % 2 ? 1 : -1), flap: r() * 10 })
  }
  // Soft shadows under the animals.
  const shadows = new T.InstancedMesh(new T.PlaneGeometry(2, 2).rotateX(-PI / 2), shadowMaterial(), animals.length)
  shadows.frustumCulled = false
  shadows.renderOrder = 1
  scene.add(shadows)

  let view = 240,
    lite = false
  function setDetail(name) {
    view = name === 'phone' ? 150 : name === 'balanced' ? 210 : 260
    lite = name === 'phone'
  }

  // A new place to walk to: somewhere in the home range, or the waterhole when thirsty.
  function wander(a) {
    if (a.thirst > 140 && a.name !== 'lion') {
      const ang = atan2(a.z - POND.z, a.x - POND.x) + (r() - 0.5) * 0.8
      a.tx = POND.x + cos(ang) * POND.r * 1.08
      a.tz = POND.z + sin(ang) * POND.r * 1.08
      a.state = 'todrink'
      a.goal = a.sp.walk
      return
    }
    for (let k = 0; k < 30; k++) {
      const x = a.home.x + (r() * 2 - 1) * a.home.r,
        z = a.home.z + (r() * 2 - 1) * a.home.r
      if (okSpot(x, z, 1)) {
        a.tx = x
        a.tz = z
        break
      }
    }
    a.state = 'walk'
    a.goal = a.sp.walk * (0.8 + r() * 0.4)
  }
  // Keep off the water, the rocks and the wall, and give herd mates some room.
  function avoid(a, dt) {
    if (a.state === 'perch') return
    const pd = pondD(a.x, a.z)
    const near = a.state === 'todrink' || a.state === 'drink' ? 1.02 : 1.15
    if (pd < POND.r * near) {
      const k = (POND.r * near - pd) * dt * 3
      const ang = atan2(a.z - POND.z, a.x - POND.x)
      a.x += cos(ang) * k
      a.z += sin(ang) * k
    }
    for (const k of kopjeList) {
      const d = hypot(a.x - k.x, a.z - k.z)
      if (d < k.r + 2.5 && d > 0.01 && a.state !== 'perch') {
        a.x += ((a.x - k.x) / d) * (k.r + 2.5 - d) * dt * 3
        a.z += ((a.z - k.z) / d) * (k.r + 2.5 - d) * dt * 3
      }
    }
    const e = isleE(a.x, a.z)
    if (e > 0.9) {
      a.x += (ISLE.x - a.x) * (e - 0.9) * dt * 2
      a.z += (ISLE.z - a.z) * (e - 0.9) * dt * 2
    }
    for (const o of animals) {
      if (o === a || o.state === 'perch') continue
      const d = hypot(a.x - o.x, a.z - o.z),
        room = o.name === a.name ? (a.name === 'elephant' ? 4.5 : 2.4) : 5
      if (d < room && d > 0.01) {
        a.x += ((a.x - o.x) / d) * (room - d) * dt * 0.8
        a.z += ((a.z - o.z) / d) * (room - d) * dt * 0.8
      }
    }
  }
  function think(a, dt, px, pz) {
    a.t -= dt
    a.thirst += dt
    const dp = hypot(px - a.x, pz - a.z)
    if (a.state === 'perch') {
      a.goal = 0
      return
    }
    // Shy animals run from you; elephants just turn away at a walk unless you come very close.
    if (a.sp.shy && dp < a.sp.shy && a.state !== 'flee') {
      const ang = atan2(a.x - px, a.z - pz) + (r() - 0.5) * 0.6
      a.tx = a.x + sin(ang) * 45
      a.tz = a.z + cos(ang) * 45
      a.state = 'flee'
      a.goal = a.name === 'elephant' && dp > 6 ? a.sp.walk * 1.4 : a.sp.run
      a.t = 6
      // The whole herd takes fright.
      for (const o of animals)
        if (o !== a && o.name === a.name && hypot(o.x - a.x, o.z - a.z) < 30 && o.state !== 'flee') {
          o.state = 'flee'
          o.tx = o.x + sin(ang) * 45
          o.tz = o.z + cos(ang) * 45
          o.goal = a.goal * (0.9 + r() * 0.2)
          o.t = 6
        }
    }
    if (a.patrol) {
      // The prowling lion: round its kopje, sometimes lying down for a while.
      if (a.state === 'rest') {
        a.goal = 0
        if (a.t < 0) {
          a.state = 'walk'
          a.t = 25 + r() * 20
        }
      } else {
        const ang = atan2(a.z - a.patrol.z, a.x - a.patrol.x) + 0.35
        a.tx = a.patrol.x + cos(ang) * a.patrol.r
        a.tz = a.patrol.z + sin(ang) * a.patrol.r
        a.goal = a.sp.walk * 0.8
        a.state = 'walk'
        if (a.t < 0) {
          a.state = 'rest'
          a.t = 12 + r() * 15
        }
      }
      return
    }
    const dt2 = hypot(a.tx - a.x, a.tz - a.z)
    if (a.state === 'flee') {
      if (a.t < 0 || dt2 < 3) {
        a.state = 'idle'
        a.t = 2 + r() * 3
        a.goal = 0
        // Settle where they ran to.
        a.home.x = a.home.x * 0.7 + a.x * 0.3
        a.home.z = a.home.z * 0.7 + a.z * 0.3
      }
    } else if (a.state === 'walk') {
      if (dt2 < 1.5) {
        a.state = 'graze'
        a.goal = 0
        a.t = 6 + r() * 12
      }
    } else if (a.state === 'todrink') {
      if (dt2 < 1.2 || pondD(a.x, a.z) < POND.r * 1.1) {
        a.state = 'drink'
        a.goal = 0
        a.t = 8 + r() * 8
      }
    } else if (a.state === 'drink') {
      if (a.t < 0) {
        a.thirst = 0
        wander(a)
      }
    } else if (a.t < 0) {
      if (a.state === 'graze' && r() < 0.35) {
        // Step on a little and keep eating.
        const ang = a.yaw + (r() - 0.5) * 1.5
        a.tx = a.x + sin(ang) * (2 + r() * 3)
        a.tz = a.z + cos(ang) * (2 + r() * 3)
        a.state = 'walk'
        a.goal = a.sp.walk * 0.6
      } else wander(a)
    }
  }
  function steer(a, dt) {
    if (a.goal > 0) {
      const want = atan2(a.tx - a.x, a.tz - a.z)
      const d = wrap(want - a.yaw)
      const turn = a.sp.turn * (a.goal > a.sp.walk * 1.5 ? 1.6 : 1)
      a.yaw += max(-turn * dt, min(turn * dt, d))
      // Slow down for a sharp turn.
      const g = a.goal * (0.35 + 0.65 * smooth(1 - abs(d) / 1.6))
      a.v += (g - a.v) * min(1, dt * (a.goal > a.sp.walk * 1.5 ? 2.2 : 1.4))
    } else {
      a.v += (0 - a.v) * min(1, dt * 2.5)
      if (a.state === 'drink') {
        const want = atan2(POND.x - a.x, POND.z - a.z)
        a.yaw += max(-dt * 0.6, min(dt * 0.6, wrap(want - a.yaw)))
      }
    }
    a.x += sin(a.yaw) * a.v * dt
    a.z += cos(a.yaw) * a.v * dt
  }

  // ---------- Animation ----------
  const SIDES = ['FLu', 'FRu', 'HLu', 'HRu']
  function pose(a, dt, px, pz) {
    const { sp, b, bind } = a
    a.clock += dt
    const c = a.clock
    const run = sat((a.v - sp.walk * 1.4) / (sp.run * 0.5 - sp.walk * 0.6 + 0.01))
    a.run += (run - a.run) * min(1, dt * 4)
    const G = a.run > 0.5 ? sp.gallop : sp.gait
    const stride = (sp.gait.stride * (1 - a.run) + sp.gallop.stride * a.run) * a.s
    a.ph = (a.ph + (a.v * dt) / stride) % 1
    const moving = sat(a.v / (sp.walk * 0.35))
    // Grazing, drinking and lying down blend in and out.
    const grazing = a.state === 'graze' ? 1 : 0
    a.g += (grazing - a.g) * min(1, dt * 1.2)
    const drinking = a.state === 'drink' ? 1 : 0
    a.d += (drinking - a.d) * min(1, dt * 0.9)
    const lying = a.state === 'perch' || a.state === 'rest' ? 1 : 0
    a.lie += (lying - a.lie) * min(1, dt * 0.8)
    // Legs.
    SIDES.forEach((name, i) => {
      const p = (a.ph + G.off[i]) % 1
      let th, knee
      if (p < G.duty) {
        const s = p / G.duty
        th = G.A * (-1 + 2 * s)
        knee = 0.08 * sin(PI * s)
      } else {
        const s = (p - G.duty) / (1 - G.duty)
        th = G.A * (1 - 2 * smooth(s))
        knee = G.K * sin(PI * s)
      }
      const u = b[name],
        l = b[name.slice(0, 2) + 'l']
      const front = name[0] === 'F'
      // Drinking splays the front legs; lying folds them all.
      const splay = front ? a.d * (sp.drink?.splay || 0) * (name[1] === 'L' ? -1 : 1) : 0
      let ux = bind[u.name].x + th * moving,
        lx = bind[l.name].x + knee * moving * (front ? 1 : 0.8)
      if (a.lie > 0.001) {
        const fx = front ? -1.25 : -1.5,
          flx = front ? -0.25 : 2.6
        ux += (fx - ux) * a.lie
        lx += (flx - lx) * a.lie
      }
      u.rotation.set(ux, 0, splay)
      l.rotation.x = lx
    })
    // Body: bob with each step, dip to drink, sink to lie down; breathe.
    const bob = G.bob * moving * cos(a.ph * PI * 4)
    const legH = a.bodyY
    b.body.position.y = legH + bob - a.d * (sp.drink?.low || 0) - a.lie * legH * 0.6
    b.body.rotation.x = 0.03 * moving * sin(a.ph * PI * 4) - a.d * (sp.drink?.low || 0) * 0.25
    b.body.scale.setScalar(1 + 0.012 * sin(c * (a.lie > 0.5 ? 1.6 : 2.4)))
    // Neck and head: nod with the stride; down to graze or drink; look at you when you're close.
    const dp = hypot(px - a.x, pz - a.z)
    const wantLook = dp < 30 && a.v < 0.3 ? wrap(atan2(px - a.x, pz - a.z) - a.yaw) : 0
    a.look += (max(-0.9, min(0.9, wantLook)) - a.look) * min(1, dt * 2)
    const nod = G.nod * moving * sin(a.ph * PI * 4 + 0.6)
    const chew = a.g * 0.05 * sin(c * 7)
    if (b.neck) {
      b.neck.rotation.x = bind.neck.x + nod + a.g * sp.graze.neck + a.d * sp.drink.neck - a.lie * 0.35
      b.neck.rotation.y = a.look * 0.5
    }
    if (b.head) {
      b.head.rotation.x = bind.head.x - nod * 0.5 + a.g * sp.graze.head + a.d * sp.drink.head + chew + a.lie * 0.3
      b.head.rotation.y = a.look * (b.neck ? 0.5 : 0.8)
    }
    // Tail swish; ears flick (or flap, for the elephant).
    if (b.tail) {
      b.tail.rotation.z = 0.35 * sin(c * 2.1 + a.ph * 6) * (0.6 + 0.4 * sin(c * 0.37))
      b.tail.rotation.x = bind.tail.x + 0.15 * a.run
    }
    if (b.tail2) b.tail2.rotation.x = bind.tail2.x + 0.4 * sin(c * 1.3)
    if (a.name === 'elephant') {
      const flap = 0.25 + 0.3 * sin(c * 1.3) * (0.5 + 0.5 * sin(c * 0.21))
      b.earL.rotation.y = bind.earL.y - flap
      b.earR.rotation.y = bind.earR.y + flap
      // Trunk: swings as it walks, reaches down to graze and drink, curls up to eat.
      const reach = max(a.g, a.d)
      const curl = a.g * (0.5 + 0.5 * sin(c * 0.9))
      b.trunk0.rotation.x = bind.trunk0.x + 0.12 * sin(c * 1.1) + reach * 0.25
      b.trunk1.rotation.x = bind.trunk1.x + 0.1 * sin(c * 1.1 - 0.6) - curl * 0.9
      b.trunk2.rotation.x = bind.trunk2.x + 0.12 * sin(c * 1.1 - 1.2) - curl * 1.3
      b.trunk0.rotation.z = 0.15 * sin(c * 0.7 + a.ph * 6) * (moving + 0.3)
    } else if (b.earL) {
      const flick = sin(c * 0.5 + a.x) > 0.96 ? sin(c * 30) * 0.4 : 0
      b.earL.rotation.z = 0.2 + flick
      b.earR.rotation.z = -0.2 - flick * 0.5
    }
  }

  const m4 = new T.Matrix4(),
    q = new T.Quaternion(),
    sv = new T.Vector3(),
    pv = new T.Vector3(),
    UP = new T.Vector3(0, 1, 0)
  let tick = 0
  function update(dt, cam, player) {
    const cx = cam.position.x,
      cz = cam.position.z
    const far = isleE(cx, cz) > 2.4
    for (const a of animals) a.mesh.visible = false
    for (const bd of birds) bd.mesh.visible = false
    shadows.count = 0
    if (far) return
    dt = min(dt, 0.1)
    const px = player.x,
      pz = player.z
    tick++
    let n = 0
    for (const a of animals) {
      const dc = hypot(a.x - cx, a.z - cz)
      const show = dc < view && !(lite && !a.lite && a.state !== 'perch')
      // Far ones think less often.
      if (!show && tick % 4) continue
      const step = show ? dt : dt * 4
      think(a, step, px, pz)
      steer(a, step)
      avoid(a, step)
      if (!show) continue
      pose(a, dt, px, pz)
      const y = a.state === 'perch' ? a.seat.y : isleGround(a.x, a.z)
      a.mesh.position.set(a.x, y, a.z)
      a.mesh.rotation.y = a.yaw
      a.mesh.visible = true
      if (a.state !== 'perch') {
        const len = a.name === 'elephant' ? 2.4 : a.name === 'giraffe' ? 1.6 : 1.1
        m4.compose(pv.set(a.x, y + 0.07, a.z), q.setFromAxisAngle(UP, a.yaw), sv.set(len * 0.55 * a.s, 1, len * a.s))
        shadows.setMatrixAt(n++, m4)
      }
    }
    shadows.count = n
    shadows.instanceMatrix.needsUpdate = true
    for (const bd of birds) {
      bd.a += bd.w * dt
      const x = bd.c.x + cos(bd.a) * bd.rad,
        z = bd.c.z + sin(bd.a) * bd.rad
      if (hypot(x - cx, z - cz) > view * 1.3) continue
      bd.mesh.visible = true
      const y = bd.h + 2 * sin(bd.a * 2)
      bd.mesh.position.set(x, y, z)
      // Heading along the circle, banked into the turn.
      const head = atan2(-sin(bd.a) * Math.sign(bd.w), cos(bd.a) * Math.sign(bd.w))
      bd.mesh.rotation.set(0, head, 0)
      bd.b.body.rotation.z = -Math.sign(bd.w) * 0.35
      bd.flap += dt
      // Mostly gliding; now and then a few slow beats.
      const beat = sin(bd.flap * 0.4) > 0.85 ? sin(bd.flap * 5.5) : 0
      bd.b.wingL.rotation.z = -0.08 - beat * 0.45
      bd.b.wingR.rotation.z = 0.08 + beat * 0.45
      bd.b.tipL.rotation.z = -0.06 - beat * 0.2
      bd.b.tipR.rotation.z = 0.06 + beat * 0.2
    }
  }
  return { animals, birds, update, setDetail }
}
