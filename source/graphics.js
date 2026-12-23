// v14: graphics presets, world streaming and level of detail, so Harbor Point runs on phones.
//
// The same ideas big open-world games of the PS2 era used to fit a whole county on weak hardware,
// written from scratch for this game:
// - World cells. The static world (buildings, roads, details, terrain, trees) is cut into 160 m
//   cells. Cells past the draw distance are not drawn, and their buffers are not sent to the GPU
//   until the player comes near; cells left far behind give their GPU memory back.
// - Short view with haze (v20.2). While playing, each preset draws only a few hundred metres, and
//   the haze (haze.js) hides the edge. The Explore view from above sees further ('wide').
// - Level of detail. Terrain tiles switch to a coarse mesh away from the camera, pines to cones,
//   small details drop out first, people and props drop out by their size on screen, and far
//   cars become one instanced batch of simple shapes (two draw calls for the whole city).
// - Presets. Phone, Balanced and High, picked automatically from the device, plus Auto mode
//   that lowers or raises the render resolution to hold the frame rate.
import * as T from 'three'

export const PRESETS = {
  phone: {
    label: 'Phone (fastest)',
    fx: 'classic',
    pixel: 1,
    minPixel: 0.5,
    shadows: false,
    shadowSize: 1024,
    draw: 300, // view distance in metres while playing
    wide: 560, // and in the Explore view
    detail: 120,
    screen: 0.011,
    carNear: 55,
    wheels: [26, 4],
    pines: 45,
    mid: 180, // v17: broadleaf trees and crags
    terrain: 150,
    tufts: 0,
    people: [28, 14],
    antialias: false,
  },
  balanced: {
    label: 'Balanced',
    fx: 'classic',
    pixel: 1.25,
    minPixel: 0.65,
    shadows: true,
    shadowSize: 2048,
    draw: 380,
    wide: 1100,
    detail: 170,
    screen: 0.005,
    carNear: 95,
    wheels: [45, 10],
    pines: 110,
    mid: 340,
    terrain: 200,
    tufts: 1,
    people: [55, 28],
    antialias: true,
  },
  high: {
    label: 'High',
    fx: 'enhanced',
    pixel: 1.45,
    minPixel: 0.85,
    shadows: true,
    shadowSize: 4096,
    draw: 480,
    wide: 3000,
    detail: 240,
    screen: 0.0034,
    carNear: 120,
    wheels: [55, 14],
    pines: 160,
    mid: 480,
    terrain: 260,
    tufts: 2,
    people: [85, 44],
    antialias: true,
  },
}
export const CELL = 160
// How far the player can see now, in metres. Everything past it is hidden by the haze and not drawn.
export const view = { far: 3000 }
// The player's own choice of view distance: a share of the preset's.
export const VIEWS = { near: 0.65, medium: 1, far: 1.8 }
export const cellKey = (x, z) => Math.floor(x / CELL) + ',' + Math.floor(z / CELL)

const KEY = 'harbor.graphics',
  VIEW_KEY = 'harbor.view'
function store(k, v) {
  try {
    if (v === undefined) return localStorage.getItem(k)
    localStorage.setItem(k, v)
  } catch {}
  return null
}

// What this device is: a phone or tablet, a weak GPU, or a desktop. Runs before the renderer exists.
export function detectDevice() {
  const ua = navigator.userAgent || ''
  const mobile =
    /Android|iPhone|iPad|iPod|Mobile|Silk|Kindle/i.test(ua) ||
    (navigator.maxTouchPoints > 1 && /Macintosh/.test(ua)) ||
    (matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) < 900)
  let gpu = ''
  try {
    const gl = document.createElement('canvas').getContext('webgl2') || document.createElement('canvas').getContext('webgl')
    const ext = gl && gl.getExtension('WEBGL_debug_renderer_info')
    gpu = gl ? (ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)) || '' : ''
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
  } catch {}
  const software = /SwiftShader|llvmpipe|Software|Basic Render/i.test(gpu)
  const mobileGpu = /Mali|Adreno|PowerVR|Apple GPU|Immortalis|Xclipse|Vivante|Tegra/i.test(gpu)
  const weakGpu = /Intel.*(HD|UHD)|Intel\(R\) (HD|UHD)|GMA/i.test(gpu)
  const cores = navigator.hardwareConcurrency || 4,
    memory = navigator.deviceMemory || 8
  let pick = 'high'
  if (mobile || mobileGpu || software || memory <= 2) pick = 'phone'
  else if (weakGpu || cores <= 4 || memory <= 4) pick = 'balanced'
  return { mobile, gpu, software, pick }
}

