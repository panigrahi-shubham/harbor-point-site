// Exploring the world: a fog-of-war map that clears where Nico has been, and places to find.
// The map is a grid of 8 m cells kept as bits in the save (base64). Places pay a finder's fee.
import { bend } from './highlands.js'
import { isleE, CAUSEWAY } from './savanna.js'
import { BASIN, basinE, PLACES as HOLLOW } from './hollow.js'
import { LIFT, along, LENGTH as RUN } from './snowpeak.js'
import { EAST_PLACES, EAST_LABELS, EAST_REGIONS } from './eastmap.js'
import { bridge, CAMP, JETTY, LAKE, lakeE, trailDist, SAMPLES } from './river.js'

export const GRID = { x0: -1230, z0: -470, cell: 8, cols: 200, rows: 80 }
export const FIND_REWARD = 100
export const ALL_FOUND_BONUS = 1500
export const REVEAL = 46
export const CLUB_DOOR = { x: -84.5, z: 19.22, a: 0 }
// Lowtide Club keeps night hours.
export const CLUB_HOURS = [20, 5]
export const clubOpen = (hour) => hour >= CLUB_HOURS[0] || hour < CLUB_HOURS[1]
export const DRINK_PRICE = 10

// Places to find. r is how close you must come.
let places = null
export function placesList() {
  if (places) return places
  const b = bridge()
  places = [
    { id: 'pier', name: 'End of the pier', x: 272, z: -183, r: 6, note: 'Nothing but sea from here.' },
    { id: 'beach', name: 'Silver Beach', x: 20, z: 36, r: 12, note: 'Warm sand, cold sea.' },
    { id: 'club', name: 'Lowtide Club', x: CLUB_DOOR.x, z: CLUB_DOOR.z + 1.5, r: 6, note: 'Open from 8 PM until 5 AM.' },
    { id: 'gate', name: 'Verdant Pass gate', x: -224, z: -96, r: 10, note: 'The road west climbs into the hills.' },
    { id: 'bridge', name: 'Millrace Bridge', x: b.x, z: b.z, r: 9, note: 'Look north: Silverfall drops 32 m into the gorge.' },
    { id: 'camp', name: 'Otter Lake camp', x: CAMP.x, z: CAMP.z, r: 9, note: 'A fire ring, two tents and a jetty.' },
    { id: 'jetty', name: 'End of the jetty', x: JETTY.x1, z: JETTY.z1, r: 3, note: 'The lake is deep enough to swim.' },
    { id: 'tower', name: 'Hollow fire tower', x: HOLLOW.tower[0], z: HOLLOW.tower[1] + 6, r: 10, note: 'The rangers watch the woods from here.' },
    { id: 'sawmill', name: 'Hollow sawmill', x: HOLLOW.sawmill[0], z: HOLLOW.sawmill[1] + 8, r: 12, note: 'Logs from the whole valley come through here.' },
    { id: 'chapel', name: 'Hollow chapel', x: HOLLOW.chapel[0], z: HOLLOW.chapel[1] - 12, r: 10, note: 'The oldest building in Pine Hollow.' },
    { id: 'summit', name: 'Snowcap summit', x: LIFT.top[0], z: LIFT.top[1], r: 12, note: 'The highest point you can stand on.' },
    { id: 'lift', name: 'Snowcap chairlift', x: LIFT.bottom[0], z: LIFT.bottom[1], r: 10, note: 'Ride up, ski down.' },
    ...EAST_PLACES,
  ]
  return places
}

// Cells you can actually reach: the town, the pass road, the lake trail, Pine Hollow and the run.
let reach = null
function reachable() {
  if (reach) return reach
  const { cols, rows } = GRID
  reach = new Uint8Array(cols * rows)
  const mark = (x, z, r) => {
    const [i0, j0] = cellOf(x - r, z - r),
      [i1, j1] = cellOf(x + r, z + r)
    for (let j = Math.max(0, j0); j <= Math.min(rows - 1, j1); j++)
      for (let i = Math.max(0, i0); i <= Math.min(cols - 1, i1); i++) reach[j * cols + i] = 1
  }
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const x = GRID.x0 + (i + 0.5) * GRID.cell,
        z = GRID.z0 + (j + 0.5) * GRID.cell
      let ok = false
      if (x > -262 && x < 290 && z > -372 && z < 70) ok = true
      else if (x <= -217 && x >= -877 && Math.abs(z - bend(-217 - x)) < 30) ok = true
      else if (x < -870 && basinE(x, z) < 1.05) ok = true
      else if (trailDist(x, z) < 26 || lakeE(x, z) < 1.25) ok = true
      if (ok) reach[j * cols + i] = 1
    }
  for (let s = 0; s <= RUN; s += 10) {
    const a = along(s)
    mark(a.x, a.z, 22)
  }
  return reach
}
export function cellOf(x, z) {
  return [Math.floor((x - GRID.x0) / GRID.cell), Math.floor((z - GRID.z0) / GRID.cell)]
}

