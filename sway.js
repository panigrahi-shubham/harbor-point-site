// Wind: trees and grass bend and flutter, harder in rain and storms. One shared uniform
// (x: time, y: strength) drives every swaying material. Works for instanced and plain meshes.
import * as T from 'three'

export const wind = { value: new T.Vector2(0, 1) }

// k: how far the top moves, in local units of the model (1 = the model's full height).
export function addSway(material, k, height = 1) {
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
  }
  const key = material.customProgramCacheKey ? material.customProgramCacheKey() : ''
  material.customProgramCacheKey = () => key + '-sway' + k
  material.needsUpdate = true
}
