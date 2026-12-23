// Road graph for AI drivers: the town grid, the coast road and the mountain pass.
// Nodes are road centre points; edges follow the road between them. Pure data, no rendering.
import { gate, bend, length as passLength } from './highlands.js'
import { MAIN, MAIN_Z, CROSS, LANE } from './hollow.js'
import { graphLines } from './northwood.js'
import { NODES, EDGES, JOINS } from './east.js'

export const STREETS = [-198, -148, -95, -42, 18, 73, 128, 184]
export const ROWS = [-13, -55, -96, -137, -193, -246]
export const NORTH = -274
export const shore = (x) => 29 - 0.00208 * Math.max(x + 42, 0) ** 2
// Rows stop 11 m short of the coast road centre.
export const rowEnd = (z) => Math.min(211, Math.sqrt((18 - z) / 0.00208) - 42)

export function buildRoads() {
  const nodes = [],
    edges = []
  const key = new Map()
  function node(x, z, tag = '') {
    const k = Math.round(x * 10) + ',' + Math.round(z * 10)
    if (key.has(k)) return key.get(k)
    const n = { i: nodes.length, x, z, tag, links: [] }
    nodes.push(n)
    key.set(k, n)
    return n
  }
  function link(a, b) {
    if (a === b) return
    const d = Math.hypot(a.x - b.x, a.z - b.z)
    a.links.push([b, d])
    b.links.push([a, d])
    edges.push([a, b])
  }
  const chain = (list) => {
    for (let i = 1; i < list.length; i++) link(list[i - 1], list[i])
  }
  // Grid crossings, plus the ends of each row and street.
  const byStreet = new Map(STREETS.map((x) => [x, []]))
  for (const z of ROWS) {
    const end = rowEnd(z)
    const row = [node(-217, z, 'rowstart')]
    for (const x of STREETS) {
      if (x > end - 2 || z > shore(x) - 4) continue
      const n = node(x, z, 'cross')
      row.push(n)
      byStreet.get(x).push(n)
    }
    row.push(node(end, z, 'rowend'))
    chain(row)
  }
  // The coast road runs along the shore; streets end on it.
  const coastXs = new Set([-211, 205, ...STREETS])
  for (const z of ROWS) {
    const e = rowEnd(z)
    if (e < 205) coastXs.add(Math.round(e))
  }
  for (let x = -200; x < 205; x += 25) coastXs.add(x)
  const coast = [...coastXs].sort((a, b) => a - b).map((x) => node(x, shore(x), 'coast'))
  chain(coast)
  // Each row end joins the coast road at the same x.
  for (const z of ROWS) {
    const e = rowEnd(z)
    if (e >= 205) continue
    const r = nodes.find((n) => n.tag === 'rowend' && n.z === z)
    const c = coast.reduce((best, n) => (Math.abs(n.x - e) < Math.abs(best.x - e) ? n : best))
    link(r, c)
  }
  for (const x of STREETS) {
    const list = byStreet.get(x).sort((a, b) => a.z - b.z)
    chain([node(x, NORTH + 4, 'north'), ...list, node(x, shore(x), 'coast')])
  }
  // The mountain pass leaves the west end of the -96 row.
  const pass = []
  for (let t = 0; t <= passLength - 10; t += 20) pass.push(node(gate(t), bend(t), t === 0 ? 'gate' : 'pass'))
  link(nodes.find((n) => n.tag === 'rowstart' && n.z === -96), pass[0])
  chain(pass)
  // Pine Hollow: the main street continues from the end of the pass.
  const crossAt = new Map(CROSS.map((c) => [c.x, node(c.x, MAIN_Z, 'hollow')]))
  chain([
    pass[pass.length - 1],
    node(MAIN.x0, MAIN_Z, 'hollow'),
    node(-930, MAIN_Z, 'hollow'),
    crossAt.get(-990),
    node(-1030, MAIN_Z, 'hollow'),
    crossAt.get(-1065),
    node(MAIN.x1 + 6, MAIN_Z, 'hollow'),
  ])
  for (const c of CROSS) {
    const mid = crossAt.get(c.x)
    chain([node(c.x, c.z0 + 6, 'hollow'), node(c.x, (c.z0 + MAIN_Z) / 2, 'hollow'), mid])
    if (c.z1 > MAIN_Z + 1) chain([mid, node(c.x, LANE.z, 'hollow'), node(c.x, c.z1 - 4, 'hollow')])
  }
  chain([node(LANE.x0, LANE.z, 'hollow'), node(LANE.x1, LANE.z, 'hollow')])
  // v19: over the bridge from 18th Street and round the Northwood loop.
  const [spur, loop] = graphLines()
  const north18 = nodes.find((n) => n.tag === 'north' && n.x === 18)
  const spurNodes = spur.map(([x, z]) => node(x, z, 'northwood'))
  chain([north18, ...spurNodes])
  const loopNodes = loop.slice(0, -1).map(([x, z]) => node(x, z, 'northwood'))
  chain([...loopNodes, loopNodes[0]])
  link(spurNodes[spurNodes.length - 1], loopNodes[0])

  // v21: the bridges, the mountain roads and the streets of both cities. These nodes know their height.
  const old = nodes.length
  const east = NODES.map(({ x, z, tag, y }) => {
    const n = { i: nodes.length, x, z, tag, y, links: [] }
    nodes.push(n)
    return n
  })
  for (const [a, b] of EDGES) link(east[a], east[b])
  for (const [k, x, z] of JOINS) {
    let best = null,
      bd = Infinity
    for (let i = 0; i < old; i++) {
      const d = Math.hypot(nodes[i].x - x, nodes[i].z - z)
      if (d < bd) {
        bd = d
        best = nodes[i]
      }
    }
    link(east[k], best)
  }

  function nearest(x, z, filter = null) {
    let best = null,
      bd = Infinity
    for (const n of nodes) {
      if (filter && !filter(n)) continue
      const d = (n.x - x) ** 2 + (n.z - z) ** 2
      if (d < bd) {
        bd = d
        best = n
      }
    }
    return best
  }
  // Dijkstra over a hundred or so nodes is cheap enough to run several times a second.
  function path(from, to) {
    const dist = new Float64Array(nodes.length).fill(Infinity),
      prev = new Int32Array(nodes.length).fill(-1),
      done = new Uint8Array(nodes.length)
    dist[from.i] = 0
    for (;;) {
      let u = -1,
        best = Infinity
      for (let i = 0; i < nodes.length; i++)
        if (!done[i] && dist[i] < best) {
          best = dist[i]
          u = i
        }
      if (u < 0 || u === to.i) break
      done[u] = 1
      for (const [n, d] of nodes[u].links)
        if (dist[u] + d < dist[n.i]) {
          dist[n.i] = dist[u] + d
          prev[n.i] = u
        }
    }
    if (dist[to.i] === Infinity) return null
    const out = []
    for (let i = to.i; i >= 0; i = prev[i]) out.push(nodes[i])
    return out.reverse()
  }
  return { nodes, edges, nearest, path }
}
