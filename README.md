# Harbor Point v13.0 · New cars, pickups and pines

Open **Harbor-Point-v13.html** in a browser with WebGL 2 and hardware acceleration. This single file includes Three.js, cannon-es, the generated town and sound effects. It runs offline. For the best frame rate, use a desktop computer with a GPU.

## v13: your models on the road and in the forests

The sedan, pickup truck and pines from `build_models.py` (in `assets/`) replace the old boxy cars and cone trees.

- **Every car is the new sedan.** Each one keeps its own paint: the model's Paint material is tinted per car, and the baked ambient occlusion in the vertex colours shades the rest. Glass, chrome and lamps keep their own colours and clear coat.
- **Pickup trucks.** About one parked car in five and one in eight in traffic is the pickup. The **Pine Ranger** at Hollow Motors is now the pickup, and tactical police teams (4 stars) arrive in black pickups. Trucks are heavier (1,600 kg) and have their own physics shape, wheels and light positions.
- **Real wheels up close.** The 14 nearest cars get the model's own wheels, which turn as the car rolls. On your car the front wheels also steer. Cars further away use one cheap shape each to keep the frame rate.
- **New pines.** Every pine on the pass, along the river and around Pine Hollow is one of the two pine models. Distant parts of the forest draw a simpler pine and the forest is split into cells, so only what you can see is drawn.
- Police light bars, door stripes, headlights and tail lights all sit on the new bodies.

To change a model, re-run `build_models.py` in Blender, copy the `.glb` files into `assets/`, then run `node pack-assets.mjs` and `npm run build`. Old saves load as before.

## v12: dialogue, voices and a talking radio

- **People talk.** Lines are spoken aloud and shown as subtitles with the speaker's name.
  - Spoken lines use your browser's own speech voices. Each character gets their own voice, pitch and pace.
  - Where the browser has no voices, characters "babble" in short synth syllables instead.
  - Press **J** to switch between spoken voices, babble and off.
  - Press **Enter** to skip a line.
- **Scenes for every job.** Each job has lines when it starts, when you pass and when you fail.
  - Vera Kane and Marta Lund talk Nico through their missions, and Rook shows up for Gull Season.
  - The street jobs come in as a phone call from **Dez**, a fixer.
- **The street.**
  - Press **T** next to someone to chat. Nico asks a question and they answer, often with a tip about the world.
  - People greet you, and what they say depends on the time of day, the weather, the place and whether the police want you.
  - They shout when you knock them down, scream when shots are fired, and point you out when you're wanted.
  - Police on foot yell at you during a chase.
  - Lowtide's bouncer tells you whether you can go in.
- **The radio has DJs.** Every song now has a name and an artist, shown at the top of the screen while you drive.
  - Between songs the station's DJ comes on. They name the song that just played and introduce the next one. Some breaks also have an ad, the weather or the news.
  - The news follows what you've done, such as turf you've taken, the armoured van, a downed helicopter, a chase in progress or the places you've found.
  - Music dips while the DJ talks.
- **Two new stations,** making five:
  - **Lowtide FM:** house music, live from the club. It's also what plays inside Lowtide.
  - **Coast Talk 88:** a call-in show where Gil Barron takes calls from locals about the Gulls, the new bridge, the club next door and the Hollow Diner's pie.
- **Saves.** Your v11 save still loads.

## v11: Silverrun River, the world map and Harbor Point after dark

- **Silverrun River.** A river now runs through Verdant Pass. It rises high in the north peaks, runs down a gorge and drops 32 m over **Silverfall** into a plunge pool. It then flows under **Millrace Bridge** on the pass road and ends in **Otter Lake**.
- **Otter Lake camp.** Just east of the bridge, a gravel trail leaves the pass through a gap in the barrier and runs down to a camp on the lake shore. The camp has tents, a fire ring, a picnic table, a canoe and a jetty. You can walk or drive the trail. You can swim in the lake and climb back out onto the shore or the jetty. The fire and lanterns glow at night.
- **World map.** Press **N**, or click the minimap, to open a full-screen map of the whole world. It starts dark and fills in wherever Nico goes, on foot or in a car. Drag to move it, and use the wheel or + / − to zoom. The game pauses while the map is open. Your uncovered map is saved.
- **Places to find.** There are 12 places to find around the world, including the end of the pier, Millrace Bridge, the jetty, the fire tower and the Snowcap summit. Each one pays $100 when you reach it, and finding all 12 pays a $1,500 bonus. The map stars the places you have found and shows a **?** for nearby places you haven't found yet. The side panel counts both.
- **Nightlife.**
  - **Lowtide Club.** A nightclub on Ocean Drive, shown as **♪** on the minimap. It is open from 8 PM to 5 AM.
    - Inside there is a lit dance floor, sweeping coloured beams, a DJ booth, a bar and a dancing crowd.
    - Buy a drink at the bar for $10 (+10 health).
    - Press E on the floor to dance. Ten seconds of dancing earns a $50 shout-out once a night.
    - Pulse 99 plays loud inside and thumps through the wall outside.
  - **Neon signs.** Signs over shop doors on the seafront and in Old Town glow at night, and a few of them flicker.
  - **Out on the town.** At night a queue and a bouncer wait outside Lowtide, and small groups chat on Ocean Drive, on the boardwalk and in Pine Hollow. String lights hang along the boardwalk, across the street outside the club and across Pine Hollow's main street.
