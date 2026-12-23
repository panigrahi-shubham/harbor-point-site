// v17: living water for the sea, Otter Lake and the lower Silverrun.
//
// Ideas and two pieces of code come from Sierra Water by Rehan (https://patch.gg/rehan/sierra-water,
// MIT licence, see SIERRA-LICENSE.txt): the periodic surface atlas (wave slopes plus a bubble-edge
// field for foam, built once on the CPU so every octave mip-maps cleanly) and the exact damped
// spring that makes a hull follow the waves (hullMotion). The rest is written for Harbor Point:
//
//  - One mesh follows the camera: a 2 m grid out to about 120 m, then cells that widen out to the
//    horizon. Peaked swell waves lift the near grid; past that the same waves only bend the normal.
//  - heightAt(x, z) evaluates the same waves on the CPU, so boats ride exactly what you see.
//  - Colour from depth: the town's coast keeps its painted sand shelf; the lake and river know their
//    real depth from a small baked texture and let the gravel bed show through the shallows.
//  - Sky reflection with Fresnel, a sun glint, whitecaps on crests in wind, foam where waves meet
//    the shore, and a Kelvin wake (two spreading arms and propwash) behind every moving boat.
import * as T from 'three'
import { NW } from './northwood.js'
import { SHORES, landAt } from './east.js'
import { HAZE_START, HAZE_END } from './haze.js'

export const SEA = -0.32
// The lake and lower river: the part of the map whose depth is baked.
export const LAKE_BOX = { x0: -700, x1: -440, z0: -400, z1: 120, cell: 2 }
// The town's sea: depth grows with distance from the beach outline (town.js island()).
export const TOWN_BOX = { x0: -330, x1: 380, z0: -420, z1: 200, cell: 2.5 }
// v21: the water round Kingsway, Akari and the East Hills.
export const EAST_BOX = { x0: 40, x1: 1015, z0: -860, z1: 640, cell: 3 }
// Swell: [wavelength m, amplitude m, direction degrees]. Peaked waves: h = A (2 e^(sin θ - 1) - 0.931).
const WAVES = [
  [41, 0.26, 200],
  [23, 0.15, 228],
  [13.5, 0.085, 178],
  [8.2, 0.05, 250],
  [5.1, 0.03, 205],
]
const G = 9.81
const W = WAVES.map(([L, A, deg]) => {
  const k = (2 * Math.PI) / L
  const a = (deg * Math.PI) / 180
  return { k, A, dx: Math.cos(a), dz: Math.sin(a), w: Math.sqrt(G * k) }
})
const TRAIL = 24 // points kept per boat wake
const BOATS = 2

