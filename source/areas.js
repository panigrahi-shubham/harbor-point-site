// v21: the looks of Kingsway, Akari, their bridges and the East Hills roads.
//
// The game page stays small: each area is a packed file next to it (areas/*.bin, made by
// tools/east/pack.py from the Godot project). It is fetched when the player comes near, unpacked a
// few milliseconds at a time, and handed to the streaming (graphics.js), which draws only the
// cells in view. A page that has to work from one single file can carry the same files inside it,
// as <script type="text/plain" id="area-kingsway.bin"> with base64 text.
//
// The walls are drawn by maths in the shader, so they stay sharp up close and need no pictures:
// windows sit back in the wall, have rooms behind them, and light up at night.
import * as T from 'three'
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js'
import { view } from './graphics.js'
import { limitGlow } from './haze.js'
import { addSway, wind } from './sway.js'
import { plantPines } from './scenery.js'
import { SHORES, STREET, LEAVES, LAMPS, PINES, TURBINES, LAKE, unpack, CYCLE } from './east.js'

const { max, min, hypot, PI } = Math
// Name, the files it needs and the rectangle it covers: x0, z0, x1, z1.
const AREAS = [
  { name: 'kingsway', box: [165, 262, 475, 505], pictures: ['signs', 'spill'] },
  { name: 'akari', box: [568, 278, 890, 500], pictures: ['signs', 'spill'] },
  { name: 'links', box: [205, 100, 720, 480], pictures: ['signs', 'spill'] },
  { name: 'hills', box: [214, -600, 950, 262], pictures: ['boards'] },
]

// ---------- Reading a file ----------
async function bytes(file) {
  const inside = document.getElementById('area-' + file)
  if (inside) {
    const s = atob(inside.textContent.trim()),
      out = new Uint8Array(s.length)
    for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i)
    return out.buffer
  }
  const r = await fetch('areas/' + file + '?v=21')
  if (!r.ok) throw new Error(file + ' ' + r.status)
  return r.arrayBuffer()
}
async function gunzip(buffer) {
  const stream = new Blob([buffer]).stream().pipeThrough(new DecompressionStream('gzip'))
  return new Uint8Array(await new Response(stream).arrayBuffer())
}
// Unpacking happens between frames, a few milliseconds at a time.
let sliceEnd = 0
function breathe() {
  if (performance.now() < sliceEnd) return null
  return new Promise((ok) =>
    setTimeout(() => {
      sliceEnd = performance.now() + 5
      ok()
    }, 8),
  )
}

// The columns of one mesh, in the order that pack.py wrote them.
function reader(data) {
  let p = 0
  return {
    skip: (n) => (p += n),
    // 16 bit numbers, each stored as the difference to the one before: low bytes, then high bytes.
    words(n) {
      const out = new Uint16Array(n)
      let v = 0
      for (let i = 0; i < n; i++) out[i] = v = (v + data[p + i] + (data[p + n + i] << 8)) & 65535
      p += n * 2
      return out
    },
    // Columns of bytes, one running difference across all of them.
    bytes(n, columns, wide = columns) {
      const out = new Uint8Array(n * wide)
      let v = 0
      for (let c = 0; c < columns; c++) for (let i = 0; i < n; i++) out[i * wide + c] = v = (v + data[p++]) & 255
      return out
    },
    // Corner numbers: how far below the highest one so far.
    index(n, corners) {
      const out = corners > 65535 ? new Uint32Array(n) : new Uint16Array(n)
      let top = 0
      for (let i = 0; i < n; i++) {
        const back = data[p + i] + (data[p + n + i] << 8)
        out[i] = top - back
        if (!back) top++
      }
      p += n * 2
      return out
    },
  }
}
function readMesh(r, m) {
  const g = new T.BufferGeometry(),
    pos = new Float32Array(m.n * 3)
  for (let c = 0; c < 3; c++) {
    const q = r.words(m.n)
    for (let i = 0; i < m.n; i++) pos[i * 3 + c] = q[i] * m.st[c] + m.lo[c]
  }
  g.setAttribute('position', new T.BufferAttribute(pos, 3))
  const n8 = r.bytes(m.n, 3, 4),
    normal = new Int8Array(n8.length)
  for (let i = 0; i < n8.length; i++) normal[i] = n8[i] - 128
  g.setAttribute('normal', new T.BufferAttribute(normal, 4, true))
  if (m.k === 'wall' || m.k === 'sign') {
    const u = r.words(m.n),
      v = r.words(m.n),
      uv = new Float32Array(m.n * 2)
    for (let i = 0; i < m.n; i++) {
      uv[i * 2] = m.k === 'wall' ? ((u[i] << 16) >> 16) / 64 : u[i] / 65535
      uv[i * 2 + 1] = m.k === 'wall' ? ((v[i] << 16) >> 16) / 64 : v[i] / 65535
    }
    g.setAttribute('uv', new T.BufferAttribute(uv, 2))
    g.setAttribute('what', new T.BufferAttribute(r.bytes(m.n, 2, 4), 4))
  }
  if (m.k !== 'sign') g.setAttribute('tint', new T.BufferAttribute(r.bytes(m.n, 4), 4, true))
  g.setIndex(new T.BufferAttribute(r.index(m.i, m.n), 1))
  g.computeBoundingSphere()
  return g
}

