import { buildHighlands } from './highlands.js'
import { buildScenery, plantPines } from './scenery.js'
import { buildVillage } from './village.js'
import { buildRiver, riverPines } from './river.js'
import { landscape } from './highlands.js'
import { addSway } from './sway.js'
import * as T from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { startGame } from './game.js'
// Harbor Point. Positions and measurements are in metres.
const scene = new T.Scene(),
  cam = new T.PerspectiveCamera(32, 1, 0.16, 3000),
  V = T.Vector3,
  PI = Math.PI,
  tau = 2 * PI
const $ = (s) => document.querySelector(s)
let renderer
try {
  renderer = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
} catch (e) {
  $('#msg').textContent = 'This scene requires WebGL 2. Enable hardware acceleration in your browser.'
  throw e
}
document.body.prepend(renderer.domElement)
renderer.shadowMap.enabled = true
renderer.shadowMap.type = T.PCFShadowMap
renderer.shadowMap.autoUpdate = false
renderer.shadowMap.needsUpdate = true
scene.background = new T.Color(0xb2d1e6)
scene.fog = new T.FogExp2(0xa5c2dc, 0.00102)
const sun = new T.DirectionalLight(0xfff2dc, 2.63)
sun.position.set(-196, 249, -142)
sun.target.position.set(15, 0, -96)
sun.castShadow = true
sun.shadow.mapSize.set(4096, 4096)
Object.assign(sun.shadow.camera, { left: -205, right: 205, bottom: -198, top: 198, near: 25, far: 660 })
sun.shadow.bias = -0.00014
sun.shadow.normalBias = 0.075
const hemi = new T.HemisphereLight(0xd9e8ff, 0xe1d1b7, 1.25)
scene.add(sun, sun.target, hemi)
// Shared values that the day/night and weather systems drive.
const glow = { value: 0 }
const solids = [],
  lampHeads = [],
  driveways = []
let seed = 299167
function rand() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
  return seed / 4294967296
}
const R = (a, b) => a + (b - a) * rand(),
  pick = (a) => a[Math.floor(rand() * a.length)],
  col = (c) => new T.Color(c),
  light = (c, f) => col(c).multiplyScalar(f)
function texture(n, draw) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = n
  const c = canvas.getContext('2d')
  draw(c, n)
  const t = new T.CanvasTexture(canvas)
  t.wrapS = t.wrapT = T.RepeatWrapping
  t.colorSpace = T.SRGBColorSpace
  t.anisotropy = 4
  return t
}
function grain(c, n, amount) {
  const img = c.getImageData(0, 0, n, n),
    p = img.data
  for (let i = 0; i < p.length; i += 4) {
    const d = R(-amount, amount)
    for (let j = 0; j < 3; j++) p[i + j] += d
  }
  c.putImageData(img, 0, 0)
}
function mottled(strength) {
  return texture(512, (c, n) => {
    c.fillStyle = '#efefef'
    c.fillRect(0, 0, n, n)
    for (let f = 8; f <= 256; f *= 2) {
      let buf = document.createElement('canvas')
      buf.width = buf.height = f
      let a = buf.getContext('2d')
      for (let i = 0; i < f; i++)
        for (let j = 0; j < f; j++) {
          const v = Math.floor(R(0, 255))
          a.fillStyle = 'rgb(' + [v, v, v] + ')'
          a.fillRect(i, j, 1, 1)
        }
      c.globalAlpha = strength / (Math.log2(f) * 0.4)
      c.drawImage(buf, 0, 0, n, n)
    }
    c.globalAlpha = 1
    grain(c, n, 10)
  })
}
const mat = (map = null, o = {}) =>
  new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide, map, ...o })
const plain = mat(),
  road = mat(mottled(0.054)),
  grass = mat(mottled(0.14)),
  sand = mat(mottled(0.067))
const shingles = mat(
  texture(256, (c, n) => {
    for (let j = 0; j < 24; j++)
      for (let i = -1; i < 13; i++) {
        const v = R(208, 247) | 0
        c.fillStyle = 'rgb(' + [v, v, v] + ')'
        c.fillRect(((i + (j % 2) * 0.5) * n) / 12, (j * n) / 24, 23, 12)
        c.fillStyle = '#0002'
        c.fillRect(((i + (j % 2) * 0.5) * n) / 12, (j * n) / 24, 21.4, 1)
      }
    grain(c, n, 12)
  }),
)
// One repeated window bay with masonry, recessed glazing, trim and a projecting sill.
const bays = new Map()
function bay(color, type) {
  const key = color + '-' + type
  if (bays.has(key)) return bays.get(key)
  const m = mat(
    texture(256, (c, n) => {
      const fill = (x, y, w, h, k) => {
        c.fillStyle = k
        c.fillRect(x, y, w, h)
      }
      fill(0, 0, n, n, color)
      if (type === 'wood') {
        for (let i = 0; i < 21; i++) {
          fill(0, i * 12, 256, 1.7, '#1124333a')
          fill(0, i * 12 + 2, 256, 1, '#fff5')
        }
      } else if (type !== 'shop') {
        for (let j = 0; j < 32; j++)
          for (let i = -1; i < 12; i++) {
            const x = ((i + (j % 2) / 2) * 256) / 12,
              y = j * 8
            fill(x, y, 21.5, 8, '#f4e3c321')
            fill(x + 0.6, y + 1, 20.6, 7, rand() < 0.5 ? '#261c1c18' : '#28151828')
          }
      }
      const w = type === 'shop' ? 222 : type === 'hotel' ? 104 : 94,
        x = (256 - w) * 0.5,
        y = type === 'shop' ? 22 : 44,
        h = type === 'shop' ? 204 : 145
      const g = c.createLinearGradient(0, 0, 0, 48)
      g.addColorStop(0, '#17142055')
      g.addColorStop(1, '#17142000')
      fill(0, 0, 256, 48, g)
      fill(x - 9, y - 5, w + 18, h + 26, '#231b2066')
      fill(x - 6, y - 7, w + 12, h + 14, '#e5dbbf')
      fill(x, y, w, h, '#1b2228')
      const sky = c.createLinearGradient(0, y, 0, y + h)
      sky.addColorStop(0, '#192637')
      sky.addColorStop(0.55, '#405367')
      sky.addColorStop(0.57, '#243442')
      sky.addColorStop(1, '#172331')
      fill(x + 7, y + 7, w - 14, h - 14, sky)
      fill(x + 8, y + 9, 10, h - 18, '#fffdde38')
      fill(x + w - 17, y + 9, 8, h - 18, '#fff8ed2b')
      fill(x, y + h * 0.46, w, 5, '#b3b5ac')
      fill(126, y, 4, h, '#9fa8a3')
      fill(x - 10, y + h + 6, w + 20, 7, '#ede6d3')
      fill(x - 10, y + h + 13, w + 20, 5, '#261f222f')
      grain(c, n, 9)
    }),
  )
  // At night a random share of windows lights up. Each window is one texture repeat,
  // so the repeat index plus a coarse world cell picks which windows are lit.
  const win =
    type === 'hotel'
      ? new T.Vector4(83 / 256, 0.289, 173 / 256, 0.801)
      : new T.Vector4(88 / 256, 0.289, 168 / 256, 0.801)
  m.onBeforeCompile = (shader) => {
    shader.uniforms.uGlow = glow
    shader.uniforms.uWin = { value: win }
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWP;')
      .replace(
        '#include <project_vertex>',
        '#include <project_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz;',
      )
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        '#include <common>\nvarying vec3 vWP;\nuniform float uGlow;\nuniform vec4 uWin;',
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        #ifdef USE_MAP
        if (uGlow > 0.001) {
          vec2 f = fract(vMapUv), cell = floor(vMapUv);
          float inside = step(uWin.x, f.x) * step(f.x, uWin.z) * step(uWin.y, f.y) * step(f.y, uWin.w);
          float h = fract(sin(dot(cell + floor(vWP.xz / 37.0) * vec2(7.13, 3.71), vec2(12.9898, 78.233))) * 43758.5453);
          float lit = step(0.46, h) * inside * uGlow;
          vec3 warm = mix(vec3(1.0, 0.66, 0.32), vec3(1.0, 0.86, 0.58), fract(h * 7.0));
          totalEmissiveRadiance += warm * lit * (0.75 + 0.25 * f.y);
        }
        #endif`,
      )
  }
  m.customProgramCacheKey = () => 'bay-glow'
  bays.set(key, m)
  return m
}
// Batch static triangles and instance repeated solid details.
const unit = new T.BoxGeometry(),
  pole = new T.CylinderGeometry(1, 1, 1, 8),
  orb = new T.IcosahedronGeometry(1, 0)
