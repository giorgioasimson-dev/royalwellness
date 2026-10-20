#!/bin/bash
# Verwerk de foto's van Royal: originelen naar assets/photos/, webversies naar public/photos/.
# Alleen macOS `sips` (geen extra pakketten). Uitvoer: JPEG (kwaliteit "low", visueel gecontroleerd) in 480/800/1200 px breed (niet groter dan het origineel).
# Gebruik: scripts/process-photos.sh <map met de aangeleverde bestanden>
set -euo pipefail

SRC="${1:?Geef de map met de aangeleverde fotos op}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
ORIG="$ROOT/assets/photos"
OUT="$ROOT/public/photos"
mkdir -p "$ORIG" "$OUT"

# id | bronbestand | bijsnijden: "breedte hoogte x y" in pixels van het origineel, of "-"
# Facebook-posts (Royal2, snoezel, wimper) worden bijgesneden tot het fotodeel: geen ingebakken tekst of logo.
PHOTOS='slide-1|Royal1.jpg|-
slide-2|Royal2.jpg|920 740 22 152
slide-3|Royal3.jpg|-
eigenaresse|Royal Eigenaresse.jpg|-
haar-balayage|Royal hair.jpg|-
haar-krullen|Royal Banner.jpg|-
snoezeluurtje|Royal snoezel uurtje.jpg|1092 1092 806 180
wimperextensions|Royal Wimper extension.jpg|1166 1166 477 424
lash-lift|Royal lash lift.jpg|-
wenkbrauwen|Royal Eye BROWS.jpg|-'

while IFS='|' read -r id file crop; do
  src="$SRC/$file"
  [ -f "$src" ] || { echo "ontbreekt: $file"; continue; }
  cp "$src" "$ORIG/$id.jpg"
  work="$(mktemp -d)/$id.jpg"
  cp "$src" "$work"
  if [ "$crop" != "-" ]; then
    read -r w h x y <<<"$crop"
    sips -c "$h" "$w" --cropOffset "$y" "$x" "$work" --out "$work" >/dev/null
  fi
  srcw=$(sips -g pixelWidth "$work" | awk '/pixelWidth/{print $2}')
  for target in 480 800 1200; do
    w=$(( target < srcw ? target : srcw ))
    sips -s format jpeg -s formatOptions low --resampleWidth "$w" "$work" --out "$OUT/$id-$target.jpg" >/dev/null
  done
  dims=$(sips -g pixelWidth -g pixelHeight "$OUT/$id-1200.jpg" | awk '/pixel/{printf "%s ", $2}')
  echo "$id: ${dims}($(du -k "$OUT/$id-800.jpg" | cut -f1) kB @800)"
done <<<"$PHOTOS"
