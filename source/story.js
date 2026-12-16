// The story: Vera Kane, who runs the scrapyard at the north edge of town, has work for Nico
// once he has made a name for himself with the first jobs. Three missions, each unlocked by
// the one before.
import { LIFT, HALF, along, nearest, pisteHeight } from './snowpeak.js'
const at = (x, z) => ({ x, z })
const near = (p, t, r) => Math.hypot(p.x - t.x, p.z - t.z) < r
const carPos = (c) => at(c.body.position.x, c.body.position.z)
const JOBS = ['borrowed', 'mountain', 'heatwave', 'sprint']
export const CONTACT = 'Vera Kane'
export const YARD = at(-198, -266)
const VERA = at(-198, -254)
// Story work opens up after two of the first four jobs.
export const storyOpen = (save) => JOBS.filter((id) => save.done[id]).length >= 2

// Snowcap story: Marta Lund, outside the Pine Lodge in Pine Hollow.
export const MARTA_NAME = 'Marta Lund'
const MARTA = at(-1030, -104)
const LIFT_BOTTOM = at(...LIFT.bottom)
const GATES = [50, 110, 170, 235]
export const SKI_LIMIT = 25
const CLINIC = at(95, -17)
const SAWMILL = at(-1065, -140)

export const STORY = [
  {
    id: 'settle',
    story: true,
    title: 'Settling Up',
    blurb: 'Vera Kane: “The Gulls have been leaning on my drivers at the Docklands lot. Take this pistol and make them stop.”',
    start: VERA,
    requires: storyOpen,
    build(api) {
      const lot = at(-42, -258)
      let gang = []
      return {
        setup() {
          api.giveWeapon('pistol', 48)
        },
        steps: [
          {
            text: () => 'Drive to the Docklands lot.',
            target: () => lot,
            check: () => (near(api.pos(), lot, 30) ? 'done' : null),
            leave: () => {
              gang = api.spawnActors([
                { x: -42, z: -262, team: 'gang', hp: 55 },
                { x: -38, z: -250, team: 'gang', hp: 55 },
                { x: -46, z: -247, team: 'gang', hp: 55 },
                { x: -30, z: -246, team: 'gang', hp: 70, accuracy: 0.6 },
              ])
              api.toast('Gull: “Who invited you?”', 2.5)
            },
          },
          {
            text: () => 'Take out the Gulls. ' + gang.filter((a) => a.mode !== 'down').length + ' left.',
            target: () => {
              const a = gang.find((g) => g.mode !== 'down')
              return a ? at(a.x, a.z) : null
            },
            enemies: () => gang,
            check: () => (gang.every((a) => a.mode === 'down') ? 'done' : null),
          },
        ],
        reward: () => 600,
        cleanup() {
          api.releaseActors(gang)
        },
      }
    },
  },
  {
    id: 'courier',
    story: true,
    title: 'Tail Lights',
    blurb: 'Vera Kane: “A Gulls courier is carrying something of mine. Stop the car and bring me the package.”',
    start: VERA,
    requires: (save) => !!save.done.settle,
    build(api) {
      let car = null,
        runner = null,
        courier = [],
        far = 0
      return {
        setup() {
          api.clearArea(73, -191, 14)
          car = api.spawnCar({ x: 73, z: -191, yaw: 0, paint: 0xd99b3a })
        },
        watch: () => {
          if (car && car.burnt) return 'The package burned with the car.'
          if (runner && !runner.gaveUp && car) {
            const d = Math.hypot(car.body.position.x - api.pos().x, car.body.position.z - api.pos().z)
            far = d > 230 ? far + 0.1 : 0
            if (far > 3) return 'The courier got away.'
          }
        },
        steps: [
          {
            text: () => 'Find the courier’s orange car on the Old Town row.',
            target: () => carPos(car),
            check: () => (near(api.pos(), carPos(car), 45) ? 'done' : null),
            leave: () => {
              runner = api.spawnRunner(car)
              api.toast('The courier spots you and floors it!', 2.5)
            },
          },
          {
            text: () => 'Stop the courier’s car. Ram it or shoot it until it gives up.',
            target: () => carPos(car),
            bar: () => ({ label: 'Courier car', value: Math.max(0, (car.hp - 25) / 75) }),
            check: () => {
              if (runner.gaveUp) return 'done'
            },
            leave: () => {
              const p = carPos(car)
              courier = api.spawnActors([{ x: p.x + 2.5, z: p.z + 1.5, team: 'courier', hp: 45, hostile: true, accuracy: 0.4 }])
              api.toast('The courier jumps out with a gun!', 2.5)
            },
          },
          {
            text: () => 'Deal with the courier.',
            target: () => (courier[0] ? at(courier[0].x, courier[0].z) : null),
            enemies: () => courier,
            check: () => (courier.every((a) => a.mode === 'down') ? 'done' : null),
          },
          {
            text: () => (api.car() ? 'Get out and grab the package from the car.' : 'Grab the package from the car.'),
            target: () => carPos(car),
            check: () => (!api.car() && near(api.pos(), carPos(car), 3.5) ? 'done' : null),
          },
        ],
        reward: () => 900,
        cleanup() {
          if (runner) api.stopRunner(runner)
          if (car) car.temp = true
          api.releaseActors(courier)
        },
      }
    },
  },
  {
    id: 'lastcall',
    story: true,
    title: 'Last Call',
    blurb: 'Vera Kane: “The Gulls move their money in an armoured van outside Harbor Savings. Take it. Bring it to the yard.”',
    start: VERA,
    requires: (save) => !!save.done.courier,
    build(api) {
      let van = null,
        guards = []
      return {
        setup() {
          api.clearArea(128, -118, 12)
          van = api.spawnCar({ x: 130.4, z: -118, yaw: Math.PI / 2, paint: 0x2f4a3a })
          van.armor = 0.35
        },
        watch: () => (van && van.hp <= 0 ? 'The van was destroyed.' : null),
        steps: [
          {
            text: () => 'Go to the armoured van outside Harbor Savings.',
            target: () => carPos(van),
            check: () => (near(api.pos(), carPos(van), 40) ? 'done' : null),
            leave: () => {
              const p = carPos(van)
              guards = api.spawnActors([
                { x: p.x - 3.5, z: p.z + 6, team: 'guard', hp: 80, accuracy: 0.55, damage: 8 },
                { x: p.x + 2.5, z: p.z - 6, team: 'guard', hp: 80, accuracy: 0.55, damage: 8 },
                { x: p.x - 4, z: p.z - 9, team: 'guard', hp: 80, accuracy: 0.5, damage: 8 },
              ])
            },
          },
          {
            text: () => 'Take out the guards. ' + guards.filter((a) => a.mode !== 'down').length + ' left.',
            target: () => {
              const a = guards.find((g) => g.mode !== 'down')
              return a ? at(a.x, a.z) : null
            },
            enemies: () => guards,
            check: () => (guards.every((a) => a.mode === 'down') ? 'done' : null),
          },
          {
            text: () => 'Get in the van.',
            target: () => carPos(van),
            check: () => (api.car() === van ? 'done' : null),
            leave: () => {
              api.setStars(3)
              api.sound('radio')
              api.toast('Every patrol car in Harbor Point is on its way.', 3)
            },
          },
          {
            text: () =>
              api.car() !== van
                ? 'Get back in the van.'
                : api.stars()
                  ? 'Lose the police, then bring the van to Vera’s scrapyard.'
                  : 'Bring the van to Vera’s scrapyard.',
            target: () => (api.car() !== van ? carPos(van) : YARD),
            check: () => (api.car() === van && api.stars() === 0 && near(api.pos(), YARD, 8) ? 'done' : null),
          },
        ],
        reward: () => 2500,
        cleanup() {
          if (van) van.temp = true
          api.releaseActors(guards)
        },
      }
    },
  },

  // ---------- Snowcap: Marta Lund, who runs the Pine Lodge ----------
  {
    id: 'firsttracks',
    story: true,
    arc: 'snow',
    contact: 'M',
    ski: true,
    title: 'First Tracks',
    blurb: 'Marta Lund: “Every guide in Pine Hollow has skied the Snowcap run. Ride the lift, then come down through all four gates in under 25 seconds.”',
    start: MARTA,
    requires: () => true,
    build(api) {
      let gate = 0,
        last = 0
      const gatePos = (i) => {
        const a = along(GATES[i])
        return { x: a.x, z: a.z, y: pisteHeight(GATES[i]), r: HALF - 2, h: 7 }
      }
      return {
        steps: [
          {
            text: () => 'Ride the chairlift up Snowcap Peak.',
            target: () => LIFT_BOTTOM,
            check: () => (api.ski()?.phase === 'ski' ? 'done' : null),
          },
          {
            text: () => 'Ski through the gates: ' + gate + ' of ' + GATES.length + ', in under ' + SKI_LIMIT + ' seconds.',
            target: () => (gate < GATES.length ? gatePos(gate) : null),
            check: () => {
              const k = api.ski()
              if (!k) {
                if (gate < GATES.length) return 'You missed a gate.'
                return last <= SKI_LIMIT ? 'done' : 'Too slow: ' + last.toFixed(1) + ' seconds.'
              }
              if (k.phase !== 'ski') return null
              // Going back to the top starts the run again.
              if (k.t < last - 0.5) gate = 0
              last = k.t
              const n = nearest(k.S.x, k.S.z)
              if (gate < GATES.length && Math.abs(n.s - GATES[gate]) < 6 && n.d < HALF + 1) {
                gate++
                api.sound('check')
              } else if (gate < GATES.length && n.s > GATES[gate] + 6) return 'You missed a gate.'
            },
          },
        ],
        time: () => last,
        reward: () => 700,
      }
    },
  },
  {
    id: 'mountainpost',
    story: true,
    arc: 'snow',
    contact: 'M',
    title: 'Mountain Post',
    blurb: 'Marta Lund: “The clinic in Harbor Point needs medicine from the lodge before it closes. Take my Trail Bike, and stay on it: the case won’t survive a fall.”',
    start: MARTA,
    requires: (save) => !!save.done.firsttracks,
    build(api) {
      let bike = null,
        riding = false
      return {
        setup() {
          api.clearArea(-1036, -100.4, 6)
          bike = api.spawnBike({ x: -1036, z: -100.4, yaw: Math.PI, kind: 'moto', paint: 0xd8432f })
        },
        watch: () => {
          if (bike && bike.hp <= 0) return 'The bike was wrecked.'
          if (riding && api.car() !== bike) return 'You came off the bike and the case broke.'
        },
        steps: [
          {
            text: () => 'Get on Marta’s red Trail Bike.',
            target: () => carPos(bike),
            check: () => (api.car() === bike ? 'done' : null),
            leave: () => (riding = true),
          },
          {
            text: () => 'Ride to the clinic in Harbor Point.',
            target: () => CLINIC,
            time: 110,
            check: () => (near(api.pos(), CLINIC, 9) ? 'done' : null),
            leave: () => (riding = false),
          },
        ],
        reward: (left) => 600 + Math.round(left * 8),
        cleanup() {
          if (bike) bike.temp = true
        },
      }
    },
  },
  {
    id: 'gullseason',
    story: true,
    arc: 'snow',
    contact: 'M',
    title: 'Gull Season',
    blurb: 'Marta Lund: “The Gulls followed you up the mountain. They’ve taken the sawmill yard, and Rook is on the way with more. Run them out of Pine Hollow.”',
    start: MARTA,
    requires: (save) => !!save.done.mountainpost,
    build(api) {
      let gang = [],
        crew = []
      const left = (list) => list.filter((a) => a.mode !== 'down').length
      const first = (list) => {
        const a = list.find((g) => g.mode !== 'down')
        return a ? at(a.x, a.z) : null
      }
      return {
        setup() {
          api.giveWeapon('smg', 120, 'Marta Lund')
        },
        steps: [
          {
            text: () => 'Go to the sawmill yard.',
            target: () => SAWMILL,
            check: () => (near(api.pos(), SAWMILL, 42) ? 'done' : null),
            leave: () => {
              gang = api.spawnActors([
                { x: -1058, z: -146, team: 'gang', hp: 60, hostile: true },
                { x: -1072, z: -136, team: 'gang', hp: 60, hostile: true },
                { x: -1050, z: -132, team: 'gang', hp: 60, hostile: true },
                { x: -1078, z: -146, team: 'gang', hp: 60, hostile: true, accuracy: 0.55 },
                { x: -1046, z: -148, team: 'gang', hp: 60, hostile: true },
              ])
              api.toast('Gull: “Long way from the docks, aren’t you?”', 2.5)
            },
          },
          {
            text: () => 'Clear the sawmill yard. ' + left(gang) + ' left.',
            target: () => first(gang),
            enemies: () => gang,
            check: () => (left(gang) === 0 ? 'done' : null),
            leave: () => {
              crew = api.spawnActors([
                { x: -1066, z: -104, team: 'gang', hp: 200, hostile: true, accuracy: 0.6, damage: 10, rate: 0.5 },
                { x: -1060, z: -102, team: 'gang', hp: 70, hostile: true },
                { x: -1074, z: -102, team: 'gang', hp: 70, hostile: true },
                { x: -1080, z: -108, team: 'gang', hp: 70, hostile: true },
              ])
              api.toast('Rook’s crew is coming down the main street!', 2.8)
            },
          },
          {
            text: () => 'Take down Rook and the crew. ' + left(crew) + ' left.',
            target: () => first(crew),
            enemies: () => crew,
            bar: () => ({ label: 'Rook', value: Math.max(0, crew[0].hp / 200) }),
            check: () => (left(crew) === 0 ? 'done' : null),
          },
        ],
        reward: () => {
          api.takeTurf('sawmill')
          return 1500
        },
        cleanup() {
          api.releaseActors([...gang, ...crew])
        },
      }
    },
  },
]
