import { engine } from './sound.js'
import { bend } from './highlands.js'
import { MAIN, MAIN_Z, CROSS, LANE, NAME, basinE } from './hollow.js'
import { along, LENGTH, LIFT, NAME as PEAK } from './snowpeak.js'
import * as T from 'three'
import { drawEast, eastNear, eastName } from './eastmap.js'
import { ringPoint, POND, kopjes, layout, CAUSEWAY } from './savanna.js'
import { NW, ROAD_LINES, BRIDGE } from './northwood.js'
import { SAMPLES as RIVER, lakePoint, trailLine, CAMP } from './river.js'
// The whole world's ground, water and roads, in world metres (the caller sets the transform).
export function drawWorld(k, shore, streets, rows) {
  function land(pad, c) {
    k.fillStyle = c
    k.beginPath()
    k.moveTo(-250, -327)
    k.lineTo(222, -327)
    for (let j = 222; j >= -250; j -= 4) k.lineTo(j, shore(j) + pad)
    k.fill()
  }
  land(36, '#b2a889')
  land(5, '#293b43')
  k.fillStyle = '#254333'
  k.beginPath()
  k.moveTo(-1150, -430)
  k.lineTo(-1015, -447)
  k.lineTo(-865, -426)
  k.lineTo(-720, -441)
  k.lineTo(-560, -418)
  k.lineTo(-410, -432)
  k.lineTo(-251, -430)
  k.lineTo(-260, -305)
  k.lineTo(-247, -185)
  k.lineTo(-261, -62)
  k.lineTo(-245, 72)
  k.lineTo(-263, 200)
  k.lineTo(-455, 208)
  k.lineTo(-635, 193)
  k.lineTo(-815, 207)
  k.lineTo(-1004, 187)
  k.lineTo(-1155, 171)
  k.closePath()
  k.fill()
  // v19: Northwood, its wooded slopes, the bridge and the loop road.
  k.fillStyle = '#2b4a35'
  k.fillRect(NW.x0 - 60, NW.z0 - 70, NW.x1 - NW.x0 + 120, NW.z1 - NW.z0 + 70)
  k.fillStyle = '#21402c'
  k.fillRect(NW.x0, NW.z0, NW.x1 - NW.x0, NW.z1 - NW.z0)
  k.strokeStyle = '#81989d'
  k.lineWidth = 6
  k.lineCap = k.lineJoin = 'round'
  for (const line of ROAD_LINES) {
    k.beginPath()
    line.forEach(([x, z], i) => (i ? k.lineTo(x, z) : k.moveTo(x, z)))
    k.stroke()
  }
  k.strokeStyle = '#c9c4b6'
  k.lineWidth = 9
  k.beginPath()
  k.moveTo(BRIDGE.x, BRIDGE.z0)
  k.lineTo(BRIDGE.x, BRIDGE.z1)
  k.stroke()
  k.strokeStyle = '#ffffff10'
  k.lineWidth = 0.8
  for (let i = 0; i < 10; i++) {
    k.beginPath()
    k.ellipse(-540, -195, 170 + i * 16, 86 + i * 10, 0.45, 0, Math.PI * 2)
    k.stroke()
  }
  // Silverrun River, Otter Lake and the trail down to the camp.
  k.strokeStyle = '#266174'
  k.lineCap = k.lineJoin = 'round'
  for (let i = 0; i + 4 < RIVER.length; i += 4) {
    const a = RIVER[i],
      b = RIVER[i + 4]
    k.lineWidth = Math.max(3, a.W * 2)
    k.beginPath()
    k.moveTo(a.x, a.z)
    k.lineTo(b.x, b.z)
    k.stroke()
  }
  k.fillStyle = '#266174'
  k.beginPath()
  for (let i = 0; i <= 48; i++) {
    const [x, z] = lakePoint((i / 48) * Math.PI * 2, 1)
    i ? k.lineTo(x, z) : k.moveTo(x, z)
  }
  k.fill()
  k.strokeStyle = '#b9a984'
  k.lineWidth = 4
  k.beginPath()
  trailLine().forEach(([x, z], i) => (i ? k.lineTo(x, z) : k.moveTo(x, z)))
  k.stroke()
  k.fillStyle = '#b9a984'
  k.beginPath()
  k.arc(CAMP.x, CAMP.z, CAMP.r * 0.8, 0, 6.284)
  k.fill()
  k.lineCap = k.lineJoin = 'round'
  k.lineWidth = 5
  k.strokeStyle = '#81989d'
  k.beginPath()
  for (let j of streets) {
    k.moveTo(j, -274)
    k.lineTo(j, shore(j))
  }
  for (let j of rows) {
    k.moveTo(-217, j)
    k.lineTo(Math.min(211, Math.sqrt((18 - j) / 0.00208) - 42), j)
  }
  k.stroke()
  k.strokeStyle = '#eeeadd'
  k.lineWidth = 7
  k.beginPath()
  for (let j = -215; j < 205; j += 3) k.lineTo(j, shore(j))
  k.stroke()
  k.strokeStyle = '#efbd55'
  k.beginPath()
  k.moveTo(-198, -96)
  for (let t = 0; t <= 660; t += 3) k.lineTo(-217 - t, bend(t))
  k.stroke()
  // Pine Hollow's streets.
  k.strokeStyle = '#81989d'
  k.lineWidth = 6
  k.beginPath()
  k.moveTo(MAIN.x0, MAIN_Z)
  k.lineTo(MAIN.x1, MAIN_Z)
  for (const c of CROSS) {
    k.moveTo(c.x, c.z0)
    k.lineTo(c.x, c.z1)
  }
  k.moveTo(LANE.x0, LANE.z)
  k.lineTo(LANE.x1, LANE.z)
  k.stroke()
  // The ski run on Snowcap Peak, and the chairlift beside it.
  k.strokeStyle = '#f4f8ff'
  k.lineWidth = 10
  k.beginPath()
  for (let s = 0; s <= LENGTH; s += 4) {
    const a = along(s)
    k.lineTo(a.x, a.z)
  }
  k.stroke()
  k.strokeStyle = '#3a3f45'
  k.lineWidth = 1.6
  k.setLineDash([4, 3])
  k.beginPath()
  k.moveTo(LIFT.bottom[0], LIFT.bottom[1])
  k.lineTo(LIFT.top[0], LIFT.top[1])
  k.stroke()
  k.setLineDash([])
  // v18: Amberveld, the causeway out to it, the safari track and the waterhole.
  const ring = (e, fill) => {
    k.fillStyle = fill
    k.beginPath()
    for (let i = 0; i <= 72; i++) {
      const [x, z] = ringPoint((i / 72) * Math.PI * 2, e)
      i ? k.lineTo(x, z) : k.moveTo(x, z)
    }
    k.fill()
  }
  ring(1.04, '#b2a889')
  ring(0.97, '#6b6436')
  k.fillStyle = '#266174'
  k.beginPath()
  k.arc(POND.x, POND.z, POND.r, 0, 6.284)
  k.fill()
  k.fillStyle = '#8d8478'
  for (const c of kopjes()) {
    k.beginPath()
    k.arc(c.x, c.z, c.r * 0.9, 0, 6.284)
    k.fill()
  }
  k.strokeStyle = '#a8825a'
  k.lineWidth = 3.5
  for (const line of [layout().loop, layout().spur]) {
    k.beginPath()
    line.forEach(([x, z], i) => (i ? k.lineTo(x, z) : k.moveTo(x, z)))
    k.stroke()
  }
  k.strokeStyle = '#81989d'
  k.lineWidth = 8
  k.beginPath()
  k.moveTo(MAIN.x1, MAIN_Z)
  k.lineTo(CAUSEWAY.x1, MAIN_Z)
  k.stroke()
}
export function dashboard({ $, shore, streets, rows }) {
  let gear = 0
  const ctx = $('#map').getContext('2d'),
    pointer = new T.Vector3()
  let last = -5,
    timeout
  function map(p, cam, cars, blips, t) {
    const k = ctx,
      { x, z } = p
    cam.getWorldDirection(pointer)
    const a = Math.atan2(pointer.z, pointer.x)
    k.setTransform(1, 0, 0, 1, 0, 0)
    k.fillStyle = '#266174'
    k.fillRect(0, 0, 360, 360)
    k.translate(180, 180)
    k.rotate(-a - Math.PI / 2)
    k.scale(1.94, 1.94)
    k.translate(-x, -z)
    drawWorld(k, shore, streets, rows)
    if (eastNear(x, z, 95)) drawEast(k, { edge: '#1a2c33', road: '#d8cfae', street: '#9fb0b2' })
    for (let car of cars) {
      const { x: cx, z: cz } = car.body.position
      if (Math.hypot(x - cx, z - cz) > 95) continue
      const cop = car.state === 'police'
      k.fillStyle = cop
        ? Math.floor(t * 4) % 2
          ? '#ff3b3b'
          : '#3b6bff'
        : car.state === 'racer'
          ? '#ff9a3c'
          : car.state
            ? '#ffe8a1'
            : '#10242c'
      k.beginPath()
      k.arc(cx, cz, cop ? 2.6 : 1.68, 0, 6.284)
      k.fill()
    }
    // Blips: mission starts, objectives and services. Far ones sit on the rim of the map.
    const rot = -a - Math.PI / 2,
      cr = Math.cos(rot),
      sr = Math.sin(rot)
    k.setTransform(1, 0, 0, 1, 0, 0)
    // Turf zones first, as tinted circles under everything else.
    for (const b of blips || []) {
      if (b.kind !== 'zone') continue
      const dx = (b.x - x) * 1.94,
        dz = (b.z - z) * 1.94
      const sx = dx * cr - dz * sr + 180,
        sy = dx * sr + dz * cr + 180
      if (Math.hypot(sx - 180, sy - 180) > 152 + b.r * 1.94) continue
      k.globalAlpha = 0.28
      k.fillStyle = b.color
      k.beginPath()
      k.arc(sx, sy, b.r * 1.94, 0, 6.284)
      k.fill()
      k.globalAlpha = 0.8
      k.lineWidth = 2
      k.strokeStyle = b.color
      k.stroke()
      k.globalAlpha = 1
    }
    for (const b of blips || []) {
      if (b.kind === 'zone') continue
      const dx = (b.x - x) * 1.94,
        dz = (b.z - z) * 1.94
      let sx = dx * cr - dz * sr,
        sy = dx * sr + dz * cr
      const d = Math.hypot(sx, sy),
        rim = 152
      if (d > rim) {
        if (!b.edge) continue
        sx *= rim / d
        sy *= rim / d
      }
      sx += 180
      sy += 180
      k.lineWidth = 4
      k.strokeStyle = '#0d1d25'
      k.fillStyle = b.color
      k.beginPath()
      if (b.kind === 'target') {
        k.arc(sx, sy, 11, 0, 6.284)
        k.stroke()
        k.fill()
        k.fillStyle = '#0d1d25'
        k.beginPath()
        k.arc(sx, sy, 4, 0, 6.284)
        k.fill()
      } else if (b.kind === 'next') {
        k.arc(sx, sy, 7, 0, 6.284)
        k.stroke()
        k.fill()
      } else {
        k.roundRect(sx - 12, sy - 12, 24, 24, 6)
        k.stroke()
        k.fill()
        k.fillStyle = '#0d1d25'
        k.font = 'bold 16px system-ui'
        k.textAlign = 'center'
        k.fillText(b.label || '', sx, sy + 6)
      }
    }
    k.setTransform(1, 0, 0, 1, 180, 180)
    k.beginPath()
    k.moveTo(0, -27)
    k.lineTo(18, 19)
    k.lineTo(0, 12)
    k.lineTo(-18, 19)
    k.closePath()
    k.strokeStyle = '#102632'
    k.lineWidth = 11
    k.stroke()
    k.fillStyle = '#ffe075'
    k.fill()
    k.lineWidth = 3
    k.strokeStyle = '#fff'
    k.stroke()
    k.rotate(-a - Math.PI / 2)
    k.translate(0, -151)
    k.rotate(a + Math.PI / 2)
    k.font = 'bold 22px Arial'
    k.textAlign = 'center'
    k.lineWidth = 6
    k.strokeStyle = '#142632'
    k.strokeText('N', 0, 7)
    k.fillStyle = 'white'
    k.fillText('N', 0, 7)
  }
  function draw(mode, J, env, p, cam, cars, t, paused, blips) {
    const inGame = mode === 'play',
      car = !!J.car
    document.body.classList.toggle('driving', inGame && car)
    const icon = $('#env .head>svg')
    const sky = env.state.weather === 'clear' && env.state.night > 0.5 ? 'moon' : env.state.weather
    if (icon.dataset.sky !== sky) {
      icon.dataset.sky = sky
      const cloud = '<path d="M6 17a4 4 0 1 1 1-7.9A5.6 5.6 0 0 1 18 10a3.55 3.55 0 0 1 0 7z"/>'
      icon.innerHTML =
        sky === 'moon'
          ? '<path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z"/>'
          : sky === 'clear'
            ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>'
            : sky === 'fog'
              ? '<path d="M3 6h14M7 12h14M3 18h14"/>'
              : sky === 'snow'
                ? '<path d="M12 2v20M3 7l18 10M3 17 21 7M8 4l4 3 4-3M8 20l4-3 4 3"/>'
                : cloud +
                  (sky === 'rain'
                    ? '<path d="m7 19-1 2m6-2-1 2m6-2-1 2"/>'
                    : sky === 'storm'
                      ? '<path d="m13 11-3 5h4l-4 6"/>'
                      : '')
    }
    const district =
      eastName(p) ||
      (p.x < -1310
        ? 'Amberveld'
        : p.z < -380 && p.x > -260 && p.x < 260
          ? 'Northwood'
          : p.x < -879
        ? p.z < -150 && basinE(p.x, p.z) > 0.98
          ? PEAK
          : NAME
        : p.x < -222
          ? 'Verdant Pass'
        : p.z > shore(p.x) + 6
          ? 'Silver Beach'
          : p.z > shore(p.x) - 9
            ? 'Ocean Drive'
            : p.z < -231
              ? 'Docklands'
              : p.x > 120 && p.z < -140
                ? 'East Pier'
                : p.z < -95
                  ? 'Old Town'
                  : 'Harbor Heights')
    const name = inGame ? district : 'Harbor Point'
    if ($('#district').textContent !== name) $('#district').textContent = name
    $('#sub').textContent = inGame ? (car ? (J.car.bike === 'cycle' ? 'Cycling' : J.car.bike ? 'Riding' : 'Driving') : J.boat ? 'Boating' : J.ski ? (J.ski.phase === 'lift' ? 'Chairlift' : J.ski.phase === 'zip' ? 'Zipline' : 'Skiing') : J.inWater ? 'Swimming' : 'On foot') : 'Free roam'
    if (inGame && (t - last > 0.045 || paused)) {
      map(p, cam, cars, blips, t)
      last = t
    }
    if (car && inGame) {
      const v = J.car.vf || 0
      gear = engine(v, 1, gear).gear
      $('#gear').textContent = v < -0.18 ? 'R' : v > 0.18 ? String(gear + 1) : 'N'
      $('#sweep').style.strokeDashoffset = String(100 - Math.min(100, (Math.abs(v) / 42) * 100))
    }
    $('#tjump').textContent = car ? 'Brake' : 'Jump'
    $('#tcar').textContent = car ? 'Exit' : 'Car'
  }
  function flash() {
    document.body.classList.add('impact')
    clearTimeout(timeout)
    timeout = setTimeout(() => document.body.classList.remove('impact'), 220)
  }
  return { draw, flash }
}
