// The full-screen world map (N). Uncovered ground shows; the rest stays in the dark.
// Drag to pan, wheel or +/- to zoom. Places found are starred; places nearby but not found show "?".
import { drawWorld } from './dashboard.js'
import { GRID, LABELS, placesList, foundCount } from './explore.js'

const CSS = `
#bigmap{position:fixed;inset:0;z-index:40;display:none;background:#0b1820f2;color:#eef3f5;font:14px system-ui,sans-serif}
#bigmap.open{display:block}
#bigmap canvas{position:absolute;inset:0;width:100%;height:100%;cursor:grab}
#bigmap canvas.drag{cursor:grabbing}
#bigmap .side{position:absolute;top:16px;right:16px;width:250px;max-height:calc(100% - 32px);overflow:auto;background:#0d1d25e6;border:1px solid #ffffff22;border-radius:14px;padding:14px 16px}
#bigmap h2{margin:0 0 4px;font-size:18px}
#bigmap .stat{color:#9fc3cf;margin-bottom:10px}
#bigmap ul{list-style:none;margin:0;padding:0}
#bigmap li{padding:4px 0;border-top:1px solid #ffffff14;display:flex;gap:8px}
#bigmap li b{color:#ffd76a;width:14px}
#bigmap li.no{color:#ffffff66}
#bigmap .help{position:absolute;left:16px;bottom:14px;color:#ffffffaa;font-size:13px}
#bigmap .close{position:absolute;left:16px;top:16px;background:#0d1d25e6;border:1px solid #ffffff33;color:#fff;border-radius:10px;padding:8px 14px;font:inherit;cursor:pointer}
@media (max-width:700px){#bigmap .side{width:180px;font-size:12px}}
`

