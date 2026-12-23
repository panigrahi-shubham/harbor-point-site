// v17: broadleaf woods, bushes, boulders and grass from the KayKit Forest Nature Pack
// (Kay Lousberg, www.kaylousberg.com, CC0), packed with the Kenney kits by pack-kenney.mjs.
// They fill the west of the map: the lower slopes of Verdant Pass between the pines, the verges,
// the Silverrun's banks, Otter Lake's shore, bare snags near the snow line and the rim of Pine
// Hollow. Everything placed in one 160 m world cell is merged into one mesh per material, so a
// cell costs at most three draw calls and streams like the rest of the world (graphics.js).
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { model, atlas } from './kenney.js'
import { addSway } from './sway.js'
import { gate, bend, width, seed, length as PASS } from './highlands.js'
import { clearOf, nearest as riverNear, lakeE, LAKE, CAMP } from './river.js'
import { nearest as pisteNear, NET, liftDist, snowLine } from './snowpeak.js'
import { basinE } from './hollow.js'
import { cellKey } from './graphics.js'

const { PI, abs, max, min, hypot, floor } = Math
const smooth01 = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x))
// Autumn tints (multiplied into the green leaf colours).
const AUTUMN = [
  [1.45, 1.02, 0.42],
  [1.6, 0.78, 0.36],
  [1.35, 0.62, 0.4],
]

// Merge groups: which material each uses, and whether it streams as small detail.
const GROUPS = { leaf: ['leaf', 'mid'], crag: ['rock', 'mid'], shrub: ['leaf', 'detail'], stone: ['rock', 'detail'], grass: ['grass', 'detail'] }
// Model sets. Scale turns KayKit units into metres for this world.
export const SETS = {
  tree: { names: ['Tree_1_A', 'Tree_1_B', 'Tree_2_A', 'Tree_2_B', 'Tree_2_C', 'Tree_3_A'], scale: [1.5, 2.1], group: 'leaf' },
  bare: { names: ['Tree_Bare_1_B', 'Tree_Bare_1_C', 'Tree_Bare_2_B', 'Tree_Bare_2_C'], scale: [1.3, 1.8], group: 'leaf' },
  bush: { names: ['Bush_1_C', 'Bush_2_C', 'Bush_3_B', 'Bush_3_C', 'Bush_4_C', 'Bush_4_E'], scale: [0.9, 1.6], group: 'shrub' },
  crag: { names: ['Rock_1_J', 'Rock_1_K', 'Rock_2_E', 'Rock_2_G'], scale: [1.4, 2.6], group: 'crag' },
  rock: { names: ['Rock_1_D', 'Rock_1_H', 'Rock_2_C', 'Rock_3_E', 'Rock_3_I', 'Rock_3_M', 'Rock_3_Q'], scale: [0.7, 1.5], group: 'stone' },
  grass: { names: ['Grass_1_D', 'Grass_2_B', 'Grass_2_C'], scale: [1.1, 1.9], group: 'grass' },
}
// Rocks of set 3 are centred on their middle: sink them so they sit in the ground.
const SINK = { Rock_3_E: 0.45, Rock_3_I: 0.6, Rock_3_M: 1.0, Rock_3_Q: 1.0 }

// Where things may grow: off the pass road and the village, the ski run and the lift line, the
// farmhouses, water, trails and the camp, and below the snow line (bare snags excepted).
function roadGap(x, z) {
  const t = -217 - x
  if (t < -5 || t > PASS + 5) return Infinity
  const tt = max(0, min(PASS, t))
  return abs(z - bend(tt)) - width(tt)
}
export function canGrow(x, z, y, pad, houses) {
  if (y < 0.15) return false
  if (roadGap(x, z) < pad + 2) return false
  if (basinE(x, z) < 1.08) return false
  if (x < -900 && pisteNear(x, z).d < NET + 4 + pad) return false
  if (liftDist(x, z) < 7 + pad) return false
  if (!clearOf(x, z, pad)) return false
  for (const [hx, hz] of houses) if (abs(hx - x) < 10 + pad && abs(hz - z) < 10 + pad) return false
  return true
}

// Leaves and bark sway in the wind; rocks don't. Colour variation is baked per placement.
function materials() {
  const map = atlas('forest')
  map.magFilter = T.LinearFilter
  const leaf = new T.MeshLambertMaterial({ map, vertexColors: true })
  addSway(leaf, 0.05, 8)
  const grass = new T.MeshLambertMaterial({ map, vertexColors: true, side: T.DoubleSide })
  addSway(grass, 0.18, 1, false)
  const rock = new T.MeshLambertMaterial({ map, vertexColors: true })
  return { leaf, grass, rock }
}