// The preset to start with: the player's choice if they made one, otherwise the device's pick.
// Old saves from v13 stored 'enhanced' or 'classic' under harbor.quality.
export function startPreset(device = detectDevice()) {
  let mode = store(KEY)
  if (!mode) {
    const old = store('harbor.quality')
    mode = old === 'enhanced' ? 'high' : old === 'classic' ? 'balanced' : 'auto'
  }
  if (mode !== 'auto' && !PRESETS[mode]) mode = 'auto'
  return { mode, preset: mode === 'auto' ? device.pick : mode, device }
}

const ON = 1,
  OFF = 0
// Hide or show an object for the camera without touching .visible, which game code also uses.
function setShown(o, on) {
  o.traverse((q) => (q.layers.mask = on ? ON : OFF))
}

// ---------- Streaming and level of detail ----------
// Static cells register here with a class: 'big' (drawn to the draw distance), 'detail' (to the
// detail distance) or 'terrain' (fine and coarse mesh). Everything else in the scene (people,
// props, signs, small meshes) is culled by its size on screen.
export function createStreaming({ scene, cam, renderer }) {
  const cells = [] // { obj, at: Vector3, r, kind, shown, unloaded, hiddenFor }
  const terrain = [] // { fine, coarse, at, r, state }
  const generic = new Map() // object -> { local: Vector3, r }
  const keep = new Set()
  let cfg = PRESETS.high
  let timer = 0,
    scanTimer = 0
  const tmp = new T.Vector3(),
    lastCam = new T.Vector3(1e9, 0, 0),
    box = new T.Box3(),
    sphere = new T.Sphere()
  const stats = { cells: 0, drawnCells: 0, unloaded: 0, hiddenObjects: 0, uploads: 0 }

  function addCell(obj, kind = 'big') {
    const g = obj.geometry
    if (obj.isInstancedMesh) obj.computeBoundingSphere()
    else if (!g.boundingSphere) g.computeBoundingSphere()
    const s = obj.isInstancedMesh ? obj.boundingSphere : g.boundingSphere
    cells.push({ obj, at: s.center.clone().applyMatrix4(obj.matrixWorld), r: s.radius, kind, shown: true, unloaded: false, hidden: 0 })
    obj.userData.streamed = true
  }
  function addTerrain(fine, coarse) {
    fine.geometry.computeBoundingSphere()
    const s = fine.geometry.boundingSphere
    fine.userData.streamed = coarse.userData.streamed = true
    coarse.visible = false
    terrain.push({ fine, coarse, at: s.center.clone(), r: s.radius, hidden: 0 })
  }
  // Give a far cell's GPU buffers back. Three.js uploads them again the next time it is drawn.
  function unload(c) {
    if (c.unloaded || c.obj.isInstancedMesh) return
    c.obj.geometry.dispose()
    c.unloaded = true
    stats.unloaded++
  }
  function distTo(at, r) {
    return Math.max(0, cam.position.distanceTo(at) - r)
  }
  function update(dt) {
    timer -= dt
    scanTimer -= dt
    // A teleport (a door into an interior, a respawn) updates at once instead of a moment later.
    if (cam.position.distanceToSquared(lastCam) > 60 * 60) timer = 0
    if (timer > 0) return
    lastCam.copy(cam.position)
    timer = 0.2
    const draw = view.far
    let drawn = 0
    for (const c of cells) {
      const d = distTo(c.at, c.r)
      const limit = c.kind === 'detail' ? cfg.detail : c.kind === 'mid' ? Math.min(draw, cfg.mid || draw) : draw
      const show = d < limit
      if (show !== c.shown) {
        c.shown = show
        c.obj.visible = show
        if (show && c.unloaded) {
          c.unloaded = false
          stats.unloaded--
          stats.uploads++
        }
      }
      if (show) {
        drawn++
        c.hidden = 0
      } else if ((c.hidden += 0.2) > 20 && d > draw * 1.5) unload(c)
    }
    // Terrain: the fine mesh close by, the coarse one up to the view distance.
    for (const t of terrain) {
      const d = distTo(t.at, t.r)
      t.fine.visible = d < cfg.terrain
      t.coarse.visible = d >= cfg.terrain && d < draw
    }
    stats.cells = cells.length
    stats.drawnCells = drawn
    // People, props and other loose objects: hidden when they would be a few pixels tall.
    if (scanTimer <= 0) {
      scanTimer = 2
      for (const o of scene.children) {
        if (generic.has(o) || keep.has(o) || o.userData.streamed || o.userData.car || o.isInstancedMesh) continue
        if (!(o.isMesh || o.isGroup || o.isPoints || o.isSprite || o.isLine || o.isObject3D)) continue
        if (o.isLight || o.isCamera || o.frustumCulled === false) continue
        box.setFromObject(o)
        if (box.isEmpty()) continue
        box.getBoundingSphere(sphere)
        // Huge things (the sea, the sky, whole-map meshes) are never culled here.
        if (sphere.radius > 260) {
          o.userData.streamed = true
          continue
        }
        o.updateMatrixWorld()
        const local = sphere.center.clone().applyMatrix4(tmpM.copy(o.matrixWorld).invert())
        generic.set(o, { local, r: sphere.radius, shown: true })
      }
    }
    let hiddenN = 0
    for (const [o, g] of generic) {
      if (!o.parent) {
        generic.delete(o)
        continue
      }
      if (o.parent !== scene) {
        if (!g.shown) setShown(o, true)
        generic.delete(o)
        continue
      }
      tmp.copy(g.local).applyMatrix4(o.matrixWorld)
      const d = Math.max(0, cam.position.distanceTo(tmp) - g.r)
      const show = d < draw && g.r > d * cfg.screen
      if (show !== g.shown || !show) setShown(o, show) // re-applied while hidden: children may be added
      g.shown = show
      if (!show) hiddenN++
    }
    stats.hiddenObjects = hiddenN
  }
  const tmpM = new T.Matrix4()
  return {
    addCell,
    addTerrain,
    keep: (o) => keep.add(o),
    update,
    stats,
    set(p) {
      cfg = p
      timer = 0
      scanTimer = 0
    },
    get cells() {
      return cells
    },
  }
}

