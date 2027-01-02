#!/usr/bin/env bash
set -euo pipefail

resFile='./filesContents.txt'
: > "$resFile"

find . \
    \( \
        -path './.git' -o \
        -path './node_modules' -o \
        -path './.next' -o \
        -path './dist' -o \
        -path './build' -o \
        -path './assets' \
    \) -prune -o \
    -type f \
    ! -path './bun.lock' \
    ! -path './package.json' \
    ! -path './tsconfig.json' \
    ! -path './tmp.sh' \
    ! -path "$resFile" \
    -print0 |
xargs -0 sh -c '
    for f do
        printf "\n########## %s ##########\n\`\`\`\n" "$f"
        cat -- "$f"
        printf "\n\`\`\`\n\n"
    done
' _ >> "$resFile"