function toB64(bytes) {
  let s = ''
  for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i])
  return btoa(s)
}
function fromB64(str, n) {
  const out = new Uint8Array(n)
  try {
    const s = atob(str)
    for (let i = 0; i < Math.min(n, s.length); i++) out[i] = s.charCodeAt(i)
  } catch {}
  return out
}

export function createFog(saved = '') {
  const { cols, rows } = GRID,
    n = cols * rows
  const bits = fromB64(saved, Math.ceil(n / 8))
  const has = (i, j) => i >= 0 && j >= 0 && i < cols && j < rows && (bits[(j * cols + i) >> 3] >> ((j * cols + i) & 7)) & 1
  let dirty = false
  return {
    bits,
    has,
    seenAt(x, z) {
      const [i, j] = cellOf(x, z)
      return !!has(i, j)
    },
    // Uncover every cell within r metres. Returns how many were new.
    reveal(x, z, r = REVEAL) {
      const [i0, j0] = cellOf(x - r, z - r),
        [i1, j1] = cellOf(x + r, z + r)
      let added = 0
      for (let j = Math.max(0, j0); j <= Math.min(rows - 1, j1); j++)
        for (let i = Math.max(0, i0); i <= Math.min(cols - 1, i1); i++) {
          const cx = GRID.x0 + (i + 0.5) * GRID.cell - x,
            cz = GRID.z0 + (j + 0.5) * GRID.cell - z
          if (cx * cx + cz * cz > r * r) continue
          const k = j * cols + i
          if ((bits[k >> 3] >> (k & 7)) & 1) continue
          bits[k >> 3] |= 1 << (k & 7)
          added++
        }
      if (added) dirty = true
      return added
    },
    // Share of the reachable world that is uncovered, 0..1.
    explored() {
      const r = reachable()
      let a = 0,
        b = 0
      for (let k = 0; k < n; k++)
        if (r[k]) {
          b++
          if ((bits[k >> 3] >> (k & 7)) & 1) a++
        }
      return b ? a / b : 0
    },
    encode() {
      dirty = false
      return toB64(bits)
    },
    get dirty() {
      return dirty
    },
  }
}

// A place you are standing at that you have not found yet.
export function placeAt(found, x, z) {
  return placesList().find((p) => !found[p.id] && Math.hypot(x - p.x, z - p.z) < p.r) || null
}
// Mark a place found and pay for it. Returns the cash paid.
export function findPlace(save, id) {
  if (save.found[id]) return 0
  save.found[id] = true
  let pay = FIND_REWARD
  if (placesList().every((p) => save.found[p.id])) pay += ALL_FOUND_BONUS
  save.cash += pay
  save.stats.earned = (save.stats.earned || 0) + pay
  return pay
}
export const foundCount = (save) => placesList().filter((p) => save.found[p.id]).length

// Names written on the big map, shown once their spot is uncovered.
export const LABELS = [
  ['Harbor Point', 0, -150, 22],
  ['Old Town', 100, -125, 13],
  ['Docklands', -60, -280, 13],
  ['Silver Beach', 20, 48, 13],
  ['Verdant Pass', -420, -55, 18],
  ['Silverrun River', -598, -205, 12],
  ['Silverfall', -545, -150, 11],
  ['Otter Lake', LAKE.x, LAKE.z + 4, 13],
  ['Pine Hollow', BASIN.x, BASIN.z + 40, 18],
  ['Snowcap Peak', -1060, -330, 16],
  ...EAST_LABELS,
]
export { SAMPLES as RIVER_SAMPLES }

// v20: the big map's outer lands. They lie outside the fog grid, so they stay hidden on the
// atlas until Nico first sets foot in them (save.regions[id]).
export const REGIONS = [
  // Amberveld: the island and its shallows (and the west end of the causeway).
  { id: 'amberveld', x0: -1840, x1: -1230, z0: -300, z1: 140, inside: (x, z) => isleE(x, z) < 1.32 || (x > -1340 && Math.abs(z - CAUSEWAY.z) < 30) },
  { id: 'northwood', x0: -240, x1: 240, z0: -690, z1: -398 },
  ...EAST_REGIONS,
]
export const regionAt = (x, z) => REGIONS.find((r) => x >= r.x0 && x < r.x1 && z >= r.z0 && z < r.z1 && (!r.inside || r.inside(x, z))) || null
// Is the map uncovered here? Inside the grid it is the fog; in an outer land it is whether that
// land was visited; anywhere else (open sea) it follows the nearest grid cell.
export function mapSeen(fog, regions, x, z) {
  // An outer land's box: its own ground shows once visited, the water round it stays fogged.
  const r = REGIONS.find((b) => x >= b.x0 && x < b.x1 && z >= b.z0 && z < b.z1)
  if (r) return !!regions?.[r.id] && (!r.inside || r.inside(x, z))
  const i = Math.min(GRID.cols - 1, Math.max(0, Math.floor((x - GRID.x0) / GRID.cell)))
  const j = Math.min(GRID.rows - 1, Math.max(0, Math.floor((z - GRID.z0) / GRID.cell)))
  return !!fog.has(i, j)
}
