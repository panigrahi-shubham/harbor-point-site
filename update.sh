#!/bin/sh
# Put a new Harbor Point build on the site.
# Usage: ./update.sh path/to/Harbor-Point-v16.html 16 "Short title" "Note one" "Note two" ...
set -e
[ $# -ge 3 ] || { echo "Usage: $0 build.html version \"title\" [\"note\" ...]"; exit 1; }
build=$1; version=$2; title=$3; shift 3
cd "$(dirname "$0")"
cp "$build" play/index.html
# The lands across the water are loaded by the page when the player comes near.
mkdir -p play/areas
cp source/assets/areas/* play/areas/
python3 - "$version" "$title" "$@" <<'PY'
import json, sys, datetime
v, t, notes = sys.argv[1], sys.argv[2], sys.argv[3:]
d = json.load(open('releases.json'))
d['releases'] = [r for r in d['releases'] if r['version'] != v]
d['releases'].insert(0, {"version": v, "date": datetime.date.today().isoformat(), "title": t, "notes": notes})
json.dump(d, open('releases.json', 'w'), indent=2, ensure_ascii=False)
PY
echo "Version $version is in play/index.html, play/areas and releases.json. Commit, then run: git push origin main main:gh-pages"
