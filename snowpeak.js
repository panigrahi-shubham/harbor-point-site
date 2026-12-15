// Snowcap Peak: the big mountain south-west of Pine Hollow, with a groomed ski run down its
// north face and a chairlift back up. Pure data, so terrain, game and tests share it.
const { hypot, max, min } = Math
const sat = (x) => max(0, min(1, x))
const smooth = (x) => sat(x) ** 2 * (3 - 2 * sat(x))

export const NAME = 'Snowcap Peak'
// The run's centreline, from the top down into the basin.
export const RUN = [
  [-1080, -302],
  [-1024, -284],
  [-1036, -246],
  [-1060, -236],
  [-1100, -228],
  [-1114, -202],
  [-1092, -178],
  [-1078, -148],
]
export const HALF = 13 // groomed half-width
export const NET = HALF + 9 // safety nets either side
const BLEND = 26 // how far the carve fades into the natural slope
const STEP = 2
export const MIN_SLOPE = 0.08
const MAX_SLOPE = 0.65

// The centreline is a smooth curve through the corners (Catmull-Rom), cut into short pieces.
const curve = []
{
  const P = [RUN[0], ...RUN, RUN[RUN.length - 1]]
  for (let i = 1; i < P.length - 2; i++) {
    const [p0, p1, p2, p3] = [P[i - 1], P[i], P[i + 1], P[i + 2]]
    const n = Math.ceil(hypot(p2[0] - p1[0], p2[1] - p1[1]) / 2)
    for (let k = 0; k < n; k++) {
      const t = k / n,
        t2 = t * t,
        t3 = t2 * t
      const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3)
      curve.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])])
    }
  }
  curve.push(RUN[RUN.length - 1])
}
const seg = []
let total = 0
for (let i = 0; i < curve.length - 1; i++) {
  const [x0, z0] = curve[i],
    [x1, z1] = curve[i + 1],
    len = hypot(x1 - x0, z1 - z0)
  if (len < 1e-6) continue
  seg.push({ x0, z0, dx: (x1 - x0) / len, dz: (z1 - z0) / len, len, s0: total })
  total += len
}
export const LENGTH = total
let x0 = Infinity,
  x1 = -Infinity,
  z0 = Infinity,
  z1 = -Infinity
for (const [x, z] of curve) (x0 = min(x0, x)), (x1 = max(x1, x)), (z0 = min(z0, z)), (z1 = max(z1, z))
const PAD = HALF + BLEND
const box = { x0: x0 - PAD, x1: x1 + PAD, z0: z0 - PAD, z1: z1 + PAD }

// A point along the run: its position and direction of travel.
export function along(s) {
  s = max(0, min(total, s))
  let lo = 0,
    hi = seg.length - 1
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1
    if (seg[mid].s0 <= s) lo = mid
    else hi = mid - 1
  }
  const g = seg[lo],
    u = min(g.len, s - g.s0)
  return { x: g.x0 + g.dx * u, z: g.z0 + g.dz * u, dx: g.dx, dz: g.dz }
}

// Distance d from the centreline, and how far down the run (s) a point is. On the inside of a
// bend two stretches of the run can be about as close; s blends between them so the snow
// surface has no steps.
const hit = { d: 0, s: 0 }
const ds = new Float32Array(4096),
  ss = new Float32Array(4096)
export function nearest(x, z) {
  let dmin = Infinity,
    n = 0
  for (const g of seg) {
    const u = max(0, min(g.len, (x - g.x0) * g.dx + (z - g.z0) * g.dz))
    const d = hypot(x - g.x0 - g.dx * u, z - g.z0 - g.dz * u)
    ds[n] = d
    ss[n++] = g.s0 + u
    if (d < dmin) dmin = d
  }
  let sw = 0,
    sum = 0
  for (let i = 0; i < n; i++) {
    const k = (ds[i] - dmin) / 5
    if (k > 3.5) continue
    const w = Math.exp(-k * k)
    sw += w
    sum += w * ss[i]
  }
  hit.d = dmin
  hit.s = sum / sw
  return hit
}

// The groomed height of the run, sampled every 2 m. The natural slope is smoothed, then made to
// fall all the way down (never flat, never a cliff), ending level with the village floor.
let ground = null,
  profile = null
