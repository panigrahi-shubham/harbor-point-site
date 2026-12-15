// The car radio: three stations of original music, made up as it plays. Each station has its
// own tempo, chords, drums and melody, and changes key every few minutes. Stations keep
// playing in the background, so switching drops you into the middle of a song.
const { floor } = Math
const mtof = (m) => 440 * 2 ** ((m - 69) / 12)
// A small seeded random, so each bar of a song is the same every time it comes round.
function rng(a) {
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const MAJ7 = [0, 4, 7, 11],
  MIN7 = [0, 3, 7, 10],
  DOM7 = [0, 4, 7, 10],
  MAJ = [0, 4, 7],
  MIN = [0, 3, 7]

export const STATIONS = [
  {
    name: 'Harbor FM',
    style: 'Lo-fi and soft keys',
    bpm: 80,
    swing: 0.12,
    keys: [53, 55, 50, 52],
    // ii–V–I–vi in the station's key: roots in semitones, chord shapes.
    chords: [
      [2, MIN7],
      [7, DOM7],
      [0, MAJ7],
      [9, MIN7],
    ],
    scale: [0, 2, 4, 7, 9],
    pad: 'triangle',
    lead: 'sine',
    bass: 'sine',
    drums: { kick: [0, 7, 10], snare: [4, 12], hat: 2, hatLevel: 0.25 },
    leadRate: 0.35,
  },
  {
    name: 'Pulse 99',
    style: 'Night-drive synth',
    bpm: 116,
    swing: 0,
    keys: [57, 52, 55, 50],
    chords: [
      [0, MIN],
      [8, MAJ],
      [3, MAJ],
      [10, MAJ],
    ],
    scale: [0, 2, 3, 5, 7, 8, 10],
    pad: 'sawtooth',
    lead: 'square',
    bass: 'sawtooth',
    drums: { kick: [0, 4, 8, 12], snare: [4, 12], hat: 1, hatLevel: 0.35, open: [2, 6, 10, 14] },
    leadRate: 0.7,
    arp: true,
  },
  {
    name: 'Timber Country',
    style: 'Porch strings and brushes',
    bpm: 98,
    swing: 0.08,
    keys: [55, 50, 52, 57],
    chords: [
      [0, MAJ],
      [5, MAJ],
      [7, MAJ],
      [0, MAJ],
    ],
    scale: [0, 2, 4, 7, 9],
    pad: 'pluck',
    lead: 'triangle',
    bass: 'triangle',
    drums: { kick: [0, 8], snare: [4, 12], hat: 4, hatLevel: 0.18, brush: true },
    leadRate: 0.45,
    boomChick: true,
  },
  {
    name: 'Lowtide FM',
    style: 'House, live from the club',
    bpm: 124,
    swing: 0,
    keys: [53, 57, 50, 55],
    chords: [
      [0, MIN7],
      [5, MIN7],
      [10, MAJ7],
      [3, MAJ7],
    ],
    scale: [0, 3, 5, 7, 10],
    pad: 'sawtooth',
    lead: 'square',
    bass: 'sawtooth',
    drums: { kick: [0, 4, 8, 12], snare: [4, 12], hat: 2, hatLevel: 0.22, open: [2, 6, 10, 14] },
    leadRate: 0.4,
    offbeat: true,
  },
  {
    name: 'Coast Talk 88',
    style: 'Call-in talk with Gil Barron',
    bpm: 100,
    talk: true,
  },
]
export const SONG_BARS = 32

// What plays on one 16th-note step of a station: a list of notes, each
// [kind, midi or null, start offset in steps, length in steps, level]. Pure, for tests.
export function stepNotes(st, step) {
  if (st.talk) return []
  const bar = floor(step / 16),
    s = step % 16,
    song = floor(bar / SONG_BARS),
    key = st.keys[song % st.keys.length]
  const [root, shape] = st.chords[bar % st.chords.length]
  const out = []
  const d = st.drums
  if (d.kick.includes(s)) out.push(['kick', null, 0, 1, 1])
  if (d.snare.includes(s)) out.push([d.brush ? 'brush' : 'snare', null, 0, 1, 1])
  if (s % d.hat === 0) out.push(['hat', null, 0, 1, d.hatLevel * (s % 4 === 0 ? 1 : 0.7)])
  if (d.open?.includes(s)) out.push(['open', null, 0, 2, 0.5])
  // Chords on the first beat of the bar; a strum on the porch station.
  if (s === 0) for (let i = 0; i < shape.length; i++) out.push(['pad', key + root + shape[i] + (i ? 0 : 12), st.pad === 'pluck' ? i * 0.15 : 0, 16, 0.5])
  if (st.pad === 'pluck' && s === 8) for (let i = 0; i < shape.length; i++) out.push(['pad', key + root + shape[i] + 12, i * 0.12, 8, 0.35])
  // Bass: on the beat, or eighth notes on the synth station; root and fifth on the porch.
  if (st.offbeat) {
    if (s % 4 === 2) out.push(['bass', key + root - 12 + (s === 10 ? 12 : 0), 0, 1.5, 0.9])
  } else if (st.arp ? s % 2 === 0 : s % 8 === 0) {
    const fifth = st.boomChick && s === 8 ? 7 : 0
    out.push(['bass', key + root - 12 + fifth + (st.arp && s % 4 === 2 ? 12 : 0), 0, st.arp ? 1.6 : 6, 0.8])
  }
  // The synth station runs an arpeggio of the chord.
  if (st.arp && s % 2 === 1) out.push(['arp', key + root + 12 + shape[(s >> 1) % shape.length], 0, 1, 0.35])
  // Melody: notes from the scale, more often in the second half of each 8 bars.
  const busy = st.leadRate * (bar % 8 >= 4 ? 1.2 : 0.8)
  const r2 = rng(song * 777 + bar * 31 + s)
  if (s % 2 === 0 && r2() < busy * 0.5 && bar % 16 >= 2) {
    const deg = floor(r2() * st.scale.length),
      oct = r2() < 0.3 ? 24 : 12
    out.push(['lead', key + st.scale[deg] + oct, 0, 1 + floor(r2() * 3), 0.6])
  }
  return out
}

export function createRadio(audio) {
  let ac = null,
    bus,
    filter,
    noise,
    on = false,
    station = 0,
    next = 0
  const AHEAD = 0.3
  function init() {
    if (ac || !audio.context) return !!ac
    ac = audio.context
    bus = ac.createGain()
    bus.gain.value = 0
    filter = ac.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 5200
    bus.connect(filter).connect(audio.output)
    noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate)
    const d = noise.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
    return true
  }
  const st = () => STATIONS[station]
  const stepDur = () => 60 / st().bpm / 4
  function env(g, t, a, peak, dur, rel = 0.08) {
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(peak, t + a)
    g.gain.setTargetAtTime(peak * 0.6, t + a, dur * 0.4)
    g.gain.setTargetAtTime(0, t + dur, rel)
  }
  function tone(type, hz, t, dur, level, { attack = 0.01, cutoff = 0, detune = 0 } = {}) {
    const o = ac.createOscillator(),
      g = ac.createGain()
    o.type = type
    o.frequency.value = hz
    o.detune.value = detune
    let out = g
    if (cutoff) {
      const f = ac.createBiquadFilter()
      f.type = 'lowpass'
      f.frequency.value = cutoff
      g.connect(f)
      out = f
    }
    o.connect(g)
    out.connect(bus)
    env(g, t, attack, level, dur)
    o.start(t)
    o.stop(t + dur + 0.6)
  }
  function hit(t, hz, dur, level, type = 'highpass') {
    const s = ac.createBufferSource(),
      f = ac.createBiquadFilter(),
      g = ac.createGain()
    s.buffer = noise
    f.type = type
    f.frequency.value = hz
    s.connect(f).connect(g).connect(bus)
    g.gain.setValueAtTime(level, t)
    g.gain.exponentialRampToValueAtTime(0.001, t + dur)
    s.start(t, Math.random() * 0.5)
    s.stop(t + dur + 0.05)
  }
  function kick(t, level) {
    const o = ac.createOscillator(),
      g = ac.createGain()
    o.frequency.setValueAtTime(130, t)
    o.frequency.exponentialRampToValueAtTime(42, t + 0.12)
    g.gain.setValueAtTime(level, t)
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.32)
    o.connect(g).connect(bus)
    o.start(t)
    o.stop(t + 0.35)
  }
  function play(n, t, sd) {
    const [kind, m, off, len, lvl] = n,
      s = st(),
      at = t + off * sd,
      dur = len * sd
    if (kind === 'kick') kick(at, 0.5 * lvl)
    else if (kind === 'snare') {
      hit(at, 1800, 0.16, 0.22 * lvl)
      tone('triangle', 190, at, 0.05, 0.12)
    } else if (kind === 'brush') hit(at, 3000, 0.22, 0.12 * lvl, 'bandpass')
    else if (kind === 'hat') hit(at, 7500, 0.04, 0.09 * lvl)
    else if (kind === 'open') hit(at, 6500, 0.18, 0.06 * lvl)
    else if (kind === 'pad') {
      if (s.pad === 'pluck') tone('triangle', mtof(m), at, 0.5, 0.09 * lvl, { attack: 0.004, cutoff: 2400 })
      else {
        const saw = s.pad === 'sawtooth'
        tone(s.pad, mtof(m), at, dur, (saw ? 0.035 : 0.06) * lvl, { attack: 0.25, cutoff: saw ? 1400 : 0, detune: -6 })
        if (saw) tone(s.pad, mtof(m), at, dur, 0.03 * lvl, { attack: 0.25, cutoff: 1400, detune: 7 })
      }
    } else if (kind === 'bass') tone(s.bass, mtof(m), at, dur, (s.bass === 'sawtooth' ? 0.09 : 0.2) * lvl, { attack: 0.01, cutoff: s.bass === 'sawtooth' ? 600 : 0 })
    else if (kind === 'arp') tone('square', mtof(m), at, dur * 0.8, 0.035 * lvl, { attack: 0.005, cutoff: 2600 })
    else if (kind === 'lead') tone(s.lead, mtof(m), at, dur, (s.lead === 'square' ? 0.04 : 0.08) * lvl, { attack: 0.02, cutoff: s.lead === 'square' ? 3000 : 0 })
  }
  // Call every frame. playing: whether Nico is in a car with the radio on.
  let duck = 1
  // level and cutoff let the same player sound like a club through a wall.
  function tick(playing, level = 0.55, cutoff = 5200) {
    if (!init()) return
    const want = playing && on
    bus.gain.setTargetAtTime(want ? level * duck : 0, ac.currentTime, want ? 0.25 : 0.08)
    filter.frequency.setTargetAtTime(cutoff, ac.currentTime, 0.1)
    if (!want) return
    const sd = stepDur(),
      now = ac.currentTime
    // Songs run on the station's own clock, so they carry on while you listen to another.
    if (next < now) next = Math.ceil(now / sd) * sd
    while (next < now + AHEAD) {
      const step = Math.round(next / sd)
      const swing = step % 2 ? st().swing * sd : 0
      for (const n of stepNotes(st(), step)) play(n, next + swing, sd)
      next += sd
    }
  }
  return {
    tick,
    // Music drops under the DJ's voice.
    set duck(v) {
      duck = v
    },
    // Which song is playing now on a station (songs follow the station's own clock).
    song(i = station) {
      const st = STATIONS[i]
      if (!ac || st.talk) return ac ? Math.floor(ac.currentTime / 75) : 0
      const sd = 60 / st.bpm / 4
      return Math.floor(ac.currentTime / sd / 16 / SONG_BARS)
    },
    get node() {
      return bus
    },
    // Lay out the next `seconds` of a station in one go (for rendering a sample offline).
    preview(i, seconds) {
      init()
      station = i
      bus.gain.value = 0.55
      const sd = stepDur()
      for (let t = 0, step = 0; t < seconds; t += sd, step++) for (const n of stepNotes(st(), step)) play(n, t + (step % 2 ? st().swing * sd : 0), sd)
    },
    get station() {
      return station
    },
    set station(i) {
      station = ((i % STATIONS.length) + STATIONS.length) % STATIONS.length
      next = 0
    },
    get on() {
      return on
    },
    // Cycles through the stations and then off.
    cycle() {
      if (!on) {
        on = true
        return STATIONS[station]
      }
      if (station === STATIONS.length - 1) {
        on = false
        station = 0
        next = 0
        return null
      }
      station++
      next = 0
      return STATIONS[station]
    },
    set(on_, i) {
      on = on_
      this.station = i
    },
  }
}
