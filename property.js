// Ownership: homes with a garage, businesses that pay out every morning, and cars from the
// Hollow Motors showroom. Pure data and rules, so they can be tested without a browser.
import { charge, earn } from './save.js'
import { turfIncome } from './turf.js'

// door: [x, z, facing]; the front of a building faces (sin facing, cos facing).
export const HOMES = [
  { id: 'flat', name: 'Harbor Heights flat', price: 1500, door: [-12, -22.53, 0] },
  { id: 'cabin', name: 'Pine Hollow cabin', price: 2500, door: [-983.2, -128, -Math.PI / 2] },
  // v15: Nico's free safehouse on the seafront, with a wardrobe, a weapon stash and a garage.
  { id: 'safehouse', name: 'Seafront safehouse', price: 0, door: [-69.7, 19.6, 0], free: true },
]
export const BUSINESSES = [
  { id: 'spray', name: 'Spray & Go', price: 4000, income: 200, sign: [-101, -213] },
  { id: 'diner', name: 'Hollow Diner', price: 6000, income: 300, sign: [-915, -104] },
  { id: 'sawmill', name: 'Hollow Sawmill', price: 9000, income: 450, sign: [-1045, -131] },
  { id: 'lodge', name: 'Pine Lodge', price: 12000, income: 650, sign: [-1004, -105] },
]
// Cars sold at Hollow Motors. armor soaks part of every hit; power is engine strength.
export const CARS = [
  { id: 'coupe', name: 'Hollow Coupe', price: 1200, paint: 0x355f8a, armor: 0, power: 1 },
  { id: 'estate', name: 'Ridge Estate', price: 1800, paint: 0x598296, armor: 0.15, power: 1 },
  { id: 'ranger', name: 'Pine Ranger', price: 3500, paint: 0x3d5a3a, armor: 0.4, power: 1, kind: 'truck' },
  { id: 'sport', name: 'Summit Sport', price: 6500, paint: 0xd23a2f, armor: 0.1, power: 1.25 },
  // Two-wheelers park in a garage space like a car.
  { id: 'trail', name: 'Trail Bike', price: 900, paint: 0x2c6fb7, armor: 0, power: 1.12, bike: 'moto' },
  { id: 'cruiser', name: 'Hollow Cruiser', price: 150, paint: 0x3f8f6b, armor: 0, power: 1, bike: 'cycle' },
]
export const GARAGE_SPACES = 3
export const PAYDAY_HOUR = 6

export const ALL_PROPERTY = [...HOMES, ...BUSINESSES]
export const find = (id) => ALL_PROPERTY.find((p) => p.id === id)
export const owns = (save, id) => !!save.owned?.[id]
export const homes = (save) => HOMES.filter((h) => owns(save, h.id))

// The front step and the kerb in front of a door: where you walk in and where cars park.
export function doorFront([x, z, a], d = 1.2) {
  return { x: x + Math.sin(a) * d, z: z + Math.cos(a) * d }
}
export function garageSpots(home) {
  const a = home.door[2]
  const f = doorFront(home.door, 6.5)
  // Cars park along the kerb, nose along the street.
  const sx = Math.cos(a),
    sz = -Math.sin(a)
  return [-6, 0, 6].map((k) => ({ x: f.x + sx * k, z: f.z + sz * k, yaw: a }))
}

// Returns null when bought, or the reason it could not be.
export function buyProperty(save, id) {
  const p = find(id)
  if (!p) return 'Not for sale.'
  if (owns(save, id)) return 'You already own ' + p.name + '.'
  if (save.cash < p.price) return 'You need ' + money(p.price) + '.'
  charge(save, p.price)
  save.owned = { ...save.owned, [id]: true }
  return null
}

export function dailyIncome(save) {
  // Turf taken from the Gulls pays a cut too.
  return BUSINESSES.reduce((n, b) => n + (owns(save, b.id) ? b.income : 0), 0) + turfIncome(save)
}
// Called when the clock passes the payday hour: a new day, and the businesses pay out.
export function payday(save) {
  save.day = (save.day || 0) + 1
  return earn(save, dailyIncome(save))
}

// The garage at each home holds a few cars. A stored car keeps its paint and model.
export function garageOf(save, homeId) {
  return (save.garage || []).filter((c) => c.home === homeId)
}
export function storeCar(save, homeId, car) {
  if (!owns(save, homeId)) return 'You do not own this garage.'
  if (garageOf(save, homeId).length >= GARAGE_SPACES) return 'The garage is full.'
  save.garage = [...(save.garage || []), { home: homeId, paint: car.paint, model: car.model || null }]
  return null
}
export function takeCar(save, homeId, index) {
  const list = garageOf(save, homeId)
  const car = list[index]
  if (!car) return null
  save.garage = save.garage.filter((c) => c !== car)
  return car
}
// A new car goes to the first home with room; without one it waits outside the showroom.
export function buyCar(save, id) {
  const model = CARS.find((c) => c.id === id)
  if (!model) return { error: 'Not in the showroom.' }
  if (save.cash < model.price) return { error: 'You need ' + money(model.price) + '.' }
  charge(save, model.price)
  const home = homes(save).find((h) => garageOf(save, h.id).length < GARAGE_SPACES)
  if (home) save.garage = [...(save.garage || []), { home: home.id, paint: model.paint, model: model.id }]
  return { model, home: home || null }
}

const money = (n) => '$' + Math.round(n).toLocaleString('en-US')