// ---------- Materials ----------
const HASH = `
float cHash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float cNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(cHash(i),cHash(i+vec2(1,0)),f.x),mix(cHash(i+vec2(0,1)),cHash(i+vec2(1,1)),f.x),f.y);}`
// Light that lamps, shop windows and signs throw on what is near them (a picture of both islands).
const SPILL = `
uniform sampler2D uSpill;
vec3 streetLight(vec3 w,float dark){
  vec2 u=(w.xz-vec2(160.,250.))/vec2(736.,280.);
  if(dark<.01||u.x<0.||u.y<0.||u.x>1.||u.y>1.) return vec3(0.);
  vec3 s=texture2D(uSpill,u).rgb;
  return s*s*dark*1.05*exp(-max(w.y-5.,0.)*.16);
}`
// Every city material is three.js's Lambert with its own colour and its own light added.
// `paint` is GLSL that sets `vec3 seen` (colour) and `vec3 shine` (light of its own).
function cityMaterial(name, shared, { attributes, vertex, head, paint }) {
  const m = new T.MeshLambertMaterial()
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, shared)
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>\n${attributes}\nvarying vec3 vAt;varying vec3 vWall;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvAt=position;vWall=normal;\n${vertex}`)
    s.fragmentShader = s.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
uniform float uNight,uRain;uniform vec3 uSky;uniform vec2 uWind;
varying vec3 vAt;varying vec3 vWall;
${HASH}${SPILL}${head}`,
      )
      .replace(
        '#include <color_fragment>',
        `vec3 seen=vec3(1.),shine=vec3(0.);
{${paint}}
diffuseColor.rgb=seen;`,
      )
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=shine;')
  }
  m.customProgramCacheKey = () => 'city-' + name
  return m
}

