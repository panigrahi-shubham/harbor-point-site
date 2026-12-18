// v16: Kenney's animated characters stand in for the box people near the camera.
//
// Every person is still built by people.js as a box rig (pivots for torso, head, arms and legs),
// and all game code keeps posing those pivots. This module puts a skinned Kenney character inside
// the same rig and, each frame, picks how to move it:
//  - clip: plain walking, running or standing (people.js animate() with nothing changed after it)
//    plays Kenney's idle / walk / run clips, blended by speed;
//  - act: a fight move (melee.js) plays Kenney's punch or kick clip at the move's progress;
//  - puppet: anything else (skiing, riding, the chairlift, aiming, dancing, waving, guarding)
//    copies the box rig's pivot rotations onto the matching bones of Kenney's idle pose.
// People past the preset's distance, or past its count, keep the cheap box figure.
import * as T from 'three'
import { character, clip, sampleRotation, samplePosition, faceMask } from './kenney.js'

const HEIGHT = 1.78
const people = new Set()
let frame = 0
export const stats = { animated: 0, people: 0, clip: 0, act: 0, puppet: 0 }

// ---------- Skin textures painted from a look (people.js makeHuman options) ----------
// Regions of Kenney's 1024 px skin atlas (x, y, w, h).
const R = {
  top: [0, 490, 612, 534],
  shirt: [262, 520, 112, 504],
  sleeveL: [0, 640, 150, 185],
  sleeveR: [462, 640, 150, 185],
  legs: [612, 760, 412, 264],
  shoes: [640, 0, 180, 520],
  soles: [820, 0, 204, 130],
}
const masks = { m: null, f: null }
function loadMask(kind) {
  const img = new Image()
  img.onload = () => {
    const c = document.createElement('canvas')
    c.width = img.width
    c.height = img.height
    const g = c.getContext('2d')
    g.drawImage(img, 0, 0)
    masks[kind] = { w: img.width, h: img.height, d: g.getImageData(0, 0, img.width, img.height).data }
    for (const h of people) if (h.fig && h.fig.kind === kind) paint(h.fig)
  }
  img.src = 'data:image/png;base64,' + faceMask(kind)
}
const css = (hex) => '#' + (hex >>> 0).toString(16).padStart(6, '0')
// Look colours are sRGB hex numbers; the canvas is painted in sRGB too.
const rgb = (hex) => [(hex >> 16) & 255, (hex >> 8) & 255, hex & 255]
function paint(fig) {
  const look = fig.look,
    g = fig.ctx,
    S = fig.canvas.width,
    k = S / 1024
  const rect = (r, c) => {
    g.fillStyle = css(c)
    g.fillRect(Math.floor(r[0] * k), Math.floor(r[1] * k), Math.ceil(r[2] * k), Math.ceil(r[3] * k))
  }
  rect([0, 0, 1024, 1024], look.skin)
  rect(R.top, look.top)
  if (look.shirt !== undefined) rect(R.shirt, look.shirt)
  rect(R.sleeveL, look.sleeve ?? look.top)
  rect(R.sleeveR, look.sleeve ?? look.top)
  rect(R.legs, look.legs)
  // A belt line and pocket seams so trousers don't read as one flat block.
  g.fillStyle = 'rgba(0,0,0,0.25)'
  g.fillRect(Math.floor(612 * k), Math.floor(785 * k), Math.ceil(412 * k), Math.max(1, Math.round(10 * k)))
  rect(R.shoes, look.shoes)
  rect(R.soles, look.shoes)
  // Hair, face and cap from the mask (head region, 640 x 490 atlas px).
  const m = masks[fig.kind]
  if (m) {
    const W = Math.round(640 * k),
      H = Math.round(490 * k)
    const img = g.getImageData(0, 0, W, H),
      p = img.data
    const skin = rgb(look.skin),
      hair = rgb(look.hair),
      cap = look.cap ? rgb(look.cap) : null
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        const mx = Math.min(m.w - 1, Math.floor((x / W) * m.w)),
          my = Math.min(m.h - 1, Math.floor((y / H) * m.h)),
          mi = (my * m.w + mx) * 4
        const ha = m.d[mi] / 255,
          fa = m.d[mi + 1] / 255,
          fl = m.d[mi + 2] / 128
        const i = (y * W + x) * 4
        const top = cap && y < H * 0.36 ? cap : hair
        for (let j = 0; j < 3; j++) {
          let v = skin[j]
          if (fa > 0) v = v * (1 - fa) + (fl < 0.35 ? 28 : skin[j] * fl) * fa
          v = v * (1 - ha) + top[j] * ha
          p[i + j] = v
        }
        p[i + 3] = 255
      }
    g.putImageData(img, 0, 0)
  }
  // Glasses: two dark lenses over the eyes.
  if (look.glasses && fig.kind === 'm') {
    g.fillStyle = '#15181c'
    for (const ex of [287, 356]) g.fillRect(Math.round((ex - 22) * k), Math.round(208 * k), Math.round(44 * k), Math.round(28 * k))
  }
  fig.texture.needsUpdate = true
}

