// ===================================
// find assets and generate manifest for asset loader
// ===================================

import fs from 'fs';
import path from 'path';

// find assets
const assetDir = 'assets/game/';

const filePaths: string[] = fs.readdirSync(
        assetDir,
        { recursive: true, withFileTypes: true }
).flatMap(
        (e) => (e.isFile() && path.extname(e.name).toLowerCase() != '.ts')
                ? path.join(e.parentPath, e.name)
                : []
);


// write manifest
const file = 'src/graphics/ASSET_PATHS.ts';

const header = `/** Paths to all game assets for asset pre-loading */
export const ASSET_PATHS: readonly string[] = [\n`;

const footer = "];";

fs.writeFileSync(file, header);
for (const f of filePaths) {
        fs.appendFileSync(
                file,
                `    "${f}",\n`
        );
}
fs.appendFileSync(file, footer);
