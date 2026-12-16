// v16: the Docklands industrial strip and street props, built from Kenney's City Kit Industrial
// and City Kit Roads (CC0). Placements are instanced per model, palette and 160 m world cell, so
// they stream with the rest of the town (graphics.js), and large pieces get physics boxes.
import * as T from 'three'
import { model, atlas } from './kenney.js'

// Collects placements, then makes one InstancedMesh per (model, palette, cell).
export function createInstancer({ cellKey }) {
  const groups = new Map()
  const mats = new Map()
  function material(kit, variant) {
    const key = kit + variant
    if (!mats.has(key)) {
      // A touch warm, so Kenney's cool greys sit with the town's sunlit brick.
      mats.set(key, new T.MeshLambertMaterial({ map: atlas(kit, variant), color: 0xfff6ec }))
    }
    return mats.get(key)
  }
  const m4 = new T.Matrix4(),
    q = new T.Quaternion(),
    up = new T.Vector3(0, 1, 0)
  function add(kit, name, x, y, z, yaw, scale, variant = 0) {
    const key = [kit, name, variant, cellKey(x, z)].join('|')
    if (!groups.has(key)) groups.set(key, [])
    q.setFromAxisAngle(up, yaw)
    groups.get(key).push(m4.compose(new T.Vector3(x, y, z), q, new T.Vector3(scale, scale, scale)).clone())
  }
  // Returns [mesh, 'big' | 'detail'] pairs for the streaming system.
  function finish(scene, small = () => false) {
    const out = []
    for (const [key, list] of groups) {
      const [kit, name, variant] = key.split('|')
      const mesh = new T.InstancedMesh(model(kit, name), material(kit, +variant), list.length)
      list.forEach((m, i) => mesh.setMatrixAt(i, m))
      mesh.castShadow = mesh.receiveShadow = true
      mesh.computeBoundingSphere()
      scene.add(mesh)
      out.push([mesh, small(name) ? 'detail' : 'big'])
    }
    groups.clear()
    return out
  }
  return { add, finish }
}

// Footprint of a model (Kenney units) as { x0, x1, z0, z1, h }.
function bounds(kit, name) {
  const b = model(kit, name).boundingBox
  return { x0: b.min.x, x1: b.max.x, z0: b.min.z, z1: b.max.z, h: b.max.y }
}

// Physics: an axis box for a placed model (yaw 0 or PI only), in the town's solids format.
function solid(solids, kit, name, x, y, z, yaw, s) {
  const b = bounds(kit, name)
  const flip = Math.abs(yaw) > 1
  const cx = ((b.x0 + b.x1) / 2) * s * (flip ? -1 : 1),
    cz = ((b.z0 + b.z1) / 2) * s * (flip ? -1 : 1)
  solids.push([new T.Vector3(x + cx, y + (b.h * s) / 2, z + cz), ((b.x1 - b.x0) * s) / 2, (b.h * s) / 2, ((b.z1 - b.z0) * s) / 2, 0])
}

const BUILDINGS = ['building-a', 'building-c', 'building-e', 'building-f', 'building-l', 'building-q', 'building-r', 'building-t']
const CONTAINERS = ['shipping-container-a', 'shipping-container-b', 'shipping-container-c']

