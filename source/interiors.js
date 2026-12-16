// Walk-in interiors. Each room is built far from the map (so it never shows from outside);
// going through a door moves Nico there, and the exit door brings him back to the street.
// A room is one merged mesh of coloured boxes, plus a textured floor and glowing lamps.
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { makeHuman, randomLook } from './people.js'
import { DRINK_PRICE } from './explore.js'

const FLOOR_Y = 0.17

function floorTexture(kind) {
  if (typeof document === 'undefined') return null
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const g = c.getContext('2d')
  if (kind === 'checker') {
    for (let i = 0; i < 8; i++)
      for (let j = 0; j < 8; j++) {
        g.fillStyle = (i + j) % 2 ? '#1d1f22' : '#ece6d8'
        g.fillRect(i * 32, j * 32, 32, 32)
      }
  } else if (kind === 'wood') {
    for (let j = 0; j < 16; j++) {
      const v = 120 + Math.random() * 40
      g.fillStyle = `rgb(${v | 0},${(v * 0.72) | 0},${(v * 0.48) | 0})`
      g.fillRect(0, j * 16, 256, 16)
      g.fillStyle = '#0003'
      g.fillRect(0, j * 16, 256, 1)
      g.fillRect(((j * 97) % 256) | 0, j * 16, 1, 16)
    }
  } else if (kind === 'tile') {
    g.fillStyle = '#d9dcd8'
    g.fillRect(0, 0, 256, 256)
    g.fillStyle = '#b9bdb9'
    for (let i = 0; i <= 8; i++) {
      g.fillRect(i * 32, 0, 2, 256)
      g.fillRect(0, i * 32, 256, 2)
    }
  } else if (kind === 'club') {
    g.fillStyle = '#15131c'
    g.fillRect(0, 0, 256, 256)
    for (let i = 0; i < 900; i++) {
      g.fillStyle = Math.random() < 0.5 ? '#0000002a' : '#ffffff08'
      g.fillRect(Math.random() * 256, Math.random() * 256, 2, 2)
    }
  } else {
    g.fillStyle = '#8d8b86'
    g.fillRect(0, 0, 256, 256)
    for (let i = 0; i < 1400; i++) {
      g.fillStyle = Math.random() < 0.5 ? '#0000000f' : '#ffffff0d'
      g.fillRect(Math.random() * 256, Math.random() * 256, 3, 3)
    }
  }
  const t = new T.CanvasTexture(c)
  t.wrapS = t.wrapT = T.RepeatWrapping
  t.colorSpace = T.SRGBColorSpace
  return t
}

// Room plans. w × d floor, h tall; the door is in the middle of the +z wall.
// spots: places you can use with E, in room coordinates; the game supplies what they do.
export const ROOMS = {
  gunshop: { name: 'Dockside Supply', w: 12, d: 10, h: 3.8, floor: 'concrete', wall: 0x6f7468, trim: 0x3b3f3a },
  diner: { name: 'Hollow Diner', w: 16, d: 12, h: 4, floor: 'checker', wall: 0xe8dcc0, trim: 0xb8433a },
  store: { name: 'General Store', w: 14, d: 11, h: 3.8, floor: 'tile', wall: 0xdfe6dc, trim: 0x2f5a4a },
  motors: { name: 'Hollow Motors', w: 20, d: 14, h: 5, floor: 'tile', wall: 0xeef0f2, trim: 0x355f8a },
  flat: { name: 'Your flat', w: 12, d: 10, h: 3.4, floor: 'wood', wall: 0xd8d0c0, trim: 0x8a6a4c },
  cabin: { name: 'Your cabin', w: 12, d: 10, h: 3.6, floor: 'wood', wall: 0xa47c56, trim: 0x5a4030 },
  safehouse: { name: 'Your safehouse', w: 14, d: 11, h: 3.5, floor: 'wood', wall: 0x5f6e74, trim: 0x2f3a40 },
  club: { name: 'Lowtide Club', w: 22, d: 16, h: 5, floor: 'club', wall: 0x1c1830, trim: 0x7a3cff },
}

