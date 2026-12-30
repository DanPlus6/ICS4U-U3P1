#!/usr/bin/env bash
set -euo pipefail

# please add an entry everytime you make a new build script (make sure order is correct)
# thank you
# :blobcatcozy:
paths=(
    "./assets/game/_bsrc_AssetLoaderPaths.ts"
)

for f in $paths; do
    bun $f
done

bunx tsc
