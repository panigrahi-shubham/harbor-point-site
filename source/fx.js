// Enhanced visuals: HDR rendering with tone mapping, bloom on bright lights,
// a colour grade with vignette, and camera shake on impacts.
// "Classic" quality renders straight to the screen as in v3.
import * as T from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js'

const GRADE = {
  uniforms: {
    tDiffuse: { value: null },
    uVignette: { value: 0.32 },
    uSat: { value: 1.08 },
    uWarm: { value: 0 },
    uTime: { value: 0 },
    uWet: { value: 0 },
  },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uVignette, uSat, uWarm, uTime, uWet; varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
    void main(){
      float r = length(vUv - .5);
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      // Gentle saturation and warmth.
      float l = dot(c, vec3(.2126,.7152,.0722));
      c = mix(vec3(l), c, uSat);
      c *= vec3(1. + uWarm * .05, 1. + uWarm * .012, 1. - uWarm * .05);
      // Rain grade: cooler, a little flatter, with lifted shadows from the haze.
      c = mix(c, c * vec3(.93, .99, 1.04) * .96 + vec3(.012, .016, .02), uWet);
      // Vignette.
      c *= 1. - uVignette * smoothstep(.32, .85, r);
      // Fine grain hides banding in the sky and fog.
      c += (hash(vUv * 731. + uTime) - .5) * .012;
      gl_FragColor = vec4(c, 1.);
    }`,
}

// Sun shafts: bright sky near the sun is smeared toward the sun's place on screen, so light
// streams through gaps in trees and buildings. Off when the sun is low, hidden or clouded over.
const SHAFTS = {
  uniforms: {
    tDiffuse: { value: null },
    uSun: { value: new T.Vector2(0.5, 0.5) },
    uStrength: { value: 0 },
    uColor: { value: new T.Color(1, 0.9, 0.75) },
    uAspect: { value: 1.7 },
  },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
  fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 uSun; uniform float uStrength, uAspect; uniform vec3 uColor; varying vec2 vUv;
    void main(){
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      if (uStrength > .001) {
        vec2 d = (uSun - vUv) / 28. * .9;
        vec2 p = vUv;
        float acc = 0., w = 1.;
        for (int i = 0; i < 28; i++) {
          p += d;
          vec3 s = texture2D(tDiffuse, p).rgb;
          acc += smoothstep(.3, 1.0, dot(s, vec3(.2126,.7152,.0722))) * w;
          w *= .955;
        }
        vec2 q = (vUv - uSun) * vec2(uAspect, 1.);
        float fall = exp(-dot(q, q) * 2.2);
        c += uColor * acc / 28. * uStrength * fall * 1.6;
      }
      gl_FragColor = vec4(c, 1.);
    }`,
}

// The last line of defence for the picture: one broken pixel (not a number, or endlessly bright)
// must never reach the glow, which would spread it over the whole screen.
const SAFE = `vec4 safe(vec4 c) {
  if (any(isnan(c)) || any(isinf(c))) return vec4(0., 0., 0., 1.);
  return clamp(c, 0., 12.);
}
`
export function createFX(renderer, scene, cam) {
  renderer.toneMapping = T.NeutralToneMapping
  renderer.toneMappingExposure = 1.06
  const rt = new T.WebGLRenderTarget(1, 1, { type: T.HalfFloatType, samples: 4 })
  const composer = new EffectComposer(renderer, rt)
  const render = new RenderPass(scene, cam)
  const bloom = new UnrealBloomPass(new T.Vector2(256, 256), 0.18, 0.55, 0.92)
  bloom.materialHighPassFilter.fragmentShader = SAFE + bloom.materialHighPassFilter.fragmentShader.replace('texture2D( tDiffuse, vUv )', 'safe(texture2D( tDiffuse, vUv ))')
  const output = new OutputPass()
  const grade = new ShaderPass(GRADE)
  const shafts = new ShaderPass(SHAFTS)
  composer.addPass(render)
  composer.addPass(shafts)
  composer.addPass(bloom)
  composer.addPass(output)
  composer.addPass(grade)

  let quality = 'enhanced'
  try {
    quality = localStorage.getItem('harbor.quality') || ''
  } catch {}
  if (quality !== 'enhanced' && quality !== 'classic')
    quality = innerWidth < 900 || matchMedia('(pointer: coarse)').matches ? 'classic' : 'enhanced'

  let shake = 0,
    time = 0
  const offset = new T.Vector3()
  const fx = {
    get quality() {
      return quality
    },
    setQuality(q) {
      quality = q === 'classic' ? 'classic' : 'enhanced'
      try {
        localStorage.setItem('harbor.quality', quality)
      } catch {}
      fx.resize()
    },
    resize() {
      const pr = renderer.getPixelRatio()
      composer.setPixelRatio(pr)
      composer.setSize(innerWidth, innerHeight)
      // Bloom at half resolution keeps it cheap.
      bloom.resolution.set(innerWidth * pr * 0.5, innerHeight * pr * 0.5)
    },
    // Called with impact strength; the camera shakes briefly.
    bump(v) {
      shake = Math.min(1, shake + v)
    },
    // Build every shader the scene needs before the first frame. The browser can do many at once
    // this way; built one by one during play, each new one makes the game stop for a moment.
    async compile() {
      const enhanced = quality !== 'classic'
      renderer.toneMapping = enhanced ? T.NeutralToneMapping : T.NoToneMapping
      renderer.setRenderTarget(enhanced ? composer.readBuffer : null)
      const done = renderer.compileAsync(scene, cam)
      renderer.setRenderTarget(null)
      await done
    },
    // night 0..1, warm (dusk) 0..1, wet 0..1
    render(dt, { night = 0, warm = 0, wet = 0, play = false, sun = null } = {}) {
      time += dt
      shake = Math.max(0, shake - dt * 2.6)
      let moved = false
      if (shake > 0.002 && play) {
        const s = shake * shake * 0.22
        offset.set(Math.sin(time * 61) * s, Math.sin(time * 47 + 1) * s * 0.8, Math.sin(time * 53 + 2) * s)
        cam.position.add(offset)
        cam.updateMatrixWorld()
        moved = true
      }
      if (quality === 'classic') {
        renderer.toneMapping = T.NoToneMapping
        renderer.render(scene, cam)
      } else {
        renderer.toneMapping = T.NeutralToneMapping
        // Lamps, headlights and lit windows glow at night; the sun glints by day.
        bloom.strength = 0.16 + night * 0.62 + wet * 0.08
        bloom.threshold = 0.92 - night * 0.42
        bloom.radius = 0.5 + night * 0.18
        const u = grade.uniforms
        u.uWarm.value = warm
        u.uSat.value = 1.08 - wet * 0.16 - night * 0.04
        u.uVignette.value = 0.3 + night * 0.12
        u.uTime.value = time % 100
        u.uWet.value = wet
        const su = shafts.uniforms
        shafts.enabled = !!sun && sun.k > 0.01
        if (shafts.enabled) {
          su.uSun.value.set(sun.x, sun.y)
          su.uStrength.value = sun.k
          su.uColor.value.copy(sun.color)
          su.uAspect.value = innerWidth / innerHeight
        }
        composer.render(dt)
      }
      if (moved) {
        cam.position.sub(offset)
        cam.updateMatrixWorld()
      }
    },
  }
  return fx
}