export function buildInteriors({ scene, phys, vehicle, carMat }) {
  const rooms = {}
  let i = 0
  for (const [id, plan] of Object.entries(ROOMS)) {
    const origin = new T.Vector3(4000 + i * 80, 0, 4000)
    i++
    const parts = [],
      glow = []
    const col = new T.Color()
    function box(x, y, z, w, h, d, c, list = parts) {
      const g = new T.BoxGeometry(w, h, d).translate(x, y, z)
      col.set(c)
      const a = new Float32Array(g.attributes.position.count * 3)
      for (let k = 0; k < a.length; k += 3) a.set([col.r, col.g, col.b], k)
      g.setAttribute('color', new T.BufferAttribute(a, 3))
      list.push(g)
    }
    // Solid things you bump into (counters, shelves, the bed) are colliders too.
    function solid(x, y, z, w, h, d, c) {
      box(x, y, z, w, h, d, c)
      phys.fixed(origin.x + x, y, origin.z + z, w / 2, h / 2, d / 2)
    }
    const { w, d, h, wall, trim } = plan
    // Shell: walls, ceiling, skirting, and the door on the +z wall.
    for (const [x, z, ww, dd] of [
      [0, -d / 2 - 0.1, w + 0.4, 0.2],
      [-w / 2 - 0.1, 0, 0.2, d],
      [w / 2 + 0.1, 0, 0.2, d],
      [0, d / 2 + 0.1, w + 0.4, 0.2],
    ]) {
      box(x, FLOOR_Y + h / 2, z, ww, h, dd, wall)
      phys.fixed(origin.x + x, FLOOR_Y + h / 2, origin.z + z, ww / 2, h / 2 + 1, dd / 2)
    }
    box(0, FLOOR_Y + h + 0.1, 0, w + 0.4, 0.2, d + 0.4, 0xf2efe8)
    phys.fixed(origin.x, FLOOR_Y + h + 0.3, origin.z, w / 2, 0.2, d / 2)
    box(0, FLOOR_Y + 0.08, -d / 2 + 0.02, w, 0.16, 0.06, trim)
    box(-w / 2 + 0.02, FLOOR_Y + 0.08, 0, 0.06, 0.16, d, trim)
    box(w / 2 - 0.02, FLOOR_Y + 0.08, 0, 0.06, 0.16, d, trim)
    box(0, FLOOR_Y + 1.15, d / 2 - 0.02, 1.4, 2.3, 0.08, 0x4a3a2c)
    box(0, FLOOR_Y + 1.5, d / 2 - 0.07, 0.8, 0.8, 0.03, 0xbcd6e6, glow)
    // Windows on the side walls let in daylight (they glow softly). The club has none.
    if (id !== 'club')
    for (const s of [-1, 1])
      for (const z of [-d / 4, d / 4]) {
        box(s * (w / 2 - 0.03), FLOOR_Y + 1.8, z, 0.05, 1.3, 1.8, trim)
        box(s * (w / 2 - 0.07), FLOOR_Y + 1.8, z, 0.03, 1.1, 1.6, 0xcfe2ee, glow)
      }
    // Ceiling lamps.
    if (id !== 'club')
    for (let x = -w / 2 + 3; x <= w / 2 - 3; x += Math.max(3, (w - 6) / 2))
      for (const z of [-d / 4, d / 4]) box(x, FLOOR_Y + h - 0.06, z, 1.1, 0.08, 0.5, 0xfff3d6, glow)

    const spots = []
    const people = []
    const keeper = (x, z, yaw = 0) => people.push([x, z, yaw])
    // Furniture by room.
    if (id === 'gunshop') {
      solid(0, FLOOR_Y + 0.55, -1.6, 7, 1.1, 0.9, 0x5a4636)
      box(0, FLOOR_Y + 1.12, -1.6, 7.2, 0.06, 1.0, 0x2b2b2b)
      for (let k = -2; k <= 2; k++) {
        box(k * 2.1, FLOOR_Y + 2.1, -d / 2 + 0.12, 1.7, 1.6, 0.08, 0x8a6a4c)
        for (let j = 0; j < 3; j++) box(k * 2.1, FLOOR_Y + 1.6 + j * 0.45, -d / 2 + 0.2, 1.3, 0.12, 0.1, 0x22262a)
      }
      for (const [x, z] of [[-4.6, 2.5], [-4.6, 3.4], [4.6, 2.5]]) solid(x, FLOOR_Y + 0.35, z, 0.9, 0.7, 0.7, 0x5d6b3d)
      keeper(0, -3)
      spots.push({ id: 'shop', x: 0, z: -0.7, label: 'browse the guns' })
    } else if (id === 'diner') {
      solid(1, FLOOR_Y + 0.55, -2.6, 9, 1.1, 0.8, trim)
      box(1, FLOOR_Y + 1.12, -2.6, 9.2, 0.06, 1.0, 0xe9e4da)
      for (let k = 0; k < 6; k++) {
        box(-2.6 + k * 1.45, FLOOR_Y + 0.38, -1.7, 0.08, 0.76, 0.08, 0x9a9a96)
        box(-2.6 + k * 1.45, FLOOR_Y + 0.78, -1.7, 0.5, 0.1, 0.5, 0xb8433a)
      }
      box(1, FLOOR_Y + 2.6, -d / 2 + 0.1, 5, 1.1, 0.06, 0x2b2b2b)
      box(1, FLOOR_Y + 2.6, -d / 2 + 0.14, 4.6, 0.8, 0.02, 0xf6e7b6, glow)
      for (const z of [-3, 0.4, 3.6]) {
        solid(-6.2, FLOOR_Y + 0.38, z, 1.6, 0.76, 1.2, 0xe9e4da)
        for (const s of [-1, 1]) solid(-6.2, FLOOR_Y + 0.45, z + s * 1.05, 1.8, 0.9, 0.5, 0xb8433a)
      }
      solid(6.6, FLOOR_Y + 0.9, 4.6, 1.2, 1.8, 0.8, 0x6a3fa0)
      box(6.6, FLOOR_Y + 1.3, 4.18, 0.9, 0.6, 0.04, 0xffb347, glow)
      keeper(2, -4)
      spots.push({ id: 'eat', x: 1, z: -1.4, label: 'order pie and coffee' })
    } else if (id === 'store') {
      for (const x of [-4, 0, 4])
        for (const z of [-2.4, 0.8]) {
          solid(x, FLOOR_Y + 0.8, z, 2.6, 1.6, 0.9, 0xcfd3cf)
          for (let j = 0; j < 3; j++)
            for (let k = 0; k < 4; k++)
              box(x - 0.95 + k * 0.63, FLOOR_Y + 0.45 + j * 0.5, z + 0.5, 0.45, 0.3, 0.12, [0xd23a2f, 0xf1a332, 0x355f8a, 0x5d8a3a][(j + k + x) & 3])
        }
      solid(-w / 2 + 0.6, FLOOR_Y + 1.1, -1, 0.9, 2.2, 5, 0xe8ecef)
      box(-w / 2 + 1.06, FLOOR_Y + 1.1, -1, 0.04, 1.9, 4.6, 0xd5f0ff, glow)
      solid(4.8, FLOOR_Y + 0.55, 3.6, 2.6, 1.1, 0.9, trim)
      box(4.3, FLOOR_Y + 1.3, 3.6, 0.5, 0.35, 0.4, 0x2b2b2b)
      keeper(4.8, 2.6, Math.PI)
      spots.push({ id: 'shop', x: 4.8, z: 4.6, label: 'buy supplies' })
    } else if (id === 'motors') {
      // A turntable with a car on show, a sales desk and posters.
      box(-2, FLOOR_Y + 0.05, -1, 7, 0.1, 7, 0xbfc5cc)
      const show = new T.Mesh(vehicle(0xd23a2f), carMat)
      show.position.set(origin.x - 2, FLOOR_Y + 0.1, origin.z - 1)
      show.rotation.y = 0.6
      scene.add(show)
      plan.show = show
      solid(6, FLOOR_Y + 0.4, 2, 3, 0.8, 1.2, 0xffffff)
      box(6, FLOOR_Y + 1.05, 1.7, 0.6, 0.4, 0.05, 0x1c2a33)
      for (const x of [-6, -1, 4]) {
        box(x, FLOOR_Y + 2.8, -d / 2 + 0.12, 3.2, 1.8, 0.05, trim)
        box(x, FLOOR_Y + 2.8, -d / 2 + 0.15, 2.8, 1.4, 0.02, 0xf4f1ea, glow)
      }
      keeper(6, 1)
      spots.push({ id: 'cars', x: 6, z: 3.4, label: 'buy a car' })
    } else if (id === 'club') {
      clubFittings({ plan, origin, box, solid, glow, keeper, spots, scene, d, w, h })
    } else {
      // Home: bed, sofa, rug, a table, the kitchen counter and a TV.
      solid(-3.8, FLOOR_Y + 0.3, -3, 2.2, 0.6, 3, 0x8a6a4c)
      box(-3.8, FLOOR_Y + 0.66, -2.8, 2, 0.14, 2.6, 0xeee8dc)
      box(-3.8, FLOOR_Y + 0.8, -4.1, 1.6, 0.2, 0.5, 0xffffff)
      box(-3.8, FLOOR_Y + 0.7, -2.2, 2.05, 0.1, 1.5, id === 'cabin' ? 0x7a2e2a : 0x355f8a)
      box(1, FLOOR_Y + 0.01, 0.5, 4, 0.02, 3, id === 'cabin' ? 0x8a3a2a : 0x6a7a8a)
      solid(1, FLOOR_Y + 0.4, 2.6, 3, 0.8, 1, 0x5b6a5a)
      box(1, FLOOR_Y + 0.85, 3.05, 3, 0.7, 0.2, 0x5b6a5a)
      solid(1, FLOOR_Y + 0.25, 0.2, 1.4, 0.5, 0.8, 0x6d5641)
      box(1, FLOOR_Y + 1.1, -d / 2 + 0.15, 2, 1.1, 0.08, 0x111111)
      box(1, FLOOR_Y + 1.1, -d / 2 + 0.2, 1.8, 0.95, 0.02, 0x7fb0d8, glow)
      solid(w / 2 - 0.5, FLOOR_Y + 0.5, -1.5, 0.9, 1, 4, 0xd8d4c8)
      solid(-w / 2 + 0.5, FLOOR_Y + 1, 2.5, 0.8, 2, 2, 0x6d5641)
      spots.push({ id: 'sleep', x: -3.8, z: -1.2, label: 'sleep until morning and save' })
      if (id === 'safehouse') {
        // v15: a wardrobe by the door and a steel weapon locker on the back wall.
        solid(w / 2 - 0.45, FLOOR_Y + 1.1, 3, 0.8, 2.2, 1.8, 0x5a4636)
        box(w / 2 - 0.86, FLOOR_Y + 1.1, 3, 0.03, 2, 0.02, 0x2b2118)
        box(w / 2 - 0.88, FLOOR_Y + 1.15, 2.75, 0.04, 0.25, 0.05, 0xc9a63c)
        box(w / 2 - 0.88, FLOOR_Y + 1.15, 3.25, 0.04, 0.25, 0.05, 0xc9a63c)
        spots.push({ id: 'wardrobe', x: w / 2 - 1.5, z: 3, label: 'change clothes' })
        solid(-1.6, FLOOR_Y + 1, -d / 2 + 0.4, 1.8, 2, 0.6, 0x3a4048)
        box(-1.6, FLOOR_Y + 1, -d / 2 + 0.71, 0.04, 1.9, 0.02, 0x23272c)
        box(-1.6, FLOOR_Y + 1.95, -d / 2 + 0.72, 1.6, 0.05, 0.02, 0x7ddc7a, glow)
        spots.push({ id: 'stash', x: -1.6, z: -d / 2 + 1.4, label: 'open the weapon stash' })
        // A map of the coast pinned up beside the locker.
        box(-4.2, FLOOR_Y + 1.6, -d / 2 + 0.03, 1.6, 1.1, 0.03, 0xd9cfa8)
        box(-4.5, FLOOR_Y + 1.5, -d / 2 + 0.05, 0.7, 0.5, 0.02, 0x5d8fb5)
      }
    }
    spots.push({ id: 'exit', x: 0, z: d / 2 - 0.6, label: 'go outside' })

    const mesh = new T.Mesh(mergeGeometries(parts), new T.MeshLambertMaterial({ vertexColors: true }))
    mesh.position.copy(origin)
    scene.add(mesh)
    const lit = new T.Mesh(mergeGeometries(glow), new T.MeshBasicMaterial({ vertexColors: true }))
    lit.position.copy(origin)
    scene.add(lit)
    const tex = floorTexture(plan.floor)
    if (tex) tex.repeat.set(w / 4, d / 4)
    const floor = new T.Mesh(new T.PlaneGeometry(w, d).rotateX(-Math.PI / 2), new T.MeshLambertMaterial({ map: tex }))
    floor.position.set(origin.x, FLOOR_Y + 0.005, origin.z)
    scene.add(floor)
    phys.fixed(origin.x, FLOOR_Y - 0.5, origin.z, w / 2 + 1, 0.5, d / 2 + 1, 0, phys.M.ground, phys.G.GROUND)
    // Shopkeepers stand behind their counters.
    for (const [x, z, yaw] of people) {
      const p = makeHuman(randomLook(Math.random))
      p.root.position.set(origin.x + x, FLOOR_Y, origin.z + z)
      p.root.rotation.y = yaw
      scene.add(p.root)
    }
    const meshes = [mesh, lit, floor]
    rooms[id] = {
      id,
      ...plan,
      tick: plan.tick || null,
      origin,
      meshes,
      spots: spots.map((s) => ({ ...s, wx: origin.x + s.x, wz: origin.z + s.z })),
      entry: { x: origin.x, z: origin.z + d / 2 - 3.6, yaw: Math.PI },
    }
  }
  return rooms
}

