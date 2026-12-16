// Gang turf: street corners held by the Gulls. Fight off three waves of them inside a zone and
// it becomes Nico's, paying a cut every morning. Pure data and rules, so tests can use them.
export const TURFS = [
  { id: 'docklands', name: 'Docklands', x: -42, z: -246, r: 30, income: 150 },
  { id: 'heights', name: 'Harbor Heights', x: -148, z: -193, r: 30, income: 150 },
  { id: 'oldtown', name: 'Old Town', x: 128, z: -137, r: 30, income: 200 },
  // Pine Hollow's sawmill is taken in the story (Gull Season), not by a turf war.
  { id: 'sawmill', name: 'Hollow Sawmill yard', x: -1065, z: -140, r: 30, income: 250, story: true },
]
export const WAVES = [3, 4, 5]
export const TAKE_REWARD = 400
export const findTurf = (id) => TURFS.find((t) => t.id === id)
export const ownsTurf = (save, id) => !!save.turf?.[id]
export const turfIncome = (save) => TURFS.reduce((n, t) => n + (ownsTurf(save, t.id) ? t.income : 0), 0)
export function takeTurf(save, id) {
  save.turf = { ...(save.turf || {}), [id]: true }
}
// The zone a point is in, if any.
export const turfAt = (x, z) => TURFS.find((t) => Math.hypot(x - t.x, z - t.z) < t.r) || null

// A turf war: wave by wave. tick() is told how many of the current wave are still standing
// and whether the player is still in the fight; it returns what happened.
export function createWar(turf) {
  const w = { turf, wave: 0, gap: 0, away: 0, over: null }
  w.tick = (dt, standing, inZone) => {
    if (w.over) return w.over
    w.away = inZone ? 0 : w.away + dt
    if (w.away > 8) return (w.over = 'lost')
    if (standing > 0) return null
    w.gap += dt
    if (w.gap < 2.5) return null
    w.gap = 0
    w.wave++
    if (w.wave >= WAVES.length) return (w.over = 'won')
    return 'wave'
  }
  return w
}
