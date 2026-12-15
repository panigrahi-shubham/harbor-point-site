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
fs.writeFileSync(
  'Harbor-Point-v12.html',
  fs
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
    ),
)