// The club: a lit dance floor, a DJ booth with speaker stacks, a long bar, booths,
// sweeping coloured beams and a crowd that dances all night.
function clubFittings({ plan, origin, box, solid, glow, keeper, spots, scene, d, w, h }) {
  const Y = FLOOR_Y
  // Bar along the left wall, with a lit shelf of bottles behind it.
  solid(-w / 2 + 2.2, Y + 0.55, -1, 1, 1.1, 9, 0x2a2238)
  box(-w / 2 + 2.2, Y + 1.12, -1, 1.2, 0.06, 9.2, 0xb9a2ff, glow)
  box(-w / 2 + 0.25, Y + 1.9, -1, 0.3, 1.6, 8.6, 0x241d33)
  for (let j = 0; j < 3; j++)
    for (let k = 0; k < 14; k++)
      box(-w / 2 + 0.45, Y + 1.35 + j * 0.5, -4.8 + k * 0.58, 0.12, 0.32, 0.12, [0x46d6ff, 0xffb347, 0x7dff9a, 0xff6ad5][(j + k) & 3], glow)
  for (let k = 0; k < 6; k++) solid(-w / 2 + 3.3, Y + 0.38, -4.5 + k * 1.4, 0.5, 0.76, 0.5, 0x3a3050)
  keeper(-w / 2 + 1.2, -1, Math.PI / 2)
  spots.push({ id: 'drink', x: -w / 2 + 3.4, z: 3, label: 'buy a drink ($' + DRINK_PRICE + ')' })
  // DJ booth and speaker stacks at the back.
  solid(0, Y + 0.6, -d / 2 + 1.6, 4.4, 1.2, 1.4, 0x231d33)
  box(0, Y + 1.24, -d / 2 + 1.6, 4.2, 0.08, 1.2, 0x111111)
  box(-1, Y + 1.3, -d / 2 + 1.6, 0.9, 0.05, 0.9, 0x46d6ff, glow)
  box(1, Y + 1.3, -d / 2 + 1.6, 0.9, 0.05, 0.9, 0x46d6ff, glow)
  box(0, Y + 0.6, -d / 2 + 2.32, 4.3, 0.12, 0.02, 0xff6ad5, glow)
  for (const s of [-1, 1]) {
    solid(s * 4.2, Y + 1.4, -d / 2 + 1, 1.6, 2.8, 1.2, 0x15121e)
    for (const y of [0.6, 1.5, 2.3]) box(s * 4.2, Y + y, -d / 2 + 1.62, 0.9, 0.7, 0.04, 0x2c2c36)
  }
  keeper(0, -d / 2 + 0.6)
  // Booths along the right wall.
  for (const z of [-4, 0, 4]) {
    solid(w / 2 - 1.4, Y + 0.38, z, 1.2, 0.76, 2.4, 0x4a2e6a)
    solid(w / 2 - 2.9, Y + 0.36, z, 0.9, 0.72, 0.9, 0x2a2238)
    box(w / 2 - 2.9, Y + 0.76, z, 0.18, 0.12, 0.18, 0xffd38a, glow)
  }
  // Neon strips round the walls near the ceiling.
  box(0, Y + h - 0.4, -d / 2 + 0.06, w - 0.4, 0.08, 0.04, 0xff4fa3, glow)
  for (const s of [-1, 1]) box(s * (w / 2 - 0.06), Y + h - 0.4, 0, 0.04, 0.08, d - 0.4, 0x46d6ff, glow)
  box(0, Y + h - 0.06, 0, 2, 0.06, 2, 0x332a48)
  spots.push({ id: 'dance', x: 0, z: 1.2, label: 'dance' })

  // The dance floor: a grid of tiles whose colours chase each other.
  const FW = 8,
    FD = 7
  const floorMat = new T.ShaderMaterial({
    uniforms: { time: { value: 0 }, power: { value: 1 } },
    vertexShader: 'varying vec2 vUv; void main(){vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform float time, power; varying vec2 vUv;
      vec3 hue(float h){return clamp(abs(mod(h*6.+vec3(0,4,2),6.)-3.)-1.,0.,1.);}
      void main(){ vec2 g=vUv*vec2(${FW}.,${FD}.); vec2 c=floor(g); vec2 f=fract(g);
        float beat=floor(time*2.05);
        float r=fract(sin(dot(c+beat,vec2(12.9898,78.233)))*43758.5453);
        float wave=.5+.5*sin(length(c-vec2(${(FW / 2).toFixed(1)},${(FD / 2).toFixed(1)}))*1.3-time*4.1);
        vec3 col=hue(fract(r*.7+time*.05))*(.35+.65*step(.45,r*wave+.2));
        float edge=step(.06,f.x)*step(.06,f.y)*step(f.x,.94)*step(f.y,.94);
        gl_FragColor=vec4(col*edge*power+vec3(.04),1.);
        #include <colorspace_fragment>
      }`,
  })
  const floorMesh = new T.Mesh(new T.PlaneGeometry(FW * 1.2, FD * 1.2).rotateX(-Math.PI / 2), floorMat)
  floorMesh.position.set(origin.x, Y + 0.012, origin.z - 0.6)
  scene.add(floorMesh)
  // Beams from the ceiling that sweep across the room.
  const beamMat = (c) =>
    new T.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.16, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide })
  const beams = []
  ;[0xff4fa3, 0x46d6ff, 0x7dff9a, 0xb76bff, 0xffe066].forEach((c, i) => {
    const g = new T.ConeGeometry(1.4, h - 0.2, 16, 1, true).translate(0, -(h - 0.2) / 2, 0)
    const m = new T.Mesh(g, beamMat(c))
    m.position.set(origin.x - 6 + i * 3, Y + h - 0.1, origin.z - 2 + (i % 2) * 2)
    scene.add(m)
    beams.push(m)
  })
  // Dancers.
  const dancers = []
  for (let i = 0; i < 12; i++) {
    const p = makeHuman(randomLook(Math.random))
    const x = -3.6 + (i % 4) * 2.4 + (Math.random() - 0.5) * 0.8,
      z = -3.4 + Math.floor(i / 4) * 2.4 + (Math.random() - 0.5) * 0.8
    if (Math.hypot(x, z - 1.2) < 1.4) continue
    p.root.position.set(origin.x + x, Y, origin.z + z)
    p.root.rotation.y = Math.random() * 6.28
    scene.add(p.root)
    dancers.push({ p, style: i % 3, off: Math.random() * 6 })
  }
  let t = 0
  plan.tick = (dt) => {
    t += dt
    floorMat.uniforms.time.value = t
    beams.forEach((b, i) => {
      b.rotation.z = Math.sin(t * (0.7 + i * 0.13) + i) * 0.55
      b.rotation.x = Math.cos(t * (0.5 + i * 0.17) + i * 2) * 0.45
    })
    for (const d of dancers) dance(d.p, t + d.off, d.style)
  }
}

// A dance on the beat (about 123 bpm). style 0: bounce and clap, 1: sway, 2: arms up.
export function dance(h, t, style = 0) {
  const b = t * 2.05 * Math.PI * 2
  const bounce = Math.abs(Math.sin(b / 2))
  h.torso.position.y = 0.9 + bounce * 0.06
  h.legs[0].rotation.x = Math.sin(b / 2) * 0.25
  h.legs[1].rotation.x = -Math.sin(b / 2) * 0.25
  h.torso.rotation.x = 0
  h.head.rotation.x = Math.sin(b) * 0.12
  if (style === 0) {
    h.arms[0].rotation.x = h.arms[1].rotation.x = -1.2 + Math.sin(b) * 0.3
    h.arms[0].rotation.z = -0.4 + Math.sin(b) * 0.25
    h.arms[1].rotation.z = 0.4 - Math.sin(b) * 0.25
  } else if (style === 1) {
    h.root.rotation.z = Math.sin(b / 2) * 0.08
    h.arms[0].rotation.x = Math.sin(b / 2) * 0.6
    h.arms[1].rotation.x = -Math.sin(b / 2) * 0.6
    h.arms[0].rotation.z = h.arms[1].rotation.z = 0
  } else {
    h.arms[0].rotation.x = h.arms[1].rotation.x = 0
    h.arms[0].rotation.z = -2.6 + Math.sin(b) * 0.25
    h.arms[1].rotation.z = 2.6 - Math.sin(b) * 0.25
  }
}