- **Saves.** Your v10 save still loads.

## v10: drive-bys, five stars, turf wars, the radio and Marta Lund

- **Drive-by shooting.** With the pistol or SMG selected, fire from any car or bike. Shots leave through the side window facing the target, and on a bike Nico points the gun out to the side. Press **1** to put the gun away so the left mouse button only turns the camera.
- **Five-star wanted level.** Heat now builds to five stars.
  - **Four stars:** dark tactical cars join the chase. Each carries three armoured officers with rifles.
  - **Five stars:** a police helicopter flies in. It circles overhead with a searchlight while a marksman shoots from the door. It sees you from far away unless you get under cover. Shoot it down and the next one takes 45 seconds to arrive.
  - Spray & Go won't help you at four stars or more.
- **Gang turf.** The Gulls hold three street corners in town: Docklands, Harbor Heights and Old Town. They show as red circles on the minimap. Walk up to the lookouts or shoot one, and a turf war starts. Beat three waves inside the zone; the last wave brings a tougher leader. Walk away or get knocked out and the war is lost. A corner you take turns green, pays $400 at once and pays a cut every morning at 06:00 along with your businesses.
- **Car radio.** Three stations of original music, made up as it plays:
  - **Harbor FM:** lo-fi and soft keys.
  - **Pulse 99:** night-drive synth.
  - **Timber Country:** porch strings and brushes.

  Press **B** in a car to change station or turn the radio off. Stations keep playing while you listen to another, and each changes key every few minutes. Your choice is saved.
- **New story: Marta Lund.** Marta runs the Pine Lodge on Pine Hollow's main street (the **M** marker). Her missions run alongside Vera Kane's:
  1. **First Tracks:** ride the chairlift and ski through four gates in under 25 seconds.
  2. **Mountain Post:** carry medicine to the clinic in Harbor Point on Marta's Trail Bike within 110 seconds. Don't come off the bike.
  3. **Gull Season:** clear the Gulls out of the sawmill yard, then take down their boss Rook and the crew. The sawmill yard becomes your turf.
- **Saves.** Your v9 save still loads.

## v9: Snowcap Peak, skiing and bikes

- **Snowcap Peak.** The big mountain south-west of Pine Hollow is capped with snow. Snow lies above the snow line on the surrounding peaks too, except on the steepest rock. High on the mountain, light snow falls whatever the weather in town, and rain turns to snow.
- **The ski run.** A groomed run of about 270 m winds down the north face into Pine Hollow, behind the sawmill. Orange safety nets line both sides and stop you going over the cliffs. Marker poles and a start banner show the way. The minimap shows the run in white and the chairlift as a dashed line.
- **The chairlift.** Walk to the bottom station west of the sawmill and press **E**. Nico sits in a chair for the 26-second ride up and puts on skis at the top. The lift won't take you while you are on a job or wanted by the police.
- **Skiing.** Gravity pulls you down the slope and the ski edges carve your turns. Crests and the Space key launch you into the air; land badly and you wipe out and get hurt. Reach the bottom to finish. Your best time is saved.

  | Key | While skiing |
  | --- | --- |
  | A / D | Turn |
  | S | Snowplough (brake) |
  | W | Push with the poles when slow |
  | Shift | Tuck for more speed |
  | Space | Jump |
  | R | Back to the top of the run |

