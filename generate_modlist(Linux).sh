#!/usr/bin/env bash
set -euo pipefail

DIR="$(cd "$(dirname "$0")" && pwd)"
MODS_DIR="$DIR/mods"

if [[ ! -d "$MODS_DIR" ]]; then
  echo "ERROR: Could not find 'mods' folder next to this script ($MODS_DIR)." >&2
  exit 1
fi

OUT="$DIR/modlist.txt"
find "$MODS_DIR" -maxdepth 1 -type f -iname '*.jar' | sed 's|.*/||' | LC_ALL=C sort -f > "$OUT"
COUNT=$(wc -l < "$OUT" | tr -d ' ')
echo "Wrote $COUNT mods to $OUT"