// ---------- Far cars ----------
// Past `carNear` metres each car is drawn as one instance of a simple low shape (body, cabin,
// wheels) tinted with its paint, so all distant traffic costs two draw calls.
export function createFarCars(scene, kinds) {
  const material = new T.MeshLambertMaterial({ vertexColors: true })
  const MAX = 256
  const meshes = {}
  for (const [kind, k] of Object.entries(kinds)) {
    const geo = farCarGeometry(k, kind)
    const m = new T.InstancedMesh(geo, material, MAX)
    m.count = 0
    m.frustumCulled = false
    m.userData.streamed = true
    m.instanceColor = new T.InstancedBufferAttribute(new Float32Array(MAX * 3), 3)
    scene.add(m)
    meshes[kind] = m
  }
  const col = new T.Color(),
    m4 = new T.Matrix4(),
    tmp = new T.Vector3()
  // cars: the game's car records; near/far in metres.
  function update(cars, cam, near, far, kindOf, player) {
    for (const k in meshes) meshes[k].count = 0
    const n2 = near * near,
      f2 = far * far
    for (const c of cars) {
      const o = c.obj
      if (!o.parent) continue
      if (!o.userData.car) o.userData.car = true
      const d2 = o.position.distanceToSquared(cam.position)
      const close = d2 < n2 || c === player || c.bike
      const want = close ? (c.bike && d2 > f2 * 0.25 ? 0 : 1) : 0
      if ((o.userData.lod ?? 1) !== want) {
        o.userData.lod = want
        setShown(o, want === 1)
      } else if (want === 0) for (const q of o.children) q.layers.mask = OFF // wheels added later
      if (close || d2 > f2) continue
      const mesh = meshes[kindOf(o)] || meshes.car
      if (mesh.count >= MAX) continue
      o.updateMatrix()
      mesh.setMatrixAt(mesh.count, m4.copy(o.matrix))
      col.setHex(o.userData.paint ?? 0x888888)
      if (c.hp !== undefined && c.hp <= 0) col.multiplyScalar(0.25)
      mesh.setColorAt(mesh.count, col)
      mesh.count++
    }
    for (const k in meshes) {
      meshes[k].instanceMatrix.needsUpdate = true
      meshes[k].instanceColor.needsUpdate = true
    }
    void tmp
  }
  // Restore every car to its full model (on preset change).
  function reset(cars) {
    for (const c of cars) {
      c.obj.userData.lod = 1
      setShown(c.obj, true)
    }
  }
  return { update, reset, meshes }
}

