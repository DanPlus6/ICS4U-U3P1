#!/usr/bin/env bash
set -euo pipefail

# please add an entry everytime you make a new build script (make sure order is correct)
# thank you
# :blobcatcozy:
scriptPaths=(
    "./assets/game/_bsrc_AssetLoaderPaths.ts"
)

rm -rf "./dist"

for f in $scriptPaths; do
    bun $f
done

bunx tsc
