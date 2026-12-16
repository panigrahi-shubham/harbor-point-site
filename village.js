// Pine Hollow, the mountain village at the end of the pass. Built with the town's own
// building kit (walls with night-lit windows, roofs, boxes, lamps and parked cars).
import { MAIN, MAIN_Z, CROSS, LANE, PLACES, BASIN } from './hollow.js'
import { landscape, seed } from './highlands.js'
import { pisteWeight, liftDist } from './snowpeak.js'

const { PI, cos, sin } = Math

export function buildVillage(k) {
  const { at, B, line, face, ground, walls, roof, entry, lot, ao, lamp, car, road, pines, tree } = k
  const tar = 0x6d6e70,
    curb = 0xc0baa6,
    white = 0xf1ebdc,
    timber = 0x7a5a3e
  at(0, 0)

  // ---- Streets ----
  const street = (x, z, w, d) => {
    ground(x, z, w + 3.2, d + 3.2, 0.118, curb, road)
    ground(x, z, w, d, 0.143, tar, road)
  }
  street((MAIN.x0 + MAIN.x1) / 2, MAIN_Z, MAIN.x0 - MAIN.x1, MAIN.half * 2)
  // A wide apron where the two-lane pass meets the main street.
  ground(MAIN.x0 - 12, MAIN_Z, 24, 28.3, 0.141, tar, road)
  for (let x = MAIN.x0 - 26; x > MAIN.x1 + 4; x -= 8)
    if (CROSS.every((c) => Math.abs(c.x - x) > 7)) ground(x, MAIN_Z, 4, 0.16, 0.157, 0xfff7d7)
  for (const c of CROSS) street(c.x, (c.z0 + c.z1) / 2, c.half * 2, c.z1 - c.z0)
  street((LANE.x0 + LANE.x1) / 2, LANE.z, LANE.x0 - LANE.x1, LANE.half * 2)
  // Crossings at the junctions.
  for (const c of CROSS)
    for (let i = -3; i <= 3; i++) ground(c.x + i * 0.9, MAIN_Z - MAIN.half - 1.2, 0.4, 1.6, 0.16, white)

  // Street lamps on both sides of the main street and the cross streets.
  for (let x = MAIN.x0 - 18; x > MAIN.x1 + 6; x -= 22) {
    lamp(x, MAIN_Z - MAIN.half - 1.1, 0)
    lamp(x - 11, MAIN_Z + MAIN.half + 1.1, PI)
  }
  for (const c of CROSS)
    for (let z = c.z0 + 10; z < c.z1 - 4; z += 24) if (Math.abs(z - MAIN_Z) > 12) lamp(c.x + c.half + 1.1, z, -PI / 2)

  // ---- Buildings. Each faces the street: local +z is the front. ----
  const built = []
  function house(x, z, a, w, d, floors, wall, roofC, opts = {}) {
    built.push([x, z, Math.max(w, d) / 2 + 4])
    at(x, z, a)
    const h = floors * 3.2 + 0.4
    ao(0, 0, w * 1.5, d * 1.5)
    lot(0, 0, w + 4, d + 4, opts.lawn ?? 0x87a05e)
    walls(0, 0, w, d, 0.2, h, floors, wall, opts.type || 'wood', opts.bay || 3)
    roof(0, 0, w + 0.9, d + 1, h + 0.2, opts.pitch ?? Math.min(4.5, w * 0.36), roofC, !!opts.hip, opts.gable || 0xe6dcc5)
    entry(opts.door ?? 0, d / 2)
    if (opts.porch) {
      B(0, 0.32, d / 2 + 1.5, w * 0.7, 0.26, 2.8, timber)
      B(0, 3.2, d / 2 + 1.5, w * 0.74, 0.18, 3, roofC)
      for (const s of [-1, 1]) line([s * w * 0.33, 0.4, d / 2 + 2.7], [s * w * 0.33, 3.15, d / 2 + 2.7], 0.12, white)
    }
    if (opts.chimney) B(w * 0.3, h + 2.6, -d * 0.2, 1, 4, 1, 0x8a776a)
    if (opts.sign) {
      const [txt, col] = opts.sign
      B(0, h - 0.9, d / 2 + 0.35, Math.min(w - 1, txt.length * 0.6 + 1.6), 1.1, 0.2, col)
      B(0, h - 0.9, d / 2 + 0.47, Math.min(w - 1.6, txt.length * 0.6 + 1), 0.5, 0.05, 0xf8f0dc)
    }
    at(0, 0)
    return h
  }
  // North side of the main street (fronts face south, +z).
  const N = MAIN_Z - MAIN.half - 3
  const S = MAIN_Z + MAIN.half + 3
  const [dx, dz] = PLACES.diner
  house(dx, dz, 0, 16, 11, 1, '#b8433a', 0x3c3e42, { type: 'shop', bay: 4, sign: ['HOLLOW DINER', 0xb8433a], porch: true })
  house(PLACES.store[0], PLACES.store[1], 0, 12, 11, 2, '#d7c49c', 0x5b3f33, { sign: ['GENERAL STORE', 0x2f5a4a], porch: true })
  house(-972, N - 7, 0, 9, 9, 2, '#7a989a', 0x394551, { chimney: true })
  // The lodge: a long two-storey timber hotel with a hipped roof.
  house(PLACES.lodge[0], PLACES.lodge[1], 0, 26, 13, 2, '#8a6a4c', 0x3f4a3e, { type: 'hotel', hip: true, porch: true, sign: ['PINE LODGE', 0x3f4a3e], bay: 3.2 })
  house(-1048, N - 6, 0, 10, 9, 1, '#e0d9be', 0x633f33, { chimney: true, porch: true })
  house(-1088, N - 6, 0, 12, 9, 2, '#a5b1ac', 0x4c4745)
  // South side (fronts face north, -z).
  house(PLACES.garage[0], PLACES.garage[1], PI, 14, 12, 1, '#c9c3b4', 0x4c5258, { type: 'shop', bay: 5, sign: ['HOLLOW MOTORS', 0x355f8a] })
  house(-975, S + 6, PI, 9, 9, 2, '#d4bf8c', 0x57453b, { chimney: true })
  house(-1010, S + 6, PI, 11, 10, 2, '#8cb59e', 0x494b50, { porch: true })
  house(-1040, S + 6, PI, 9, 9, 1, '#ced4d6', 0x754d40, { chimney: true })
  house(-1088, S + 7, PI, 13, 10, 1, '#a2876e', 0x3b4249, { porch: true })
  // Cabins along the east cross street, facing it.
  for (const [z, side, c, r] of [
    [-128, 1, '#a76a54', 0x3f3a36],
    [-150, 1, '#64869a', 0x5b4a3e],
    [-60, -1, '#e0d9be', 0x4a5048],
    [-128, -1, '#d4bf8c', 0x633f33],
  ])
    house(CROSS[0].x + side * 12, z, side > 0 ? -PI / 2 : PI / 2, 8, 8, 1, c, r, { chimney: true })

  house(CROSS[0].x + 12, -62, -PI / 2, 8, 8, 1, '#8cb59e', 0x494b50, { chimney: true })
  // Cottages facing the chapel lane.
  house(-1000, -24, PI, 9, 8, 1, '#ced4d6', 0x5b3f33, { porch: true })
  house(-1048, -26, PI, 10, 8, 2, '#d7c49c', 0x394551, { chimney: true })
  house(-1080, -60, -PI / 2, 9, 9, 1, '#a76a54', 0x3f3a36, { chimney: true, porch: true })

  // Petrol station: canopy over two islands of pumps, and the kiosk behind.
  {
    const [x, z] = PLACES.gas
    at(x, z, PI)
    ground(0, 0, 26, 18, 0.16, 0xa9a7a0, road)
    B(0, 5.2, 2, 16, 0.6, 9, 0xf4f1ea)
    B(0, 4.85, 2, 16.2, 0.25, 9.2, 0xd23a2f)
    for (const sx of [-6, 6]) for (const sz of [-1.5, 5.5]) line([sx, 0.2, sz], [sx, 4.8, sz], 0.18, white)
    for (const sx of [-3.2, 3.2]) {
      B(sx, 0.3, 2, 1.4, 0.3, 6, 0xd8d4c8)
      for (const sz of [0, 4]) {
        B(sx, 1.0, sz, 0.7, 1.5, 0.5, 0xd23a2f)
        B(sx, 1.4, sz + 0.27, 0.45, 0.35, 0.04, 0x1c2a33)
      }
    }
    at(x - 1, z + 13, PI)
    walls(0, 0, 9, 6, 0.2, 3.6, 1, '#efe8d8', 'shop', 4.5)
    B(0, 3.95, 0, 9.6, 0.5, 6.6, 0xd23a2f)
    // The price board by the road.
    at(x + 10, z - 6, PI)
    B(0, 2.5, 0, 0.25, 5, 0.25, 0x9a9a96)
    B(0, 4.6, 0, 2.6, 1.6, 0.3, 0xd23a2f)
    B(0, 4.6, 0.17, 2.2, 1.2, 0.05, 0x1c2a33)
    at(0, 0)
  }

  // Chapel: white clapboard, steep roof and a spire over the door.
  {
    const [x, z] = PLACES.chapel
    at(x, z, PI)
    ao(0, 0, 14, 22)
    lot(0, 0, 14, 22, 0x8fa862)
    walls(0, 0, 9, 16, 0.2, 6, 1, '#f1ece0', 'wood', 4)
    roof(0, 0, 9.8, 17, 6.2, 5, 0x39404a, false, 0xf1ece0)
    entry(0, 8)
    B(0, 9, 6.6, 3, 6, 3, 0xf1ece0)
    face([[-1.6, 12, 5.1], [1.6, 12, 5.1], [0, 18, 6.6]], 0x39404a)
    face([[1.6, 12, 5.1], [1.6, 12, 8.1], [0, 18, 6.6]], 0x39404a)
    face([[1.6, 12, 8.1], [-1.6, 12, 8.1], [0, 18, 6.6]], 0x39404a)
    face([[-1.6, 12, 8.1], [-1.6, 12, 5.1], [0, 18, 6.6]], 0x39404a)
    line([0, 18, 6.6], [0, 19.6, 6.6], 0.08, 0xd9c27a)
    at(0, 0)
  }

  // Water tower on four legs.
  {
    const [x, z] = PLACES.tower
    at(x, z)
    for (const [a, b] of [[-2, -2], [2, -2], [2, 2], [-2, 2]]) line([a * 1.3, 0, b * 1.3], [a, 11, b], 0.22, 0x6d5641)
    for (const y of [4, 8]) {
      B(0, y, -2.3, 5.4, 0.18, 0.18, 0x6d5641)
      B(0, y, 2.3, 5.4, 0.18, 0.18, 0x6d5641)
    }
    B(0, 13.2, 0, 6, 4.6, 6, 0x8a6b4d)
    face([[-3.3, 15.5, 3.3], [3.3, 15.5, 3.3], [0, 17.6, 0]], 0x4c4745)
    face([[3.3, 15.5, 3.3], [3.3, 15.5, -3.3], [0, 17.6, 0]], 0x4c4745)
    face([[3.3, 15.5, -3.3], [-3.3, 15.5, -3.3], [0, 17.6, 0]], 0x4c4745)
    face([[-3.3, 15.5, -3.3], [-3.3, 15.5, 3.3], [0, 17.6, 0]], 0x4c4745)
    at(0, 0)
  }

  // Sawmill at the head of the west cross street: the saw house, an open shed and log piles.
  {
    const [x, z] = PLACES.sawmill
    at(x, z)
    ground(0, 0, 40, 24, 0.15, 0x9c8a70, road)
    ao(10, -4, 20, 16)
    walls(10, -4, 14, 10, 0.2, 7.5, 2, '#7d6650', 'wood', 4)
    roof(10, -4, 15, 11, 7.7, 3.2, 0x5a5f63)
    entry(10, 1)
    for (const sx of [-14, -8, -2]) for (const sz of [-10, 0]) line([sx, 0.2, sz], [sx, 6, sz], 0.2, timber)
    B(-8, 6.3, -5, 13.5, 0.4, 11.5, 0x5a5f63)
    for (let row = 0; row < 3; row++)
      for (let i = 0; i < 6 - row; i++) {
        const xx = -16 + i * 0.95 + row * 0.47
        line([xx, 0.6 + row * 0.82, 3], [xx, 0.6 + row * 0.82, 9], 0.42, row % 2 ? 0x8b6a47 : 0x7a5c3d)
      }
    for (let i = 0; i < 3; i++) line([2, 0.6, 4 + i], [12, 0.6, 4 + i], 0.45, 0x8b6a47)
    at(0, 0)
  }

  // Parked cars outside the diner, the store and the lodge, and at the pumps.
  car(-922, MAIN_Z - MAIN.half + 1.4, 0)
  car(-936, MAIN_Z - MAIN.half + 1.4, 0)
  car(-1012, MAIN_Z - MAIN.half + 1.4, 0)
  car(-1050, MAIN_Z + MAIN.half - 1.4, PI)
  car(PLACES.gas[0] - 3.2, PLACES.gas[1] - 4, PI / 2)

  // White picket fences along the house plots.
  for (const [x0, x1, z] of [
    [-1062, -1030, S + 13],
    [-1000, -965, S + 13],
    [-1100, -1076, N - 13],
  ])
    for (let x = x1; x > x0; x -= 1.4) B(x, 0.55, z, 0.1, 0.9, 0.1, white)
  for (const [x0, x1, z] of [
    [-1062, -1030, S + 13],
    [-1000, -965, S + 13],
    [-1100, -1076, N - 13],
  ])
    for (const y of [0.4, 0.8]) B((x0 + x1) / 2, y, z, x1 - x0, 0.08, 0.06, white)

  // A ring of pines on the basin rim, and a few inside the village.
  const list = []
  for (let i = 0; i < 1400 && list.length < 520; i++) {
    const a = seed(i, 9101) * PI * 2,
      e = 1 + seed(i, 9102) ** 1.5 * 0.6
    const x = BASIN.x + cos(a) * BASIN.rx * e,
      z = BASIN.z + sin(a) * BASIN.rz * e
    if (x > -870 && Math.abs(z - MAIN_Z) < 40) continue
    // Keep the ski run and the chairlift line clear.
    if (pisteWeight(x, z) > 0.02 || liftDist(x, z) < 9) continue
    // v18: none standing in the sea west of the Hollow, or on the causeway to Amberveld.
    const y = landscape(x, z, true)
    if (y < 0.2 || (x < -1100 && Math.abs(z - MAIN_Z) < 12)) continue
    list.push([x, y, z, 8 + seed(i, 9103) * 10, seed(i, 9104)])
  }
  for (const [x, z] of [[-958, -58], [-1050, -62], [-1100, -70], [-1072, -110], [-1112, -122], [-905, -132], [-930, -150]])
    list.push([x, 0, z, 10 + seed(x, z) * 6, seed(z, x)])
  pines(list)

  // Broadleaf trees in the open ground, clear of the streets and buildings.
  for (const [px, pz] of Object.values(PLACES)) built.push([px, pz, 16])
  const clear = (x, z) => {
    if (Math.abs(z - MAIN_Z) < MAIN.half + 6 && x < MAIN.x0 + 8) return false
    for (const c of CROSS) if (Math.abs(x - c.x) < c.half + 5 && z > c.z0 - 4 && z < c.z1 + 4) return false
    if (Math.abs(z - LANE.z) < LANE.half + 5 && x < LANE.x0 + 4 && x > LANE.x1 - 4) return false
    return built.every(([bx, bz, r]) => Math.hypot(x - bx, z - bz) > r)
  }
  let n = 0
  for (let i = 0; i < 400 && n < 46; i++) {
    const a = seed(i, 7301) * PI * 2,
      e = 0.25 + seed(i, 7302) * 0.65
    const x = BASIN.x + cos(a) * BASIN.rx * e,
      z = BASIN.z + sin(a) * BASIN.rz * e
    if (x > MAIN.x0 - 10 || !clear(x, z)) continue
    tree(x, z, 7 + seed(i, 7303) * 6)
    built.push([x, z, 5])
    n++
  }
}
