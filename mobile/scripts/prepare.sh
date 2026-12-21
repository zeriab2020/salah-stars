#!/bin/sh
# Copies the live web app (one folder up) into www/ so the phone app always matches the website.
set -e
cd "$(dirname "$0")/.."
rm -rf www && mkdir -p www
for f in index.html config.js manifest.json icon.png icon.svg song.mp3 adhan.mp3; do cp "../$f" "www/$f"; done
echo "www ready: $(ls www | wc -l) files"
