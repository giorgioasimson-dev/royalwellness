#!/bin/bash
# Verwerk de foto's van Royal: originelen in assets/photos/<id>.<ext>, webversies in public/photos/.
# Alleen macOS `sips` (geen extra pakketten). Uitvoer: JPEG (kwaliteit "low", visueel gecontroleerd)
# in 480/800/1200 px breed, nooit groter dan het origineel.
#
# Gebruik:
#   scripts/process-photos.sh              # webversies opnieuw maken uit assets/photos/
#   scripts/process-photos.sh <map>        # eerst nieuwe aanleveringen uit <map> naar assets/photos/ kopiëren
set -euo pipefail

SRC="${1:-}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
ORIG="$ROOT/assets/photos"
OUT="$ROOT/public/photos"
mkdir -p "$ORIG" "$OUT"

# id | aangeleverd bestand (in <map>) | bijsnijden: "breedte hoogte x y" in pixels van het origineel, of "-"
# Facebook-posts (snoezel, wimper) worden bijgesneden tot het fotodeel: geen ingebakken tekst of logo.
PHOTOS='slide-1|Royal slide 1.png|-
slide-2|Royal slide 2.png|-
slide-3|Royal3.jpg|-
eigenaresse|Royal Eigenaresse.jpg|-
haar-balayage|Royal hair.jpg|-
haar-krullen|Royal Banner.jpg|-
snoezeluurtje|Royal snoezel uurtje.jpg|1092 1092 806 180
wimperextensions|Royal Wimper extension.jpg|1166 1166 477 424
lash-lift|Royal lash lift.jpg|-
wenkbrauwen|Royal Eye BROWS.jpg|-'

while IFS='|' read -r id file crop; do
  # 1. Nieuwe aanlevering overnemen (een bestaand origineel met dit id wordt vervangen).
  if [ -n "$SRC" ] && [ -f "$SRC/$file" ]; then
    rm -f "$ORIG/$id".*
    cp "$SRC/$file" "$ORIG/$id.${file##*.}"
  fi
  # 2. Origineel zoeken.
  orig=$(ls "$ORIG/$id".* 2>/dev/null | head -1 || true)
  [ -n "$orig" ] || { echo "ontbreekt: $id ($file)"; continue; }

  work="$(mktemp -d)/$id.jpg"
  sips -s format jpeg "$orig" --out "$work" >/dev/null
  if [ "$crop" != "-" ]; then
    read -r w h x y <<<"$crop"
    sips -c "$h" "$w" --cropOffset "$y" "$x" "$work" --out "$work" >/dev/null
  fi
  srcw=$(sips -g pixelWidth "$work" | awk '/pixelWidth/{print $2}')
  rm -f "$OUT/$id"-*.jpg
  for target in 480 800 1200; do
    w=$(( target < srcw ? target : srcw ))
    sips -s format jpeg -s formatOptions low --resampleWidth "$w" "$work" --out "$OUT/$id-$target.jpg" >/dev/null
  done
  dims=$(sips -g pixelWidth -g pixelHeight "$OUT/$id-1200.jpg" | awk '/pixel/{printf "%s ", $2}')
  echo "$id: ${dims}($(du -k "$OUT/$id-800.jpg" | cut -f1) kB @800)"
done <<<"$PHOTOS"
