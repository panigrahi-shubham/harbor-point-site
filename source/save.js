// Saved progress: cash, finished missions and best times, kept in the browser.
export const SAVE_KEY = 'harbor.save.v1'
export const START_CASH = 200

export function fresh() {
  return {
    cash: START_CASH,
    done: {},
    best: {},
    weapons: {},
    stats: { arrests: 0, knockouts: 0, earned: 0 },
    garage: [],
    day: 0,
    skiBest: 0,
    turf: {},
    radio: 0,
    seen: '',
    found: {},
    outfit: 0,
    stash: {},
    owned: { safehouse: true },
    regions: {},
    rallyBest: 0,
  }
}

export function load(storage = globalThis.localStorage) {
  try {
    const raw = storage?.getItem(SAVE_KEY)
    if (!raw) return fresh()
    const s = JSON.parse(raw)
    const f = fresh()
    return {
      cash: Number.isFinite(s.cash) ? Math.max(0, Math.round(s.cash)) : f.cash,
      done: s.done && typeof s.done === 'object' ? s.done : {},
      best: s.best && typeof s.best === 'object' ? s.best : {},
      weapons: s.weapons && typeof s.weapons === 'object' ? s.weapons : {},
      stats: { ...f.stats, ...(s.stats || {}) },
      // v8: property, the garage and the day count. Older saves start with none.
      // v15: everyone has the free safehouse, old saves included.
      owned: { ...(s.owned && typeof s.owned === 'object' ? s.owned : {}), safehouse: true },
      garage: Array.isArray(s.garage) ? s.garage.filter((c) => c && typeof c.home === 'string') : [],
      day: Number.isFinite(s.day) ? s.day : 0,
      // v9: best time down the ski run.
      skiBest: Number.isFinite(s.skiBest) && s.skiBest > 0 ? s.skiBest : 0,
      // v10: turf taken from the Gulls, and the last radio station.
      turf: s.turf && typeof s.turf === 'object' ? s.turf : {},
      radio: Number.isInteger(s.radio) ? s.radio : 0,
      // v11: the uncovered world map (base64 bits) and the places found.
      seen: typeof s.seen === 'string' && /^[A-Za-z0-9+/=]*$/.test(s.seen) ? s.seen : '',
      found: s.found && typeof s.found === 'object' && !Array.isArray(s.found) ? s.found : {},
      // v15: the wardrobe outfit and the safehouse weapon stash ({ pistol: rounds }).
      outfit: Number.isInteger(s.outfit) && s.outfit >= 0 ? s.outfit : 0,
      stash: s.stash && typeof s.stash === 'object' && !Array.isArray(s.stash) ? s.stash : {},
      // v20: outer lands seen on the atlas, and the best Amberveld rally time.
      regions: s.regions && typeof s.regions === 'object' && !Array.isArray(s.regions) ? s.regions : {},
      rallyBest: Number.isFinite(s.rallyBest) && s.rallyBest > 0 ? s.rallyBest : 0,
    }
  } catch {
    return fresh()
  }
}

export function store(save, storage = globalThis.localStorage) {
  try {
    storage?.setItem(SAVE_KEY, JSON.stringify(save))
    return true
  } catch {
    return false
  }
}

// Fees take what the player can pay and never go below zero.
export function charge(save, amount) {
  const paid = Math.min(save.cash, Math.max(0, Math.round(amount)))
  save.cash -= paid
  return paid
}

export function earn(save, amount) {
  const n = Math.max(0, Math.round(amount))
  save.cash += n
  save.stats.earned += n
  return n
}

export const money = (n) => '$' + Math.round(n).toLocaleString('en-US')
