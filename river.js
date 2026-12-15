// Silverrun River: it springs high in the north peaks, runs down a gorge, drops over Silverfall
// into the valley, passes under Millrace Bridge on the pass road and ends in Otter Lake.
// A gravel trail leaves the pass just east of the bridge and runs down to a camp on the lake.
// The lake and the lower river sit at sea level, so the sea's water plane shows in them; the
// river carries its own flowing surface on top. Everything here is in world metres.
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { bend } from './highlands.js'

const { abs, min, max, hypot, sqrt, atan2, sin, cos, PI } = Math
export const RIVER_NAME = 'Silverrun River'
export const FALLS_NAME = 'Silverfall'
export const LAKE_NAME = 'Otter Lake'
export const BRIDGE_NAME = 'Millrace Bridge'
export const CAMP_NAME = 'Otter Lake camp'
export const SEA = -0.32
const sat = (x) => max(0, min(1, x))
const smooth = (x) => sat(x) ** 2 * (3 - 2 * sat(x))

// Control points: [x, z, water level, half width, bank steepness].
const CP = [
  [-606, -268, 60, 2.2, 1.4],
  [-595, -232, 52, 3, 1.4],
  [-584, -198, 44, 3.5, 1.35],
  [-577, -166, 36, 4, 1.3],
  [-574, -147, 32, 4.5, 1.25], // the lip of Silverfall
  [-573, -139, SEA, 5.5, 1.1], // the plunge pool
  [-570, -118, SEA, 6.5, 0.8],
  [-566.5, -95, SEA, 7, 0.6], // under Millrace Bridge
  [-565, -64, SEA, 7, 0.6],
  [-568, -38, SEA, 7.5, 0.6],
  [-572, -14, SEA, 9, 0.6],
]
export const FALLS = { x: -573.5, z: -143, top: 32 }
const cr = (a, b, c, d, u) =>
  0.5 * (2 * b + (-a + c) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (-a + 3 * b - 3 * c + d) * u * u * u)

// Samples every half metre: position, level, width, bank, distance along, direction.
export const SAMPLES = []
{
  let s = 0,
    px = CP[0][0],
    pz = CP[0][1]
  for (let i = 0; i < CP.length - 1; i++) {
    const a = CP[max(0, i - 1)],
      b = CP[i],
      c = CP[i + 1],
      d = CP[min(CP.length - 1, i + 2)]
    const len = hypot(c[0] - b[0], c[1] - b[1]),
      n = Math.ceil(len / 0.5)
    for (let j = i === 0 ? 0 : 1; j <= n; j++) {
      const u = j / n
      const x = cr(a[0], b[0], c[0], d[0], u),
        z = cr(a[1], b[1], c[1], d[1], u)
      // The drop over the falls is sharp: most of it happens in the middle of that stretch.
      const lu = b[2] - c[2] > 10 ? smooth((u - 0.3) / 0.4) : u
      s += hypot(x - px, z - pz)
      px = x
      pz = z
      SAMPLES.push({ x, z, L: b[2] + (c[2] - b[2]) * lu, W: b[3] + (c[3] - b[3]) * u, k: b[4] + (c[4] - b[4]) * u, s })
    }
  }
  for (let i = 0; i < SAMPLES.length; i++) {
    const a = SAMPLES[max(0, i - 1)],
      b = SAMPLES[min(SAMPLES.length - 1, i + 1)],
      l = hypot(b.x - a.x, b.z - a.z) || 1
    SAMPLES[i].dx = (b.x - a.x) / l
    SAMPLES[i].dz = (b.z - a.z) / l
  }
}
export const LENGTH = SAMPLES[SAMPLES.length - 1].s
const BOX = { x0: -720, x1: -440, z0: -400, z1: 120 }

