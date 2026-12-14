// Wanted level: heat from crimes becomes up to three stars. Stay out of police sight long
// enough and the stars clear. Pure logic, so it can be tested without a browser.
export const MAX_STARS = 3
export const evadeTime = (stars) => 6 + stars * 4
// How many police cars chase at each level.
export const UNITS = [0, 1, 2, 4]

export function createWanted() {
  const w = {
    heat: 0,
    stars: 0,
    unseen: 0,
    seen: false,
    cooldowns: {},
    // Add heat for a crime. The same kind of crime only counts once per cooldown.
    add(amount, kind = '', cooldown = 3, now = 0) {
      if (kind) {
        if (now < (w.cooldowns[kind] ?? -Infinity)) return false
        w.cooldowns[kind] = now + cooldown
      }
      const before = w.stars
      w.heat = Math.min(MAX_STARS + 0.99, w.heat + amount)
      w.stars = Math.min(MAX_STARS, Math.floor(w.heat))
      if (w.stars > 0) w.unseen = Math.min(w.unseen, 1)
      return w.stars > before
    },
    set(stars) {
      w.heat = stars
      w.stars = stars
      w.unseen = 0
    },
    clear() {
      w.heat = 0
      w.stars = 0
      w.unseen = 0
    },
    // seen: whether any officer can see the player this frame. Returns 'cleared' when the
    // player escapes.
    update(dt, seen) {
      w.seen = seen
      if (w.stars === 0) {
        // Heat below one star fades away by itself.
        w.heat = Math.max(0, w.heat - dt * 0.05)
        return null
      }
      if (seen) w.unseen = 0
      else w.unseen += dt
      if (w.unseen >= evadeTime(w.stars)) {
        w.clear()
        return 'cleared'
      }
      return null
    },
    // 0..1: how close the player is to escaping.
    get escape() {
      return w.stars ? Math.min(1, w.unseen / evadeTime(w.stars)) : 0
    },
  }
  return w
}