export function buildForest({ scene, ground, houses = [] }) {
  const mats = materials()
  const cells = new Map() // cellKey|mat -> [geometry]
  const counts = {}
  const m4 = new T.Matrix4(),
    q = new T.Quaternion(),
    up = new T.Vector3(0, 1, 0),
    pos = new T.Vector3(),
    scl = new T.Vector3()
  const base = new Map()
  // One copy of a model, placed, with a uniform tint as vertex colours.
  function place(set, i, x, z, salt, { tint = 1, sink = 0, squash = 1 } = {}) {
    const S = SETS[set]
    const name = S.names[floor(seed(i, salt) * S.names.length)]
    if (!base.has(name)) base.set(name, model('forest', name))
    const s = S.scale[0] + seed(i, salt + 1) * (S.scale[1] - S.scale[0])
    const y = ground(x, z) - (SINK[name] || 0) * s - sink
    m4.compose(pos.set(x, y, z), q.setFromAxisAngle(up, seed(i, salt + 2) * PI * 2), scl.set(s, s * squash, s))
    const src = base.get(name)
    if (!src.boundingBox) src.computeBoundingBox()
    const bb = src.boundingBox,
      H = bb.max.y - bb.min.y || 1,
      ys = src.attributes.position
    const g = src.clone().applyMatrix4(m4)
    const n = g.attributes.position.count,
      c = new Float32Array(n * 3)
    const k = tint * (0.82 + seed(i, salt + 3) * 0.3),
      warm = 0.94 + seed(i, salt + 4) * 0.1
    // v18: trees and bushes are darker low down and inside (light comes from the sky), and about
    // one broadleaf in six has turned: gold, orange or russet in its upper leaves.
    const leafy = S.group === 'leaf' || S.group === 'shrub'
    const turn = set === 'tree' && seed(i, salt + 6) < 0.17 ? AUTUMN[floor(seed(i, salt + 7) * AUTUMN.length)] : null
    for (let v = 0; v < n; v++) {
      const hn = (ys.getY(v) - bb.min.y) / H
      const ao = leafy ? 0.6 + 0.48 * smooth01(hn * 1.15) : 1
      let r = k * warm * ao,
        gg = k * ao,
        b = k * (2 - warm) * 0.96 * ao
      if (turn) {
        const t = smooth01((hn - 0.32) / 0.25)
        r *= 1 + (turn[0] - 1) * t
        gg *= 1 + (turn[1] - 1) * t
        b *= 1 + (turn[2] - 1) * t
      }
      c.set([r, gg, b], v * 3)
    }
    g.setAttribute('color', new T.BufferAttribute(c, 3))
    // Half of everything but the crags is tier b, which the Phone preset leaves out.
    const tier = S.group !== 'crag' && seed(i, salt + 5) < 0.5 ? 'b' : 'a'
    const key = cellKey(x, z) + '|' + S.group + '|' + tier
    if (!cells.has(key)) cells.set(key, [])
    cells.get(key).push(g)
    counts[set] = (counts[set] || 0) + 1
  }
  const ok = (x, z, pad = 0) => canGrow(x, z, ground(x, z), pad, houses)
  const below = (x, z, by = 12) => ground(x, z) < snowLine(x, z) - by

  // Broadleaf woods on the pass's lower slopes, in clumps among the pines.
  let n = 0
  for (let i = 0; i < 9000 && n < 420; i++) {
    const cx = -240 - seed(i, 7101) * 920,
      cz = -400 + seed(i, 7102) * 700
    // Clumps: a centre, then a few trees round it.
    const k = 1 + floor(seed(i, 7103) * 5)
    for (let j = 0; j < k && n < 420; j++) {
      const a = seed(i * 7 + j, 7104) * PI * 2,
        r = j ? 5 + seed(i * 7 + j, 7105) * 9 : 0
      const x = cx + Math.cos(a) * r,
        z = cz + Math.sin(a) * r
      if (x > -230 || x < -1175 || z < -410 || z > 310) continue
      if (!ok(x, z, 4) || !below(x, z, 25)) continue
      // Mostly near the road and the water, thinning far up the slopes.
      const gap = min(roadGap(x, z), riverNear(x, z, 60)?.d ?? 99, (lakeE(x, z) - 1) * 40)
      if (seed(i * 7 + j, 7106) > 1.25 - gap / 140) continue
      place('tree', i * 7 + j, x, z, 7110, { sink: 0.25 })
      n++
    }
  }
  // Bare snags up near the snow line and on the high ridges.
  for (let i = 0, m = 0; i < 5000 && m < 110; i++) {
    const x = -300 - seed(i, 7201) * 870,
      z = -400 + seed(i, 7202) * 700
    const y = ground(x, z),
      line = snowLine(x, z)
    if (y < line - 45 || y > line + 15 || !ok(x, z, 3)) continue
    place('bare', i, x, z, 7210, { tint: 0.9, sink: 0.2 })
    m++
  }
  // Bushes along the verges and in the woods.
  for (let i = 0, m = 0; i < 6000 && m < 650; i++) {
    const t = 20 + seed(i, 7301) * (PASS - 25),
      side = seed(i, 7302) < 0.5 ? -1 : 1
    const off = width(t) + 3 + seed(i, 7303) ** 1.5 * 40
    const x = gate(t) + (seed(i, 7304) - 0.5) * 4,
      z = bend(t) + side * off
    if (!ok(x, z, 0.5) || !below(x, z)) continue
    place('bush', i, x, z, 7310)
    m++
  }
  // Big crags on the open slopes, half buried.
  for (let i = 0, m = 0; i < 4000 && m < 170; i++) {
    const x = -250 - seed(i, 7401) * 920,
      z = -400 + seed(i, 7402) * 700
    if (!ok(x, z, 3) || roadGap(x, z) < 14) continue
    place('crag', i, x, z, 7410, { tint: 0.95, sink: 0.5 + seed(i, 7405) * 0.6 })
    m++
  }
  // The Silverrun: rocks and bushes on its banks, grass where the bank is low.
  for (let i = 0, m = 0; i < 12000 && m < 1000; i++) {
    const x = -440 - seed(i, 7501) * 260,
      z = -400 + seed(i, 7502) * 520
    const r = riverNear(x, z, 30)
    const lake = lakeE(x, z)
    let band = Infinity
    if (r) band = r.d - r.W
    if (lake < 1.6) band = min(band, (lake - 1) * min(LAKE.rx, LAKE.rz))
    if (band < 2.6 || band > 18 || !ok(x, z)) continue
    const pick = seed(i, 7503)
    if (pick < 0.25) place('rock', i, x, z, 7510, { sink: 0.15 })
    else if (pick < 0.5) place('bush', i, x, z, 7520)
    else place('grass', i, x, z, 7530)
    m++
  }
  // Meadow grass and bushes round Pine Hollow's rim and the Otter Lake camp.
  for (let i = 0, m = 0; i < 6000 && m < 900; i++) {
    const a = seed(i, 7601) * PI * 2,
      e = 1.1 + seed(i, 7602) * 0.45
    let x = -995 + Math.cos(a) * 150 * e,
      z = -72 + Math.sin(a) * 105 * e
    if (i % 4 === 0) {
      x = CAMP.x + Math.cos(a) * (CAMP.r + 4 + seed(i, 7603) * 20)
      z = CAMP.z + Math.sin(a) * (CAMP.r + 4 + seed(i, 7603) * 20)
    }
    if (!ok(x, z, 0.5) || !below(x, z)) continue
    place(seed(i, 7604) < 0.72 ? 'grass' : seed(i, 7605) < 0.7 ? 'bush' : 'rock', i, x, z, 7610)
    m++
  }

  // Merge each cell's pieces into one mesh per material.
  const out = []
  const tierB = []
  let tris = 0
  for (const [key, list] of cells) {
    const [mat, kind] = GROUPS[key.split('|')[1]]
    const geo = mergeGeometries(list)
    list.forEach((g) => g.dispose())
    geo.computeBoundingSphere()
    tris += geo.index.count / 3
    const mesh = new T.Mesh(geo, mats[mat])
    mesh.castShadow = mat !== 'grass'
    mesh.receiveShadow = true
    mesh.matrixAutoUpdate = false
    scene.add(mesh)
    mesh.userData.group = key.split('|')[1]
    if (key.endsWith('|b')) tierB.push(mesh)
    if (mat === 'grass') mesh.userData.grass = true
    out.push([mesh, kind])
  }
  // Phone: half the trees, bushes and stones, and no grass (like the old grass tufts).
  function setDetail(preset) {
    const lite = preset === 'phone'
    for (const [mesh] of out) {
      const off = lite && (tierB.includes(mesh) || mesh.userData.grass)
      if (off && mesh.parent) scene.remove(mesh)
      else if (!off && !mesh.parent) scene.add(mesh)
    }
  }
  return { cells: out, counts, tris, materials: mats, setDetail }
}
