# Harbor Point website

A static site: a landing page (`index.html`) and the game itself (`play/index.html`).
No build step. Any static host works; `vercel.json` sets caching so a new game build shows up straight away.

## Putting up a new version of the game

    ./update.sh ~/Downloads/Harbor-Point-v16.html 16 "Rivers and lakes" "New water" "Waterfalls"

That copies the build to `play/index.html` and adds the version to `releases.json`,
which feeds the "What's new" list on the landing page. Then deploy the folder again.

By hand: replace `play/index.html` with the new build and add an entry at the top of `releases.json`.

## Files

- `index.html` landing page
- `play/index.html` the game (one self-contained HTML file)
- `releases.json` version history shown on the landing page
- `img/` screenshots (WebP)
- `fonts/overpass.woff2` Overpass, SIL Open Font License
