// A small sky environment for glossy materials (car paint and glass). It is rebuilt from
// the current sky colours every couple of seconds, so reflections follow the time of day
// and the weather. Only the car material uses it; the rest of the world stays Lambert.
import * as T from 'three'

export function createReflections(renderer, materials) {
  const pmrem = new T.PMREMGenerator(renderer)
  const scene = new T.Scene()
  const uni = {
    top: { value: new T.Color(0x6fa6d8) },
    hor: { value: new T.Color(0xbcd8ea) },
    low: { value: new T.Color(0x4a5a3c) },
    sunDir: { value: new T.Vector3(0, 1, 0) },
    sun: { value: new T.Color(0, 0, 0) },
  }
  scene.add(
    new T.Mesh(
      new T.SphereGeometry(10, 32, 16),
      new T.ShaderMaterial({
        side: T.BackSide,
        uniforms: uni,
        vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
        fragmentShader: `uniform vec3 top, hor, low, sun, sunDir; varying vec3 vD;
          void main(){
            float y = vD.y;
            vec3 c = y > 0. ? mix(hor, top, pow(y, .6)) : mix(hor * .8, low, smoothstep(0., .25, -y));
            c += sun * pow(max(dot(vD, sunDir), 0.), 220.) * 6. + sun * pow(max(dot(vD, sunDir), 0.), 8.) * .25;
            gl_FragColor = vec4(c, 1.);
          }`,
      }),
    ),
  )
  let rt = null,
    clock = 0
  const last = new T.Color(-1, -1, -1)
  // top / horizon: sky colours; ground: what the lower half reflects; sunDir and sun colour.
  function update(dt, top, hor, ground, sunDir, sunColor) {
    clock -= dt
    if (clock > 0 && rt) return
    clock = 2
    const changed = Math.abs(last.r - hor.r) + Math.abs(last.g - hor.g) + Math.abs(last.b - hor.b) > 0.004
    if (!changed && rt && dt >= 0) {
      uni.sunDir.value.copy(sunDir)
      return
    }
    last.copy(hor)
    uni.top.value.copy(top)
    uni.hor.value.copy(hor)
    uni.low.value.copy(ground)
    uni.sunDir.value.copy(sunDir)
    uni.sun.value.copy(sunColor)
    const next = pmrem.fromScene(scene, 0, 0.1, 50)
    for (const m of materials) {
      m.envMap = next.texture
      m.needsUpdate = m.needsUpdate || !rt
    }
    if (rt) rt.dispose()
    rt = next
  }
  return { update }
}
