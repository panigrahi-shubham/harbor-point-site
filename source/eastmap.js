// v21: Kingsway, Akari and the East Hills on the small map and on the atlas, and their names.
import { landAt, groundAt, onKingsway, onAkari, NONE, SHORES, PAVED, NODES, EDGES, WAYS, LAKE, SUMMIT, CAFE, tunnelFloor } from './east.js'

const { hypot, max, min } = Math
// The relief is a picture made once: one dot for every 4 m, lit from the north west.
const DOT = 4,
  BOX = { x0: 232, z0: -684, x1: 976, z1: 268 }
let relief = null
function drawRelief() {
  const w = Math.ceil((BOX.x1 - BOX.x0) / DOT),
    h = Math.ceil((BOX.z1 - BOX.z0) / DOT)
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const g = c.getContext('2d'),
    img = g.createImageData(w, h)
  const tones = [
    [-1, 176, 164, 128],
    [1.5, 120, 128, 84],
    [6, 66, 98, 62],
    [45, 50, 84, 56],
    [80, 88, 100, 74],
    [120, 146, 142, 122],
  ]
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      const x = BOX.x0 + (i + 0.5) * DOT,
        z = BOX.z0 + (j + 0.5) * DOT,
        y = landAt(x, z)
      if (y < -0.9) continue
      let k = 1
      while (k < tones.length - 1 && tones[k][0] < y) k++
      const a = tones[k - 1],
        b = tones[k],
        t = min(1, max(0, (y - a[0]) / (b[0] - a[0])))
      const lit = 1 + max(-0.45, min(0.4, (max(-1, landAt(x + 5, z + 5)) - max(-1, landAt(x - 5, z - 5))) * 0.05))
      const o = (j * w + i) * 4
      for (let q = 0; q < 3; q++) img.data[o + q] = (a[q + 1] + (b[q + 1] - a[q + 1]) * t) * lit
      if (y < LAKE.y && hypot(x - LAKE.x, z - LAKE.z) < 75) [img.data[o], img.data[o + 1], img.data[o + 2]] = [58, 132, 150]
      img.data[o + 3] = 255
    }
  g.putImageData(img, 0, 0)
  return c
}
const line = (k, pts) => {
  k.beginPath()
  pts.forEach(([x, z], i) => (i ? k.lineTo(x, z) : k.moveTo(x, z)))
}
const streets = EDGES.map(([a, b]) => [NODES[a], NODES[b]])
const isCity = (n) => n.tag === 'kingsway' || n.tag === 'akari'
const TOWN = streets.filter(([a, b]) => isCity(a) && isCity(b)),
  LINKS = streets.filter(([a, b]) => a.tag === 'gate' || b.tag === 'gate')
const BORE = WAYS.tunnel.filter(([x, z, y]) => tunnelFloor(x, z) !== null && landAt(x, z) > y + 6)

// k: a canvas in world metres.
export function drawEast(k, { edge = '#142a2b', road = '#c8b98e', street = '#aeb3a8', roadsOnly = false } = {}) {
  relief ||= drawRelief()
  k.imageSmoothingEnabled = true
  if (!roadsOnly) k.drawImage(relief, BOX.x0, BOX.z0, relief.width * DOT, relief.height * DOT)
  k.lineCap = k.lineJoin = 'round'
  // The islands: quay, streets, blocks.
  for (const s of SHORES) {
    line(k, s)
    k.closePath()
    k.fillStyle = '#4a5054'
    k.fill()
    k.strokeStyle = '#c9bfa0'
    k.lineWidth = 2.5
    k.stroke()
  }
  k.fillStyle = '#8b8a7c'
  for (const [x0, z0, x1, z1] of PAVED) k.fillRect(x0, z0, x1 - x0, z1 - z0)
  // The park in the middle of Kingsway.
  k.fillStyle = '#4f7a4a'
  k.fillRect(263, 379, 56, 34)
  k.strokeStyle = street
  k.lineWidth = 3
  k.beginPath()
  for (const [a, b] of TOWN) {
    k.moveTo(a.x, a.z)
    k.lineTo(b.x, b.z)
  }
  k.stroke()
  for (const [color, wide] of [
    [edge, 9.5],
    [road, 5.5],
  ]) {
    k.strokeStyle = color
    k.lineWidth = wide
    k.beginPath()
    for (const [a, b] of LINKS) {
      k.moveTo(a.x, a.z)
      k.lineTo(b.x, b.z)
    }
    k.stroke()
    for (const id in WAYS) {
      line(k, WAYS[id])
      k.stroke()
    }
  }
  // Under the mountain the road is a dashed line.
  if (BORE.length) {
    k.strokeStyle = '#4a5a44'
    k.lineWidth = 6
    k.setLineDash([5, 9])
    line(k, BORE)
    k.stroke()
    k.setLineDash([])
  }
}
// Is any of this within r metres?
export const eastNear = (x, z, r) => x > 200 - r && z < 505 + r && (x > 232 - r || z > 262 - r)

