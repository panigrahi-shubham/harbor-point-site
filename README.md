# Harbor Point website

A static site: a landing page (`index.html`) and the game itself (`play/index.html`).
Live at https://panigrahi-shubham.github.io/harbor-point-site/ (GitHub Pages, served from the `gh-pages` branch). Push to both branches with `git push origin main main:gh-pages` and it goes live in a minute or two. No build step; `vercel.json` is only used if the site is ever moved to Vercel.

## Putting up a new version of the game

    ./update.sh ~/Downloads/Harbor-Point-v16.html 16 "Rivers and lakes" "New water" "Waterfalls"

That copies the build to `play/index.html` and adds the version to `releases.json`,
which feeds the "What's new" list on the landing page. Then commit and run `git push origin main main:gh-pages`.

By hand: replace `play/index.html` with the new build, copy `source/assets/areas/*` to `play/areas/` and add an entry at the top of `releases.json`.

## Files

- `source/` the game's source code with its full history (Three.js + cannon-es, bundled by esbuild). `cd source && npm install && npm run build` makes the build (`SINGLE=1 npm run build` also makes a copy with the areas inside, to try from one file); `npm test` runs the tests.

- `index.html` landing page
- `world/` the whole world in 3D (version 11: beach strip on Lagoon Island, shop fronts, walking and getting into any car, breakable street things, the Sundrive Forest island, photo-scanned forest on High and Ultra, wet roads that mirror the city, races against rivals, 15 cars and a garage, stars, seasons, radio with recorded and own songs, photo mode, car meet; also dirt bike, boat, drone, train, tour, mysteries, wildlife). `world/index.html` is the page and its guide, `world/world.js` the bundled Three.js code, `world/fonts/` Barlow (SIL Open Font License), `world/photo/` scanned ground, bark, leaves and trees from Poly Haven (CC0), loaded only on High and Ultra, and the radio songs `song_*.ogg` by HoliznaCC0, John Bartmann and Shaloza (CC0), loaded when their station plays. People: Microsoft Rocketbox (MIT). Street things, hotels, palms and many sounds: Coral by Kyron-k7 (MIT). The licence texts are in `world/licenses/`. It is separate from the game and does not touch the game's progress; its own progress and songs stay in the player's browser.
- `world-v2/` only sends old links on to `world/`.
- `play/index.html` the game, and `play/areas/` the packed cities and hills it loads when the player comes near (`update.sh` copies both)
- `releases.json` version history shown on the landing page
- `img/` screenshots (WebP)
- `fonts/overpass.woff2` Overpass, SIL Open Font License