export function createBigMap({ shore, streets, rows }) {
  if (typeof document === 'undefined') return { open: false, toggle() {}, draw() {} }
  const style = document.createElement('style')
  style.textContent = CSS
  document.head.append(style)
  const root = document.createElement('div')
  root.id = 'bigmap'
  root.innerHTML = `<canvas></canvas><button class="close">Close map (N)</button>
    <div class="side"><h2>World map</h2><div class="stat"></div><ul></ul></div>
    <div class="help">Drag to move · Wheel or + / − to zoom · N or Esc to close</div>`
  document.body.append(root)
  const canvas = root.querySelector('canvas'),
    k = canvas.getContext('2d')
  const W = GRID.cols * GRID.cell,
    H = GRID.rows * GRID.cell
  // The world, drawn once at 1 px per metre.
  const world = document.createElement('canvas')
  world.width = W
  world.height = H
  {
    const g = world.getContext('2d')
    g.fillStyle = '#266174'
    g.fillRect(0, 0, W, H)
    g.translate(-GRID.x0, -GRID.z0)
    drawWorld(g, shore, streets, rows)
  }
  const fog = document.createElement('canvas')
  fog.width = GRID.cols
  fog.height = GRID.rows
  const fg = fog.getContext('2d'),
    fimg = fg.createImageData(GRID.cols, GRID.rows)
  // A softened copy, four pixels per cell, so the edge of the known world is a haze.
  const soft = document.createElement('canvas')
  soft.width = GRID.cols * 4
  soft.height = GRID.rows * 4
  const sg = soft.getContext('2d')
  let open = false,
    zoom = 1,
    cx = 0,
    cz = 0,
    drag = null,
    fogStamp = -1,
    onClose = null
  function paintFog(f) {
    for (let j = 0; j < GRID.rows; j++)
      for (let i = 0; i < GRID.cols; i++) {
        const o = (j * GRID.cols + i) * 4
        fimg.data[o] = 11
        fimg.data[o + 1] = 24
        fimg.data[o + 2] = 32
        fimg.data[o + 3] = f.has(i, j) ? 0 : 246
      }
    fg.putImageData(fimg, 0, 0)
    sg.clearRect(0, 0, soft.width, soft.height)
    sg.filter = 'blur(5px)'
    sg.imageSmoothingEnabled = true
    sg.drawImage(fog, -2, -2, soft.width + 4, soft.height + 4)
    sg.filter = 'none'
  }
  const scale = () => Math.min(canvas.width / W, canvas.height / H) * zoom
  canvas.addEventListener('pointerdown', (e) => {
    drag = { x: e.clientX, y: e.clientY, cx, cz }
    canvas.classList.add('drag')
    canvas.setPointerCapture(e.pointerId)
  })
  canvas.addEventListener('pointermove', (e) => {
    if (!drag) return
    const s = scale() / devicePixelRatio
    cx = drag.cx - (e.clientX - drag.x) / s
    cz = drag.cz - (e.clientY - drag.y) / s
  })
  const up = () => {
    drag = null
    canvas.classList.remove('drag')
  }
  canvas.addEventListener('pointerup', up)
  canvas.addEventListener('pointercancel', up)
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault()
    zoom = Math.min(8, Math.max(1, zoom * (e.deltaY < 0 ? 1.2 : 1 / 1.2)))
  })
  root.querySelector('.close').addEventListener('click', () => api.toggle(false))

  const api = {
    get open() {
      return open
    },
    // show: true/false, or leave out to flip. at: where to centre (Nico).
    toggle(show = !open, at = null, closed = null) {
      open = show
      root.classList.toggle('open', open)
      if (open) {
        if (at) {
          cx = at.x
          cz = at.z
        }
        zoom = 2.2
        fogStamp = -1
        onClose = closed
      } else if (onClose) onClose()
    },
    zoomBy(f) {
      zoom = Math.min(8, Math.max(1, zoom * f))
    },
    draw({ fog: f, save, player, heading, blips, stamp }) {
      if (!open) return
      const dpr = devicePixelRatio || 1
      const cw = Math.round(canvas.clientWidth * dpr),
        ch = Math.round(canvas.clientHeight * dpr)
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw
        canvas.height = ch
      }
      if (fogStamp !== stamp) {
        paintFog(f)
        fogStamp = stamp
      }
      const s = scale()
      // Keep the view on the map.
      const hw = cw / s / 2,
        hh = ch / s / 2
      cx = Math.min(GRID.x0 + W - Math.min(hw, W / 2), Math.max(GRID.x0 + Math.min(hw, W / 2), cx))
      cz = Math.min(GRID.z0 + H - Math.min(hh, H / 2), Math.max(GRID.z0 + Math.min(hh, H / 2), cz))
      k.setTransform(1, 0, 0, 1, 0, 0)
      k.fillStyle = '#0b1820'
      k.fillRect(0, 0, cw, ch)
      k.setTransform(s, 0, 0, s, cw / 2 - cx * s, ch / 2 - cz * s)
      k.imageSmoothingEnabled = true
      k.drawImage(world, GRID.x0, GRID.z0)
      k.drawImage(soft, GRID.x0, GRID.z0, W, H)
      // Labels on uncovered ground.
      k.textAlign = 'center'
      for (const [name, x, z, size] of LABELS) {
        if (!f.seenAt(x, z)) continue
        k.font = `bold ${size}px system-ui`
        k.lineWidth = size / 4
        k.strokeStyle = '#0d1d25cc'
        k.strokeText(name, x, z)
        k.fillStyle = '#f3efe3'
        k.fillText(name, x, z)
      }
      // Markers are drawn at a fixed size on screen.
      const px = (x, z) => [cw / 2 + (x - cx) * s, ch / 2 + (z - cz) * s]
      k.setTransform(1, 0, 0, 1, 0, 0)
      const u = dpr
      for (const b of blips || []) {
        if (b.kind === 'zone' || !f.seenAt(b.x, b.z)) continue
        const [x, y] = px(b.x, b.z)
        k.lineWidth = 3 * u
        k.strokeStyle = '#0d1d25'
        k.fillStyle = b.color
        k.beginPath()
        if (b.kind === 'target' || b.kind === 'next') {
          k.arc(x, y, 8 * u, 0, 6.284)
          k.stroke()
          k.fill()
        } else {
          k.roundRect(x - 10 * u, y - 10 * u, 20 * u, 20 * u, 5 * u)
          k.stroke()
          k.fill()
          k.fillStyle = '#0d1d25'
          k.font = `bold ${13 * u}px system-ui`
          k.fillText(b.label || '', x, y + 5 * u)
        }
      }
      for (const p of placesList()) {
        const got = !!save.found[p.id]
        if (!got && !f.seenAt(p.x, p.z)) continue
        const [x, y] = px(p.x, p.z)
        k.font = `bold ${(got ? 18 : 15) * u}px system-ui`
        k.lineWidth = 4 * u
        k.strokeStyle = '#0d1d25'
        k.strokeText(got ? '★' : '?', x, y + 6 * u)
        k.fillStyle = got ? '#ffd76a' : '#d9e6ea'
        k.fillText(got ? '★' : '?', x, y + 6 * u)
      }
      // Nico.
      const [x, y] = px(player.x, player.z)
      k.save()
      k.translate(x, y)
      k.rotate(heading)
      k.beginPath()
      k.moveTo(0, -14 * u)
      k.lineTo(10 * u, 10 * u)
      k.lineTo(0, 5 * u)
      k.lineTo(-10 * u, 10 * u)
      k.closePath()
      k.lineWidth = 5 * u
      k.strokeStyle = '#102632'
      k.stroke()
      k.fillStyle = '#ffe075'
      k.fill()
      k.restore()
      // The list of places.
      const list = placesList()
      const text = `Places found ${foundCount(save)} of ${list.length} · Map uncovered ${Math.round(f.explored() * 100)}%`
      const stat = root.querySelector('.stat')
      if (stat.textContent !== text) {
        stat.textContent = text
        root.querySelector('ul').innerHTML = list
          .map((p) => (save.found[p.id] ? `<li><b>★</b>${p.name}</li>` : `<li class="no"><b>?</b>Not found yet</li>`))
          .join('')
      }
    },
  }
  return api
}
