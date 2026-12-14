// Player health and car damage. Pure logic, so it can be tested without a browser.

export const MAX_HP = 100,
  REGEN_TO = 50,
  REGEN_DELAY = 8

export function createHealth() {
  const h = {
    hp: MAX_HP,
    armor: 0,
    since: Infinity,
    dead: false,
    // Returns true when this hit knocks the player out.
    hurt(amount) {
      if (h.dead || amount <= 0) return false
      // Body armour soaks up damage first.
      const soak = Math.min(h.armor, amount)
      h.armor -= soak
      amount -= soak
      h.since = 0
      if (amount <= 0) return false
      h.hp = Math.max(0, h.hp - amount)
      h.since = 0
      if (h.hp <= 0) h.dead = true
      return h.dead
    },
    heal(amount = MAX_HP) {
      h.hp = Math.min(MAX_HP, h.hp + amount)
    },
    revive() {
      h.hp = MAX_HP
      h.armor = 0
      h.dead = false
      h.since = Infinity
    },
    // Slowly recover up to half health after a while without being hurt.
    update(dt) {
      if (h.dead) return
      h.since += dt
      if (h.since > REGEN_DELAY && h.hp < REGEN_TO) h.hp = Math.min(REGEN_TO, h.hp + dt * 2.5)
    },
  }
  return h
}

// Damage to a person, from the speed of a car hitting them (m/s).
export const runOverDamage = (speed) => (speed < 3 ? 0 : Math.min(100, (speed - 3) * 7))
// Damage from landing after a fall (vertical speed in m/s, negative is down).
export const fallDamage = (vy) => (vy > -11 ? 0 : Math.min(100, (-vy - 11) * 9))
// Damage to the driver in a crash.
export const crashDamage = (impact) => (impact < 7 ? 0 : (impact - 7) * 2.6)

// Cars have 100 points. Hard impacts take more than soft ones.
export const CAR_HP = 100
export const carDamage = (impact) => (impact < 3.5 ? 0 : (impact - 3.5) ** 1.35 * 1.6)
// Engine power falls off below 30 points and is gone once the car is wrecked.
export const enginePower = (hp) => (hp <= 0 ? 0 : hp >= 30 ? 1 : 0.55 + (hp / 30) * 0.45)
// smoke: 0 none, 1 grey, 2 black, 3 fire
export const smokeLevel = (hp) => (hp <= 0 ? 3 : hp < 20 ? 2 : hp < 45 ? 1 : 0)
export const FUSE = 4.5
// Damage to someone at distance d (m) from an explosion.
export const blastDamage = (d) => (d > 9 ? 0 : 110 * (1 - d / 9))
