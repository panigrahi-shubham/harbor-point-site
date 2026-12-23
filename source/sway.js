// Wind: trees and grass bend and flutter, harder in rain and storms. One shared uniform
// (x: time, y: strength) drives every swaying material. Works for instanced and plain meshes.
import * as T from 'three'

export const wind = { value: new T.Vector2(0, 1) }
// How far the camera is from the player (0 when not playing). Leaves between the two are dissolved,
// so roadside trees never cover the whole view.
export const viewGap = { value: 0 }

// k: how far the top moves, in local units of the model (1 = the model's full height).
// clear: dissolve in front of the camera (trees yes, grass no).
export function addSway(material, k, height = 1, clear = true) {
  const prev = material.onBeforeCompile
  material.onBeforeCompile = (shader, r) => {
    if (prev) prev(shader, r)
    shader.uniforms.uWind = wind
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nuniform vec2 uWind;')
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        {
          #ifdef USE_INSTANCING
          vec3 root = instanceMatrix[3].xyz;
          #else
          vec3 root = (modelMatrix * vec4(transformed, 1.0)).xyz;
          #endif
          float h = clamp(transformed.y / ${height.toFixed(3)}, 0.0, 1.0);
          float ph = root.x * 0.11 + root.z * 0.07;
          float s = uWind.y * (sin(uWind.x * 1.3 + ph) * 0.6 + sin(uWind.x * 3.1 + ph * 2.3) * 0.25 + 0.35);
          transformed.x += s * h * h * ${k.toFixed(4)};
          transformed.z += s * h * h * ${(k * 0.6).toFixed(4)} * sin(uWind.x * 0.7 + ph);
        }`,
      )
    if (!clear) return
    shader.uniforms.uViewGap = viewGap
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uViewGap;')
      .replace(
        '#include <clipping_planes_fragment>',
        `#include <clipping_planes_fragment>
        {
          float vz = max(vViewPosition.z, 0.05);
          float near = 1.0 - smoothstep(2.0, 4.0, length(vViewPosition));
          float path = (1.0 - smoothstep(uViewGap * 0.75, uViewGap * 0.95 + 0.001, vz)) * (1.0 - smoothstep(0.2, 0.4, length(vViewPosition.xy) / vz));
          float grain = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715))));
          if (max(near, path) > grain + 0.02) discard;
        }`,
      )
  }
  const key = material.customProgramCacheKey ? material.customProgramCacheKey() : ''
  material.customProgramCacheKey = () => key + '-sway' + k + (clear ? 'c' : '')
  material.needsUpdate = true
}