- **Motorbikes and bicycles.** Press **E** next to a bike to ride it. Nico sits on the bike in plain view, and the bike leans into corners. The **Trail Bike** is a fast motorbike. The **Hollow Cruiser** is a silent bicycle that tops out around 37 km/h; Nico pedals it. A hard crash throws Nico off and hurts.
- **Where to find them.** Two bikes are parked on the promenade near where Nico starts. There is a bicycle by the Harbor Heights flat, two bikes on Pine Hollow's main street and a motorbike at the bottom of the chairlift. Hollow Motors sells the Trail Bike for $900 and the Hollow Cruiser for $150. Bikes take a garage space like a car.
- **Saves.** Your v8 save still loads.

## v8: walk-in interiors and property

- **Interiors.** Walk up to a door and press **E** to go inside. The rooms are the Dockside Supply gun shop, the Hollow Diner, the General Store, the Hollow Motors showroom, and two homes. Inside, glowing rings mark the counters and the way out.
  - At the gun shop counter you buy guns, ammo and armour.
  - At the diner, pie and coffee restore your health for $15.
  - The General Store sells snacks, first-aid kits and body armour.
  - At Hollow Motors you buy cars.
- **Homes.** Green markers and **$** blips show what is for sale. The **Harbor Heights flat** costs $1,500 and the **Pine Hollow cabin** costs $2,500. Inside your home, sleep in the bed to skip to 07:00, heal fully and save.
- **Businesses.** Buy a business at its for-sale sign:

  | Business | Price | Pays every morning at 06:00 |
  | --- | --- | --- |
  | Spray & Go | $4,000 | $200 |
  | Hollow Diner | $6,000 | $300 |
  | Hollow Sawmill | $9,000 | $450 |
  | Pine Lodge | $12,000 | $650 |

- **Garage.** Each home has three parking spaces at the kerb outside. Drive any car there (police cars excepted) and press **E** to store it. Stored cars wait outside whenever you come home. Drive one away and it leaves the garage.
- **Hollow Motors cars.** New cars go straight to a free garage space. If you have no free space, the car is parked outside the showroom.

  | Car | Price | Notes |
  | --- | --- | --- |
  | Hollow Coupe | $1,200 | |
  | Ridge Estate | $1,800 | |
  | Pine Ranger | $3,500 | Tough |
  | Summit Sport | $6,500 | Fast |

- **Saves.** Your v7 save still loads; it simply starts with no property.

## v7: Pine Hollow and better graphics

Drive to the end of Verdant Pass. The road no longer stops at a barrier: it carries on into **Pine Hollow**, a mountain village in a basin ringed by pine-covered slopes, with a lake beyond.

- **The village.** A main street with two cross streets and a lane by the chapel. Along them are Pine Lodge, the Hollow Diner, a general store, a petrol station, Hollow Motors, a white chapel with a spire, a sawmill with log piles, a water tower and cottages. Windows light up at night, and villagers walk the main street.
- **New job: Hollow Loop.** Start outside Hollow Motors. Take the blue coupe round five village checkpoints in 70 seconds. You earn more for time left and for bringing the car back undamaged.
- **Police and AI.** The road network now runs through the village, so police, racers and routes reach it.
- **Cars.** Every car has bumpers, a grille, number plates, mirrors, door seams and sills. The paint and glass have a clear coat that reflects the current sky; tyres and trim stay matte.
- **Wind.** Trees, pines and grass sway, more strongly in rain and storms.
- **Sun shafts.** In Enhanced quality, low sun streams through trees and between buildings.
- **Birds.** Small flocks circle over the bay, the pass and the village by day.

## v6: rain, pines and wet roads

Pick **Rain** or **Storm** in the weather menu and take the mountain pass.

- **Wet roads.** Rain darkens the tarmac and gives it a glossy layer with puddles that mirror the sky. Street lamps, headlights and tail lights leave long streaks of reflected light on the road.
- **Rain and haze.** Rain is heavier, and the fog is thicker and cooler, so the forest fades into mist. In Enhanced quality, the picture also takes a cooler, flatter colour grade in rain.
- **The pass.** About 1,100 pines cover the slopes, and grass grows on both verges. White wooden fences, a line of power poles with sagging wires, and orange chevron signs on the sharp bends line the road. Classic quality draws half the grass.
- **Cars.** Every car turns its lights on in rain and fog, not only at night. Tyres throw up spray on wet roads and smoke when they slide or you hold the handbrake.
- **HUD.** A weapon tile beside the wanted stars shows a fist, pistol or SMG icon with the ammo count.