// ---------- Body data shared by every figure of a kind ----------
const bodyCache = new Map()
const _q = new T.Quaternion(),
  _q2 = new T.Quaternion(),
  _v = new T.Vector3(),
  _box = new T.Box3()
// Quaternion of obj relative to top (top's own rotation excluded).
function modelQuat(obj, top, out) {
  out.identity()
  for (let o = obj; o && o !== top; o = o.parent) out.premultiply(o.quaternion)
  return out
}
function bodyInfo(name) {
  if (bodyCache.has(name)) return bodyCache.get(name)
  const probe = character(name, new T.MeshBasicMaterial())
  const root = probe.root
  // The base pose for puppet mode is Kenney's idle at t = 0 (arms down, a relaxed stance).
  const idle = clip('idle')
  for (const [bn, tr] of idle.tracks) {
    const b = probe.bones.get(bn)
    if (b) sampleRotation(tr, 0, b.quaternion)
  }
  const restHips = probe.bones.get('Hips').position.clone()
  const clipHips = new T.Vector3()
  if (idle.hips) samplePosition(idle.hips, 0, clipHips)
  const hipsRatio = clipHips.y ? restHips.y / clipHips.y : 1
  if (idle.hips) probe.bones.get('Hips').position.copy(clipHips).multiplyScalar(hipsRatio)
  root.updateMatrixWorld(true)
  probe.mesh.computeBoundingBox()
  _box.copy(probe.mesh.boundingBox).applyMatrix4(probe.mesh.matrixWorld)
  const scale = HEIGHT / (_box.max.y - _box.min.y),
    lift = -_box.min.y * scale
  const base = new Map()
  for (const [bn, b] of probe.bones) base.set(bn, { q: b.quaternion.clone(), p: b.position.clone() })
  // Model-space rotation of the driven bones in the base pose, and which side each limb is on.
  const side = (bn) => probe.bones.get(bn).getWorldPosition(_v).x
  const pair = (a, b) => (side(a) < side(b) ? [a, b] : [b, a])
  const arms = pair('LeftArm', 'RightArm'),
    legs = pair('LeftUpLeg', 'RightUpLeg')
  const model = new Map()
  for (const bn of ['Spine', 'Head', ...arms, ...legs]) model.set(bn, modelQuat(probe.bones.get(bn), root, new T.Quaternion()).clone())
  // How far a box-rig torso drop (metres) moves the hips (in the Hips parent's units).
  const hipsParent = probe.bones.get('Hips').parent
  const sy = hipsParent.getWorldScale(_v).y
  const info = { scale, lift, base, model, arms, legs, hipsRatio, hipsPerMetre: 1 / (scale * sy) }
  bodyCache.set(name, info)
  return info
}