// The nearest point on the river: { d, i, ...sample }. Null far from it.
export function nearest(x, z, reach = 130) {
  if (x < BOX.x0 || x > BOX.x1 || z < BOX.z0 || z > BOX.z1) return null
  let bi = -1,
    bd = Infinity
  for (let i = 0; i < SAMPLES.length; i += 8) {
    const p = SAMPLES[i],
      d = (p.x - x) ** 2 + (p.z - z) ** 2
    if (d < bd) {
      bd = d
      bi = i
    }
  }
  if (bd > (reach + 6) ** 2) return null
  for (let i = max(0, bi - 9); i < min(SAMPLES.length, bi + 10); i++) {
    const p = SAMPLES[i],
      d = (p.x - x) ** 2 + (p.z - z) ** 2
    if (d < bd) {
      bd = d
      bi = i
    }
  }
  return { ...SAMPLES[bi], d: sqrt(bd), i: bi }
}

// Otter Lake: a wobbly ellipse in the foothills south of the pass.
export const LAKE = { x: -574, z: 10, rx: 50, rz: 28 }
const wob = (a) => 1 + 0.07 * sin(3 * a + 1) + 0.04 * sin(5 * a + 2)
export function lakeE(x, z) {
  const dx = (x - LAKE.x) / LAKE.rx,
    dz = (z - LAKE.z) / LAKE.rz
  return hypot(dx, dz) / wob(atan2(dz, dx))
}
// A point on the contour lakeE = e at angle a.
export function lakePoint(a, e) {
  const r = e * wob(a)
  return [LAKE.x + cos(a) * r * LAKE.rx, LAKE.z + sin(a) * r * LAKE.rz]
}

// The trail leaves the pass at t = 333 (x = -550) on the south side.
export const TRAIL_T = 333
export const TRAIL_HALF = 3
export const CAMP = { x: -546, z: -18, r: 15 }
let trail = null
export function trailLine() {
  if (!trail) trail = [[-550, bend(TRAIL_T)], [-550.5, -62], [-549.5, -40], [-547.5, -26]]
  return trail
}
function segDist(x, z, a, b) {
  const vx = b[0] - a[0],
    vz = b[1] - a[1],
    l2 = vx * vx + vz * vz
  const u = sat(((x - a[0]) * vx + (z - a[1]) * vz) / l2)
  return hypot(x - a[0] - vx * u, z - a[1] - vz * u)
}
export function trailDist(x, z) {
  const l = trailLine()
  let d = Infinity
  for (let i = 0; i + 1 < l.length; i++) d = min(d, segDist(x, z, l[i], l[i + 1]))
  return d
}
// The jetty reaches from the camp's beach out into the lake.
export const JETTY = { x0: -551, z0: -8.5, x1: -561, z1: 1.5, half: 1.2, y: 0.42 }
let bridgeAt = null
export function bridge() {
  if (!bridgeAt) {
    let best = null
    for (const p of SAMPLES) {
      if (p.z < -125) continue
      const t = -217 - p.x,
        g = abs(p.z - bend(t))
      if (!best || g < best.g) best = { g, x: p.x, z: p.z, t, W: p.W, dx: p.dx, dz: p.dz }
    }
    bridgeAt = best
  }
  return bridgeAt
}

// Shape the valley: flatten the trail and the camp, then cut the river and the lake.
export function shapeLand(x, z, y) {
  if (x < BOX.x0 || x > BOX.x1 || z < BOX.z0 || z > BOX.z1) return y
  if (z > -95 && z < 60 && x > -640 && x < -500) {
    const td = trailDist(x, z)
    if (td < 40) y = -0.24 + (y + 0.24) * smooth((td - TRAIL_HALF - 2) / 16)
    const cd = hypot(x - CAMP.x, z - CAMP.z) - CAMP.r
    if (cd < 30) y = -0.24 + (y + 0.24) * smooth(cd / 14)
  }
  const e = lakeE(x, z)
  if (e < 2.6) y = min(y, e < 1 ? 0.08 - 4 * (1 - e) ** 0.6 : 0.08 + (e - 1) * 28 * 0.55)
  const n = nearest(x, z)
  if (n) {
    const { d, L, W, k } = n
    const bed = L - 1 - 0.12 * W
    let c = d < W ? bed + (L + 0.35 - bed) * (d / W) ** 2 : L + 0.35 + (d - W) * k
    c += (1 - smooth(n.s / 24)) * 30 // the spring: no channel before the source
    y = min(y, c)
  }
  return y
}
// How much a point is river bed or bank (for gravel colour on the terrain).
export function wetness(x, z) {
  let w = 0
  const n = nearest(x, z, 20)
  if (n) w = 1 - smooth((n.d - n.W) / 6)
  const e = lakeE(x, z)
  if (e < 1.3) w = max(w, 1 - smooth((e - 1) / 0.12))
  return w
}
// Keep trees, rocks and houses off the water, the trail and the camp.
export function clearOf(x, z, pad = 0) {
  if (x < BOX.x0 || x > BOX.x1 || z < BOX.z0 || z > BOX.z1) return true
  const n = nearest(x, z, 40 + pad)
  if (n && n.d < n.W + 3 + pad) return false
  if (n && n.L < 5 && n.d < n.W + 8 + pad) return false
  if (lakeE(x, z) < 1.08 + pad / 28) return false
  if (z > -100 && z < 60 && x > -640 && x < -500) {
    if (trailDist(x, z) < TRAIL_HALF + 3 + pad) return false
    if (hypot(x - CAMP.x, z - CAMP.z) < CAMP.r + 2 + pad) return false
  }
  return true
}

