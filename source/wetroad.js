// Wet asphalt. The road keeps its Lambert lighting, and rain adds a glossy layer on top:
// darker tarmac, puddles that mirror the sky, and long streaks where lamps and car lights
// reflect off the surface. Light positions are fed in each frame (nearest few to the camera).
import * as T from 'three'

export const MAX_GLINTS = 16

export function wetRoad(material) {
  const uniforms = {
    uWet: { value: 0 },
    uSky: { value: new T.Color(0.5, 0.55, 0.6) },
    uCount: { value: 0 },
    uLp: { value: Array.from({ length: MAX_GLINTS }, () => new T.Vector4()) },
    uLc: { value: Array.from({ length: MAX_GLINTS }, () => new T.Color()) },
  }
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms)
    shader.vertexShader = shader.vertexShader
      .replace('void main() {', 'varying vec3 vWp;\nvoid main() {')
      .replace(
        '#include <project_vertex>',
        '#include <project_vertex>\n vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;',
      )
    shader.fragmentShader = shader.fragmentShader
      .replace(
        'void main() {',
        `varying vec3 vWp;
uniform float uWet;
uniform vec3 uSky;
uniform int uCount;
uniform vec4 uLp[${MAX_GLINTS}];
uniform vec3 uLc[${MAX_GLINTS}];
float wHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float wNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(wHash(i), wHash(i + vec2(1, 0)), f.x), mix(wHash(i + vec2(0, 1)), wHash(i + vec2(1, 1)), f.x), f.y);
}
void main() {`,
      )
      .replace(
        '#include <envmap_fragment>',
        `if (uWet > 0.01) {
  float n = wNoise(vWp.xz * 0.16) * 0.65 + wNoise(vWp.xz * 0.7) * 0.35;
  float pud = smoothstep(0.45, 0.62, n);
  float gloss = uWet * mix(0.5, 1.0, pud);
  vec3 Vv = normalize(vViewPosition);
  vec3 Nn = normalize(normal);
  float fr = 0.05 + 0.95 * pow(1.0 - clamp(dot(Nn, Vv), 0.0, 1.0), 5.0);
  outgoingLight = outgoingLight * (1.0 - 0.3 * gloss) + uSky * fr * gloss * 0.85;
  vec3 Rr = reflect(-Vv, Nn);
  vec3 side = normalize(cross(Nn, Vv) + vec3(1e-5));
  vec3 P = -vViewPosition;
  vec3 glint = vec3(0.0);
  for (int i = 0; i < ${MAX_GLINTS}; i++) {
    if (i >= uCount) break;
    vec3 L = uLp[i].xyz - P;
    float dist = length(L);
    L /= dist;
    vec3 d = Rr - L;
    float a = dot(d, side);
    float b = length(d - side * a);
    glint += uLc[i] * uLp[i].w * exp(-a * a * 1100.0 - b * b * 18.0) / (1.0 + dist * 0.06);
  }
  outgoingLight += glint * gloss;
}
#include <envmap_fragment>`,
      )
  }
  material.customProgramCacheKey = () => 'wet-road'
  material.needsUpdate = true

  const pool = [],
    tmp = new T.Vector3(),
    fwd = new T.Vector3()
  // lights: flat list [x, y, z, strength, r, g, b, ...]; count = number of lights.
  function update(wet, sky, cam, lights, count) {
    uniforms.uWet.value = wet
    uniforms.uSky.value.copy(sky)
    if (wet < 0.01) {
      uniforms.uCount.value = 0
      return
    }
    cam.getWorldDirection(fwd)
    pool.length = 0
    for (let i = 0; i < count; i++) {
      const o = i * 7
      const dx = lights[o] - cam.position.x,
        dz = lights[o + 2] - cam.position.z
      const d2 = dx * dx + dz * dz
      if (d2 > 160 * 160 || lights[o + 3] <= 0) continue
      // Reflections appear between the camera and lights ahead of it.
      if (dx * fwd.x + dz * fwd.z < -6) continue
      pool.push([d2, o])
    }
    pool.sort((a, b) => a[0] - b[0])
    const n = Math.min(MAX_GLINTS, pool.length)
    cam.updateMatrixWorld()
    const view = cam.matrixWorldInverse.copy(cam.matrixWorld).invert()
    for (let i = 0; i < n; i++) {
      const o = pool[i][1]
      tmp.set(lights[o], lights[o + 1], lights[o + 2]).applyMatrix4(view)
      uniforms.uLp.value[i].set(tmp.x, tmp.y, tmp.z, lights[o + 3])
      uniforms.uLc.value[i].setRGB(lights[o + 4], lights[o + 5], lights[o + 6])
    }
    uniforms.uCount.value = n
  }
  return { update, uniforms }
}
