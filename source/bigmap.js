// Full-screen cartographic world atlas (N). The discovered-world fog and saved places remain
// gameplay-driven; this renderer only changes the presentation of the same world data.
import { drawWorld } from './dashboard.js'
import { GRID, LABELS, placesList, foundCount, mapSeen } from './explore.js'
import { bend } from './highlands.js'
import { BASIN } from './hollow.js'
import { ISLE, POND, ringPoint, kopjes, layout as savannaLayout } from './savanna.js'
import { NW, ROAD_LINES, BRIDGE, ZIP } from './northwood.js'
import { rallyCourse } from './rally.js'
import { lakePoint, SAMPLES as RIVER, trailLine } from './river.js'
import { along, LENGTH, LIFT } from './snowpeak.js'
import { drawEast } from './eastmap.js'
import { landAt } from './east.js'

const MAP = { x0: -1840, z0: -680, width: 2820, height: 1200 }
const CSS = `
#bigmap{position:fixed;inset:0;z-index:40;display:none;overflow:hidden;color:#e9eee6;font:13px/1.45 Inter,ui-sans-serif,system-ui,sans-serif;background:#07151a;isolation:isolate}
#bigmap.open{display:block}
#bigmap:before{content:"";position:absolute;inset:0;pointer-events:none;z-index:1;background:radial-gradient(ellipse at 48% 45%,transparent 48%,#020a0d55 100%),linear-gradient(180deg,#06121635,transparent 20%,transparent 78%,#06121655)}
#bigmap canvas{position:absolute;inset:0;width:100%;height:100%;cursor:grab;touch-action:none}
#bigmap canvas.drag{cursor:grabbing}
#bigmap .topbar{position:absolute;left:22px;top:20px;z-index:3;display:flex;align-items:center;gap:13px;pointer-events:none}
#bigmap .crest{width:38px;height:38px;display:grid;place-items:center;border:1px solid #d5c08a99;background:#102a29df;color:#e6c77f;font:700 18px Georgia,serif;box-shadow:0 8px 24px #0005}
#bigmap .eyebrow{font-size:9px;letter-spacing:.24em;text-transform:uppercase;color:#cbb77c;font-weight:750}
#bigmap .maptitle{font:600 22px/1.15 Georgia,'Times New Roman',serif;letter-spacing:.015em;color:#f0ead9;text-shadow:0 2px 10px #061317}
#bigmap .subtitle{margin-top:4px;color:#b8c5b8;font-size:10px;letter-spacing:.12em;text-transform:uppercase}
#bigmap .side{position:absolute;z-index:3;right:20px;top:20px;bottom:20px;width:274px;box-sizing:border-box;overflow:auto;padding:17px 17px 15px;background:linear-gradient(145deg,#102525ed,#09191ded);border:1px solid #d6c18a55;box-shadow:0 16px 55px #0006, inset 0 1px #ffffff0c;backdrop-filter:blur(16px)}
#bigmap .side:before{content:"";display:block;height:2px;background:linear-gradient(90deg,#d8bd78,#d8bd7840,transparent);margin:-17px -17px 15px}
#bigmap h2{margin:0;color:#f0ead9;font:600 17px Georgia,serif;letter-spacing:.02em}
#bigmap .side-kicker{margin:3px 0 14px;color:#a8b9ad;font-size:9px;letter-spacing:.17em;text-transform:uppercase}
#bigmap .progress-card{padding:12px 12px 11px;background:#ffffff08;border:1px solid #ffffff13;margin-bottom:14px}
#bigmap .progress-head{display:flex;justify-content:space-between;align-items:baseline;gap:8px}
#bigmap .progress-head strong{font-size:24px;line-height:1;color:#e9d49a;font-weight:600;font-variant-numeric:tabular-nums}
#bigmap .progress-head span{font-size:9px;letter-spacing:.12em;text-transform:uppercase;color:#aabbb0}
#bigmap .progress-track{height:4px;background:#ffffff17;margin:10px 0 7px;overflow:hidden}
#bigmap .progress-fill{height:100%;width:0;background:linear-gradient(90deg,#9b9b61,#ddc47c);box-shadow:0 0 12px #d7c27b66;transition:width .25s}
#bigmap .progress-meta{display:flex;justify-content:space-between;color:#a8b9ad;font-size:10px}
#bigmap .section-title{display:flex;align-items:center;gap:8px;margin:15px 0 7px;color:#d9ca9c;font-size:9px;letter-spacing:.2em;text-transform:uppercase;font-weight:750}
#bigmap .section-title:after{content:"";height:1px;flex:1;background:#ffffff20}
#bigmap ul{list-style:none;margin:0;padding:0}
#bigmap li{display:flex;align-items:center;gap:9px;padding:7px 2px;border-bottom:1px solid #ffffff0d;color:#d9e0d6;font-size:11px}
#bigmap li .pin{width:16px;height:16px;display:grid;place-items:center;flex:none;border:1px solid #cfb97899;border-radius:50%;color:#e6cf8f;font-size:9px}
#bigmap li.no{color:#84968f}
#bigmap li.no .pin{border-color:#81908a66;color:#899991}
#bigmap .legend{display:grid;grid-template-columns:1fr 1fr;gap:9px 8px;margin-top:9px;color:#b9c5b9;font-size:10px}
#bigmap .legend-item{display:flex;align-items:center;gap:7px;white-space:nowrap}
#bigmap .swatch{width:16px;height:5px;border-radius:5px;flex:none}
#bigmap .swatch.road{background:#d8c48e;box-shadow:0 0 0 1px #fff6}
#bigmap .swatch.trail{height:2px;background:#c39b67}
#bigmap .swatch.water{background:#42849a}
#bigmap .swatch.forest{height:10px;width:10px;border-radius:50%;background:#416548;border:1px solid #8ba17a}
#bigmap .swatch.snow{height:10px;width:10px;border-radius:50%;background:#d9e3df;border:1px solid #fff}
#bigmap .close{position:absolute;z-index:4;left:22px;bottom:20px;background:#102525e8;border:1px solid #d7c38b70;color:#f0ead9;padding:9px 14px;font:600 10px system-ui,sans-serif;letter-spacing:.11em;text-transform:uppercase;cursor:pointer;box-shadow:0 8px 24px #0005}
#bigmap .close:hover,#bigmap .map-controls button:hover{background:#1a3936;color:#f6d993;border-color:#e6cf8f}
#bigmap .help{position:absolute;z-index:3;left:22px;bottom:67px;padding:6px 9px;color:#cad4c9a8;background:#07191ab8;border:1px solid #ffffff15;font-size:9px;letter-spacing:.09em;text-transform:uppercase;pointer-events:none}
#bigmap .map-controls{position:absolute;z-index:4;right:316px;bottom:20px;display:flex;gap:6px}
#bigmap .map-controls button{width:34px;height:34px;background:#102525e8;border:1px solid #d7c38b66;color:#efe6cf;font:600 17px/1 system-ui,sans-serif;cursor:pointer;box-shadow:0 8px 24px #0005}
#bigmap .map-controls button.center{width:auto;padding:0 12px;font-size:9px;letter-spacing:.09em;text-transform:uppercase}
#bigmap .compass{position:absolute;right:316px;top:22px;z-index:3;width:38px;height:42px;display:grid;place-items:center;color:#e8d69f;text-shadow:0 2px 8px #000;font:700 15px Georgia,serif;pointer-events:none}
#bigmap .compass:before{content:"";position:absolute;inset:0;border:1px solid #d7c38b70;clip-path:polygon(50% 0,100% 100%,50% 76%,0 100%);background:#0e2828aa}
#bigmap .compass span{position:relative;margin-top:-9px}
#bigmap .scale{position:absolute;z-index:3;left:22px;top:82px;color:#e6e5d5;font-size:9px;letter-spacing:.1em;text-transform:uppercase;text-shadow:0 2px 5px #001}
#bigmap .scale:after{content:"";display:block;width:var(--scale-width,72px);height:5px;margin-top:5px;border-left:1px solid #f2e6c5;border-right:1px solid #f2e6c5;border-bottom:1px solid #f2e6c5}
@media(max-width:760px){#bigmap .side{top:auto;left:10px;right:10px;bottom:56px;width:auto;max-height:36vh;padding:11px 12px}#bigmap .side:before{margin:-11px -12px 10px}#bigmap .side-kicker,#bigmap .section-title,#bigmap .legend{display:none}#bigmap .progress-card{margin:8px 0 5px;padding:8px}#bigmap ul{display:grid;grid-template-columns:1fr 1fr;column-gap:10px}#bigmap li{padding:4px 1px;font-size:10px}#bigmap .close{left:10px;bottom:10px}#bigmap .help{display:none}#bigmap .map-controls{right:10px;bottom:10px}#bigmap .compass{right:14px;top:17px}#bigmap .topbar{left:12px;top:13px}#bigmap .maptitle{font-size:18px}#bigmap .scale{display:none}}
`

