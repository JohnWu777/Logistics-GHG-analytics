#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
export DYLD_LIBRARY_PATH="$PWD/.venv/lib/python3.12/site-packages/sklearn/.dylibs"
export OMP_NUM_THREADS=1
exec .venv/bin/python -B -m tests.replay
