// Weapons Nico can carry: definitions, ammo, firing rate and reloading. Pure logic.
export const WEAPONS = {
  fists: { id: 'fists', name: 'Fists', clip: 0 },
  pistol: { id: 'pistol', name: 'Pistol', damage: 26, rate: 0.28, clip: 12, reload: 1.1, range: 70, spread: 0.008, auto: false },
  smg: { id: 'smg', name: 'SMG', damage: 13, rate: 0.085, clip: 30, reload: 1.5, range: 50, spread: 0.03, auto: true },
}
export const ORDER = ['fists', 'pistol', 'smg']

// What the gun shop sells. Buying a weapon includes some ammo.
export const SHOP = [
  { id: 'pistol', name: 'Pistol', price: 250, weapon: 'pistol', ammo: 36 },
  { id: 'pistol-ammo', name: 'Pistol rounds × 24', price: 60, ammo: 24, for: 'pistol' },
  { id: 'smg', name: 'SMG', price: 900, weapon: 'smg', ammo: 90 },
  { id: 'smg-ammo', name: 'SMG rounds × 60', price: 120, ammo: 60, for: 'smg' },
  { id: 'armor', name: 'Body armour', price: 200, armor: 100 },
]

// owned: { pistol: rounds, smg: rounds } with rounds counting the loaded clip too.
export function createArsenal(owned = {}) {
  const a = {
    owned: { ...owned },
    current: 'fists',
    loaded: {},
    cooldown: 0,
    reloading: 0,
    get weapon() {
      return WEAPONS[a.current]
    },
    get armed() {
      return a.current !== 'fists'
    },
    has(id) {
      return id === 'fists' || a.owned[id] !== undefined
    },
    give(id, rounds) {
      const first = a.owned[id] === undefined
      a.owned[id] = (a.owned[id] || 0) + rounds
      if (first) a.loaded[id] = Math.min(WEAPONS[id].clip, a.owned[id])
      return first
    },
    addAmmo(id, rounds) {
      if (a.owned[id] === undefined) return false
      a.owned[id] += rounds
      return true
    },
    // Rounds in the clip and in reserve.
    clip(id = a.current) {
      if (id === 'fists') return 0
      if (a.loaded[id] === undefined) a.loaded[id] = Math.min(WEAPONS[id].clip, a.owned[id] || 0)
      return a.loaded[id]
    },
    reserve(id = a.current) {
      return id === 'fists' ? 0 : Math.max(0, (a.owned[id] || 0) - a.clip(id))
    },
    select(id) {
      if (!a.has(id) || id === a.current) return false
      a.current = id
      a.reloading = 0
      a.cooldown = Math.max(a.cooldown, 0.2)
      return true
    },
    cycle(step = 1) {
      const have = ORDER.filter((id) => a.has(id))
      const i = have.indexOf(a.current)
      return a.select(have[(i + step + have.length) % have.length])
    },
    // Returns 'fire', 'empty', 'wait' or 'reload'.
    trigger() {
      const w = a.weapon
      if (!a.armed) return 'wait'
      if (a.cooldown > 0 || a.reloading > 0) return 'wait'
      if (a.clip() <= 0) {
        if (a.reserve() > 0) {
          a.reloading = w.reload
          return 'reload'
        }
        a.cooldown = 0.3
        return 'empty'
      }
      a.loaded[a.current]--
      a.owned[a.current]--
      a.cooldown = w.rate
      return 'fire'
    },
    update(dt) {
      a.cooldown = Math.max(0, a.cooldown - dt)
      if (a.reloading > 0) {
        a.reloading -= dt
        if (a.reloading <= 0) {
          a.reloading = 0
          a.loaded[a.current] = Math.min(a.weapon.clip, a.owned[a.current] || 0)
        }
      }
      // Reload automatically once the clip runs dry.
      if (a.armed && !a.reloading && a.clip() === 0 && a.reserve() > 0) a.reloading = a.weapon.reload
    },
    // Arrest takes the guns away.
    confiscate() {
      a.owned = {}
      a.loaded = {}
      a.current = 'fists'
    },
  }
  return a
}

// Distance along a ray to a standing person (a vertical capsule 0.35 m wide, 1.8 m tall),
// or to someone lying down (a low box). null if it misses.
export function capsule(o, r, x, z, y = 0, lying = false) {
  const top = lying ? 0.5 : 1.85,
    rad = lying ? 0.6 : 0.36
  const ox = o.x - x,
    oz = o.z - z
  const a = r.x * r.x + r.z * r.z
  if (a < 1e-9) return null
  const b = ox * r.x + oz * r.z,
    c = ox * ox + oz * oz - rad * rad
  const disc = b * b - a * c
  if (disc < 0) return null
  const t = (-b - Math.sqrt(disc)) / a
  const t2 = (-b + Math.sqrt(disc)) / a
  for (const tt of [t, t2]) {
    if (tt < 0) continue
    const hy = o.y + r.y * tt - y
    if (hy >= 0 && hy <= top) return tt
  }
  return null
}