function hash2(x, z) {
  const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453123
  return s - Math.floor(s)
}
function drawContour(g, cx, cz, rx, rz, count, seed = 1, color = '#d6d3a0') {
  for (let n = 0; n < count; n++) {
    const t = (n + 1) / (count + 1), a = 1 + t * 0.2
    g.beginPath()
    for (let i = 0; i <= 160; i++) {
      const q = (i / 160) * Math.PI * 2
      const wobble = 1 + 0.035 * Math.sin(q * 3 + seed) + 0.022 * Math.cos(q * 5 + seed * 1.7) + 0.012 * Math.sin(q * 9 + seed * 2.1)
      const x = cx + Math.cos(q) * rx * t * wobble * a
      const z = cz + Math.sin(q) * rz * t * wobble * a
      if (i) g.lineTo(x, z)
      else g.moveTo(x, z)
    }
    g.closePath()
    g.strokeStyle = color
    g.globalAlpha = 0.12 + 0.035 * (n % 3)
    g.lineWidth = n % 4 === 0 ? 1.35 : 0.75
    g.stroke()
  }
  g.globalAlpha = 1
}
function drawTree(g, x, z, r, variant = 0) {
  g.save()
  g.translate(x, z)
  g.fillStyle = '#07181155'
  g.beginPath(); g.ellipse(1.8, 2.8, r * 1.15, r * .7, 0, 0, Math.PI * 2); g.fill()
  g.fillStyle = variant ? '#56734d' : '#355c43'
  g.strokeStyle = '#91a17a88'; g.lineWidth = .65
  g.beginPath(); g.moveTo(0, -r * 1.25); g.lineTo(r * .9, r * .72); g.lineTo(-r * .9, r * .72); g.closePath(); g.fill(); g.stroke()
  g.fillStyle = '#9aaa7a55'; g.beginPath(); g.moveTo(0, -r * 1.25); g.lineTo(0, r * .72); g.lineTo(r * .9, r * .72); g.closePath(); g.fill()
  g.restore()
}
function drawForestPatch(g, x0, z0, x1, z1, count, seed, radius = 5) {
  for (let n = 0; n < count; n++) {
    const x = x0 + hash2(seed + n * 1.7, seed * 3.1 + n) * (x1 - x0)
    const z = z0 + hash2(seed * 8.7 + n, seed + n * 2.2) * (z1 - z0)
    drawTree(g, x, z, radius * (.7 + hash2(n, seed) * .65), hash2(seed, n) > .7 ? 1 : 0)
  }
}
function strokePath(g, pts, color, width, dash = []) {
  g.beginPath()
  pts.forEach(([x, z], i) => (i ? g.lineTo(x, z) : g.moveTo(x, z)))
  g.strokeStyle = color; g.lineWidth = width; g.lineCap = g.lineJoin = 'round'; g.setLineDash(dash); g.stroke(); g.setLineDash([])
}
function drawAtlas(g, shore, streets, rows) {
  // Ocean depth bands and soft coastal shelf.
  const sea = g.createLinearGradient(-500, -450, 620, 440)
  sea.addColorStop(0, '#204f5c'); sea.addColorStop(.48, '#174653'); sea.addColorStop(1, '#103b49')
  g.fillStyle = sea; g.fillRect(-1860, -700, 2860, 1300)
  for (let n = 0; n < 7; n++) {
    g.beginPath()
    const y = -500 + n * 90
    g.ellipse(-380 + n * 58, y, 1040 - n * 55, 360 - n * 20, -.18, .05, Math.PI * 1.1)
    g.strokeStyle = '#8db4b355'; g.lineWidth = 1.2; g.stroke()
  }
  // Subtle sea-floor striation, deliberately low contrast beneath the fog layer.
  g.globalAlpha = .17
  for (let n = 0; n < 46; n++) {
    const x = -1190 + n * 48
    g.beginPath(); g.moveTo(x, -465); g.bezierCurveTo(x - 80, -230, x + 130, 20, x + 20, 230)
    g.strokeStyle = n % 2 ? '#a5c6bd' : '#0b2e3b'; g.lineWidth = 1; g.stroke()
  }
  g.globalAlpha = 1

  // Draw the geographic base at a slightly more intentional atlas palette.
  drawWorld(g, shore, streets, rows)

  // A shaded, textured town landmass and beach edge.
  const town = g.createLinearGradient(-100, -320, 180, 100)
  town.addColorStop(0, '#6c7650'); town.addColorStop(.55, '#536746'); town.addColorStop(1, '#334d3d')
  g.fillStyle = town; g.beginPath(); g.moveTo(-250, -327); g.lineTo(222, -327)
  for (let x = 222; x >= -250; x -= 3) g.lineTo(x, shore(x) + 5)
  g.closePath(); g.fill()
  // Coastal dune/shoreline highlight.
  g.beginPath(); for (let x = -250; x <= 222; x += 3) g.lineTo(x, shore(x) + 5)
  g.strokeStyle = '#d9c99a'; g.lineWidth = 7; g.stroke()
  g.strokeStyle = '#f1e5c0aa'; g.lineWidth = 1.1; g.stroke()

  // Pine Hollow basin and the highlands, with terrain rings and shaded ridge zones.
  const high = g.createRadialGradient(-690, -180, 45, -690, -180, 610)
  high.addColorStop(0, '#3b6547'); high.addColorStop(.6, '#2e543e'); high.addColorStop(1, '#203e32')
  g.fillStyle = high; g.beginPath()
  g.moveTo(-1150, -430); g.lineTo(-1015, -447); g.lineTo(-865, -426); g.lineTo(-720, -441); g.lineTo(-560, -418); g.lineTo(-410, -432); g.lineTo(-251, -430)
  g.lineTo(-260, -305); g.lineTo(-247, -185); g.lineTo(-261, -62); g.lineTo(-245, 72); g.lineTo(-263, 200)
  g.lineTo(-455, 208); g.lineTo(-635, 193); g.lineTo(-815, 207); g.lineTo(-1004, 187); g.lineTo(-1155, 171); g.closePath(); g.fill()
  drawContour(g, -1060, -315, 205, 145, 10, 4, '#c1d0ad')
  drawContour(g, -760, -160, 220, 155, 7, 9, '#b8c79e')
  drawContour(g, -580, -160, 165, 145, 6, 13, '#aebd92')
  drawContour(g, BASIN.x, BASIN.z, 185, 130, 7, 11, '#c9c29a')
  // Snow cap and a few rocky high points.
  g.fillStyle = '#aebfbb'; g.globalAlpha = .12
  g.beginPath(); g.ellipse(-1065, -326, 106, 68, -.42, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1
  for (let n = 0; n < 18; n++) {
    const x = -1145 + hash2(n, 31) * 180, z = -390 + hash2(n, 75) * 140
    g.fillStyle = n % 3 ? '#aebdb4' : '#e0e5dc'; g.globalAlpha = .3
    g.beginPath(); g.moveTo(x, z - 5); g.lineTo(x + 8, z + 5); g.lineTo(x - 8, z + 5); g.closePath(); g.fill()
  }
  g.globalAlpha = 1

  // Northwood forest valley; canopy marks are clustered but keep the road corridor legible.
  const north = g.createLinearGradient(-200, -650, 180, -390)
  north.addColorStop(0, '#254b3a'); north.addColorStop(1, '#315b43')
  g.fillStyle = north; g.fillRect(NW.x0 - 48, NW.z0 - 24, NW.x1 - NW.x0 + 96, NW.z1 - NW.z0 + 30)
  g.strokeStyle = '#a8bd8a55'; g.lineWidth = 1.2; g.strokeRect(NW.x0 - 48, NW.z0 - 24, NW.x1 - NW.x0 + 96, NW.z1 - NW.z0 + 30)
  drawForestPatch(g, -180, -630, 175, -410, 190, 19, 5.2)
  // Verdant Pass woodland ribbons and treelines.
  drawForestPatch(g, -880, -345, -700, -205, 105, 41, 5.5)
  drawForestPatch(g, -820, -115, -680, 20, 65, 43, 4.5)
  drawForestPatch(g, -510, -310, -310, -180, 68, 61, 4.6)
  drawForestPatch(g, -495, -5, -320, 95, 43, 67, 4.2)

  // Amberveld: warm dry-grass palette, irregular island edge, acacia-like tree symbols.
  const isle = g.createRadialGradient(ISLE.x - 45, ISLE.z - 55, 18, ISLE.x, ISLE.z, 285)
  isle.addColorStop(0, '#8c8150'); isle.addColorStop(.65, '#777044'); isle.addColorStop(1, '#4e6040')
  g.beginPath(); for (let i = 0; i <= 100; i++) { const [x, z] = ringPoint(i / 100 * Math.PI * 2, 1); i ? g.lineTo(x, z) : g.moveTo(x, z) } g.closePath(); g.fillStyle = isle; g.fill()
  g.strokeStyle = '#e2d2a4'; g.lineWidth = 7; g.stroke()
  g.strokeStyle = '#f2dfad88'; g.lineWidth = 1.2; g.stroke()
  for (let n = 0; n < 44; n++) {
    const a = hash2(n, 18) * Math.PI * 2, r = Math.sqrt(hash2(n, 28)) * .82
    const x = ISLE.x + Math.cos(a) * ISLE.rx * r, z = ISLE.z + Math.sin(a) * ISLE.rz * r
    if (Math.hypot((x - POND.x) / 1.5, (z - POND.z) / 1.5) < POND.r * .85) continue
    g.fillStyle = '#344a34aa'; g.beginPath(); g.arc(x, z, 4.1, 0, Math.PI * 2); g.fill()
    g.fillStyle = '#b6a96e'; g.beginPath(); g.arc(x - 1, z - 1.5, 2.7, 0, Math.PI * 2); g.fill()
  }
  // Kopjes and waterhole rings.
  for (const p of kopjes()) { g.fillStyle = '#7f786a'; g.beginPath(); g.ellipse(p.x, p.z, p.r * 1.2, p.r * .8, -.3, 0, 6.283); g.fill(); g.strokeStyle = '#c1b7a0aa'; g.lineWidth = 1; g.stroke() }
  g.fillStyle = '#286779'; g.beginPath(); g.arc(POND.x, POND.z, POND.r * 1.18, 0, 6.283); g.fill()
  g.strokeStyle = '#b9c5a0'; g.lineWidth = 2; g.beginPath(); g.arc(POND.x, POND.z, POND.r * 1.18, 0, 6.283); g.stroke()

  // Waterways, lake, camp cove, bridge and road hierarchy.
  g.strokeStyle = '#0e3442'; g.lineWidth = 13; g.lineCap = g.lineJoin = 'round'
  g.beginPath(); RIVER.forEach((p, i) => (i ? g.lineTo(p.x, p.z) : g.moveTo(p.x, p.z))); g.stroke()
  g.strokeStyle = '#4d91a0'; g.lineWidth = 6
  g.beginPath(); RIVER.forEach((p, i) => (i ? g.lineTo(p.x, p.z) : g.moveTo(p.x, p.z))); g.stroke()
  g.strokeStyle = '#a4ccd0'; g.lineWidth = 1.2; g.globalAlpha = .65
  g.beginPath(); RIVER.forEach((p, i) => (i ? g.lineTo(p.x, p.z) : g.moveTo(p.x, p.z))); g.stroke(); g.globalAlpha = 1
  g.fillStyle = '#286779'; g.beginPath(); for (let i = 0; i <= 72; i++) { const [x, z] = lakePoint(i / 72 * Math.PI * 2, 1); i ? g.lineTo(x, z) : g.moveTo(x, z) } g.closePath(); g.fill()
  g.strokeStyle = '#8ab4b8'; g.lineWidth = 2; g.stroke()
  // Main cross-region highway with dark casing, pale pavement and fine centre dash.
  const highway = [[-198, -96]]
  for (let t = 0; t <= 660; t += 3) highway.push([-217 - t, bend(t)])
  strokePath(g, highway, '#142a2b', 13)
  strokePath(g, highway, '#d5c18b', 8)
  strokePath(g, highway, '#f5e3b1', 1, [7, 8])
  // Causeway to the savanna island.
  strokePath(g, [[-1112, -95.1], [-1318, -95.1]], '#132c30', 12)
  strokePath(g, [[-1112, -95.1], [-1318, -95.1]], '#d8c89c', 7)
  // Village and island trails.
  strokePath(g, trailLine(), '#172e32', 7); strokePath(g, trailLine(), '#c2a577', 3)
  // Pine Hollow main road and northwood loop.
  strokePath(g, [[-877, -95.1], [-1112, -95.1]], '#1b3032', 10)
  strokePath(g, [[-877, -95.1], [-1112, -95.1]], '#b9aa84', 5)
  for (const line of ROAD_LINES) { strokePath(g, line, '#122b2d', 10); strokePath(g, line, '#c8b98e', 5) }
  // Town grid streets, refined as secondary roads.
  g.strokeStyle = '#243c3e'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath()
  for (const x of streets) { g.moveTo(x, -274); g.lineTo(x, shore(x)) }
  for (const z of rows) { g.moveTo(-217, z); g.lineTo(Math.min(211, Math.sqrt((18 - z) / 0.00208) - 42), z) }
  g.stroke(); g.strokeStyle = '#8c9d8f'; g.lineWidth = 2; g.stroke()
  // Ski run and chairlift.
  const ski = []; for (let s = 0; s <= LENGTH; s += 4) { const p = along(s); ski.push([p.x, p.z]) }
  strokePath(g, ski, '#e3e9e1', 8); strokePath(g, ski, '#ffffff', 2)
  strokePath(g, [[LIFT.bottom[0], LIFT.bottom[1]], [LIFT.top[0], LIFT.top[1]]], '#e2d5a5', 1.5, [4, 5])
  // Bridge deck and shore-side piers.
  strokePath(g, [[BRIDGE.x, BRIDGE.z0], [BRIDGE.x, BRIDGE.z1]], '#203b3d', 12)
  strokePath(g, [[BRIDGE.x, BRIDGE.z0], [BRIDGE.x, BRIDGE.z1]], '#d7c99c', 7)

  // v21: the cities and the mountain roads across the water.
  drawEast(g)
  for (let n = 0; n < 230; n++) {
    const x = 310 + hash2(n, 411) * 620, z = -560 + hash2(n, 519) * 780
    if (hash2(n, 77) < .8 && landAt(x, z) > 2 && Math.hypot(x - 540, z + 92) > 62) drawTree(g, x, z, 3.6, n % 5 === 0 ? 1 : 0)
  }
  drawEast(g, { roadsOnly: true })

  // Subtle land texture, then a crisp atlas border around key areas.
  g.globalAlpha = .1
  for (let n = 0; n < 2000; n++) {
    const x = -1140 + hash2(n, 93) * 2100, z = -630 + hash2(n, 151) * 1130
    g.fillStyle = n % 2 ? '#e0d6a3' : '#071e1c'; g.fillRect(x, z, 1.3, 1.3)
  }
  g.globalAlpha = 1
}

export function createBigMap({ shore, streets, rows }) {
  if (typeof document === 'undefined') return { open: false, toggle() {}, draw() {} }
  const style = document.createElement('style')
  style.textContent = CSS
  document.head.append(style)
  const root = document.createElement('div')
  root.id = 'bigmap'
  root.innerHTML = `<canvas aria-label="Harbor Point world atlas"></canvas>
    <div class="topbar"><div class="crest">H</div><div><div class="eyebrow">The coastal county · survey atlas</div><div class="maptitle">Harbor Point</div><div class="subtitle">World map&nbsp; / &nbsp;Two cities edition</div></div></div>
    <div class="scale">Cartographic survey · 1 grid = 100 m</div>
    <div class="compass"><span>N</span></div>
    <div class="side"><h2>World atlas</h2><div class="side-kicker">Explore the coast, highlands &amp; cities</div>
      <div class="progress-card"><div class="progress-head"><strong class="percent">0%</strong><span>World explored</span></div><div class="progress-track"><div class="progress-fill"></div></div><div class="progress-meta"><span class="places">0 / 20 places found</span><span class="area">0% mapped</span></div></div>
      <div class="section-title">Discoveries</div><ul></ul>
      <div class="section-title">Map legend</div><div class="legend"><div class="legend-item"><i class="swatch road"></i>Major roads</div><div class="legend-item"><i class="swatch trail"></i>Trails</div><div class="legend-item"><i class="swatch water"></i>Rivers &amp; lakes</div><div class="legend-item"><i class="swatch forest"></i>Woodland</div><div class="legend-item"><i class="swatch snow"></i>Alpine terrain</div></div>
    </div>
    <div class="map-controls"><button class="zoom-out" aria-label="Zoom out">−</button><button class="zoom-in" aria-label="Zoom in">+</button><button class="center">Center on Nico</button></div>
    <button class="close">Close atlas&nbsp; · &nbsp;N</button><div class="help">Drag to pan&nbsp; · &nbsp;Scroll to zoom&nbsp; · &nbsp;Esc to close</div>`
  document.body.append(root)
  const canvas = root.querySelector('canvas'), k = canvas.getContext('2d')
  const RES = 1.6
  const world = document.createElement('canvas')
  world.width = MAP.width * RES; world.height = MAP.height * RES
  {
    const g = world.getContext('2d')
    g.scale(RES, RES)
    g.translate(-MAP.x0, -MAP.z0)
    drawAtlas(g, shore, streets, rows)
  }
  // v20: the fog covers the whole atlas, so the outer lands (Amberveld, Northwood) stay hidden
  // until visited and the edge of the explored grid fades out instead of ending in a box.
  const FC = Math.ceil(MAP.width / GRID.cell), FR = Math.ceil(MAP.height / GRID.cell)
  const fog = document.createElement('canvas'); fog.width = FC; fog.height = FR
  const fg = fog.getContext('2d'), fimg = fg.createImageData(FC, FR)
  const soft = document.createElement('canvas'); soft.width = FC * 4; soft.height = FR * 4
  const sg = soft.getContext('2d')
  let open = false, zoom = 1, cx = 0, cz = 0, drag = null, fogStamp = -1, onClose = null, latestPlayer = null
  function paintFog(f, regions) {
    for (let j = 0; j < FR; j++) for (let i = 0; i < FC; i++) {
      const o = (j * FC + i) * 4
      fimg.data[o] = 5; fimg.data[o + 1] = 17; fimg.data[o + 2] = 22
      fimg.data[o + 3] = mapSeen(f, regions, MAP.x0 + (i + 0.5) * GRID.cell, MAP.z0 + (j + 0.5) * GRID.cell) ? 0 : 242
    }
    fg.putImageData(fimg, 0, 0)
    sg.clearRect(0, 0, soft.width, soft.height)
    sg.filter = 'blur(9px)'; sg.imageSmoothingEnabled = true
    sg.drawImage(fog, -2, -2, soft.width + 4, soft.height + 4); sg.filter = 'none'
  }
  const sideReserve = () => (canvas.clientWidth > 760 ? 310 : 0) * (devicePixelRatio || 1)
  const scale = () => Math.min((canvas.width - sideReserve()) / MAP.width, canvas.height / MAP.height) * zoom
  canvas.addEventListener('pointerdown', (e) => {
    drag = { x: e.clientX, y: e.clientY, cx, cz }; canvas.classList.add('drag'); canvas.setPointerCapture(e.pointerId)
  })
  canvas.addEventListener('pointermove', (e) => {
    if (!drag) return
    const s = scale() / (devicePixelRatio || 1)
    cx = drag.cx - (e.clientX - drag.x) / s; cz = drag.cz - (e.clientY - drag.y) / s
  })
  const up = () => { drag = null; canvas.classList.remove('drag') }
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up)
  canvas.addEventListener('wheel', (e) => { e.preventDefault(); zoom = Math.min(8, Math.max(1, zoom * (e.deltaY < 0 ? 1.18 : 1 / 1.18))) }, { passive: false })
  root.querySelector('.close').addEventListener('click', () => api.toggle(false))
  root.querySelector('.zoom-in').addEventListener('click', () => { zoom = Math.min(8, zoom * 1.25) })
  root.querySelector('.zoom-out').addEventListener('click', () => { zoom = Math.max(1, zoom / 1.25) })
  root.querySelector('.center').addEventListener('click', () => { if (latestPlayer) { cx = latestPlayer.x; cz = latestPlayer.z; zoom = Math.max(zoom, 1.8) } })
  const api = {
    get open() { return open },
    toggle(show = !open, at = null, closed = null) {
      open = show; root.classList.toggle('open', open)
      if (open) { if (at) { cx = at.x; cz = at.z } else { cx = MAP.x0 + MAP.width / 2; cz = MAP.z0 + MAP.height / 2 } zoom = 1; fogStamp = -1; onClose = closed }
      else if (onClose) onClose()
    },
    zoomBy(f) { zoom = Math.min(8, Math.max(1, zoom * f)) },
    draw({ fog: f, save, player, heading, blips, stamp }) {
      if (!open) return
      latestPlayer = player
      const dpr = devicePixelRatio || 1
      const cw = Math.round(canvas.clientWidth * dpr), ch = Math.round(canvas.clientHeight * dpr)
      if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch }
      if (fogStamp !== stamp) { paintFog(f, save.regions); fogStamp = stamp }
      const reserved = canvas.clientWidth > 760 ? 310 * dpr : 0
      const contentWidth = cw - reserved, mapCenterX = contentWidth / 2
      const s = Math.min(contentWidth / MAP.width, ch / MAP.height) * zoom, hw = contentWidth / s / 2, hh = ch / s / 2
      cx = Math.min(MAP.x0 + MAP.width - Math.min(hw, MAP.width / 2), Math.max(MAP.x0 + Math.min(hw, MAP.width / 2), cx))
      cz = Math.min(MAP.z0 + MAP.height - Math.min(hh, MAP.height / 2), Math.max(MAP.z0 + Math.min(hh, MAP.height / 2), cz))
      k.setTransform(1, 0, 0, 1, 0, 0); k.fillStyle = '#07151a'; k.fillRect(0, 0, cw, ch)
      k.setTransform(s, 0, 0, s, mapCenterX - cx * s, ch / 2 - cz * s)
      k.imageSmoothingEnabled = true; k.drawImage(world, MAP.x0, MAP.z0, MAP.width, MAP.height); k.drawImage(soft, MAP.x0, MAP.z0, FC * GRID.cell, FR * GRID.cell)
      const revealed = (x, z) => mapSeen(f, save.regions, x, z)
      // Coordinate graticule and subtle map labels.
      k.strokeStyle = '#e4e2ca13'; k.lineWidth = 1 / s
      for (let x = -1800; x <= 980; x += 100) { k.beginPath(); k.moveTo(x, -680); k.lineTo(x, 520); k.stroke() }
      for (let z = -600; z <= 500; z += 100) { k.beginPath(); k.moveTo(-1840, z); k.lineTo(980, z); k.stroke() }
      k.textAlign = 'center'
      for (const [name, x, z, size] of LABELS) {
        if (!revealed(x, z)) continue
        k.save(); k.shadowColor = '#061213'; k.shadowBlur = 8
        k.font = `600 ${size}px Georgia,serif`; k.lineWidth = size / 3; k.strokeStyle = '#081a1bdc'; k.strokeText(name.toUpperCase(), x, z)
        k.fillStyle = '#f1ead6'; k.fillText(name.toUpperCase(), x, z); k.restore()
      }
      // Regional callouts and survey annotations only appear as ground is discovered.
      const callouts = [['THE NORTHERN WOODS', 5, -590], ['SILVERRUN VALLEY', -650, -285], ['PINE HOLLOW', -995, -36], ['AMBERVELD RESERVE', -1560, -5]]
      for (const [name, x, z] of callouts) if (revealed(x, z)) {
        k.font = '700 8px system-ui'; k.letterSpacing = '2px'; k.fillStyle = '#e0d6b58a'; k.fillText(name, x, z)
      }
      const px = (x, z) => [mapCenterX + (x - cx) * s, ch / 2 + (z - cz) * s]
      root.querySelector('.scale').style.setProperty('--scale-width', `${100 * s}px`)
      k.setTransform(1, 0, 0, 1, 0, 0); const u = dpr
      // v20 landmarks: the lighthouse, the zipline and the rally arch, drawn at screen size.
      {
        const L = savannaLayout(), lh = L.lighthouse, st = rallyCourse(L).start
        k.save(); k.textAlign = 'center'; k.shadowColor = '#061213'; k.shadowBlur = 4 * u
        if (revealed(ZIP.a[0], ZIP.a[1])) {
          const [ax, ay] = px(ZIP.a[0], ZIP.a[1]), [bx, by] = px(ZIP.b[0], ZIP.b[1])
          k.setLineDash([5 * u, 4 * u]); k.strokeStyle = '#f3d88fcc'; k.lineWidth = 1.6 * u
          k.beginPath(); k.moveTo(ax, ay); k.lineTo(bx, by); k.stroke(); k.setLineDash([])
        }
        for (const [x, z, glyph, label] of [[ZIP.a[0], ZIP.a[1], '▲', 'Zipline'], [lh.x, lh.z, '✦', 'Lighthouse'], [st.x, st.z, '⚑', 'Rally']]) {
          if (!revealed(x, z)) continue
          const [sx, sy] = px(x, z)
          k.font = `700 ${13 * u}px system-ui`; k.fillStyle = '#f3d88f'; k.fillText(glyph, sx, sy + 4 * u)
          k.font = `600 ${9 * u}px system-ui`; k.fillStyle = '#efe6cc'; k.fillText(label.toUpperCase(), sx, sy + 17 * u)
        }
        k.restore()
      }
      // Blips use a restrained brass/ivory atlas treatment.
      for (const b of blips || []) {
        if (b.kind === 'zone' || !revealed(b.x, b.z)) continue
        const [x, y] = px(b.x, b.z)
        k.save(); k.shadowColor = '#071114'; k.shadowBlur = 5 * u
        if (b.kind === 'target' || b.kind === 'next') {
          k.beginPath(); k.arc(x, y, 7 * u, 0, 6.284); k.fillStyle = '#e8c978'; k.fill(); k.lineWidth = 1.5 * u; k.strokeStyle = '#102b2b'; k.stroke()
          k.beginPath(); k.arc(x, y, 12 * u, 0, 6.284); k.strokeStyle = '#f0d99b99'; k.stroke()
        } else {
          k.fillStyle = '#d9c48e'; k.strokeStyle = '#102829'; k.lineWidth = 2 * u; k.beginPath(); k.arc(x, y, 5 * u, 0, 6.284); k.fill(); k.stroke()
        }
        k.restore()
      }
      for (const p of placesList()) {
        const got = !!save.found[p.id]
        if (!got && !revealed(p.x, p.z)) continue
        const [x, y] = px(p.x, p.z)
        k.save(); k.shadowColor = '#071114'; k.shadowBlur = 5 * u
        k.beginPath(); k.arc(x, y, got ? 7 * u : 5 * u, 0, 6.284)
        k.fillStyle = got ? '#e9c978' : '#dce2d4'; k.fill(); k.lineWidth = 1.5 * u; k.strokeStyle = '#16302d'; k.stroke()
        k.fillStyle = '#132622'; k.font = `bold ${got ? 9 : 8}px system-ui`; k.textAlign = 'center'; k.fillText(got ? '★' : '?', x, y + 3 * u); k.restore()
      }
      // Player marker.
      const [x, y] = px(player.x, player.z)
      k.save(); k.translate(x, y); k.rotate(heading); k.shadowColor = '#000'; k.shadowBlur = 8 * u
      k.beginPath(); k.arc(0, 0, 10 * u, 0, 6.284); k.fillStyle = '#0d292b'; k.fill()
      k.beginPath(); k.moveTo(0, -13 * u); k.lineTo(8 * u, 8 * u); k.lineTo(0, 4 * u); k.lineTo(-8 * u, 8 * u); k.closePath()
      k.fillStyle = '#f1d17b'; k.strokeStyle = '#102626'; k.lineWidth = 2 * u; k.fill(); k.stroke(); k.restore()
      // Progress panel.
      const list = placesList(), found = foundCount(save), explored = Math.round(f.explored() * 100)
      const percent = root.querySelector('.percent'), meta = root.querySelector('.places'), area = root.querySelector('.area'), fill = root.querySelector('.progress-fill')
      const ul = root.querySelector('ul'), signature = `${found}|${list.map(p => save.found[p.id] ? 1 : 0).join('')}`
      if (percent.textContent !== `${explored}%`) { percent.textContent = `${explored}%`; area.textContent = `${explored}% mapped`; fill.style.width = `${explored}%` }
      meta.textContent = `${found} / ${list.length} places found`
      if (ul.dataset.signature !== signature) {
        ul.dataset.signature = signature
        ul.innerHTML = list.map(p => save.found[p.id] ? `<li><span class="pin">★</span>${p.name}</li>` : `<li class="no"><span class="pin">?</span>Not found yet</li>`).join('')
      }
    },
  }
  return api
}