// A sedan or pickup in 84 triangles, from the physics boxes and axle of models.js KINDS.
function farCarGeometry(k, kind) {
  const parts = []
  const add = (geo, hex, ox = 0, oy = 0, oz = 0) => {
    geo = geo.toNonIndexed().translate(ox, oy, oz)
    geo.deleteAttribute('uv')
    const c = new T.Color(hex),
      n = geo.attributes.position.count
    geo.setAttribute('color', new T.BufferAttribute(new Float32Array(n * 3).map((_, i) => [c.r, c.g, c.b][i % 3]), 3))
    parts.push(geo)
  }
  const [ax, az] = k.axle,
    r = k.wheel
  const len = ax * 2 + r * 2.4,
    wid = az * 2 + 0.2
  const truck = kind === 'truck'
  // Lower body in paint (white is tinted per instance), a darker cabin with glass.
  add(new T.BoxGeometry(len, r * 1.25, wid), 0xffffff, 0, r + r * 0.45, 0)
  const cabLen = truck ? len * 0.36 : len * 0.5,
    cabX = truck ? -len * 0.02 + len * 0.1 : -len * 0.06
  add(new T.BoxGeometry(cabLen, r * 1.15, wid * 0.86), 0x2c3540, cabX, r * 2.6, 0)
  add(new T.BoxGeometry(cabLen * 0.86, 0.06, wid * 0.8), 0xffffff, cabX, r * 3.2, 0)
  for (const x of [-ax, ax]) for (const z of [-az, az]) add(new T.BoxGeometry(r * 1.8, r * 1.8, 0.26), 0x151515, x, r, z)
  let g = parts[0]
  const merged = new T.BufferGeometry()
  for (const name of ['position', 'normal', 'color']) {
    const total = parts.reduce((a, p) => a + p.attributes[name].array.length, 0),
      arr = new Float32Array(total)
    let o = 0
    for (const p of parts) {
      arr.set(p.attributes[name].array, o)
      o += p.attributes[name].array.length
    }
    merged.setAttribute(name, new T.BufferAttribute(arr, 3))
  }
  void g
  merged.computeBoundingSphere()
  return merged
}

