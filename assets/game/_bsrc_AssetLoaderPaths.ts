// generate asset loader paths
import fs from 'fs';
import path from 'path';

const files = fs.readdirSync(
        'assets/game/',
        { recursive: !!1, withFileTypes: !!1 }
)
        .filter((e) => e.isFile())
        .map((e) => path.join(e.parentPath, e.name));

console.log(files)