// ---------- Attach, repaint, detach ----------
const BODY_OF = (look) => look.body || ((((look.skin ^ look.top ^ (look.legs << 1)) >>> 0) % 7 < 3 ? 'feminine' : 'large'))
// Called by people.js makeHuman for every person.
export function register(h, look) {
  h.look = look
  h.fig = null
  people.add(h)
}
export function forget(h) {
  people.delete(h)
}
// Re-dye: called by people.js recolor().
export function repaint(h, look) {
  h.look = { ...h.look, ...look }
  if (h.fig) {
    h.fig.look = h.look
    paint(h.fig)
  }
}
function boxMeshes(h) {
  if (!h.boxMeshes) {
    h.boxMeshes = []
    h.root.traverse((m) => m.userData.roles && h.boxMeshes.push(m))
  }
  return h.boxMeshes
}
function attach(h) {
  const kindName = BODY_OF(h.look)
  const info = bodyInfo(kindName)
  if (!h.fig || h.fig.name !== kindName) {
    const size = h.texSize || 256
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = size
    const texture = new T.CanvasTexture(canvas)
    texture.colorSpace = T.SRGBColorSpace
    texture.flipY = false
    texture.generateMipmaps = false
    texture.minFilter = T.LinearFilter
    const material = new T.MeshLambertMaterial({ map: texture })
    const c = character(kindName, material)
    c.root.scale.setScalar(info.scale)
    c.root.position.y = info.lift
    const kind = kindName === 'feminine' ? 'f' : 'm'
    h.fig = { name: kindName, kind, info, ...c, canvas, ctx: canvas.getContext('2d', { willReadFrequently: true }), texture, material, look: h.look, kt: Math.random() }
    if (!masks[kind]) {
      masks[kind] = false
      loadMask(kind)
    }
    paint(h.fig)
  }
  h.body.add(h.fig.root)
  for (const m of boxMeshes(h)) m.visible = false
  // The layer mask the streaming culler set on the person applies to the new child too.
  const mask = h.root.layers.mask
  h.fig.root.traverse((o) => (o.layers.mask = mask))
}
function detach(h) {
  if (h.fig && h.fig.root.parent) h.fig.root.parent.remove(h.fig.root)
  for (const m of boxMeshes(h)) m.visible = true
}

// ---------- Hooks from people.js / melee.js ----------
// animate() records what it set, so sync() can tell whether anyone changed the pose after it.
export function noteLoco(h, speed, special) {
  h.loco = { frame, speed, special, snap: snapshot(h) }
}
export function noteAct(h, name, k) {
  h.act = { frame, name, k }
}
function snapshot(h) {
  return [
    h.legs[0].rotation.x, h.legs[1].rotation.x, h.legs[0].rotation.z, h.legs[1].rotation.z,
    h.arms[0].rotation.x, h.arms[1].rotation.x, h.arms[0].rotation.z, h.arms[1].rotation.z,
    h.arms[0].rotation.y, h.arms[1].rotation.y,
    h.torso.rotation.x, h.torso.rotation.y, h.torso.rotation.z,
    h.head.rotation.x, h.head.rotation.y, h.body.rotation.z, h.body.rotation.x,
  ]
}
function unchanged(h) {
  const a = h.loco.snap,
    b = snapshot(h)
  for (let i = 0; i < a.length; i++) if (Math.abs(a[i] - b[i]) > 1e-6) return false
  return !b[11] && !b[12] && !b[15] && !b[16]
}

// ---------- Posing ----------
const qT = new T.Quaternion(),
  qX = new T.Quaternion(),
  qP = new T.Quaternion(),
  vH = new T.Vector3(),
  e = new T.Euler()