// ---------- Sierra Water: periodic surface atlas (MIT, Rehan) ----------
// rg: wave slopes, b: intensity, a: distance to the nearest bubble edge.
function surfaceAtlas(n = 256) {
  const m = n - 1,
    size = n * n
  let seed = 0x719cada
  const rng = () => ((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296)
  const randomTable = () => Float32Array.from({ length: size }, rng)
  const random = randomTable()
  function tile(x, y, cells, offset) {
    x *= cells
    y *= cells
    const i = Math.floor(x),
      j = Math.floor(y),
      wrap = cells - 1
    const a = (i & wrap) + offset,
      b = ((i + 1) & wrap) + offset
    const c = (j & wrap) * n,
      d = ((j + 1) & wrap) * n
    x -= i
    y -= j
    x *= x * (3 - 2 * x)
    y *= y * (3 - 2 * y)
    return (random[c + a] * (1 - x) + random[c + b] * x) * (1 - y) + (random[d + a] * (1 - x) + random[d + b] * x) * y
  }
  const foamX = randomTable(),
    foamY = randomTable()
  function edge(x, y) {
    x *= 16
    y *= 16
    const ix = Math.floor(x),
      iy = Math.floor(y)
    let d1 = 10,
      d2 = 10
    for (let j = iy - 1; j <= iy + 1; j++)
      for (let i = ix - 1; i <= ix + 1; i++) {
        const p = (i & 15) + (j & 15) * 16
        const dx = i + foamX[p] - x,
          dy = j + foamY[p] - y
        const d = dx * dx + dy * dy
        d2 = Math.min(d2, Math.max(d1, d))
        d1 = Math.min(d1, d)
      }
    return Math.sqrt(d2) - Math.sqrt(d1)
  }
  const data = new Uint8Array(size * 4)
  const height = new Float32Array(size)
  const packed = (x) => Math.min(255, Math.max(0, Math.round(255 * x)))
  for (let i = 0; i < size; i++) {
    const u = (i & m) / n,
      v = Math.floor(i / n) / n
    const x = u + 0.066 * tile(u, v, 8, 0) + 0.012 * tile(u, v, 16, 16)
    const y = v + 0.065 * tile(u, v, 8, 32) + 0.012 * tile(u, v, 16, 48)
    const a = tile(x, y, 4, 60),
      b = tile(x, y, 8, 64),
      c = tile(x, y, 16, 72),
      d = tile(x, y, 32, 88),
      e = tile(x, y, 64, 120)
    height[i] = 0.43 * b + 0.33 * c + 0.17 * d + 0.07 * e
    data[4 * i + 2] = packed(a * 0.41 + b * 0.29 + c * 0.19 + d * 0.18 + e * 0.13 - 0.1)
    data[4 * i + 3] = packed(edge(x, y) * 1.64)
  }
  for (let i = 0; i < size; i++) {
    const row = i - (i & m)
    const dx = height[row + ((i + 1) & m)] - height[row + ((i - 1) & m)]
    const dz = height[(i + n) % size] - height[(i - n + size) % size]
    data[4 * i] = packed(0.5 - dx * 3.6)
    data[4 * i + 1] = packed(0.5 - dz * 3.6)
  }
  const tex = new T.DataTexture(data, n, n)
  tex.wrapS = tex.wrapT = T.RepeatWrapping
  tex.minFilter = T.LinearMipmapLinearFilter
  tex.magFilter = T.LinearFilter
  tex.generateMipmaps = true
  tex.needsUpdate = true
  return tex
}

// ---------- Sierra Water: hull response (MIT, Rehan) ----------
// Integrates y'' + 2d y' + w² (y - target) = 0 exactly for a target moving at constant speed
// between two probe sets, so a hull follows the waves with a natural lag and overshoot.
export function hullMotion(w, d) {
  const k = w * w,
    f = Math.sqrt(k - d * d)
  let previous = 0,
    velocity = 0
  return (position, target, dt) => {
    if (!dt) {
      previous = target
      velocity = 0
      return target
    }
    const rate = (target - previous) / dt
    const lag = (2 * d * rate) / k
    const q = position - previous + lag,
      v = velocity - rate
    const decay = Math.exp(-d * dt)
    const s = (decay * Math.sin(f * dt)) / f,
      c = decay * Math.cos(f * dt)
    previous = target
    velocity = rate + (c - d * s) * v - k * s * q
    return target - lag + (c + d * s) * q + s * v
  }
}

// ---------- Depth ----------
const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
// Where the beach outline crosses the line z, from left to right. A point is on land when an odd
// number of crossings lie to its right.
function crossings(pts, z) {
  const xs = []
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, zi] = pts[i],
      [xj, zj] = pts[j]
    if (zi > z !== zj > z) xs.push(((xj - xi) * (z - zi)) / (zj - zi) + xi)
  }
  return xs.sort((a, b) => a - b)
}
// Distance offshore -> depth: a gentle sandy shelf, then dropping off.
const shelf = (d) => Math.min(40, d * 0.075 + Math.max(0, d - 40) * 0.25)
// How far each cell of the box lies from land, and from that its depth.
function bakeShore(B, outlines, deeper = null) {
  const nx = Math.round((B.x1 - B.x0) / B.cell),
    nz = Math.round((B.z1 - B.z0) / B.cell)
  const dist = new Float32Array(nx * nz)
  const BIG = 1e6
  // Row by row: find where the outline crosses the row once, then fill between the crossings.
  for (let j = 0; j < nz; j++) {
    dist.fill(BIG, j * nx, j * nx + nx)
    for (const pts of outlines) {
      const xs = crossings(pts, B.z0 + (j + 0.5) * B.cell)
      let k = 0
      for (let i = 0; i < nx; i++) {
        const x = B.x0 + (i + 0.5) * B.cell
        while (k < xs.length && xs[k] <= x) k++
        if ((xs.length - k) % 2) dist[j * nx + i] = 0
      }
    }
  }
  // Two-pass chamfer distance (in cells) from the land.
  const a = 1,
    b = Math.SQRT2
  for (let j = 0; j < nz; j++)
    for (let i = 0; i < nx; i++) {
      let d = dist[j * nx + i]
      if (i > 0) d = Math.min(d, dist[j * nx + i - 1] + a)
      if (j > 0) {
        d = Math.min(d, dist[(j - 1) * nx + i] + a)
        if (i > 0) d = Math.min(d, dist[(j - 1) * nx + i - 1] + b)
        if (i < nx - 1) d = Math.min(d, dist[(j - 1) * nx + i + 1] + b)
      }
      dist[j * nx + i] = d
    }
  for (let j = nz - 1; j >= 0; j--)
    for (let i = nx - 1; i >= 0; i--) {
      let d = dist[j * nx + i]
      if (i < nx - 1) d = Math.min(d, dist[j * nx + i + 1] + a)
      if (j < nz - 1) {
        d = Math.min(d, dist[(j + 1) * nx + i] + a)
        if (i < nx - 1) d = Math.min(d, dist[(j + 1) * nx + i + 1] + b)
        if (i > 0) d = Math.min(d, dist[(j + 1) * nx + i - 1] + b)
      }
      dist[j * nx + i] = d
    }
  const depth = new Float32Array(nx * nz)
  const data = new Uint8Array(nx * nz * 4)
  for (let k = 0; k < nx * nz; k++) {
    // The land edge itself is half a cell in; the sand runs a little under the water line.
    depth[k] = dist[k] < BIG ? shelf(Math.max(0, dist[k] * B.cell - 1)) : 40
    if (deeper) depth[k] = deeper(B.x0 + ((k % nx) + 0.5) * B.cell, B.z0 + (Math.floor(k / nx) + 0.5) * B.cell, dist[k] * B.cell, depth[k])
    data[k * 4] = Math.round(Math.sqrt(depth[k] / 40) * 255) // sqrt: fine steps in the shallows
    data[k * 4 + 3] = 255
  }
  const tex = new T.DataTexture(data, nx, nz)
  tex.magFilter = tex.minFilter = T.LinearFilter
  tex.needsUpdate = true
  return { tex, depth, nx, nz }
}