// Physics: the valley floor with a hole for the lake, and walls round the trail, camp and lake.
export function riverPhysics(phys) {
  const { fixed, M, G } = phys
  const X0 = -877.5,
    X1 = -262,
    Z0 = -170,
    Z1 = 50
  const L0 = -630,
    L1 = -518
  const floor = (a, b, z0, z1) => {
    if (z1 - z0 > 0.05) fixed((a + b) / 2, -0.83, (z0 + z1) / 2, (b - a) / 2, 1, (z1 - z0) / 2, 0, M.ground, G.GROUND)
  }
  floor(X0, L0, Z0, Z1)
  floor(L1, X1, Z0, Z1)
  for (let x = L0; x < L1; x += 2) {
    // The hole is where all of the strip is well inside the lake.
    let h0 = null,
      h1 = null
    for (let z = LAKE.z - LAKE.rz * 1.3; z <= LAKE.z + LAKE.rz * 1.3; z += 0.25) {
      if (max(lakeE(x, z), lakeE(x + 1, z), lakeE(x + 2, z)) < 0.96) {
        if (h0 === null) h0 = z
        h1 = z
      }
    }
    if (h0 === null) floor(x, x + 2, Z0, Z1)
    else {
      floor(x, x + 2, Z0, h0)
      floor(x, x + 2, h1, Z1)
    }
  }
  const wall = (x0, z0, x1, z1, h = 6) => {
    const len = hypot(x1 - x0, z1 - z0)
    fixed((x0 + x1) / 2, h / 2 - 1, (z0 + z1) / 2, len / 2 + 0.3, h / 2 + 1, 0.4, atan2(-(z1 - z0), x1 - x0))
  }
  // Trail sides, from the pass barrier down to the camp.
  const l = trailLine()
  for (const s of [-1, 1])
    for (let i = 0; i + 1 < l.length; i++) {
      const a = l[i],
        b = l[i + 1],
        len = hypot(b[0] - a[0], b[1] - a[1])
      const nx = -(b[1] - a[1]) / len,
        nz = (b[0] - a[0]) / len
      const off = TRAIL_HALF + 0.6
      let ax = a[0] + nx * off * s,
        az = a[1] + nz * off * s
      if (i === 0) az = max(az, bend(-217 - ax) + 7.2)
      const bx = b[0] + nx * off * s,
        bz = b[1] + nz * off * s
      if (hypot(bx - CAMP.x, bz - CAMP.z) < CAMP.r - 0.5 && i === l.length - 2) {
        // Stop where the trail meets the camp circle.
        const u = 1 - (CAMP.r - hypot(bx - CAMP.x, bz - CAMP.z)) / len
        wall(ax, az, ax + (bx - ax) * u, az + (bz - az) * u)
      } else wall(ax, az, bx, bz)
    }
  // The camp circle, open to the trail and to the lake.
  const N = 30
  for (let i = 0; i < N; i++) {
    const a0 = (i / N) * PI * 2,
      a1 = ((i + 1) / N) * PI * 2
    const x0 = CAMP.x + cos(a0) * CAMP.r,
      z0 = CAMP.z + sin(a0) * CAMP.r
    const x1 = CAMP.x + cos(a1) * CAMP.r,
      z1 = CAMP.z + sin(a1) * CAMP.r
    const mx = (x0 + x1) / 2,
      mz = (z0 + z1) / 2
    if (lakeE(mx, mz) < 1.06 || trailDist(mx, mz) < TRAIL_HALF + 0.8) continue
    wall(x0, z0, x1, z1)
  }
  // The lake shore everywhere outside the camp, across the river mouth too.
  const K = 56
  for (let i = 0; i < K; i++) {
    const [x0, z0] = lakePoint((i / K) * PI * 2, 1.06),
      [x1, z1] = lakePoint(((i + 1) / K) * PI * 2, 1.06)
    if (hypot((x0 + x1) / 2 - CAMP.x, (z0 + z1) / 2 - CAMP.z) < CAMP.r + 0.5) continue
    wall(x0, z0, x1, z1)
  }
  // The jetty deck.
  const jl = hypot(JETTY.x1 - JETTY.x0, JETTY.z1 - JETTY.z0)
  fixed(
    (JETTY.x0 + JETTY.x1) / 2,
    JETTY.y - 0.15,
    (JETTY.z0 + JETTY.z1) / 2,
    jl / 2,
    0.15,
    JETTY.half,
    atan2(-(JETTY.z1 - JETTY.z0), JETTY.x1 - JETTY.x0),
    M.ground,
    G.GROUND,
  )
  // Railings on the bridge's open sides keep you off the river where the road barrier ends.
  return { holes: true }
}