const FACADE_HEAD = `
flat varying float vStyle;flat varying float vSeed;flat varying vec3 vTint;flat varying float vShop;varying vec2 vWallUv;
// 0 brownstone, 1 brick flats, 2 iron loft, 3 stone tower, 4 glass tower, 5 ribbon offices, 6 bare brick,
// 7 bare plaster, 8 narrow shop tower, 9 flats with balconies, 10 small house, 11 metal shed,
// 12 bronze glass, 13 timber lattice, 14 bare stone
const vec2 BAY[15]=vec2[15](vec2(2.3,3.5),vec2(2.1,3.2),vec2(2.6,4.2),vec2(1.8,3.6),vec2(1.5,3.8),vec2(3.,3.7),vec2(2.,3.),
  vec2(2.,3.),vec2(2.4,3.3),vec2(3.2,3.),vec2(2.7,2.9),vec2(2.,3.),vec2(1.6,3.9),vec2(1.8,2.8),vec2(2.,3.));
// Share of the bay left and right of the window, below it and above it.
const vec3 EDGE[15]=vec3[15](vec3(.27,.22,.15),vec3(.26,.26,.18),vec3(.12,.17,.13),vec3(.22,.24,.06),vec3(.035,.05,.03),
  vec3(.05,.34,.12),vec3(.5),vec3(.5),vec3(.07,.30,.13),vec3(.09,.05,.12),vec3(.27,.34,.20),vec3(.5),vec3(.03,.12,.02),vec3(.08,.16,.14),vec3(.5));
// Depth of the window in the wall, share of lit rooms at night, warm light, surface (0 smooth, 1 brick,
// 2 stone blocks, 3 small tiles, 4 metal ribs)
const vec4 FEEL[15]=vec4[15](vec4(.22,.42,.95,2.),vec4(.2,.46,.85,1.),vec4(.32,.36,.7,0.),vec4(.28,.38,.55,2.),vec4(.05,.42,.35,0.),
  vec4(.18,.34,.25,0.),vec4(0.,0.,0.,1.),vec4(0.),vec4(.1,.62,.55,3.),vec4(.9,.48,.8,0.),vec4(.12,.45,.9,0.),vec4(0.,0.,0.,4.),vec4(.05,.4,.6,0.),vec4(.08,.9,1.,0.),vec4(0.,0.,0.,2.));
float hash(vec2 p){p=fract(p*vec2(123.34,456.21)+vSeed*.137);p+=dot(p,p+45.32);return fract(p.x*p.y);}
// 1 inside the opening, 0 on the wall, softened to the size of a pixel.
float opening(vec2 f,vec3 e,vec2 w){
  return smoothstep(e.x-w.x,e.x+w.x,f.x)*(1.-smoothstep(1.-e.x-w.x,1.-e.x+w.x,f.x))
    *smoothstep(e.y-w.y,e.y+w.y,f.y)*(1.-smoothstep(1.-e.z-w.y,1.-e.z+w.y,f.y));
}
float line(float x,float half_,float px){return 1.-smoothstep(half_,half_+px,abs(x));}`
const FACADE = `
  int style=int(vStyle+.5);
  vec4 feel=FEEL[style];
  float u=vWallUv.x,v=vWallUv.y;
  vec3 wn=normalize(vWall);
  vec2 pxM=fwidth(vWallUv)*.75+.0005; // one pixel in metres
  bool shop=v>=0.&&v<vShop;
  // ---- the bare surface
  vec3 body=vTint;
  float near=1.-smoothstep(.012,.05,max(pxM.x,pxM.y));
  int surface=int(feel.w+.5);
  if(surface==1){
    float row=floor(v/.075);
    vec2 b=vec2(u/.22+.5*mod(row,2.),v/.075),bf=fract(b);
    float joint=max(line(min(bf.x,1.-bf.x),.03,pxM.x/.22),line(min(bf.y,1.-bf.y),.08,pxM.y/.075));
    body*=mix(1.,.82+.36*hash(floor(b)),near);
    body=mix(body,body*.55+.05,joint*.7*near);
    body*=.92+.16*hash(floor(vec2(u/1.4,v/.9)));
  }else if(surface==2){
    float row=floor(v/.6);
    vec2 b=vec2(u/1.15+.5*mod(row,2.),v/.6),bf=fract(b);
    float joint=max(line(min(bf.x,1.-bf.x),.008,pxM.x/1.15),line(min(bf.y,1.-bf.y),.016,pxM.y/.6));
    body*=.94+.12*hash(floor(b));
    body*=1.-joint*.4*near;
  }else if(surface==3){
    vec2 bf=fract(vec2(u,v)/.1);
    float joint=max(line(min(bf.x,1.-bf.x),.04,pxM.x/.1),line(min(bf.y,1.-bf.y),.04,pxM.y/.1));
    body*=1.-joint*.35*near;
  }else if(surface==4){
    body*=.86+.2*abs(sin(u*10.5))*near+.1*(1.-near);
  }else{
    body*=.95+.1*hash(floor(vec2(u/2.6,v/3.1)));
  }
  // Rain streaks under the ledges, soot near the street.
  body*=1.-.1*hash(vec2(floor(u*1.7),floor(v/7.)))*smoothstep(0.,1.,fract(v/7.));
  body*=.74+.26*smoothstep(0.,7.,v);
  vec3 trim=style==4||style==12?vTint:mix(vTint*1.25,vec3(.62,.59,.54),.5);
  // ---- which window
  vec2 size=BAY[style];
  vec3 e=EDGE[style];
  float base=vShop;
  if(shop){
    size=vec2(size.x*max(1.,floor(3.3/size.x+.5)),vShop);
    e=vec3(.045,.10,.24);
    feel.x=.25;
    base=0.;
  }
  bool bare=e.y>=.5||(!shop&&v<base);
  vec2 g=vec2(u,v-base)/size,cell=floor(g),f=fract(g),px=pxM/size;
  float blur=smoothstep(.22,.8,max(px.x,px.y)); // far away: use the average instead of shimmering
  float pane=0.;
  seen=body;
  vec3 vd=normalize(vAt-cameraPosition);
  if(!bare){
    vec3 right=normalize(cross(vec3(0.,1.,0.),wn));
    float r1=hash(cell+(shop?91.:0.)),r2=hash(cell.yx+17.3),r3=hash(cell*1.7+5.1);
    float du=dot(vd,right),dn=max(-dot(vd,wn),.03);
    float open=opening(f,e,px);
    // Sills, lintels and window frames stand on the wall.
    if(!shop&&style<4){
      float sill=step(e.x-.06,f.x)*step(f.x,1.-e.x+.06);
      float ledge=max(step(e.y-.055,f.y)*step(f.y,e.y),step(1.-e.z,f.y)*step(f.y,1.-e.z+(style==1?.075:.055)));
      seen=mix(seen,trim*(f.y<.5?1.05:.95),sill*ledge*(1.-blur));
    }
    if(style==3&&!shop){
      // Uprights run past dark panels between the floors.
      float upright=1.-smoothstep(e.x-.02,e.x+px.x,min(f.x,1.-f.x));
      seen=mix(seen*vec3(.46,.47,.5),body*1.04,upright);
    }
    if(style==5&&!shop) seen*=.93+.14*step(.17,f.y);
    // The glass lies deeper than the wall: slide along the view ray to where it is.
    vec2 slide=vec2(du,vd.y)/dn*feel.x/size;
    vec2 fg=f+clamp(slide,vec2(-.6),vec2(.6));
    float inside=opening(fg,e,px*1.2);
    vec3 reveal=body*(abs(slide.x)>abs(slide.y)?.5:(slide.y>0.?.34:.72));
    // Bars of the window.
    vec2 span=vec2(1.-2.*e.x,1.-e.y-e.z),k=(fg-e.xy)/span,kp=px/span;
    float bar=max(line(min(k.x,1.-k.x),.025,kp.x),line(min(k.y,1.-k.y),.02,kp.y));
    if(shop){
      bar=max(bar,line(k.y-.8,.012,kp.y));
      bar=max(bar,line(k.x-.5,.008,kp.x)*step(k.y,.8));
    }else if(style<=1||style==10){
      bar=max(bar,line(k.y-.5,.025,kp.y)); // sash window
    }else if(style==2){
      bar=max(bar,max(line(k.x-.33,.012,kp.x),line(k.x-.66,.012,kp.x)));
      bar=max(bar,line(k.y-.68,.015,kp.y));
    }else if(style==8||style==9||style==5){
      bar=max(bar,line(k.x-.5,.018,kp.x));
    }else if(style==13){
      bar=max(bar,line(fract(k.x*7.)-.5,.1,kp.x*7.));
      bar=max(bar,line(fract(k.y*2.)-.5,.04,kp.y*2.));
    }
    bar*=1.-blur;
    vec3 paint_=mix(vec3(.62,.54,.45),vec3(.42,.5,.56),r3);
    if(shop) paint_=mix(mix(vec3(.75,.6,.42),vec3(.72,.76,.78),r3),vec3(.65,.3,.28),step(.8,r2));
    vec3 room=paint_*.6;
    #ifdef ROOMS
    // Look into the room: find where the view ray meets its back, sides, floor or ceiling.
    float deep=shop?5.5:(style==4||style==12||style==5?6.5:3.4);
    vec2 fr=clamp(fg,vec2(0.),vec2(1.));
    float tx=(du>0.?1.-fr.x:fr.x)*size.x/max(abs(du),.001);
    float ty=(vd.y>0.?1.-fr.y:fr.y)*size.y/max(abs(vd.y),.001);
    float tz=deep/dn,t=min(tx,min(ty,tz));
    room=paint_*(t==tz?.85:(t==ty?(vd.y>0.?1.35:.42):.62));
    float hx=fr.x+du*t/size.x,hy=fr.y+vd.y*t/size.y;
    if(shop){
      // Three sorts of shop: shelves full of goods, a room with tables and hanging lamps, a tidy display.
      if(r1<.45){
        if(t!=ty&&hy>.1&&hy<.66){
          float along=(t==tz?hx:(tz-t)*.25)*13.;
          float goods=hash(vec2(floor(along),floor(hy*7.))+cell);
          vec3 dye=mix(vec3(.75,.68,.55),mix(vec3(.62,.2,.14),vec3(.18,.34,.42),fract(goods*9.)),step(.45,goods));
          room*=mix(vec3(.25),.35+dye,step(.16,fract(hy*7.))*step(.08,fract(along)));
        }
      }else if(r1<.75){
        room*=hy<.36?vec3(.32,.22,.16):vec3(.75,.62,.5);
        room*=t==tz&&hy>.4&&hy<.72&&abs(fract(hx*2.)-.5)<.28?.5:1.;
        room+=t==tz?vec3(1.,.75,.42)*1.6*step(abs(hy-.74),.035)*step(abs(fract(hx*3.)-.5),.09):vec3(0.);
      }else{
        room*=t==tz&&hy<.62&&hy>.05&&abs(fract(hx*4.)-.5)<.17?mix(vec3(.3),vec3(.5,.2,.25),step(.5,hash(vec2(floor(hx*4.),cell.x)))):vec3(.95);
      }
    }else if(t==tz){
      if(hy<.42&&abs(hx-.3-.4*r2)<.2) room*=.35; // furniture
      if(hy>.45&&hy<.68&&abs(hx-.75+.5*r3)<.09) room*=vec3(1.4,.8,.6); // a picture on the wall
    }
    room*=1.-.4*clamp(dn*t/deep,0.,1.);
    room=mix(room,paint_*.55,blur);
    #endif
    // Curtains and blinds.
    float cover=shop?0.:step(.52,fract(r1*1.7))*smoothstep(-kp.y,kp.y,k.y-(1.-.8*r3));
    if(style<=1||style==9||style==10) cover=max(cover,step(.4,r2)*(1.-smoothstep(.16,.18+kp.x,min(k.x,1.-k.x))));
    vec3 cloth=mix(vec3(.72,.68,.58),mix(vec3(.55,.25,.22),vec3(.3,.42,.5),r2),step(.7,r3));
    room=mix(room,cloth*.62,cover*.9*(1.-blur*.5));
    float share=shop?.94:mix(.05,feel.y,uNight);
    float lit=mix(step(r1,share),share,blur);
    vec3 lamp=mix(vec3(.84,.92,1.),vec3(1.,.68,.36),step(1.-feel.z,r2));
    if(shop) lamp=mix(vec3(1.,.8,.55),vec3(.88,.96,1.),step(.55,r2));
    else if(style<=1||style>=8) lamp=mix(lamp,vec3(.45,.62,1.),step(.93,r3)); // somebody watches television
    shine=room*lamp*lit*(shop?mix(.34,2.3,uNight):mix(.15,1.55+.6*r3,uNight));
    vec3 glass=mix(vec3(.035,.05,.06),room*.3,.6);
    if(style==4) glass=mix(glass,vTint*.22,.6);
    else if(style==12) glass=mix(glass,vec3(.12,.078,.042),.6);
    else if(style==13){
      glass=vec3(.36,.31,.225); // paper behind the lattice
      shine=vec3(1.,.58,.24)*(.35+.5*k.y)*lit*uNight*1.6;
    }
    vec3 frame=style==13?vec3(.1,.055,.03):(shop?vec3(.07):(style<=1||style==10?mix(vec3(.62),vec3(.08),step(.5,hash(vec2(3.,1.)))):vec3(.1,.11,.12)));
    float rail=style==9&&!shop?1.-smoothstep(.33,.33+px.y,f.y):0.;
    pane=open*inside*(1.-bar)*(1.-rail);
    vec3 hole=mix(reveal,mix(glass,frame,bar),inside);
    seen=mix(seen,hole,open);
    seen=mix(seen,body*(.9+.12*step(.94,fract(u*5.))),rail);
    if(style==9&&!shop) seen*=mix(1.,.72,step(1.-e.z,f.y)*(1.-blur)); // shadow under the slab above
    pane=mix(pane,(1.-e.x*2.)*(1.-e.y-e.z)*.86,blur*step(.01,pane+blur));
    shine*=pane*mix(1.,.55,uNight);
    if(shop) seen=mix(seen,vec3(.06),step(f.y,.1)*.8);
    // The sky in the glass. Panes never sit perfectly flat, so each catches it a little differently.
    vec3 tilt=normalize(wn+((r2-.5)*right+vec3(0.,r3-.5,0.))*.05*(1.-blur));
    float up=clamp(reflect(vd,tilt).y*1.6+.35,0.,1.);
    float mirror=(style==4||style==12?.34:.1)+.66*pow(1.-clamp(-dot(vd,tilt),0.,1.),5.);
    shine+=uSky*mix(.3,1.,up)*mirror*pane*(style==12?vec3(1.,.8,.58):vec3(1.));
    seen*=1.-mirror*pane;
  }
  seen=mix(seen,seen*.72,uRain*.6);
  shine+=seen*streetLight(vAt+wn,uNight)*(1.-pane)*.8;`