// The name of the place at x, y, z, or '' if it is none of ours.
export function eastName({ x, y = 0, z }) {
  if (onKingsway(x, z)) return hypot(x - 287, z - 361) < 32 ? 'Lantern Square' : x < 254 && z < 422 ? 'Brownstone Row' : z > 473 ? 'South Shore' : 'Kingsway'
  if (onAkari(x, z)) return hypot(x - 690, z - 395) < 26 ? 'Akari Crossing' : x > 740 && z < 324 ? 'Akari shrine' : z > 474 ? 'Akari harbour' : 'Akari'
  if (x > 186 && x < 268 && z > -72 && z <= 262) return 'Harbor Gate Bridge'
  if (x > 475 && x < 568 && z > 278 && z < 505) return 'Bay Bridges'
  if (x > 300 && x < 960 && z > -590 && z < 262) {
    if (z > 215 || (Math.abs(x - 455) < 9 && z > 125)) return 'Mountain Bridge'
    if (hypot(x - 540, z + 92) < 72) return 'Mirror Lake'
    if (hypot(x - 728, z + 330) < 60) return 'Skyline Summit'
    if (hypot(x - 728, z + 70) < 62) return "Eagle's Rock"
    const f = tunnelFloor(x, z)
    if (f !== null && y < f + 6 && landAt(x, z) > f + 5) return 'Granite Peak Tunnel'
    return 'East Hills'
  }
  if (x > 246 && z > -590 && z < 262 && groundAt(x, z, y + 2) !== NONE && !(x < 290 && z > -210 && z < -160)) return 'East Hills'
  return ''
}
const at = (p) => ({ x: p.x, z: p.z })
export const EAST_PLACES = [
  { id: 'gatebridge', name: 'Harbor Gate Bridge', x: 254, z: 130, r: 12, note: 'Kingsway ahead, the town behind you.' },
  { id: 'lantern', name: 'Lantern Square', x: 290, z: 361, r: 14, note: 'The signs never go dark here.' },
  { id: 'kpark', name: 'Kingsway Park', x: 291, z: 396, r: 14, note: 'A pond, old trees, and towers all round.' },
  { id: 'crossing', name: 'Akari Crossing', x: 690, z: 395, r: 14, note: 'Wait for the green man, then everybody walks at once.' },
  { id: 'shrine', name: 'Akari shrine', x: 740, z: 306, r: 12, note: 'The quiet corner of a loud city.' },
  { id: 'mirror', name: 'Mirror Lake', x: 497, z: -83, r: 16, note: 'On a still day you can see the peak in it.' },
  { id: 'eagle', name: "Eagle's Nest café", ...at(CAFE), r: 9, note: 'Pie and coffee above the clouds.' },
  { id: 'skyline', name: 'Skyline Summit', ...at(SUMMIT), r: 14, note: 'Both cities, the bay and the town at your feet.' },
]
export const EAST_LABELS = [
  ['Kingsway', 320, 330, 18],
  ['Akari', 730, 372, 18],
  ['East Hills', 600, -190, 20],
  ['Mirror Lake', 545, -50, 11],
  ['Skyline Summit', 728, -350, 12],
]
export const EAST_REGIONS = [
  { id: 'kingsway', x0: 150, x1: 520, z0: 262, z1: 520 },
  { id: 'akari', x0: 520, x1: 980, z0: 262, z1: 520 },
  { id: 'easthills', x0: 292, x1: 980, z0: -680, z1: 262 },
]
