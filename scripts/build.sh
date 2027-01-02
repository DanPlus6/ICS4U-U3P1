#!/usr/bin/env bash
set -euo pipefail

rm -rf "./dist"

for f in './scripts/*.ts'; do
    bun $f
done

bunx tsc