function resetBase(f) {
  for (const [bn, b] of f.bones) {
    const s = f.info.base.get(bn)
    b.quaternion.copy(s.q)
    b.position.copy(s.p)
  }
}
// Set bone bn so its model-space rotation is rot * (base model rotation).
function drive(f, bn, rot) {
  const b = f.bones.get(bn)
  qX.copy(rot).multiply(f.info.model.get(bn))
  modelQuat(b.parent, f.root, qP)
  b.quaternion.copy(qP.invert().multiply(qX))
}
function puppet(h) {
  const f = h.fig,
    info = f.info
  resetBase(f)
  unlean(f)
  qT.setFromEuler(h.torso.rotation)
  drive(f, 'Spine', qT)
  drive(f, 'Head', _q.copy(qT).multiply(_q2.setFromEuler(h.head.rotation)))
  for (let i = 0; i < 2; i++) {
    drive(f, info.arms[i], _q.copy(qT).multiply(_q2.setFromEuler(h.arms[i].rotation)))
    drive(f, info.legs[i], _q.setFromEuler(h.legs[i].rotation))
  }
  // The box rig lowers its torso to crouch (skiing); move the hips the same way.
  const drop = h.torso.position.y - 0.92
  if (Math.abs(drop) > 0.002) f.bones.get('Hips').position.y += drop * info.hipsPerMetre
}
function playClip(f, name, t, weight = 1) {
  const c = clip(name)
  for (const [bn, tr] of c.tracks) {
    const b = f.bones.get(bn)
    if (!b) continue
    if (weight >= 1) sampleRotation(tr, t, b.quaternion, c.step)
    else b.quaternion.slerp(sampleRotation(tr, t, _q, c.step), weight)
  }
  if (c.hips) {
    samplePosition(c.hips, t, vH).multiplyScalar(f.info.hipsRatio)
    const hp = f.bones.get('Hips').position
    if (weight >= 1) hp.copy(vH)
    else hp.lerp(vH, weight)
  }
}
const WALK = 1.45, // m/s the walk clip matches at normal speed
  RUN = 4.2
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
const smooth = (a, b, v) => {
  const t = clamp((v - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}
const qI = new T.Quaternion()
// v19: swing a bone k times as far from its base pose as the clip has it (k > 1 lengthens a
// stride, k < 1 keeps arms closer to the body).
function swing(f, bn, k) {
  const b = f.bones.get(bn)
  if (!b || Math.abs(k - 1) < 0.01) return
  const base = f.info.base.get(bn).q
  _q.copy(base).invert().multiply(b.quaternion)
  _q2.copy(qI).slerp(_q, k)
  b.quaternion.copy(base).multiply(_q2)
}
// Lean the whole figure about its feet: forward when speeding up or sprinting, into turns.
function lean(h, f, dt, sp) {
  const yaw = h.root.rotation.y
  if (f.lastYaw === undefined) f.lastYaw = yaw
  let d = yaw - f.lastYaw
  d = Math.atan2(Math.sin(d), Math.cos(d))
  f.lastYaw = yaw
  const k = 1 - Math.exp(-dt * 7)
  const rate = dt > 0 ? d / dt : 0
  f.yawRate = (f.yawRate || 0) + (clamp(rate, -6, 6) - (f.yawRate || 0)) * k
  const acc = dt > 0 ? (sp - (f.lastSp ?? sp)) / dt : 0
  f.lastSp = sp
  f.acc = (f.acc || 0) + (clamp(acc, -14, 14) - (f.acc || 0)) * k
  const fwd = clamp(0.025 * smooth(2.4, 4.5, sp) + 0.028 * Math.max(0, sp - 4.5) + f.acc * 0.01, -0.1, 0.3)
  const bank = clamp(-f.yawRate * sp * 0.016, -0.28, 0.28)
  f.root.rotation.x += (fwd - f.root.rotation.x) * k
  f.root.rotation.z += (bank - f.root.rotation.z) * k
}
function unlean(f) {
  f.root.rotation.x = f.root.rotation.z = 0
  f.lastSp = undefined
  f.lastYaw = undefined
}
// v19: real cadence. People take longer strides as they go faster and only a little quicker
// steps: a walk is about two steps a second, a sprint about three and a half. Stride cycles
// per second (two steps each); sound.js times footsteps from it too.
export function cadence(sp) {
  const run = smooth(2.75, 3.9, sp)
  const walkCad = 0.55 + 0.22 * sp,
    runCad = Math.min(1.78, 1.24 + 0.062 * sp)
  return { run, walkCad, runCad, cycles: walkCad + (runCad - walkCad) * run }
}
function loco(h, dt) {
  const f = h.fig,
    sp = h.loco.speed
  lean(h, f, dt, sp)
  if (sp < 0.15) {
    f.kt += dt
    playClip(f, 'idle', f.kt % clip('idle').duration)
    return
  }
  const w = clip('walk'),
    r = clip('run')
  const { run, walkCad, runCad, cycles } = cadence(sp)
  f.kt += dt * cycles
  const phase = f.kt % 1 // shared phase so walk and run blend in step
  if (run < 1) playClip(f, 'walk', phase * w.duration)
  if (run > 0) playClip(f, 'run', phase * r.duration, run)
  // Stride length the clips can't give by speed alone comes from a wider leg swing.
  const walkAmp = clamp(sp / walkCad / (WALK * w.duration), 0.75, 1.4),
    runAmp = clamp(sp / runCad / (RUN * r.duration), 0.85, 1.55)
  const amp = walkAmp + (runAmp - walkAmp) * run
  const info = f.info
  for (const bn of info.legs) swing(f, bn, amp)
  for (const bn of ['LeftLeg', 'RightLeg']) swing(f, bn, Math.pow(amp, 0.6))
  // Arms hang and swing gently when walking; they pump harder the faster you run.
  const arm = 0.72 + (Math.min(1.3, amp) - 0.72) * run
  for (const bn of info.arms) swing(f, bn, arm)
  for (const bn of ['LeftForeArm', 'RightForeArm']) swing(f, bn, 0.85 + 0.15 * run)
}
function act(h) {
  const f = h.fig,
    c = clip(h.act.name)
  resetBase(f)
  unlean(f)
  playClip(f, h.act.name, Math.min(0.999, Math.max(0, h.act.k)) * c.duration)
}

// ---------- Per frame ----------
// cam: the camera; cfg.people = [distance, count] from the graphics preset.
const _w = new T.Vector3()
const near = []
function visibleInScene(o) {
  for (; o; o = o.parent) {
    if (!o.visible) return false
    if (o.isScene) return true
  }
  return false
}
export function sync(cam, dt, cfg) {
  const [dist, max] = cfg.people || [60, 32]
  near.length = 0
  let total = 0
  for (const h of people) {
    total++
    if (!visibleInScene(h.root) || !(h.root.layers.mask & 1)) {
      if (h.fig && h.fig.root.parent) detach(h)
      continue
    }
    h.root.getWorldPosition(_w)
    const d = _w.distanceToSquared(cam.position) - (h.hero ? 1e6 : 0)
    if (d < dist * dist) near.push([d, h])
    else if (h.fig && h.fig.root.parent) detach(h)
  }
  near.sort((a, b) => a[0] - b[0])
  stats.clip = stats.act = stats.puppet = 0
  for (let i = 0; i < near.length; i++) {
    const h = near[i][1]
    if (i >= max) {
      if (h.fig && h.fig.root.parent) detach(h)
      continue
    }
    if (!h.fig || !h.fig.root.parent) attach(h)
    if (h.act && h.act.frame === frame) {
      act(h)
      stats.act++
    } else if (h.loco && h.loco.frame === frame && !h.loco.special && unchanged(h)) {
      loco(h, dt)
      stats.clip++
    } else {
      puppet(h)
      stats.puppet++
    }
  }
  stats.animated = Math.min(near.length, max)
  stats.people = total
  frame++
}
export const currentFrame = () => frame