function isleTexture(isle) {
  const tex = new T.DataTexture(isle.data, isle.nx, isle.nz)
  tex.magFilter = tex.minFilter = T.LinearFilter
  tex.needsUpdate = true
  return tex
}
function bakeLake(ground) {
  const B = LAKE_BOX
  const nx = Math.round((B.x1 - B.x0) / B.cell),
    nz = Math.round((B.z1 - B.z0) / B.cell)
  const data = new Uint8Array(nx * nz * 4)
  const depth = new Float32Array(nx * nz)
  for (let j = 0; j < nz; j++)
    for (let i = 0; i < nx; i++) {
      const x = B.x0 + (i + 0.5) * B.cell,
        z = B.z0 + (j + 0.5) * B.cell
      const d = Math.max(0, SEA - ground(x, z))
      depth[j * nx + i] = d
      data[(j * nx + i) * 4] = Math.min(255, Math.round(d * 16))
      data[(j * nx + i) * 4 + 3] = 255
    }
  const tex = new T.DataTexture(data, nx, nz)
  tex.magFilter = tex.minFilter = T.LinearFilter
  tex.needsUpdate = true
  return { tex, depth, nx, nz }
}

// ---------- Shaders ----------
const COMMON = /* glsl */ `
uniform float uTime, uWind, uSwell;
uniform vec4 uLakeBox, uTownBox, uIsleBox, uEastBox; // x0, z0, 1/w, 1/d
uniform sampler2D uLakeDepth, uTownDepth, uIsleDepth, uEastDepth;
#define NW ${WAVES.length}
const vec4 WAVE[NW] = vec4[NW](${W.map((w) => `vec4(${w.dx.toFixed(5)},${w.dz.toFixed(5)},${w.k.toFixed(5)},${w.w.toFixed(5)})`).join(',')});
const float AMP[NW] = float[NW](${W.map((w) => w.A.toFixed(4)).join(',')});
float hash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
vec2 lakeUV(vec2 p){return (p-uLakeBox.xy)*uLakeBox.zw;}
float inLake(vec2 p){vec2 u=lakeUV(p);return step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.);}
vec2 isleUV(vec2 p){return (p-uIsleBox.xy)*uIsleBox.zw;}
float inIsle(vec2 p){vec2 u=isleUV(p);return step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.);}
// Still water: Otter Lake, and Amberveld's waterhole (v18).
float calm(vec2 p){return max(inLake(p),inIsle(p)*texture2D(uIsleDepth,isleUV(p)).g);}
// Depth below the surface in metres (40 = open sea).
float depthAt(vec2 p){
  // v19: Northwood's valley floor is land (the sea plane stays flat and hidden under it).
  if(p.x>${(NW.x0 - 46).toFixed(1)}&&p.x<${(NW.x1 + 46).toFixed(1)}&&p.y<${(NW.z1 + 2).toFixed(1)}&&p.y>${(NW.z0 - 60).toFixed(1)}) return 0.;
  if(inLake(p)>.5) return texture2D(uLakeDepth,lakeUV(p)).r*16.;
  if(inIsle(p)>.5){float r=texture2D(uIsleDepth,isleUV(p)).r;return max(0.,r*r*40.+(noise(p*.27)-.5)*.12);}
  vec2 v=(p-uEastBox.xy)*uEastBox.zw;
  if(v.x>0.&&v.x<1.&&v.y>0.&&v.y<1.){float r=texture2D(uEastDepth,v).r;return max(0.,r*r*40.+(noise(p*.27)-.5)*.12);}
  vec2 u=(p-uTownBox.xy)*uTownBox.zw;
  if(u.x<0.||u.x>1.||u.y<0.||u.y>1.) return 40.;
  // A little noise so the shelf's edge isn't a smooth curve.
  float r=texture2D(uTownDepth,u).r;
  return max(0.,r*r*40.+(noise(p*.27)-.5)*.12);
}
// Wave size here: full on the open sea, small on the lake, smaller on the river; the swell dies in
// the shallows. Wind makes it bigger.
float swellAt(vec2 p,float depth){
  float s=mix(1.,.2,calm(p));
  return s*uSwell*mix(.45,1.35,uWind)*smoothstep(0.,2.6,depth);
}
// Height and slope of the swell. fade drops the short waves with distance (no shimmer far out).
vec3 waves(vec2 p,float amp,float fade){
  float h=0.;vec2 g=vec2(0.);
  for(int i=0;i<WAVES_USED;i++){
    vec4 w=WAVE[i];
    float a=AMP[i]*amp*(i>1?fade:1.);
    float th=dot(w.xy,p)*w.z-w.w*uTime;
    float e=exp(sin(th)-1.);
    h+=a*(2.*e-.931);
    g+=a*2.*e*cos(th)*w.z*w.xy;
  }
  return vec3(h,g);
}
`

