// v15: fist fights. Punches chain into a three-hit combo (jab, cross, hook), a kick after two
// punches becomes a spinning roundhouse, and holding block soaks most of a hit; blocking just
// before a hit lands parries it and staggers the attacker. Pure logic plus poses, so the rules
// can be tested without a browser.
import { noteAct } from './figures.js'

// windup: seconds before the hit lands; active: the moment it can connect; recover: time after.
// knock: knocks a person down. push: how hard the hit shoves them (m/s).
export const MOVES = {
  jab: { name: 'Jab', dmg: 7, reach: 1.45, windup: 0.07, recover: 0.16, push: 1.2, arm: 1 },
  cross: { name: 'Cross', dmg: 9, reach: 1.5, windup: 0.09, recover: 0.2, push: 1.8, arm: 0 },
  hook: { name: 'Hook', dmg: 15, reach: 1.45, windup: 0.14, recover: 0.34, push: 4.5, knock: true, arm: 0 },
  kick: { name: 'Kick', dmg: 11, reach: 1.85, windup: 0.16, recover: 0.3, push: 4, leg: 0 },
  roundhouse: { name: 'Roundhouse', dmg: 22, reach: 2, windup: 0.2, recover: 0.42, push: 7, knock: true, leg: 0, spin: true },
}
// After a move ends you have this long to chain the next one.
export const COMBO_WINDOW = 0.5
export const BLOCK_SOAK = 0.8 // a block takes 80% off a hit from the front
export const PARRY_TIME = 0.28 // a block started this recently before the hit parries it

export function createFighter() {
  return { move: null, t: 0, hitDone: false, chain: [], since: 99, block: false, blockT: 0, stagger: 0 }
}

// kind: 'punch' or 'kick'. Returns the move started, or null while busy.
export function attack(f, kind) {
  if (f.stagger > 0 || f.block) return null
  if (f.move) {
    // Pressing again late in a move queues the next one.
    const m = MOVES[f.move]
    if (f.t < m.windup + 0.05) return null
    f.queued = kind
    return null
  }
  // The combo so far: a finished three-hit chain or a finisher starts a new one.
  let chain = f.since < COMBO_WINDOW ? f.chain : []
  if (chain.length >= 3 || chain.includes('hook') || chain.includes('roundhouse') || chain.includes('kick')) chain = []
  // Two punches then a kick: the roundhouse. Otherwise jab, cross, hook.
  const id = kind === 'kick' ? (chain.length >= 2 ? 'roundhouse' : 'kick') : ['jab', 'cross', 'hook'][chain.length]
  f.chain = [...chain, id]
  f.move = id
  f.t = 0
  f.hitDone = false
  return id
}

// Advances the fighter. Returns the move id on the frame its hit lands, otherwise null.
export function step(f, dt, blockHeld = false) {
  f.stagger = Math.max(0, f.stagger - dt)
  if (blockHeld && !f.block && !f.move && f.stagger <= 0) {
    f.block = true
    f.blockT = 0
  } else if (!blockHeld) f.block = false
  if (f.block) f.blockT += dt
  if (!f.move) {
    f.since += dt
    if (f.since > COMBO_WINDOW) f.chain = []
    return null
  }
  const m = MOVES[f.move]
  f.t += dt
  let landed = null
  if (!f.hitDone && f.t >= m.windup) {
    f.hitDone = true
    landed = f.move
  }
  if (f.t >= m.windup + m.recover) {
    f.move = null
    f.since = 0
    if (f.queued) {
      const q = f.queued
      f.queued = null
      attack(f, q)
    }
  }
  return landed
}

// How much of a hit gets through to someone. facing: their yaw; from: the direction the hit comes
// from as an angle (atan2(dx, dz) from them to the attacker). Returns { dmg, parried }.
export function takeHit(f, dmg, facing, from) {
  if (!f || !f.block) return { dmg, parried: false }
  let d = from - facing
  d = Math.atan2(Math.sin(d), Math.cos(d))
  if (Math.abs(d) > 1.2) return { dmg, parried: false } // blocks only work from the front
  if (f.blockT < PARRY_TIME) return { dmg: 0, parried: true }
  return { dmg: dmg * (1 - BLOCK_SOAK), parried: false }
}

