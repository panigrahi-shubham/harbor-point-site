# Harbor Point v3.1 · Verdant Pass

Open **Harbor-Point-v3.html** in a browser with WebGL 2 and hardware acceleration. This single file includes Three.js, cannon-es, the generated town and sound effects. It runs offline. For the best frame rate, use a desktop computer with a GPU.

## Take the mountain road

Select **Drive the pass** or press **G** to start in the gold coupe. The road leaves the west end of town and winds through green mountains to a turnaround. Follow the gold line on the map. Slow down before the tight bends. Press **C** for the view over the hood and again for chase view.

The pass follows the valley floor for over 660 metres. The surrounding slopes are scenery. The retaining walls mark the edges of the driving area. You can also reach the pass from town by following the wide road west past the hotel.

Streetlights break when struck by a moving physics car. The pole falls, sparks scatter and the lamp goes dark. The collision box is removed immediately. Broken poles stay down until the page is reloaded, even when you restart the drive. The stone walls remain solid.

## Controls

| Control | Action |
| --- | --- |
| G | Start or restart the mountain drive |
| Enter | Play as John or resume from the aerial view |
| W A S D or arrows | Walk relative to the camera, or accelerate, reverse and steer |
| Shift | Run or increase the car's top speed |
| Space | Jump on foot, use the handbrake in a car, or pause in Explore |
| E | Enter a nearby parked or stopped car, or get out |
| C | Toggle the hood camera in a car |
| Q | Kick a prop or shove a car |
| R | Return John to the promenade, or flip a car upright |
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

John, the pedestrians, the traffic, the loose objects and the day and night cycle from v2 are included. Physics and vehicle handling are arcade-style. NPC traffic uses the original town routes. The mountain road is available for free driving.

## Source and tests

Use Node.js 20 or newer. A first install of the source dependencies needs internet access. Playing the included HTML file requires no installation.

```sh
npm ci
npm test
npm run build
```

The tests check the road surface and lane clearance, simulate a vehicle hitting a streetlight and passing through its former position, and check the gearbox model's rev range, upshifts and gear hysteresis. The build creates Harbor-Point-v3.html.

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
| people.js, npc.js, props.js | John, pedestrians and movable objects |
| test.mjs, build.mjs | Physics checks and single-file build |

Three.js and cannon-es are distributed under the MIT license. Both license texts are included in the ZIP and in the HTML bundle.