// The Docklands: between the last street (z = -246, kerb at -250) and the quay (-280), from
// x = -198 to the bend, in the gaps between the north-south streets.
export function buildDocks({ inst, solids, streets, rand }) {
  const R = (a, b) => a + (b - a) * rand(),
    pick = (a) => a[Math.floor(rand() * a.length)]
  const FRONT = -253, // building fronts line up here, facing the street (+z)
    BACK = -279
  const placed = []
  const edges = [-206, ...streets, 200]
  for (let i = 0; i < edges.length - 1; i++) {
    const from = edges[i] + (i === 0 ? 0 : 6.5),
      to = edges[i + 1] - 6.5
    let x = from
    while (to - x > 9) {
      const room = to - x
      const r = rand()
      if (room > 16 && r < 0.66) {
        // A warehouse or factory, scaled to the gap.
        const name = pick(BUILDINGS),
          b = bounds('industrial', name)
        const w = b.x1 - b.x0,
          d = b.z1 - b.z0
        const s = Math.min(12, (Math.min(room, 27) - 1) / w, (FRONT - BACK) / d)
        const cx = x + (w * s) / 2 + 0.5 - ((b.x0 + b.x1) / 2) * s
        const cz = FRONT - b.z1 * s
        const v = pick([0, 0, 1, 2, 3])
        inst.add('industrial', name, cx, 0.2, cz, 0, s, v)
        solid(solids, 'industrial', name, cx, 0.2, cz, 0, s)
        placed.push(['building', cx, cz, w * s, d * s])
        x += w * s + 1.5
      } else if (r < 0.86) {
        // A container yard: rows of containers end-on to the street, some stacked two high.
        const width = Math.min(room, R(10, 15))
        const s = 8,
          cb = bounds('industrial', 'shipping-container-a')
        const cw = (cb.x1 - cb.x0) * s,
          cl = (cb.z1 - cb.z0) * s,
          ch = cb.h * s
        const cols = Math.max(1, Math.floor(width / (cw + 0.35)))
        for (let c = 0; c < cols; c++)
          for (const row of [0, 1, 2]) {
            if (rand() < 0.18) continue
            const cx = x + 0.6 + c * (cw + 0.35) + cw / 2,
              cz = FRONT - 1.5 - cl / 2 - row * (cl + 1.2)
            if (cz - cl / 2 < BACK) continue
            const high = rand() < 0.45 ? 2 : 1
            for (let k = 0; k < high; k++) inst.add('industrial', pick(CONTAINERS), cx, 0.2 + k * ch, cz, 0, s, pick([0, 1, 2, 3]))
            solids.push([new T.Vector3(cx, 0.2 + (ch * high) / 2, cz), cw / 2, (ch * high) / 2, cl / 2, 0])
          }
        placed.push(['yard', x + width / 2, FRONT - 10, width, 20])
        x += width + 2
      } else {
        // Tanks and a chimney or water tower.
        const s = 8
        const cx = x + 6.5
        inst.add('industrial', 'detail-tank-large', cx, 0.2, FRONT - 8, 0, s, pick([0, 1, 2, 3]))
        solid(solids, 'industrial', 'detail-tank-large', cx, 0.2, FRONT - 8, 0, s)
        const tall = pick(['water-tower', 'chimney-large', 'chimney-medium'])
        inst.add('industrial', tall, cx, 0.2, FRONT - 19, 0, tall === 'water-tower' ? 8.5 : 9)
        solid(solids, 'industrial', tall, cx, 0.2, FRONT - 19, 0, tall === 'water-tower' ? 8.5 : 9)
        inst.add('industrial', 'detail-tank', cx + 2, 0.2, FRONT - 1.6, 0, s)
        placed.push(['tanks', cx, FRONT - 12, 13, 24])
        x += 13
      }
    }
  }
  return placed
}

// Street furniture across town: traffic lights on the avenue, stop signs at side streets,
// dumpsters in the commercial blocks and a road-works zone.
export function buildStreetProps({ inst, solids, streets, rows, shore, docks = [] }) {
  const PI = Math.PI
  const avenue = -96
  for (const x of streets) {
    if (avenue > shore(x)) continue
    // Two lights on opposite corners, facing the oncoming lanes.
    inst.add('roads', 'traffic-light', x + 5.3, 0.17, avenue + 8.8, PI / 2, 8)
    inst.add('roads', 'traffic-light', x - 5.3, 0.17, avenue - 8.8, -PI / 2, 8)
    for (const z of rows) {
      if (z === avenue || z > shore(x) - 8) continue
      inst.add('roads', 'road-sign-stop', x + 5.1, 0.17, z + 5.6, PI, 6.5)
    }
  }
  // Dumpsters: the corners of the town car park and in front of the Docklands sheds.
  for (const [x, z, yaw] of [[-33.5, -63.5, 0], [9.5, -63.5, 0], ...docks.filter((d) => d[0] === 'building').map((d) => [d[1] + d[3] * 0.32, -251.6, PI / 2])]) {
    inst.add('roads', 'dumpster', x, 0.2, z, yaw, 8)
    const long = yaw ? [1.5, 1.15] : [1.15, 1.5]
    solids.push([new T.Vector3(x, 0.2 + 0.85, z), long[1], 0.85, long[0], 0])
  }
  // Road works on the north side of the row at z = -193, between two streets.
  const z = -193 - 5.2
  for (let x = -30; x <= -8; x += 2.2) inst.add('roads', 'construction-cone', x, 0.17, z, 0, 8)
  for (const x of [-32, -6]) {
    inst.add('roads', 'construction-barrier', x, 0.17, z - 1, PI / 2, 8)
    solids.push([new T.Vector3(x, 0.6, z - 1), 0.9, 0.6, 0.3, 0])
    inst.add('roads', 'construction-light', x, 0.17, z - 2.2, 0, 8)
  }
  inst.add('roads', 'road-sign-warning', -36, 0.17, z + 0.5, PI, 6.5)
}