const STREETS = `
  int kind=int(vKind);
  vec2 p=vAt.xz;
  float px=max(fwidth(p.x),fwidth(p.y))+.0005;
  float near=1.-smoothstep(.02,.12,px),close=1.-smoothstep(.004,.022,px); // fine grain would shimmer further away
  float big=cNoise(p*.09)*.6+cNoise(p*.5)*.4;
  vec3 c=vBase;
  if(kind==0){
    c=c*1.45+.012;
    c*=.82+.34*big;
    c*=1.+(cNoise(p*23.)+.5*cNoise(p.yx*61.)-.75)*.26*close;
    // Mended patches and cracks.
    vec2 q=p/vec2(5.3,3.7),qf=fract(q);
    c*=1.-.22*step(.86,cHash(floor(q)))*step(.12,min(min(qf.x,1.-qf.x),min(qf.y,1.-qf.y)));
    float crack=abs(cNoise(p*.7)-.5);
    c*=1.-.16*(1.-smoothstep(.002,.007+px*.2,crack))*near*step(.5,cNoise(p*.11+7.));
  }else if(kind==1){
    vec2 s=p/1.5,sf=abs(fract(s+.5)-.5);
    c*=.9+.16*cHash(floor(s+.5));
    c*=1.-.32*(1.-smoothstep(.008,.008+px/1.5,min(sf.x,sf.y)))*(1.-smoothstep(.1,.5,px));
    c*=.88+.2*big;
    // Old chewing gum.
    vec2 g=p*2.2,gi=floor(g);
    c*=1.-.3*near*step(.86,cHash(gi))*(1.-smoothstep(.05,.08,length(fract(g)-.5-.3*(vec2(cHash(gi+3.),cHash(gi+9.))-.5))));
  }else if(kind==2){
    c*=.72+.4*cNoise(p*7.);
  }else if(kind==3){
    c*=.66+.5*cNoise(p*1.1)+.3*(cNoise(p*9.)-.4)*near;
  }else if(kind==4){
    float row=floor(p.y/.2);
    vec2 s=vec2(p.x/.4+.5*mod(row,2.),p.y/.2),f=fract(s);
    c*=.84+.3*cHash(floor(s))*near+.15*(1.-near);
    c*=1.-.35*step(min(min(f.x,1.-f.x)*2.,min(f.y,1.-f.y)),.07)*near;
  }else if(kind==6){
    float n=floor(p.x/.24);
    c*=.75+.45*cHash(vec2(n,floor(p.y/3.+cHash(vec2(n,1.)))));
    c*=1.-.5*step(fract(p.x/.24),.07)*near;
  }else if(kind==7){
    c*=.7+.6*cHash(floor(p*14.))*near+.3*(1.-near);
  }else c*=.86+.24*big;
  // Rain: dark, and puddles in the hollows mirror the sky and the lights.
  float puddle=smoothstep(.52,.66,big)*uRain*(kind==3?0.:1.);
  vec3 vd=normalize(vAt-cameraPosition);
  float mirror=(.05+.95*pow(1.-clamp(-vd.y,0.,1.),5.))*uRain*mix(.4,1.,puddle)*(kind==3?.2:1.);
  shine=(c+.02)*streetLight(vAt,uNight)*(1.+1.6*puddle)+uSky*mirror*.8;
  seen=c*(1.-.45*uRain)*(1.-mirror);`

