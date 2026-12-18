// All sound is generated locally with Web Audio. Browser audio starts on the first gesture.
import { cadence } from './figures.js'

// Gearbox model shared with the tests. Speed in m/s, gas -1..1, gear from the previous frame.
export const GEAR_TOP = [9, 16, 24, 32, 40, 48]
export function engine(v, gas = 0, gear = 0) {
  v = Math.abs(v)
  let g = Math.min(Math.max(gear | 0, 0), GEAR_TOP.length - 1)
  while (g < GEAR_TOP.length - 1 && v > GEAR_TOP[g] * 0.97) g++
  while (g > 0 && v < GEAR_TOP[g - 1] * 0.8) g--
  const lo = g ? GEAR_TOP[g - 1] * 0.62 : 0
  const x = Math.min(1, Math.max(0, (v - lo) / (GEAR_TOP[g] - lo)))
  // Revving in place lifts the needle when stopped.
  const idle = 900 + (v < 1.5 ? Math.max(0, gas) * 2600 : 0)
  return { gear: g, rpm: Math.max(idle, 1500 + x * 5300) * (v < 0.4 && gas <= 0 ? 0.6 : 1) }
}

export function soundscape($) {
  let ac,
    master,
    noise,
    verbSend,
    eng,
    wind,
    rain,
    rainLow,
    roll,
    spray,
    skid,
    sea,
    active = true,
    paused = false,
    steps = 0,
    lastHit = -1,
    gear = 0,
    rpm = 900,
    shiftT = 0,
    birdT = 2,
    gullT = 4,
    crickT = 1,
    popT = 0,
    siren = null,
    sirenT = 0
  const ear = { x: 0, y: 0, z: 0, rx: 1, rz: 0 }
  const button = $('#audio'),
    volume = $('#volume')
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
  const gain = (node, v, dt = 0.055) => node.gain.setTargetAtTime(v, ac.currentTime, dt)

  // A one-shot output: optional stereo pan and reverb send.
  function bus(v = 0, { pan = 0, verb = 0 } = {}) {
    const g = ac.createGain()
    g.gain.value = v
    let out = g
    if (pan && ac.createStereoPanner) {
      const p = ac.createStereoPanner()
      p.pan.value = clamp(pan, -1, 1)
      g.connect(p)
      out = p
    }
    out.connect(master)
    if (verb) {
      const s = ac.createGain()
      s.gain.value = verb
      out.connect(s).connect(verbSend)
    }
    return g
  }
  function osc(type, hz, into) {
    const o = ac.createOscillator()
    o.type = type
    o.frequency.value = hz
    o.connect(into)
    o.start()
    return o
  }
  function hiss(type, freq, q = 1, continuous = true, opts) {
    const o = ac.createBufferSource(),
      f = ac.createBiquadFilter(),
      g = bus(0, opts)
    o.buffer = noise
    o.loop = continuous
    if (continuous) o.loopStart = Math.random()
    f.type = type
    f.frequency.value = freq
    f.Q.value = q
    o.connect(f).connect(g)
    if (continuous) o.start(0, Math.random() * 2)
    return { o, f, g }
  }
  function impulse(seconds, decay) {
    const len = ac.sampleRate * seconds,
      b = ac.createBuffer(2, len, ac.sampleRate)
    for (let c = 0; c < 2; c++) {
      const d = b.getChannelData(c)
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay)
    }
    return b
  }
  function buildEngine() {
    // Two detuned sawtooths at the firing frequency, a sub square and an octave sine,
    // driven through soft clipping and a throttle-controlled low-pass filter.
    const mix = ac.createGain(),
      shaper = ac.createWaveShaper(),
      filter = ac.createBiquadFilter(),
      out = bus(0, { verb: 0.04 })
    const curve = new Float32Array(1024)
    for (let i = 0; i < 1024; i++) {
      const x = (i / 1023) * 2 - 1
      curve[i] = Math.tanh(x * 2.6) / Math.tanh(2.6)
    }
    shaper.curve = curve
    shaper.oversample = '2x'
    filter.type = 'lowpass'
    filter.Q.value = 1.8
    mix.gain.value = 0.42
    mix.connect(shaper).connect(filter).connect(out)
    const parts = [
      ['sawtooth', 1, 0.55],
      ['sawtooth', 1.007, 0.4],
      ['square', 0.5, 0.42],
      ['sine', 2, 0.25],
    ].map(([type, ratio, level]) => {
      const g = ac.createGain()
      g.gain.value = level
      g.connect(mix)
      return { o: osc(type, 40 * ratio, g), ratio }
    })
    // Intake and turbo whistle rise with throttle and revs.
    const intake = hiss('bandpass', 900, 2.2)
    const whine = ac.createOscillator(),
      whineG = bus()
    whine.type = 'sine'
    whine.connect(whineG)
    whine.start()
    return { parts, filter, out, intake, whine, whineG }
  }
  // Police siren: a square wave through a band-pass, placed at the nearest patrol car.
  function buildSiren() {
    const f = ac.createBiquadFilter(),
      g = ac.createGain(),
      p = ac.createStereoPanner ? ac.createStereoPanner() : null
    f.type = 'bandpass'
    f.frequency.value = 1100
    f.Q.value = 0.9
    g.gain.value = 0
    const o = osc('square', 800, f)
    f.connect(g)
    if (p) g.connect(p).connect(master)
    else g.connect(master)
    const send = ac.createGain()
    send.gain.value = 0.25
    g.connect(send).connect(verbSend)
    return { o, g, p }
  }
  function init() {
    if (!ac) {
      const Audio = window.AudioContext || window.webkitAudioContext
      if (!Audio) {
        button.disabled = true
        button.title = 'Audio unavailable'
        return
      }
      ac = new Audio()
      const limiter = ac.createDynamicsCompressor()
      limiter.threshold.value = -10
      limiter.ratio.value = 6
      master = ac.createGain()
      master.gain.value = 0
      master.connect(limiter)
      limiter.connect(ac.destination)
      noise = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate)
      const data = noise.getChannelData(0)
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
      // Shared outdoor reverb.
      const conv = ac.createConvolver(),
        verbOut = ac.createGain()
      conv.buffer = impulse(2.6, 3.2)
      verbSend = ac.createGain()
      verbOut.gain.value = 0.55
      verbSend.connect(conv).connect(verbOut).connect(master)
      wind = hiss('lowpass', 540, 0.5)
      rain = hiss('highpass', 2400, 0.4)
      rainLow = hiss('lowpass', 900, 0.7)
      sea = hiss('bandpass', 720, 0.55, true, { verb: 0.3 })
      roll = hiss('lowpass', 260, 0.9)
      spray = hiss('highpass', 3200, 0.6)
      skid = hiss('bandpass', 1190, 3.2)
      eng = buildEngine()
      siren = buildSiren()
      sync()
    }
    if (ac.state === 'suspended') ac.resume().catch(() => {})
  }
  function sync() {
    button.setAttribute('aria-pressed', active)
    button.title = active ? 'Mute (M)' : 'Enable sound (M)'
    button.setAttribute('aria-label', button.title)
    if (master) gain(master, active && !paused && !document.hidden ? +volume.value * 0.0063 : 0, 0.025)
  }
  function mute() {
    active = !active
    if (active && +volume.value === 0) volume.value = 65
    sync()
  }
  volume.oninput = () => {
    active = +volume.value > 0
    sync()
  }
  window.addEventListener('pointerdown', init, { capture: true })
  window.addEventListener('keydown', init, { capture: true })
  document.addEventListener('visibilitychange', sync)
  button.onclick = mute
  sync()

  const ready = () => ac && active && !paused
  function burst(freq, duration, amp, delay = 0, q = 0.65, opts) {
    if (!ready()) return
    const { o, g } = hiss('bandpass', freq, q, false, opts),
      t = ac.currentTime + delay
    g.gain.setValueAtTime(amp, t)
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration)
    o.start(t, Math.random() * 2)
    o.stop(t + duration + 0.02)
    o.onended = () => g.disconnect()
  }
  function tone(freq, end, duration, amp, delay = 0, opts = {}) {
    if (!ready()) return
    const o = ac.createOscillator(),
      g = bus(0, opts),
      t = ac.currentTime + delay
    o.type = opts.type || 'sine'
    o.frequency.setValueAtTime(freq, t)
    o.frequency.exponentialRampToValueAtTime(end, t + duration)
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(amp, t + Math.min(0.012, duration * 0.2))
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration)
    o.connect(g)
    o.start(t)
    o.stop(t + duration + 0.02)
    o.onended = () => g.disconnect()
  }
  // Stereo position and distance fade for a world point.
  function place(p) {
    if (!p) return { pan: 0, near: 1 }
    const dx = p.x - ear.x,
      dz = p.z - ear.z,
      d = Math.hypot(dx, dz) || 1
    return { pan: ((dx * ear.rx + dz * ear.rz) / d) * Math.min(1, d / 6) * 0.85, near: 1 / (1 + Math.max(0, d - 5) / 16) }
  }
  function impact(v, metal = false, at) {
    if (!ac || (!metal && ac.currentTime - lastHit < 0.26)) return
    lastHit = ac.currentTime
    const { pan, near } = place(at),
      a = Math.min(1, 0.24 + v * 0.046) * near,
      o = { pan, verb: 0.35 }
    burst(440, 0.52, 1.35 * a, 0, 0.65, o)
    burst(160, 0.32, 1.1 * a, 0, 0.9, o)
    tone(142, 39, 0.38, 0.78 * a, 0, o)
    // Glass and trim rattle on harder hits.
    if (v > 7) for (let i = 0; i < 5; i++) burst(3800 + Math.random() * 2600, 0.09, 0.22 * a, 0.04 + i * 0.035, 4, o)
    if (metal) {
      burst(2900, 0.57, 0.64 * a, 0.05, 0.65, o)
      tone(794, 516, 0.63, 0.195 * a, 0, o)
      tone(1182, 960, 0.46, 0.104 * a, 0.035, o)
      burst(670, 0.65, 0.81 * a, 0.63, 0.65, o)
      tone(496, 237, 0.44, 0.22 * a, 0.64, o)
    }
  }
  function bird(verb) {
    const n = 2 + ((Math.random() * 4) | 0),
      base = 2300 + Math.random() * 1500,
      pan = Math.random() * 1.6 - 0.8
    for (let i = 0; i < n; i++) {
      const f = base * (0.9 + Math.random() * 0.3)
      tone(f, f * (1.25 + Math.random() * 0.5), 0.06 + Math.random() * 0.05, 0.05, i * 0.11, { pan, verb })
    }
  }
  function gull() {
    const pan = Math.random() * 1.4 - 0.7,
      o = { pan, verb: 0.4, type: 'triangle' }
    for (let i = 0; i < 2 + Math.random() * 2; i++) tone(1550, 820, 0.32, 0.06, i * 0.42, o)
  }
  function cricket(night) {
    const f = 4100 + Math.random() * 500,
      pan = Math.random() * 1.8 - 0.9
    for (let i = 0; i < 3; i++) tone(f, f * 0.98, 0.028, 0.03 * night, i * 0.052, { pan, verb: 0.2 })
  }

  function tick(dt, J, env, play, stop, gas, brake, distance) {
    if (stop !== paused) {
      paused = stop
      sync()
    }
    if (!ac || paused || !active) return
    const t = ac.currentTime,
      w = env.weather,
      night = env.state?.night || 0,
      car = play && J.car && !J.car.quiet,
      vf = car ? J.car.vf || 0 : 0,
      v = Math.abs(vf),
      body = car && J.car.body,
      flat = body ? Math.hypot(body.velocity.x, body.velocity.z) : 0,
      slip = Math.sqrt(Math.max(0, flat * flat - vf * vf)),
      speed = v / 42

    // Engine: gear, revs, throttle colour, gear-change dip and overrun pops.
    const e = engine(v, gas, gear)
    if (e.gear !== gear && car) {
      if (e.gear > gear && gas > 0) {
        shiftT = 0.16
        burst(240, 0.07, 0.18)
      }
      gear = e.gear
    }
    shiftT = Math.max(0, shiftT - dt)
    const target = car ? e.rpm * (shiftT > 0 ? 0.86 : 1) : 0
    rpm += (target - rpm) * Math.min(1, dt * (shiftT > 0 ? 18 : 9))
    const load = car ? clamp(Math.abs(gas) * (shiftT > 0 ? 0.25 : 1), 0, 1) : 0
    const hz = (rpm / 60) * 2 * (1 + Math.sin(t * 23) * 0.006)
    for (const p of eng.parts) p.o.frequency.setTargetAtTime(Math.max(20, hz * p.ratio), t, 0.03)
    eng.filter.frequency.setTargetAtTime(260 + rpm * 0.16 + load * 1900, t, 0.05)
    gain(eng.out, car ? 0.1 + load * 0.16 + (rpm / 6800) * 0.1 : 0, 0.06)
    eng.intake.f.frequency.setTargetAtTime(500 + rpm * 0.3, t, 0.06)
    gain(eng.intake.g, car ? load * (0.03 + (rpm / 6800) * 0.07) : 0)
    eng.whine.frequency.setTargetAtTime(900 + rpm * 0.42, t, 0.08)
    gain(eng.whineG, car ? load * (rpm / 6800) * 0.012 : 0, 0.15)
    popT -= dt
    if (car && gas <= 0 && rpm > 4200 && v > 8 && popT <= 0 && Math.random() < dt * 7) {
      popT = 0.12
      burst(180 + Math.random() * 120, 0.06, 0.3, 0, 1.2)
    }

    // Tyres: rolling roar, spray on wet roads, and squeal from braking or sliding.
    const wet = w.wet || 0
    gain(roll.g, car ? clamp(speed * 0.34, 0, 0.3) : 0, 0.1)
    roll.f.frequency.setTargetAtTime(180 + v * 9, t, 0.1)
    gain(spray.g, car ? clamp(speed * wet * 0.22, 0, 0.18) : 0, 0.12)
    const squeal = car && v > 4 ? clamp(Math.max(brake ? 0.8 : 0, gas < 0 && vf > 3 ? 0.7 : 0, (slip - 2.5) / 5), 0, 1) : 0
    gain(skid.g, squeal * 0.32 * (1 - wet * 0.5), 0.04)
    skid.f.frequency.setTargetAtTime(1050 + Math.sin(t * 13) * 90 + slip * 20, t, 0.05)

    // Weather and surroundings.
    gain(wind.g, 0.047 + 0.033 * w.wind + 0.27 * speed)
    wind.f.frequency.setTargetAtTime(420 + v * 14 + w.wind * 60, t, 0.2)
    const coast = Math.max(0, 1 - distance / 105)
    gain(sea.g, (0.043 + 0.025 * Math.sin(t * 1.29)) * coast, 0.2)
    gain(rain.g, w.rain * 0.109, 0.33)
    // Rain drums on the roof inside a car.
    gain(rainLow.g, w.rain * (car ? 0.16 : 0.05), 0.33)

    // Wildlife: birds by day, gulls on the coast, crickets at night. Quiet in rain and snow.
    const calm = (1 - clamp(w.rain * 1.4 + (w.snow || 0) + (w.storm || 0), 0, 1)) * (1 - speed * 0.7)
    birdT -= dt
    if (birdT <= 0) {
      birdT = 1.2 + Math.random() * 3.5
      if (night < 0.4 && calm > 0.3 && Math.random() < calm) bird(0.25)
    }
    gullT -= dt
    if (gullT <= 0) {
      gullT = 3 + Math.random() * 6
      if (night < 0.4 && coast > 0.25 && calm > 0.3) gull()
    }
    crickT -= dt
    if (crickT <= 0) {
      crickT = 0.35 + Math.random() * 0.7
      if (night > 0.5 && calm > 0.4 && !(w.snow > 0.3)) cricket(night * calm)
    }

    // Footsteps and swimming strokes.
    if (play && !J.car && J.speed > 0.32 && (J.grounded || J.inWater)) {
      steps -= dt
      if (steps <= 0) {
        steps = J.inWater ? 0.51 : Math.min(0.6, 0.5 / cadence(J.speed).cycles)
        burst(J.inWater ? 1350 : 370 + Math.random() * 60, J.inWater ? 0.48 : 0.16, 0.25)
        if (!J.inWater) tone(109, 42, 0.107, 0.14)
        if (wet > 0.5 && !J.inWater) burst(2600, 0.1, 0.09, 0.02, 1.4)
      }
    } else steps = 0
  }
  // level: 0 silent, otherwise the wanted level. at: nearest police car.
  function sirenTick(dt, level, at) {
    if (!siren || !ac) return
    sirenT += dt * (level >= 3 ? 2.6 : 1)
    const t = ac.currentTime
    // A slow wail, or a fast yelp at three stars.
    const w = level >= 3 ? Math.abs(((sirenT * 1.6) % 2) - 1) : 0.5 + 0.5 * Math.sin(sirenT * 2.6)
    siren.o.frequency.setTargetAtTime(640 + w * 720, t, 0.02)
    const { pan, near } = place(at)
    if (siren.p) siren.p.pan.setTargetAtTime(pan, t, 0.05)
    gain(siren.g, level && at ? 0.075 * near : 0, 0.15)
  }
  function explosion(at) {
    const { pan, near } = place(at),
      a = Math.min(1, 0.35 + near),
      o = { pan, verb: 0.7 }
    burst(70, 2.6, 2.4 * a, 0, 0.7, o)
    burst(160, 1.4, 2 * a, 0, 0.8, o)
    burst(900, 0.5, 0.9 * a, 0, 0.6, o)
    tone(90, 28, 1.2, 1.2 * a, 0, o)
    for (let i = 0; i < 7; i++) burst(2500 + Math.random() * 3000, 0.12, 0.25 * a, 0.15 + Math.random() * 0.8, 3, o)
  }
  // A gunshot: a sharp crack, a low thump and an outdoor echo. Placed at the shooter.
  function gunshot(at, heavy = false) {
    if (!ac) return
    const { pan, near } = place(at),
      a = (0.45 + 0.55 * near) * (heavy ? 1 : 0.85),
      o = { pan, verb: 0.55 }
    burst(2600, 0.09, 1.3 * a, 0, 0.5, o)
    burst(900, 0.16, 1.5 * a, 0, 0.7, o)
    tone(160, 45, 0.16, 0.9 * a, 0, o)
    burst(400, 0.5, 0.35 * a, 0.05, 0.6, { pan, verb: 0.9 })
  }
  function ricochet(at) {
    const { pan, near } = place(at)
    tone(2400 + Math.random() * 1500, 900, 0.18, 0.08 * near, 0, { pan, type: 'triangle' })
    burst(3500, 0.05, 0.2 * near, 0, 2, { pan })
  }
  // Interface sounds for missions and fees.
  function sfx(name) {
    const notes = {
      start: [[523, 0], [659, 0.1], [784, 0.2]],
      pass: [[523, 0], [659, 0.12], [784, 0.24], [1047, 0.36], [1319, 0.5]],
      fail: [[392, 0], [330, 0.18], [262, 0.36]],
      check: [[988, 0], [1319, 0.07]],
      beep: [[660, 0]],
      go: [[1320, 0]],
      cash: [[1568, 0], [2093, 0.06]],
      down: [[220, 0], [165, 0.25]],
    }[name]
    if (name === 'reload') {
      burst(1800, 0.05, 0.3, 0, 3)
      burst(1200, 0.06, 0.35, 0.35, 3)
      tone(700, 500, 0.05, 0.08, 0.36, { type: 'square' })
      return
    }
    // v15: a punch landing, a thud with a slap on top; a boat engine cough when it starts.
    if (name === 'punch') {
      burst(420, 0.09, 0.55, 0, 2)
      tone(150, 70, 0.1, 0.3, 0)
      burst(2600, 0.03, 0.2, 0, 3)
      return
    }
    if (name === 'whoosh') {
      burst(900, 0.12, 0.12, 0, 0.6)
      return
    }
    if (name === 'empty') {
      burst(2500, 0.03, 0.25, 0, 4)
      return
    }
    if (name === 'buy') {
      for (const [hz, d] of [[880, 0], [1320, 0.08]]) tone(hz, hz, 0.15, 0.14, d, { type: 'triangle' })
      return
    }
    if (name === 'spray') {
      burst(5000, 1.4, 0.25, 0, 0.5)
      burst(3000, 1.4, 0.18, 0.2, 0.5)
      return
    }
    if (name === 'phone') {
      // Two short trills, like a phone ringing.
      for (const d of [0, 0.5]) for (let i = 0; i < 6; i++) tone(i % 2 ? 1180 : 940, i % 2 ? 1180 : 940, 0.05, 0.05, d + i * 0.05, { type: 'square' })
      return
    }
    if (name === 'radio') {
      // Crackle and a burst of squelch, like a police radio call.
      for (let i = 0; i < 9; i++) burst(1700 + Math.random() * 600, 0.08, 0.16, i * 0.07, 2.5)
      tone(1400, 1400, 0.09, 0.05, 0.68, { type: 'square' })
      return
    }
    if (!notes) return
    for (const [hz, d] of notes) tone(hz, hz * 0.995, name === 'go' ? 0.5 : 0.22, 0.16, d, { type: 'triangle' })
  }
  return {
    tick,
    impact,
    sirenTick,
    explosion,
    gunshot,
    ricochet,
    sfx,
    mute,
    init,
    // The camera is the listener for stereo placement.
    listen(cam) {
      ear.x = cam.position.x
      ear.y = cam.position.y
      ear.z = cam.position.z
      const e = cam.matrixWorld.elements
      const l = Math.hypot(e[0], e[2]) || 1
      ear.rx = e[0] / l
      ear.rz = e[2] / l
    },
    door() {
      burst(420, 0.15, 0.61, 0, 0.65, { verb: 0.15 })
      tone(142, 58, 0.21, 0.35, 0.07)
      burst(2400, 0.05, 0.12, 0.08, 3)
    },
    kick() {
      burst(490, 0.19, 0.38, 0, 0.65, { verb: 0.12 })
    },
    thunder(d) {
      const o = { verb: 0.8, pan: Math.random() * 1.2 - 0.6 }
      burst(115, 2.95, 2.3, d / 343, 0.65, o)
      burst(220, 1.8, 1.45, d / 343 + 0.29, 0.65, o)
      burst(60, 4.2, 1.6, d / 343 + 0.1, 0.8, o)
    },
    get gear() {
      return gear + 1
    },
    get rpm() {
      return rpm
    },
    get context() {
      return ac
    },
    get enabled() {
      return active
    },
    get output() {
      return master
    },
  }
}
