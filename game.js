import { createPoles } from './poles.js'
import { soundscape } from './sound.js'
import { dashboard } from './dashboard.js'
import { createFX } from './fx.js'
import { bend } from './highlands.js'
// Harbor Point: play as John. Physics, driving, traffic, pedestrians, day and night, weather.
import * as T from 'three'
import { createPhysics, G, ALL, SAND } from './physics.js'
import { createEnvironment } from './env.js'
import { makeHuman, animate, JOHN } from './people.js'
import { createProps } from './props.js'
import { createNPCs } from './npc.js'

const PI = Math.PI
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

export function startGame(ctx) {
  const {
    scene,
    cam,
    renderer,
    $,
    views,
    traffic,
    parked,
    driveways,
    shore,
    tangent,
    wheel,
    cabins,
    water,
    waterUniform,
  } = ctx
  let seed = 40417
  const rnd = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  renderer.shadowMap.autoUpdate = false

  const audio = soundscape($)
  const fx = createFX(renderer, scene, cam)
  let baseFov = cam.fov
  const panel = dashboard(ctx)
  const phys = createPhysics(ctx)
  const { C, world, M } = phys
  const Yc = new C.Vec3(0, 1, 0)
  const props = createProps(ctx, phys, rnd)

  // ---------- Cars ----------
  const COM = 0.5
  const cars = []
  function carBody(obj, kinematic) {
    const b = new C.Body({
      mass: kinematic ? 0 : 1100,
      type: kinematic ? C.Body.KINEMATIC : C.Body.DYNAMIC,
      material: M.body,
      angularDamping: 0.45,
      linearDamping: 0.04,
      allowSleep: !kinematic,
      sleepSpeedLimit: 0.25,
      sleepTimeLimit: 0.8,
      collisionFilterGroup: kinematic ? G.TRAFFIC : G.CAR,
      // Traffic never needs contacts with the ground or buildings; skipping them saves a lot of work.
      collisionFilterMask: kinematic ? G.PLAYER | G.CAR | G.PROP | G.RAG : ALL,
    })
    b.addShape(new C.Box(new C.Vec3(2.12, 0.3, 0.88)), new C.Vec3(0, 0.62 - COM, 0))
    b.addShape(new C.Box(new C.Vec3(1.02, 0.27, 0.78)), new C.Vec3(-0.2, 1.12 - COM, 0))
    for (let x of [-1.34, 1.34])
      for (let z of [-0.78, 0.78]) {
        const s = new C.Sphere(0.34)
        s.material = M.wheel
        b.addShape(s, new C.Vec3(x, 0.34 - COM, z))
      }
    b.position.set(obj.position.x, obj.position.y + 0.02 + COM, obj.position.z)
    b.quaternion.setFromAxisAngle(Yc, obj.rotation.y)
    world.addBody(b)
    phys.sync(b, obj, new C.Vec3(0, COM, 0))
    return b
  }
  function addParked(obj) {
    const c = { obj, body: carBody(obj, false), state: 'parked', home: [obj.position.clone(), obj.rotation.y] }
    c.body.sleep()
    cars.push(c)
    return c
  }
  parked.forEach(addParked)
  // A few cars parked on the beach near John, and in some driveways.
  const extra = (x, z, yaw, paint) => {
    const o = new T.Mesh(ctx.vehicle(paint), ctx.carMat)
    o.position.set(x, 0, z)
    o.rotation.y = yaw
    const sh = new T.Mesh(ctx.shadowPlane, ctx.carShadow)
    sh.position.y = 0.018
    o.add(sh)
    scene.add(o)
    return o
  }
  const coupe = extra(-257, -93.65, PI, 0xf1a332)
  coupe.position.y = 0.17
  const passCar = addParked(coupe)
  const beachCars = []
  for (let i = 0; i < 4; i++) {
    const x = -44 + i * 6.5,
      t = tangent(x),
      o = extra(x, 0, t + PI / 2 + (rnd() - 0.5) * 0.25, [0xf8b719, 0xc0392b, 0x2e627f, 0xe5e8e8][i])
    o.position.set(x, SAND - 0.01, shore(x) + 11 / Math.cos(t))
    beachCars.push(addParked(o))
  }
  driveways
    .filter(() => rnd() < 0.3)
    .forEach(([p, yaw]) => {
      const o = extra(p.x, 0, yaw + (rnd() < 0.5 ? PI : 0), ctx.paints[Math.floor(rnd() * ctx.paints.length)])
      o.position.set(p.x, 0.19, p.z)
      addParked(o)
    })

  // Traffic: kinematic bodies that follow their lanes, brake for obstacles, and become
  // ordinary wrecks if something hits them hard.
  const lanes = new Map()
  for (let c of traffic) {
    c.body = carBody(c.obj, true)
    c.state = null
    c.key = c.type === 'coast' ? 'c' + c.s : 'r' + c.z
    if (!lanes.has(c.key)) lanes.set(c.key, [])
    lanes.get(c.key).push(c)
    cars.push(c)
    c.body.addEventListener('collide', (e) => {
      if (c.state || e.body.type !== C.Body.DYNAMIC) return
      const impact = Math.abs(e.contact.getImpactVelocityAlongNormal())
      if (impact > (e.body.collisionFilterGroup === G.CAR ? 4.5 : 9)) crashQueue.add(c)
    })
  }
  const crashQueue = new Set()
  function pose(c, u) {
    if (c.type === 'coast') {
      const x = (((u % 395) + 395) % 395) - 211,
        t = tangent(x)
      return [x, shore(x) + (c.s * 2.65) / Math.cos(t), t + (c.s > 0 ? 0 : PI)]
    }
    return [(((u % c.len) + c.len) % c.len) - 200, c.z, c.s === 1 ? 0 : PI]
  }
  function toDynamic(c, state) {
    const b = c.body
    b.type = C.Body.DYNAMIC
    b.mass = 1100
    b.updateMassProperties()
    b.collisionFilterGroup = G.CAR
    b.collisionFilterMask = ALL
    b.allowSleep = true
    b.wakeUp()
    c.state = state
    c.since = clock
  }
  function toTraffic(c) {
    const b = c.body,
      [x, z, yaw] = pose(c, c.u)
    b.type = C.Body.KINEMATIC
    b.mass = 0
    b.updateMassProperties()
    b.collisionFilterGroup = G.TRAFFIC
    b.collisionFilterMask = G.PLAYER | G.CAR | G.PROP | G.RAG
    b.allowSleep = false
    b.velocity.setZero()
    b.angularVelocity.setZero()
    b.position.set(x, 0.15 + COM, z)
    b.quaternion.setFromAxisAngle(Yc, yaw)
    c.state = null
    c.speed = 0
  }

  // ---------- John ----------
  const john = makeHuman(JOHN)
  scene.add(john.root)
  const spawnX = -30,
    spawnT = tangent(spawnX)
  const spawn = new C.Vec3(spawnX, 0.2, shore(spawnX) - 6.2 / Math.cos(spawnT))
  const jb = new C.Body({
    mass: 70,
    material: M.player,
    fixedRotation: true,
    allowSleep: false,
    linearDamping: 0,
    collisionFilterGroup: G.PLAYER,
    collisionFilterMask: ALL,
  })
  jb.addShape(new C.Sphere(0.3), new C.Vec3(0, 0.3, 0))
  jb.addShape(new C.Sphere(0.3), new C.Vec3(0, 0.85, 0))
  jb.addShape(new C.Sphere(0.27), new C.Vec3(0, 1.4, 0))
  jb.position.copy(spawn)
  world.addBody(jb)
  const J = {
    yaw: spawnT + PI / 2,
    grounded: true,
    groundY: 0.17,
    inWater: false,
    kick: 0,
    car: null,
    speed: 0,
  }
  john.root.rotation.y = J.yaw

  // Labels and messages
  const label = document.createElement('div')
  label.id = 'john'
  label.textContent = 'John'
  document.body.append(label)
  let toastTimer = 0
  function toast(t, s = 2.6) {
    $('#toast').textContent = t
    $('#toast').classList.add('on')
    toastTimer = s
  }

  // ---------- Pedestrians ----------
  const npcs = createNPCs(
    {
      ...ctx,
      onGreet: () => {
        if (mode === 'play' && rnd() < 0.7)
          toast(
            ['“Hi John!”', '“Morning, John.”', '“Nice glasses.”', '“Lovely day by the sea.”'][
              Math.floor(rnd() * 4)
            ],
            2,
          )
      },
      onHit: () => mode === 'play' && toast('Ouch! Watch the pavement, John.', 2),
    },
    phys,
    rnd,
  )

  // ---------- Environment ----------
  const env = createEnvironment({
    ...ctx,
    onWeather: (w) => {
      syncWeatherButtons()
      toast('Weather: ' + w[0].toUpperCase() + w.slice(1))
    },
    onThunder: (d) => audio.thunder(d),
  })

  const poles = createPoles(ctx, phys, env, (p) => {
    if (J.car?.body === p.car || Math.hypot(cam.position.x - p.x, cam.position.z - p.z) < 45)
      audio.impact(p.speed, true, p)
    if (J.car?.body === p.car) {
      panel.flash()
      fx.bump(Math.min(0.8, p.speed / 30))
    }
  })
  for (const c of cars)
    c.body.addEventListener('collide', (e) => {
      if (c !== J.car || e.body.collisionFilterGroup === G.GROUND || !e.body.collisionResponse) return
      const v = Math.abs(e.contact.getImpactVelocityAlongNormal())
      if (v > 1.6) {
        audio.impact(v, false, c.body.position)
        fx.bump(Math.min(1, v / 14))
        if (v > 5) panel.flash()
      }
    })
  // Headlight and tail light glows, plus light pools in front of moving cars.
  const lightCars = cars
  const glowTex = (() => {
    const c = document.createElement('canvas')
    c.width = c.height = 64
    const g = c.getContext('2d'),
      r = g.createRadialGradient(32, 32, 0, 32, 32, 32)
    r.addColorStop(0, '#ffffffff')
    r.addColorStop(0.25, '#ffffff99')
    r.addColorStop(1, '#ffffff00')
    g.fillStyle = r
    g.fillRect(0, 0, 64, 64)
    return new T.CanvasTexture(c)
  })()
  const mkPoints = (n, color, size) => {
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(n * 3), 3))
    const p = new T.Points(
      g,
      new T.PointsMaterial({
        map: glowTex,
        color,
        size,
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
      }),
    )
    p.frustumCulled = false
    scene.add(p)
    return p
  }
  const heads = mkPoints(lightCars.length * 2, 0xfff1cf, 1.5),
    tails = mkPoints(lightCars.length * 2, 0xff3a26, 0.9)
  const beamMat = new T.MeshBasicMaterial({
    map: (() => {
      const c = document.createElement('canvas')
      c.width = c.height = 128
      const g = c.getContext('2d'),
        r = g.createRadialGradient(20, 64, 4, 50, 64, 80)
      r.addColorStop(0, '#fff3d8cc')
      r.addColorStop(0.5, '#ffe9bf44')
      r.addColorStop(1, '#ffe9bf00')
      g.fillStyle = r
      g.fillRect(0, 0, 128, 128)
      return new T.CanvasTexture(c)
    })(),
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    polygonOffset: true,
    polygonOffsetFactor: -4,
  })
  const beams = new T.InstancedMesh(new T.PlaneGeometry(1, 1).rotateX(-PI / 2), beamMat, lightCars.length)
  beams.frustumCulled = false
  beams.renderOrder = 3
  scene.add(beams)
  const spot = new T.SpotLight(0xfff1d6, 0, 60, 0.55, 0.65, 1.1)
  const spotTarget = new T.Object3D()
  scene.add(spot, spotTarget)
  spot.target = spotTarget

  // ---------- Input ----------
  const keys = new Set()
  let mode = 'explore',
    hood = false
  const typing = () => ['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement?.tagName)
  window.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return
    if (paused && ['Space', 'Escape', 'KeyP', 'Enter'].includes(e.code)) {
      e.preventDefault()
      if (!e.repeat) togglePause()
      return
    }
    if (paused && e.code !== 'KeyM') return
    if (typing() && e.code === 'Escape') {
      document.activeElement.blur()
      document.body.classList.remove('envopen')
      return
    }
    if (typing() && e.code !== 'Escape') return
    const k = e.key.toLowerCase()
    if (!e.repeat && k === 'm') {
      audio.mute()
      return
    }
    if (!e.repeat && k === 'c' && J.car) {
      cameraButton()
      return
    }
    if (!e.repeat && k === 'v') {
      toggleQuality()
      return
    }
    if (!e.repeat && k === 'g') {
      quickDrive()
      return
    }
    if (
      e.code === 'Enter' &&
      document.activeElement?.tagName === 'BUTTON' &&
      document.activeElement.matches(':focus-visible')
    )
      return
    if (e.code === 'Enter') e.preventDefault()
    if (mode === 'play') {
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault()
      keys.add(e.code)
      if (e.repeat) return
      if (k === 'e') toggleCar()
      if (k === 'q') kick()
      if (k === 'r') reset()
      if (k === 'p') togglePause()
      if (e.code === 'Escape') setMode('explore')
      if (k === '?' || k === '/') $('#help').classList.toggle('open')
    } else {
      if (e.repeat) return
      if ('1234'.includes(k)) go(+k - 1)
      if (k === 't') $('#tour').click()
      if (e.code === 'Space') {
        e.preventDefault()
        togglePause()
      }
      if (e.code === 'Enter') setMode('play')
    }
    if (k === 'h') document.body.classList.toggle('hide')
    if (k === 'f') $('#full').click()
  })
  window.addEventListener('keyup', (e) => keys.delete(e.code))
  window.addEventListener('blur', () => keys.clear())
  const touch = { x: 0, y: 0, run: false, jump: false }
  const held = (...codes) => codes.some((c) => keys.has(c))
  const axis = () => {
    let x = (held('KeyD', 'ArrowRight') ? 1 : 0) - (held('KeyA', 'ArrowLeft') ? 1 : 0) + touch.x
    let y = (held('KeyW', 'ArrowUp') ? 1 : 0) - (held('KeyS', 'ArrowDown') ? 1 : 0) + touch.y
    return [clamp(x, -1, 1), clamp(y, -1, 1)]
  }

  // ---------- Camera ----------
  const controls = new ctx.OrbitControls(cam, renderer.domElement)
  controls.enableDamping = true
  controls.dampingFactor = 0.095
  controls.screenSpacePanning = false
  controls.zoomToCursor = true
  controls.autoRotateSpeed = 0.55
  let flight = null,
    lastTouch = -10,
    clock = 0,
    paused = false
  const focus = new T.Vector3()
  function exploreLimits() {
    controls.maxPolarAngle = PI * 0.477
    controls.minDistance = 13
    controls.maxDistance = 535
    controls.enablePan = true
    controls.zoomToCursor = true
  }
  function playLimits() {
    controls.maxPolarAngle = PI * 0.56
    controls.minDistance = J.car ? 6 : 3
    controls.maxDistance = J.car ? 60 : 40
    controls.enablePan = false
    controls.zoomToCursor = false
  }
  exploreLimits()
  const tabs = [...document.querySelectorAll('.v')]
  const active = (i) => tabs.forEach((a, k) => a.setAttribute('aria-pressed', k === i))
  function tour(v) {
    controls.autoRotate = v
    $('#tour').setAttribute('aria-pressed', v)
  }
  function go(i, immediate = false) {
    if (mode === 'play') setMode('explore')
    tour(false)
    active(i)
    const [a, b] = views[i].map((q) => new T.Vector3(...q))
    if (immediate) {
      cam.position.copy(a)
      controls.target.copy(b)
      controls.update()
    } else flight = { from: cam.position.clone(), target: controls.target.clone(), a, b, t: performance.now() }
  }
  tabs.forEach((el, i) => (el.onclick = () => go(i)))
  controls.addEventListener('start', () => {
    flight = null
    lastTouch = clock
    if (mode === 'explore') {
      tour(false)
      active(-1)
    }
  })
  renderer.domElement.addEventListener('pointerdown', () => (lastTouch = clock))
  renderer.domElement.addEventListener('wheel', () => (lastTouch = clock), { passive: true })
  $('#tour').onclick = () => {
    if (mode === 'play') return
    flight = null
    active(-1)
    tour(!controls.autoRotate)
  }
  function togglePause() {
    paused = !paused
    document.body.classList.toggle('paused', paused)
    keys.clear()
    $('#pause').innerHTML = paused
      ? '<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg>'
      : '<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" stroke-width="3"/></svg>'
    $('#pause').title = paused ? 'Resume (Space / P)' : 'Pause (Space / P)'
    $('#pause').setAttribute('aria-label', $('#pause').title)
    toast(paused ? 'Paused' : 'Resumed', 1.2)
  }
  $('#pause').onclick = togglePause
  $('#full').onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch {
      document.body.classList.toggle('hide')
    }
  }
  function headPos(out) {
    if (J.car) {
      const p = J.car.body.position
      return out.set(p.x, p.y + 0.9, p.z)
    }
    return out.set(jb.position.x, jb.position.y + 1.55, jb.position.z)
  }
  function setMode(m) {
    if (m === mode) return
    mode = m
    resize()
    document.body.classList.remove('envopen')
    document.body.classList.toggle('playing', m === 'play')
    $('#play').setAttribute('aria-pressed', m === 'play')
    $('#play span').textContent = m === 'play' ? 'Explore' : J.car ? 'Resume drive' : 'Play as John'
    $('#play').title = m === 'play' ? 'Explore (Esc)' : 'Play (Enter)'
    keys.clear()
    if (m === 'play') {
      tour(false)
      active(-1)
      playLimits()
      headPos(focus)
      // Fly in behind John.
      const back = new T.Vector3(-Math.sin(J.yaw), 0, -Math.cos(J.yaw)).multiplyScalar(8.5)
      flight = {
        from: cam.position.clone(),
        target: controls.target.clone(),
        a: focus
          .clone()
          .add(back)
          .add(new T.Vector3(0, 3.2, 0)),
        b: focus.clone(),
        t: performance.now(),
        play: true,
      }
      $('#help').classList.remove('open')
      helpTimer = 0
    } else {
      exploreLimits()
      go(0)
    }
  }
  let helpTimer = 0
  renderer.domElement.addEventListener('pointerdown', () => {
    document.activeElement?.blur()
    document.body.classList.remove('envopen')
  })
  $('#play').onclick = () => setMode(mode === 'play' ? 'explore' : 'play')
  $('#helpbtn').onclick = () => $('#help').classList.toggle('open')

  // ---------- Actions ----------
  const v3 = new C.Vec3(),
    fwd = new C.Vec3(),
    side = new C.Vec3(),
    upv = new C.Vec3()
  function nearestCar() {
    let best = null,
      bd = 3.6
    for (let c of cars) {
      const p = c.body.position,
        d = Math.hypot(p.x - jb.position.x, p.z - jb.position.z)
      if (Math.abs(p.y - jb.position.y - COM) > 2.5) continue
      if (c.state === null && c.speed > 2.5) continue
      if (d < bd) {
        bd = d
        best = c
      }
    }
    return best
  }
  function cameraButton() {
    if (J.car) {
      hood = !hood
      $('#camera').setAttribute('aria-pressed', hood)
    }
  }
  $('#camera').onclick = cameraButton
  function quickDrive() {
    if (paused) togglePause()
    if (J.car) exitCar()
    setMode('play')
    flight = null
    const b = passCar.body
    b.position.set(-257, 0.71, -93.65)
    b.velocity.setZero()
    b.angularVelocity.setZero()
    b.quaternion.setFromAxisAngle(Yc, PI)
    b.aabbNeedsUpdate = true
    b.wakeUp()
    jb.position.set(-257, 0.21, -92)
    toggleCar(passCar)
    headPos(focus)
    controls.target.copy(focus)
    cam.position.copy(focus).add(new T.Vector3(8.65, 2.15, 0))
    controls.update()
    lastTouch = -10
    toastTimer = 0
    $('#toast').classList.remove('on')
    $('#help').classList.remove('open')
  }
  $('#drive').onclick = quickDrive
  $('#resume').onclick = togglePause
  function toggleCar(chosen) {
    if (J.car) return exitCar()
    const c = chosen === passCar ? passCar : nearestCar()
    if (!c) return toast('No car close enough. Walk up to one and press E.')
    if (c.state === null) {
      // Take a car from the traffic: the driver jumps out and runs off.
      const b = c.body
      b.quaternion.vmult(new C.Vec3(0, 0, -1.6), v3)
      const path =
        c.type === 'coast'
          ? npcs.paths[0]
          : npcs.paths.find((p) => p.type === 'row' && Math.abs(p.z - c.z) < 7) || npcs.paths[0]
      npcs.spawnDriver(b.position.x + v3.x, b.position.z + v3.z, path)
      toDynamic(c, 'stolen')
      toast('“Hey! That’s my car!”', 2.2)
    }
    J.car = c
    audio.door()
    resize()
    c.state = c.state === 'parked' ? 'driven' : c.state
    world.removeBody(jb)
    john.root.visible = false
    c.body.wakeUp()
    playLimits()
    controls.minDistance = 6
    // Pull the camera back to a driving distance.
    const o = cam.position.clone().sub(controls.target)
    if (o.length() < 11) cam.position.copy(controls.target).add(o.setLength(12))
  }
  function exitCar() {
    const c = J.car,
      b = c.body
    const speed = b.velocity.length()
    for (let s of [-1, 1]) {
      b.quaternion.vmult(new C.Vec3(0, 0, -1.9 * s), v3)
      const x = b.position.x + v3.x,
        z = b.position.z + v3.z
      const y = phys.groundBelow(x, b.position.y + 2, z, 6, G.GROUND | G.STATIC)
      if (y !== null && y < b.position.y + 1) {
        jb.position.set(x, y + 0.05, z)
        break
      }
      jb.position.set(b.position.x, b.position.y + 1.5, b.position.z)
    }
    jb.velocity.set(b.velocity.x * 0.5, 2, b.velocity.z * 0.5)
    world.addBody(jb)
    john.root.visible = true
    J.yaw = Math.atan2(v3.x, v3.z)
    J.car = null
    audio.door()
    resize()
    hood = false
    $('#camera').setAttribute('aria-pressed', 'false')
    if (c.state === 'driven') c.state = 'parked'
    playLimits()
    if (speed > 8) toast('John bails out!', 1.6)
  }
  function kick() {
    if (J.car || J.kick > 0) return
    J.kick = 0.35
    audio.kick()
    const fx = Math.sin(J.yaw),
      fz = Math.cos(J.yaw)
    let hit = 0
    for (let p of props) {
      const b = p.body,
        dx = b.position.x - jb.position.x,
        dz = b.position.z - jb.position.z,
        d = Math.hypot(dx, dz)
      if (d > 1.9 || (dx * fx + dz * fz) / (d || 1) < 0.25) continue
      const power = p.kind === 'ball' ? 9 : 6.5
      b.wakeUp()
      b.applyImpulse(
        new C.Vec3(fx * power * b.mass, (p.kind === 'ball' ? 4.5 : 2.5) * b.mass, fz * power * b.mass),
      )
      hit++
    }
    if (!hit)
      for (let c of cars) {
        if (c.state === null) continue
        const b = c.body,
          dx = b.position.x - jb.position.x,
          dz = b.position.z - jb.position.z
        if (Math.hypot(dx, dz) < 2.6 && dx * fx + dz * fz > 0) {
          b.wakeUp()
          b.applyImpulse(
            new C.Vec3(fx * 900, 300, fz * 900),
            new C.Vec3(b.position.x - fx * 0.3, b.position.y + 0.4, b.position.z - fz * 0.3),
          )
          toast('Thud.', 1)
          break
        }
      }
  }
  function reset() {
    if (J.car) {
      const b = J.car.body
      const yaw = new T.Euler().setFromQuaternion(
        new T.Quaternion(b.quaternion.x, b.quaternion.y, b.quaternion.z, b.quaternion.w),
        'YXZ',
      ).y
      b.quaternion.setFromAxisAngle(Yc, yaw)
      b.position.y += 1.2
      b.velocity.setZero()
      b.angularVelocity.setZero()
      toast('Car flipped back onto its wheels.', 1.6)
    } else {
      jb.position.copy(spawn)
      jb.velocity.setZero()
      toast('John is back on the promenade.', 1.6)
    }
  }

  // ---------- Fixed-step controllers ----------
  world.addEventListener('preStep', () => {
    const dt = world.dt
    // Traffic moves along its lanes.
    for (let c of traffic) {
      if (c.state) continue
      const b = c.body,
        [x0, z0] = pose(c, c.u)
      c.u += c.s * c.speed * dt * (c.type === 'coast' ? Math.cos(tangent(x0)) : 1)
      const [x1, z1, yaw] = pose(c, c.u)
      if (Math.abs(x1 - x0) > 20) {
        b.position.set(x1, 0.15 + COM, z1)
        b.velocity.set(Math.cos(yaw) * c.speed, 0, -Math.sin(yaw) * c.speed)
      } else {
        b.position.set(x0, 0.15 + COM, z0)
        b.velocity.set((x1 - x0) / dt, 0, (z1 - z0) / dt)
      }
      b.quaternion.setFromAxisAngle(Yc, yaw)
      b.angularVelocity.setZero()
    }
    if (J.car) driveCar(J.car, dt)
    else walkJohn(dt)
    // Cars nobody is driving have their handbrake on.
    for (let c of cars) {
      const b = c.body
      if (!c.state || c === J.car || b.sleepState === C.Body.SLEEPING) continue
      b.quaternion.vmult(upv.set(0, 1, 0), upv)
      if (upv.y < 0.6 || b.position.y > 1.6) continue
      b.quaternion.vmult(fwd.set(1, 0, 0), fwd)
      b.quaternion.vmult(side.set(0, 0, 1), side)
      const vf = b.velocity.dot(fwd),
        vs = b.velocity.dot(side),
        kf = Math.min(1, 2.2 * dt),
        ks = Math.min(1, 7 * dt)
      b.velocity.x -= fwd.x * vf * kf + side.x * vs * ks
      b.velocity.z -= fwd.z * vf * kf + side.z * vs * ks
      b.angularVelocity.y *= 1 - Math.min(1, 3 * dt)
    }
    // Water: things float, cars sink slowly.
    for (let b of world.bodies) {
      if (b.type !== C.Body.DYNAMIC || b.position.y > -0.3 || b.sleepState === C.Body.SLEEPING) continue
      const depth = clamp(-0.3 - b.position.y, 0, 1.5)
      const lift = b === jb ? 0 : b.mass > 500 ? 10.5 : b.mass > 50 ? 12 : 22
      b.velocity.y += lift * Math.min(1, depth * 1.6) * dt
      b.velocity.x *= 1 - 1.4 * dt
      b.velocity.z *= 1 - 1.4 * dt
      b.velocity.y *= 1 - 1.8 * dt
      b.angularVelocity.scale(1 - 1.5 * dt, b.angularVelocity)
    }
  })

  function walkJohn(dt) {
    const p = jb.position,
      v = jb.velocity
    const gy = phys.groundBelow(p.x, p.y + 0.4, p.z, 0.62, G.GROUND | G.STATIC | G.PROP | G.CAR | G.TRAFFIC)
    J.grounded = gy !== null && gy > p.y - 0.16 && v.y < 2.5
    if (gy !== null) J.groundY = gy
    J.inWater = p.y < -0.62 && !J.grounded
    const [ax, ay] = playing() ? axis() : [0, 0]
    // Movement is relative to where the camera looks.
    const cx = controls.target.x - cam.position.x,
      cz = controls.target.z - cam.position.z,
      cl = Math.hypot(cx, cz) || 1
    const fx = cx / cl,
      fz = cz / cl
    let mx = fx * ay - fz * ax,
      mz = fz * ay + fx * ax
    const ml = Math.hypot(mx, mz)
    if (ml > 1) {
      mx /= ml
      mz /= ml
    }
    const run = held('ShiftLeft', 'ShiftRight') || touch.run
    const top = J.inWater ? 1.7 : run ? 6.4 : 2.6
    const acc = J.grounded || J.inWater ? 16 : 3.5
    v.x += clamp(mx * top - v.x, -acc * dt, acc * dt)
    v.z += clamp(mz * top - v.z, -acc * dt, acc * dt)
    if (ml > 0.1) J.yaw = Math.atan2(mx, mz)
    if ((held('Space') || touch.jump) && J.grounded && playing()) {
      v.y = 6.6
      J.grounded = false
      touch.jump = false
    }
    if (J.inWater && p.z < phys.sandEdge(clamp(p.x, -260, 240)) + 0.9 && ml > 0.1) v.y = Math.max(v.y, 3.4)
    if (J.inWater) {
      // Tread water with the head above the surface; the open sea pushes back to the beach.
      v.y += ((-1.05 - p.y) * 9 - v.y * 2.5) * dt
      const shoreline = phys.sandEdge(clamp(p.x, -260, 240))
      if (p.z > shoreline + 45) v.z -= 6 * dt
    }
    if (J.grounded && v.y < 0) v.y = Math.max(v.y, -1)
  }
  const playing = () => mode === 'play' && !flight

  function driveCar(c, dt) {
    const b = c.body
    b.quaternion.vmult(fwd.set(1, 0, 0), fwd)
    b.quaternion.vmult(side.set(0, 0, 1), side)
    b.quaternion.vmult(upv.set(0, 1, 0), upv)
    const gy = phys.groundBelow(b.position.x, b.position.y, b.position.z, 1.05, G.GROUND | G.STATIC)
    const onWheels = gy !== null && upv.y > 0.55
    const [ax, ay] = playing() ? axis() : [0, 0]
    const v = b.velocity,
      vf = v.dot(fwd),
      vs = v.dot(side)
    c.vf = vf
    if (onWheels) {
      const hand = held('Space') && playing()
      const max = run() ? 42 : 34
      let a = 0
      if (ay > 0) a = vf < max ? 15 * (1 - Math.max(0, vf) / (max * 1.15)) + 3 : 0
      else if (ay < 0) a = vf > 0.8 ? -26 : vf > -11 ? -9 : 0
      else a = -Math.sign(vf) * Math.min(Math.abs(vf), 2.2)
      if (hand) a -= Math.sign(vf) * Math.min(Math.abs(vf) / dt, 9)
      v.x += fwd.x * a * dt
      v.y += fwd.y * a * dt
      v.z += fwd.z * a * dt
      const grip = hand ? 1.4 : 8.5
      const k = Math.min(1, grip * dt)
      v.x -= side.x * vs * k
      v.z -= side.z * vs * k
      // Steering turns faster at low speed and gently at high speed.
      const steer = -ax
      const want = steer * 1.85 * clamp(vf / 5, -1, 1) * (1 / (1 + Math.abs(vf) / 30)) * (hand ? 1.35 : 1)
      b.angularVelocity.y += (want - b.angularVelocity.y) * Math.min(1, 9 * dt)
      b.wakeUp()
    }
  }
  const run = () => held('ShiftLeft', 'ShiftRight') || touch.run

  // ---------- Per-frame logic ----------
  const hazards = []
  function hazardFor(c) {
    const b = c.body
    if (!c.h) c.h = { body: b, fx: 0, fz: 0, sx: 0, sz: 0, vf: 0, speed: 0 }
    const h = c.h,
      q = b.quaternion
    q.vmult(fwd.set(1, 0, 0), fwd)
    const l = Math.hypot(fwd.x, fwd.z) || 1
    h.fx = fwd.x / l
    h.fz = fwd.z / l
    h.sx = -h.fz
    h.sz = h.fx
    h.vf = b.velocity.x * h.fx + b.velocity.z * h.fz
    h.speed = Math.hypot(b.velocity.x, b.velocity.z)
    return h
  }
  function trafficBrains(dt) {
    const obstacles = []
    if (!J.car) obstacles.push([jb.position.x, jb.position.z, 3.6, 1.5])
    for (let c of cars) if (c.state) obstacles.push([c.body.position.x, c.body.position.z, 6.2, 2.1])
    for (let n of npcs.list)
      obstacles.push([n.body ? n.body.position.x : n.x, n.body ? n.body.position.z : n.z, 4, 1.4])
    for (let [, lane] of lanes) {
      for (let c of lane) {
        if (c.state) continue
        const p = c.body.position,
          h = hazardFor(c)
        const dir = c.s > 0 ? 1 : -1
        let limit = c.base
        const check = (x, z, gap, width) => {
          const dx = x - p.x,
            dz = z - p.z
          if (dx * dx + dz * dz > 400) return
          const along = dx * h.fx + dz * h.fz,
            lat = Math.abs(-dx * h.fz + dz * h.fx)
          if (along > 0.5 && along < 18 && lat < width)
            limit = Math.min(limit, Math.max(0, (along - gap) * 0.9))
        }
        for (let o of obstacles) check(o[0], o[1], o[2], o[3])
        for (let o of lane) if (o !== c && !o.state) check(o.body.position.x, o.body.position.z, 6.5, 1.8)
        c.speed += clamp(limit - c.speed, -10 * dt, 2.6 * dt)
        c.blocked = limit < 0.5 ? (c.blocked || 0) + dt : 0
        void dir
      }
    }
  }

  const tmpQ = new T.Quaternion(),
    tmpV = new T.Vector3(),
    camOff = new T.Vector3(),
    newFocus = new T.Vector3(),
    m4 = new T.Matrix4()
  const beamLocal = new T.Matrix4()
    .makeTranslation(9.5, 0.06, 0)
    .multiply(new T.Matrix4().makeScale(15, 1, 6.5))
  function frame(now) {
    const dt = clamp((now - before) / 1000, 0, 0.05)
    before = now
    if (!paused) {
      clock += dt
      for (let c of crashQueue) {
        if (!c.state) {
          toDynamic(c, 'wreck')
          if (J.car && mode === 'play') toast('Crash!', 1)
        }
      }
      crashQueue.clear()
      trafficBrains(dt)
      world.step(1 / 60, dt, 4)
      poles.update(dt)
      phys.update()
      waterUniform.value = clock
      wheel.rotation.z = clock * 0.093
      for (let o of cabins) o.rotation.z = -wheel.rotation.z
      // Wrecks are towed back into traffic after a while, once nobody is watching.
      for (let c of traffic) {
        if (c.state !== 'wreck' && c.state !== 'stolen') continue
        if (c === J.car) continue
        const far = c.body.position.distanceTo(jb.position) > 45 && cam.position.distanceTo(c.obj.position) > 70
        if ((clock - c.since > 40 && far) || c.body.position.y < -6) toTraffic(c)
      }
      for (let c of cars) {
        if (c.state === 'parked' && c.body.position.y < -6 && c.home) {
          const [p, yaw] = c.home
          c.body.position.set(p.x, p.y + 0.02 + COM, p.z)
          c.body.quaternion.setFromAxisAngle(Yc, yaw)
          c.body.velocity.setZero()
          c.body.angularVelocity.setZero()
        }
      }
      for (let p of props) {
        if (p.body.position.y < -5) {
          const [x, y, z, yaw] = p.home
          p.body.position.set(x, y, z)
          p.body.quaternion.setFromAxisAngle(Yc, yaw)
          p.body.velocity.setZero()
          p.body.angularVelocity.setZero()
          p.body.sleep()
        }
      }
      if (J.car && J.car.body.position.y < -2.2) {
        toast('The car sank. John swims for the beach.', 2.4)
        const c = J.car
        exitCar()
        jb.position.y = -1
        if (c.state === 'parked' && c.home) c.body.position.y = -7
      }
      // Pedestrians
      hazards.length = 0
      for (let c of cars) {
        const h = hazardFor(c)
        if (h.speed > 2.5) hazards.push(h)
      }
      npcs.update(dt, {
        john: {
          x: jb.position.x,
          z: jb.position.z,
          onFoot: !J.car,
          speed: Math.hypot(jb.velocity.x, jb.velocity.z),
        },
        hazards,
        camDist2: (x, z) => (x - cam.position.x) ** 2 + (z - cam.position.z) ** 2,
      })
    }
    // John
    if (!J.car) {
      john.root.position.set(jb.position.x, jb.position.y, jb.position.z)
      const sp = Math.hypot(jb.velocity.x, jb.velocity.z)
      J.speed = sp
      let d = J.yaw - john.root.rotation.y
      d = Math.atan2(Math.sin(d), Math.cos(d))
      john.root.rotation.y += d * Math.min(1, dt * 12)
      J.kick = Math.max(0, J.kick - dt)
      animate(john, paused ? 0 : dt, sp, {
        air: !J.grounded && !J.inWater && jb.velocity.y > -6 && Math.abs(jb.position.y - J.groundY) > 0.35,
        swim: J.inWater,
        kick: J.kick > 0 ? 1 - J.kick / 0.35 : 0,
      })
      john.shadow.position.y = J.groundY - jb.position.y + 0.04
      john.shadow.visible = !J.inWater && jb.position.y - J.groundY < 4
    }

    env.update(dt, !paused)
    const lights = env.state.lights
    const atPlayer = J.car?.body.position || jb.position
    audio.tick(
      dt,
      J,
      env,
      mode === 'play',
      paused,
      axis()[1],
      held('Space'),
      mode === 'play' ? Math.hypot(Math.min(0, atPlayer.x + 217), atPlayer.z - shore(atPlayer.x) - 32) : 50,
    )

    // Camera
    if (flight) {
      const { a, b, from, target, t } = flight,
        q = Math.min(1, (now - t) / 1400),
        r = q * q * (3 - 2 * q)
      if (flight.play) {
        headPos(b)
        a.copy(b)
          .add(new T.Vector3(-Math.sin(J.yaw), 0, -Math.cos(J.yaw)).multiplyScalar(8.5))
          .add(new T.Vector3(0, 3.2, 0))
      }
      cam.position.lerpVectors(from, a, r)
      cam.position.y += Math.sin(r * PI) * (flight.play ? 8 : 19)
      controls.target.lerpVectors(target, b, r)
      if (q >= 1) {
        flight = null
        if (mode === 'play') focus.copy(controls.target)
      }
    } else if (mode === 'play') {
      headPos(newFocus)
      focus.lerp(newFocus, 1 - Math.exp(-dt * 14))
      camOff.copy(cam.position).sub(controls.target)
      // While driving, the camera swings round behind the car unless you are steering it.
      if (J.car && clock - lastTouch > 1.4) {
        const h = hazardFor(J.car)
        if (h.speed > 2) {
          const want = Math.atan2(-h.fx * Math.sign(h.vf || 1), -h.fz * Math.sign(h.vf || 1))
          const cur = Math.atan2(camOff.x, camOff.z)
          let dd = want - cur
          dd = Math.atan2(Math.sin(dd), Math.cos(dd))
          camOff.applyAxisAngle(tmpV.set(0, 1, 0), dd * Math.min(1, dt * 2.2))
        }
      }
      controls.target.copy(focus)
      cam.position.copy(focus).add(camOff)
    }
    controls.update(dt)
    if (cam.position.y < 0.7) cam.position.y = 0.7
    // Keep the camera on John's side of walls: pull it in front of the first building it would pass through.
    let restore = null
    if (mode === 'play' && !flight) {
      const hit = phys.rayHit(controls.target, cam.position)
      if (hit) {
        restore = cam.position.clone()
        tmpV.copy(cam.position).sub(controls.target)
        const len = tmpV.length()
        const d = Math.max(
          0.6,
          Math.hypot(hit.x - controls.target.x, hit.y - controls.target.y, hit.z - controls.target.z) - 0.4,
        )
        cam.position.copy(controls.target).addScaledVector(tmpV, d / len)
      }
    }

    // Car lights
    heads.visible = tails.visible = beams.visible = lights > 0.02
    if (lights > 0.02) {
      const hp = heads.geometry.attributes.position,
        tp = tails.geometry.attributes.position
      let i = 0
      for (let c of lightCars) {
        const o = c.obj,
          on = c.state === null || c === J.car || (c.state === 'wreck' && clock - c.since < 6)
        o.updateMatrixWorld()
        for (let s of [-1, 1]) {
          if (on) {
            tmpV.set(2.2, 0.63, s * 0.6).applyMatrix4(o.matrixWorld)
            hp.setXYZ(i, tmpV.x, tmpV.y, tmpV.z)
            tmpV.set(-2.2, 0.66, s * 0.6).applyMatrix4(o.matrixWorld)
            tp.setXYZ(i, tmpV.x, tmpV.y, tmpV.z)
          } else {
            hp.setXYZ(i, 0, -50, 0)
            tp.setXYZ(i, 0, -50, 0)
          }
          i++
        }
      }
      hp.needsUpdate = tp.needsUpdate = true
      heads.material.opacity = lights
      tails.material.opacity = lights
      let k = 0
      for (let c of lightCars) {
        const on = c.state === null || c === J.car
        if (on) {
          beams.setMatrixAt(k, m4.multiplyMatrices(c.obj.matrixWorld, beamLocal))
        } else beams.setMatrixAt(k, m4.makeScale(0, 0, 0))
        k++
      }
      beams.instanceMatrix.needsUpdate = true
      beamMat.opacity = lights * 0.42
    }
    if (J.car) {
      const o = J.car.obj
      spot.position.set(2.3, 0.8, 0).applyMatrix4(o.matrixWorld)
      spotTarget.position.set(18, -0.6, 0).applyMatrix4(o.matrixWorld)
      spot.intensity = lights * 55
    } else spot.intensity = 0

    // HUD
    const hr = env.state.hour,
      hh = Math.floor(hr),
      mm = Math.floor((hr - hh) * 60)
    const clockText = String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0')
    if ($('#clock').textContent !== clockText) $('#clock').textContent = clockText
    const wxText = (env.state.auto ? 'Auto · ' : '') + env.state.weather
    if ($('#wxname').textContent !== wxText) syncWeatherButtons()
    if (document.activeElement !== $('#time')) $('#time').value = hr.toFixed(2)
    $('#speedo').classList.toggle('on', !!J.car && mode === 'play')
    if (J.car) $('#kmh').textContent = String(Math.round(Math.abs(J.car.vf || 0) * 3.6)).padStart(2, '0')
    let prompt = ''
    if (mode === 'play' && !flight) {
      if (J.car) {
        const up = new C.Vec3()
        J.car.body.quaternion.vmult(new C.Vec3(0, 1, 0), up)
        prompt = up.y < 0.4 ? 'Upside down. Press R to flip the car' : ''
      } else if (J.inWater) prompt = 'Swimming. Head back to the beach'
      else {
        const c = nearestCar()
        if (c) prompt = c.state === null ? 'E to take this car' : 'E to drive'
      }
    }
    if ($('#prompt').textContent !== prompt) $('#prompt').textContent = prompt
    $('#prompt').classList.toggle('on', !!prompt)
    if (toastTimer > 0) {
      toastTimer -= dt
      if (toastTimer <= 0) $('#toast').classList.remove('on')
    }
    if (helpTimer > 0) {
      helpTimer -= dt
      if (helpTimer <= 0) $('#help').classList.remove('open')
    }
    // Name tag over John while exploring.
    if (mode === 'explore' && !J.car) {
      tmpV.set(jb.position.x, jb.position.y + 2.25, jb.position.z).project(cam)
      const vis =
        tmpV.z < 1 &&
        Math.abs(tmpV.x) < 1 &&
        Math.abs(tmpV.y) < 1 &&
        cam.position.distanceTo(john.root.position) < 220
      label.style.display = vis ? 'block' : 'none'
      if (vis)
        label.style.transform = `translate(${((tmpV.x + 1) / 2) * innerWidth}px, ${((1 - tmpV.y) / 2) * innerHeight}px) translate(-50%, -100%)`
    } else label.style.display = 'none'

    const inSeat = mode === 'play' && J.car && hood && !flight
    let saved
    if (inSeat) {
      saved = [cam.position.clone(), cam.quaternion.clone()]
      const car = J.car.obj
      cam.position.copy(car.localToWorld(new T.Vector3(1.21, 1.22, 0)))
      cam.lookAt(car.localToWorld(new T.Vector3(16, 1.48, 0)))
    }
    panel.draw(mode, J, env, atPlayer, cam, cars, clock, paused)
    // Field of view widens with speed in the chase view.
    const kmh = mode === 'play' && J.car ? Math.abs(J.car.vf || 0) : 0
    const fov = baseFov + (J.car && !inSeat ? Math.min(9, Math.max(0, kmh - 8) * 0.27) : 0)
    if (Math.abs(cam.fov - fov) > 0.01) {
      cam.fov += (fov - cam.fov) * Math.min(1, dt * 3)
      cam.updateProjectionMatrix()
    }
    const hour = env.state.hour
    audio.listen(cam)
    fx.render(dt, {
      play: mode === 'play' && !paused,
      night: env.state.night,
      wet: env.weather.wet || 0,
      speed: paused ? 0 : clamp((kmh - 14) / 26, 0, 1),
      warm: Math.max(0, 1 - Math.abs(hour - 18.4) / 1.6, 1 - Math.abs(hour - 6.2) / 1.4) * (1 - (env.weather.cloud || 0) * 0.7),
    })
    if (saved) {
      cam.position.copy(saved[0])
      cam.quaternion.copy(saved[1])
    }
    if (restore) cam.position.copy(restore)
    requestAnimationFrame(frame)
  }

  // ---------- Environment controls ----------
  const wxButtons = [...document.querySelectorAll('#wx button')]
  function syncWeatherButtons() {
    wxButtons.forEach((b) =>
      b.setAttribute(
        'aria-pressed',
        b.dataset.w === 'auto' ? env.state.auto : !env.state.auto && b.dataset.w === env.state.weather,
      ),
    )
    $('#wxname').textContent = env.state.auto ? 'Auto · ' + env.state.weather : env.state.weather
  }
  wxButtons.forEach(
    (b) =>
      (b.onclick = () => {
        if (b.dataset.w === 'auto') {
          env.state.auto = !env.state.auto
          env.state.autoClock = 0
        } else {
          env.state.auto = false
          env.setWeather(b.dataset.w)
        }
        syncWeatherButtons()
        b.blur()
      }),
  )
  $('#volume').onchange = (e) => e.target.blur()
  document.querySelector('#env .head').onclick = (event) => {
    if (!event.target.closest('button')) $('#envtoggle').click()
  }
  $('#time').oninput = (e) => env.setHour(+e.target.value)
  $('#time').onchange = (e) => e.target.blur()
  $('#speed').onchange = (e) => {
    env.state.daySeconds = +e.target.value
    e.target.blur()
  }
  const quality = $('#quality')
  quality.value = fx.quality
  quality.onchange = (e) => {
    fx.setQuality(e.target.value)
    renderer.shadowMap.needsUpdate = true
    e.target.blur()
  }
  function toggleQuality() {
    fx.setQuality(fx.quality === 'enhanced' ? 'classic' : 'enhanced')
    quality.value = fx.quality
    renderer.shadowMap.needsUpdate = true
    toast(fx.quality === 'enhanced' ? 'Graphics: Enhanced' : 'Graphics: Classic')
  }
  $('#envtoggle').onclick = () => {
    $('#envtoggle').setAttribute('aria-expanded', document.body.classList.toggle('envopen'))
    $('#envtoggle').blur()
  }
  syncWeatherButtons()

  // Touch controls: a joystick on the left, buttons on the right.
  const stick = $('#stick'),
    knob = $('#knob')
  let stickId = null,
    sx = 0,
    sy = 0
  stick.addEventListener('pointerdown', (e) => {
    stickId = e.pointerId
    stick.setPointerCapture(e.pointerId)
    const r = stick.getBoundingClientRect()
    sx = r.left + r.width / 2
    sy = r.top + r.height / 2
    move(e)
  })
  const move = (e) => {
    if (e.pointerId !== stickId) return
    let dx = (e.clientX - sx) / 48,
      dy = (e.clientY - sy) / 48
    const l = Math.hypot(dx, dy)
    if (l > 1) {
      dx /= l
      dy /= l
    }
    touch.x = dx
    touch.y = -dy
    touch.run = l > 0.92
    knob.style.transform = `translate(${dx * 38}px, ${dy * 38}px)`
  }
  stick.addEventListener('pointermove', move)
  const end = () => {
    stickId = null
    touch.x = touch.y = 0
    touch.run = false
    knob.style.transform = ''
  }
  stick.addEventListener('pointerup', end)
  stick.addEventListener('pointercancel', end)
  $('#tjump').onpointerdown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    if (J.car) keys.add('Space')
    else touch.jump = true
  }
  $('#tjump').onpointerup = $('#tjump').onpointercancel = () => keys.delete('Space')
  $('#tcar').onclick = toggleCar
  $('#tkick').onclick = kick

  // ---------- Start ----------
  function resize() {
    const aspect = innerWidth / innerHeight
    cam.aspect = aspect
    cam.fov =
      mode === 'play'
        ? aspect < 1
          ? 73
          : J.car
            ? 60
            : 55
        : Math.min(76, Math.max(39, (2 * Math.atan(0.467 / aspect) * 180) / PI))
    baseFov = cam.fov
    cam.updateProjectionMatrix()
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.45, 1900 / innerWidth))
    renderer.setSize(innerWidth, innerHeight)
    fx.resize()
  }
  window.addEventListener('resize', resize)
  resize()
  go(0, true)
  env.update(0, false)
  renderer.shadowMap.needsUpdate = true
  let before = performance.now()
  $('#msg').remove()
  // Expose a small handle for testing in the browser console.
  window.harbor = {
    audio,
    fx,
    poles,
    quickDrive,
    toggleCar,
    passCar,
    env,
    setMode,
    J,
    cars,
    traffic,
    npcs,
    props,
    world,
    jb,
    keys,
    controls,
    cam,
    toast,
    phys,
    G,
  }
  requestAnimationFrame(frame)
}