## Phase 2: weapons, Vera Kane and the Gulls

**Weapons.** Nico can carry a pistol and an SMG. Press **2** or **3** (or **Tab**) to draw one, and **1** for fists. Aim with the mouse: the camera moves over his shoulder and a crosshair appears. Hold the **left mouse button** or **F** to fire. Shots snap onto a nearby enemy close to the crosshair. Guns reload by themselves. Ammo, weapons and body armour are sold at **Dockside Supply** (green G on the map, Old Town north). Weapons are kept between sessions, but the police take them if you are arrested.

**Combat.** Pedestrians can be shot down. They stay down for a while, then get up and run, and crowds scatter at gunfire. Shooting people, police or patrol cars, or firing near witnesses, raises the wanted level. Bullets damage cars, so enough of them sets a car on fire. **Body armour** soaks up damage before health.

**Police on foot.** Patrol cars that stop near Nico let out two officers. At one star they try to grab him, which is an arrest. From two stars they shoot.

**Spray & Go** (pink S, on the -95 street) repaints the car and clears the wanted level for $100, as long as no officer saw you drive in. Without a wanted level it repairs the car for $50.

**Story.** Once two of the first four jobs are done, **Vera Kane** (pink V, at the scrapyard at the north end of the west street) has work for you:

| Mission | What you do | Pay |
| --- | --- | --- |
| Settling Up | Vera hands you a pistol. Clear four Gulls out of the Docklands lot | $600 |
| Tail Lights | Find the courier, chase his car down until it gives up, deal with him and take the package | $900 |
| Last Call | Take out the guards at the armoured van, steal it with three stars on you, lose the police and bring it to the scrapyard | $2,500 |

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
| E | Use what is nearest: a counter, a door, a for-sale sign, your garage, the chairlift, or a car or bike (get on or off) |
| X | Give up the current job |
| 1 / 2 / 3, Tab | Fists, pistol, SMG, or the next weapon |
| Left mouse or F | Fire, on foot or from a car or bike |
| C | Toggle the hood camera in a car |
| Q | Kick a prop or shove a car |
| B | Change the radio station in a car |
| N | Open or close the world map (or click the minimap) |
| T | Talk to the person next to you |
| Enter | Skip a line of dialogue |
| J | Voices: spoken, babble or off |
| R | Return Nico to the promenade, flip a car upright, or go back to the top of the ski run |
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

The tests check the road surface and lane clearance, simulate a vehicle hitting a streetlight and passing through its former position, and check the gearbox model's rev range, upshifts and gear hysteresis. They also cover weapons and reloading, bullet hits, body armour, story unlocking, the wanted level, health and car damage rules, saving, the road graph, AI route following, and a scripted run through the missions. The tests also check that the pass scenery stays off the road, and that Pine Hollow is flat, reachable by road and holds its job. They also cover buying property, daily income, the garage, the showroom and loading older saves. They check that the ski run falls all the way down into the village, that the skiing model gets a skier to the bottom, and that bikes can be bought and stored. They also cover the five-star wanted level, turf wars and turf income, the radio stations' music, and the order of Marta Lund's missions. The build creates Harbor-Point-v10.html. Set `DEBUG=1` for an unminified build.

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
| missions.js, race.js | Mission framework, the four jobs, race opponents and the courier's getaway driving |
| save.js | Cash, finished jobs, weapons and best times in local storage |
| arsenal.js | Weapons, ammo, reloading, the gun shop's stock and bullet hit maths |
| actors.js | Armed people on foot: officers, gang members, guards and the courier |
| story.js | Vera Kane's three story missions |
| effects.js | Smoke, fire, explosions, tyre spray and mission markers |
| wetroad.js | Glossy wet road layer with puddles and reflected light streaks |
| scenery.js | Pines, grass, fences, power lines and chevron signs on the pass |
| hollow.js, village.js | Pine Hollow's layout data, and the village itself |
| reflect.js | The sky reflection map for car paint and glass |
| sway.js, birds.js | Wind sway for trees and grass, and the bird flocks |
| interiors.js | The walk-in rooms, their furniture and shopkeepers |
| property.js | Homes, businesses, income, the garage and the car showroom |
| test.mjs, build.mjs | Physics checks and single-file build |

Three.js and cannon-es are distributed under the MIT license. Both license texts are included in the ZIP and in the HTML bundle.
