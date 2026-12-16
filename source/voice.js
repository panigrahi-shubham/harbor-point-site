// Voices and subtitles. Lines are spoken with the browser's own speech voices when it has
// any (each character gets their own voice, pitch and pace); otherwise, or if you choose it,
// they are "babbled" with short synth syllables. Subtitles always show.
// Three channels, highest first: scenes (contacts and phone calls), the street, the radio.
import { SPEAKERS, lineTime } from './dialogue.js'

const RANK = { scene: 3, street: 2, radio: 1 }
const FEMALE = /female|woman|samantha|victoria|karen|moira|tessa|fiona|zira|hazel|susan|aria|jenny|libby|sonia|natasha|serena|kate|allison|ava|joanna|salli|kimberly|emma|amy|olivia/i
const MALE = /male|daniel|alex|fred|david|mark|guy|george|ryan|thomas|oliver|arthur|aaron|tom|rishi|james|brian|matthew|joey|justin/i
export const MODES = ['spoken', 'babble', 'off']
const CSS = `
#talk{position:fixed;left:50%;bottom:calc(var(--pad,16px) + 96px);transform:translateX(-50%);max-width:min(720px,86vw);z-index:22;pointer-events:none;
  background:#0d1d25d9;border:1px solid #ffffff22;border-radius:14px;padding:10px 16px 11px;color:#f2f6f7;font:600 17px/1.35 system-ui,sans-serif;
  text-align:center;opacity:0;transition:opacity .18s;box-shadow:0 6px 24px #0006}
#talk.on{opacity:1}
#talk .who{display:block;font-size:12px;letter-spacing:.08em;text-transform:uppercase;margin-bottom:2px}
#talk.radio{background:#141024d9;font-weight:500;font-style:italic}
#talk .tag{opacity:.7;font-weight:500;text-transform:none;letter-spacing:0;margin-left:6px}
body:not(.playing) #talk{display:none}
#onair{position:fixed;left:50%;top:calc(var(--pad,16px) + 4px);transform:translateX(-50%);z-index:21;pointer-events:none;color:#fff;
  background:#0d1d25cc;border:1px solid #ffffff22;border-radius:999px;padding:5px 14px;font:600 13px system-ui,sans-serif;opacity:0;transition:opacity .3s;white-space:nowrap}
#onair.on{opacity:1}
#onair b{color:#ff6ad5;margin-right:6px}
@media (max-width:700px){#talk{font-size:14px;bottom:150px}}
`