// The best target for a move: nearest within reach, in front of the attacker (cos > 0.35).
// list: [{ x, z, ...}]; returns the item or null.
export function pickTarget(x, z, yaw, reach, list) {
  const fx = Math.sin(yaw),
    fz = Math.cos(yaw)
  let best = null,
    bd = Infinity
  for (const o of list) {
    const dx = o.x - x,
      dz = o.z - z,
      d = Math.hypot(dx, dz)
    if (d > reach + 0.35 || d < 1e-3) continue
    if ((dx * fx + dz * fz) / d < 0.35) continue
    if (d < bd) {
      bd = d
      best = o
    }
  }
  return best
}

// Someone to turn towards when a swing starts: the nearest within `range`, any direction.
export function nearestFoe(x, z, range, list) {
  let best = null,
    bd = range
  for (const o of list) {
    const d = Math.hypot(o.x - x, o.z - z)
    if (d < bd) {
      bd = d
      best = o
    }
  }
  return best
}

// Pose a person (people.js makeHuman) for a fighter's current state. Call after animate().
export function poseFight(h, f) {
  if (f.block) {
    for (const a of h.arms) {
      a.rotation.x = -2.35
      a.rotation.z = 0
    }
    h.arms[0].rotation.z = 0.35
    h.arms[1].rotation.z = -0.35
    h.torso.rotation.x = 0.12
    return
  }
  if (f.stagger > 0) {
    h.torso.rotation.x = -0.35 * Math.min(1, f.stagger * 3)
    h.head.rotation.x = -0.3
    return
  }
  if (!f.move) {
    if (f.guard) {
      // Fists up between moves.
      h.arms[0].rotation.x = h.arms[1].rotation.x = -1.6
      h.arms[0].rotation.z = 0.5
      h.arms[1].rotation.z = -0.5
    }
    return
  }
  const m = MOVES[f.move]
  // v16: Kenney figures play their punch or kick clip, the hit landing at 40% of the clip.
  noteAct(h, m.arm !== undefined ? 'punch' : 'kick', f.t < m.windup ? (0.4 * f.t) / m.windup : 0.4 + (0.6 * (f.t - m.windup)) / m.recover)
  // 0..1 out, then back.
  const k = f.t < m.windup ? f.t / m.windup : Math.max(0, 1 - (f.t - m.windup) / m.recover)
  const e = k * k * (3 - 2 * k)
  if (m.arm !== undefined) {
    const arm = h.arms[m.arm],
      other = h.arms[1 - m.arm]
    other.rotation.x = -1.7
    other.rotation.z = m.arm === 0 ? -0.5 : 0.5
    if (f.move === 'hook') {
      arm.rotation.x = -1.2 - 0.4 * e
      arm.rotation.z = (m.arm === 0 ? 1 : -1) * (0.3 + 1.1 * e)
      h.torso.rotation.y = -0.6 * e
    } else {
      arm.rotation.x = -0.6 - 1.05 * e
      arm.rotation.z = 0
      h.torso.rotation.y = (m.arm === 0 ? -0.35 : 0.35) * e
    }
  } else {
    const leg = h.legs[m.leg]
    leg.rotation.x = -1.5 * e
    h.legs[1 - m.leg].rotation.x = 0.15 * e
    h.torso.rotation.x = -0.25 * e
    h.arms[0].rotation.x = h.arms[1].rotation.x = -0.9
    if (m.spin) h.torso.rotation.y = 0.9 * e
  }
}
// Clear the twist a fight pose leaves on the torso (animate() does not reset it).
export function unposeFight(h) {
  h.torso.rotation.y = 0
}