// ---------- Look ----------
function painted(geo, hex) {
  const c = new T.Color(hex),
    n = geo.attributes.position.count,
    a = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3)
  geo.setAttribute('color', new T.BufferAttribute(a, 3))
  return geo
}
const boxAt = (x, y, z, w, h, d, c, yaw = 0, pitch = 0) =>
  painted(new T.BoxGeometry(w, h, d).rotateX(pitch).rotateY(yaw).translate(x, y, z), c)

function glowSprite() {
  if (typeof document === 'undefined') return null
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const g = c.getContext('2d'),
    r = g.createRadialGradient(32, 32, 0, 32, 32, 32)
  r.addColorStop(0, 'rgba(255,255,255,1)')
  r.addColorStop(0.35, 'rgba(255,255,255,0.45)')
  r.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = r
  g.fillRect(0, 0, 64, 64)
  return new T.CanvasTexture(c)
}

export function buildRiver({ scene, ground, solids }) {
  // The flowing surface: a ribbon along the centre line.
  const pos = [],
    uv = [],
    foam = [],
    idx = []
  const step = 2
  let row = 0
  for (let i = 0; i < SAMPLES.length; i += step) {
    const p = SAMPLES[i]
    if (p.s < 18) continue
    const nx = -p.dz,
      nz = p.dx
    const prev = SAMPLES[max(0, i - 6)],
      next = SAMPLES[min(SAMPLES.length - 1, i + 6)]
    const drop = sat((prev.L - next.L) / 3.5)
    const half = p.W + 0.8,
      y = max(p.L, SEA) + (p.L <= SEA + 0.01 ? 0.035 : 0.06)
    for (const s of [-1, 1]) {
      pos.push(p.x + nx * half * s, y, p.z + nz * half * s)
      uv.push(s * half, p.s)
      foam.push(drop)
    }
    if (row > 0) {
      const a = (row - 1) * 2
      idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3)
    }
    row++
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setAttribute('foam', new T.Float32BufferAttribute(foam, 1))
  geo.setIndex(idx)
  geo.computeVertexNormals()
  const mat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    fog: true,
    uniforms: T.UniformsUtils.merge([T.UniformsLib.fog, { time: { value: 0 }, len: { value: LENGTH }, tint: { value: new T.Color(1, 1, 1) } }]),
    vertexShader: `attribute float foam; varying vec2 vUv; varying float vFoam; varying vec3 wp;
      #include <fog_pars_vertex>
      void main(){ vUv=uv; vFoam=foam; wp=(modelMatrix*vec4(position,1.)).xyz;
        vec4 mvPosition=viewMatrix*vec4(wp,1.); gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }`,
    fragmentShader: `uniform float time, len; uniform vec3 tint; varying vec2 vUv; varying float vFoam; varying vec3 wp;
      #include <fog_pars_fragment>
      float hash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
      void main(){
        float speed=1.3+vFoam*9.;
        vec2 p=vec2(vUv.x*.9, vUv.y*.35-time*speed);
        float a=noise(p*vec2(1.,1.))*.6+noise(p*vec2(2.3,2.7)+7.)*.4;
        float streak=smoothstep(.62,.85,noise(vec2(vUv.x*2.2, vUv.y*.12-time*speed*.4)));
        vec3 deep=vec3(.06,.2,.22), shallow=vec3(.16,.36,.33);
        vec3 c=mix(deep,shallow,a*.7);
        float f=clamp(vFoam*1.2,0.,1.);
        c=mix(c,vec3(.86,.92,.94),clamp(f*(.55+a*.6)+streak*.22,0.,1.));
        float alpha=wp.y<-.2? .42+streak*.25+f*.4 : .86+f*.14;
        if(vFoam>.99) alpha=.78+.22*a;
        alpha*=smoothstep(18.,30.,vUv.y)*(1.-smoothstep(len-16.,len-3.,vUv.y));
        c*=tint;
        gl_FragColor=vec4(c,alpha);
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`,
  })
  const ribbon = new T.Mesh(geo, mat)
  ribbon.renderOrder = 2
  scene.add(ribbon)
  // Silverfall: a curtain that leaves the lip and arcs out over the plunge pool.
  {
    let i0 = SAMPLES.findIndex((p) => p.s > 18 && p.L < FALLS.top - 0.4)
    const lip = SAMPLES[max(0, i0 - 2)]
    const pos = [],
      uv = [],
      foam = [],
      idx = [],
      R = 18
    for (let k = 0; k <= R; k++) {
      const f = k / R,
        y = lip.L + 0.05 - f * (lip.L - SEA + 0.05),
        out = 0.4 + 4.2 * sqrt(f),
        half = lip.W * (0.95 + 0.3 * f)
      for (const s of [-1, 1]) {
        pos.push(lip.x + lip.dx * out - lip.dz * half * s, y, lip.z + lip.dz * out + lip.dx * half * s)
        uv.push(s * half, lip.s + f * 34)
        foam.push(1)
      }
      if (k > 0) {
        const a = (k - 1) * 2
        idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2)
      }
    }
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
    g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
    g.setAttribute('foam', new T.Float32BufferAttribute(foam, 1))
    g.setIndex(idx)
    const sheetMat = mat.clone()
    sheetMat.uniforms = mat.uniforms
    sheetMat.side = T.DoubleSide
    const sheet = new T.Mesh(g, sheetMat)
    sheet.renderOrder = 3
    scene.add(sheet)
  }

  // Mist rising at the foot of Silverfall.
  const tex = glowSprite()
  const N = 44,
    mist = new T.BufferGeometry(),
    mp = new Float32Array(N * 3),
    life = Array.from({ length: N }, (_, i) => i / N)
  mist.setAttribute('position', new T.BufferAttribute(mp, 3))
  const mistMat = new T.PointsMaterial({ map: tex, size: 11, transparent: true, opacity: 0.14, depthWrite: false, color: 0xffffff, fog: true })
  const mistPts = new T.Points(mist, mistMat)
  mistPts.frustumCulled = false
  scene.add(mistPts)
  const seedA = Array.from({ length: N }, (_, i) => [sin(i * 12.9898) * 0.5 + 0.5, sin(i * 78.233) * 0.5 + 0.5])

  // Millrace Bridge: stone fascia under each parapet, piers in the river and abutments.
  const parts = []
  const b = bridge()
  const t0 = b.t - (b.W + 5),
    t1 = b.t + (b.W + 5)
  for (let t = t0; t < t1; t += 1) {
    const x = -217 - t - 0.5,
      zc = (bend(t) + bend(t + 1)) / 2,
      yaw = atan2(bend(t + 1) - bend(t), -1)
    const w = 6.25
    // Stone fascia under each parapet, with dark culvert arches between the piers.
    const k = (t - t0) % 4
    for (const s of [-1, 1]) {
      parts.push(boxAt(x, 0.0, zc + s * w, 1.04, 0.32, 0.5, 0x8d897b, -yaw + PI))
      parts.push(boxAt(x, -0.3, zc + s * (w - 0.05), 1.04, 0.3, 0.5, k === 0 ? 0x8d897b : 0x23282a, -yaw + PI))
    }
    parts.push(boxAt(x, -0.1, zc, 1.04, 0.3, w * 2, 0x55524a, -yaw + PI))
  }
  // Abutments: stone walls where the banks meet the bridge.
  for (const s of [-1, 1]) {
    const tt = b.t + s * (b.W + 1.5)
    const x = -217 - tt,
      zc = bend(tt)
    parts.push(boxAt(x, -0.6, zc, 1.6, 1.6, 14.5, 0x7d796d, atan2(bend(tt + 1) - bend(tt), -1)))
  }

  // The trail: a gravel surface, wooden fences on both sides.
  const l = trailLine()
  const gravel = []
  for (let i = 0; i + 1 < l.length; i++) {
    const a = l[i],
      c = l[i + 1],
      len = hypot(c[0] - a[0], c[1] - a[1]),
      yaw = atan2(c[0] - a[0], c[1] - a[1])
    const nx = (c[1] - a[1]) / len,
      nz = -(c[0] - a[0]) / len
    const sx = i === 0 ? a[0] : a[0],
      sz = i === 0 ? bend(-217 - a[0]) + 7 : a[1]
    const L = hypot(c[0] - sx, c[1] - sz)
    gravel.push(boxAt((sx + c[0]) / 2, -0.2, (sz + c[1]) / 2, TRAIL_HALF * 2, 0.12, L + 1, 0x9a8f78, yaw))
    for (const s of [-1, 1]) {
      for (let u = 0; u <= L; u += 2.4) {
        const px = sx + ((c[0] - sx) * u) / L + nx * (TRAIL_HALF + 0.6) * s,
          pz = sz + ((c[1] - sz) * u) / L + nz * (TRAIL_HALF + 0.6) * s
        if (hypot(px - CAMP.x, pz - CAMP.z) < CAMP.r) continue
        parts.push(boxAt(px, 0.35, pz, 0.14, 1.1, 0.14, 0x6a5038))
      }
      const mx = (sx + c[0]) / 2 + nx * (TRAIL_HALF + 0.6) * s,
        mz = (sz + c[1]) / 2 + nz * (TRAIL_HALF + 0.6) * s
      for (const h of [0.45, 0.8]) parts.push(boxAt(mx, h, mz, 0.06, 0.09, L, 0x8a6a48, yaw))
    }
  }
  // A sign at the trail head.
  {
    const x = -545.6,
      z = bend(-217 + 545.6) + 8.6
    parts.push(boxAt(x, 0.9, z, 0.12, 1.8, 0.12, 0x5a4330))
    parts.push(boxAt(x - 1.6, 0.9, z, 0.12, 1.8, 0.12, 0x5a4330))
    parts.push(boxAt(x - 0.8, 1.55, z, 2.1, 0.6, 0.08, 0x3d5a3a))
  }

  // The camp: tents, a fire ring, a picnic table, a canoe, lanterns and the jetty.
  const C = CAMP
  const tent = (x, z, yaw, c) => {
    const g = new T.CylinderGeometry(1.5, 1.5, 3.2, 3, 1).rotateZ(PI / 2).rotateY(yaw).translate(x, 0.55, z)
    parts.push(painted(g, c))
    solids.push([new T.Vector3(x, 0.8, z), 1.5, 0.8, 1.6, -yaw])
  }
  tent(C.x + 6, C.z - 7, 0.4, 0xd2873a)
  tent(C.x - 6, C.z - 8, -0.3, 0x3a7ab8)
  const fire = { x: C.x + 1, z: C.z - 1.5 }
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * PI * 2
    parts.push(boxAt(fire.x + cos(a) * 0.9, -0.08, fire.z + sin(a) * 0.9, 0.38, 0.3, 0.32, 0x77736c, a))
  }
  for (const a of [0.3, 1.9, 3.4]) parts.push(boxAt(fire.x, 0.02, fire.z, 1.1, 0.16, 0.16, 0x4a3524, a, 0.15))
  for (const [x, z, a] of [[fire.x + 2.6, fire.z, PI / 2], [fire.x - 2.6, fire.z + 0.4, PI / 2], [fire.x, fire.z - 2.7, 0]]) {
    parts.push(boxAt(x, 0.05, z, 2.2, 0.38, 0.42, 0x6b4c32, a))
    solids.push([new T.Vector3(x, 0.2, z), 1.1, 0.2, 0.21, -a])
  }
  // Picnic table.
  {
    const x = C.x - 7,
      z = C.z + 1
    parts.push(boxAt(x, 0.5, z, 2.2, 0.08, 0.9, 0x8a6a48))
    for (const s of [-1, 1]) parts.push(boxAt(x, 0.22, z + s * 0.8, 2.2, 0.06, 0.3, 0x8a6a48))
    for (const s of [-0.9, 0.9]) parts.push(boxAt(x + s, 0.1, z, 0.1, 0.8, 1.9, 0x6b5038))
    solids.push([new T.Vector3(x, 0.3, z), 1.1, 0.3, 1, 0])
  }
  // A canoe pulled up on the beach.
  parts.push(painted(new T.CapsuleGeometry(0.42, 3.4, 4, 8).scale(1, 0.55, 1).rotateZ(PI / 2).rotateY(0.9).translate(C.x + 7, -0.05, C.z + 8), 0xb8433a))
  // Lantern posts round the camp (the lanterns light up at night).
  const lanterns = []
  for (const a of [0.6, 2.2, 3.9, 5.2]) {
    const x = C.x + cos(a) * (C.r - 1.5),
      z = C.z + sin(a) * (C.r - 1.5)
    if (lakeE(x, z) < 1.1) continue
    parts.push(boxAt(x, 1.1, z, 0.14, 2.2, 0.14, 0x4a3a2c))
    lanterns.push([x, 2.25, z])
  }
  // The jetty: planks on posts.
  {
    const J = JETTY,
      len = hypot(J.x1 - J.x0, J.z1 - J.z0),
      yaw = atan2(J.x1 - J.x0, J.z1 - J.z0)
    const dx = (J.x1 - J.x0) / len,
      dz = (J.z1 - J.z0) / len
    for (let u = 0; u < len; u += 0.55)
      parts.push(boxAt(J.x0 + dx * u, J.y - 0.04, J.z0 + dz * u, J.half * 2, 0.08, 0.48, u % 1.1 < 0.5 ? 0x8f7454 : 0x84694a, yaw))
    for (let u = 0; u <= len; u += 2.5)
      for (const s of [-1, 1])
        parts.push(boxAt(J.x0 + dx * u - dz * s * (J.half - 0.1), -0.6, J.z0 + dz * u + dx * s * (J.half - 0.1), 0.2, 2, 0.2, 0x5a4330))
    lanterns.push([J.x1 - dz * 1, 1.35, J.z1 + dx * 1])
    parts.push(boxAt(J.x1 - dz * 1, 0.85, J.z1 + dx * 1, 0.1, 1, 0.1, 0x4a3a2c))
  }
  const mesh = new T.Mesh(mergeGeometries(parts), new T.MeshLambertMaterial({ vertexColors: true }))
  mesh.castShadow = mesh.receiveShadow = true
  scene.add(mesh)
  const gmesh = new T.Mesh(mergeGeometries(gravel), new T.MeshLambertMaterial({ vertexColors: true, map: ground?.map || null }))
  gmesh.receiveShadow = true
  scene.add(gmesh)

  // Fire and lanterns: unlit flames by day are dim, they glow at night.
  const flameMat = new T.MeshBasicMaterial({ color: 0xffa040, transparent: true, opacity: 0.9 })
  const flames = new T.Group()
  for (let i = 0; i < 4; i++) {
    const f = new T.Mesh(new T.ConeGeometry(0.22 - i * 0.03, 0.9 - i * 0.12, 6), flameMat)
    f.position.set(fire.x + (i % 2 ? 0.15 : -0.12), 0.45, fire.z + (i > 1 ? 0.12 : -0.1))
    flames.add(f)
  }
  scene.add(flames)
  const glowMat = new T.SpriteMaterial({ map: tex, color: 0xffb060, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0 })
  const glows = []
  const fireGlow = new T.Sprite(glowMat)
  fireGlow.position.set(fire.x, 0.9, fire.z)
  fireGlow.scale.setScalar(4.5)
  scene.add(fireGlow)
  const lampMat = new T.MeshBasicMaterial({ color: 0xffd9a0 })
  for (const [x, y, z] of lanterns) {
    const m = new T.Mesh(new T.BoxGeometry(0.28, 0.36, 0.28), lampMat)
    m.position.set(x, y, z)
    scene.add(m)
    const g = new T.Sprite(glowMat)
    g.position.set(x, y, z)
    g.scale.setScalar(1.4)
    scene.add(g)
    glows.push(g)
  }

  let clock = 0
  const fallsTop = FALLS.top
  return {
    ribbon,
    fire,
    update(dt, { tint, lights, camPos }) {
      clock += dt
      mat.uniforms.time.value = clock
      if (tint) mat.uniforms.tint.value.copy(tint)
      // Mist puffs rise and spread from the plunge pool.
      const near = !camPos || hypot(camPos.x - FALLS.x, camPos.z - FALLS.z) < 600
      mistPts.visible = near
      if (near)
        for (let i = 0; i < N; i++) {
          life[i] += dt * 0.25
          if (life[i] > 1) life[i] -= 1
          const u = life[i],
            [a, r] = seedA[i]
          mp[i * 3] = FALLS.x + cos(a * 6.28) * (1 + u * 7 * r)
          mp[i * 3 + 1] = SEA + 0.5 + u * (fallsTop * 0.35) + sin(clock + i) * 0.3
          mp[i * 3 + 2] = FALLS.z + 2 + sin(a * 6.28) * (1 + u * 5 * r) + u * 3
        }
      mist.attributes.position.needsUpdate = true
      mistMat.opacity = 0.13 * (tint ? Math.max(0.25, tint.r) : 1)
      // The fire flickers; it and the lanterns glow brighter at night.
      const flick = 0.85 + 0.15 * sin(clock * 13) * sin(clock * 7.3)
      flames.children.forEach((f, i) => {
        f.scale.y = 0.8 + 0.35 * sin(clock * (9 + i * 2.3) + i)
      })
      flameMat.color.setRGB(1, 0.55 + 0.1 * flick, 0.2)
      glowMat.opacity = (0.05 + 0.4 * lights) * flick
      lampMat.color.setRGB(0.45 + 0.55 * lights, 0.4 + 0.45 * lights, 0.3 + 0.32 * lights)
    },
  }
}

