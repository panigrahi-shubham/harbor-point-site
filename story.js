// The story: Vera Kane, who runs the scrapyard at the north edge of town, has work for Nico
// once he has made a name for himself with the first jobs. Three missions, each unlocked by
// the one before.
const at = (x, z) => ({ x, z })
const near = (p, t, r) => Math.hypot(p.x - t.x, p.z - t.z) < r
const carPos = (c) => at(c.body.position.x, c.body.position.z)
const JOBS = ['borrowed', 'mountain', 'heatwave', 'sprint']
export const CONTACT = 'Vera Kane'
export const YARD = at(-198, -266)
const VERA = at(-198, -254)
// Story work opens up after two of the first four jobs.
export const storyOpen = (save) => JOBS.filter((id) => save.done[id]).length >= 2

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
]
