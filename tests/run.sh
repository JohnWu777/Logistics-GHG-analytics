#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
export PYTHONDONTWRITEBYTECODE=1
py=.venv/bin/python
"$py" -m pip check
"$py" src/catalog.py
"$py" src/prepare.py
"$py" -m tests.validate
sh tests/replay.sh
"$py" src/package.py
"$py" -m tests.integrity
(cd dashboard && node node_modules/typescript/bin/tsc --noEmit && node node_modules/vite/bin/vite.js build)
port=${1:-18741}
"$py" src/serve.py "$port" &
pid=$!
trap 'kill "$pid" 2>/dev/null || true' EXIT
sleep 1
kill -0 "$pid"
"$py" tests/live_check.py "$port"
node tests/browser.cjs "$port"