const SIGNAL_V = `
attribute vec4 lamp;uniform float uClock;varying vec3 vLamp;`
// Which lamp is on: the same rules as light() in east.js.
const SIGNAL = `
  float t=mod(uClock+lamp.z,${CYCLE}.),own=t-(lamp.y>.5?13.:0.);
  bool go=own>=0.&&own<11.,amber=own>=11.&&own<13.,walk=t>26.&&t<36.&&(t<32.||fract(t*1.5)<.5);
  int l=int(lamp.x+.5);
  float on=l==0?(go||amber?0.:1.):l==1?(amber?1.:0.):l==2?(go?1.:0.):l==3?(t>26.&&t<36.?0.:1.):(walk?1.:0.);
  vec3 tone=l==0?vec3(1.,.03,.02):l==1?vec3(1.,.42,.01):l==2?vec3(.05,1.,.55):l==3?vec3(1.,.25,.05):vec3(.85,1.,.95);
  vLamp=tone*(.12+on*2.);`

export function createAreas({ scene, streaming, glow }) {
  const blank = new T.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1)
  blank.needsUpdate = true
  const night = glow,
    rain = { value: 0 },
    sky = { value: new T.Color(0.6, 0.7, 0.8) },
    clock = { value: 0 },
    sheets = { signs: { value: blank }, boards: { value: blank }, spill: { value: blank } }
  const shared = { uNight: night, uRain: rain, uSky: sky, uWind: wind, uSpill: sheets.spill }
  const wall = cityMaterial('wall', shared, {
    attributes: 'attribute vec4 what;attribute vec4 tint;flat varying float vStyle;flat varying float vSeed;flat varying vec3 vTint;flat varying float vShop;varying vec2 vWallUv;',
    vertex: 'vStyle=what.x;vSeed=what.y;vTint=pow(tint.rgb,vec3(2.2));vTint=mix(vec3(dot(vTint,vec3(.3,.59,.11))),vTint,.84);vShop=tint.a>.75?4.2:tint.a>.25?3.3:0.;vWallUv=uv;',
    head: FACADE_HEAD,
    paint: FACADE,
  })
  wall.defines = { ROOMS: '' }
  const paint = cityMaterial('paint', shared, {
    attributes: 'attribute vec4 tint;varying vec4 vTone;',
    vertex: 'vTone=vec4(pow(tint.rgb,vec3(2.2)),tint.a);',
    head: 'varying vec4 vTone;',
    paint: 'seen=vTone.rgb*(1.-.25*uRain);shine=vTone.rgb*(vTone.a*mix(.35,2.1,uNight)+streetLight(vAt,uNight)*.8);',
  })
  const ground = cityMaterial('ground', shared, {
    attributes: 'attribute vec4 tint;flat varying float vKind;varying vec3 vBase;',
    vertex: 'vKind=floor(tint.a*10.+.5);vBase=pow(tint.rgb,vec3(2.2));',
    head: 'flat varying float vKind;varying vec3 vBase;',
    paint: STREETS,
  })
  // Signs: 0 lit from inside at night, 1 neon with a loose contact, 2 big screen that shows four
  // pictures in turn, 3 paper.
  const signs = (sheet, name) =>
    cityMaterial(name, { ...shared, uSheet: sheet }, {
      attributes: 'attribute vec4 what;flat varying vec2 vWhat;varying vec2 vSheet;',
      vertex: 'vWhat=vec2(what.x,what.y*.37);vSheet=uv;',
      head: 'uniform sampler2D uSheet;flat varying vec2 vWhat;varying vec2 vSheet;float nHash(float n){return fract(sin(n*91.7)*43758.5);}',
      paint: `
  vec2 at=vSheet;float power=mix(.18,1.35,uNight),time=uWind.x;
  if(vWhat.x>2.5) power=0.;
  else if(vWhat.x>1.5){
    float t=time/4.+vWhat.y;
    at.x+=floor(mod(t,4.))*${(320 / 4096).toFixed(6)};
    power=mix(.75,1.5,uNight)*(.6+.4*smoothstep(0.,.06,fract(t)));
  }else if(vWhat.x>.5){
    float bad=step(.9,nHash(floor(time*.7)+vWhat.y));
    power*=1.25*(1.-bad*step(.45,nHash(floor(time*14.)+vWhat.y))*.85);
  }
  // The picture's own slope, so the jump between two pictures does not blur the edge.
  vec3 c=textureGrad(uSheet,at,dFdx(vSheet),dFdy(vSheet)).rgb;
  seen=c*(vWhat.x>1.5&&vWhat.x<2.5?.15:.85);shine=c*power*mix(1.,.62,uNight);`,
    })
  const materials = { wall, paint, fine: paint, ground, sign: signs(sheets.signs, 'signs'), board: signs(sheets.boards, 'boards') }
  const signal = new T.MeshBasicMaterial({ side: T.DoubleSide })
  signal.onBeforeCompile = (s) => {
    s.uniforms.uClock = clock
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + SIGNAL_V).replace('#include <begin_vertex>', '#include <begin_vertex>\n' + SIGNAL)
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vLamp;').replace('#include <color_fragment>', 'diffuseColor.rgb=vLamp;')
  }
  signal.customProgramCacheKey = () => 'city-signal'

  function add(mesh, kind) {
    mesh.matrixAutoUpdate = false
    mesh.updateMatrixWorld(true)
    scene.add(mesh)
    streaming.addCell(mesh, kind)
    return mesh
  }

  // ---------- Things made here: trees, lamps, wind turbines, Mirror Lake ----------
  const leafMat = new T.MeshLambertMaterial({ vertexColors: true })
  addSway(leafMat, 0.05, 1, true)
  const blob = (() => {
    const round = new T.IcosahedronGeometry(1, 3)
    round.deleteAttribute('normal')
    round.deleteAttribute('uv')
    const g = mergeVertices(round, 1e-3),
      p = g.attributes.position,
      v = new T.Vector3(),
      shade = new Float32Array(p.count * 3)
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i)
      // Bunches of leaves: rounded lumps with dark creases between them, darker below.
      const lump = Math.abs(Math.sin(v.x * 4.3 + v.y * 1.7) * Math.sin(v.y * 4.9 - v.z * 1.3) * Math.sin(v.z * 4.6 + v.x * 1.9)) ** 0.45,
        k = 0.8 + 0.26 * lump
      p.setXYZ(i, v.x * k, v.y * k, v.z * k)
      shade.fill((0.5 + 0.55 * lump) * (0.8 + 0.25 * v.y), i * 3, i * 3 + 3)
    }
    g.setAttribute('color', new T.BufferAttribute(shade, 3))
    g.computeVertexNormals()
    return g
  })()
  const m4 = new T.Matrix4(),
    turn = new T.Quaternion(),
    up = new T.Vector3(0, 1, 0),
    at = new T.Vector3(),
    size = new T.Vector3(),
    tone = new T.Color()
  function plantLeaves(list) {
    const cells = new Map()
    for (const l of list) {
      const k = Math.floor(l[0] / 110) + ',' + Math.floor(l[2] / 110)
      if (!cells.has(k)) cells.set(k, [])
      cells.get(k).push(l)
    }
    for (const c of cells.values()) {
      const mesh = new T.InstancedMesh(blob, leafMat, c.length)
      c.forEach(([x, y, z, sx, sy, sz, r, g, b], i) => {
        mesh.setMatrixAt(i, m4.compose(at.set(x, y, z), turn.setFromAxisAngle(up, x * 3.1 + z), size.set(sx, sy, sz)))
        mesh.setColorAt(i, tone.setRGB(r, g, b, T.LinearSRGBColorSpace))
      })
      mesh.castShadow = true
      mesh.receiveShadow = true
      add(mesh, 'mid')
    }
  }
  const halo = (() => {
    const c = document.createElement('canvas')
    c.width = c.height = 64
    const g = c.getContext('2d'),
      r = g.createRadialGradient(32, 32, 0, 32, 32, 32)
    for (const [o, a] of [
      [0, 1],
      [0.12, 0.6],
      [0.35, 0.18],
      [0.65, 0.04],
      [1, 0],
    ])
      r.addColorStop(o, `rgba(255,205,140,${a})`)
    g.fillStyle = r
    g.fillRect(0, 0, 64, 64)
    return new T.CanvasTexture(c)
  })()
  const haloMat = limitGlow(
    new T.PointsMaterial({ map: halo, size: 3, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0 }),
    0.2,
  )
  haloMat.defines = { ...haloMat.defines, GLOW: '' }
  function hangLamps(list) {
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(list.flat(), 3))
    const p = new T.Points(g, haloMat)
    p.userData.streamed = true
    p.visible = false
    scene.add(p)
    return p
  }
  const inBox = (b) => (l) => l[0] > b[0] && l[0] < b[2] && l[2] > b[1] && l[2] < b[3]

  const rotors = []
  function windFarm() {
    const pos = [],
      nor = [],
      v = new T.Vector3()
    for (let b = 0; b < 3; b++) {
      turn.setFromAxisAngle(at.set(0, 0, 1), (b * 2 * PI) / 3)
      for (const [y0, w0, y1, w1] of [
        [0.4, 0.55, 3.2, 1.35],
        [3.2, 1.35, 10, 0.85],
        [10, 0.85, 17.5, 0.16],
      ])
        for (const side of [-1, 1]) {
          const tw = 0.35
          const q = [
            [-w0 * 0.3, y0, tw * w0 * 0.3],
            [w0 * 0.7, y0, -tw * w0 * 0.4],
            [w1 * 0.7, y1, -tw * w1 * 0.4],
            [-w1 * 0.3, y1, tw * w1 * 0.3],
          ]
          for (const k of side > 0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]) {
            v.set(q[k][0], q[k][1], q[k][2] + side * 0.08).applyQuaternion(turn)
            pos.push(v.x, v.y, v.z)
            v.set(0.2, 0, side).normalize().applyQuaternion(turn)
            nor.push(v.x, v.y, v.z)
          }
        }
    }
    const nose = new T.SphereGeometry(0.95, 12, 6).toNonIndexed()
    pos.push(...nose.attributes.position.array)
    nor.push(...nose.attributes.normal.array)
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
    g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3))
    const mat = new T.MeshLambertMaterial({ color: 0xe6e3db, side: T.DoubleSide })
    for (let i = 0; i < TURBINES.length; i += 4) {
      const m = new T.Mesh(g, mat)
      m.position.set(TURBINES[i], TURBINES[i + 1], TURBINES[i + 2])
      m.rotation.set(0, TURBINES[i + 3], i * 0.7)
      m.updateMatrixWorld()
      scene.add(m)
      streaming.addCell(m, 'big')
      rotors.push(m)
    }
  }
  function mirrorLake() {
    const mat = new T.MeshBasicMaterial({ transparent: true })
    mat.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, { uSky: sky, uWind: wind, uNight: night })
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt=(modelMatrix*vec4(position,1.)).xyz;')
      s.fragmentShader = s.fragmentShader
        .replace('#include <common>', `#include <common>\nuniform vec3 uSky;uniform vec2 uWind;uniform float uNight;varying vec3 vAt;${HASH}`)
        .replace(
          '#include <color_fragment>',
          `vec2 q=vAt.xz;float t=uWind.x;
  float a=cNoise(q*.8+t*.35),b=cNoise(q*.8+vec2(.35,0.)+t*.35),d=cNoise(q*.8+vec2(0.,.35)+t*.35);
  vec3 n=normalize(vec3((a-b)*.16,1.,(a-d)*.16)),v=normalize(cameraPosition-vAt);
  float f=.03+.97*pow(1.-max(dot(n,v),0.),5.);
  float up=clamp(reflect(-v,n).y,0.,1.);
  diffuseColor.rgb=mix(vec3(.02,.075,.075)*(1.-.8*uNight),uSky*mix(1.,.55,up),f);
  diffuseColor.a=mix(.86,1.,f);`,
        )
    }
    mat.customProgramCacheKey = () => 'mirror-lake'
    const lake = new T.Mesh(new T.PlaneGeometry(118, 66).rotateX(-PI / 2), mat)
    lake.position.set(LAKE.x, LAKE.y, LAKE.z)
    add(lake, 'mid')
  }

  // ---------- Loading ----------
  const loaded = {},
    state = { loading: '', meshes: 0, failed: '', done: [], picture: {} }
  function picture(name) {
    return (state.picture[name] ||= bytes(name + '.webp')
      .then((b) => createImageBitmap(new Blob([b], { type: 'image/webp' })))
      .then((image) => {
        const t = new T.Texture(image)
        t.flipY = false
        t.anisotropy = 4
        if (name !== 'spill') {
          t.colorSpace = T.SRGBColorSpace
          t.minFilter = T.LinearMipmapLinearFilter
        } else {
          t.generateMipmaps = false
          t.minFilter = T.LinearFilter
        }
        t.needsUpdate = true
        sheets[name].value = t
      })
      .catch((e) => {
        state.picture[name] = null // try again with the next area
        throw e
      }))
  }
  async function load(area) {
    const [raw] = await Promise.all([bytes(area.name + '.bin').then(gunzip), ...area.pictures.map(picture)])
    const n = raw[0] | (raw[1] << 8) | (raw[2] << 16) | (raw[3] << 24)
    const head = JSON.parse(new TextDecoder().decode(raw.subarray(4, 4 + n)))
    const r = reader(raw.subarray(4 + n))
    for (const m of head.meshes) {
      await breathe()
      const mesh = new T.Mesh(readMesh(r, m), materials[m.k === 'sign' && area.name === 'hills' ? 'board' : m.k])
      mesh.castShadow = m.k === 'wall' || m.k === 'paint'
      mesh.receiveShadow = true
      mesh.name = m.f
      add(mesh, m.k === 'fine' ? 'detail' : m.k === 'sign' ? 'mid' : 'big')
      state.meshes++
    }
    if (head.lights) signals(head.lights)
    if (area.name === 'hills') {
      windFarm()
      mirrorLake()
    } else if (area.name !== 'links') {
      await breathe()
      plantLeaves(LEAVES().filter(inBox(area.box)))
    }
  }
  function signals(t) {
    const raw = unpack(t.data),
      q = t.n,
      pos = new Float32Array(q * 3),
      nor = new Float32Array(q * 3),
      lamp = new Float32Array(q * 4),
      index = []
    // Columns of plain numbers; x and z run past 32767 steps, so they are read without a sign.
    const c = (k, i) => (k < 3 ? raw[k * q + i] & 65535 : raw[k * q + i]) * t.step[k]
    for (let i = 0; i < q; i++) {
      for (let k = 0; k < 3; k++) {
        pos[i * 3 + k] = c(k, i)
        nor[i * 3 + k] = c(3 + k, i)
      }
      for (let k = 0; k < 3; k++) lamp[i * 4 + k] = c(6 + k, i)
      if (i % 4 === 0) index.push(i, i + 1, i + 2, i, i + 2, i + 3)
    }
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.BufferAttribute(pos, 3))
    g.setAttribute('normal', new T.BufferAttribute(nor, 3))
    g.setAttribute('lamp', new T.BufferAttribute(lamp, 4))
    g.setIndex(index)
    add(new T.Mesh(g, signal), 'mid')
  }

  // The bare quays of both islands, for as long as the streets on them are still on their way.
  {
    const pos = [],
      index = [],
      low = STREET - 0.25
    for (const shore of SHORES) {
      const first = pos.length / 3
      for (const [x, z] of shore) pos.push(x, low, z, x, low, z, x, -7, z)
      const n = shore.length
      for (const t of T.ShapeUtils.triangulateShape(shore.map(([x, z]) => new T.Vector2(x, z)), [])) index.push(...t.map((k) => first + k * 3))
      for (let i = 0; i < n; i++) {
        const a = first + i * 3 + 1,
          b = first + ((i + 1) % n) * 3 + 1
        index.push(a, b, b + 1, a, b + 1, a + 1)
      }
    }
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
    g.setIndex(index)
    g.computeVertexNormals()
    const quay = new T.Mesh(g, new T.MeshLambertMaterial({ color: 0x6f6c66, side: T.DoubleSide }))
    quay.userData.streamed = true
    scene.add(quay)
  }

  // The barrier where Kingsway's westernmost street ends at the water.
  {
    const c = document.createElement('canvas')
    c.width = 256
    c.height = 32
    const g = c.getContext('2d')
    g.fillStyle = '#e9e6dc'
    g.fillRect(0, 0, 256, 32)
    g.fillStyle = '#c23a2b'
    for (let i = -1; i < 9; i++) {
      g.beginPath()
      g.moveTo(i * 32, 32)
      g.lineTo(i * 32 + 16, 32)
      g.lineTo(i * 32 + 32, 0)
      g.lineTo(i * 32 + 16, 0)
      g.fill()
    }
    const stripes = new T.CanvasTexture(c)
    stripes.colorSpace = T.SRGBColorSpace
    const barrier = new T.Mesh(new T.BoxGeometry(0.16, 0.5, 12.6).translate(166.2, 3.05, 284), new T.MeshLambertMaterial({ map: stripes }))
    const legs = new T.Mesh(
      mergeGeometries([-5, 0, 5].map((z) => new T.BoxGeometry(0.5, 1.3, 0.2).translate(166.2, 2.65, 284 + z))),
      new T.MeshLambertMaterial({ color: 0x55575a }),
    )
    for (const m of [barrier, legs]) add(m, 'detail')
  }

  // The pine woods are only numbers and share the game's own pines, so they are there from the start.
  const pines = PINES()
  plantPines(
    scene,
    pines.map(([x, y, z, h, k]) => [x, y + 0.3, z, h * 9, (k * 7) % 1]),
  )
  const lamps = [
    [hangLamps(LAMPS().filter((l) => l[0] > 160 && l[2] > 255 && l[0] < 520)), 320, 380],
    [hangLamps(LAMPS().filter((l) => l[2] > 255 && l[0] >= 520)), 730, 390],
    [hangLamps(LAMPS().filter((l) => l[2] <= 255)), 590, -100],
  ]

  // The shaders are made ready with the rest of the game, not at the first look across the water:
  // one tiny triangle for each material, taken away once the first area is there.
  const samples = Object.values({ ...materials, signal }).map((m) => {
    const g = new T.BufferGeometry()
    for (const [k, w] of [
      ['position', 3],
      ['normal', 3],
      ['uv', 2],
      ['what', 4],
      ['tint', 4],
      ['lamp', 4],
    ])
      g.setAttribute(k, new T.Float32BufferAttribute(new Float32Array(3 * w), w))
    const s = new T.Mesh(g, m)
    s.position.y = -60
    s.userData.streamed = true
    s.receiveShadow = true
    s.frustumCulled = false
    scene.add(s)
    return s
  })

  const away = (b, x, z) => hypot(max(b[0] - x, x - b[2], 0), max(b[1] - z, z - b[3], 0))
  let wait = 1.5
  // x, z: what the player looks from. seconds: the clock of the traffic lights.
  function update(dt, x, z, seconds) {
    clock.value = seconds
    haloMat.opacity = night.value
    for (const [p, cx, cz] of lamps) p.visible = night.value > 0.02 && hypot(cx - x, cz - z) < view.far + 420
    rotors.forEach((r, i) => {
      if (!r.visible) return
      r.rotation.z -= dt * (0.95 + 0.07 * i)
      r.updateMatrixWorld()
    })
    wait -= dt
    if (wait > 0 || state.loading) return
    wait = 0.5
    const reach = min(view.far, 1100) + 60
    let next = null,
      best = reach
    for (const a of AREAS) {
      if (loaded[a.name]) continue
      const d = away(a.box, x, z)
      if (d < best) {
        best = d
        next = a
      }
    }
    if (!next) return
    state.loading = next.name
    loaded[next.name] = true
    load(next)
      .then(() => {
        state.done.push(next.name)
        state.failed = ''
        for (const s of samples.splice(0)) {
          scene.remove(s)
          s.geometry.dispose()
        }
      })
      .catch((e) => {
        // No connection: the ground is still there. Try again in a while.
        state.failed = next.name + ': ' + e.message
        loaded[next.name] = false
        wait = 15
      })
      .finally(() => (state.loading = ''))
  }
  return {
    update,
    state,
    materials,
    weather(wet, skyColor) {
      rain.value = wet
      sky.value.copy(skyColor)
    },
    setQuality(name) {
      const rooms = name === 'high'
      if (rooms === 'ROOMS' in wall.defines) return
      wall.defines = rooms ? { ROOMS: '' } : {}
      wall.needsUpdate = true
    },
  }
}