// ---------- Presets, auto resolution and the frame meter ----------
export function createGraphics({ renderer, scene, sun, fx, streaming, scenery, setWheels, setPines, onChange }) {
  const start = startPreset(window.__harborDevice)
  let mode = start.mode,
    name = start.preset,
    cfg = PRESETS[name]
  let scale = 1 // Auto mode's resolution scale, 0.5..1 of the preset's pixel ratio
  let trim = 1 // Auto mode's share of the view distance: a slow computer sees a little less
  let choice = VIEWS[store(VIEW_KEY)] ? store(VIEW_KEY) : 'medium'
  let avg = 16,
    slow = 0,
    fast = 0,
    wait = 6 // seconds of fast frames before the resolution goes up again
  const meter = { fps: 60, ms: 16, calls: 0, tris: 0 }
  function pixelRatio() {
    return Math.max(0.45, Math.min(devicePixelRatio, cfg.pixel, 1900 / innerWidth) * scale)
  }
  function apply() {
    cfg = PRESETS[name]
    fx.setQuality(cfg.fx)
    // Shadows: rendered rarely (the sun moves slowly), but sampled for every pixel. Off on phones.
    if (sun.castShadow !== cfg.shadows || (cfg.shadows && sun.shadow.mapSize.x !== cfg.shadowSize)) {
      sun.castShadow = cfg.shadows
      if (sun.shadow.map) {
        sun.shadow.map.dispose()
        sun.shadow.map = null
      }
      sun.shadow.mapSize.set(cfg.shadowSize, cfg.shadowSize)
      renderer.shadowMap.needsUpdate = true
    }
    streaming.set(cfg)
    scenery?.setDetail(cfg.tufts)
    setWheels?.(cfg.wheels)
    setPines?.(cfg.pines)
    renderer.setPixelRatio(pixelRatio())
    fx.resize()
    onChange?.(name, mode)
  }
  function choose(m) {
    mode = PRESETS[m] ? m : 'auto'
    store(KEY, mode)
    name = mode === 'auto' ? start.device.pick : mode
    scale = trim = 1
    wait = 6
    apply()
  }
  function chooseView(v) {
    choice = VIEWS[v] ? v : 'medium'
    store(VIEW_KEY, choice)
  }
  // The view distance for this frame. wide: the Explore view. height: the camera's, because a look
  // from a tower or a summit deserves more. In rain and fog the weather already hides the distance.
  function see(dt, fog, wide, height) {
    const up = 1 + Math.min(1, Math.max(0, (height - 40) / 160)) * 0.5
    let far = wide ? cfg.wide : cfg.draw * VIEWS[choice] * trim * up
    if (!wide) far = Math.min(far, cfg.wide)
    if (fog.density > 0) far = Math.min(far, 2.2 / fog.density)
    // The haze rolls in and out; it never jumps.
    view.far += (far - view.far) * (dt > 0 ? 1 - Math.exp(-dt * 2.5) : 1)
    fog.far = view.far
  }
  // Auto mode: hold about 30+ fps by trading view distance, then resolution, and step down a preset
  // if that is not enough.
  function tick(dt, info) {
    if (dt > 0 && dt < 0.5) avg += (dt * 1000 - avg) * 0.05
    meter.ms = avg
    meter.fps = 1000 / avg
    meter.calls = info.render.calls
    meter.tris = info.render.triangles
    if (mode !== 'auto' || document.hidden) return
    if (avg > 38) {
      slow += dt
      fast = 0
    } else if (avg < 24) {
      fast += dt
      slow = 0
    } else slow = fast = 0
    if (slow > 2.5) {
      slow = 0
      wait = Math.min(60, wait * 2) // it was too much: try again later, not every few seconds
      if (trim > 0.75) trim -= 0.15
      else if (scale > 0.6) {
        scale = Math.max(0.6, scale - 0.1)
        renderer.setPixelRatio(pixelRatio())
        fx.resize()
      } else if (name !== 'phone') {
        name = name === 'high' ? 'balanced' : 'phone'
        scale = trim = 1
        apply()
      }
    } else if (fast > wait && trim < 1 && scale >= 1) {
      fast = 0
      trim = Math.min(1, trim + 0.15)
    } else if (fast > wait && scale < 1) {
      fast = 0
      scale = Math.min(1, scale + 0.1)
      renderer.setPixelRatio(pixelRatio())
      fx.resize()
    }
  }
  return {
    apply,
    choose,
    chooseView,
    see,
    tick,
    pixelRatio,
    meter,
    get mode() {
      return mode
    },
    get name() {
      return name
    },
    get cfg() {
      return cfg
    },
    get scale() {
      return scale
    },
    get view() {
      return choice
    },
    device: start.device,
  }
}