const VERT = /* glsl */ `
// The surface itself always has every wave, so boats (heightAt) sit on what is drawn.
#undef WAVES_USED
#define WAVES_USED ${WAVES.length}
${COMMON}
uniform float uNear;
varying vec3 wp;
varying float vDepth;
void main(){
  vec4 w=modelMatrix*vec4(position,1.);
  float depth=depthAt(w.xz);
  float d=distance(cameraPosition.xz,w.xz);
  float lift=1.-smoothstep(uNear*.6,uNear,d);
  if(lift>0.) w.y+=waves(w.xz,swellAt(w.xz,depth),1.).x*lift;
  wp=w.xyz;vDepth=depth;
  gl_Position=projectionMatrix*viewMatrix*w;
}`

const FRAG = /* glsl */ `
${COMMON}
uniform float uFogD, uFar, uQuality;
uniform vec3 uTint, uFog, uSkyTop, uSkyHor;
uniform vec4 uGlint;
uniform sampler2D uAtlas;
uniform vec4 uTrail[${TRAIL * BOATS}];
uniform vec4 uBoat[${BOATS}]; // x, z, beam, wake on
varying vec3 wp;
varying float vDepth;
// Foam and ridges of the Kelvin wake behind one boat. Points run from the stern backwards:
// x, z, age (s), speed (m/s).
vec2 wake(vec2 p,int b){
  vec4 B=uBoat[b];
  if(B.w<.5||distance(p,B.xy)>140.) return vec2(0.);
  float foam=0.,ridge=0.;
  for(int i=0;i<${TRAIL - 1};i++){
    vec4 a=uTrail[b*${TRAIL}+i],c=uTrail[b*${TRAIL}+i+1];
    if(c.z<0.) break;
    vec2 ab=c.xy-a.xy;float L=dot(ab,ab);
    if(L<1e-4) continue;
    // Measure across the track: only where p is level with this piece of it (no round ends).
    float u=dot(p-a.xy,ab)/L;
    if(u<-.02||u>1.02) continue;
    u=clamp(u,0.,1.);
    float age=mix(a.z,c.z,u),spd=mix(a.w,c.w,u);
    vec2 ap=p-a.xy;
    float lat=abs(ap.x*ab.y-ap.y*ab.x)/sqrt(L);
    if(lat>B.z+age*spd*.36+6.) continue;
    // The arms spread at about 19.5 degrees: half-width grows with the distance travelled.
    float half_=B.z*.6+age*spd*.34;
    float fade=exp(-age*.15)*smoothstep(1.,4.,spd);
    float ax=(lat-half_)/(.4+age*.22),arm=exp(-ax*ax); // no pow(): its result for a negative base is undefined
    float wash=exp(-pow(lat/(B.z*.55+age*.25),2.))*exp(-age*.55);
    foam=max(foam,(arm+wash*1.2)*fade);
    ridge=max(ridge,arm*fade);
  }
  return vec2(foam,ridge);
}
void main(){
  vec2 p=wp.xz;
  float d=distance(cameraPosition,wp);
  // At the edge of a triangle, smoothed edges (MSAA) can ask for a point just outside it, where the
  // depth runs far below zero. The colour then explodes: a red spot, or a black screen once the
  // glow effect has spread it. So keep the depth in its real range.
  float depth=clamp(vDepth,0.,40.);
  float amp=swellAt(p,depth);
  float fade=1.-smoothstep(120.,700.,d);
  vec3 wv=waves(p,amp,fade);
  // Detail from the Sierra surface atlas: two drifting octaves, stronger in wind.
  vec4 t1=texture2D(uAtlas,p*.045+vec2(.011,.006)*uTime);
  #ifdef PHONE
  vec4 t2=t1.gbar;
  #else
  vec4 t2=texture2D(uAtlas,p*.11-vec2(.004,.017)*uTime);
  #endif
  float chop=(.12+.5*uWind)*mix(1.,.45,calm(p))*(1.-smoothstep(60.,900.,d)*.75);
  vec2 slope=wv.yz+((t1.rg-.5)*.9+(t2.rg-.5)*(uQuality>0.?.6:0.))*chop;
  // Boat wakes.
  vec2 wk=vec2(0.);
  for(int b=0;b<${BOATS};b++){vec2 k=wake(p,b);wk=max(wk,k);}
  slope+=(t2.rg-.5)*wk.y*1.6;
  vec3 N=normalize(vec3(-slope.x,1.,-slope.y));
  vec3 V=normalize(cameraPosition-wp);
  float cosV=max(dot(N,V),0.);
  float F=.02+.98*pow(1.-cosV,5.);
  F=mix(F,1.,.0);
  // Sky seen in the water.
  vec3 R=reflect(-V,N);
  vec3 sky=mix(uSkyHor,uSkyTop,pow(clamp(R.y,0.,1.),.55));
  // The water itself: clear blue-green over depth, the bed showing through the shallows.
  float lake=calm(p);
  // Amberveld's waterhole is muddy: brown-green and murky (v18).
  float murk=inIsle(p)*texture2D(uIsleDepth,isleUV(p)).g;
  vec3 deep=mix(mix(vec3(.018,.075,.13),vec3(.03,.085,.075),lake),vec3(.045,.05,.022),murk);
  vec3 bed=mix(mix(vec3(.62,.55,.38),vec3(.36,.33,.26),lake),vec3(.22,.17,.1),murk);
  float path=depth/max(cosV,.2);
  vec3 trans=exp(-vec3(.42,.095,.07)*path*mix(1.,1.5,lake)*(1.+murk*2.5));
  vec3 body=mix(deep*(.85+.3*t1.b),bed,trans);
  body+=vec3(.01,.045,.04)*smoothstep(.15,.6,wv.x/(amp+.01))*(1.-lake*.5); // light through the crests
  vec3 color=mix(body*uTint,sky,F);
  // Foam: on crests in wind, where the swell meets the shore, and in wakes.
  float crest=smoothstep(.55,1.05,wv.x/(amp*1.15+.001))*smoothstep(.45,.95,uWind)*(1.-lake*.7);
  // The swash line moves up and down the beach with the waves; a thin lacy band behind it.
  float lap=.18+.14*sin(uTime*.9+wv.x*6.+p.x*.03+p.y*.02);
  float shore=(1.-smoothstep(lap*.5,lap+.25,depth))*.85*(1.-murk*.85);
  float amount=max(max(crest*.8,shore),wk.x);
  float edge=mix(t2.a,t1.a,.35);
  float f=amount*smoothstep(.1+.35*amount,.02,edge-(t1.b-.5)*.15);
  f=max(f,wk.x*.4);
  f=max(f,(1.-smoothstep(lap*.4,lap*.4+.06,depth))*.8*(1.-murk*.9));
  color=mix(color,vec3(.93,.96,.97)*uTint,clamp(f,0.,1.)*.9);
  // The sun on the water.
  color+=uGlint.w*pow(max(dot(R,uGlint.xyz),0.),uQuality>0.?260.:180.)*vec3(1.,.93,.8)*(1.-f)*2.2;
  float haze=max(1.-exp(-d*.00061),1.-exp(-pow(uFogD*d,2.)));
  haze=max(haze,smoothstep(uFar*${HAZE_START},uFar*${HAZE_END},d)); // the view distance, as in haze.js
  color=mix(color,uFog,haze);
  // Shallows in the lake and river are see-through to the real bed.
  float alpha=mix(1.,clamp(1.-trans.g*.9+F+f,0.,1.),lake);
  gl_FragColor=vec4(color,alpha);
  #include <colorspace_fragment>
}`

