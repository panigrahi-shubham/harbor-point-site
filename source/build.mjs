import { build } from 'esbuild'
import fs from 'node:fs'
const result = await build({
  entryPoints: ['town.js'],
  write: false,
  minify: !process.env.DEBUG,
  bundle: true,
  format: 'iife',
  target: 'es2020',
})
const page = fs
    .readFileSync('shell.html', 'utf8')
    .replace(
      '<!--BUNDLE-->',
      () =>
        '<script>\n/* three.js\n' +
        fs.readFileSync('node_modules/three/LICENSE', 'utf8') +
        ' */\n/* cannon-es\n' +
        fs.readFileSync('node_modules/cannon-es/LICENSE', 'utf8').replaceAll('*/', '* /') +
        ' */\n' +
        result.outputFiles[0].text.replaceAll('</script', '<\\/script') +
        '</script>',
    )
fs.writeFileSync('Harbor-Point-v21.html', page)
// SINGLE=1 also writes a copy that carries the areas inside itself, to try the game from one file.
if (process.env.SINGLE)
  fs.writeFileSync(
    'Harbor-Point-v21-single.html',
    page.replace('<script>\n/* three.js', () =>
      fs
        .readdirSync('assets/areas')
        .map((f) => `<script type="text/plain" id="area-${f}">${fs.readFileSync('assets/areas/' + f, 'base64')}</script>\n`)
        .join('') + '<script>\n/* three.js',
    ),
  )