export function setGround(fn) {
  ground = fn
  profile = null
}
function build() {
  const n = Math.ceil(total / STEP) + 1,
    raw = new Float32Array(n),
    soft = new Float32Array(n)
  for (let i = 0; i < n; i++) {
    const p = along(i * STEP)
    raw[i] = ground ? ground(p.x, p.z) : 0
  }
  const R = 8 // ±16 m
  for (let i = 0; i < n; i++) {
    let sum = 0,
      w = 0
    for (let j = max(0, i - R); j <= min(n - 1, i + R); j++) (sum += raw[j]), w++
    soft[i] = sum / w
  }
  profile = new Float32Array(n)
  profile[n - 1] = 0
  for (let i = n - 2; i >= 0; i--) {
    const below = profile[i + 1]
    profile[i] = max(below + MIN_SLOPE * STEP, min(below + MAX_SLOPE * STEP, soft[i]))
  }
  // Round off every change of slope so the run flows (a moving average keeps it falling).
  for (let pass = 0; pass < 2; pass++) {
    const src = profile.slice(),
      W = 7
    for (let i = 0; i < n; i++) {
      let sum = 0,
        w = 0
      for (let j = max(0, i - W); j <= min(n - 1, i + W); j++) (sum += src[j]), w++
      profile[i] = sum / w
    }
  }
  profile[n - 1] = 0
  // The last stretch runs out gently onto the flat.
  for (let i = 0; i < n; i++) {
    const s = i * STEP
    profile[i] *= (0.35 + 0.65 * smooth((total - s) / 40)) * smooth((total - 18 - s) / 30)
  }
  return profile
}
export function pisteHeight(s) {
  const p = profile || build(),
    f = max(0, min(p.length - 1, s / STEP)),
    i = Math.floor(f),
    j = min(p.length - 1, i + 1)
  return p[i] + (p[j] - p[i]) * (f - i)
}
export const TOP = () => pisteHeight(0)

// How strongly the run replaces the natural slope here (1 on the run, 0 away from it).
export function pisteWeight(x, z) {
  if (x < box.x0 || x > box.x1 || z < box.z0 || z > box.z1) return 0
  const { d } = nearest(x, z)
  return 1 - smooth((d - HALF) / BLEND)
}
// Blends a natural height into the carved run. Used by the terrain.
export function carve(x, z, y) {
  if (x < box.x0 || x > box.x1 || z < box.z0 || z > box.z1) return y
  const { d, s } = nearest(x, z)
  if (d > HALF + BLEND) return y
  const w = 1 - smooth((d - HALF) / BLEND)
  // A slight dish: the edges sit a little higher than the middle.
  const base = pisteHeight(s),
    h = base + sat(d / HALF) ** 2 * 0.8 * sat(base / 6)
  return y + (h - y) * w
}
export const onPiste = (x, z, extra = 0) => pisteWeight(x, z) > 0 && nearest(x, z).d < HALF + extra

// The chairlift runs in a straight line from the bottom station up to the top of the run.
export const LIFT = {
  bottom: [-1100, -136],
  top: [-1080, -301],
  ride: 26, // seconds
  towers: 6,
}
export const liftLength = hypot(LIFT.top[0] - LIFT.bottom[0], LIFT.top[1] - LIFT.bottom[1])
export function liftPoint(u) {
  const [ax, az] = LIFT.bottom,
    [bx, bz] = LIFT.top
  return { x: ax + (bx - ax) * u, z: az + (bz - az) * u }
}
// Distance from the lift line, for keeping trees clear.
export function liftDist(x, z) {
  const [ax, az] = LIFT.bottom,
    [bx, bz] = LIFT.top,
    dx = bx - ax,
    dz = bz - az,
    L = dx * dx + dz * dz
  const u = max(0, min(1, ((x - ax) * dx + (z - az) * dz) / L))
  return hypot(x - ax - dx * u, z - az - dz * u)
}

// Snow lies above this height (lower on the big peak).
export function snowLine(x, z) {
  const near = smooth((-x - 900) / 120) * smooth((-z - 150) / 80)
  return 118 - 60 * near
}
// 0..1: how much snow falls here, for the weather.
export function snowfall(x, y, z) {
  return smooth((y - snowLine(x, z) + 30) / 40) * (pisteWeight(x, z) > 0 ? 1 : 0.85)
}
