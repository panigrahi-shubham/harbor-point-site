// Pine Hollow: a mountain village in a basin at the far end of the pass. Pure data, no rendering,
// so the terrain, physics, road graph, map and tests can all share it.
const { sqrt, max, min } = Math

// The basin is an ellipse of flat ground; the mountains rise around its rim.
export const BASIN = { x: -995, z: -72, rx: 150, rz: 105 }
export const basinE = (x, z) => sqrt(((x - BASIN.x) / BASIN.rx) ** 2 + ((z - BASIN.z) / BASIN.rz) ** 2)
// 0 inside the basin, rising to 1 about 45 m beyond the rim.
export function basinMask(x, z) {
  const k = max(0, min(1, (basinE(x, z) - 1) * 3.2))
  return k * k * (3 - 2 * k)
}
export const inHollow = (x, z) => x < -879 && basinE(x, z) < 1.12

// Streets. MAIN runs west from the end of the pass; the cross streets run north–south.
export const MAIN_Z = -95.1
export const MAIN = { x0: -877, x1: -1112, half: 6.5 }
export const CROSS = [
  { x: -990, z0: -160, z1: -28, half: 4.5 },
  { x: -1065, z0: -126, z1: MAIN_Z, half: 4.5 },
]
// The lane by the chapel joins the two cross streets' southern ends.
export const LANE = { z: -40, x0: -990, x1: -1050, half: 3.6 }

export const PLACES = {
  diner: [-925, -112],
  store: [-952, -112],
  lodge: [-1020, -116],
  gas: [-920, -76],
  garage: [-950, -80],
  chapel: [-1022, -22],
  sawmill: [-1065, -140],
  tower: [-955, -146],
}
export const NAME = 'Pine Hollow'
