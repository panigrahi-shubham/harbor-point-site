// Dev tool: render views of a Harbor Point build headless.
// node tools/shot.mjs build.html out-prefix '[{"name":"a","cam":[x,y,z],"look":[x,y,z],"hour":15,"preset":"high","hero":[x,z]}]'
import { createRequire } from 'node:module'
import { execSync } from 'node:child_process'
const require = createRequire(execSync('npm root -g').toString().trim() + '/')
const { chromium } = require('playwright')
const [file, prefix, json] = process.argv.slice(2)
const fs = await import('node:fs')
const views = JSON.parse(json.startsWith('@') ? fs.readFileSync(json.slice(1), 'utf8') : json)
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
const page = await browser.newPage({ viewport: { width: +(process.env.W || 1280), height: +(process.env.H || 720) } })
page.on('pageerror', (e) => console.log('PAGEERROR', e.message))
page.on('console', (m) => m.type() === 'error' && console.log('CONSOLE', m.text()))
await page.addInitScript((p) => localStorage.setItem('harbor.graphics', p), views[0].preset || 'high')
await page.goto('file://' + file)
await page.waitForFunction(() => window.harbor && window.harbor.renderer, null, { timeout: 120000 })
for (const v of views) {
  const t = await page.evaluate(async (v) => {
    const h = window.harbor
    if (v.weather) h.env.state.weather = v.weather, h.env.setWeather?.(v.weather, true)
    if (v.hour !== undefined) h.env.state.hour = v.hour
    if (v.hero) { h.jb.position.set(v.hero[0], v.hero[2] ?? 1.2, v.hero[1]); h.jb.velocity.set(0, 0, 0) }
    h.setMode(v.mode || 'explore')
    await new Promise((r) => setTimeout(r, 1700))
    h.controls.autoRotate = false
    if (v.run) for (const k of v.run) await (0, eval)(k)
    const hold = () => {
      if (v.cam) { h.cam.position.set(...v.cam); h.controls.target.set(...v.look); h.cam.lookAt(...v.look) }
      if (!window.__stop) requestAnimationFrame(hold)
    }
    window.__stop = false
    if (v.cam) hold()
    const t0 = performance.now()
    let n = 0
    await new Promise((r) => { const f = () => (++n < (v.frames || 40) ? requestAnimationFrame(f) : r()); requestAnimationFrame(f) })
    return (performance.now() - t0) / n
  }, v)
  await page.screenshot({ path: `${prefix}-${v.name}.png` })
  await page.evaluate(() => (window.__stop = true))
  const sp = await page.evaluate(() => Math.hypot(harbor.jb.velocity.x, harbor.jb.velocity.z).toFixed(2))
  console.log(v.name, 'avg frame ms', t.toFixed(0), 'hero speed', sp)
}
await browser.close()
