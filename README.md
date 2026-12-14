# Harbor Point v4.0 · Phase 1

Open **Harbor-Point-v4.html** in a browser with WebGL 2 and hardware acceleration. This single file includes Three.js, cannon-es, the generated town and sound effects. It runs offline. For the best frame rate, use a desktop computer with a GPU.

## Phase 1: jobs, police and cash

You play as **Nico**. Walk or drive into a yellow marker to start a job. Markers show on the map as yellow squares; the objective appears at the top of the screen and its target is marked on the map and in the world.

| Job | What you do | Pay |
| --- | --- | --- |
| Borrowed Wheels | Steal the teal coupe in Old Town, lose the police, deliver it to the Docklands garage | $300 plus up to $300 for the car's condition |
| Mountain Run | Drive the delivery car to the lookout at the top of Verdant Pass in 80 seconds | $400 plus $6 per second to spare |
| Heat Wave | Take the getaway car, lose a two-star chase, hide it in the Docklands lock-up | $750 |
| Coastline Sprint | Race two rivals along the coast road and through Old Town; only first place pays | $600 |

Jobs can be replayed. Press **X** to give one up. Progress, cash and best times are saved in the browser. Pause to see them, or to start a new game.

**Health.** Nico is hurt by crashes, by being hit by cars, by long falls and by explosions. Health slowly comes back to half after a while. At zero he is knocked out and wakes up at the hospital on the east promenade, minus a $100 bill.

**Cars.** Every car has a condition bar. Damaged cars smoke and lose power; a wrecked car catches fire and explodes a few seconds later, damaging everything nearby. Get out with **E**.

**Wanted level.** Stealing a car in front of witnesses or police, running people over, ramming police cars and causing crashes near police raise the wanted level, up to three stars. One, two or four patrol cars come after you along the roads. Stay out of sight until the flashing stars clear. If police box you in while you are stopped, or catch you on foot, you are arrested and fined $150 at the station on the west promenade. You can take a stopped patrol car, but that is a crime too.

## Take the mountain road

Select **Drive the pass** or press **G** to start in the gold coupe. The road leaves the west end of town and winds through green mountains to a turnaround. Follow the gold line on the map. Slow down before the tight bends. Press **C** for the view over the hood and again for chase view.

The pass follows the valley floor for over 660 metres. The surrounding slopes are scenery. The retaining walls mark the edges of the driving area. You can also reach the pass from town by following the wide road west past the hotel.

Streetlights break when struck by a moving physics car. The pole falls, sparks scatter and the lamp goes dark. The collision box is removed immediately. Broken poles stay down until the page is reloaded, even when you restart the drive. The stone walls remain solid.

## Controls

| Control | Action |
| --- | --- |
| G | Start or restart the mountain drive |
| Enter | Play as Nico or resume from the aerial view |
| W A S D or arrows | Walk relative to the camera, or accelerate, reverse and steer |
| Shift | Run or increase the car's top speed |
| Space | Jump on foot, use the handbrake in a car, or pause in Explore |
| E | Enter a nearby parked or stopped car, or get out |
| X | Give up the current job |
| C | Toggle the hood camera in a car |
| Q | Kick a prop or shove a car |
| R | Return Nico to the promenade, or flip a car upright |
| M | Mute or restore the sound |
| V | Switch between Enhanced and Classic graphics |
| P | Pause or resume during play |
| ? | Show controls during play |
| Esc | Return to Explore during play |
| 1, 2, 3, 4 | Coast, Old town, Pier and Highlands in Explore |
| T | Toggle automatic orbit in Explore |
| F / H | Fullscreen / hide interface |

Drag to look around and scroll to zoom. Right-drag to pan in Explore. Touch devices have a joystick and action buttons. Use **Camera** to switch driving views.

## Graphics

**Enhanced** graphics render in HDR with tone mapping. Streetlights, headlights, tail lights and lit windows glow at night, and the sun glints by day. A light colour grade adds warmth at sunrise and sunset and a soft vignette. Above about 50 km/h the view widens and the screen edges blur with speed. Hard crashes shake the camera.

**Classic** graphics render exactly as v3 did and run faster. Phones and small windows start in Classic. Change it under **Graphics** in the clock panel or press **V**. The choice is remembered.

## Weather and sound

Click the clock to adjust time, day length, weather and volume. Sound starts with the first click, tap or keypress. The engine runs through a six-speed gearbox: revs climb in each gear, dip on each upshift, and crackle when you lift off at high revs. The speedometer shows the current gear. Throttle opens up the engine tone and adds intake and turbo whistle. Tyres roar with speed, hiss with spray on wet roads, and squeal when you brake hard or slide. Crashes are placed left or right of the camera and fade with distance, and glass rattles on hard hits. A shared outdoor reverb sits under impacts, doors, surf and thunder. Birds sing by day, gulls call near the coast and crickets chirp at night; wildlife goes quiet in rain and snow. Rain drums on the roof when you are inside a car. The speaker button mutes all audio. Rain, fog, snow and the day cycle also affect mountain visibility.

Nico, the pedestrians, the traffic, the loose objects and the day and night cycle from v2 are included. Physics and vehicle handling are arcade-style. NPC traffic uses the original town routes. The mountain road is available for free driving.

## Source and tests

Use Node.js 20 or newer. A first install of the source dependencies needs internet access. Playing the included HTML file requires no installation.

```sh
npm ci
npm test
npm run build
```

The tests check the road surface and lane clearance, simulate a vehicle hitting a streetlight and passing through its former position, and check the gearbox model's rev range, upshifts and gear hysteresis. They also cover the wanted level, health and car damage rules, saving, the road graph, AI route following, and a scripted run through the missions. The build creates Harbor-Point-v4.html. Set `DEBUG=1` for an unminified build.

| File | Purpose |
| --- | --- |
| town.js | Seeded town, vehicles, materials and scene setup |
| highlands.js | Mountain terrain, road, palms, hillside houses and barriers |
| game.js | Game modes, cameras, controls, driving and traffic |
| physics.js | Collision bodies, ray queries and ground |
| poles.js | Streetlight collisions, falling poles and debris |
| env.js | Sky, weather, shadows and lighting |
| fx.js | Tone mapping, bloom, colour grade, speed blur and camera shake |
| sound.js | Web Audio synthesis, gearbox, reverb, stereo placement, wildlife and volume |
| shell.html, dashboard.js | Interface, mini-map and instruments |
| people.js, npc.js, props.js | Nico, pedestrians and movable objects |
| health.js | Player health, car damage, engine power, smoke and blast rules |
| wanted.js | Wanted stars, cooldowns and escaping |
| police.js | Patrol car spawning, pursuit, line of sight and arrests |
| roads.js | Road graph of the town, coast road and pass, with shortest routes |
| pilot.js, drive.js | AI steering, route following, overtaking and the shared car handling |
| missions.js, race.js | Mission framework, the four jobs and race opponents |
| save.js | Cash, finished jobs and best times in local storage |
| effects.js | Smoke, fire, explosions and mission markers |
| test.mjs, build.mjs | Physics checks and single-file build |

Three.js and cannon-es are distributed under the MIT license. Both license texts are included in the ZIP and in the HTML bundle.
