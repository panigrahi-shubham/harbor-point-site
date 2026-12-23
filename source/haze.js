// v20.2: distance haze. The world is clear near the player, then melts into the colour of the
// horizon and is gone at the view distance, where the streaming (graphics.js) stops drawing it.
// A short view hidden by haze is how the open-world games of the early 2000s ran on weak machines.
//
// This is the scene's fog for every material: the weather's own fog (density) plus the haze (far).
// Three.js's linear fog has two numbers, near and far; near carries the density here. Distance is
// measured from the eye, not along the view, so nothing pops up at the sides of the screen.
import * as T from 'three'

// Where the haze starts and where it is complete, as a part of the view distance.
export const HAZE_START = 0.38,
  HAZE_END = 0.95

export class Haze extends T.Fog {
  constructor(color, density, far = 3000) {
    super(color, density, far)
  }
  get density() {
    return this.near
  }
  set density(v) {
    this.near = v
  }
}

T.ShaderChunk.fog_vertex = `#ifdef USE_FOG
  vFogDepth = length( mvPosition.xyz );
#endif`
T.ShaderChunk.fog_fragment = `#ifdef USE_FOG
  float hazeE = fogNear * vFogDepth;
  float fogFactor = 1. - exp( - hazeE * hazeE ) * ( 1. - smoothstep( fogFar * ${HAZE_START}, fogFar * ${HAZE_END}, vFogDepth ) );
  #ifdef GLOW
    gl_FragColor.rgb *= 1. - fogFactor; // added light fades out instead of adding the haze's colour
  #else
    gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
  #endif
#endif`

// A glow must not swell into a big blot when it passes close to the camera: max is the largest
// size as a part of the screen's height, and within a few metres it shrinks away.
export function limitGlow(material, max) {
  material.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace(
      '#include <fog_vertex>',
      `#include <fog_vertex>
      gl_PointSize = min( gl_PointSize, scale * ${(max * 2).toFixed(3)} ) * smoothstep( 1., 4.5, - mvPosition.z );`,
    )
  }
  material.customProgramCacheKey = () => 'glow' + max
  return material
}

// Lamps, headlights and beams are drawn by adding light, so they need to fade to nothing.
export function markGlows(scene) {
  scene.traverse((o) => {
    for (const m of [o.material].flat()) if (m && m.fog && m.blending === T.AdditiveBlending) (m.defines ||= {}).GLOW = ''
  })
}
