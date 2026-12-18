// v19: puffy cumulus clouds. Each cloud is a cluster of soft round puffs (camera-facing quads,
// all in one instanced draw). Puffs are shaded as little spheres lit by the sun, darker
// underneath, with a bright silver rim when the sun is behind them, and fade into the haze
// with distance. The field drifts with the wind and wraps round the camera, and how many
// clouds show follows the weather (a few fair-weather clouds on clear days, a full sky when
// it is overcast).
import * as T from 'three'

const SPAN = 3200 // the field is a SPAN x SPAN square that wraps round the camera

export function createClouds(scene, count = 110) {
  const PUFFS = 9
  const geo = new T.InstancedBufferGeometry()
  geo.index = new T.BufferAttribute(new Uint16Array([0, 1, 2, 0, 2, 3]), 1)
  geo.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3))
  const n = count * PUFFS
  const centre = new Float32Array(n * 3), // puff centre in field space
    info = new Float32Array(n * 4) // size, height in cloud (0 bottom .. 1 top), cloud threshold, seed
  let rs = 19
  const rnd = () => ((rs = (rs * 16807) % 2147483647) / 2147483647)
  for (let c = 0, k = 0; c < count; c++) {
    const cx = (rnd() - 0.5) * SPAN,
      cz = (rnd() - 0.5) * SPAN,
      cy = 280 + rnd() * 140
    const R = 70 + rnd() * 110 // cloud radius
    const thr = rnd() // shows when cover > thr
    for (let p = 0; p < PUFFS; p++, k++) {
      // A flat base and a heaped top: puffs near the middle sit higher and are bigger.
      const a = rnd() * Math.PI * 2,
        r = Math.sqrt(rnd()) * R * 0.85
      const mid = 1 - r / R
      const size = R * (0.38 + 0.4 * mid) * (0.8 + rnd() * 0.4)
      const up = size * 0.55 + mid * R * 0.35 * rnd()
      centre.set([cx + Math.cos(a) * r, cy + up, cz + Math.sin(a) * r * 0.75], k * 3)
      info.set([size, Math.min(1, up / (R * 0.8)), thr, rnd()], k * 4)
    }
  }
  geo.setAttribute('centre', new T.InstancedBufferAttribute(centre, 3))
  geo.setAttribute('info', new T.InstancedBufferAttribute(info, 4))
  geo.instanceCount = n

  const uniforms = {
    uOffset: { value: new T.Vector2() },
    uCover: { value: 0.3 },
    uSun: { value: new T.Vector3(0, 1, 0) },
    uLit: { value: new T.Color(0xffffff) },
    uShade: { value: new T.Color(0x8d97a6) },
    uFog: { value: new T.Color(0xbcd8ea) },
    uSunCol: { value: new T.Color(0xfff0d0) },
    uOpacity: { value: 1 },
  }
  const mat = new T.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    fog: false,
    vertexShader: `
      attribute vec3 centre; attribute vec4 info;
      uniform vec2 uOffset; uniform float uCover;
      varying vec2 vUv; varying vec4 vInfo; varying vec3 vWorld; varying float vShow;
      void main(){
        vec3 c = centre;
        // Wrap the field round the camera, drifting with the wind.
        vec2 rel = mod(c.xz + uOffset - cameraPosition.xz + ${(SPAN / 2).toFixed(1)}, ${SPAN.toFixed(1)}) - ${(SPAN / 2).toFixed(1)};
        c.xz = cameraPosition.xz + rel;
        float edge = 1. - smoothstep(${(SPAN * 0.36).toFixed(1)}, ${(SPAN * 0.5).toFixed(1)}, length(rel));
        // Clouds grow in and out as the cover changes, rather than popping.
        vShow = smoothstep(info.z - .08, info.z + .04, uCover) * edge;
        float size = info.x * (.55 + .45 * vShow);
        vec4 mv = viewMatrix * vec4(c, 1.);
        mv.xy += position.xy * size;
        vUv = position.xy;
        vInfo = info;
        vWorld = c + (inverse(mat3(viewMatrix)) * vec3(position.xy * size, 0.));
        gl_Position = projectionMatrix * mv;
        if (vShow < .01) gl_Position = vec4(2., 2., 2., 1.);
      }`,
    fragmentShader: `
      uniform vec3 uSun, uLit, uShade, uFog, uSunCol; uniform float uOpacity;
      varying vec2 vUv; varying vec4 vInfo; varying vec3 vWorld; varying float vShow;
      float hash(vec2 p){ vec3 q = fract(p.xyx * vec3(.1031, .1030, .0973)); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
      void main(){
        float r = length(vUv);
        if (r > 1.) discard;
        // Billowy edge: the radius is broken up by noise.
        vec2 s = vUv * 2.6 + vInfo.w * 17.;
        float n = noise(s) * .55 + noise(s * 2.3) * .3 + noise(s * 5.1) * .15;
        float a = smoothstep(1., .45, r + (n - .5) * .55);
        if (a < .01) discard;
        // Sphere normal of the puff, in view space, then lit by the sun (in view space too).
        vec3 nv = normalize(vec3(vUv, sqrt(max(0., 1. - r * r))));
        vec3 sunV = normalize(mat3(viewMatrix) * uSun);
        float diff = dot(nv, sunV) * .5 + .5;
        float body = mix(.35, 1., vInfo.y) * (.75 + .25 * n);
        vec3 c = mix(uShade, uLit, clamp(diff * .7 + body * .45 - .1, 0., 1.));
        // Silver lining when looking towards the sun through thin edges.
        vec3 toCam = normalize(cameraPosition - vWorld);
        float back = pow(max(0., dot(-toCam, normalize(uSun))), 6.);
        c += uSunCol * back * (1. - a) * 1.4;
        float dist = length(vWorld.xz - cameraPosition.xz);
        c = mix(c, uFog, smoothstep(500., 1600., dist) * .7);
        gl_FragColor = vec4(c, a * vShow * uOpacity);
        #include <colorspace_fragment>
      }`,
  })
  const mesh = new T.Mesh(geo, mat)
  mesh.frustumCulled = false
  mesh.renderOrder = -4
  scene.add(mesh)

  const drift = new T.Vector2()
  // cover 0..1, wind m/s-ish, colours from the sky.
  function update(dt, { cover, wind, sunDir, lit, shade, fog, sunColor, night }) {
    drift.x += dt * wind * 6
    drift.y += dt * wind * 2.5
    uniforms.uOffset.value.copy(drift)
    uniforms.uCover.value = cover
    uniforms.uSun.value.copy(sunDir)
    uniforms.uLit.value.copy(lit)
    uniforms.uShade.value.copy(shade)
    uniforms.uFog.value.copy(fog)
    uniforms.uSunCol.value.copy(sunColor)
    uniforms.uOpacity.value = 1 - night * 0.35
  }
  return { mesh, update, uniforms }
}