const instances = new Map(),
  chunks = new Map(),
  solid = new T.MeshLambertMaterial()
let ox = 0,
  oz = 0,
  angle = 0,
  cs = 1,
  sn = 0
function at(x, z, a = 0) {
  ox = x
  oz = z
  angle = a
  cs = Math.cos(a)
  sn = Math.sin(a)
}
function p(x, y, z) {
  return new V(ox + x * cs + z * sn, y, oz - x * sn + z * cs)
}
const Y = new V(0, 1, 0)
function inst(g, pos, q, w, h, d, c) {
  if (!instances.has(g)) instances.set(g, [])
  instances.get(g).push([new T.Matrix4().compose(pos, q, new V(w, h, d)), col(c)])
}
function B(x, y, z, w, h, d, c, a = 0) {
  inst(unit, p(x, y, z), new T.Quaternion().setFromAxisAngle(Y, angle + a), w, h, d, c)
  // Large solid boxes (towers, garages, kiosks) also become physics colliders.
  if (w > 2.5 && d > 2.5 && h > 2) solids.push([p(x, y, z), w / 2, h / 2, d / 2, angle + a])
}
function rock(x, y, z, w, h, d, c) {
  inst(orb, p(x, y, z), new T.Quaternion().setFromAxisAngle(Y, R(0, tau)), w, h, d, c)
}
function line(a, b, r, c, g = pole) {
  const A = p(...a),
    D = p(...b).sub(A),
    len = D.length()
  inst(g, A.addScaledVector(D, 0.5), new T.Quaternion().setFromUnitVectors(Y, D.normalize()), r, len, r, c)
}
function face(pts, c, m = plain, u = 1, v = 1) {
  if (!chunks.has(m)) chunks.set(m, { pos: [], uv: [], color: [] })
  const data = chunks.get(m),
    tint = col(c),
    verts = pts.map((a) => p(...a)),
    uv = [
      [0, 0],
      [u, 0],
      [u, v],
      [0, v],
    ]
  for (let i of pts.length === 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]) {
    const A = verts[i]
    data.pos.push(A.x, A.y, A.z)
    data.uv.push(...uv[i])
    data.color.push(tint.r, tint.g, tint.b)
  }
}
function ground(x, z, w, d, y, c, m = plain, s = 10) {
  face(
    [
      [x - w / 2, y, z + d / 2],
      [x + w / 2, y, z + d / 2],
      [x + w / 2, y, z - d / 2],
      [x - w / 2, y, z - d / 2],
    ],
    c,
    m,
    w / s,
    d / s,
  )
}
function finish() {
  for (let [g, arr] of instances) {
    const mesh = new T.InstancedMesh(g, solid, arr.length)
    arr.forEach(([a, c], i) => {
      mesh.setMatrixAt(i, a)
      mesh.setColorAt(i, c)
    })
    mesh.castShadow = mesh.receiveShadow = true
    scene.add(mesh)
  }
  for (let [m, data] of chunks) {
    const g = new T.BufferGeometry()
    for (let [k, n, a] of [
      ['position', 3, data.pos],
      ['uv', 2, data.uv],
      ['color', 3, data.color],
    ])
      g.setAttribute(k, new T.Float32BufferAttribute(a, n))
    g.computeVertexNormals()
    const mesh = new T.Mesh(g, m)
    mesh.castShadow = ![grass, sand, road, shade].includes(m)
    mesh.receiveShadow = true
    scene.add(mesh)
  }
  instances.clear()
  chunks.clear()
}
const shade = mat(
  texture(64, (c, n) => {
    const g = c.createRadialGradient(32, 32, 0, 32, 32, 32)
    g.addColorStop(0, '#141d17ce')
    g.addColorStop(0.55, '#141c1565')
    g.addColorStop(1, '#141c1500')
    c.fillStyle = g
    c.fillRect(0, 0, n, n)
  }),
  { transparent: true, depthWrite: false, opacity: 0.72 },
)
function ao(x, z, w, d, y = 0.221) {
  ground(x, z, w, d, y, 0xffffff, shade, 1)
  let u = chunks.get(shade).uv
  u.splice(-12, 12, 0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1)
}
// Shoreline and the broad, shallow belt of sand.
const islandMats = []
const shore = (x) => 29 - 0.00208 * Math.max(x + 42, 0) ** 2
const tangent = (x) => Math.atan(0.00416 * Math.max(0, x + 42))
const edge = (x) => shore(x) + 5.5 / Math.cos(tangent(x))
function island(pad, y, c, m) {
  let pts = []
  for (let x = -215; x <= 205; x += 3) pts.push([x, edge(x) + pad * (1 + Math.sin(x * 0.042) * 0.075)])
  for (let j = 0; j <= 40; j++) {
    let t = (j * PI) / 2 / 40
    pts.push([
      205 + pad * 0.8 + (35 + pad * 0.2) * Math.sin(t),
      edge(205) + pad - (60 + pad) * (1 - Math.cos(t)),
    ])
  }
  pts.push(
    [240 + pad, -240],
    [202 + pad, -291 - pad],
    [90, -316 - pad],
    [-125, -335 - pad],
    [-223 - pad, -279 - pad],
    [-253 - pad, -93],
    [-244 - pad, 10],
    [-215 - pad * 0.4, 32 + pad],
  )
  const shape = new T.Shape(pts.map(([x, z]) => new T.Vector2(x, -z)))
  const geo = new T.ShapeGeometry(shape)
  geo.rotateX(-PI / 2)
  const uv = geo.attributes.uv
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 19, uv.getY(i) / 19)
  const mesh = new T.Mesh(geo, new T.MeshLambertMaterial({ map: m.map, color: c, side: T.DoubleSide }))
  islandMats.push(mesh.material)
  mesh.position.y = y
  mesh.receiveShadow = true
  scene.add(mesh)
}
island(37, -0.24, 0xe6cfab, sand)
island(0, 0.01, 0xa2ae74, grass)
const waterUniform = { value: 0 }
const water = new T.Mesh(
  new T.PlaneGeometry(4500, 4500),
  new T.ShaderMaterial({
    uniforms: {
      time: waterUniform,
      uFogD: { value: 0 },
      uTint: { value: new T.Color(1, 1, 1) },
      uFog: { value: new T.Color(0.5, 0.66, 0.82) },
      uGlint: { value: new T.Vector4(0, 1, 0, 0) },
    },
    vertexShader: `varying vec3 wp; void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,
    fragmentShader: `varying vec3 wp; uniform float time, uFogD; uniform vec3 uTint, uFog; uniform vec4 uGlint;
 float hash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){
 vec2 p=wp.xz;float d=distance(cameraPosition,wp);
 float r=max(p.x+42.,0.);
 float s=p.y-66.+.00208*r*r-5.5*sqrt(1.+.00416*.00416*r*r)-2.775*sin(p.x*.042)+1.7*(noise(p*.27)-.5);
 float coast=(1.-smoothstep(2.,64.,s))*smoothstep(-12.,1.,s)*(1.-smoothstep(205.,252.,p.x))*smoothstep(-255.,-214.,p.x);
 float a=noise(p*vec2(.42,2.4)+time*.38)+.5*noise(p*vec2(.76,4.6)-time*.39)+.24*noise(p*vec2(1.7,9.)+time*.6);
 vec3 color=mix(vec3(.056,.151,.278),vec3(.19,.418,.363),coast);
 color=mix(color,vec3(.68,.60,.405),coast*(1.-smoothstep(0.,11.,s))*.86);
 color+=((a-.82)*.059+smoothstep(1.28,1.59,a)*.17)*exp(-d*.004);
 color+=.018*(noise(p*vec2(.033,.48)+.155*time)-.5);
 color*=uTint;
 vec3 vd=normalize(wp-cameraPosition), rd=reflect(vd,normalize(vec3((a-.9)*.035,1.,(noise(p*.6+time*.5)-.5)*.05)));
 color+=uGlint.w*pow(max(dot(rd,uGlint.xyz),0.),180.)*vec3(1.,.93,.8);
 color=mix(color,uFog,max(1.-exp(-d*.00061),1.-exp(-pow(uFogD*d,2.))));
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
 }`,
  }),
)
water.rotation.x = -PI / 2
water.position.y = -0.32
scene.add(water)

// Broadleaf trees. Each crown uses a set of small cutout sprays with radial normals.
const leaves = texture(128, (c, n) => {
  for (let k = 0; k < 46; k++) {
    let a = R(0, tau),
      r = R(0, 46),
      x = 64 + Math.sin(a) * r,
      y = 64 + Math.cos(a) * r
    for (let j = 0; j < 26; j++) {
      let v = R(164, 255) | 0
      c.fillStyle = 'rgb(' + [v, v, v] + ')'
      c.beginPath()
      c.ellipse(x + R(-12, 12), y + R(-12, 12), R(1, 3.7), R(2, 5.8), R(0, PI), 0, tau)
      c.fill()
    }
  }
})
const leafMat = mat(leaves, { alphaTest: 0.31 })
leafMat.onBeforeCompile = (shader) => {
  shader.fragmentShader = shader.fragmentShader.replace(
    '#include <normal_fragment_maps>',
    '#include <normal_fragment_maps>\n normal *= faceDirection;',
  )
}
addSway(leafMat, 0.03)
const trees = []
function tree(x, z, h = R(7.5, 13)) {
  h *= 1.13
  const pos = p(x, 0.17, z)
  trees.push([pos, h, pick([0x456934, 0x52782d, 0x3c632e, 0x657d36, 0x335e37, 0x41652b, 0x698942])])
  line([x, 0.1, z], [x, h * 0.69, z], h * 0.018, 0x59493a)
  if (h > 5)
    for (let i = 0; i < 3; i++)
      line([x, h * 0.28, z], [x + R(-0.15, 0.15) * h, h * 0.61, z + R(-0.15, 0.15) * h], h * 0.009, 0x534739)
  ao(x, z, h * 0.98, h * 0.89, 0.226)
}
function forest() {
  for (let k = 0; k < 5; k++) {
    let data = [],
      norm = [],
      uv = [],
      tint = []
    const radius = R(0.255, 0.37)
    for (let j = 0; j < 112; j++) {
      let t = R(0, tau),
        b = R(-1, 1),
        s = Math.sqrt(1 - b * b),
        r = radius * R(0.48, 1.03)
      let dir = new V(Math.cos(t) * s, b, Math.sin(t) * s),
        center = new V(dir.x * r, 0.654 + b * 0.313 * R(0.53, 1.03), dir.z * r)
      let w = R(0.087, 0.154),
        q = new T.Quaternion().setFromEuler(new T.Euler(R(0, PI), R(0, PI), R(0, PI)))
      let a = new V(w, 0, 0).applyQuaternion(q),
        u = new V(0, w, 0).applyQuaternion(q)
      let color = R(0.78, 1.29) * (0.88 + b * 0.48)
      for (let [x, y] of [
        [0, 0],
        [1, 0],
        [1, 1],
        [0, 0],
        [1, 1],
        [0, 1],
      ]) {
        let pt = center
          .clone()
          .addScaledVector(a, x * 2 - 1)
          .addScaledVector(u, y * 2 - 1)
        data.push(...pt.toArray())
        norm.push(
          ...dir
            .clone()
            .add(new V(0, 0.48, 0))
            .normalize()
            .toArray(),
        )
        uv.push(x, y)
        tint.push(color, color, color)
      }
    }
    const g = new T.BufferGeometry()
    for (let [n, arr, m] of [
      ['position', data, 3],
      ['normal', norm, 3],
      ['uv', uv, 2],
      ['color', tint, 3],
    ])
      g.setAttribute(n, new T.Float32BufferAttribute(arr, m))
    let group = trees.filter((_, i) => i % 5 === k),
      mesh = new T.InstancedMesh(g, leafMat, group.length)
    group.forEach(([pos, h, c], i) => {
      mesh.setMatrixAt(i, new T.Matrix4().makeScale(h, h, h).setPosition(pos))
      mesh.setColorAt(i, col(c))
    })
    mesh.castShadow = mesh.receiveShadow = true
    scene.add(mesh)
  }
}
function bush(x, z, r = 0.78) {
  for (let i = -1; i <= 1; i++)
    rock(
      x + i * r * 0.45,
      r * 0.52 + 0.19,
      z + R(-0.18, 0.18),
      r * 0.7,
      r * R(0.58, 0.98),
      r * 0.7,
      pick([0x537637, 0x759549, 0x395932, 0x506731]),
    )
  ao(x, z, r * 3, r * 2)
}
const curb = 0xc6c1ae,
  tar = 0x717273,
  iron = 0x4a5254,
  white = 0xf3ecdb
const streets = [-198, -148, -95, -42, 18, 73, 128, 184],
  rows = [-13, -55, -96, -137, -193, -246]
function ribbon(start, end, near, far, h, c, m) {
  for (let x = start; x < end; x += 2) {
    const a = Math.min(x + 2, end),
      f = (x, k) => shore(x) + k / Math.cos(tangent(x))
    face(
      [
        [x, h, f(x, far)],
        [a, h, f(a, far)],
        [a, h, f(a, near)],
        [x, h, f(x, near)],
      ],
      c,
      m,
      0.19,
      (far - near) * 0.1,
    )
  }
}
ribbon(-215, 205, -7.6, 5.45, 0.117, curb, road)
ribbon(-215, 205, -5, 5.35, 0.14, tar, road)
ribbon(-215, 205, -5.24, -5, 0.155, 0xe2dfcf, plain)
function lamp(x, z, a = 0) {
  const k = Math.cos(a),
    l = Math.sin(a)
  lampHeads.push([x, z, x + l * 1.26, z + k * 1.26])
}
function street(x, z, w, d, major, y) {
  ground(x, z, w + 3.7, d + 3.7, y, curb, road)
  ground(x, z, w, d, y + 0.023, tar, road)
  if (major) for (let i of [-0.135, 0.135]) ground(x, z + i, w, 0.093, y + 0.038, 0xfbe0a3)
}
for (let z of rows) {
  let end = Math.min(211, Math.sqrt((29 - z - 11) / 0.00208) - 42)
  street((-217 + end) * 0.5, z, end + 217, z === -96 ? 13 : 8, z === -96, 0.074)
  for (let x = -212; x < end - 4; x += 21)
    if (streets.every((i) => Math.abs(i - x) > 6)) lamp(x, z + (z === -96 ? 7.2 : 4.5), PI)
}
for (let x of streets) {
  let end = shore(x),
    start = -274
  street(x, (start + end) / 2, 8, end - start, false, 0.083)
  for (let z of [...rows, end]) {
    if (z > end) continue
    let h = z === end ? 6 : z === -96 ? 7.5 : 5
    for (let i = -4; i <= 4; i++) ground(x + i * 0.84, z - h, 0.38, 1.63, 0.168, white)
    if (z !== end) for (let i = -4; i <= 4; i++) ground(x + 5.4, z + i * 0.84, 1.6, 0.36, 0.165, white)
  }
}
for (let x = -210; x < 201; x += 7) {
  if (streets.some((s) => Math.abs(x - s) < 6)) continue
  at(x, shore(x), tangent(x))
  ground(0, 0, 3.28, 0.115, 0.159, 0xffe6a1)
  at(0, 0)
}
for (let x = -213; x <= 195; x += 18) lamp(x, shore(x) + 4.92 / Math.cos(tangent(x)), PI + tangent(x))
function lot(x, z, w, d, color = 0x96a366) {
  ground(x, z, w, d, 0.174, 0xc9bfae, road)
  ground(x, z, w - 1.9, d - 1.9, 0.185, color, grass)
}
// Building primitives
function walls(x, z, w, d, y, h, floors, c, type = 'brick', size = 3.1) {
  const m = bay(c, type),
    a = x - w / 2,
    b = x + w / 2,
    l = z - d / 2,
    r = z + d / 2
  for (let [x1, z1, x2, z2, k] of [
    [a, r, b, r, w],
    [b, r, b, l, d],
    [b, l, a, l, w],
    [a, l, a, r, d],
  ]) {
    face(
      [
        [x1, y, z1],
        [x2, y, z2],
        [x2, y + h, z2],
        [x1, y + h, z1],
      ],
      0xffffff,
      m,
      Math.max(1, Math.round(k / size)),
      floors,
    )
  }
  B(x, y + 0.12, z, w + 0.15, 0.27, d + 0.15, 0x888078)
  B(x, y + h - 0.075, z, w + 0.32, 0.21, d + 0.32, 0xe8dfcc)
  solids.push([p(x, y + h / 2 + 1, z), w / 2 + 0.08, h / 2 + 1, d / 2 + 0.08, angle])
}
const roofs = [0x494b50, 0x57453b, 0x633f33, 0x394551, 0x644a48, 0x4c4745, 0x754d40]
function roof(x, z, w, d, y, h, c, hip = false, wall = 0xe1d5bc) {
  let l = x - w / 2,
    r = x + w / 2,
    a = z + d / 2,
    b = z - d / 2,
    s = hip ? Math.min(d * 0.33, w * 0.42) : 0
  const L = [l, y, a],
    Rr = [r, y, a],
    A = [l, y, b],
    D = [r, y, b],
    M = [x, y + h, a - s],
    N = [x, y + h, b + s]
  face([L, M, N, A], c, shingles, w / 7, d / 4)
  face([Rr, D, N, M], c, shingles, d / 4, w / 7)
  face([L, Rr, M], hip ? c : wall, hip ? shingles : plain, w / 4, h / 3)
  face([D, A, N], hip ? c : wall, hip ? shingles : plain, w / 4, h / 3)
  line(M, N, 0.092, light(c, 1.24))
  for (let [i, j] of [
    [L, M],
    [Rr, M],
    [A, N],
    [D, N],
  ])
    line(i, j, 0.102, hip ? light(c, 1.27) : 0xe2dac8)
}
// Every front door in the world, for walk-in interiors: [x, z, facing angle].
const doors = []
function entry(x, z, y = 0, trim = 0xe5dfca) {
  {
    const d = p(x, 0, z + 1.2)
    doors.push([+d.x.toFixed(2), +d.z.toFixed(2), +angle.toFixed(4)])
  }
  B(x, y + 1.43, z, 1.47, 2.56, 0.21, trim)
  B(x, y + 1.39, z + 0.14, 1.15, 2.34, 0.16, 0x463d34)
  B(x, y + 1.9, z + 0.23, 0.82, 0.85, 0.05, 0x2c4151)
  for (let i = 0; i < 3; i++)
    B(x, y + 0.26 + i * 0.1, z + 0.89 - i * 0.23, 1.93, 0.18, 1.27 - i * 0.32, 0xbdb7a6)
}
const palette = [
  '#8cb59e',
  '#e0d9be',
  '#a2876e',
  '#a76a54',
  '#7a989a',
  '#ced4d6',
  '#735350',
  '#d4bf8c',
  '#a5b1ac',
  '#64869a',
  '#977363',
  '#e4dfd0',
]
function home(x, z, a = 0, front = false, idx = -1) {
  at(x, z, a)
  const w = R(7.6, 9.95),
    d = R(8, 11.2),
    f = front ? 2 : pick([1, 2, 2, 2]),
    h = f * 3.04 + 0.33
  const c = idx >= 0 ? palette[idx % palette.length] : pick(palette),
    k0 = pick(roofs),
    k = front && idx === 0 ? 0x36434b : k0,
    hip = rand() < 0.38
  ground(0, -2, 13.2, 23, 0.19, 0x9aa76d, grass)
  ground(w * 0.5 + 1.8, 2.5, 3.14, 16, 0.209, 0xcac2b2, road)
  driveways.push([p(w * 0.5 + 1.8, 0.2, 4.5), angle + PI / 2])
  ground(0, d / 2 + 2, 1.55, 5.5, 0.21, 0xdfd3bd, road)
  ao(0, 0, w * 1.8, d * 1.7)
  walls(0, 0, w, d, 0.25, h, f, c, hip ? 'brick' : 'wood', 2.75)
  roof(0, 0, w + 0.62, d + 0.67, h + 0.27, R(2.55, 3.93), k, hip, c)
  if (!hip) {
    B(0, h + 1.39, d * 0.5 + 0.37, 1.02, 1.21, 0.14, white)
    B(0, h + 1.4, d * 0.5 + 0.46, 0.77, 0.98, 0.1, 0x273540)
  }
  for (let s of [-1, 1]) B(s * (w / 2 - 0.04), h / 2 + 0.26, d * 0.5, 0.19, h, 0.2, 0xebddc5)
  let t = rand() < 0.5 ? 1 : -1
  B(t * w * 0.29, h + 0.65, -1, 0.84, 5, 0.93, 0x915a47)
  B(t * w * 0.29, h + 3.16, -1, 1.05, 0.26, 1.12, 0xc0a386)
  entry(0, d * 0.5)
  if (rand() < 0.77) {
    let a = rand() < 0.5 ? w * 0.85 : 3.5
    B(0, 3.07, d / 2 + 0.93, a, 0.21, 2.36, 0xe1dbc8)
    B(0, 3.23, d * 0.5 + 0.93, a + 0.24, 0.16, 2.45, k)
    B(0, 0.39, d * 0.5 + 0.85, a, 0.36, 1.92, 0xb5aba0)
    for (let s of [-1, 1]) {
      B(s * (a / 2 - 0.18), 1.69, d * 0.5 + 1.77, 0.18, 2.86, 0.18, white)
      if (a > 4) B(s * (a / 4 + 0.53), 1.21, d * 0.5 + 1.77, a / 2 - 1, 0.1, 0.11, white)
    }
  }
  for (let j = 0; j < 3; j++) bush(R(-w * 0.58, -1.47), d / 2 + R(0.78, 2.1), R(0.48, 1))
  if (rand() < 0.9) tree(R(-5.9, 5.9), -8.4, R(7.9, 14.5))
  if (rand() < 0.36) tree(-5.55, 2, R(6, 10.2))
  if (rand() < 0.6) B(-6.22, 0.72, -2.1, 0.37, 1.07, 16.7, 0x536837)
  if (front) {
    // Sun porches, bay windows and dormers give the promenade an irregular silhouette.
    const style = houseIndex % 4
    if (style === 2 || style === 0) {
      const sx = style === 0 ? -1 : 1,
        xx = sx * (w * 0.5 - 1.37)
      walls(xx, d * 0.5 + 0.38, 3.16, 2.98, 0.24, 2.9, 1, c, 'wood', 2.9)
      roof(xx, d * 0.5 + 0.38, 3.56, 3.31, 3.16, 1.18, k, style === 2, c)
    }
    if (style === 3 || style === 1) {
      for (let q of [-1, 1]) {
        B(q * (w * 0.5 - 0.3), h * 0.5 + 0.3, d * 0.5 + 0.12, 0.55, h, 0.45, 0xcdbda2)
        B(q * (w * 0.5 - 0.3), h * 0.5 + 0.3, -d * 0.5, 0.55, h, 0.45, 0xcdbda2)
      }
      B(0, 3.5, d / 2 + 0.15, w + 0.3, 0.21, 0.44, 0xcebd9d)
    }
    if (style === 3) {
      for (let s of [-1, 1]) {
        B(-w * 0.29, h + 1.1, s * 2, 1.79, 1.99, 1.35, c)
        B(-w * 0.29 - 0.94, h + 1.47, s * 2, 0.13, 1.01, 1.19, white)
        B(-w * 0.29 - 1.02, h + 1.47, s * 2, 0.05, 0.82, 0.89, 0x293339)
        B(-w * 0.29, h + 2.15, s * 2, 2.03, 0.22, 1.6, k)
      }
    }
    for (let i = 0; i < 4; i++) B(-5.32, 0.58, -6 + i * 2.4, 0.12, 1.2, 0.15, 0xe2d6c4)
    B(-5.32, 0.78, -2.4, 0.12, 0.13, 7.3, 0xe2d6c4)
    B(3.1, 0.69, 7.79, 0.58, 0.98, 0.64, 0x455447)
    B(3.1, 1.21, 7.79, 0.63, 0.11, 0.69, 0x333a3e)
  }
  if (front || rand() < 0.4) {
    B(3.6, 1.58, -9.73, 4.6, 2.82, 4.5, c)
    B(3.6, 1.45, -7.45, 3.72, 2.43, 0.15, 0xc9c5ba)
    roof(3.6, -9.73, 5, 4.9, 3, 1.32, k, true)
  }
  at(0, 0)
}
function block(x, z, w, d, n, c, style = 0) {
  at(x, z)
  let h = n * 3.37 + 0.4
  ao(0, 0, w * 1.6, d * 1.6)
  walls(0, 0, w, d, 0.2, h, n, c, style === 2 ? 'hotel' : 'brick')
  if (style === 1) {
    roof(0, 0, w + 0.64, d + 0.7, h + 0.24, Math.min(5, w * 0.27), pick([0x985c47, 0x805045, 0x6c5752]), true)
  } else {
    B(0, h + 0.28, 0, w + 0.12, 0.24, d + 0.12, 0x737474)
    for (let s of [-1, 1]) {
      B(s * w * 0.5, h + 0.6, 0, 0.3, 0.71, d + 0.4, white)
      B(0, h + 0.6, s * d * 0.5, w + 0.4, 0.71, 0.3, white)
    }
    for (let j = 0; j < 4; j++) {
      let a = R(-0.37, 0.37) * w,
        b = R(-0.37, 0.37) * d
      B(a, h + 0.84, b, 2.2, 1, 1.74, 0x9a9a95)
      B(a, h + 1.37, b, 1.31, 0.08, 1.22, 0x525c61)
    }
  }
  if (style === 2) {
    for (let k = -3; k <= 3; k++) {
      B(k * 2.96, h - 1.13, d / 2 + 0.18, 1.97, 2.56, 0.38, 0x393237)
      B(k * 2.96, h - 1.17, d / 2 + 0.4, 1.31, 1.85, 0.15, 0xc4bfb5)
      B(k * 2.96, h - 1.17, d / 2 + 0.49, 1.01, 1.62, 0.09, 0x18212b)
    }
    for (let s of [-1, 1]) {
      B(0, h - 2.8, s * d * 0.5, w + 0.95, 0.41, 0.9, 0xe7dfcb)
      B(s * w * 0.5, h - 2.8, 0, 0.9, 0.41, d + 0.95, 0xe7dfcb)
      for (let j of [-1, 1]) B(s * (w / 2 - 0.22), h / 2, j * (d / 2 - 0.22), 0.63, h, 0.63, 0xd0bca4)
    }
    B(0, 3.25, 0, w + 0.63, 0.39, d + 0.61, 0xdcd2bd)
    B(0, 3.56, d * 0.5 + 1.26, 6.6, 0.49, 3.73, white)
    for (let s of [-1, 1]) line([s * 2.56, 0.2, d * 0.5 + 2.6], [s * 2.56, 3.5, d * 0.5 + 2.6], 0.2, white)
    for (let i of [-1, 1]) {
      inst(pole, p(i * 2.4, h + 3, -3), new T.Quaternion(), 1.28, 2.7, 1.28, 0x574d43)
      for (let j of [-1, 1]) B(i * 2.4 + j * 0.8, h + 1, -3, 0.2, 1.9, 0.22, iron)
    }
  }
  entry(0, d / 2)
  if (!style && n < 5) {
    for (let s of [-1, 1]) {
      B(s * w * 0.27, 1.68, d / 2 + 0.08, w * 0.36, 2.64, 0.17, 0x263a47)
      B(s * w * 0.27, 3.05, d / 2 + 0.69, w * 0.4, 0.28, 1.67, pick([0x97402c, 0xe8b243, 0x497d71, 0xd3c794]))
    }
  }
  at(0, 0)
}
// Seafront villas follow the tangent of the bend.
let houseIndex = 0
for (let x = -205; x < 199; ) {
  const a = tangent(x)
  if (
    streets.every((q) => Math.abs(q - (x - 16.1 * Math.sin(a))) > 10) &&
    rows.every((q) => Math.abs(q - (shore(x) - 16 * Math.cos(a))) > 9)
  ) {
    home(
      x - 16.1 * Math.sin(a),
      shore(x) - 16.1 * Math.cos(a),
      a,
      true,
      [0, 2, 8, 6, 4, 0, 2, 6, 7, 4, 3, 9, 0, 8][houseIndex++ % 14],
    )
    x += 14.8 * Math.cos(a)
  } else x += 1.5
}
const commercial = [
  '#aa765d',
  '#a97462',
  '#b9a98a',
  '#c8b594',
  '#a95c4b',
  '#b59a67',
  '#a6a39e',
  '#81514a',
  '#997b60',
]
// Parcels, from the beach to the docklands.
for (let j = 0; j < rows.length - 1; j++)
  for (let i = 0; i < streets.length - 1; i++) {
    let left = streets[i] + 6.1,
      right = streets[i + 1] - 6.1,
      front = rows[j] - (j === 2 ? 8.8 : 6.1),
      back = rows[j + 1] + (j === 1 ? 8.8 : 6.1)
    let x = (left + right) / 2,
      z = (front + back) / 2,
      w = right - left,
      d = front - back
    if (front > shore(right) - 28) continue
    lot(x, z, w, d)
    if (j === 0 && i === 2) {
      for (let b = 0; b < 4; b++) block(left + 6 + b * 10.15, front - 9, 9.5, 12.7, 4, '#a69989', 1)
      for (let q = 0; q < 7; q++) tree(R(left + 1, right - 1), back + 3)
    } else if (j === 1 && i === 2) {
      block(-75, -75, 21, 20, 9, '#6e3d40', 2)
      for (let q = 0; q < 5; q++) tree(-54, R(back + 1, front - 1))
    } else if (j === 1 && i === 3) {
      ground(x, z, w - 1, d - 1, 0.196, 0x72777a, road)
      for (let a = -18; a < 19; a += 2.85)
        for (let b of [-1, 1]) ground(x + a, z + b * 7.4, 0.113, 5.4, 0.21, white)
    } else if (j === 1 && i === 4) {
      block(35, -77, 14.9, 14.8, 6, '#994d4e', 1)
      for (let a = 0; a < 6; a++) tree(R(47, 64), R(back + 2, front - 2))
    } else if (j === 3 && i === 4) {
      ground(x, z, w - 1, d - 1, 0.195, 0xc5baa4, road)
    } else if (j === 3 && i === 6) {
      for (let a = 0; a < 21; a++) tree(R(left, right), R(front - 12, front))
    } else if (j < 1 || (i >= 5 && j < 4)) {
      let count = Math.floor(w / 12.2)
      for (let q = 0; q < count; q++) home(left + (w / count) * (q + 0.5), front - 10, 0)
      if (d > 39) for (let q = 0; q < count; q++) home(left + (w / count) * (q + 0.5), back + 10, PI)
    } else {
      let nf =
          j === 4 ? pick([1, 1, 2]) : j === 2 && i === 4 ? 1 + Math.floor(rand() * 1.9) : pick([2, 2, 3, 3, 4]),
        dep = Math.min(20, d - 6)
      for (let q of [-1, 1]) {
        let stories = nf + (rand() < 0.38 ? 1 : 0),
          tone = pick(commercial),
          kind = rand() < 0.35 ? 1 : 0
        if (j === 2 && i === 3) {
          stories = q < 0 ? 3 : 2
          kind = 0
          tone = q < 0 ? '#c4b59b' : '#889292'
        }
        if (j === 2 && i === 2) {
          stories = q < 0 ? 2 : 3
          kind = 1
          tone = '#c7ae80'
        }
        if (j === 3 && i === 3) {
          stories = q < 0 ? 2 : 3
          kind = 0
        }
        block(x + q * w * 0.24, front - dep / 2 - 2, w * 0.45, dep, stories, tone, kind)
      }
      if (d > 38) block(x, back + 9, w * 0.87, 14, pick([2, 3, 4]), pick(commercial), 1)
      for (let q = 0; q < 4; q++) tree(R(left, right), back + R(0, 2), R(5, 9))
    }
  }
// Cathedral, buttresses, stone lancets, rose window and copper spire.
// The interior gardens occupy gaps between the grid and the seafront road.
function gardens() {
  const save = seed
  for (let x = -186; x <= 26; x += 3.8) {
    if (streets.some((a) => Math.abs(a - x) < 6.3)) continue
    if (rand() < 0.79) tree(x, R(-7, -4.2), R(7, 13.7))
    if (rand() < 0.76) tree(x, R(-20.2, -18.9), R(5.7, 10.8))
  }
  for (let x of [
    -89, -77, -62, -50, -36.2, -24, -10, 5, 10, 23.5, 36, 49, 56, 67, 79, 90, 105, 116, 139, 152, 163,
  ]) {
    let z = shore(x) - R(15.6, 18.3)
    if (rows.every((a) => Math.abs(a - z) > 5.5)) tree(x, z, R(6.4, 10))
  }
  for (let [x, z] of [
    [31, -30],
    [45, -30],
    [59, -31],
    [85, -42],
    [88, -83],
    [113, -83],
  ])
    home(x, z, 0)
  for (let [x, z, w, d, n] of [
    [44, -44, 42, 6, 14],
    [40, -20, 29, 3, 9],
    [66, -29, 2, 19, 7],
    [91, -85, 21, 4, 4],
    [112, -84, 14, 4, 4],
    [149, -128, 37, 3, 7],
    [193, -185, 5, 80, 18],
    [203, -171, 9, 89, 24],
    [124, -157, 1, 20, 6],
    [-53, -72, 3, 21, 4],
  ]) {
    for (let j = 0; j < n; j++) tree(x + R(-w / 2, w / 2), z + R(-d / 2, d / 2), R(7, 14))
  }
  for (let q of [-1, 1]) {
    for (let j = 0; j < 8; j++) bush(44 + q * 15.4, -146 - j * 4, 1.41)
    for (let k = 0; k < 3; k++) tree(44 + q * 17, -152 - k * 10, 7.7)
  }
  for (let i = 0; i < 14; i++) {
    tree(R(-37, -34), R(-83, -63), R(4, 7.7))
  }
  for (let k = 0; k < 10; k++) {
    let x = R(-87, -49)
    if (k % 2 === 0) tree(x, -38.5, R(9, 13))
    bush(x, -21, 1.18)
  }
  for (let i = 0; i < 12; i++) bush(25, -87 + i * 2.1, 1.2)
  seed = save
}
gardens()
function cathedral() {
  at(44, -160)
  const stone = 0xc5ae83,
    cap = 0xe1cda5,
    red = 0x965343,
    glass = 0x253341
  function churchPart(x, z, w, d, h, r) {
    B(x, h / 2 + 0.16, z, w, h, d, stone)
    B(x, h - 0.02, z, w + 0.47, 0.49, d + 0.6, cap)
    roof(x, z, w + 0.56, d + 0.72, h + 0.19, r, red, false, stone)
    for (let s of [-1, 1])
      for (let a = -d * 0.5 + 1; a <= d * 0.5; a += 4.3) {
        B(x + (s * w) / 2, h * 0.42, z + a, 0.94, h * 0.84, 0.71, cap)
        if (a + 3 < d * 0.5) {
          B(x + s * (w * 0.5 + 0.06), h * 0.56, z + a + 2.07, 0.18, h * 0.46, 1.6, glass)
          B(x + s * (w * 0.5 + 0.19), h * 0.56, z + a + 2.07, 0.13, h * 0.46, 0.1, cap)
        }
      }
  }
  churchPart(0, 0, 14.5, 33, 12.4, 6.8)
  for (let i of [-1, 1]) churchPart(i * 9.7, 0, 5.9, 30, 7.2, 3.7)
  churchPart(0, -4, 26, 8, 11.3, 4)
  for (let s of [-1, 1]) {
    const x = s * 9.72,
      z = 12.5,
      h = s === -1 ? 22 : 16
    B(x, h * 0.5, z, 5.8, h, 6.3, stone)
    for (let a of [h - 5, h, h * 0.38]) B(x, a, z, 6.35, 0.42, 6.81, cap)
    for (let k of [-1, 0, 1]) {
      B(x + k * 1.4, h - 2.6, z + 3.21, 0.83, 3.55, 0.18, glass)
      B(x - 2.94, h - 2.6, z + k * 1.45, 0.19, 3.55, 0.83, glass)
    }
    if (s === -1) {
      for (let i = 0; i < 4; i++) {
        const a = (i * PI) / 2
        face(
          [
            [x + 4.3 * Math.cos(a), h + 0.2, z + 4.3 * Math.sin(a)],
            [x + 4.3 * Math.cos(a + PI / 2), h + 0.2, z + 4.3 * Math.sin(a + PI / 2)],
            [x, h + 11, z],
          ],
          0x545955,
        )
      }
      line([x, h + 10, z], [x, h + 13, z], 0.09, 0x635636)
      B(x, h + 12, z, 1.45, 0.16, 0.15, 0x635636)
    }
  }
  for (let side of [-1, 1]) {
    for (let j of [-1, 1]) {
      B(side * 9.72 + j * 2.72, 7.7, 15.65, 0.43, 15.34, 0.65, cap)
      B(side * 9.72 + j * 1.06, 10.24, 15.7, 0.76, 4.44, 0.17, glass)
      B(side * 9.72 + j * 1.06, 4.2, 15.7, 0.76, 3.75, 0.17, glass)
    }
    B(side * 5, 6.09, 16.71, 0.56, 11.91, 0.7, cap)
    B(side * 3.5, 5.06, 16.71, 1.01, 5.05, 0.18, glass)
  }
  B(0, 3.15, 16.69, 4.3, 6, 0.36, 0x433530)
  for (let i = -2; i <= 2; i++) B(i * 1.04, 3.05, 16.94, 0.14, 6, 0.22, cap)
  for (let j = 0; j < 24; j++) {
    let t = (j * tau) / 24,
      u = t + tau / 24
    const pt = (a) => [Math.sin(a) * 2.48, 10.33 + Math.cos(a) * 2.48, 16.97]
    face([[0, 10.33, 16.97], pt(t), pt(u)], glass)
    line(pt(t), pt(u), 0.23, cap)
    if (j % 2 === 0) line([0, 10.33, 17.03], pt(t), 0.073, cap)
  }
  for (let j = 0; j < 4; j++) B(0, 0.28 + j * 0.16, 18.65 - j * 0.43, 7 - j * 0.38, 0.23, 2.63 - j * 0.36, cap)
  at(0, 0)
}
cathedral()
// Distant warehouses, piers and outer islands
for (let x = -185; x < 190; x += 26) {
  block(x, -264, 22, 19, pick([1, 2, 2, 3]), pick(['#a85445', '#acb9b8', '#9d4438', '#ad955f']), 1)
  if (rand() < 0.5) {
    B(x, 0.07, -321, 5, 0.77, 80, 0x946f51)
    for (let z = -289; z > -361; z -= 7)
      for (let i of [-1, 1]) B(x + 2.22 * i, 0.4, z, 0.28, 1.97, 0.28, 0x574b40)
  }
}
for (let i = 0; i < 120; i++) {
  let x = R(-206, 210),
    z = R(-280, -257)
  if (i % 3 === 0) {
    x = R(-214, -203)
    z = R(-205, 11)
  }
  tree(x, x < -200 && Math.abs(z + 96) < 9 ? -107 : z, R(6, 13))
}
for (let [x, z, w, d] of [
  [-155, -729, 317, 133],
  [707, -294, 247, 126],
  [-653, 541, 213, 128],
  [326, 660, 367, 151],
]) {
  inst(orb, p(x, -9, z), new T.Quaternion(), w, 16, d, 0xc2b87b)
  inst(orb, p(x, -10, z), new T.Quaternion(), w * 0.97, 19, d * 0.96, 0x77914d)
  for (let i = 0; i < 330; i++) {
    let a = R(0, tau),
      r = R(0, 0.67)
    rock(
      x + Math.sin(a) * w * r,
      R(1, 4.8),
      z + Math.cos(a) * d * r,
      R(4, 12),
      R(3, 9),
      R(4, 12),
      pick([0x4b6938, 0x54753c, 0x749344]),
    )
  }
}
// Ferris wheel with freely hanging gondolas.
const carnival = new T.Group(),
  wheel = new T.Group()
carnival.position.set(155, 0, -181)
carnival.rotation.y = -0.46
scene.add(carnival)
wheel.position.y = 14.34
carnival.add(wheel)
const ivory = new T.MeshLambertMaterial({ color: 0xfff9e5 })
function rod(parent, a, b, r, material = ivory) {
  const v = new V(...a),
    u = new V(...b),
    obj = new T.Mesh(new T.CylinderGeometry(r, r, v.distanceTo(u), 6), material)
  obj.position.lerpVectors(v, u, 0.5)
  obj.quaternion.setFromUnitVectors(Y, u.sub(v).normalize())
  parent.add(obj)
}
for (let s of [-1, 1]) {
  for (let k of [-1, 1]) rod(carnival, [k * 6, 0.2, s * 3.1], [0, 14.34, s * 1.65], 0.33)
  for (let r of [9.63, 11.74]) {
    let ring = new T.Mesh(new T.TorusGeometry(r, 0.125, 5, 72), ivory)
    ring.position.z = s * 1.18
    wheel.add(ring)
  }
}
const cabins = []
for (let j = 0; j < 16; j++) {
  const t = (j * tau) / 16,
    x = Math.sin(t) * 11.74,
    y = Math.cos(t) * 11.74
  for (let s of [-1, 1]) rod(wheel, [0, 0, s * 1.18], [x, y, s * 1.18], 0.116)
  rod(wheel, [x, y, -1.3], [x, y, 1.3], 0.115)
  const pod = new T.Group(),
    paint = new T.MeshLambertMaterial({ color: [0xcd4840, 0x1d959d, 0xe9b447, 0xcc496b][j % 4] })
  pod.position.set(x, y, 0)
  wheel.add(pod)
  cabins.push(pod)
  for (let [b, h] of [
    [-1.65, 1.02],
    [-0.18, 0.19],
  ]) {
    let o = new T.Mesh(new T.BoxGeometry(1.93, h, 2.2), paint)
    o.position.y = b
    pod.add(o)
  }
  for (let s of [-1, 1]) rod(pod, [0, 0, s], [0, -1.3, s], 0.057)
}
B(155, 0.3, -181, 22, 0.35, 13, curb)
for (let z = -166; z >= -212; z -= 9) for (let x of [140, 171]) if (z !== -184) tree(x, z, 8)

// The boardwalk leads to the eastern bathing pier.
function boardwalk() {
  const decking = 0xb29470
  B(203, 0.16, -183, 105, 0.47, 6, decking)
  B(260, 0.23, -183, 31, 0.56, 12, decking)
  B(276, 0.25, -183, 6, 0.67, 35, decking)
  for (let x = 174; x <= 277; x += 4.6) {
    for (let s of [-1, 1]) {
      const z = -183 + s * (x > 245 ? 5.65 : 2.85)
      B(x, 0.33, z, 0.23, 2.34, 0.23, 0x79563e)
      B(x, 1.51, z, 0.26, 0.085, 0.26, white)
      if (x < 240 || (x > 245 && x < 269)) B(x + 2.3, 1.25, z, 4.6, 0.12, 0.11, white)
    }
  }
  for (let q of [-1, 1]) {
    for (let j = 0; j < 4; j++) {
      const x = 183 + j * 9,
        z = -183 + q * 8.6
      B(x, 1.72, z, 5.9, 3.25, 5.6, [0x72a496, 0xe4c17a, 0xc76c56, 0x91afbf][j])
      roof(x, z, 6.54, 6.1, 3.33, 1.85, 0x5c6266, true)
      B(x, 1.78, z - q * 2.85, 4.8, 1.6, 0.12, 0x263e45)
      for (let i = 0; i < 10; i++)
        B(x - 2.48 + i * 0.55, 2.7, z - q * 3.45, 0.55, 0.21, 1.48, i % 2 ? 0xebeee3 : 0xc95041)
    }
  }
  for (let x of [146, 151, 157, 163])
    for (let z of [-173, -190]) {
      const c = pick([0xd35b48, 0x5b9ca3, 0xe4af53])
      line([x, 0.26, z], [x, 3, z], 0.062, iron)
      inst(pole, p(x, 1.06, z), new T.Quaternion(), 0.98, 0.17, 0.98, white)
      for (let j = 0; j < 12; j++) {
        const pt = (i) => [x + Math.cos((i * PI) / 6) * 2, 2.8, z + Math.sin((i * PI) / 6) * 2]
        face([pt(j), pt(j + 1), [x, 3.59, z]], j % 2 ? white : c)
      }
      for (let i of [-1, 1]) B(x + i * 1.32, 0.57, z, 0.61, 0.74, 1.63, 0x996846)
    }
  for (let [x, z, a] of [
    [295, -183, 0.9],
    [329, -235, 1.8],
    [278, -138, -1],
    [76, -385, 0.35],
    [-29, -407, 1.3],
    [172, -390, 0.5],
  ]) {
    at(x, z, a)
    B(0, 0.09, 0, 2.95, 1.11, 8.27, 0xf6f2e3)
    B(0, 0.7, 0.49, 2.48, 0.43, 3.82, 0x3e5058)
    line([0, 0.34, 0], [0, 13.55, 0], 0.073, white)
    face(
      [
        [0, 1.5, 0.19],
        [0, 13.3, 0.21],
        [0.78, 1.47, 4.55],
      ],
      white,
    )
    face(
      [
        [0, 2.15, -0.29],
        [0.5, 1.9, -3.68],
        [0, 10.6, -0.29],
      ],
      0xe0e5e7,
    )
    face(
      [
        [0, 13.53, 0],
        [0, 12.9, 0],
        [0, 13.15, -1.86],
      ],
      0xd04e3c,
    )
    at(0, 0)
  }
}
boardwalk()
// Vehicles in two continuous lanes, with parked cars on the inland streets.
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
const paints = [
  0xe5e8e8, 0xbcc3c6, 0x25303c, 0x973e30, 0x598296, 0x34373d, 0xf8b719, 0x47545f, 0xe8decc, 0x273543, 0x2e627f,
]
const carGeo = new Map()
function vehicle(c) {
  if (carGeo.has(c)) return carGeo.get(c)
  const parts = []
  // shine: how glossy the clear coat is on each part (paint and glass 1, rubber and trim low).
  const SHINE = new Map([
    [0x292c2e, 0.15],
    [0x181b1f, 0],
    [0x979995, 0.7],
    [0x172329, 0.2],
    [0x1d2124, 0.1],
  ])
  function shine(g, c) {
    const k = SHINE.has(c) ? SHINE.get(c) : 1
    g.setAttribute('shine', new T.Float32BufferAttribute(new Array(g.attributes.position.count).fill(k), 1))
  }
  function detail(x, y, z, w, h, d, c) {
    let g = unit.clone().scale(w, h, d).translate(x, y, z)
    const a = []
    for (let j = 0; j < 24; j++) a.push(...col(c).toArray())
    g.setAttribute('color', new T.Float32BufferAttribute(a, 3))
    shine(g, c)
    parts.push(g)
  }
  detail(0, 0.49, 0, 4.28, 0.41, 1.82, c)
  detail(0, 0.74, 0, 4.08, 0.2, 1.78, c)
  detail(0, 0.28, 0, 4.32, 0.13, 1.76, 0x292c2e)
  for (let s of [-1, 1]) {
    const w = unit
      .clone()
      .scale(0.79, 0.09, 1.54)
      .rotateZ(-s * 0.81)
      .translate(-0.17 + s * 1.26, 1.101, 0)
    const colors = []
    for (let i = 0; i < 24; i++) colors.push(...col(0x34495a).toArray())
    w.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
    shine(w, 0x34495a)
    parts.push(w)
  }
  detail(-0.2, 1.09, 0, 2.02, 0.55, 1.57, 0x233440)
  detail(-0.2, 1.39, 0, 2.06, 0.11, 1.6, c)
  for (let s of [-1, 1]) {
    detail(-0.21, 1.1, s * 0.825, 0.13, 0.61, 0.055, c)
    detail(2.13, 0.63, s * 0.6, 0.08, 0.19, 0.42, 0xfff4d3)
    detail(-2.14, 0.64, s * 0.6, 0.07, 0.2, 0.44, 0xb53426)
    for (let k of [-1, 1]) {
      for (let [r, z, c] of [
        [0.337, 0.84, 0x181b1f],
        [0.181, 0.963, 0x979995],
      ]) {
        const g = new T.CylinderGeometry(r, r, r > 0.2 ? 0.23 : 0.026, 9)
          .rotateX(PI / 2)
          .translate(k * 1.34, 0.35, s * z)
        const colors = []
        for (let n = 0; n < g.attributes.position.count; n++) colors.push(...col(c).toArray())
        g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
        shine(g, c)
        parts.push(g)
      }
    }
  }
  // v7 body details for every car: bumpers, grille, plates, mirrors, door seams and sills.
  {
    const trim = 0x1d2124
    detail(2.18, 0.42, 0, 0.12, 0.22, 1.86, trim)
    detail(-2.18, 0.42, 0, 0.12, 0.22, 1.86, trim)
    detail(2.2, 0.58, 0, 0.04, 0.12, 0.62, 0x2b2f33)
    detail(2.25, 0.42, 0, 0.02, 0.13, 0.48, 0xe9e6dc)
    detail(-2.25, 0.42, 0, 0.02, 0.13, 0.48, 0xe9e6dc)
    for (let s of [-1, 1]) {
      detail(0.62, 1.0, s * 0.98, 0.16, 0.1, 0.16, c)
      detail(0.38, 0.62, s * 0.912, 0.02, 0.44, 0.012, 0x1d2124)
      detail(-0.78, 0.62, s * 0.912, 0.02, 0.44, 0.012, 0x1d2124)
      detail(0, 0.31, s * 0.9, 2.1, 0.08, 0.06, trim)
      detail(1.34, 0.72, s * 0.9, 0.9, 0.05, 0.05, trim)
      detail(-1.34, 0.72, s * 0.9, 0.9, 0.05, 0.05, trim)
    }
  }
  if (c === 0xf1a332) {
    const ink = 0x172329
    for (let s of [-1, 1]) {
      detail(-0.2, 1.449, s * 0.145, 2.063, 0.011, 0.185, ink)
      detail(-1.87, 0.848, s * 0.145, 0.35, 0.014, 0.185, ink)
      detail(1.69, 0.848, s * 0.145, 0.71, 0.014, 0.185, ink)
      detail(-1.927, 0.972, s * 0.53, 0.085, 0.244, 0.07, ink)
      detail(0.74, 1, s * 0.924, 0.278, 0.139, 0.242, c)
      detail(-2.17, 0.596, s * 0.62, 0.05, 0.227, 0.51, ink)
      detail(-2.203, 0.609, s * 0.62, 0.036, 0.12, 0.434, 0xf92d1c)
      detail(-2.22, 0.609, s * 0.62, 0.022, 0.135, 0.032, ink)
      detail(-2.189, 0.236, s * 0.598, 0.1, 0.135, 0.206, 0x939f9f)
      detail(-2.25, 0.236, s * 0.598, 0.06, 0.091, 0.159, ink)
    }
    detail(-2.161, 0.478, 0, 0.067, 0.368, 1.74, ink)
    detail(-2.205, 0.47, 0, 0.046, 0.179, 0.509, 0xffecc2)
    detail(-1.955, 1.106, 0, 0.215, 0.057, 1.92, ink)
    detail(-1.24, 1.355, 0, 0.115, 0.034, 0.43, 0xf63622)
  }
  const g = mergeGeometries(parts)
  carGeo.set(c, g)
  return g
}
const carShadow = new T.MeshBasicMaterial({
    map: shade.map,
    transparent: true,
    opacity: 0.95,
    depthWrite: false,
  }),
  shadowPlane = new T.PlaneGeometry(6.38, 3.42).rotateX(-PI / 2)
const traffic = [],
  parked = [],
  carMat = new T.MeshPhysicalMaterial({
    vertexColors: true,
    roughness: 0.55,
    metalness: 0,
    clearcoat: 0.75,
    clearcoatRoughness: 0.08,
    envMapIntensity: 0.4,
  })
// Clear coat on paint and glass only; tyres and trim stay matte (the 'shine' attribute).
carMat.onBeforeCompile = (shader) => {
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', '#include <common>\nattribute float shine;\nvarying float vShine;')
    .replace('#include <begin_vertex>', '#include <begin_vertex>\nvShine = shine;')
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', '#include <common>\nvarying float vShine;')
    .replace(
      '#include <lights_physical_fragment>',
      '#include <lights_physical_fragment>\nmaterial.clearcoat *= vShine;\nmaterial.roughness = mix(0.92, material.roughness, vShine);',
    )
}
carMat.customProgramCacheKey = () => 'car-shine'
function car(x, z, a, lane = null) {
  const paint = pick(paints),
    obj = new T.Mesh(vehicle(paint), carMat)
  obj.position.set(x, 0.16, z)
  obj.rotation.y = a
  obj.receiveShadow = true
  obj.userData.paint = paint
  scene.add(obj)
  const sh = new T.Mesh(shadowPlane, carShadow)
  obj.add(sh)
  sh.position.y = 0.018
  if (lane) {
    lane.obj = obj
    lane.speed = lane.base
    traffic.push(lane)
    placeTraffic(lane)
  } else parked.push(obj)
  return obj
}
// Traffic follows the original loops, but as a distance along the lane so cars can brake.
function placeTraffic(c) {
  const o = c.obj
  if (c.type === 'coast') {
    const x = (((c.u % 395) + 395) % 395) - 211
    o.position.set(x, 0.15, shore(x) + (c.s * 2.65) / Math.cos(tangent(x)))
    o.rotation.y = tangent(x) + (c.s > 0 ? 0 : PI)
  } else {
    o.position.set((((c.u % c.len) + c.len) % c.len) - 200, 0.15, c.z)
    o.rotation.y = c.s === 1 ? 0 : PI
  }
}
for (let i = 0; i < 2; i++) {
  const s = i ? 1 : -1
  for (let j = 0; j < 20; j++) {
    const start = -211 + 19.8 * j + R(0, 11)
    car(0, 0, 0, { type: 'coast', s, u: start + 211 + 3950, base: 6.7 })
  }
}
for (let z of rows) {
  const end = Math.min(190, Math.sqrt((29 - z - 11) / 0.00208) - 49),
    len = end + 200
  for (let i = 0; i < Math.floor(len / 24); i++) {
    let s = pick([-1, 1]),
      a = R(0, len)
    car(0, z + s * 1.95, s === 1 ? 0 : PI, {
      type: 'row',
      s,
      u: a + len * 100,
      len,
      z: z + s * 1.95,
      base: 7.9,
    })
  }
}
for (let x = -29.2; x <= 5.2; x += 2.85) for (let z of [-82.9, -68.1]) if (rand() < 0.8) car(x, z, PI / 2)
const hills = buildHighlands({ scene, at, face, road, grass, plain, line, B, rock, tree, lamp, solids })
const scenery = buildScenery(scene)
const river = buildRiver({ scene, ground: road, solids })
plantPines(scene, riverPines((x, z) => landscape(x, z, true)))
buildVillage({ at, B, line, face, ground, walls, roof, entry, lot, ao, lamp, car, road, tree, pines: (l) => plantPines(scene, l) })
forest()
finish()
const views = [
  [
    [-109, 53, 133],
    [-23, 18, -13.6],
  ],
  [
    [-4, 37, -73],
    [41, 12, -154],
  ],
  [
    [118, 28, -123],
    [155, 11, -181],
  ],
  [
    [-228, 40, -48],
    [-413, 24, -79],
  ],
]
// Re-render the fixed sun shadows once. Lower the sample count on smaller GPUs.
if (innerWidth < 900 || renderer.capabilities.maxTextureSize < 4096) {
  sun.shadow.mapSize.set(2048, 2048)
}
const wheelMats = [
  ivory,
  ...new Set(cabins.flatMap((c) => c.children.filter((o) => o.material).map((o) => o.material))),
]
startGame({
  scene,
  cam,
  renderer,
  sun,
  hemi,
  glow,
  water,
  waterUniform,
  $,
  views,
  solids,
  trees,
  lampHeads,
  driveways,
  traffic,
  parked,
  placeTraffic,
  shore,
  tangent,
  edge,
  streets,
  rows,
  vehicle,
  paints,
  carMat,
  carShadow,
  shadowPlane,
  wheel,
  cabins,
  wheelMats,
  ground: [road, grass, sand, ...islandMats],
  snowy: [
    ...hills.map((m) => [m, 0.36]),
    [road, 0.3],
    [grass, 0.7],
    [sand, 0.6],
    ...islandMats.map((m) => [m, 0.7]),
    [shingles, 0.65],
    [leafMat, 0.28],
  ],
  OrbitControls,
  scenery,
  river,
  doors,
})
