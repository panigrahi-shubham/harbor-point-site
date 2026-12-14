import { engine } from './sound.js'
import { bend } from './highlands.js'
import * as T from 'three'
export function dashboard({ $, shore, streets, rows }) {
  let gear = 0
  const ctx = $('#map').getContext('2d'),
    pointer = new T.Vector3()
  let last = -5,
    timeout
  function map(p, cam, cars) {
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
    k.fillRect(-1150, -430, 899, 630)
    k.strokeStyle = '#ffffff10'
    k.lineWidth = 0.8
    for (let i = 0; i < 10; i++) {
      k.beginPath()
      k.ellipse(-540, -195, 170 + i * 16, 86 + i * 10, 0.45, 0, Math.PI * 2)
      k.stroke()
    }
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
    for (let car of cars) {
      const { x: cx, z: cz } = car.body.position
      if (Math.hypot(x - cx, z - cz) > 95) continue
      k.fillStyle = car.state ? '#ffe8a1' : '#10242c'
      k.beginPath()
      k.arc(cx, cz, 1.68, 0, 6.284)
      k.fill()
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
  function draw(mode, J, env, p, cam, cars, t, paused) {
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
      p.x < -222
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
                  : 'Harbor Heights'
    const name = inGame ? district : 'Harbor Point'
    if ($('#district').textContent !== name) $('#district').textContent = name
    $('#sub').textContent = inGame ? (car ? 'Driving' : J.inWater ? 'Swimming' : 'On foot') : 'Free roam'
    if (inGame && (t - last > 0.045 || paused)) {
      map(p, cam, cars)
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