export function createTalk({ audio, storage = globalThis.localStorage }) {
  const hasDom = typeof document !== 'undefined'
  let box = null,
    onair = null
  if (hasDom) {
    const st = document.createElement('style')
    st.textContent = CSS
    document.head.append(st)
    box = document.createElement('div')
    box.id = 'talk'
    box.setAttribute('aria-live', 'polite')
    onair = document.createElement('div')
    onair.id = 'onair'
    document.body.append(box, onair)
  }
  const synth = hasDom && 'speechSynthesis' in window ? window.speechSynthesis : null
  let voices = []
  const loadVoices = () => {
    voices = (synth?.getVoices() || []).filter((v) => /^en/i.test(v.lang))
  }
  if (synth) {
    loadVoices()
    synth.addEventListener?.('voiceschanged', loadVoices)
  }
  let mode = MODES.includes(storage?.getItem('harbor.voices')) ? storage.getItem('harbor.voices') : 'spoken'
  // Pick a voice for a speaker: same sex where the voice names say so, spread by a hash.
  const chosen = {}
  function voiceFor(id) {
    if (chosen[id] !== undefined) return chosen[id]
    const sp = SPEAKERS[id] || SPEAKERS.pedm
    const want = voices.filter((v) => (sp.sex === 'f' ? FEMALE.test(v.name) : MALE.test(v.name) && !FEMALE.test(v.name)))
    const list = want.length ? want : voices
    let h = 0
    for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0
    return (chosen[id] = list.length ? list[h % list.length] : null)
  }

  // Babble: a burst of short syllables at the speaker's pitch.
  function babble(id, text, radio) {
    const ac = audio.context
    if (!ac || !audio.enabled || !audio.output) return
    const sp = SPEAKERS[id] || SPEAKERS.pedm
    const base = (sp.sex === 'f' ? 230 : 130) * sp.pitch
    const out = ac.createGain()
    out.gain.value = radio ? 0.22 : 0.3
    const f = ac.createBiquadFilter()
    f.type = radio ? 'bandpass' : 'lowpass'
    f.frequency.value = radio ? 1400 : 2600
    out.connect(f).connect(audio.output)
    const words = text.split(/\s+/)
    let t = ac.currentTime + 0.03
    const syll = Math.min(40, Math.round(text.length / 3.2))
    for (let i = 0; i < syll; i++) {
      const o = ac.createOscillator(),
        g = ac.createGain()
      o.type = i % 3 ? 'triangle' : 'square'
      const q = text.charCodeAt((i * 3) % text.length) || 97
      o.frequency.setValueAtTime(base * (0.85 + ((q * 7) % 13) / 30), t)
      o.frequency.linearRampToValueAtTime(base * (0.8 + ((q * 11) % 9) / 25), t + 0.08)
      const d = 0.055 + ((q * 5) % 7) / 120
      g.gain.setValueAtTime(0, t)
      g.gain.linearRampToValueAtTime(0.5, t + 0.012)
      g.gain.exponentialRampToValueAtTime(0.01, t + d)
      o.connect(g).connect(out)
      o.start(t)
      o.stop(t + d + 0.02)
      t += d + 0.03 + (i % 4 === 3 ? 0.07 : 0)
      if (words.length && i === syll - 1) break
    }
    setTimeout(() => out.disconnect(), (t - ac.currentTime) * 1000 + 500)
  }

  let cur = null // { channel, lines, i, t, limit, done, spoken }
  const queue = []
  let token = 0
  function show(line, channel) {
    if (!box) return
    const [id, text] = line
    const sp = SPEAKERS[id] || SPEAKERS.pedm
    const tag = sp.phone ? '<span class="tag">on the phone</span>' : channel === 'radio' ? '<span class="tag">' + (cur.tag || 'radio') + '</span>' : ''
    box.innerHTML = `<span class="who" style="color:${sp.color}">${sp.name}${tag}</span>${text.replace(/</g, '&lt;')}`
    box.classList.toggle('radio', channel === 'radio')
    box.classList.add('on')
  }
  function hide() {
    box?.classList.remove('on')
  }
  function begin() {
    const line = cur.lines[cur.i]
    if (!line) return finish()
    const [id, text] = line
    const my = ++token
    cur.t = 0
    cur.limit = lineTime(text)
    cur.ended = false
    show(line, cur.channel)
    if (mode === 'off' || !audio.enabled) return
    const sp = SPEAKERS[id] || SPEAKERS.pedm
    if (mode === 'spoken' && synth && voices.length) {
      try {
        synth.cancel()
        const u = new SpeechSynthesisUtterance(text)
        const v = voiceFor(id)
        if (v) u.voice = v
        u.pitch = Math.max(0, Math.min(2, sp.pitch))
        u.rate = sp.rate
        u.volume = cur.channel === 'radio' ? 0.7 : cur.channel === 'street' ? 0.75 : 1
        u.onend = () => {
          if (my === token) cur.ended = true
        }
        synth.speak(u)
        // Speech can run longer than the reading time; give it room, but never hang.
        cur.limit = lineTime(text) * 2.2 + 1
        cur.spoken = true
      } catch {
        babble(id, text, cur.channel === 'radio')
      }
    } else babble(id, text, cur.channel === 'radio')
  }
  function finish() {
    const done = cur?.done
    cur = null
    hide()
    done?.()
    const nxt = queue.shift()
    if (nxt) start(nxt)
  }
  function start(item) {
    cur = { ...item, i: 0 }
    begin()
  }
  function stopSpeech() {
    token++
    try {
      synth?.cancel()
    } catch {}
  }
  const api = {
    // Play lines on a channel. Returns false if something more important is talking.
    play(lines, { channel = 'scene', done = null, tag = '' } = {}) {
      if (!lines?.length) return false
      const item = { lines, channel, done, tag }
      if (cur) {
        if (RANK[cur.channel] > RANK[channel]) {
          if (channel === 'radio') return false
          if (channel === 'street') return false
        }
        if (cur.channel === 'scene' && channel === 'scene') {
          queue.push(item)
          return true
        }
        // Cut in over less important talk.
        const old = cur
        stopSpeech()
        cur = null
        old.done?.('cut')
      }
      start(item)
      return true
    },
    tick(dt) {
      if (!cur) return
      if (!audio.enabled && cur.spoken) {
        stopSpeech()
        cur.spoken = false
        cur.limit = lineTime(cur.lines[cur.i][1])
      }
      cur.t += dt
      const min = Math.min(cur.limit, 1.2)
      if ((cur.ended && cur.t > min) || cur.t > cur.limit) {
        cur.i++
        if (cur.i >= cur.lines.length) finish()
        else begin()
      }
    },
    // Skip the current line (Enter).
    skip() {
      if (!cur) return false
      stopSpeech()
      cur.i++
      if (cur.i >= cur.lines.length) finish()
      else begin()
      return true
    },
    // Stop everything on a channel (or all).
    stop(channel = null) {
      if (channel) {
        for (let i = queue.length - 1; i >= 0; i--) if (queue[i].channel === channel) queue.splice(i, 1)
        if (cur?.channel !== channel) return
      } else queue.length = 0
      stopSpeech()
      const old = cur
      cur = null
      hide()
      old?.done?.('cut')
    },
    busy(channel = null) {
      return channel ? cur?.channel === channel : !!cur
    },
    get current() {
      return cur ? { channel: cur.channel, line: cur.lines[cur.i] } : null
    },
    get mode() {
      return mode
    },
    cycleMode() {
      mode = MODES[(MODES.indexOf(mode) + 1) % MODES.length]
      storage?.setItem('harbor.voices', mode)
      if (mode !== 'spoken') stopSpeech()
      return mode
    },
    get hasSpeech() {
      return !!(synth && voices.length)
    },
    // The now-playing strip at the top of the screen.
    nowPlaying(text) {
      if (!onair) return
      if (!text) return onair.classList.remove('on')
      if (onair.dataset.t !== text) {
        onair.dataset.t = text
        onair.innerHTML = text
      }
      onair.classList.add('on')
    },
  }
  return api
}