// The grid that follows the camera: 2 m cells to ±near, then widening cells to ±far.
function grid(near, far, inner, outer) {
  const n = inner + outer
  const coord = []
  for (let i = -n; i <= n; i++) {
    const a = Math.abs(i)
    let v
    if (a <= inner) v = (a / inner) * near
    else {
      const u = (a - inner) / outer
      v = near + (far - near) * (u * 0.35 + u * u * 0.65)
    }
    coord.push(Math.sign(i) * v)
  }
  const m = coord.length
  const pos = new Float32Array(m * m * 3)
  for (let j = 0; j < m; j++)
    for (let i = 0; i < m; i++) {
      pos.set([coord[i], 0, coord[j]], (j * m + i) * 3)
    }
  const idx = []
  for (let j = 0; j < m - 1; j++)
    for (let i = 0; i < m - 1; i++) {
      const a = j * m + i
      idx.push(a, a + m, a + 1, a + 1, a + m, a + m + 1)
    }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.BufferAttribute(pos, 3))
  g.setIndex(idx)
  g.boundingSphere = new T.Sphere(new T.Vector3(), far * 1.5)
  return g
}

export function createSeaWater({ scene, ground, shore = [], isle = null }) {
  const lakeData = bakeLake(ground)
  const isleData = isle ? isleTexture(isle) : null
  const IB = isle ? isle.box : { x0: 1e6, x1: 1e6 + 1, z0: 1e6, z1: 1e6 + 1, cell: 1 }
  const townData = bakeShore(TOWN_BOX, shore.length ? [shore] : [])
  const TB = TOWN_BOX
  // The quays of both islands go down steeply; the hills run on under the water as they are.
  const EB = EAST_BOX
  const eastData = bakeShore(EB, SHORES, (x, z, d) => {
    const quay = d < 1 ? 0 : Math.min(40, 1.6 + d * 0.3)
    let h = Math.min(quay, Math.max(0, SEA - Math.max(-41, landAt(x, z))))
    // The town's beach, fading out towards the edge of its own picture.
    const edge = Math.min(TB.x1 - x, z - TB.z0, TB.z1 - z)
    if (edge > 0) h = Math.min(h, townData.depth[Math.floor((z - TB.z0) / TB.cell) * townData.nx + Math.floor((x - TB.x0) / TB.cell)] + Math.max(0, 40 - edge * 0.5))
    return h
  })
  const B = LAKE_BOX
  const time = { value: 0 }
  const trail = Array.from({ length: TRAIL * BOATS }, () => new T.Vector4(0, 0, -1, 0))
  const boatU = Array.from({ length: BOATS }, () => new T.Vector4())
  const uniforms = {
    uTime: time,
    uWind: { value: 0.3 },
    uSwell: { value: 1 },
    uNear: { value: 120 },
    uQuality: { value: 1 },
    uLakeBox: { value: new T.Vector4(B.x0, B.z0, 1 / (B.x1 - B.x0), 1 / (B.z1 - B.z0)) },
    uLakeDepth: { value: lakeData.tex },
    uTownBox: { value: new T.Vector4(TB.x0, TB.z0, 1 / (TB.x1 - TB.x0), 1 / (TB.z1 - TB.z0)) },
    uTownDepth: { value: townData.tex },
    uIsleBox: { value: new T.Vector4(IB.x0, IB.z0, 1 / (IB.x1 - IB.x0), 1 / (IB.z1 - IB.z0)) },
    uIsleDepth: { value: isleData || townData.tex },
    uEastBox: { value: new T.Vector4(EB.x0, EB.z0, 1 / (EB.x1 - EB.x0), 1 / (EB.z1 - EB.z0)) },
    uEastDepth: { value: eastData.tex },
    uAtlas: { value: surfaceAtlas() },
    uTrail: { value: trail },
    uBoat: { value: boatU },
    uFogD: { value: 0 },
    uFar: { value: 3000 },
    uTint: { value: new T.Color(1, 1, 1) },
    uFog: { value: new T.Color(0.5, 0.66, 0.82) },
    uSkyTop: { value: new T.Color(0x6fa6d8) },
    uSkyHor: { value: new T.Color(0xbcd8ea) },
    uGlint: { value: new T.Vector4(0, 1, 0, 0) },
  }
  const material = new T.ShaderMaterial({ uniforms, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: true, defines: { WAVES_USED: WAVES.length } })
  const geos = { high: grid(120, 2300, 60, 40), low: grid(96, 2300, 24, 30) }
  const mesh = new T.Mesh(geos.high, material)
  mesh.frustumCulled = false
  mesh.renderOrder = -1 // first among transparent things: wakes of smoke and spray draw over it
  mesh.position.y = SEA
  scene.add(mesh)

  // CPU copy of the waves for boats.
  function depthAt(x, z) {
    if (x > NW.x0 - 46 && x < NW.x1 + 46 && z < NW.z1 + 2 && z > NW.z0 - 60) return 0
    if (isle && x >= IB.x0 && x <= IB.x1 && z >= IB.z0 && z <= IB.z1) {
      const i = Math.min(isle.nx - 1, Math.floor((x - IB.x0) / IB.cell)),
        j = Math.min(isle.nz - 1, Math.floor((z - IB.z0) / IB.cell))
      return isle.depth[j * isle.nx + i]
    }
    if (x >= B.x0 && x <= B.x1 && z >= B.z0 && z <= B.z1) {
      const i = Math.min(lakeData.nx - 1, Math.max(0, Math.floor((x - B.x0) / B.cell))),
        j = Math.min(lakeData.nz - 1, Math.max(0, Math.floor((z - B.z0) / B.cell)))
      return lakeData.depth[j * lakeData.nx + i]
    }
    if (x > EB.x0 && x < EB.x1 && z > EB.z0 && z < EB.z1) return eastData.depth[Math.floor((z - EB.z0) / EB.cell) * eastData.nx + Math.floor((x - EB.x0) / EB.cell)]
    if (x >= TB.x0 && x <= TB.x1 && z >= TB.z0 && z <= TB.z1) {
      const i = Math.min(townData.nx - 1, Math.floor((x - TB.x0) / TB.cell)),
        j = Math.min(townData.nz - 1, Math.floor((z - TB.z0) / TB.cell))
      return townData.depth[j * townData.nx + i]
    }
    return 40
  }
  function heightAt(x, z) {
    let inLake = x >= B.x0 && x <= B.x1 && z >= B.z0 && z <= B.z1
    if (isle && x >= IB.x0 && x <= IB.x1 && z >= IB.z0 && z <= IB.z1) {
      const i = Math.min(isle.nx - 1, Math.floor((x - IB.x0) / IB.cell)),
        j = Math.min(isle.nz - 1, Math.floor((z - IB.z0) / IB.cell))
      inLake = !!isle.calm[j * isle.nx + i]
    }
    const wind = uniforms.uWind.value
    const amp = (inLake ? 0.2 : 1) * uniforms.uSwell.value * (0.45 + 0.9 * wind) * smooth(0, 2.6, depthAt(x, z))
    let h = 0
    for (const w of W) {
      const th = (w.dx * x + w.dz * z) * w.k - w.w * time.value
      h += w.A * amp * (2 * Math.exp(Math.sin(th) - 1) - 0.931)
    }
    return SEA + h
  }

  // Wakes: every boat keeps a trail of where its stern has been.
  const trails = []
  function updateWakes(boats, dt) {
    boats.slice(0, BOATS).forEach((b, k) => {
      const t = (trails[k] ||= { pts: [], timer: 0 })
      const sp = Math.abs(b.speed)
      const len = b.len || 5
      const sx = b.x - Math.sin(b.yaw) * len * 0.45,
        sz = b.z - Math.cos(b.yaw) * len * 0.45
      for (const q of t.pts) q.age += dt
      while (t.pts.length && t.pts[t.pts.length - 1].age > 16) t.pts.pop()
      t.timer -= dt
      if (sp > 1 && t.timer <= 0) {
        t.pts.unshift({ x: sx, z: sz, age: 0, speed: sp })
        if (t.pts.length > TRAIL - 1) t.pts.length = TRAIL - 1
        t.timer = 0.35
      }
      // The head of the trail is always the stern itself.
      const all = [{ x: sx, z: sz, age: 0, speed: sp }, ...t.pts]
      for (let i = 0; i < TRAIL; i++) {
        const q = all[i]
        trail[k * TRAIL + i].set(q ? q.x : 0, q ? q.z : 0, q ? q.age : -1, q ? q.speed : 0)
      }
      boatU[k].set(b.x, b.z, b.beam || 2, all.length > 1 ? 1 : 0)
    })
  }

  let quality = 'high'
  return {
    mesh,
    material,
    uniforms,
    time,
    heightAt,
    depthAt,
    setQuality(q) {
      quality = q
      mesh.geometry = q === 'phone' ? geos.low : geos.high
      uniforms.uNear.value = q === 'phone' ? 96 : 120
      uniforms.uQuality.value = q === 'phone' ? 0 : 1
      // Phones: the three longest waves and one atlas sample per pixel.
      material.defines = q === 'phone' ? { WAVES_USED: 3, PHONE: 1 } : { WAVES_USED: WAVES.length }
      material.needsUpdate = true
    },
    // Each frame: follow the camera on a 2 m step (so the grid never swims), and feed the wakes.
    update(cam, dt, boats = []) {
      const step = quality === 'phone' ? 4 : 2
      mesh.position.x = Math.round(cam.position.x / step) * step
      mesh.position.z = Math.round(cam.position.z / step) * step
      updateWakes(boats, dt)
    },
  }
}