// Pines round the lake and up the gorge, kept off the water and the camp.
export function riverPines(ground) {
  const list = []
  let n = 0
  for (let i = 0; i < 1400 && list.length < 260; i++) {
    const r1 = (sin(i * 91.7) * 43758.5453) % 1,
      r2 = (sin(i * 47.3 + 1) * 24634.6345) % 1,
      r3 = (sin(i * 13.1 + 2) * 12345.678) % 1
    let x, z
    if (i % 3 === 0) {
      const [px, pz] = lakePoint(abs(r1) * PI * 2, 1.25 + abs(r2) * 1.1)
      x = px
      z = pz
    } else {
      const p = SAMPLES[Math.floor(abs(r1) * SAMPLES.length)]
      const side = r2 > 0 ? 1 : -1,
        off = p.W + 6 + abs(r3) * 34
      x = p.x - p.dz * off * side
      z = p.z + p.dx * off * side
    }
    if (!clearOf(x, z, 2)) continue
    if (z > -105 && z < -80 && x > -600 && x < -530) continue // the pass road
    const y = ground(x, z)
    if (y < 0.1) continue
    n++
    const h = 8 + abs(r3) * 8
    list.push([x, y - 0.4, z, h, 0.75 + abs(r2) * 0.35])
  }
  return list
}
