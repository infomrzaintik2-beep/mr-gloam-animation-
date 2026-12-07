#!/bin/sh
# Usage: ./render.sh <CompositionId> <out.mp4>   (run from repo root)
set -e
cd "$(dirname "$0")/studio"
[ -d node_modules ] || npm install
CHROME=$(ls /opt/pw-browsers/chromium_headless_shell-*/*/chrome-headless-shell | head -1)
npx remotion render src/index.ts "$1" "$2" --concurrency=1 --browser-executable="$CHROME" --chrome-mode=headless-shell
