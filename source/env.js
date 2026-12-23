// Day and night, the moon and stars, clouds, and weather for Harbor Point.
import * as T from 'three'
import { limitGlow } from './haze.js'
import { view } from './graphics.js'
import { createClouds } from './clouds.js'

const PI = Math.PI
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
const smooth = (a, b, v) => {
  const t = clamp((v - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}
const lerp = (a, b, t) => a + (b - a) * t
const C = (h) => new T.Color(h)

export const WEATHER = {
  clear: { cloud: 0.12, rain: 0, fog: 0.00102, sun: 1, dark: 0, wet: 0, wind: 0.6, storm: 0, snow: 0 },
  cloudy: { cloud: 0.72, rain: 0, fog: 0.0014, sun: 0.42, dark: 0.25, wet: 0, wind: 1, storm: 0, snow: 0 },
  rain: { cloud: 0.9, rain: 0.8, fog: 0.0058, sun: 0.2, dark: 0.5, wet: 1, wind: 1.6, storm: 0, snow: 0 },
  storm: { cloud: 1, rain: 1, fog: 0.0078, sun: 0.1, dark: 0.75, wet: 1, wind: 3, storm: 1, snow: 0 },
  fog: { cloud: 0.55, rain: 0, fog: 0.0105, sun: 0.38, dark: 0.3, wet: 0.35, wind: 0.3, storm: 0, snow: 0 },
  snow: { cloud: 0.85, rain: 0, fog: 0.0032, sun: 0.35, dark: 0.3, wet: 0, wind: 0.8, storm: 0, snow: 1 },
}

export function createEnvironment(ctx) {
  const { scene, cam, sun, hemi, glow, water, lampHeads, ground, wheelMats } = ctx
  const state = { hour: 15.5, daySeconds: 720, weather: 'clear', auto: false, night: 0, lights: 0, flash: 0 }
  const w = { ...WEATHER.clear }
  scene.background = null

  // Sky dome with a sun glow. It follows the camera.
  const sky = new T.Mesh(
    new T.SphereGeometry(2400, 32, 16),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        top: { value: C(0x6fa6d8) },
        horizon: { value: C(0xbcd8ea) },
        sunDir: { value: new T.Vector3(0, 1, 0) },
        sunColor: { value: C(0xfff0d0) },
        sunSize: { value: 1 },
        haze: { value: 0 },
      },
      vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); gl_Position.z = gl_Position.w; }`,
      fragmentShader: `varying vec3 vDir; uniform vec3 top, horizon, sunDir, sunColor; uniform float sunSize, haze;
        void main(){
          float h = max(vDir.y, 0.);
          // With a short view the hills melt into the sky, so the horizon's colour reaches higher up.
          float low = haze * .13;
          vec3 c = mix(horizon, top, pow(max(h - low, 0.) / (1. - low), .55));
          float s = max(dot(normalize(vDir), sunDir), 0.);
          c += sunColor * (pow(s, 900.) * 3. * sunSize + (pow(s, 12.) * 0.32 + pow(s, 3.) * 0.08) * mix(1., smoothstep(0., .22, h), haze * .8));
          gl_FragColor = vec4(c, 1.);
          #include <colorspace_fragment>
        }`,
    }),
  )
  sky.renderOrder = -10
  sky.frustumCulled = false
  scene.add(sky)

  // Stars
  const starGeo = new T.BufferGeometry(),
    sp = [],
    ss = []
  for (let i = 0; i < 2600; i++) {
    const u = Math.random() * 2 - 1,
      a = Math.random() * PI * 2,
      y = Math.abs(u) * 0.95 + 0.05,
      r = Math.sqrt(1 - y * y)
    sp.push(Math.cos(a) * r * 2200, y * 2200, Math.sin(a) * r * 2200)
    ss.push(Math.random() < 0.06 ? 2.6 : 1 + Math.random() * 1.2)
  }
  starGeo.setAttribute('position', new T.Float32BufferAttribute(sp, 3))
  starGeo.setAttribute('size', new T.Float32BufferAttribute(ss, 1))
  const stars = new T.Points(
    starGeo,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      fog: false,
      blending: T.AdditiveBlending,
      uniforms: { opacity: { value: 0 }, time: { value: 0 } },
      vertexShader: `attribute float size; uniform float time; varying float tw; void main(){ tw = 0.75 + 0.25 * sin(time * 2. + position.x * 0.37 + position.z * 0.11); vec4 mv = modelViewMatrix * vec4(position,1.); gl_Position = projectionMatrix * mv; gl_Position.z = gl_Position.w * 0.9999; gl_PointSize = size * 1.6; }`,
      fragmentShader: `uniform float opacity; varying float tw; void main(){ float d = length(gl_PointCoord - .5); gl_FragColor = vec4(vec3(1.,.97,.9), opacity * tw * smoothstep(.5,.1,d)); }`,
    }),
  )
  stars.frustumCulled = false
  scene.add(stars)

  // Moon with craters drawn on a canvas, and a soft halo.
  const moonTex = (() => {
    const c = document.createElement('canvas')
    c.width = c.height = 256
    const g = c.getContext('2d')
    g.fillStyle = '#e9e6dc'
    g.beginPath()
    g.arc(128, 128, 126, 0, PI * 2)
    g.fill()
    for (let i = 0; i < 70; i++) {
      const a = Math.random() * PI * 2,
        r = Math.random() * 105,
        s = 4 + Math.random() * (i < 8 ? 34 : 12)
      g.fillStyle = `rgba(105,104,100,${0.22 + Math.random() * 0.3})`
      g.beginPath()
      g.arc(128 + Math.cos(a) * r, 128 + Math.sin(a) * r, s, 0, PI * 2)
      g.fill()
    }
    const t = new T.CanvasTexture(c)
    t.colorSpace = T.SRGBColorSpace
    return t
  })()
  const moon = new T.Mesh(
    new T.CircleGeometry(60, 48),
    new T.MeshBasicMaterial({ map: moonTex, fog: false, transparent: true, depthWrite: false }),
  )
  const halo = new T.Sprite(
    new T.SpriteMaterial({
      map: (() => {
        const c = document.createElement('canvas')
        c.width = c.height = 128
        const g = c.getContext('2d'),
          r = g.createRadialGradient(64, 64, 10, 64, 64, 64)
        r.addColorStop(0, '#dfe8ff88')
        r.addColorStop(0.35, '#a9bbe633')
        r.addColorStop(1, '#a9bbe600')
        g.fillStyle = r
        g.fillRect(0, 0, 128, 128)
        return new T.CanvasTexture(c)
      })(),
      fog: false,
      depthWrite: false,
      blending: T.AdditiveBlending,
      transparent: true,
    }),
  )
  halo.scale.setScalar(420)
  moon.renderOrder = halo.renderOrder = -9
  scene.add(moon, halo)

  // Cloud layer
  const cloudMat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    uniforms: {
      cover: { value: 0.1 },
      time: { value: 0 },
      lit: { value: C(0xffffff) },
      shade: { value: C(0x9aa4ae) },
      fogColor: { value: C(0xbcd8ea) },
    },
    vertexShader: `varying vec3 wp; void main(){ wp = (modelMatrix * vec4(position,1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(wp,1.); }`,
    fragmentShader: `varying vec3 wp; uniform float cover, time; uniform vec3 lit, shade, fogColor;
      float hash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
      float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p*=2.03;a*=.5;}return v;}
      void main(){
        vec2 p = wp.xz * .0021 + vec2(time * .006, time * .0025);
        float n = fbm(p), m = fbm(p * 2.7 + 4.);
        float d = smoothstep(1. - cover, 1.05 - cover * .55, n * .75 + m * .35);
        float dist = length(wp.xz - cameraPosition.xz);
        float a = d * (1. - smoothstep(900., 2100., dist)) * (0.35 + 0.65 * cover);
        vec3 c = mix(lit, shade, smoothstep(.3, 1., m) * .8);
        c = mix(c, fogColor, smoothstep(300., 2000., dist) * .6);
        gl_FragColor = vec4(c, a);
        #include <colorspace_fragment>
      }`,
  })
  const clouds = new T.Mesh(new T.PlaneGeometry(4600, 4600).rotateX(-PI / 2), cloudMat)
  clouds.position.y = 210
  clouds.renderOrder = -5
  scene.add(clouds)
  // v19: heaped cumulus clouds over the flat layer.
  const cumulus = createClouds(scene)

  // Rain and snow fall inside a box that moves with the camera. Positions come from the shader.
  function precipitation(count, isSnow) {
    const g = new T.BufferGeometry(),
      pos = [],
      seedA = []
    for (let i = 0; i < count; i++) {
      const s = [Math.random(), Math.random(), Math.random(), i / count]
      for (let e = 0; e < (isSnow ? 1 : 2); e++) {
        pos.push(e, 0, 0)
        seedA.push(...s)
      }
    }
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
    g.setAttribute('seed', new T.Float32BufferAttribute(seedA, 4))
    const mat = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      fog: false,
      uniforms: {
        time: { value: 0 },
        center: { value: new T.Vector3() },
        amount: { value: 0 },
        wind: { value: new T.Vector2(1, 0.4) },
        tint: { value: C(isSnow ? 0xffffff : 0xb9c7d6) },
        size: { value: 70 },
      },
      vertexShader: `attribute vec4 seed; uniform float time, amount, size; uniform vec3 center; uniform vec2 wind; varying float vis;
        void main(){
          float h = 60.;
          float speed = ${isSnow ? '2.2' : '26.'};
          vec3 p;
          p.y = mod(seed.y * h - time * speed * (0.85 + seed.z * 0.3), h);
          p.x = mod(seed.x * size + wind.x * (h - p.y) * ${isSnow ? '0.6' : '0.08'} + ${isSnow ? 'sin(time + seed.z * 9.) * 1.2' : '0.'} - center.x, size) + center.x - size * .5;
          p.z = mod(seed.z * size + wind.y * (h - p.y) * ${isSnow ? '0.6' : '0.08'} - center.z, size) + center.z - size * .5;
          p.y += center.y - 22.;
          ${isSnow ? '' : 'p += position.x * vec3(wind.x * 0.035, 0.95, wind.y * 0.035);'}
          vis = step(seed.w, amount);
          vec4 mv = viewMatrix * vec4(p, 1.);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = ${isSnow ? 'clamp(90. / -mv.z, 1.5, 7.)' : '1.'};
        }`,
      fragmentShader: `uniform vec3 tint; varying float vis; void main(){ if (vis < .5) discard; ${isSnow ? 'float d = length(gl_PointCoord - .5); if (d > .5) discard;' : ''} gl_FragColor = vec4(tint, ${isSnow ? '0.85' : '0.42'}); }`,
    })
    const obj = isSnow ? new T.Points(g, mat) : new T.LineSegments(g, mat)
    obj.frustumCulled = false
    obj.renderOrder = 5
    scene.add(obj)
    return mat
  }
  const rain = precipitation(16000, false),
    snow = precipitation(6000, true)

  // Lightning bolt
  const boltGeo = new T.BufferGeometry()
  boltGeo.setAttribute('position', new T.Float32BufferAttribute(new Array(3 * 40).fill(0), 3))
  const bolt = new T.Line(boltGeo, new T.LineBasicMaterial({ color: 0xeef3ff, fog: false, transparent: true }))
  bolt.visible = false
  bolt.frustumCulled = false
  scene.add(bolt)
  let nextStrike = 6,
    boltLife = 0

  // Street lamps: glowing bulbs and warm pools of light on the pavement.
  const radial = (stops) => {
    const c = document.createElement('canvas')
    c.width = c.height = 128
    const g = c.getContext('2d'),
      r = g.createRadialGradient(64, 64, 0, 64, 64, 64)
    stops.forEach(([o, col]) => r.addColorStop(o, col))
    g.fillStyle = r
    g.fillRect(0, 0, 128, 128)
    return new T.CanvasTexture(c)
  }
  const poolTex = radial([
    [0, '#ffd59aff'],
    [0.45, '#ffb96a66'],
    [1, '#ffb96a00'],
  ])
  const poolMat = new T.MeshBasicMaterial({
    map: poolTex,
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    opacity: 0,
    polygonOffset: true,
    polygonOffsetFactor: -4,
  })
  const pools = new T.InstancedMesh(new T.PlaneGeometry(1, 1).rotateX(-PI / 2), poolMat, lampHeads.length)
  const bulbGeo = new T.BufferGeometry()
  const bp = []
  const m4 = new T.Matrix4()
  lampHeads.forEach(([x, z, hx, hz], i) => {
    m4.makeScale(13, 1, 13).setPosition(hx, 0.3, hz)
    pools.setMatrixAt(i, m4)
    bp.push(hx, 5.38, hz)
  })
  pools.renderOrder = 2
  scene.add(pools)
  bulbGeo.setAttribute('position', new T.Float32BufferAttribute(bp, 3))
  const glowTex = radial([
    [0, '#fff6deff'],
    [0.12, '#ffd89a99'],
    [0.35, '#ffc67a2e'],
    [0.65, '#ffb96a0a'],
    [1, '#ffb96a00'],
  ])
  const bulbs = new T.Points(
    bulbGeo,
    limitGlow(
      new T.PointsMaterial({
        map: glowTex,
        size: 3.2,
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
        opacity: 0,
      }),
      0.2,
    ),
  )
  scene.add(bulbs)

  const tmp = new T.Color(),
    sunDir = new T.Vector3(),
    moonDir = new T.Vector3(),
    keyDir = new T.Vector3(),
    lastShadow = new T.Vector3()
  let shadowClock = 0
  const target = sun.target.position // v21: the game moves it, so that the shadows follow the player
  const snowy = ctx.snowy.map(([m, k]) => [m, k, m.color.clone()])

  function setWeather(name) {
    state.weather = name
  }
  function setHour(h) {
    state.hour = ((h % 24) + 24) % 24
  }

  function update(dt, running) {
    if (running && state.daySeconds > 0) setHour(state.hour + (dt * 24) / state.daySeconds)
    if (state.auto && running) {
      state.autoClock = (state.autoClock || 0) - dt
      if (state.autoClock <= 0) {
        const pool = ['clear', 'clear', 'cloudy', 'cloudy', 'rain', 'storm', 'fog', 'clear']
        state.weather = pool[Math.floor(Math.random() * pool.length)]
        state.autoClock = 70 + Math.random() * 90
        ctx.onWeather && ctx.onWeather(state.weather)
      }
    }
    // Ease every weather value toward the target.
    const goal = WEATHER[state.weather],
      k = 1 - Math.exp(-dt * 0.45)
    for (let key in goal) w[key] = lerp(w[key], goal[key], k)

    const a = ((state.hour - 6) / 12) * PI
    sunDir.set(Math.cos(a), Math.sin(a) * 0.95, -0.28).normalize()
    moonDir.set(-Math.cos(a) * 0.85, -Math.sin(a) * 0.42 + 0.06, 0.8).normalize()
    const sunUp = smooth(-0.1, 0.22, sunDir.y),
      moonUp = smooth(-0.05, 0.15, moonDir.y)
    const night = 1 - smooth(-0.26, 0.06, sunDir.y)
    const dusk = smooth(-0.15, 0.05, sunDir.y) * (1 - smooth(0.05, 0.32, sunDir.y))
    state.night = night
    state.lights = clamp(Math.max(smooth(0.25, 0.75, night), w.dark * 0.45 + w.storm * 0.2), 0, 1)

    // Key light: the sun by day, the moon by night. Both are near the horizon at the switch.
    const useSun = sunDir.y > -0.02
    keyDir.copy(useSun ? sunDir : moonDir)
    sun.position.copy(target).addScaledVector(keyDir, 360)
    const cloudDim = lerp(1, 0.35, w.cloud * 0.8)
    if (useSun) {
      sun.intensity = 2.63 * sunUp * w.sun
      sun.color.set(0xfff2dc).lerp(tmp.set(0xffa860), dusk * 0.85)
    } else {
      sun.intensity = 0.55 * moonUp * cloudDim
      sun.color.set(0xa9bfff)
    }
    // Ambient light
    const day = 1 - night
    hemi.intensity = lerp(0.36, 1.25, day) * lerp(1, 0.78, w.dark) + state.flash * 2.4
    hemi.color
      .set(0xd9e8ff)
      .lerp(tmp.set(0x5a6f9e), night)
      .lerp(tmp.set(0xffb27a), dusk * 0.5)
    hemi.color.lerp(tmp.set(0xb8c0c8), w.cloud * 0.5 * day)
    hemi.groundColor.set(0xe1d1b7).lerp(tmp.set(0x232634), night)

    // Sky colours
    const top = new T.Color(0x5f9bd6).lerp(tmp.set(0x46679a), dusk).lerp(tmp.set(0x050a18), night)
    const hor = new T.Color(0xbcd8ea).lerp(tmp.set(0xf0a36b), dusk).lerp(tmp.set(0x15213a), night)
    const grey = new T.Color(0xa7b0b8).lerp(tmp.set(0x1a1d22), night)
    top.lerp(grey, w.cloud * 0.75)
    top.lerp(hor, clamp((w.fog - 0.00102) * 95, 0, 0.88))
    hor.lerp(grey, w.cloud * 0.55 + w.fog * 20)
    // Rain haze is cool and slightly green-grey, like mist over wet forest.
    hor.lerp(tmp.set(0x8f9ea3).multiplyScalar(lerp(1, 0.16, night)), w.rain * 0.45)
    top.lerp(tmp.set(0xd8e0ff), state.flash * 0.6)
    hor.lerp(tmp.set(0xd8e0ff), state.flash * 0.6)
    sky.material.uniforms.top.value.copy(top)
    sky.material.uniforms.horizon.value.copy(hor)
    sky.material.uniforms.sunDir.value.copy(sunDir)
    sky.material.uniforms.sunColor.value
      .set(0xfff0d0)
      .lerp(tmp.set(0xff9b55), dusk)
      .multiplyScalar(sunUp * (1 - w.cloud * 0.85))
    sky.material.uniforms.haze.value = 1 - clamp((view.far - 800) / 1200, 0, 1)
    sky.position.copy(cam.position)
    scene.fog.color.copy(hor)
    scene.fog.density = state.indoors ? 0.0005 : w.fog

    stars.position.copy(cam.position)
    stars.material.uniforms.opacity.value = smooth(0.55, 0.95, night) * (1 - w.cloud * 0.9)
    stars.material.uniforms.time.value += dt
    moon.position.copy(cam.position).addScaledVector(moonDir, 2100)
    moon.lookAt(cam.position)
    halo.position.copy(moon.position)
    const moonVis = smooth(-0.04, 0.06, moonDir.y) * (1 - w.cloud * 0.8)
    moon.material.opacity = moonVis
    halo.material.opacity = moonVis * (0.4 + night * 0.6)

    cloudMat.uniforms.cover.value = w.cloud
    cloudMat.uniforms.time.value += dt * w.wind
    cloudMat.uniforms.lit.value
      .set(0xffffff)
      .lerp(tmp.set(0xffb98a), dusk)
      .lerp(tmp.set(0x262c3a), night)
      .lerp(tmp.set(0x8b939b), w.dark * day)
    cloudMat.uniforms.shade.value.copy(cloudMat.uniforms.lit.value).multiplyScalar(0.62)
    cloudMat.uniforms.lit.value.lerp(tmp.set(0xffffff), state.flash)
    cloudMat.uniforms.fogColor.value.copy(hor)
    cumulus.update(dt, {
      cover: clamp(w.cloud * 1.05 + 0.22, 0, 1),
      wind: w.wind,
      sunDir: keyDir,
      lit: cloudMat.uniforms.lit.value,
      shade: tmp.copy(cloudMat.uniforms.lit.value).multiplyScalar(0.58).lerp(top, 0.25),
      fog: hor,
      sunColor: sky.material.uniforms.sunColor.value,
      night,
    })

    // Water picks up the light level and the sky.
    const wu = water.material.uniforms
    wu.uTint.value.setScalar(lerp(1, 0.07, night) * lerp(1, 0.72, w.dark)).lerp(tmp.set(0xffb48a), dusk * 0.25)
    wu.uFog.value.copy(hor)
    wu.uFar.value = view.far
    wu.uFogD.value = Math.max(0, w.fog - 0.00102) * 1.1
    wu.uSkyTop.value.copy(sky.material.uniforms.top.value)
    wu.uSkyHor.value.copy(hor)
    wu.uWind.value = Math.min(1, 0.2 + (w.wind || 0) * 0.55 + (w.storm || 0) * 0.35)
    wu.uGlint.value.set(keyDir.x, keyDir.y, keyDir.z, (useSun ? sunUp * w.sun : moonUp * 0.6 * cloudDim) * 1.4)

    // Rain, snow and lightning
    for (let m of [rain, snow]) {
      m.uniforms.time.value += dt
      m.uniforms.center.value.copy(cam.position)
      m.uniforms.wind.value.set(w.wind * 2, w.wind * 0.8)
    }
    // High on Snowcap Peak, rain turns to snow and light snow falls even in fair weather.
    const cold = state.snowLocal || 0
    rain.uniforms.amount.value = state.indoors ? 0 : w.rain * (1 - cold)
    rain.uniforms.tint.value.set(0xb9c7d6).multiplyScalar(lerp(1, 0.45, night))
    snow.uniforms.amount.value = state.indoors ? 0 : Math.max(w.snow, cold * Math.max(0.45, w.rain))
    if (w.storm > 0.6 && running && !state.indoors) {
      nextStrike -= dt
      if (nextStrike < 0) {
        nextStrike = 4 + Math.random() * 9
        state.flash = 1
        boltLife = 0.18
        const pts = boltGeo.attributes.position,
          ang = Math.random() * PI * 2,
          dist = 350 + Math.random() * 500
        let x = cam.position.x + Math.cos(ang) * dist,
          z = cam.position.z + Math.sin(ang) * dist,
          y = 205
        for (let i = 0; i < 40; i++) {
          pts.setXYZ(i, x, y, z)
          x += (Math.random() - 0.5) * 14
          z += (Math.random() - 0.5) * 14
          y -= 205 / 39
        }
        pts.needsUpdate = true
        ctx.onThunder && ctx.onThunder(dist)
      }
    }
    boltLife -= dt
    bolt.visible = boltLife > 0
    state.flash = Math.max(0, state.flash - dt * 4.5)

    // Wet ground looks darker; snow brightens it.
    // Snow is an even white lift on top of each surface, dimmer at night.
    for (let [m, k, base] of snowy) {
      m.color.copy(base).multiplyScalar(1 - 0.22 * w.wet - 0.25 * w.snow * k)
      m.emissive.setRGB(0.93, 0.95, 1).multiplyScalar(w.snow * k * 0.62 * (1 - 0.82 * night))
    }

    // Night lights
    glow.value = state.lights
    poolMat.opacity = state.lights * 0.55
    bulbs.material.opacity = state.lights
    pools.visible = bulbs.visible = state.lights > 0.01
    for (let m of wheelMats)
      m.emissive.copy(m.userData.glow || tmp.set(0xffe2a8)).multiplyScalar(state.lights * 0.55)

    // Shadows only re-render when the key light has moved enough.
    shadowClock -= dt
    if (shadowClock <= 0 && lastShadow.angleTo(keyDir) > 0.012) {
      lastShadow.copy(keyDir)
      ctx.renderer.shadowMap.needsUpdate = true
      shadowClock = 0.45
    }
    return w
  }

  // Jump straight to the target weather (used when the page first loads).
  const snap = () => Object.assign(w, WEATHER[state.weather])
  function cutPower(i) {
    pools.setMatrixAt(i, new T.Matrix4().makeScale(0, 0, 0))
    pools.instanceMatrix.needsUpdate = true
    const positions = bulbGeo.attributes.position
    positions.setXYZ(i, 0, -120, 0)
    positions.needsUpdate = true
  }
  return { state, update, setWeather, setHour, snap, weather: w, sunDir, moonDir, cutPower, sky, cumulus }
}
