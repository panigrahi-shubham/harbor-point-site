import { createPoles } from './poles.js'
import { soundscape } from './sound.js'
import { dashboard } from './dashboard.js'
import { createFX } from './fx.js'
import { bend, landscape } from './highlands.js'
// Harbor Point: play as Nico. Physics, driving, traffic, pedestrians, day and night, weather.
import * as T from 'three'
import { createPhysics, G, ALL, SAND } from './physics.js'
import { createEnvironment } from './env.js'
import { makeHuman, animate, HERO, HERO_NAME, skiGear, pose } from './people.js'
import * as figures from './figures.js'
import { buildSlopes, skiStep, newSkier, RUN_START } from './slopes.js'
import { LIFT, NAME as PEAK, snowfall, nearest as pisteNearest, along as pisteAlong } from './snowpeak.js'
import { basinE } from './hollow.js'
import { bikeMesh, animateBike, KINDS as BIKES, bikeMat } from './bikes.js'
import { createProps } from './props.js'
import { createNPCs } from './npc.js'
import { drive } from './drive.js'
import { buildRoads } from './roads.js'
import { createWanted } from './wanted.js'
import { createPolice, liveried } from './police.js'
import { createHeli } from './heli.js'
import { createRadio, STATIONS as RADIO } from './radio.js'
import { TACTICAL } from './wanted.js'
import { TURFS, WAVES, TAKE_REWARD, ownsTurf, takeTurf, createWar, findTurf } from './turf.js'
import { createRace } from './race.js'
import { createMissions } from './missions.js'
import { createEffects } from './effects.js'
import * as HP from './health.js'
import * as Save from './save.js'
import { createArsenal, WEAPONS, SHOP } from './arsenal.js'
import { createActors, gunFor } from './actors.js'
import { createRunner } from './race.js'
import { CONTACT } from './story.js'
import { buildInteriors, ROOMS, dance } from './interiors.js'
import { ZIP, ZIP_BOARD, ZIP_YAW, zipPoint, zipSlope } from './northwood.js'
import { createRally, fmtTime } from './rally.js'
import { createFog, placeAt, findPlace, placesList, foundCount, CLUB_DOOR, ALL_FOUND_BONUS, clubOpen, DRINK_PRICE, regionAt } from './explore.js'
import { createBigMap } from './bigmap.js'
import { createTalk } from './voice.js'
import { SCENES, SPEAKERS, pedLine, copLine, BOUNCER, djBreak, talkSegment, songTitle, STATION_TAGS, STATION_DJ } from './dialogue.js'
import { buildNightlife } from './nightlife.js'
import * as Prop from './property.js'
import { wetRoad } from './wetroad.js'
import { createAreas } from './areas.js'
import { createCityLife } from './citylife.js'
import * as east from './east.js'
import { createReflections } from './reflect.js'
import { wind, viewGap } from './sway.js'
import { createBirds } from './birds.js'
import { KINDS, kindOf, createWheels } from './models.js'
import { pineDetail } from './scenery.js'
import { createStreaming, createFarCars, createGraphics, PRESETS, view as sight } from './graphics.js'
import { limitGlow, markGlows } from './haze.js'
import { createStreetLife } from './streetlife.js'
import { poseFight, unposeFight } from './melee.js'
import { createBoats, KINDS as BOATS, DOCKS } from './boats.js'
import { recolor, OUTFITS } from './people.js'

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
  const radio = createRadio(audio)
  // The club's sound system: Pulse 99 through the speakers, muffled out on the street.
  const clubRadio = createRadio(audio)
  clubRadio.set(true, 3)
  // Spoken lines and subtitles (voice.js); what is said is in dialogue.js.
  const talk = createTalk({ audio })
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
  // Close cars get the model's real wheels, which turn as they roll and steer on the player's car.
  const wheels = createWheels()
  function carBody(obj, kinematic) {
    const k = KINDS[kindOf(obj)]
    const b = new C.Body({
      mass: kinematic ? 0 : k.mass,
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
    // Boxes and wheel spheres fitted to the model (models.js KINDS).
    for (const [hx, hy, hz, x, y] of k.boxes) b.addShape(new C.Box(new C.Vec3(hx, hy, hz)), new C.Vec3(x, y - COM, 0))
    for (let x of [-k.axle[0], k.axle[0]])
      for (let z of [-k.axle[1], k.axle[1]]) {
        const s = new C.Sphere(k.wheel - 0.02)
        s.material = M.wheel
        b.addShape(s, new C.Vec3(x, k.wheel - 0.02 - COM, z))
      }
    b.position.set(obj.position.x, obj.position.y + 0.02 + COM, obj.position.z)
    b.quaternion.setFromAxisAngle(Yc, obj.rotation.y)
    world.addBody(b)
    phys.sync(b, obj, new C.Vec3(0, COM, 0))
    return b
  }
  const byBody = new Map()
  function addParked(obj) {
    const c = { obj, body: carBody(obj, false), state: 'parked', home: [obj.position.clone(), obj.rotation.y] }
    c.body.sleep()
    cars.push(c)
    byBody.set(c.body, c)
    return c
  }
  parked.forEach(addParked)
  // A few cars parked on the beach near Nico, and in some driveways.
  const extra = (x, z, yaw, paint, kind = 'car') => {
    const o = new T.Mesh(ctx.vehicle(paint, kind), ctx.carMat)
    o.userData.paint = paint
    o.userData.kind = kind
    o.position.set(x, 0, z)
    o.rotation.y = yaw
    const sh = new T.Mesh(ctx.shadowPlane, ctx.carShadow)
    if (kind === 'truck') sh.scale.set(1.2, 1, 1.12)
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
      const o = extra(p.x, 0, yaw + (rnd() < 0.5 ? PI : 0), ctx.paints[Math.floor(rnd() * ctx.paints.length)], rnd() < 0.3 ? 'truck' : 'car')
      o.position.set(p.x, 0.19, p.z)
      addParked(o)
    })

  // Traffic: kinematic bodies that follow their lanes, brake for obstacles, and become
  // ordinary wrecks if something hits them hard.
  const lanes = new Map()
  for (let c of traffic) {
    c.body = carBody(c.obj, true)
    byBody.set(c.body, c)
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
  function lanePose(c, u) {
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
    b.mass = KINDS[kindOf(c.obj)].mass
    b.updateMassProperties()
    b.collisionFilterGroup = G.CAR
    b.collisionFilterMask = ALL
    b.allowSleep = true
    b.wakeUp()
    c.state = state
    c.since = clock
  }
  function toTraffic(c) {
    if (c.type === 'net') return life.rest(c)
    const b = c.body,
      [x, z, yaw] = lanePose(c, c.u)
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
    repair(c)
  }
  const burntMat = new T.MeshLambertMaterial({ vertexColors: true, color: 0x2a2624 })
  function repair(c) {
    c.hp = HP.CAR_HP
    c.fire = null
    c.burnt = false
    c.obj.material = ctx.carMat
  }
  // Cars made during play: mission cars, police and racers. They sit on the road surface.
  function spawnCar({ x, y = 0.17, z, yaw = 0, paint, police = false, clear = 0, kind = 'car' }) {
    if (clear) clearArea(x, z, clear)
    const o = extra(x, z, yaw, paint, kind)
    o.position.y = y
    if (police) liveried(o)
    const c = addParked(o)
    c.home = null
    c.temp = false
    c.paint = paint
    wireCar(c)
    c.body.wakeUp()
    return c
  }
  // Bikes: a light body on two wheels that is held upright; the lean is only for show.
  const BIKE_COM = 0.5
  function bikeBody(obj, kind) {
    const k = BIKES[kind]
    const b = new C.Body({
      mass: kind === 'moto' ? 220 : 90,
      material: M.body,
      angularDamping: 0.9,
      linearDamping: 0.05,
      allowSleep: true,
      sleepSpeedLimit: 0.25,
      sleepTimeLimit: 0.8,
      collisionFilterGroup: G.CAR,
      collisionFilterMask: ALL,
    })
    b.addShape(new C.Box(new C.Vec3(k.base + 0.05, 0.26, 0.2)), new C.Vec3(0, 0.62 - BIKE_COM, 0))
    for (const x of [-k.base, k.base]) {
      const s = new C.Sphere(k.wheel)
      s.material = M.wheel
      b.addShape(s, new C.Vec3(x, k.wheel - BIKE_COM, 0))
    }
    b.position.set(obj.position.x, obj.position.y + 0.02 + BIKE_COM, obj.position.z)
    b.quaternion.setFromAxisAngle(Yc, obj.rotation.y)
    world.addBody(b)
    phys.sync(b, obj, new C.Vec3(0, BIKE_COM, 0))
    return b
  }
  const bikeModel = (kind) => Prop.CARS.find((m) => m.bike === kind)
  function spawnBike({ x, z, yaw = 0, kind = 'moto', paint, model, y = 0.17 }) {
    const k = BIKES[kind],
      m = (model && Prop.CARS.find((c) => c.id === model)) || bikeModel(kind)
    paint = paint ?? m.paint
    const o = bikeMesh(kind, paint)
    o.position.set(x, y, z)
    o.rotation.y = yaw
    const sh = new T.Mesh(ctx.shadowPlane, ctx.carShadow)
    sh.scale.set(0.45, 1, 0.28)
    sh.position.y = 0.018
    o.add(sh)
    scene.add(o)
    const c = { obj: o, body: bikeBody(o, kind), state: 'parked', home: null, temp: false, paint, bike: kind, quiet: k.quiet, limit: k.limit, accel: k.accel }
    cars.push(c)
    byBody.set(c.body, c)
    wireCar(c)
    c.model = m.id
    c.armor = 0
    c.boost = m.power
    c.body.sleep()
    return c
  }
  // Anything from the showroom or a garage: a car or a bike.
  function spawnVehicle({ x, z, yaw = 0, paint, model, clear = 0 }) {
    const m = Prop.CARS.find((c) => c.id === model)
    if (m?.bike) {
      if (clear) clearArea(x, z, clear)
      return spawnBike({ x, z, yaw, kind: m.bike, paint, model })
    }
    const c = spawnCar({ x, z, yaw, paint, clear, kind: m?.kind || 'car' })
    fitModel(c, model)
    return c
  }
  function removeCar(c) {
    if (c === J.car) return
    world.removeBody(c.body)
    phys.unsync(c.body)
    scene.remove(c.obj)
    byBody.delete(c.body)
    const i = cars.indexOf(c)
    if (i >= 0) cars.splice(i, 1)
  }
  // Move traffic out of the way, and tidy up spare cars, before placing something at x, z.
  function clearArea(x, z, r) {
    for (const c of [...cars]) {
      const p = c.body.position
      if (Math.hypot(p.x - x, p.z - z) > r || c === J.car) continue
      if (c.type === 'net' && c.state === null) life.rest(c)
      else if (c.state === null) {
        // Move the body now too, so a car spawned here this frame never overlaps it.
        c.u += c.s * (r * 2 + 30)
        const [px, pz, yaw] = lanePose(c, c.u)
        c.body.position.set(px, 0.15 + COM, pz)
        c.body.quaternion.setFromAxisAngle(Yc, yaw)
      } else if (c.temp) removeCar(c)
    }
  }

  // ---------- Nico ----------
  const hero = makeHuman(HERO)
  // v16: Nico is always a Kenney figure, with a sharper skin texture than passers-by.
  hero.hero = true
  hero.texSize = 512
  scene.add(hero.root)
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
  hero.root.rotation.y = J.yaw

  // Labels and messages
  const label = document.createElement('div')
  label.id = 'hero'
  label.textContent = HERO_NAME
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
            ['“Hi Nico!”', '“Morning, Nico.”', '“Nice jacket.”', '“Lovely day by the sea.”'][
              Math.floor(rnd() * 4)
            ],
            2,
          )
      },
      // v15: someone fighting lands (or throws) a punch.
      onStrike: (n) => streetlife.strike(n),
      onHit: (n, by) => {
        if (mode !== 'play' || !J.car || by !== J.car.body) return
        toast('Ouch! Watch the pavement, Nico.', 2)
        crime(1, 'ped', 4)
      },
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

  // Rain makes the road glossy, with streaks of reflected light.
  const wet = wetRoad(ctx.ground[0])
  const glints = new Float32Array(7 * (ctx.lampHeads.length + 400))
  const skyFallback = new T.Color(0x8090a0)
  // Car paint and glass reflect a small copy of the sky.
  const reflections = createReflections(ctx.renderer, [ctx.carMat])
  const reflGround = new T.Color()
  const birds = createBirds(scene)
  // v14: world streaming, level of detail and graphics presets (graphics.js).
  const streaming = createStreaming({ scene, cam, renderer })
  // v21: the buildings, streets and bridges across the water, fetched when the player comes near.
  const areas = createAreas({ scene, streaming, glow: ctx.glow })
  for (const [mesh, kind] of ctx.streamCells || []) streaming.addCell(mesh, kind)
  for (const [fine, coarse] of ctx.terrainTiles || []) streaming.addTerrain(fine, coarse)
  // v21: cars and people over there (citylife.js).
  const slopeAt = { nx: 0, ny: 1, nz: 0 },
    noseQ = new C.Quaternion(),
    Zc = new C.Vec3(0, 0, 1),
    seenP = new T.Vector3()
  const life = createCityLife({
    C,
    COM,
    rnd,
    npcs,
    cars,
    view: () => sight.far,
    hour: () => env.state.hour,
    mine: () => J.car,
    seen(x, y, z) {
      seenP.set(x, y, z).project(cam)
      return seenP.z < 1 && Math.abs(seenP.x) < 1.1 && Math.abs(seenP.y) < 1.1
    },
    makeCar() {
      const o = extra(0, 0, 0, ctx.paints[Math.floor(rnd() * ctx.paints.length)], rnd() < 0.22 ? 'truck' : 'car')
      const c = { obj: o, body: carBody(o, true), type: 'net', state: null, s: 1, u: 0, speed: 0 }
      wireCar(c)
      c.body.addEventListener('collide', (e) => {
        if (c.state || e.body.type !== C.Body.DYNAMIC) return
        if (Math.abs(e.contact.getImpactVelocityAlongNormal()) > (e.body.collisionFilterGroup === G.CAR ? 4.5 : 9)) crashQueue.add(c)
      })
      this.dropCar(c)
      return c
    },
    addCar(c) {
      c.obj.position.set(c.x, c.y, c.z)
      if (!c.obj.parent) scene.add(c.obj)
      if (!c.body.world) world.addBody(c.body)
      phys.unsync(c.body)
      phys.sync(c.body, c.obj, new C.Vec3(0, COM, 0))
      byBody.set(c.body, c)
      cars.push(c)
      traffic.push(c)
    },
    dropCar(c) {
      const b = c.body
      b.type = C.Body.KINEMATIC
      b.mass = 0
      b.updateMassProperties()
      b.collisionFilterGroup = G.TRAFFIC
      b.collisionFilterMask = G.PLAYER | G.CAR | G.PROP | G.RAG
      b.allowSleep = false
      b.velocity.setZero()
      b.angularVelocity.setZero()
      c.state = null
      c.speed = 0
      repair(c)
      if (b.world) world.removeBody(b)
      phys.unsync(b)
      scene.remove(c.obj)
      byBody.delete(b)
      for (const list of [cars, traffic]) if (list.includes(c)) list.splice(list.indexOf(c), 1)
    },
    parkCar: ({ x, y, z, yaw }) => spawnCar({ x, y: y + 0.02, z, yaw, paint: ctx.paints[Math.floor(rnd() * ctx.paints.length)], kind: rnd() < 0.2 ? 'truck' : 'car' }),
    removeCar,
  })
  const farCars = createFarCars(scene, KINDS)
  renderer.info.autoReset = false
  const graphics = createGraphics({
    renderer,
    scene,
    sun: ctx.sun,
    fx,
    streaming,
    scenery: ctx.scenery,
    setWheels: (w) => wheels.set(w),
    onChange(name) {
      areas.setQuality(name)
      life.setQuality(name)
      renderer.shadowMap.needsUpdate = true
      const q = document.querySelector('#quality')
      if (q) q.value = graphics?.mode ?? q.value
      document.body.dataset.gfx = name
      ctx.sea?.setQuality(name)
      ctx.woods?.setDetail(name)
      ctx.northwood?.setDetail(name)
      ctx.savanna?.setDetail(name)
      ctx.wildlife?.setDetail(name)
    },
  })

  // v21: the shadow map covers the town. Across the water it moves along with the player instead.
  let cityClock = 0
  const sunHome = ctx.sun.target.position.clone(),
    sunAt = sunHome.clone()
  function followSun() {
    const p = mode === 'explore' ? controls.target : J.car?.body.position || jb.position
    if (inside) return
    if (east.pastBridges(p.x, p.z)) sunAt.set(Math.round(p.x / 45) * 45, Math.round(Math.max(0, p.y) / 20) * 20, Math.round(p.z / 45) * 45)
    else sunAt.copy(sunHome)
    if (sunAt.equals(ctx.sun.target.position)) return
    ctx.sun.target.position.copy(sunAt)
    ctx.sun.target.updateMatrixWorld()
    renderer.shadowMap.needsUpdate = true
  }

  const poles = createPoles(ctx, phys, env, (p) => {
    if (J.car?.body === p.car || Math.hypot(cam.position.x - p.x, cam.position.z - p.z) < 45)
      audio.impact(p.speed, true, p)
    if (J.car?.body === p.car) {
      panel.flash()
      fx.bump(Math.min(0.8, p.speed / 30))
    }
  })
  // Collisions are queued during the physics step and handled after it.
  const hits = []
  function wireCar(c) {
    c.hp = HP.CAR_HP
    c.power = 1
    c.body.addEventListener('collide', (e) => {
      const g = e.body.collisionFilterGroup
      if (g === G.GROUND || g === G.PROP || g === G.RAG || g === G.PLAYER || !e.body.collisionResponse) return
      // One car can touch another at several shapes at once; keep the hardest hit per pair.
      const v = Math.abs(e.contact.getImpactVelocityAlongNormal()),
        h = hits.find((x) => x[0] === c && x[2] === e.body)
      if (h) h[1] = Math.max(h[1], v)
      else hits.push([c, v, e.body])
    })
  }
  for (const c of cars) wireCar(c)
  function handleHits() {
    for (const [c, v, other] of hits) {
      const was = c.hp
      c.hp -= HP.carDamage(v) * (c === J.car ? 1 : c.armor ?? 1)
      if (c !== J.car) continue
      if (v > 1.6) {
        audio.impact(v, false, c.body.position)
        fx.bump(Math.min(1, v / 14))
        if (v > 5) panel.flash()
      }
      if (hurt(HP.crashDamage(v), false)) toast('Nico was knocked out in the crash.', 2)
      else if (c.bike && v > 6.5) {
        // A hard hit on a bike throws Nico over the bars.
        throwRider(c, v)
        continue
      }
      const o = byBody.get(other)
      if (o && v > 3) {
        // Only when Nico is the one doing the ramming.
        if (o.state === 'police' && Math.abs(c.vf || 0) > 6) crime(1, 'ram', 4)
        else if (o.state === null && v > 4.5 && policeNear(60)) crime(0.5, 'crash', 3)
      }
      if (was > 0 && c.hp <= 0) toast('The engine is on fire. Get out!', 3)
    }
    hits.length = 0
  }
  // A car on fire explodes after a short fuse, hurting and pushing everything nearby.
  function explodeCar(c) {
    c.burnt = true
    c.hp = Math.min(c.hp, 0)
    c.obj.material = burntMat
    if (c.bike) c.obj.traverse((m) => m.isMesh && m.material === bikeMat && (m.material = burntMat))
    if (c.state === null) toDynamic(c, 'wreck')
    const b = c.body,
      p = b.position
    b.wakeUp()
    b.applyImpulse(new C.Vec3((Math.random() - 0.5) * 2500, 9000, (Math.random() - 0.5) * 2500), new C.Vec3(p.x + 0.8, p.y, p.z + 0.3))
    effects.explode(p.x, p.y, p.z)
    audio.explosion(p)
    fx.bump(Math.max(0.15, 1 - cam.position.distanceTo(c.obj.position) / 60))
    const me = J.car ? J.car.body : jb
    const d = J.car === c ? 0 : Math.hypot(me.position.x - p.x, me.position.z - p.z)
    if (hurt(HP.blastDamage(d)) && !J.down) toast('Caught in the blast.', 2)
    for (const o of cars) {
      if (o === c) continue
      const q = o.body.position,
        dd = Math.hypot(q.x - p.x, q.z - p.z)
      if (dd > 8) continue
      o.hp -= 45 * (1 - dd / 8)
      if (o.state === null) toDynamic(o, 'wreck')
      o.body.wakeUp()
      const k = (1 - dd / 8) * 6000
      o.body.applyImpulse(new C.Vec3(((q.x - p.x) / (dd || 1)) * k, k * 0.6, ((q.z - p.z) / (dd || 1)) * k))
    }
    if (!J.car && d < 9) jb.velocity.set(((jb.position.x - p.x) / (d || 1)) * 9, 6, ((jb.position.z - p.z) / (d || 1)) * 9)
    for (const n of npcs.list) {
      const dd = Math.hypot(n.x - p.x, n.z - p.z)
      if (dd < 9 && !n.body && n.mode !== 'rag') npcs.ragdoll(n, ((n.x - p.x) / (dd || 1)) * 7, 6, ((n.z - p.z) / (dd || 1)) * 7)
    }
  }
  // Headlight and tail light glows, plus light pools in front of moving cars.
  const lightCars = cars
  const glowTex = (() => {
    const c = document.createElement('canvas')
    c.width = c.height = 64
    const g = c.getContext('2d'),
      r = g.createRadialGradient(32, 32, 0, 32, 32, 32)
    r.addColorStop(0, '#ffffffff')
    r.addColorStop(0.15, '#ffffff88')
    r.addColorStop(0.45, '#ffffff22')
    r.addColorStop(1, '#ffffff00')
    g.fillStyle = r
    g.fillRect(0, 0, 64, 64)
    return new T.CanvasTexture(c)
  })()
  const mkPoints = (n, color, size, max) => {
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(n * 3), 3))
    const p = new T.Points(
      g,
      limitGlow(
        new T.PointsMaterial({
          map: glowTex,
          color,
          size,
          transparent: true,
          depthWrite: false,
          blending: T.AdditiveBlending,
        }),
        max,
      ),
    )
    p.frustumCulled = false
    scene.add(p)
    return p
  }
  // Room for the cars made during play: police, racers and mission cars.
  const LIGHT_CAP = lightCars.length + 40
  const heads = mkPoints(LIGHT_CAP * 2, 0xfff1cf, 1.5, 0.09),
    tails = mkPoints(LIGHT_CAP * 2, 0xff3a26, 0.9, 0.05)
  for (const p of [heads, tails]) {
    const a = p.geometry.attributes.position
    for (let i = 0; i < a.count; i++) a.setY(i, -50)
  }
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
  const beams = new T.InstancedMesh(new T.PlaneGeometry(1, 1).rotateX(-PI / 2), beamMat, LIGHT_CAP)
  beams.frustumCulled = false
  beams.renderOrder = 3
  scene.add(beams)
  let lastLights = LIGHT_CAP * 2
  const spot = new T.SpotLight(0xfff1d6, 0, 60, 0.55, 0.65, 1.1)
  const spotTarget = new T.Object3D()
  scene.add(spot, spotTarget)
  spot.target = spotTarget

  // ---------- Game: health, wanted level, police, missions and cash ----------
  const effects = createEffects(scene, cam, renderer)
  const roads = buildRoads()
  const save = Save.load()
  // v15: the outfit picked at the safehouse wardrobe.
  const wearOutfit = () => recolor(hero, { ...HERO, ...(OUTFITS[save.outfit] || OUTFITS[0]) })
  wearOutfit()
  radio.set(save.radio >= 0, Math.max(0, save.radio))
  const arsenal = createArsenal(save.weapons)
  const persist = () => {
    save.weapons = { ...arsenal.owned }
    return Save.store(save)
  }
  const health = HP.createHealth()
  const wanted = createWanted()
  const police = createPolice({ roads, spawnCar, removeCar, drive, phys, cam, cars })
  const heli = createHeli(scene)
  const actors = createActors({ scene, phys })
  const runners = []
  const heroGun = gunFor(hero)
  let race = null,
    frozen = false,
    fallHurt = 0,
    hurtFlash = 0
  J.down = null
  // Where Nico wakes up after a knockout or an arrest.
  // Both are on the promenade, where the camera has a clear view.
  const onPromenade = (x) => ({ x, z: shore(x) - 6.2 / Math.cos(tangent(x)), yaw: tangent(x) + PI / 2 })
  const HOSPITAL = { ...onPromenade(95), label: 'H', color: '#ff6b6b' }
  const STATION = { ...onPromenade(-160), label: 'P', color: '#6b9bff' }

  // flash: a short red glow at the edges of the screen. Crashes shake the camera instead.
  function hurt(amount, flash = true) {
    if (!amount || J.down || mode !== 'play') return false
    if (flash) hurtFlash = Math.min(1, hurtFlash + amount / 30)
    return health.hurt(amount)
  }
  function crime(amount, kind, cooldown = 3) {
    if (J.down) return
    if (wanted.add(amount, kind, cooldown, clock)) {
      audio.sfx('radio')
      toast(wanted.stars === 1 ? 'The police are on their way.' : 'Wanted level ' + wanted.stars + '.', 2)
    }
  }
  function policeNear(r) {
    const p = J.car ? J.car.body.position : jb.position
    return police.units.some((u) => u.c.state === 'police' && Math.hypot(u.c.body.position.x - p.x, u.c.body.position.z - p.z) < r)
  }
  // Hit by a car while on foot.
  let runOverT = 0
  jb.addEventListener('collide', (e) => {
    const g = e.body.collisionFilterGroup
    if (g !== G.CAR && g !== G.TRAFFIC) return
    const v = Math.hypot(e.body.velocity.x - jb.velocity.x, e.body.velocity.z - jb.velocity.z)
    if (v < 3 || clock < runOverT) return
    runOverT = clock + 0.6
    fallHurt += HP.runOverDamage(v)
    jb.velocity.set(e.body.velocity.x * 0.7, 4 + v * 0.15, e.body.velocity.z * 0.7)
  })

  const banner = (() => {
    let t = 0
    const el = $('#banner')
    function show(title, sub = '', secs = 3, cls = '') {
      el.querySelector('h1').textContent = title
      el.querySelector('p').textContent = sub
      el.className = 'on ' + cls
      t = secs
    }
    show.tick = (dt) => {
      if (t > 0 && (t -= dt) <= 0) el.classList.remove('on')
    }
    return show
  })()

  const missions = createMissions({
    // Contacts talk at the start and end of each job; a failed job cuts the radio first.
    scene(id, kind) {
      const lines = kind && SCENES[id]?.[kind]
      if (kind === 'intro' && lines && SPEAKERS[lines[0][0]]?.phone) audio.sfx('phone')
      // A pass or a fail cuts off whatever was still being said about the job.
      if (kind !== 'intro') talk.stop('scene')
      if (lines) talk.play(lines, { channel: 'scene' })
    },
    save,
    persist,
    pos: () => (J.car ? J.car.body.position : jb.position),
    car: () => J.car,
    speed: () => (J.car ? Math.abs(J.car.vf || 0) : Math.hypot(jb.velocity.x, jb.velocity.z)),
    stars: () => wanted.stars,
    setStars: (n) => wanted.set(n),
    spawnCar,
    clearArea,
    startRace(route, checkpoints, grid) {
      race = createRace({ route, checkpoints, grid, spawnCar: (o) => spawnCar({ ...o, clear: 6 }), drive, phys, cars })
      return race
    },
    endRace() {
      if (race) race.end()
      race = null
    },
    freeze: (v) => (frozen = v),
    giveWeapon(id, rounds, from = CONTACT) {
      const first = arsenal.give(id, rounds)
      arsenal.select(id)
      persist()
      toast((first ? from + ' hands you a ' : 'Picked up ammo for the ') + WEAPONS[id].name.toLowerCase() + '. Aim with the mouse, hold the left button or F to fire.', 4)
    },
    spawnActors: (list) => list.map((o) => actors.spawn(o)),
    spawnBike: (o) => spawnBike(o),
    ski: () => J.ski,
    takeTurf(id) {
      takeTurf(save, id)
      toast(findTurf(id).name + ' is your turf now. It pays every morning.', 3)
    },
    releaseActors(list) {
      for (const a of list) {
        a.leaving = a.mode !== 'down'
        a.temp = true
      }
    },
    spawnRunner(car) {
      const r = createRunner({ car, roads, drive, phys, cars })
      runners.push(r)
      return r
    },
    stopRunner(r) {
      runners.splice(runners.indexOf(r), 1)
      if (r.car.state === 'runner') r.car.state = 'parked'
    },
    toast,
    banner: (title, sub, secs) => banner(title, sub, secs, /failed/i.test(title) ? 'bad' : ''),
    sound: (n) => audio.sfx(n),
    clock: () => clock,
    canStart: () => wanted.stars === 0 && !J.down && mode === 'play' && !flight,
  })

  // Knocked out or arrested: fade out, pay the fee and wake up at the hospital or station.
  function goDown(kind) {
    if (J.down) return
    J.down = { kind, t: 0 }
    keys.clear()
    missions.fail(kind === 'arrest' ? 'You were arrested.' : 'You were knocked out.', true)
    const fee = kind === 'arrest' ? 150 : 100
    banner(kind === 'arrest' ? 'Arrested' : 'Knocked out', (kind === 'arrest' ? 'Fine ' : 'Hospital bill ') + Save.money(Math.min(fee, save.cash)), 3.2, 'bad')
    audio.sfx('down')
    J.down.fee = fee
  }
  function downTick(dt) {
    const d = J.down
    d.t += dt
    if (d.t > 2 && !d.faded) {
      d.faded = true
      $('#fade').classList.add('on')
    }
    if (d.t < 3.1) return
    const at = d.kind === 'arrest' ? STATION : HOSPITAL
    if (J.car) exitCar()
    if (J.ski) endSki()
    if (J.boat) exitBoat()
    const before = J.car ? null : jb.position.clone()
    jb.position.set(at.x, 0.3, at.z)
    jb.velocity.setZero()
    J.yaw = at.yaw
    hero.root.rotation.set(0, at.yaw, 0)
    health.revive()
    wanted.clear()
    police.clear()
    heli.reset()
    const paid = Save.charge(save, d.fee)
    actors.clearTeam('police')
    if (d.kind === 'arrest' && arsenal.owned && Object.keys(arsenal.owned).length) {
      arsenal.confiscate()
      setTimeout(() => toast('The police kept your weapons.', 3), 3200)
    }
    if (d.kind === 'arrest') save.stats.arrests++
    else save.stats.knockouts++
    persist()
    J.down = null
    hurtFlash = 0
    // Snap the camera to Nico's new position.
    if (before) {
      headPos(newFocus)
      tmpV.copy(cam.position).sub(controls.target)
      focus.copy(newFocus)
      controls.target.copy(newFocus)
      cam.position.copy(newFocus).add(tmpV)
    }
    setTimeout(() => $('#fade').classList.remove('on'), 150)
    toast((d.kind === 'arrest' ? 'Paid a fine of ' : 'Paid a hospital bill of ') + Save.money(paid) + '.', 3)
  }

  // Per frame, after physics: damage, fires, police, missions.
  let tidyT = 0,
    lastCash = save.cash
  function gameTick(dt) {
    handleHits()
    if (fallHurt) {
      if (hurt(fallHurt)) toast('Nico was knocked out.', 2)
      fallHurt = 0
    }
    for (const c of cars) {
      c.power = HP.enginePower(c.hp) * (c.boost || 1)
      if (c.hp <= 0 && !c.burnt) {
        if (c.fire == null) {
          c.fire = clock
          if (c.state === null) toDynamic(c, 'wreck')
        } else if (clock - c.fire > HP.FUSE) explodeCar(c)
      }
      const lvl = c.burnt ? (clock - c.fire < HP.FUSE + 12 ? 2 : 0) : HP.smokeLevel(c.hp)
      if (lvl && cam.position.distanceTo(c.obj.position) < 140) effects.carSmoke(c.obj, lvl, dt)
      // Spray off wet tyres and smoke from sliding ones, for cars near the camera.
      if (!c.burnt && c.state !== 'parked' && cam.position.distanceTo(c.obj.position) < 70) {
        const h = hazardFor(c)
        if (h.speed > 4) {
          const slip = Math.abs(c.body.velocity.x * h.sx + c.body.velocity.z * h.sz)
          const spin = c === J.car && held('Space') && playing()
          effects.tyres(c.obj, h.speed, slip, spin, env.weather.wet || 0, dt)
        }
      }
    }
    health.update(dt)
    if (health.dead && !J.down) goDown('ko')
    if (J.down) downTick(dt)
    const me = J.car ? J.car.body.position : jb.position
    const r = police.update(dt, {
      player: me,
      stars: wanted.stars,
      playerCar: !!J.car,
      speed: J.car ? Math.abs(J.car.vf || 0) : Math.hypot(jb.velocity.x, jb.velocity.z),
    })
    if (r === 'busted' && !J.down) goDown('arrest')
    heli.update(dt, {
      stars: J.down ? 0 : wanted.stars,
      player: { x: me.x, y: J.ski ? me.y : J.car ? me.y - 0.5 : me.y, z: me.z },
      clear: (a, b) => !inside && !phys.rayHit(a, b, G.STATIC),
      shoot: heliShot,
      crash: heliCrash,
      ground: (x, z) => (x < -222 ? Math.max(0.17, landscape(x, z, true)) : east.inEast(x, z) ? Math.max(0.17, east.groundAt(x, z)) : 0.17),
      tops: (x, z) => (east.inEast(x, z) ? phys.groundBelow(x, 230, z, 235, G.GROUND | G.STATIC) ?? 0 : 0),
      night: env.state.night,
    })
    combatTick(dt)
    turfTick(dt)
    exploreTick(dt)
    rallyTick(dt)
    shopTick()
    garageTick(dt)
    if (wanted.update(dt, police.seen || heli.h.seen) === 'cleared') {
      toast('You lost the police.', 2.2)
      audio.sfx('check')
    }
    if (race) race.update()
    if (mode === 'play' && !J.down) missions.update(dt)
    // Spare cars disappear once nobody can see them.
    tidyT -= dt
    if (tidyT <= 0) {
      tidyT = 1
      for (const c of [...cars]) {
        if (!c.temp || c === J.car) continue
        const p = c.body.position
        tmpV.set(p.x, p.y, p.z).project(cam)
        const seen = tmpV.z < 1 && Math.abs(tmpV.x) < 1.1 && Math.abs(tmpV.y) < 1.1
        const d = Math.hypot(p.x - me.x, p.z - me.z)
        if ((d > 70 && !seen) || d > 160 || p.y < -5) removeCar(c)
      }
      // Burnt parked cars come back once nobody is around.
      for (const c of cars)
        if (c.burnt && c.home && clock - c.fire > 60 && c.body.position.distanceTo(me) > 60) {
          const [p, yaw] = c.home
          c.body.position.set(p.x, p.y + 0.02 + COM, p.z)
          c.body.quaternion.setFromAxisAngle(Yc, yaw)
          c.body.velocity.setZero()
          c.body.angularVelocity.setZero()
          repair(c)
        }
    }
    let nearest = null,
      nd = Infinity
    for (const u of police.units)
      if (u.c.state === 'police') {
        const d = cam.position.distanceTo(u.c.obj.position)
        if (d < nd) {
          nd = d
          nearest = u.c.body.position
        }
      }
    audio.sirenTick(dt, nearest ? Math.max(1, wanted.stars) : 0, nearest)
    effects.update(dt)
  }


  // ---------- Combat ----------
  const aimO = new T.Vector3(),
    aimD = new T.Vector3(),
    aimP = new T.Vector3(),
    muzzle = new T.Vector3(),
    shotD = new T.Vector3()
  const ray = new C.RaycastResult(),
    rFrom = new C.Vec3(),
    rTo = new C.Vec3()
  let mouseFire = false,
    aimT = 0,
    alertAt = null,
    footBust = 0
  renderer.domElement.addEventListener('pointerdown', (e) => {
    if (e.button === 0 && e.pointerType === 'mouse') mouseFire = true
  })
  window.addEventListener('pointerup', (e) => {
    if (e.button === 0) mouseFire = false
  })
  window.addEventListener('blur', () => (mouseFire = false))
  const RAY_MASK = G.STATIC | G.CAR | G.TRAFFIC | G.GROUND
  // The first thing along a ray: a wall, a car, an armed person or a pedestrian.
  function trace(o, d, reach) {
    rFrom.set(o.x, o.y, o.z)
    rTo.set(o.x + d.x * reach, o.y + d.y * reach, o.z + d.z * reach)
    ray.reset()
    world.raycastClosest(rFrom, rTo, { collisionFilterMask: RAY_MASK, skipBackfaces: true }, ray)
    let best = { t: reach, kind: 'none' }
    if (ray.hasHit) best = { t: ray.distance, kind: byBody.has(ray.body) ? 'car' : 'wall', car: byBody.get(ray.body) }
    if (best.car && best.car === J.car) best = { t: reach, kind: 'none' }
    const a = actors.pick(o, d, best.t)
    if (a) best = { t: a.t, kind: 'actor', a: a.a }
    const ht = heli.pick(o, d, best.t)
    if (ht !== null) best = { t: ht, kind: 'heli' }
    for (const n of npcs.list) {
      if (n.mode === 'rag' || n.mode === 'getup') continue
      const t = capsuleHit(o, d, n)
      if (t !== null && t < best.t) best = { t, kind: 'ped', n }
    }
    return best
  }
  function capsuleHit(o, d, n) {
    const ox = o.x - n.x,
      oz = o.z - n.z,
      a = d.x * d.x + d.z * d.z,
      b = ox * d.x + oz * d.z,
      c = ox * ox + oz * oz - 0.13,
      disc = b * b - a * c
    if (disc < 0 || a < 1e-9) return null
    const t = (-b - Math.sqrt(disc)) / a,
      hy = o.y + d.y * t - n.y
    return t > 0 && hy > 0 && hy < 1.85 ? t : null
  }
  function fire() {
    const w = arsenal.weapon
    // Aim along the centre of the screen, starting just past Nico.
    aimO.copy(cam.position)
    aimD.copy(controls.target).sub(cam.position)
    const start = aimD.length() + 0.8
    aimD.normalize()
    aimO.addScaledVector(aimD, start)
    // Aim assist: snap to an enemy close to the crosshair.
    let assist = null,
      ad = 1.6
    for (const a of actors.list) {
      if (a.mode === 'down' || !(a.hostile || (a.team === 'police' && wanted.stars))) continue
      const vx = a.x - aimO.x,
        vy = a.y + 1.2 - aimO.y,
        vz = a.z - aimO.z,
        along = vx * aimD.x + vy * aimD.y + vz * aimD.z
      if (along < 0 || along > w.range) continue
      const off = Math.hypot(vx - aimD.x * along, vy - aimD.y * along, vz - aimD.z * along)
      if (off < ad * (1 + along / 30)) {
        ad = off
        assist = a
      }
    }
    if (heli.h.active) {
      const vx = heli.h.x - aimO.x,
        vy = heli.h.y - aimO.y,
        vz = heli.h.z - aimO.z,
        along = vx * aimD.x + vy * aimD.y + vz * aimD.z
      const off = Math.hypot(vx - aimD.x * along, vy - aimD.y * along, vz - aimD.z * along)
      if (along > 0 && along < w.range + 40 && off < 5 + along / 12 && off < ad * 3) {
        assist = { x: heli.h.x, y: heli.h.y - 1.25, z: heli.h.z }
      }
    }
    if (assist) aimP.set(assist.x, assist.y + 1.25, assist.z)
    else {
      const h = trace(aimO, aimD, w.range)
      aimP.copy(aimO).addScaledVector(aimD, h.t)
    }
    // The bullet leaves the gun and heads for that point, with a little spread. From a car it
    // leaves through the side window facing the target; from a bike, from the rider's hand.
    if (J.car) {
      const b = J.car.body,
        bike = !!J.car.bike
      b.quaternion.vmult(side.set(0, 0, 1), side)
      const s = (aimP.x - b.position.x) * side.x + (aimP.z - b.position.z) * side.z > 0 ? 1 : -1
      muzzle.set(b.position.x + side.x * s * (bike ? 0.45 : 1.05), b.position.y + (bike ? 1.05 : 0.75), b.position.z + side.z * s * (bike ? 0.45 : 1.05))
      J.driveBy = { t: 0.35, s }
    } else muzzle.set(jb.position.x + Math.sin(J.yaw) * 0.45, jb.position.y + 1.38, jb.position.z + Math.cos(J.yaw) * 0.45)
    shotD.copy(aimP).sub(muzzle).normalize()
    shotD.x += (Math.random() - 0.5) * w.spread * 2
    shotD.y += (Math.random() - 0.5) * w.spread * 2
    shotD.z += (Math.random() - 0.5) * w.spread * 2
    shotD.normalize()
    if (!J.car) J.yaw = Math.atan2(shotD.x, shotD.z)
    aimT = 0.6
    const h = trace(muzzle, shotD, w.range)
    const end = muzzle.clone().addScaledVector(shotD, h.t)
    effects.muzzle(muzzle)
    effects.tracer(muzzle, end)
    audio.gunshot(muzzle, w.id === 'smg')
    npcs.panic(jb.position.x, jb.position.z, 40)
    lastShot = clock
    alertAt = { x: jb.position.x, z: jb.position.z }
    // Witnesses call it in.
    if (policeNear(60)) crime(0.5, 'gunfire-cop', 4)
    else if (npcs.list.some((n) => Math.hypot(n.x - jb.position.x, n.z - jb.position.z) < 35)) crime(0.34, 'gunfire', 6)
    if (h.kind === 'wall' || h.kind === 'car') {
      effects.impact(end, h.kind === 'car')
      if (h.kind === 'wall' && Math.random() < 0.3) audio.ricochet(end)
    }
    if (h.kind === 'car') {
      const c = h.car
      c.hp -= w.damage * 0.35
      if (c.state === 'police') crime(1, 'shoot-car', 4)
    } else if (h.kind === 'ped') {
      npcs.shoot(h.n, w.damage, shotD.x, shotD.z)
      crime(1, 'shoot-ped', 3)
    } else if (h.kind === 'heli') {
      effects.impact(end, true)
      if (heli.hit(w.damage)) {
        toast('The helicopter is going down!', 2.4)
        save.stats.helicopters = (save.stats.helicopters || 0) + 1
      }
    } else if (h.kind === 'actor') {
      const a = h.a,
        cop = a.team === 'police'
      if (actors.hit(a, w.damage, shotD.x, shotD.z) && cop) crime(1, 'down-cop', 2)
      else if (cop) crime(1, 'shoot-cop', 3)
    }
  }
  // An armed person shoots at Nico. Moving targets and cars are harder to hit.
  function enemyShot(a, d) {
    const p = J.car ? J.car.body.position : jb.position
    const moving = J.car ? Math.abs(J.car.vf || 0) : Math.hypot(jb.velocity.x, jb.velocity.z)
    const chance = a.accuracy * Math.max(0.1, 1 - d / (a.range + 12)) * (moving > 4 ? 0.6 : 1) * (J.car ? 0.75 : 1)
    muzzle.set(a.x + Math.sin(a.yaw) * 0.45, a.y + 1.38, a.z + Math.cos(a.yaw) * 0.45)
    const hit = Math.random() < chance
    aimP.set(p.x + (hit ? 0 : (Math.random() - 0.5) * 3), p.y + (J.car ? 0.4 : 1.1), p.z + (hit ? 0 : (Math.random() - 0.5) * 3))
    effects.muzzle(muzzle)
    effects.tracer(muzzle, aimP)
    audio.gunshot(muzzle)
    npcs.panic(a.x, a.z, 30)
    if (!hit) {
      if (Math.random() < 0.25) audio.ricochet(aimP)
      return
    }
    if (J.car) {
      J.car.hp -= a.damage * 0.3
      effects.impact(aimP, true)
      if (Math.random() < 0.4 && hurt(a.damage * 0.5)) toast('Nico was shot.', 2)
    } else if (hurt(a.damage)) toast('Nico was shot.', 2)
    fx.bump(0.15)
  }
  // The marksman in the police helicopter.
  function heliShot(h) {
    const p = J.car ? J.car.body.position : jb.position
    const d = Math.hypot(h.x - p.x, h.y - p.y, h.z - p.z)
    enemyShot({ x: h.x, y: h.y - 3.4, z: h.z, yaw: Math.atan2(p.x - h.x, p.z - h.z), accuracy: 0.42, range: 110, damage: 9 }, d)
  }
  function heliCrash(h) {
    const y = h.y
    effects.explode(h.x, y, h.z)
    effects.explode(h.x + 2, y + 1, h.z - 1)
    audio.explosion({ x: h.x, y, z: h.z })
    const me = J.car ? J.car.body.position : jb.position
    const d = Math.hypot(me.x - h.x, me.z - h.z)
    fx.bump(Math.max(0.2, 1 - d / 80))
    if (hurt(HP.blastDamage(d)) && !J.down) toast('Caught in the blast.', 2)
    for (const o of cars) {
      const q = o.body.position
      if (Math.hypot(q.x - h.x, q.z - h.z) < 9) o.hp -= 60
    }
  }
  // Officers get out of stopped patrol cars near Nico.
  function deployOfficers() {
    if (!wanted.stars) return
    const me = J.car ? J.car.body.position : jb.position
    const cops = actors.list.filter((a) => a.team === 'police' && a.mode !== 'down').length
    for (const u of police.units) {
      const c = u.c,
        b = c.body
      if (c.state !== 'police' || c.deployed || cops >= (wanted.stars >= TACTICAL ? 9 : 6) || c.hp <= 0) continue
      if (Math.hypot(b.velocity.x, b.velocity.z) > 2.5 || b.position.distanceTo(me) > 26) continue
      c.deployed = true
      // A tactical team is three officers in armour with rifles.
      const seats = c.tactical ? [[-0.2, -1], [-0.2, 1], [-1.6, 1]] : [[-0.2, -1], [-0.2, 1]]
      for (const [sx, s] of seats) {
        b.quaternion.vmult(v3.set(sx, 0, s * 1.6), v3)
        actors.spawn({
          x: b.position.x + v3.x,
          y: b.position.y + 1.5,
          z: b.position.z + v3.z,
          team: 'police',
          look: c.tactical ? 'tactical' : 'police',
          hp: c.tactical ? 100 : 60,
          hostile: wanted.stars >= 2,
          accuracy: Math.min(0.6, 0.35 + wanted.stars * 0.07) + (c.tactical ? 0.05 : 0),
          damage: c.tactical ? 9 : 6,
          rate: c.tactical ? 0.45 : 0.7,
        })
      }
    }
  }
  let firePrev = false
  function combatTick(dt) {
    arsenal.update(dt)
    const wantFire = mouseFire || held('KeyF') || touch.fire
    // v15: with fists, each press of fire throws a punch; hold C (or the Block button) to block.
    if (wantFire && !firePrev && !arsenal.armed && !shopOpen) streetlife.swing('punch')
    firePrev = wantFire
    streetlife.tick(dt, held('KeyC') || touch.block)
    // Drive-by: with a gun selected you can shoot from a car or a bike too.
    if (wantFire && arsenal.armed && !J.ski && !(J.car && J.car.hp <= 0) && playing() && !shopOpen) {
      const r = arsenal.trigger()
      if (r === 'fire') fire()
      else if (r === 'reload') audio.sfx('reload')
      else if (r === 'empty') audio.sfx('empty')
    }
    aimT = Math.max(0, aimT - dt)
    deployOfficers()
    const me = J.car ? J.car.body.position : jb.position
    for (const a of actors.list)
      if (a.team === 'police' && a.mode !== 'down') {
        a.hostile = wanted.stars >= 2
        a.leaving = wanted.stars === 0
      }
    actors.update(dt, {
      player: me,
      hazards,
      alertAt,
      shoot: enemyShot,
      runOver: (a) => {
        if (J.car && hazards.find((h) => h.body === J.car.body && Math.hypot(h.body.position.x - a.x, h.body.position.z - a.z) < 4))
          crime(1, a.team === 'police' ? 'down-cop' : 'run-over', 2)
      },
    })
    alertAt = null
    // One star: an officer on foot who reaches Nico arrests him.
    const grab = wanted.stars === 1 && !J.car && actors.list.some((a) => a.team === 'police' && a.mode !== 'down' && Math.hypot(a.x - me.x, a.z - me.z) < 2.3)
    footBust = grab ? footBust + dt : 0
    if (footBust > 1.2 && !J.down) {
      footBust = 0
      goDown('arrest')
    }
    // People who are far away and out of the job are removed.
    for (const a of [...actors.list]) {
      const d = Math.hypot(a.x - me.x, a.z - me.z)
      if ((a.team === 'police' && (a.leaving || a.mode === 'down')) || a.temp) {
        tmpV.set(a.x, 1, a.z).project(cam)
        const seen = tmpV.z < 1 && Math.abs(tmpV.x) < 1.1 && Math.abs(tmpV.y) < 1.1
        if ((d > 45 && !seen) || d > 120) actors.remove(a)
      }
    }
    // Shooting while on foot turns Nico towards the target, so hold the aim pose.
    heroGun.visible = arsenal.armed && !J.ski && (!J.car || !!J.car.bike)
  }

  // ---------- Shops: guns and a respray garage ----------
  const GUNSHOP = { x: 23.5, z: -222, label: 'G', color: '#7ddc7a' }
  const RESPRAY = { x: -95, z: -218, label: 'S', color: '#ff8fd8' }
  let shopOpen = false,
    sprayed = null,
    panelDef = null,
    panelSpot = null
  // The shop panel shows whatever the current counter sells: guns, supplies or cars.
  function gunItems() {
    return SHOP.map((it) => {
      let ok = save.cash >= it.price,
        note = ''
      if (it.weapon && arsenal.has(it.weapon)) note = 'Owned'
      if (it.for && !arsenal.has(it.for)) {
        ok = false
        note = 'Needs the ' + WEAPONS[it.for].name.toLowerCase()
      }
      if (it.armor && health.armor >= 100) {
        ok = false
        note = 'Full'
      }
      if (it.weapon && arsenal.has(it.weapon)) ok = false
      return { ...it, ok, note }
    })
  }
  function buyGun(it) {
    Save.charge(save, it.price)
    if (it.weapon) {
      arsenal.give(it.weapon, it.ammo)
      arsenal.select(it.weapon)
    } else if (it.for) arsenal.addAmmo(it.for, it.ammo)
    else if (it.armor) health.armor = 100
  }
  const SUPPLIES = [
    { id: 'snack', name: 'Trail mix and a soda', price: 8, heal: 20 },
    { id: 'kit', name: 'First-aid kit', price: 45, heal: 60 },
    { id: 'armor', name: 'Body armour', price: 250, armor: 100 },
  ]
  function supplyItems() {
    return SUPPLIES.map((it) => {
      let ok = save.cash >= it.price,
        note = ''
      if (it.heal && health.hp >= 100) {
        ok = false
        note = 'Not hurt'
      }
      if (it.armor && health.armor >= 100) {
        ok = false
        note = 'Full'
      }
      return { ...it, ok, note }
    })
  }
  function buySupply(it) {
    Save.charge(save, it.price)
    if (it.heal) health.heal(it.heal)
    if (it.armor) health.armor = 100
  }
  function carItems() {
    const room = Prop.homes(save).some((h) => Prop.garageOf(save, h.id).length < Prop.GARAGE_SPACES)
    return Prop.CARS.map((m) => ({
      ...m,
      ok: save.cash >= m.price,
      note: room ? '' : '',
      name: m.name + (m.bike === 'cycle' ? ' · bicycle' : m.bike ? ' · motorbike' : m.armor >= 0.3 ? ' · tough' : m.power > 1 ? ' · fast' : ''),
    }))
  }
  function buyCarItem(it) {
    const r = Prop.buyCar(save, it.id)
    if (r.error) return toast(r.error, 2)
    if (r.home) toast('The ' + r.model.name + ' is waiting outside your ' + r.home.name + '.', 3.2)
    else {
      const c = spawnVehicle({ x: -944, z: -91.6, yaw: PI, paint: r.model.paint, model: r.model.id, clear: 4 })
      c.temp = false
      toast('The ' + r.model.name + ' is parked outside Hollow Motors. Buy a home to get a garage.', 3.6)
    }
  }
  const PANELS = {
    guns: { title: 'Dockside Supply', items: gunItems, buy: buyGun },
    supplies: { title: 'General Store', items: supplyItems, buy: buySupply },
    cars: { title: 'Hollow Motors showroom', items: carItems, buy: buyCarItem },
  }
  function renderShop() {
    if (!panelDef) return
    $('#shop h3').textContent = panelDef.title
    const list = $('#shop .items')
    list.innerHTML = ''
    panelDef.items().forEach((it, i) => {
      const b = document.createElement('button')
      b.disabled = !it.ok
      b.innerHTML = '<span><b>' + (i + 1) + '</b> ' + it.name + '</span><em>' + (it.note || Save.money(it.price)) + '</em>'
      b.onclick = () => buy(i)
      list.append(b)
    })
    $('#shop .cash').textContent = Save.money(save.cash)
  }
  function buy(i) {
    const it = panelDef && panelDef.items()[i]
    if (!it || !it.ok) return audio.sfx('empty')
    panelDef.buy(it)
    persist()
    audio.sfx('buy')
    renderShop()
  }
  function openShop(v, which = null) {
    if (v) panelDef = PANELS[which] || panelDef
    if (shopOpen === v) return
    shopOpen = v
    document.body.classList.toggle('shopping', v)
    if (v) renderShop()
  }
  $('#shop .close').onclick = () => openShop(false)
  function shopTick() {
    const me = J.car ? J.car.body.position : jb.position
    // Walking away from the counter closes the panel.
    const far = !panelSpot || Math.hypot(jb.position.x - panelSpot.wx, jb.position.z - panelSpot.wz) > 2.4
    if (shopOpen && (!inside || J.car || J.down || mode !== 'play' || far)) openShop(false)
    // Respray: drive in to lose the stars, or to fix the car.
    const inSpray = J.car && Math.hypot(me.x - RESPRAY.x, me.z - RESPRAY.z) < 4.5
    if (!inSpray) {
      sprayed = null
      return
    }
    if (sprayed === J.car) return
    sprayed = J.car
    if (Math.abs(J.car.vf || 0) > 8) return toast('Slow down to use Spray & Go.', 2)
    const c = J.car
    if (wanted.stars && police.seen) return toast('Spray & Go: “Not with the police watching you!”', 2.6)
    if (wanted.stars >= TACTICAL) return toast('Spray & Go: “Not with that much heat on you. Lose them first!”', 2.6)
    if (!wanted.stars && c.hp >= 100) return toast('Spray & Go: “Come back when you need us.”', 2.2)
    const price = wanted.stars ? 100 : 50
    if (save.cash < price) return toast('Spray & Go costs ' + Save.money(price) + '.', 2.2)
    Save.charge(save, price)
    persist()
    if (wanted.stars) {
      wanted.clear()
      const paint = ctx.paints[Math.floor(Math.random() * ctx.paints.length)]
      if (!c.obj.userData.bar && !c.bike) {
        wheels.paint(c, paint)
        c.paint = paint
      }
    }
    c.hp = HP.CAR_HP
    c.fire = null
    audio.sfx('spray')
    toast(wanted.stars === 0 && price === 100 ? 'New paint. The police have lost track of you.' : 'Repaired. ' + Save.money(price) + '.', 3)
  }

  // ---------- Interiors and property ----------
  const rooms = buildInteriors({ scene, phys, vehicle: ctx.vehicle, carMat: ctx.carMat })
  // Front doors that open into a room. Positions are on the front step.
  const DOORS = [
    { room: 'gunshop', x: GUNSHOP.x, z: GUNSHOP.z, a: null },
    { room: 'diner', x: -925, z: -105.3, a: 0 },
    { room: 'store', x: -952, z: -105.3, a: 0 },
    { room: 'motors', x: -950, z: -87.2, a: PI },
    { room: 'club', x: CLUB_DOOR.x, z: CLUB_DOOR.z, a: CLUB_DOOR.a, club: true },
    ...Prop.HOMES.map((h) => ({ room: h.id, x: h.door[0], z: h.door[1], a: h.door[2], home: h })),
  ]
  let inside = null,
    insideDoor = null,
    lastHour = null
  // ---------- Nightlife ----------
  const nightlife = buildNightlife({
    scene,
    doors: ctx.doors,
    avoid: [[GUNSHOP.x, GUNSHOP.z], [RESPRAY.x, RESPRAY.z], ...Prop.HOMES.map((h) => [h.door[0], h.door[1]])],
  })
  function danceTick() {
    dance(hero, clock - J.dancing, 0)
    // Ten seconds on the floor gets a shout-out from the DJ, once a night.
    if (clock - J.dancing > 10 && save.stats.danceDay !== save.day) {
      save.stats.danceDay = save.day
      save.cash += 50
      save.stats.earned = (save.stats.earned || 0) + 50
      persist()
      toast('The DJ gives Nico a shout-out. Free entry tonight and $50 from the crowd.', 3)
    }
  }

  // ---------- Talk: people in the street, the police and the radio ----------
  const said = { street: -99, cop: -99, bouncer: -99 }
  const pedModes = new Map()
  const dj = { station: -1, song: -1, breaks: 0, talkN: 0, listening: false }
  let lastShot = -99
  const pedVoice = (n) => (npcs.list.indexOf(n) % 2 ? 'pedf' : 'pedm')
  const newsCtx = () => ({ save, stars: wanted.stars, weather: env.state.weather })
  function nearPed(r) {
    let best = null,
      bd = r
    for (const n of npcs.list) {
      if (['rag', 'getup', 'flee'].includes(n.mode)) continue
      const d = Math.hypot(n.x - jb.position.x, n.z - jb.position.z)
      if (d < bd) {
        bd = d
        best = n
      }
    }
    return best
  }
  // T: Nico strikes up a conversation with the nearest person.
  function chat() {
    if (J.car || inside || J.ski || J.boat) return false
    // v15: T opens a menu of things to do with the person (streetlife.js).
    if (streetlife.menuOpen) {
      streetlife.close()
      return true
    }
    const n = nearPed(3.2) || npcs.list.find((p) => p.follower && Math.hypot(p.x - jb.position.x, p.z - jb.position.z) < 3.2)
    if (!n) {
      toast('Nobody close enough to talk to.', 1.4)
      return false
    }
    if (n.mode !== 'fight') {
      streetlife.open(n)
      return true
    }
    n.mode = 'wave'
    n.timer = 5
    n.waveCd = 25
    J.yaw = Math.atan2(n.x - jb.position.x, n.z - jb.position.z)
    said.street = clock
    talk.play([['nico', pedLine('ask', rnd)], [pedVoice(n), pedLine('answer', rnd)]], { channel: 'street' })
    return true
  }
  // v15: fist fights, the T menu and hired backup.
  let waypoint = null
  const streetlife = createStreetLife({
    $,
    J,
    jb,
    hero,
    npcs,
    actors,
    save,
    toast,
    talk,
    rnd,
    audio,
    fx,
    playing: () => playing(),
    inside: () => inside,
    armed: () => arsenal.armed,
    policeNear,
    crime,
    hurt,
    pedVoice,
    persist,
    kickThings: () => kickThings(),
    charge: (n) => Save.charge(save, n),
    earn: (n) => Save.earn(save, n),
    setWaypoint: (w) => (waypoint = { ...w, until: clock + 90 }),
  })
  function streetTalk() {
    const me = J.car?.body.position || jb.position
    const ctxLine = { night: env.state.night > 0.5, weather: env.state.weather, hollow: me.x < -879, stars: wanted.stars }
    for (const n of npcs.list) {
      const prev = pedModes.get(n)
      if (prev === n.mode) continue
      pedModes.set(n, n.mode)
      if (prev === undefined) continue
      const d = Math.hypot(n.x - me.x, n.z - me.z)
      if (d > 26) continue
      let kind = null
      if (n.mode === 'wave' && d < 4 && clock - said.street > 9) kind = 'greet'
      else if (n.mode === 'rag' && clock - said.street > 2.5) kind = 'hit'
      else if (n.mode === 'flee' && clock - said.street > 5) kind = clock - lastShot < 2 ? 'gun' : wanted.stars ? 'wanted' : 'bumped'
      if (!kind || (kind === 'greet' && talk.busy())) continue
      if (talk.play([[pedVoice(n), pedLine(kind, rnd, ctxLine)]], { channel: 'street' })) said.street = clock
    }
    // Officers on foot shout at Nico.
    if (wanted.stars && clock - said.cop > 7) {
      const cop = actors.list.find((a) => a.team === 'police' && a.mode !== 'down' && Math.hypot(a.x - me.x, a.z - me.z) < 24)
      if (cop && talk.play([['cop', copLine(rnd)]], { channel: 'street' })) said.cop = clock
    }
    // The bouncer at Lowtide's door.
    if (!J.car && !inside && Math.hypot(me.x - CLUB_DOOR.x, me.z - CLUB_DOOR.z) < 4 && clock - said.bouncer > 25) {
      said.bouncer = clock
      const line = !clubOpen(env.state.hour) ? BOUNCER.closed : wanted.stars ? BOUNCER.wanted : BOUNCER.open[Math.floor(rnd() * BOUNCER.open.length)]
      talk.play([['bouncer', line]], { channel: 'street' })
    }
  }
  // The car radio's DJs: a word between songs, ads, the weather and the news; Coast Talk never stops talking.
  function radioTalk() {
    const listening = mode === 'play' && !J.down && !!J.car && !J.car.bike && radio.on && inside?.id !== 'club'
    if (!listening) {
      if (dj.listening) {
        talk.stop('radio')
        talk.nowPlaying(null)
      }
      dj.listening = false
      radio.duck = 1
      return
    }
    const i = radio.station,
      S = RADIO[i],
      song = radio.song()
    if (!dj.listening || i !== dj.station) {
      talk.stop('radio')
      dj.station = i
      dj.song = song
      dj.listening = true
      if (!S.talk) {
        const t = songTitle(i, song)
        talk.play([[STATION_DJ[i], STATION_TAGS[i] + ' This is ' + t.artist + ', “' + t.title + '”.']], { channel: 'radio', tag: S.name })
      }
    } else if (!S.talk && song !== dj.song) {
      talk.play(djBreak(i, dj.song, song, newsCtx(), dj.breaks++, rnd), { channel: 'radio', tag: S.name })
      dj.song = song
    }
    if (S.talk && !talk.busy()) talk.play(talkSegment(dj.talkN++, newsCtx(), rnd), { channel: 'radio', tag: S.name })
    radio.duck = talk.busy('radio') ? 0.3 : 1
    const t = songTitle(i, song)
    talk.nowPlaying(S.talk ? '<b>' + S.name + '</b>' + S.style : '<b>' + S.name + '</b>“' + t.title + '” · ' + t.artist)
  }
  function talkTick(dt) {
    talk.tick(paused ? 0 : dt)
    if (paused) return
    if (mode === 'play' && !J.down) streetTalk()
    radioTalk()
  }

  const fog = createFog(save.seen)
  let fogStamp = 0,
    fogSaveT = 0,
    exploreT = 0,
    mapWasPaused = false
  const bigmap = createBigMap({ shore, streets: ctx.streets, rows: ctx.rows })
  $('#map').addEventListener('click', () => mode === 'play' && toggleMap(true))
  function exploreTick(dt) {
    exploreT -= dt
    fogSaveT += dt
    if (exploreT > 0 || mode !== 'play' || inside || J.down) return
    exploreT = 0.25
    const p = J.car?.body.position || jb.position
    if (fog.reveal(p.x, p.z)) fogStamp++
    const land = regionAt(p.x, p.z)
    if (land && !save.regions[land.id]) { save.regions[land.id] = 1; fogStamp++; persist() }
    const place = placeAt(save.found, p.x, p.z)
    if (place) {
      const pay = findPlace(save, place.id)
      save.seen = fog.encode()
      persist()
      audio.sfx('check')
      const n = foundCount(save),
        all = placesList().length
      banner('Found: ' + place.name, place.note + ' ' + Save.money(pay - (n === all ? ALL_FOUND_BONUS : 0)) + ' · ' + n + ' of ' + all + ' places', 3.2)
      if (n === all) setTimeout(() => toast('Every place found. Explorer bonus ' + Save.money(ALL_FOUND_BONUS) + '.', 4), 3400)
      fogSaveT = 0
    } else if (fog.dirty && fogSaveT > 15) {
      save.seen = fog.encode()
      persist()
      fogSaveT = 0
    }
  }
  function toggleMap(show = !bigmap.open) {
    if (show === bigmap.open) return
    if (show) {
      mapWasPaused = paused
      paused = true
      keys.clear()
      const p = J.car?.body.position || (inside ? insideDoor : jb.position)
      bigmap.toggle(true, { x: p.x, z: p.z })
    } else {
      bigmap.toggle(false)
      paused = mapWasPaused
    }
  }
  function mapTick() {
    if (!bigmap.open) return
    const p = inside && insideDoor ? insideDoor : J.car?.body.position || jb.position
    cam.getWorldDirection(tmpV)
    bigmap.draw({ fog, save, player: p, heading: Math.atan2(tmpV.x, -tmpV.z), blips, stamp: fogStamp })
  }
  const mapPos = new T.Vector3()
  function nearSpot(r = 1.8) {
    if (!inside) return null
    let best = null,
      bd = r
    for (const s of inside.spots) {
      const d = Math.hypot(jb.position.x - s.wx, jb.position.z - s.wz)
      if (d < bd) {
        bd = d
        best = s
      }
    }
    return best
  }
  function nearDoor() {
    if (J.car || inside) return null
    return DOORS.find((d) => Math.hypot(jb.position.x - d.x, jb.position.z - d.z) < (d.a === null ? 2.4 : 2)) || null
  }
  function nearSign() {
    if (J.car || inside) return null
    return Prop.BUSINESSES.find((b) => Math.hypot(jb.position.x - b.sign[0], jb.position.z - b.sign[1]) < 2) || null
  }
  function snapCamera(yaw, dist = 4.6, up = 2.3) {
    headPos(newFocus)
    focus.copy(newFocus)
    controls.target.copy(focus)
    cam.position.copy(focus).add(tmpV.set(-Math.sin(yaw) * dist, up, -Math.cos(yaw) * dist))
    controls.update()
  }
  function fadeFlash() {
    $('#fade').classList.add('on')
    setTimeout(() => $('#fade').classList.remove('on'), 260)
  }
  function goInside(door) {
    if (missions.view()) return toast('Finish the job first, or press X to give it up.', 2.4)
    if (wanted.stars) return toast('Lose the police first.', 2)
    if (door.home && !Prop.owns(save, door.home.id))
      return buyHome(door.home)
    if (door.club && !clubOpen(env.state.hour)) return toast('Lowtide is closed. It opens at 8 PM.', 2.4)
    const room = rooms[door.room]
    inside = room
    insideDoor = door
    jb.position.set(room.entry.x, 0.4, room.entry.z)
    jb.velocity.setZero()
    J.yaw = room.entry.yaw
    snapCamera(J.yaw)
    env.state.indoors = true
    fadeFlash()
    audio.door()
    toast(room.name, 1.6)
  }
  function goOutside() {
    const d = insideDoor
    inside = null
    insideDoor = null
    openShop(false)
    env.state.indoors = false
    const a = d.a === null ? 0 : d.a
    const out = d.a === null ? { x: d.x, z: d.z } : Prop.doorFront([d.x, d.z, a], 1.2)
    jb.position.set(out.x, 0.4, out.z)
    jb.velocity.setZero()
    J.yaw = a
    snapCamera(J.yaw, 7, 3)
    fadeFlash()
    audio.door()
  }
  function buyHome(home) {
    const err = Prop.buyProperty(save, home.id)
    if (err) return toast(home.name + ' is for sale: ' + Save.money(home.price) + '. ' + err, 3)
    persist()
    audio.sfx('buy')
    toast('You bought the ' + home.name + '. Sleep there to save, and park in its garage.', 4)
  }
  function buyBusiness(b) {
    const err = Prop.buyProperty(save, b.id)
    if (err) return toast(err, 2.4)
    persist()
    audio.sfx('buy')
    toast('You own ' + b.name + '. It pays ' + Save.money(b.income) + ' every morning.', 4)
  }
  function useSpot(spot) {
    if (spot.id === 'exit') return goOutside()
    panelSpot = spot
    if (spot.id === 'shop') return openShop(true, inside.id === 'gunshop' ? 'guns' : 'supplies')
    if (spot.id === 'cars') return openShop(true, 'cars')
    if (spot.id === 'drink') {
      if (save.cash < DRINK_PRICE) return toast('A drink costs ' + Save.money(DRINK_PRICE) + '.', 2)
      Save.charge(save, DRINK_PRICE)
      health.heal(10)
      persist()
      audio.sfx('buy')
      return toast('“On the house next time.” A cold drink, +10 health.', 2.4)
    }
    if (spot.id === 'dance') {
      J.dancing = clock
      return toast('Nico hits the floor. Move to stop dancing.', 2.2)
    }
    if (spot.id === 'eat') {
      if (health.hp >= 100) return toast('“You look fine, hon. Come back hungry.”', 2.2)
      if (save.cash < 15) return toast('Pie and coffee cost $15.', 2)
      Save.charge(save, 15)
      health.heal(100)
      persist()
      audio.sfx('buy')
      return toast('Pie and coffee. Health restored for $15.', 2.4)
    }
    if (spot.id === 'wardrobe') {
      save.outfit = ((save.outfit || 0) + 1) % OUTFITS.length
      wearOutfit()
      persist()
      audio.door()
      return toast('Outfit: ' + OUTFITS[save.outfit].name + '. E again for the next one.', 2.4)
    }
    if (spot.id === 'stash') return useStash()
    if (spot.id === 'sleep') {
      const h = env.state.hour
      env.setHour(7)
      health.heal(100)
      checkPayday(h)
      lastHour = env.state.hour
      persist()
      fadeFlash()
      return toast('You slept until 07:00. Game saved.', 3)
    }
  }
  // v15: the safehouse weapon stash. Guns left here are safe if Nico is arrested.
  // With guns on him he puts them all away; with empty hands he takes them all out.
  function useStash() {
    const names = (o) => Object.entries(o).map(([id, n]) => WEAPONS[id].name + ' (' + n + ')').join(', ')
    const carried = { ...arsenal.owned }
    if (Object.keys(carried).length) {
      for (const [id, n] of Object.entries(carried)) save.stash[id] = (save.stash[id] || 0) + n
      arsenal.confiscate()
      persist()
      audio.sfx('reload')
      return toast('Stashed: ' + names(carried) + '. Safe from the police. E again to take them out.', 3.2)
    }
    if (!Object.keys(save.stash).length) return toast('The stash is empty. Guns you put here are safe if you get arrested.', 3)
    const out = { ...save.stash }
    for (const [id, n] of Object.entries(out)) arsenal.give(id, n)
    save.stash = {}
    persist()
    audio.sfx('reload')
    return toast('Took out: ' + names(out) + '.', 2.6)
  }
  // Each morning at 06:00 the businesses you own pay out.
  function checkPayday(prev) {
    const now = env.state.hour
    const step = (now - prev + 24) % 24
    if (step <= 0 || step > 12) return
    const k = (Prop.PAYDAY_HOUR - prev + 24) % 24
    if (k > 0 && k <= step) {
      const paid = Prop.payday(save)
      persist()
      if (paid) toast('Payday: your businesses and turf earned ' + Save.money(paid) + '.', 3.5)
    }
  }
  // Garages: cars you store wait at the kerb outside each home you own.
  const garageCars = new Map()
  let garageClock = 0
  function fitModel(c, id) {
    const m = Prop.CARS.find((k) => k.id === id)
    c.model = id || null
    c.armor = m ? m.armor : 0
    c.boost = m ? m.power : 1
  }
  function garageTick(dt) {
    garageClock -= dt
    if (garageClock > 0) return
    garageClock = 1
    const me = J.car ? J.car.body.position : jb.position
    for (const home of Prop.homes(save)) {
      const near = Math.hypot(me.x - home.door[0], me.z - home.door[1]) < 150
      const list = Prop.garageOf(save, home.id)
      const spots = Prop.garageSpots(home)
      list.forEach((entry, i) => {
        const have = garageCars.get(entry)
        if (near && !have && spots[i]) {
          const s = spots[i]
          const c = spawnVehicle({ x: s.x, z: s.z, yaw: s.yaw, paint: entry.paint, model: entry.model, clear: 3 })
          c.temp = false
          c.garage = entry
          garageCars.set(entry, c)
        } else if (!near && have && have !== J.car) {
          removeCar(have)
          garageCars.delete(entry)
        }
      })
    }
  }
  // Driving a stored car out takes it out of the garage.
  function takeFromGarage(c) {
    if (!c.garage) return
    save.garage = save.garage.filter((e) => e !== c.garage)
    garageCars.delete(c.garage)
    c.garage = null
    persist()
  }
  function nearGarage() {
    if (!J.car || inside) return null
    const p = J.car.body.position
    return (
      Prop.homes(save).find((h) => {
        const f = Prop.doorFront(h.door, 6.5)
        return Math.hypot(p.x - f.x, p.z - f.z) < 9
      }) || null
    )
  }
  function storeInGarage(home) {
    const c = J.car
    if (c.obj.userData.bar || c.state === 'police') return toast('A police car would draw attention. Leave it somewhere else.', 2.6)
    if (c.hp <= 0) return toast('This car is wrecked.', 2)
    const err = Prop.storeCar(save, home.id, { paint: c.paint ?? c.obj.userData.paint ?? 0xbcc3c6, model: c.model })
    if (err) return toast(err, 2.2)
    exitCar()
    removeCar(c)
    garageClock = 0
    persist()
    audio.sfx('check')
    toast('Stored in the ' + home.name + ' garage.', 2.4)
  }
  // ---------- Gang turf ----------
  // Gull lookouts hang around each corner they hold. Pick a fight with them and a turf war
  // starts: beat three waves inside the zone and the corner is yours.
  let war = null,
    warGang = [],
    lookouts = [],
    lookoutTurf = null
  const canWar = () => !missions.active && !J.ski && !inside && !J.down && mode === 'play'
  function releaseGang(list) {
    for (const a of list) {
      a.leaving = a.mode !== 'down'
      a.temp = true
    }
  }
  // Spots on the streets leading into a corner, the far side from Nico first.
  function gangSpots(t, n, dist) {
    const me = J.car ? J.car.body.position : jb.position
    const arms = [[1, 0], [-1, 0], [0, 1], [0, -1]]
      .map(([dx, dz]) => ({ x: t.x + dx * dist, z: t.z + dz * dist }))
      .sort((a, b) => Math.hypot(b.x - me.x, b.z - me.z) - Math.hypot(a.x - me.x, a.z - me.z))
    const out = []
    for (let i = 0; i < n; i++) {
      const a = arms[i % 2]
      out.push({ x: a.x + (Math.random() - 0.5) * 6, z: a.z + (Math.random() - 0.5) * 6 })
    }
    return out
  }
  function spawnWave(t, wave) {
    const n = WAVES[wave],
      last = wave === WAVES.length - 1
    warGang = gangSpots(t, n, 38 + Math.random() * 8).map((p, i) =>
      actors.spawn({
        ...p,
        team: 'gang',
        hp: last && i === 0 ? 150 : 55,
        hostile: true,
        accuracy: last && i === 0 ? 0.55 : 0.4 + wave * 0.04,
        damage: last && i === 0 ? 9 : 7,
      }),
    )
  }
  function startWar(t) {
    war = createWar(t)
    warGang = lookouts
    lookouts = []
    lookoutTurf = null
    for (const a of warGang) a.hostile = true
    banner('Turf war', 'Take ' + t.name + ' from the Gulls · wave 1 of ' + WAVES.length, 3.2)
    audio.sfx('start')
  }
  function endWar(won) {
    const t = war.turf
    releaseGang(warGang)
    warGang = []
    war = null
    if (won) {
      takeTurf(save, t.id)
      const pay = Save.earn(save, TAKE_REWARD)
      persist()
      banner('Turf taken', t.name + ' is yours: ' + Save.money(pay) + ' now and ' + Save.money(t.income) + ' every morning.', 4)
      audio.sfx('pass')
    } else {
      banner('Turf war lost', 'The Gulls still hold ' + t.name + '.', 3, 'bad')
      audio.sfx('fail')
    }
  }
  function turfTick(dt) {
    const me = J.car ? J.car.body.position : jb.position
    if (war) {
      const standing = warGang.filter((a) => a.mode !== 'down').length
      const inZone = Math.hypot(me.x - war.turf.x, me.z - war.turf.z) < war.turf.r * 2.2
      const r = J.down ? 'lost' : war.tick(dt, standing, inZone)
      if (r === 'wave') {
        spawnWave(war.turf, war.wave)
        toast('More Gulls are coming · wave ' + (war.wave + 1) + ' of ' + WAVES.length, 2.4)
      } else if (r === 'won') endWar(true)
      else if (r === 'lost') endWar(false)
      return
    }
    // Lookouts appear as you come near a corner the Gulls hold, and leave when you go.
    const t = canWar() ? TURFS.find((t) => !t.story && !ownsTurf(save, t.id) && Math.hypot(me.x - t.x, me.z - t.z) < 110) || null : null
    if (t !== lookoutTurf) {
      releaseGang(lookouts)
      lookouts = []
      lookoutTurf = t
      if (t)
        lookouts = [[6, 4], [-5, -7], [3, -9]].map(([dx, dz]) =>
          actors.spawn({ x: t.x + dx, z: t.z + dz, team: 'gang', hp: 55, accuracy: 0.4, yaw: Math.random() * 6 }),
        )
    }
    if (lookoutTurf && lookouts.some((a) => a.hostile || a.mode === 'down')) startWar(lookoutTurf)
  }
  function turfPrompt() {
    if (war) return ''
    const me = J.car ? J.car.body.position : jb.position
    const t = TURFS.find((t) => Math.hypot(me.x - t.x, me.z - t.z) < t.r)
    if (!t) return ''
    if (ownsTurf(save, t.id)) return t.name + ' is your turf'
    return t.story ? '' : 'Gull turf: pick a fight to take ' + t.name
  }

  // ---------- Snowcap Peak: the chairlift and skiing ----------
  const snowGround = (x, z) => landscape(x, z, true)
  const slopes = buildSlopes(scene, snowGround)
  const gear = skiGear(hero)
  const [sideX, sideZ] = slopes.side
  // Where you wait for a chair: beside the up cable at the bottom station.
  const BOARD = { x: LIFT.bottom[0] + sideX * 1.7, z: LIFT.bottom[1] + sideZ * 1.7 }
  const liftPos = new T.Vector3()
  function nearLift() {
    if (J.car || J.ski || inside) return false
    return Math.hypot(jb.position.x - BOARD.x, jb.position.z - BOARD.z) < 5
  }
  function startLift() {
    if (missions.active && !missions.active.def.ski) return toast('Finish the job first, or press X to give it up.', 2.4)
    if (wanted.stars) return toast('The lift attendant won’t let you on with the police after you.', 2.6)
    J.ski = { phase: 'lift', t: 0 }
    world.removeBody(jb)
    jb.velocity.setZero()
    slopes.ride.visible = true
    gear.skis.visible = true
    for (const p of gear.poles) p.visible = true
    audio.door()
    toast('Up ' + PEAK + '. Skis on.', 2.4)
  }
  // v20: the Northwood zipline. It borrows the ski state (J.ski.phase 'zip'), so guns, cars and
  // the walking physics stay off while Nico hangs from the cable.
  const zipTrolley = ctx.northwood?.trolley
  const zipPos = {}
  const ZIP_HANG = 2.75
  function nearZip() {
    if (J.car || J.ski || inside || !zipTrolley) return false
    return Math.hypot(jb.position.x - ZIP_BOARD.x, jb.position.z - ZIP_BOARD.z) < 4
  }
  function startZip() {
    if (wanted.stars) return toast('Lose the police first.', 2)
    J.ski = { phase: 'zip', t: 0, u: 0.003, v: 2.5 }
    world.removeBody(jb)
    jb.velocity.setZero()
    zipTrolley.visible = true
    audio.door()
    toast('Up the tower and off you go. Hold S to brake.', 2.6)
  }
  function zipTick(dt) {
    const k = J.ski
    k.t += dt
    const sl = zipSlope(k.u)
    const brake = playing() && axis()[1] < 0
    k.v += (-9.8 * sl / Math.sqrt(1 + sl * sl) - 0.0032 * k.v * k.v - (brake ? 5 : 0)) * dt
    const left = (1 - k.u) * ZIP.len
    // The brake block before the landing slows everyone down.
    if (left < 22) k.v = Math.min(k.v, 1.6 + left * 0.55)
    k.v = clamp(k.v, 1.5, 26)
    k.u = Math.min(1, k.u + (k.v * dt) / ZIP.len)
    zipPoint(k.u, zipPos)
    jb.position.set(zipPos.x, zipPos.y - ZIP_HANG, zipPos.z)
    J.yaw = ZIP_YAW
    J.speed = k.v
    if (k.u >= 1) {
      endSki()
      // Down the landing tower's ladder.
      jb.position.set(ZIP.b[0] + 4.4, 1.2, ZIP.b[1])
      jb.velocity.setZero()
      toast('What a ride: ' + Math.round(ZIP.len) + ' m through the treetops.', 2.4)
    }
  }
  // v20: the Amberveld rally time trial.
  const rallyCourse = ctx.savanna?.rally
  const rally = rallyCourse ? createRally(rallyCourse) : null
  let rallyCar = null
  function rallyTick(dt) {
    if (!rally || mode !== 'play') return
    if (rally.run && J.car !== rallyCar) {
      rally.cancel()
      return toast('You left the car. Rally abandoned.', 2.4)
    }
    const free = J.car && !missions.active && !J.down
    const ev = rally.tick(dt, free ? J.car.body.position : null, J.car ? Math.abs(J.car.vf || 0) : 0)
    if (ev === 'start') {
      rallyCar = J.car
      audio.sfx('check')
      banner('Amberveld Rally', 'Clock is running. Follow the blue checkpoints round the island.' + (save.rallyBest ? ' Best ' + fmtTime(save.rallyBest) : ''), 2.6, '')
    } else if (ev === 'check') audio.sfx('check')
    else if (ev === 'lost') toast('Off the course. Rally abandoned.', 2.4)
    else if (ev === 'finish') {
      const t = rally.run.t,
        best = save.rallyBest || 0
      rally.clear()
      rallyCar = null
      audio.sfx('check')
      let pay = 0
      if (!best) pay = 500
      else if (t < best) pay = 250
      if (!best || t < best) save.rallyBest = t
      if (pay) {
        save.cash += pay
        save.stats.earned = (save.stats.earned || 0) + pay
      }
      persist()
      banner(!best ? 'Rally complete' : t < best ? 'New rally record' : 'Rally complete', fmtTime(t) + (best && t < best ? ' (was ' + fmtTime(best) + ')' : best ? ' · best ' + fmtTime(best) : '') + (pay ? ' · ' + Save.money(pay) : ''), 3.2, '')
    }
  }
  function rallyPrompt() {
    if (!rally) return ''
    const r = rally.run
    if (r) return 'Rally ' + fmtTime(r.t) + ' · checkpoint ' + Math.min(r.cp + 1, rallyCourse.cps.length) + ' of ' + rallyCourse.cps.length
    const p = J.car?.body.position
    if (p && Math.hypot(p.x - rallyCourse.start.x, p.z - rallyCourse.start.z) < 40) return 'Drive through the arch to start the Amberveld rally' + (save.rallyBest ? ' · best ' + fmtTime(save.rallyBest) : '')
    return ''
  }
  function beginRun() {
    const st = RUN_START()
    J.ski = { phase: 'ski', t: 0, S: newSkier(st.x, st.z, st.yaw, snowGround), fall: 0, netT: 0 }
    slopes.ride.visible = false
    toast('Go! A/D to turn, S to snowplough, W to push, Shift to tuck, Space to jump. R takes you back to the top.', 4.5)
  }
  function restartRun() {
    if (J.ski.phase !== 'ski') return
    beginRun()
    toast('Back at the top of the run.', 1.6)
  }
  function endSki() {
    const S = J.ski.S
    J.ski = null
    if (zipTrolley) zipTrolley.visible = false
    slopes.ride.visible = false
    gear.skis.visible = false
    for (const p of gear.poles) p.visible = false
    hero.body.rotation.z = 0
    hero.root.rotation.x = 0
    jb.position.y = Math.max(jb.position.y, 0.3)
    jb.velocity.set(S ? S.vx * 0.3 : 0, 0, S ? S.vz * 0.3 : 0)
    world.addBody(jb)
    J.minVy = 0
    env.state.snowLocal = 0
  }
  function finishRun() {
    const time = J.ski.t
    endSki()
    const best = save.skiBest || 0
    const fmt = (t) => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0') + '.' + Math.floor((t % 1) * 10)
    if (!best || time < best) {
      save.skiBest = time
      persist()
      banner(best ? 'New best run' : 'Run complete', fmt(time) + (best ? ' (was ' + fmt(best) + ')' : ''), 3, '')
    } else banner('Run complete', fmt(time) + ' · best ' + fmt(best), 3, '')
    audio.sfx('check')
  }
  function skiInteract() {
    if (J.ski.phase === 'zip') return
    if (J.ski.phase === 'ski') toast('Ski down to ' + 'Pine Hollow to take the skis off, or press R to go back to the top.', 2.6)
  }
  function skiPrompt() {
    if (J.ski.phase === 'lift') return 'Riding the chairlift'
    if (J.ski.phase === 'zip') return 'Ziplining · ' + Math.round(J.ski.v * 3.6) + ' km/h · hold S to brake'
    if (J.ski.fall > 0) return 'Wipeout!'
    return ''
  }
  function skiTick(dt) {
    const k = J.ski
    if (k.phase === 'zip') return zipTick(dt)
    if (k.phase === 'lift') {
      k.t += dt
      const u = Math.min(1, k.t / LIFT.ride)
      slopes.cablePoint(u, 1, liftPos)
      jb.position.set(liftPos.x, liftPos.y - 2.85, liftPos.z)
      J.yaw = slopes.yaw
      if (u >= 1) beginRun()
      return
    }
    const S = k.S
    k.t += dt
    if (k.fall > 0 || J.down) {
      k.fall = Math.max(0, k.fall - dt)
      S.vx *= 1 - Math.min(1, dt * 3)
      S.vz *= 1 - Math.min(1, dt * 3)
      skiStep(S, {}, dt, snowGround)
    } else {
      const [ax, ay] = playing() ? axis() : [0, 0]
      const jump = (held('Space') || touch.jump) && playing() && !S.air
      touch.jump = false
      skiStep(S, { steer: ax, brake: ay < 0, push: ay > 0, tuck: run() && ay >= 0, jump }, dt, snowGround)
      k.input = { ax, ay, tuck: run() }
    }
    jb.position.set(S.x, S.y, S.z)
    J.yaw = S.yaw
    J.speed = Math.hypot(S.vx, S.vz)
    if (S.land > 12) {
      k.fall = 1.6
      S.vx *= 0.2
      S.vz *= 0.2
      if (!hurt(Math.min(35, (S.land - 10) * 3))) toast('Wipeout!', 1.6)
      fx.bump(0.8)
    } else if (S.land > 6) fx.bump(0.3)
    if (S.net > 10 && clock > k.netT) {
      k.netT = clock + 1
      hurt(Math.min(15, S.net - 8))
      toast('Into the safety nets!', 1.4)
    }
    if (basinE(S.x, S.z) < 0.98) finishRun()
  }
  function skiPose(dt) {
    const k = J.ski
    hero.root.position.set(jb.position.x, jb.position.y, jb.position.z)
    hero.shadow.visible = k.phase === 'ski'
    hero.shadow.position.y = 0.04
    if (k.phase === 'zip') {
      hero.shadow.visible = false
      // Lean back a little with speed and swing on the straps.
      hero.root.rotation.set(-Math.min(0.25, k.v * 0.012) + Math.sin(k.t * 1.7) * 0.04, ZIP_YAW, 0)
      zipPoint(k.u, zipPos)
      zipTrolley.position.set(zipPos.x, zipPos.y, zipPos.z)
      zipTrolley.rotation.set(0, ZIP_YAW + PI / 2, 0)
      pose(hero, 'zip', dt, { speed: Math.min(1, k.v / 15) })
      return
    }
    if (k.phase === 'lift') {
      hero.root.rotation.set(0, slopes.yaw, 0)
      slopes.cablePoint(Math.min(1, k.t / LIFT.ride), 1, liftPos)
      slopes.ride.position.copy(liftPos)
      slopes.ride.rotation.set(0, slopes.yaw, 0)
      pose(hero, 'chair', dt)
      return
    }
    const S = k.S
    hero.root.rotation.set(k.fall > 0 ? -1.3 : 0, S.yaw, 0)
    if (S.air) hero.shadow.position.y = snowGround(S.x, S.z) - S.y + 0.04
    const sp = Math.hypot(S.vx, S.vz)
    pose(hero, 'ski', dt, {
      tuck: k.input?.tuck && sp > 6,
      push: k.input?.ay > 0 && sp < 7,
      lean: -(k.input?.ax || 0) * Math.min(1, sp / 8),
      air: S.air,
    })
  }
  // Bikes parked around the map: on the promenade near where Nico starts, by the flat,
  // in Pine Hollow and at the bottom of the chairlift.
  {
    const prom = (x, kind, paint) => {
      const p = onPromenade(x)
      return spawnBike({ x: p.x, z: p.z, yaw: p.yaw + PI / 2, kind, paint })
    }
    prom(-22, 'moto')
    prom(-19.5, 'cycle')
    const flat = Prop.HOMES.find((h) => h.id === 'flat'),
      f = Prop.doorFront(flat.door, 3.2),
      a = flat.door[2]
    spawnBike({ x: f.x + Math.cos(a) * 3.5, z: f.z - Math.sin(a) * 3.5, yaw: a + PI / 2, kind: 'cycle', paint: 0xc0392b })
    spawnBike({ x: -929, z: -100.4, yaw: 0, kind: 'moto', paint: 0x2b2e33 })
    spawnBike({ x: -1000, z: -100.4, yaw: 0, kind: 'cycle', paint: 0xe0b33a })
    spawnBike({ x: -1088, z: -124, yaw: PI / 2, kind: 'moto' })
  }
  // Light snow falls high on the mountain, whatever the weather in town.
  function snowTick() {
    const p = J.car ? J.car.body.position : jb.position
    env.state.snowLocal = inside ? 0 : snowfall(p.x, p.y, p.z)
  }

  // E does whatever is nearest: a counter, a door, a sign, the garage, or a car.
  function interact() {
    if (J.ski) return skiInteract()
    if (J.boat) return exitBoat()
    if (!J.car && !inside && playing()) {
      const b = boats.near(jb.position.x, jb.position.z)
      if (b && !nearSpot()) return enterBoat(b)
    }
    if (!playing()) return toggleCar()
    const spot = nearSpot()
    if (spot) return useSpot(spot)
    if (inside) return
    const g = nearGarage()
    if (g) return storeInGarage(g)
    const door = nearDoor()
    if (door) return goInside(door)
    const sign = nearSign()
    if (sign) return buyBusiness(sign)
    if (nearCafe()) return eatPie()
    if (!J.car && !nearestCar() && nearLift()) return startLift()
    if (!J.car && !nearestCar() && nearZip()) return startZip()
    toggleCar()
  }
  // v21: the café on Eagle's Rock.
  const PIE = 5
  const nearCafe = () => !J.car && !inside && Math.hypot(jb.position.x - east.CAFE.x, jb.position.z - east.CAFE.z) < 3.4 && jb.position.y > 60
  function eatPie() {
    if (save.cash < PIE) return toast('You need $' + PIE + ' for the pie.', 2.4)
    save.cash -= PIE
    health.hp = 100
    persist()
    toast('Warm pie, good coffee. Nico feels well again.', 2.6)
  }
  function propertyPrompt() {
    if (nearCafe()) return "E for pie and coffee at the Eagle's Nest ($" + PIE + ')'
    const spot = nearSpot()
    if (spot) return 'E to ' + spot.label
    const g = nearGarage()
    if (g) return 'E to store this car in your garage'
    const door = nearDoor()
    if (door) {
      if (door.home && !Prop.owns(save, door.home.id)) return 'For sale: ' + door.home.name + ', ' + Save.money(door.home.price) + '. E to buy'
      return 'E to go into ' + (door.home ? door.home.name : ROOMS[door.room].name)
    }
    const sign = nearSign()
    if (sign)
      return Prop.owns(save, sign.id)
        ? 'You own ' + sign.name + ' (' + Save.money(sign.income) + ' a day)'
        : 'For sale: ' + sign.name + ', ' + Save.money(sign.price) + ', earns ' + Save.money(sign.income) + ' a day. E to buy'
    return ''
  }

  // Markers in the world and blips on the map.
  const blips = []
  function markersAndBlips() {
    blips.length = 0
    const list = []
    const view = missions.view()
    blips.push({ x: east.CAFE.x, z: east.CAFE.z, label: '☕', color: '#ffcf8a', edge: false })
    if (!view) {
      for (const m of missions.starts()) {
        list.push({ x: m.x, z: m.z, r: 1.5, h: 5, color: m.story ? 0xff6ad5 : m.done ? 0xc9a63c : 0xffd34d })
        blips.push({ x: m.x, z: m.z, color: m.story ? '#ff6ad5' : m.done ? '#c9a63c' : '#ffd34d', label: m.story ? m.contact : m.title[0], edge: !!m.story })
      }
    } else {
      if (view.target) {
        const big = !!view.race || !!J.car
        list.push({ ...view.target, r: view.target.r ?? (view.race ? 6 : big ? 3.4 : 1.6), h: view.target.h ?? (view.race ? 9 : 6), color: view.race ? 0x5fe3ff : 0xffd34d })
        blips.push({ ...view.target, color: '#ffd34d', kind: 'target', edge: true })
      }
      if (view.next) {
        list.push({ ...view.next, r: 4.5, h: 5, color: 0x2a7f99 })
        blips.push({ ...view.next, color: '#5fe3ff', kind: 'next', edge: false })
      }
    }
    if (rally?.run) {
      const c = rallyCourse.cps[rally.run.cp]
      list.push({ x: c.x, z: c.z, r: 6, h: 9, color: c.finish ? 0xffb347 : 0x5fe3ff })
      blips.push({ x: c.x, z: c.z, color: '#5fe3ff', kind: 'target', edge: true })
    } else if (rally) {
      blips.push({ x: rallyCourse.start.x, z: rallyCourse.start.z, label: '⚑', color: '#ffb347', edge: false })
      if (J.car) list.push({ x: rallyCourse.start.x, z: rallyCourse.start.z, r: 5.5, h: 6, color: 0xffb347 })
    }
    for (const t of TURFS) blips.push({ x: t.x, z: t.z, r: t.r, kind: 'zone', color: ownsTurf(save, t.id) ? '#4fd17a' : '#e0475b', edge: false })
    if (view?.enemies)
      for (const a of view.enemies) if (a.mode !== 'down') blips.push({ x: a.x, z: a.z, color: '#ff4d4d', kind: 'next', edge: false })
    for (const a of warGang) if (a.mode !== 'down') blips.push({ x: a.x, z: a.z, color: '#ff4d4d', kind: 'next', edge: true })
    for (const a of actors.list)
      if (a.team === 'police' && a.mode !== 'down') blips.push({ x: a.x, z: a.z, color: '#6b9bff', kind: 'next', edge: false })
    blips.push({ x: CLUB_DOOR.x, z: CLUB_DOOR.z, label: '♪', color: clubOpen(env.state.hour) ? '#c58bff' : '#7d6a99', edge: false })
    blips.push({ ...HOSPITAL, edge: false }, { ...STATION, edge: false }, { ...GUNSHOP, edge: false }, { ...RESPRAY, edge: false })
    for (const d of DOCKS) blips.push({ x: d.board[0], z: d.board[1], label: '⚓', color: '#7fd6ff', edge: false })
    if (waypoint && clock < waypoint.until) blips.push({ x: waypoint.x, z: waypoint.z, color: '#ffe075', kind: 'next', edge: true })
    else waypoint = null
    if (inside) {
      // Indoors, the only markers are the counters and the way out.
      const marks = inside.spots.map((s) => ({ x: s.wx, z: s.wz, y: 0.17, r: 0.5, h: 0.7, color: s.id === 'exit' ? 0x4f86a8 : 0xa8862a }))
      effects.setMarkers(mode === 'play' ? marks : [], clock)
      return
    }
    if (!J.car) {
      list.push({ ...GUNSHOP, r: 1.3, h: 3, color: 0x7ddc7a })
      for (const d of DOORS)
        if (d.a !== null && (!d.home || Prop.owns(save, d.home.id))) list.push({ x: d.x, z: d.z, r: 0.9, h: 2.2, color: 0x9fd3ff })
      for (const h of Prop.HOMES)
        if (!Prop.owns(save, h.id)) list.push({ x: h.door[0], z: h.door[1], r: 1, h: 2.5, color: 0x6fe08a })
      for (const b of Prop.BUSINESSES)
        if (!Prop.owns(save, b.id)) list.push({ x: b.sign[0], z: b.sign[1], r: 1, h: 2.5, color: 0x6fe08a })
    } else {
      list.push({ ...RESPRAY, r: 3.8, h: 4, color: 0xff8fd8 })
      for (const h of Prop.homes(save)) {
        const f = Prop.doorFront(h.door, 6.5)
        list.push({ x: f.x, z: f.z, r: 3, h: 1.5, color: 0x9fd3ff })
      }
    }
    for (const h of Prop.HOMES)
      blips.push({ x: h.door[0], z: h.door[1], label: Prop.owns(save, h.id) ? '⌂' : '$', color: Prop.owns(save, h.id) ? '#9fd3ff' : '#6fe08a', edge: false })
    for (const b of Prop.BUSINESSES)
      blips.push({ x: b.sign[0], z: b.sign[1], label: '$', color: Prop.owns(save, b.id) ? '#c9a63c' : '#6fe08a', edge: false })
    blips.push({ x: -950, z: -88, label: 'C', color: '#5fa8ff', edge: false }, { x: -925, z: -105, label: 'D', color: '#ffb347', edge: false })
    effects.setMarkers(mode === 'play' ? list : [], clock)
  }

  // The heads-up display: cash, stars, health, the car's condition and the objective.
  const starEls = [...document.querySelectorAll('#stars svg')]
  let shownStars = -1,
    shownWeapon = ''
  function hudTick(dt) {
    if (save.cash !== lastCash) {
      $('#cash').classList.remove('bump')
      void $('#cash').offsetWidth
      $('#cash').classList.add('bump')
      if (save.cash > lastCash) audio.sfx('cash')
      lastCash = save.cash
    }
    const cashText = Save.money(save.cash)
    if ($('#cash').textContent !== cashText) $('#cash').textContent = cashText
    if (shownStars !== wanted.stars) {
      shownStars = wanted.stars
      starEls.forEach((el, i) => el.classList.toggle('on', i < wanted.stars))
    }
    $('#stars').classList.toggle('flash', wanted.stars > 0 && !police.seen)
    $('#health i').style.width = health.hp + '%'
    $('#armor').style.width = health.armor + '%'
    const armed = arsenal.armed && !J.ski && mode === 'play'
    document.body.classList.toggle('armed', armed)
    const wid = arsenal.armed ? arsenal.weapon.id : 'fists'
    if (wid !== shownWeapon) {
      shownWeapon = wid
      $('#wicon use').setAttribute('href', '#i-' + wid)
      $('#weapon').title = arsenal.weapon.name
    }
    const wtext = arsenal.armed ? (arsenal.reloading ? 'reload' : arsenal.clip() + ' / ' + arsenal.reserve()) : ''
    if ($('#ammo').textContent !== wtext) $('#ammo').textContent = wtext
    $('#weapon').classList.toggle('reload', !!arsenal.reloading)
    $('#health').classList.toggle('car', !!J.car)
    if (J.car) $('#carhp i').style.width = Math.max(0, J.car.hp) + '%'
    hurtFlash = Math.max(0, hurtFlash - dt * 1.5)
    $('#hurt').style.opacity = hurtFlash * 0.6
    // Low health shows on the health bar, not over the road.
    $('#health').classList.toggle('low', health.hp < 25 && !J.down)
    banner.tick(dt)
    const view = missions.view()
    const obj = $('#objective')
    obj.classList.toggle('on', !!view && !view.countdown)
    if (view) {
      if (view.countdown) banner(String(view.countdown), '', 0.3, 'count')
      let title = view.title
      if (view.bar) title += ' · ' + view.bar.label + ' ' + Math.round(view.bar.value * 100) + '%'
      if (view.race) title += ' · ' + ['', '1st', '2nd', '3rd', '4th'][view.race.position] + ' of ' + view.race.of + ' · checkpoint ' + Math.min(view.race.total, view.race.cp + 1) + ' of ' + view.race.total
      const left = view.left != null ? Math.floor(view.left / 60) + ':' + String(Math.floor(view.left % 60)).padStart(2, '0') : ''
      if (obj.querySelector('small').textContent !== title) obj.querySelector('small').textContent = title
      if (obj.querySelector('span').textContent !== view.text) obj.querySelector('span').textContent = view.text
      if (obj.querySelector('b').textContent !== left) obj.querySelector('b').textContent = left
    }
  }
  function progressText() {
    const done = missions.list.filter((m) => save.done[m.id]).length
    return (
      'Jobs done ' + done + ' of ' + missions.list.length + ' · ' + Save.money(save.cash) + '<br>' +
      missions.list.map((m) => (save.done[m.id] ? '✓ ' : '○ ') + m.title + (save.best[m.id] ? ' (' + save.best[m.id] + ' s)' : '')).join('<br>')
    )
  }
  let resetArmed = false
  $('#newgame').onclick = () => {
    if (!resetArmed) {
      resetArmed = true
      $('#newgame').textContent = 'Click again to wipe progress'
      return
    }
    resetArmed = false
    Object.assign(save, Save.fresh())
    persist()
    $('#newgame').textContent = 'New game'
    $('#progress').innerHTML = progressText()
  }

  // ---------- Input ----------
  const keys = new Set()
  let mode = 'explore',
    hood = false
  const typing = () => ['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement?.tagName)
  window.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return
    if (bigmap.open) {
      e.preventDefault()
      if (!e.repeat && ['KeyN', 'Escape'].includes(e.code)) toggleMap(false)
      if (e.key === '+' || e.key === '=') bigmap.zoomBy(1.25)
      if (e.key === '-') bigmap.zoomBy(0.8)
      return
    }
    if (!e.repeat && e.code === 'KeyN' && mode === 'play' && !typing()) {
      toggleMap(true)
      return
    }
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
      if (k === 'e') interact()
      if (k === 'q') kick()
      if (k === 'b') radioButton()
      if (k === 't') chat()
      if (k === 'j') toast('Voices: ' + talk.cycleMode() + (talk.mode === 'spoken' && !talk.hasSpeech ? ' (no speech voices here, so babble)' : ''), 2.2)
      if (e.code === 'Enter') talk.skip()
      if (k === 'r') reset()
      if (k === 'x') missions.abandon()
      if (k === 'p') togglePause()
      if (shopOpen) {
        if (e.code === 'Escape') $('#shop .close').click()
        else if ('12345'.includes(k)) buy(+k - 1)
        return
      }
      if (streetlife.menuOpen) {
        if (e.code === 'Escape') streetlife.close()
        else if ('123456'.includes(k)) streetlife.choose(+k - 1)
        return
      }
      if (e.code === 'Escape') setMode('explore')
      if (k === '1') arsenal.select('fists')
      if (k === '2' && !arsenal.select('pistol') && !arsenal.has('pistol')) toast('No pistol yet. Visit the gun shop (G on the map).', 2)
      if (k === '3' && !arsenal.select('smg') && !arsenal.has('smg')) toast('No SMG yet. Visit the gun shop (G on the map).', 2)
      if (e.code === 'Tab') {
        e.preventDefault()
        arsenal.cycle()
      }
      if (k === '?' || k === '/') $('#help').classList.toggle('open')
    } else {
      if (e.repeat) return
      if ('123456789'.includes(k)) go(+k - 1)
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
  const touch = { x: 0, y: 0, run: false, jump: false, block: false }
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
    tabs[i]?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
    const [a, b] = views[i].map((q) => new T.Vector3(...q))
    if (immediate) {
      cam.position.copy(a)
      controls.target.copy(b)
      controls.update()
    } else flight = { from: cam.position.clone(), target: controls.target.clone(), a, b, t: performance.now() }
  }
  tabs.forEach((el, i) => (el.onclick = () => go(i)))
  // The place strip scrolls with the mouse wheel too, and keeps the chosen place in sight.
  $('#views').addEventListener('wheel', (e) => {
    const el = $('#views')
    if (el.scrollWidth <= el.clientWidth || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return
    e.preventDefault()
    el.scrollLeft += e.deltaY
  }, { passive: false })
  const viewEdges = () => {
    const el = $('#views')
    el.classList.toggle('more-l', el.scrollLeft > 2)
    el.classList.toggle('more-r', el.scrollLeft + el.clientWidth < el.scrollWidth - 2)
  }
  $('#views').addEventListener('scroll', viewEdges, { passive: true })
  addEventListener('resize', viewEdges)
  setTimeout(viewEdges, 0)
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
    $('#progress').innerHTML = progressText()
    resetArmed = false
    $('#newgame').textContent = 'New game'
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
    if (J.boat) return out.set(J.boat.x, J.boat.y + 1.7, J.boat.z)
    if (J.car) {
      const p = J.car.body.position
      return out.set(p.x, p.y + 0.9, p.z)
    }
    out.set(jb.position.x, jb.position.y + 1.55, jb.position.z)
    // Over the shoulder while holding a gun, so the crosshair is not on Nico.
    if (arsenal.armed && mode === 'play') {
      const fx = controls.target.x - cam.position.x,
        fz = controls.target.z - cam.position.z,
        l = Math.hypot(fx, fz) || 1
      out.x += (-fz / l) * 0.7
      out.z += (fx / l) * 0.7
      out.y += 0.1
    }
    return out
  }
  function setMode(m) {
    if (m === mode) return
    mode = m
    resize()
    document.body.classList.remove('envopen')
    document.body.classList.toggle('playing', m === 'play')
    $('#play').setAttribute('aria-pressed', m === 'play')
    $('#play span').textContent = m === 'play' ? 'Explore' : J.car ? 'Resume drive' : 'Play as Nico'
    $('#play').title = m === 'play' ? 'Explore (Esc)' : 'Play (Enter)'
    keys.clear()
    if (m === 'play') {
      tour(false)
      active(-1)
      playLimits()
      headPos(focus)
      // Fly in behind Nico.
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
      if (c.burnt || c.hp <= 0 || c.state === 'racer' || c.state === 'retreat') continue
      if (c.state === 'police' && Math.hypot(c.body.velocity.x, c.body.velocity.z) > 2.5) continue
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
  function radioButton() {
    if (!J.car || J.car.bike) return toast('The radio works in cars.', 1.6)
    const s = radio.cycle()
    save.radio = radio.on ? radio.station : -1
    persist()
    toast(s ? 'Radio: ' + s.name + ' · ' + s.style : 'Radio off', 2)
  }
  function quickDrive() {
    if (missions.active) return toast('Finish the job first, or press X to give it up.', 2.4)
    if (wanted.stars) return toast('Lose the police first.', 2)
    if (J.down) return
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
    if (c.state === null || c.state === 'police') {
      const cop = c.state === 'police'
      if (cop) crime(1, 'copcar', 5)
      else if (policeNear(60)) crime(1, 'jack', 3)
      else if (npcs.list.some((n) => Math.hypot(n.x - jb.position.x, n.z - jb.position.z) < 25)) crime(0.5, 'jack', 3)
      // Take a car from the traffic: the driver jumps out and runs off.
      const b = c.body
      b.quaternion.vmult(new C.Vec3(0, 0, -1.6), v3)
      const path =
        c.type === 'net'
          ? life.pavement(b.position.x, b.position.z)
          : c.type === 'coast'
          ? npcs.paths[0]
          : npcs.paths.find((p) => p.type === 'row' && Math.abs(p.z - c.z) < 7) || npcs.paths[0]
      if (path) npcs.spawnDriver(b.position.x + v3.x, b.position.z + v3.z, path)
      if (cop) {
        c.state = 'stolen'
        c.since = clock
      } else toDynamic(c, 'stolen')
      toast(cop ? '“Officer down! He took the patrol car!”' : '“Hey! That’s my car!”', 2.2)
    }
    J.car = c
    takeFromGarage(c)
    if (!c.bike && radio.on) toast('Radio: ' + RADIO[radio.station].name + ' · B to change station', 2)
    audio.door()
    resize()
    c.state = c.state === 'parked' ? 'driven' : c.state
    world.removeBody(jb)
    hero.root.visible = false
    if (c.bike) {
      // Nico sits on the bike, in plain view.
      const k = BIKES[c.bike]
      hero.root.visible = true
      hero.shadow.visible = false
      c.obj.userData.bike.lean.add(hero.root)
      hero.root.position.set(k.seat[0], k.seat[1] - 0.92, 0)
      hero.root.rotation.set(0, PI / 2, 0)
    }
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
    hero.root.visible = true
    if (c.bike) {
      scene.add(hero.root)
      hero.body.rotation.z = 0
      hero.shadow.visible = true
    }
    J.yaw = Math.atan2(v3.x, v3.z)
    hero.root.rotation.set(0, J.yaw, 0)
    J.car = null
    audio.door()
    resize()
    hood = false
    $('#camera').setAttribute('aria-pressed', 'false')
    if (c.state === 'driven') c.state = 'parked'
    playLimits()
    if (speed > 8) toast('Nico bails out!', 1.6)
  }
  // ---------- v15: boats (boats.js) ----------
  // The sea: south of the beach in town, and all of the bay east of the boardwalk, minus the piers.
  const seaAt = (x, z) => {
    if (x < -262 || x > 1000 || z > 630) return false
    if (x <= 241 && !(x > 60 && z > 200)) return z > phys.sandEdge(x) + 1.5
    // v21: round the islands and along the hills, but not onto them or into the feet of the bridges.
    if (z < -840 || (z < -330 && x < 300)) return false
    if (ctx.sea.depthAt(x, z) < 1 || east.pierAt(x, z)) return false
    if (x < 281 && z > -190 && z < -176) return false // the bathing pier
    if (x > 271.5 && x < 280.5 && z > -202 && z < -164) return false // its T-head
    return true
  }
  const boats = createBoats({ scene, seaAt, sea: ctx.sea })
  const boatSeat = new T.Vector3()
  function enterBoat(b) {
    if (missions.view()?.noBoats) return
    J.boat = b
    world.removeBody(jb)
    jb.velocity.setZero()
    J.inWater = false
    hero.shadow.visible = false
    streetlife.close()
    audio.door()
    toast(BOATS[b.kind].name + '. W/S throttle, A/D steer. E to get off at a dock or the shore.', 3.6)
  }
  function exitBoat() {
    const b = J.boat
    J.boat = null
    const k = BOATS[b.kind]
    // At a dock, step onto it; by a shore, wade out; otherwise into the water beside the boat.
    const atDock = Math.hypot(b.x - b.dock.x, b.z - b.dock.z) < 9
    let x = b.x + Math.cos(b.yaw) * (k.beam / 2 + 1.1),
      z = b.z - Math.sin(b.yaw) * (k.beam / 2 + 1.1),
      y = -1
    if (atDock) {
      ;[x, z] = b.dock.board
      y = (phys.groundBelow(x, 3, z, 5, G.GROUND) ?? 0.2) + 0.1
      b.speed = 0
    } else {
      // Look beside the boat, then ahead of the bow, for dry ground within a few strides.
      const fx = Math.sin(b.yaw),
        fz = Math.cos(b.yaw),
        sx = Math.cos(b.yaw),
        sz = -Math.sin(b.yaw)
      const tries = []
      for (const side of [1, -1]) tries.push([sx * side * (k.beam / 2 + 1.4), sz * side * (k.beam / 2 + 1.4)])
      for (let d = k.len / 2 + 1; d <= k.len / 2 + 8; d += 1.5) tries.push([fx * d, fz * d])
      for (const side of [1, -1]) for (const d of [3, 5, 7]) tries.push([sx * side * d, sz * side * d])
      for (const [ox, oz] of tries) {
        const tx = b.x + ox,
          tz = b.z + oz
        const gy = phys.groundBelow(tx, 3, tz, 5, tx > 246 || (tx > 140 && tz > 200) ? G.GROUND | G.STATIC : G.GROUND)
        if (gy !== null && gy > -0.5) {
          x = tx
          z = tz
          y = gy + 0.1
          break
        }
      }
    }
    jb.position.set(x, y, z)
    jb.velocity.set(0, 0, 0)
    world.addBody(jb)
    J.yaw = b.yaw
    hero.root.rotation.set(0, J.yaw, 0)
    hero.body.rotation.z = 0
    audio.door()
  }
  function boatTick(dt) {
    const b = J.boat
    const [ax, ay] = playing() ? axis() : [0, 0]
    const hit = boats.step(b, { throttle: ay, steer: ax }, dt)
    if (hit > 7) {
      fx.bump(Math.min(0.8, hit / 20))
      if (hit > 12) hurt(Math.min(20, (hit - 10) * 2))
      toast('Bump!', 0.8)
    }
    jb.position.set(b.x, b.y + 0.2, b.z)
    J.yaw = b.yaw
    J.speed = Math.abs(b.speed)
  }
  function boatPose(dt) {
    const b = J.boat,
      k = BOATS[b.kind]
    boatSeat.set(0, 0.42, -k.len * 0.18 + 0.1).applyEuler(b.mesh.rotation).add(b.mesh.position)
    hero.root.position.copy(boatSeat)
    hero.root.rotation.set(-b.pitch, b.yaw, b.roll, 'YXZ')
    pose(hero, 'chair', dt)
    // Hands on the wheel (speedboat) or the tiller (skiff).
    hero.arms[0].rotation.x = hero.arms[1].rotation.x = -1.2
  }
  function throwRider(c, v) {
    const bv = c.body.velocity.clone()
    exitCar()
    jb.position.y = c.body.position.y + 0.9
    jb.velocity.set(bv.x * 0.85, 3.2 + v * 0.18, bv.z * 0.85)
    J.minVy = 0
    hurt(Math.min(30, 6 + v * 1.2))
    fx.bump(0.9)
    toast('Nico is thrown off the ' + (c.bike === 'cycle' ? 'bicycle' : 'bike') + '!', 2)
  }
  // Q: with fists out, a fighting kick (streetlife.js); with a gun out, the old shove kick.
  function kick() {
    if (J.car || J.boat || J.kick > 0) return
    if (!arsenal.armed && streetlife.swing('kick')) return
    J.kick = 0.35
    audio.kick()
    kickThings()
  }
  // Kick whatever is in front: balls, bins and cones fly, cars get a dent.
  function kickThings() {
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
    if (J.ski) return restartRun()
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
      if (wanted.stars) return toast('Not while the police are after you.', 2)
      jb.position.copy(spawn)
      jb.velocity.setZero()
      toast('Nico is back on the promenade.', 1.6)
    }
  }

  // ---------- Fixed-step controllers ----------
  world.addEventListener('preStep', () => {
    const dt = world.dt
    // Traffic moves along its lanes.
    for (let c of traffic) {
      if (c.state) continue
      if (c.type === 'net') {
        life.step(c, dt)
        continue
      }
      const b = c.body,
        [x0, z0] = lanePose(c, c.u)
      c.u += c.s * c.speed * dt * (c.type === 'coast' ? Math.cos(tangent(x0)) : 1)
      const [x1, z1, yaw] = lanePose(c, c.u)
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
    else if (J.ski) skiTick(dt)
    else if (J.boat) boatTick(dt)
    else walkHero(dt)
    // Bikes stay upright: keep only their heading.
    for (const c of cars) {
      if (!c.bike || c.body.sleepState === C.Body.SLEEPING) continue
      const b = c.body
      b.quaternion.vmult(fwd.set(1, 0, 0), fwd)
      const heading = Math.atan2(-fwd.z, fwd.x)
      b.quaternion.setFromAxisAngle(Yc, heading)
      if (east.inEast(b.position.x, b.position.z) && east.groundAt(b.position.x, b.position.z, b.position.y, slopeAt) > b.position.y - 1.2) {
        // Nose up or down with the road.
        const rise = -(slopeAt.nx * Math.cos(heading) - slopeAt.nz * Math.sin(heading)) / slopeAt.ny
        c.nose = (c.nose || 0) + (Math.atan(rise) - (c.nose || 0)) * Math.min(1, dt * 12)
        noseQ.setFromAxisAngle(Zc, c.nose)
        b.quaternion.mult(noseQ, b.quaternion)
      } else c.nose = 0
      b.angularVelocity.x = b.angularVelocity.z = 0
    }
    const me = J.car ? J.car.body.position : jb.position
    police.step(dt, me, !!J.car)
    if (race) race.step(dt, missions.view()?.race?.cp ?? 0)
    for (const r of runners) r.step(dt, me, true)
    // Cars nobody is driving have their handbrake on.
    for (let c of cars) {
      const b = c.body
      if (!c.state || c === J.car || b.sleepState === C.Body.SLEEPING) continue
      if (c.state === 'police' || c.state === 'retreat' || c.state === 'racer' || c.state === 'runner') continue
      b.quaternion.vmult(upv.set(0, 1, 0), upv)
      const onHill = east.inEast(b.position.x, b.position.z)
      if (upv.y < 0.6 || (b.position.y > 1.6 && !(onHill && b.position.y - east.groundAt(b.position.x, b.position.z, b.position.y) < 1.1))) continue
      b.quaternion.vmult(fwd.set(1, 0, 0), fwd)
      b.quaternion.vmult(side.set(0, 0, 1), side)
      const vf = b.velocity.dot(fwd),
        vs = b.velocity.dot(side),
        // On a slope the brake has to hold the car, not only slow it down.
        slow = onHill && b.velocity.lengthSquared() < 2,
        kf = Math.min(1, (slow ? 40 : 2.2) * dt),
        ks = Math.min(1, (slow ? 40 : 7) * dt)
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

  function walkHero(dt) {
    const p = jb.position,
      v = jb.velocity
    const gy = phys.groundBelow(p.x, p.y + 0.4, p.z, 0.62, G.GROUND | G.STATIC | G.PROP | G.CAR | G.TRAFFIC)
    J.grounded = gy !== null && gy > p.y - 0.16 && v.y < 2.5
    if (gy !== null) J.groundY = gy
    J.inWater = p.y < -0.62 && !J.grounded
    // Fall damage on landing.
    if (!J.grounded && !J.inWater) J.minVy = Math.min(J.minVy || 0, v.y)
    else {
      if (J.grounded && J.minVy < -11) fallHurt = HP.fallDamage(J.minVy)
      J.minVy = 0
    }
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
    // v19: a natural walk, and a real sprint on Shift (it takes a moment to wind up).
    const top = (J.inWater ? 1.7 : run ? 9.2 : 2.1) * streetlife.slow
    const speeding = run && Math.hypot(v.x, v.z) > 3
    const acc = J.grounded || J.inWater ? (speeding ? 9 : 16) : 3.5
    v.x += clamp(mx * top - v.x, -acc * dt, acc * dt)
    v.z += clamp(mz * top - v.z, -acc * dt, acc * dt)
    if (ml > 0.1) J.yaw = Math.atan2(mx, mz)
    if ((held('Space') || touch.jump) && J.grounded && playing()) {
      v.y = 6.6
      J.grounded = false
      touch.jump = false
    }
    if (J.inWater && p.x < 246 && p.z < phys.sandEdge(clamp(p.x, -260, 240)) + 0.9 && ml > 0.1) v.y = Math.max(v.y, 3.4)
    // Lakes: climb out onto a shore or a jetty ahead.
    // v21: the quays of the islands have ladders, so the same goes for them.
    const overEast = p.x > 246 || (p.x > 140 && p.z > 200)
    if (J.inWater && (p.x < -262 || overEast) && ml > 0.1) {
      if (overEast) climbQuay(p, v, mx, mz)
      else {
        const top = phys.groundBelow(p.x + mx * 1.1, 1.6, p.z + mz * 1.1, 4, G.GROUND)
        if (top !== null && top > -0.5) {
          p.set(p.x + mx * 0.9, top + 0.08, p.z + mz * 0.9)
          v.set(mx, 0.5, mz)
        }
      }
    }
    if (J.inWater) {
      // Tread water with the head above the surface; the open sea pushes back to the beach.
      v.y += ((-1.05 - p.y) * 9 - v.y * 2.5) * dt
      const shoreline = phys.sandEdge(clamp(p.x, -260, 240))
      if (p.z > shoreline + 45 && p.x > -262 && p.x < 130) v.z -= 6 * dt
      // v21: the far side of the east.
      if (p.x >= 130 && p.z > 560) v.z -= 6 * dt
      if (p.x > 1000) v.x -= 6 * dt
      if (p.x > 94 && p.z < -840) v.z += 6 * dt
    }
    if (J.grounded && v.y < 0) v.y = Math.max(v.y, -1)
  }
  // Up a ladder at the quay: the first spot ahead that is dry, and clear of the railing.
  function climbQuay(p, v, mx, mz) {
    const top = (d) => phys.groundBelow(p.x + mx * d, 4.4, p.z + mz * d, 6, G.GROUND | G.STATIC) ?? -9
    for (const d of [1, 1.6, 2.2]) {
      const y = top(d)
      if (y < -0.5 || y > 2.6 || top(d - 0.4) > y + 0.5 || top(d + 0.4) > y + 0.5) continue
      p.set(p.x + mx * d, y + 0.08, p.z + mz * d)
      v.set(mx, 0.5, mz)
      return
    }
  }
  const playing = () => mode === 'play' && !flight && !J.down

  function driveCar(c, dt) {
    const [ax, ay] = playing() ? axis() : [0, 0]
    const r = drive(
      c.body,
      {
        throttle: ay > 0 ? 1 : ay < 0 ? -1 : 0,
        steer: ax,
        hand: (held('Space') && playing()) || frozen,
        boost: run(),
        power: c.power,
        limit: c.limit,
        accel: c.accel,
      },
      dt,
      phys,
    )
    c.vf = r.vf
    c.steerAx = ax
    if (frozen) {
      c.body.velocity.x = c.body.velocity.z = 0
      c.body.angularVelocity.y = 0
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
    if (!J.car) obstacles.push([jb.position.x, jb.position.z, 3.6, 1.5, jb.position.y])
    for (let c of cars) if (c.state) obstacles.push([c.body.position.x, c.body.position.z, 6.2, 2.1, c.body.position.y - 0.5])
    for (let n of npcs.list)
      obstacles.push([n.body ? n.body.position.x : n.x, n.body ? n.body.position.z : n.z, 4, 1.4, n.y])
    life.brains(dt, obstacles)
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
    if (!paused) for (let k = 0; k < (window.harbor?.turbo || 1); k++) simulate(dt)
    function simulate(dt) {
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
      gameTick(dt)
      if (J.car && J.car.body.position.y < -2.2) {
        toast('The car sank. Nico swims for the shore.', 2.4)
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
        hero: {
          x: jb.position.x,
          z: jb.position.z,
          onFoot: !J.car,
          speed: Math.hypot(jb.velocity.x, jb.velocity.z),
        },
        hazards,
        camDist2: (x, z) => (x - cam.position.x) ** 2 + (z - cam.position.z) ** 2,
      })
    }
    // Bikes: wheels turn and the bike leans into corners.
    for (const c of cars) {
      if (!c.bike) continue
      const b = c.body
      if (b.sleepState === C.Body.SLEEPING && c !== J.car) continue
      if (Math.hypot(b.position.x - cam.position.x, b.position.z - cam.position.z) > 150) continue
      b.quaternion.vmult(fwd.set(1, 0, 0), fwd)
      const u = animateBike(c.obj, paused ? 0 : dt, b.velocity.x * fwd.x + b.velocity.z * fwd.z, b.angularVelocity.y)
      if (c === J.car) {
        pose(hero, c.bike, dt, { crank: u.spin * 0.45 })
        // Shooting from the bike: one arm points the gun out to the side.
        if (arsenal.armed && (aimT > 0 || mouseFire || held('KeyF'))) {
          const s = J.driveBy?.s || 1
          if (s > 0) hero.arms[0].rotation.set(0, 0, -Math.PI / 2)
          else hero.arms[0].rotation.set(-Math.PI / 2, 0, 0.5)
        }
      }
    }
    // Nico
    boats.update(paused ? 0 : dt, J.boat, J.car ? J.car.body.position : jb.position)
    ctx.sea?.update(cam, paused ? 0 : dt, boats.list)
    ctx.savanna?.update(cam)
    ctx.savanna?.lighthouse?.update(dt, env.state.lights)
    ctx.wildlife?.update(paused ? 0 : dt, cam, J.car ? J.car.body.position : jb.position)
    if (J.ski) skiPose(dt)
    else if (J.boat) boatPose(dt)
    else if (!J.car) {
      hero.root.position.set(jb.position.x, jb.position.y, jb.position.z)
      const sp = Math.hypot(jb.velocity.x, jb.velocity.z)
      J.speed = sp
      let d = J.yaw - hero.root.rotation.y
      d = Math.atan2(Math.sin(d), Math.cos(d))
      hero.root.rotation.y += d * Math.min(1, dt * 12)
      J.kick = Math.max(0, J.kick - dt)
      if (J.down) {
        hero.root.rotation.x += (-1.45 - hero.root.rotation.x) * Math.min(1, dt * 6)
        hero.root.position.y += 0.25
      } else hero.root.rotation.x = 0
      if (J.dancing && (sp > 0.6 || !inside)) J.dancing = 0
      unposeFight(hero)
      if (J.dancing) danceTick()
      else
        animate(hero, paused ? 0 : dt, J.down ? 0 : sp, {
          air: !J.grounded && !J.inWater && jb.velocity.y > -6 && Math.abs(jb.position.y - J.groundY) > 0.35,
          swim: J.inWater,
          kick: J.kick > 0 ? 1 - J.kick / 0.35 : 0,
        })
      if (arsenal.armed && !J.down && (aimT > 0 || mouseFire || held('KeyF'))) {
        hero.arms[0].rotation.x = -PI / 2
        hero.arms[0].rotation.z = 0
        hero.arms[1].rotation.x = -1.35
        hero.arms[1].rotation.z = -0.45
        // Face where the camera looks.
        J.yaw = Math.atan2(controls.target.x - cam.position.x, controls.target.z - cam.position.z)
        hero.root.rotation.y = J.yaw
      }
      if (!arsenal.armed && !J.down && !J.inWater) poseFight(hero, streetlife.fighter)
      hero.shadow.position.y = J.groundY - jb.position.y + 0.04
      hero.shadow.visible = !J.inWater && jb.position.y - J.groundY < 4
    }

    snowTick()
    slopes.update(paused ? 0 : dt, Math.hypot(cam.position.x - LIFT.bottom[0], cam.position.z - (LIFT.bottom[1] + LIFT.top[1]) / 2) < 420)
    followSun()
    env.update(dt, !paused)
    graphics.see(dt, scene.fog, mode === 'explore' || (flight && !flight.play), cam.position.y)
    // Indoors: soft, even light whatever the hour, and no sun through the roof.
    if (inside) {
      ctx.sun.intensity *= 0.2
      ctx.hemi.intensity = 1.15
      ctx.hemi.color.set(0xfff1dc)
      ctx.hemi.groundColor.set(0x8a7a66)
    }
    if (lastHour !== null) checkPayday(lastHour)
    lastHour = env.state.hour
    const lights = env.state.lights
    const atPlayer = J.car?.body.position || jb.position
    ctx.river?.update(paused ? 0 : dt, { tint: ctx.water.material.uniforms.uTint.value, lights, camPos: cam.position })
    radio.tick(mode === 'play' && !paused && !J.down && !!J.car && !J.car.bike && inside?.id !== 'club')
    talkTick(dt)
    pineDetail(cam.position, graphics.cfg.pines, sight.far)
    if (!inside)
      wheels.tick(cars, cam, paused ? 0 : dt, (c) => {
        if (c !== J.car) return 0
        c.wheelSteer = (c.wheelSteer || 0) + ((c.steerAx || 0) * 0.45 - (c.wheelSteer || 0)) * Math.min(1, dt * 10)
        return c.wheelSteer
      })
    if (inside?.tick) inside.tick(paused ? 0 : dt)
    {
      // Lowtide: loud inside, a thump through the wall outside while it is open.
      const open = clubOpen(env.state.hour)
      const dClub = Math.hypot(atPlayer.x - CLUB_DOOR.x, atPlayer.z - CLUB_DOOR.z)
      const inClub = inside?.id === 'club'
      const near = !inside && open && dClub < 45 && mode === 'play'
      clubRadio.tick(!paused && (inClub || near), inClub ? 0.6 : 0.5 * (1 - dClub / 45), inClub ? 6000 : 320)
    }
    nightlife.update(paused ? 0 : dt, { lights, hour: env.state.hour, camPos: cam.position })
    // A boat uses the engine sound: revs from its speed, no tyre slip.
    const boatCar = J.boat && {
      vf: J.boat.speed * 1.6,
      body: { velocity: { x: Math.sin(J.boat.yaw) * J.boat.speed * 1.6, z: Math.cos(J.boat.yaw) * J.boat.speed * 1.6 } },
    }
    audio.tick(
      dt,
      boatCar ? { ...J, car: boatCar } : J,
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
      const skier = J.ski?.S && J.ski.phase === 'ski' ? J.ski.S : null
      if (skier && clock - lastTouch > 1.4) {
        // Follow behind the skier.
        const sp = Math.hypot(skier.vx, skier.vz)
        if (sp > 1.5) {
          const want = Math.atan2(-skier.vx, -skier.vz),
            cur = Math.atan2(camOff.x, camOff.z)
          let dd = want - cur
          dd = Math.atan2(Math.sin(dd), Math.cos(dd))
          camOff.applyAxisAngle(tmpV.set(0, 1, 0), dd * Math.min(1, dt * 2.6))
        }
      }
      if (J.boat && clock - lastTouch > 1.4 && Math.abs(J.boat.speed) > 2) {
        const want = Math.atan2(-Math.sin(J.boat.yaw) * Math.sign(J.boat.speed), -Math.cos(J.boat.yaw) * Math.sign(J.boat.speed)),
          cur = Math.atan2(camOff.x, camOff.z)
        let dd = want - cur
        dd = Math.atan2(Math.sin(dd), Math.cos(dd))
        camOff.applyAxisAngle(tmpV.set(0, 1, 0), dd * Math.min(1, dt * 2.2))
      }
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
    // Keep the camera on Nico's side of walls: pull it in front of the first building it would pass through.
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

    // Car lights: on at night, and in rain or fog by day.
    const carLit = Math.max(
      env.state.lights,
      (env.weather.wet || 0) * 0.85,
      clamp(((env.weather.fog || 0) - 0.003) / 0.004, 0, 1) * 0.8,
    )
    heads.visible = tails.visible = beams.visible = carLit > 0.02
    if (carLit > 0.02) {
      const hp = heads.geometry.attributes.position,
        tp = tails.geometry.attributes.position
      let i = 0
      for (let c of lightCars) {
        if (i >= LIGHT_CAP * 2) break
        const o = c.obj,
          on =
            !c.burnt &&
            !c.bike &&
            o.position.distanceToSquared(cam.position) < sight.far * sight.far &&
            (c.state === null ||
              c === J.car ||
              c.state === 'police' ||
              c.state === 'racer' ||
              (c.state === 'wreck' && clock - c.since < 6))
        o.updateMatrixWorld()
        const kd = KINDS[kindOf(o)]
        for (let s of [-1, 1]) {
          if (on) {
            tmpV.set(kd.head[0], kd.head[1], s * kd.head[2]).applyMatrix4(o.matrixWorld)
            hp.setXYZ(i, tmpV.x, tmpV.y, tmpV.z)
            tmpV.set(kd.tail[0], kd.tail[1], s * kd.tail[2]).applyMatrix4(o.matrixWorld)
            tp.setXYZ(i, tmpV.x, tmpV.y, tmpV.z)
          } else {
            hp.setXYZ(i, 0, -50, 0)
            tp.setXYZ(i, 0, -50, 0)
          }
          i++
        }
      }
      for (; i < Math.min(LIGHT_CAP * 2, lastLights); i++) {
        hp.setXYZ(i, 0, -50, 0)
        tp.setXYZ(i, 0, -50, 0)
      }
      lastLights = Math.min(LIGHT_CAP, lightCars.length) * 2
      hp.needsUpdate = tp.needsUpdate = true
      heads.material.opacity = carLit
      tails.material.opacity = carLit
      let k = 0
      beams.count = Math.min(LIGHT_CAP, lightCars.length)
      for (let c of lightCars) {
        if (k >= LIGHT_CAP) break
        const on = !c.burnt && !c.bike && (c.state === null || c === J.car || c.state === 'police' || c.state === 'racer')
        if (on) {
          beams.setMatrixAt(k, m4.multiplyMatrices(c.obj.matrixWorld, beamLocal))
        } else beams.setMatrixAt(k, m4.makeScale(0, 0, 0))
        k++
      }
      beams.instanceMatrix.needsUpdate = true
      beamMat.opacity = carLit * 0.42 * Math.max(lights, 0.4)
    }
    if (J.car) {
      const o = J.car.obj
      spot.position.set(2.3, 0.8, 0).applyMatrix4(o.matrixWorld)
      spotTarget.position.set(18, -0.6, 0).applyMatrix4(o.matrixWorld)
      spot.intensity = Math.max(lights, carLit * 0.45) * 55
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
    $('#speedo').classList.toggle('on', (!!J.car || !!J.boat) && mode === 'play')
    if (J.boat) $('#kmh').textContent = String(Math.round(Math.abs(J.boat.speed) * 3.6)).padStart(2, '0')
    if (J.car) $('#kmh').textContent = String(Math.round(Math.abs(J.car.vf || 0) * 3.6)).padStart(2, '0')
    let prompt = ''
    if (mode === 'play' && !flight) {
      if (J.car) {
        const up = new C.Vec3()
        J.car.body.quaternion.vmult(new C.Vec3(0, 1, 0), up)
        prompt = up.y < 0.4 ? 'Upside down. Press R to flip the car' : J.car.hp <= 0 ? 'The car is on fire! Press E to get out' : rallyPrompt()
      } else if (J.ski) prompt = skiPrompt()
      else if (J.boat) prompt = Math.hypot(J.boat.x - J.boat.dock.x, J.boat.z - J.boat.dock.z) < 9 ? 'E to get off at the dock' : ''
      else if (J.inWater && boats.near(jb.position.x, jb.position.z)) prompt = 'E to climb into the boat'
      else if (J.inWater) prompt = east.inEast(jb.position.x, jb.position.z) ? 'Swimming. Head for the shore' : 'Swimming. Head back to the beach'
      else {
        prompt = propertyPrompt()
        const c = !prompt && !inside && nearestCar()
        if (c) prompt = c.bike ? 'E to ride the ' + BIKES[c.bike].name + (c.garage ? ' (yours)' : '') : c.state === null ? 'E to take this car' : c.garage ? 'E to take your car' : 'E to drive'
        if (!prompt && nearLift()) prompt = 'E to ride the chairlift up ' + PEAK
        if (!prompt && nearZip()) prompt = 'E to ride the zipline across Northwood'
        if (!prompt && !inside) {
          const b = boats.near(jb.position.x, jb.position.z)
          if (b) prompt = 'E to take the ' + BOATS[b.kind].name
        }
        if (!prompt) prompt = turfPrompt()
      }
      if (J.car && !prompt) prompt = propertyPrompt()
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
    // Name tag over Nico while exploring.
    if (mode === 'explore' && !J.car) {
      tmpV.set(jb.position.x, jb.position.y + 2.25, jb.position.z).project(cam)
      const vis =
        tmpV.z < 1 &&
        Math.abs(tmpV.x) < 1 &&
        Math.abs(tmpV.y) < 1 &&
        cam.position.distanceTo(hero.root.position) < 220
      label.style.display = vis ? 'block' : 'none'
      if (vis)
        label.style.transform = `translate(${((tmpV.x + 1) / 2) * innerWidth}px, ${((1 - tmpV.y) / 2) * innerHeight}px) translate(-50%, -100%)`
    } else label.style.display = 'none'

    const inSeat = mode === 'play' && J.car && hood && !flight
    let saved
    if (inSeat) {
      saved = [cam.position.clone(), cam.quaternion.clone()]
      const car = J.car.obj
      const bk = !!J.car.bike
      cam.position.copy(car.localToWorld(new T.Vector3(bk ? 0.15 : 1.21, bk ? 1.72 : 1.22, 0)))
      cam.lookAt(car.localToWorld(new T.Vector3(16, bk ? 1.4 : 1.48, 0)))
    }
    markersAndBlips()
    hudTick(paused ? 0 : dt)
    if (insideDoor) mapPos.set(insideDoor.x, 0, insideDoor.z)
    panel.draw(mode, J, env, insideDoor ? mapPos : atPlayer, cam, cars, clock, paused, blips)
    mapTick()
    // The view opens up a little with speed in the chase view. More than this looks stretched.
    const kmh = mode === 'play' && J.car ? Math.abs(J.car.vf || 0) : 0
    const fov = baseFov + (J.car && !inSeat ? Math.min(3, Math.max(0, kmh - 8) * 0.09) : 0)
    if (Math.abs(cam.fov - fov) > 0.01) {
      cam.fov += (fov - cam.fov) * Math.min(1, dt * 3)
      cam.updateProjectionMatrix()
    }
    const hour = env.state.hour
    audio.listen(cam)
    // Reflections on the wet road: street lamps when lit, and every car's head and tail lights.
    const wetness = env.weather.wet || 0
    let gn = 0
    if (wetness > 0.01) {
      const put = (x, y, z, k, r, g, b) => {
        if (gn * 7 >= glints.length) return
        glints.set([x, y, z, k, r, g, b], gn * 7)
        gn++
      }
      if (lights > 0.02) for (const [, , hx, hz] of ctx.lampHeads) put(hx, 5.38, hz, lights * 0.55, 1, 0.74, 0.45)
      if (heads.visible) {
        const hp = heads.geometry.attributes.position,
          tp = tails.geometry.attributes.position
        for (let i = 0; i < lastLights; i++) {
          if (hp.getY(i) < -40) continue
          put(hp.getX(i), hp.getY(i), hp.getZ(i), carLit * 0.6, 1, 0.93, 0.8)
          put(tp.getX(i), tp.getY(i), tp.getZ(i), carLit * 0.55, 1, 0.12, 0.06)
        }
      }
    }
    wet.update(wetness, scene.fog ? scene.fog.color : skyFallback, cam, glints, gn)
    cityClock += paused ? 0 : dt
    areas.weather(wetness, scene.fog ? scene.fog.color : skyFallback)
    if (!inside && mode === 'play') life.update(paused ? 0 : dt, atPlayer, cityClock)
    if (!inside) areas.update(paused ? 0 : dt, cam.position.x, cam.position.z, cityClock)
    wind.value.x += paused ? 0 : dt
    birds.update(paused ? 0 : dt, env)
    wind.value.y += ((env.weather.wind || 0.6) * 0.65 - wind.value.y) * Math.min(1, dt)
    {
      const su = env.sky.material.uniforms
      reflGround.copy(ctx.hemi.groundColor).multiplyScalar(0.22 * ctx.hemi.intensity)
      reflections.update(dt, su.top.value, su.horizon.value, reflGround, env.sunDir, su.sunColor.value)
    }
    viewGap.value = mode === 'play' && !inSeat && !flight ? cam.position.distanceTo(controls.target) : 0
    streaming.update(dt)
    farCars.update(cars, cam, graphics.cfg.carNear, sight.far, kindOf, J.car)
    figures.sync(cam, paused ? 0 : dt, graphics.cfg)
    // Auto graphics may change the resolution here, which clears the canvas, so this must come
    // before the frame is drawn. After it, every change showed one black frame.
    graphics.tick(dt, renderer.info)
    renderer.info.reset()
    // Where the sun is on screen, and how strongly it shines through (for sun shafts).
    tmpV.copy(env.sunDir).multiplyScalar(1500).add(cam.position).project(cam)
    const sunOn =
      tmpV.z < 1 && Math.abs(tmpV.x) < 1.6 && Math.abs(tmpV.y) < 1.6 && env.sunDir.y > -0.02
        ? (1 - env.state.night) * (1 - (env.weather.cloud || 0) * 0.9) * (1 - Math.min(1, (env.weather.fog || 0) * 90))
        : 0
    fx.render(dt, {
      sun: { x: tmpV.x * 0.5 + 0.5, y: tmpV.y * 0.5 + 0.5, k: sunOn * 0.8, color: env.sky.material.uniforms.sunColor.value },
      play: mode === 'play' && !paused,
      night: env.state.night,
      wet: env.weather.wet || 0,
      warm: Math.max(0, 1 - Math.abs(hour - 18.4) / 1.6, 1 - Math.abs(hour - 6.2) / 1.4) * (1 - (env.weather.cloud || 0) * 0.7),
    })
    meterTick(dt)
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
  // v14: graphics presets. Auto picks one for this device and trades resolution for frame rate.
  const quality = $('#quality')
  quality.value = graphics.mode
  quality.onchange = (e) => {
    graphics.choose(e.target.value)
    e.target.blur()
  }
  const distance = $('#viewdist')
  distance.value = graphics.view
  distance.onchange = (e) => {
    graphics.chooseView(e.target.value)
    e.target.blur()
  }
  const ORDER = ['auto', 'high', 'balanced', 'phone']
  function toggleQuality() {
    graphics.choose(ORDER[(ORDER.indexOf(graphics.mode) + 1) % ORDER.length])
    quality.value = graphics.mode
    toast('Graphics: ' + (graphics.mode === 'auto' ? 'Auto (' + PRESETS[graphics.name].label + ')' : PRESETS[graphics.mode].label))
  }
  // Frame meter: frames per second, draw calls and triangles, top left. Saved between visits.
  const meterBox = $('#fps'),
    meterCheck = $('#showfps')
  let meterOn = false,
    meterT = 0
  try {
    meterOn = localStorage.getItem('harbor.fps') === '1'
  } catch {}
  function showMeter(on) {
    meterOn = on
    meterBox.hidden = !on
    meterCheck.checked = on
    try {
      localStorage.setItem('harbor.fps', on ? '1' : '0')
    } catch {}
  }
  meterCheck.onchange = (e) => {
    showMeter(e.target.checked)
    e.target.blur()
  }
  showMeter(meterOn)
  function meterTick(dt) {
    if (!meterOn || (meterT -= dt) > 0) return
    meterT = 0.5
    const m = graphics.meter,
      st = streaming.stats
    meterBox.textContent =
      Math.round(m.fps) + ' fps · ' + m.ms.toFixed(1) + ' ms\n' +
      m.calls + ' draws · ' + Math.round(m.tris / 1000) + 'k tris\n' +
      PRESETS[graphics.name].label + (graphics.mode === 'auto' ? ' (auto)' : '') + ' · ' + Math.round(graphics.pixelRatio() * 100) / 100 + 'x\n' +
      'cells ' + st.drawnCells + '/' + st.cells + ' · far ' + Math.round(sight.far) + ' m'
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
  $('#tfire').onpointerdown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    touch.fire = true
  }
  $('#tfire').onpointerup = $('#tfire').onpointercancel = () => (touch.fire = false)
  $('#tgun').onclick = () => arsenal.cycle()
  $('#tblock').onpointerdown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    touch.block = true
  }
  $('#tblock').onpointerup = $('#tblock').onpointercancel = () => (touch.block = false)
  $('#ttalk').onclick = () => chat()
  $('#tcar').onclick = () => interact()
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
            ? 54
            : 55
        : Math.min(76, Math.max(39, (2 * Math.atan(0.467 / aspect) * 180) / PI))
    baseFov = cam.fov
    cam.updateProjectionMatrix()
    renderer.setPixelRatio(graphics.pixelRatio())
    renderer.setSize(innerWidth, innerHeight)
    fx.resize()
  }
  window.addEventListener('resize', resize)
  resize()
  go(0, true)
  env.update(0, false)
  renderer.shadowMap.needsUpdate = true
  let before = performance.now()
  // Expose a small handle for testing in the browser console.
  graphics.apply()
  window.harbor = {
    areas,
    life,
    east,
    figures,
    renderer,
    graphics,
    sight,
    streaming,
    hero,
    farCars,
    audio,
    fx,
    poles,
    quickDrive,
    scenery: ctx.scenery,
    woods: ctx.woods,
    northwood: ctx.northwood,
    savanna: ctx.savanna,
    wildlife: ctx.wildlife,
    sea: ctx.sea,
    doors: ctx.doors,
    wet,
    toggleCar,
    interact,
    rooms,
    property: Prop,
    get inside() {
      return inside
    },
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
    health,
    wanted,
    arsenal,
    actors,
    runners,
    fire,
    police,
    missions,
    save,
    spawnCar,
    spawnBike,
    spawnVehicle,
    slopes,
    peak: { nearest: pisteNearest, along: pisteAlong },
    heli,
    radio,
    streetlife,
    boats,
    enterBoat,
    exitBoat,
    get waypoint() {
      return waypoint
    },
    createRadio,
    clubRadio,
    fog,
    bigmap,
    toggleMap,
    nightlife,
    places: placesList,
    talk,
    chat,
    get war() {
      return war
    },
    get lookouts() {
      return lookouts
    },
    startLift,
    startZip,
    beginRun,
    get ski() {
      return J.ski
    },
    explodeCar,
    effects,
    roads,
    get race() {
      return race
    },
    get clock() {
      return clock
    },
  }
  // Start once the shaders are ready, and after 20 seconds in any case.
  markGlows(scene)
  Promise.race([fx.compile(), new Promise((done) => setTimeout(done, 20000))])
    .catch((e) => console.warn(e))
    .then(() => {
      $('#msg').remove()
      before = performance.now()
      requestAnimationFrame(frame)
    })
}
