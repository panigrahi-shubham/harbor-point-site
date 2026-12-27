# Harbor Point website

A static site: the front page (`index.html`), the game (`world/`) and the first game, now called Classic (`classic/` is its page, `play/` the game itself).
Live at https://panigrahi-shubham.github.io/harbor-point-site/ (GitHub Pages, served from the `gh-pages` branch). Push to both branches with `git push origin main main:gh-pages` and it goes live in a minute or two. No build step; `vercel.json` is only used if the site is ever moved to Vercel.

## Putting up a new version of the first game (Classic)

    ./update.sh ~/Downloads/Harbor-Point-v16.html 16 "Rivers and lakes" "New water" "Waterfalls"

That copies the build to `play/index.html` and adds the version to `releases.json`,
which feeds the "What's new" list on the Classic page. Then commit and run `git push origin main main:gh-pages`.

By hand: replace `play/index.html` with the new build, copy `source/assets/areas/*` to `play/areas/` and add an entry at the top of `releases.json`.

## Files

- `source/` the source code of the first game with its full history (Three.js + cannon-es, bundled by esbuild). `cd source && npm install && npm run build` makes the build (`SINGLE=1 npm run build` also makes a copy with the areas inside, to try from one file); `npm test` runs the tests.

- `index.html` front page. `video/hero.mp4` runs at its top, `video/teaser.mp4` is the teaser
- `classic/` page of the first game with its version history
- `world/` the game (version 12: police chases, 12 jobs, car damage and workshops, beach strip on Lagoon Island, shop fronts, walking and getting into any car, breakable street things, the Sundrive Forest island, photo-scanned forest on High and Ultra, wet roads that mirror the city, races against rivals, 15 cars and a garage, stars, seasons, radio with recorded and own songs, photo mode, car meet; also dirt bike, boat, drone, train, tour, mysteries, wildlife). `world/index.html` is the page and its guide, `world/world.js` the bundled Three.js code, `world/fonts/` Barlow (SIL Open Font License), `world/photo/` scanned ground, bark, leaves and trees from Poly Haven (CC0), loaded only on High and Ultra, and the radio songs `song_*.ogg` by HoliznaCC0, John Bartmann and Shaloza (CC0), loaded when their station plays. People: Microsoft Rocketbox (MIT). Street things, hotels, palms and many sounds: Coral by Kyron-k7 (MIT). The licence texts are in `world/licenses/`. It is separate from the first game and does not touch its progress; its own progress and songs stay in the player's browser.
- `world-v2/` only sends old links on to `world/`.
- `play/index.html` the first game, and `play/areas/` the packed cities and hills it loads when the player comes near (`update.sh` copies both)
- `releases.json` version history shown on the Classic page
- `img/` screenshots (WebP)
- `fonts/overpass.woff2` Overpass, SIL Open Font License
