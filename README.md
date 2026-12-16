# Harbor Point website

A static site: a landing page (`index.html`) and the game itself (`play/index.html`).
Hosted on GitHub Pages from the main branch: every push to main goes live in a minute or two. No build step; `vercel.json` is only used if the site is ever moved to Vercel.

## Putting up a new version of the game

    ./update.sh ~/Downloads/Harbor-Point-v16.html 16 "Rivers and lakes" "New water" "Waterfalls"

That copies the build to `play/index.html` and adds the version to `releases.json`,
which feeds the "What's new" list on the landing page. Then commit and push to main.

By hand: replace `play/index.html` with the new build and add an entry at the top of `releases.json`.

## Files

- `index.html` landing page
- `play/index.html` the game (one self-contained HTML file)
- `releases.json` version history shown on the landing page
- `img/` screenshots (WebP)
- `fonts/overpass.woff2` Overpass, SIL Open Font License
