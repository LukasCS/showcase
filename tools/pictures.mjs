// Makes the pictures of the site: every PNG in content/shots becomes four WebP files in public/shots, and
// content/shots.json gets the size of each original, so pages can reserve the space before a picture loads.
// Runs before every build (npm run pictures).
import { mkdir, readdir, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const WIDTHS = [240, 480, 960, 1280]; // the same list as lib/shot-loader.ts and next.config.ts
const from = path.resolve('content/shots');
const to = path.resolve('public/shots');

await rm(to, { recursive: true, force: true });
await mkdir(to, { recursive: true });

const sizes = {};
let bytesIn = 0;
let bytesOut = 0;
for (const file of (await readdir(from)).filter((name) => name.endsWith('.png')).sort()) {
  const name = path.basename(file, '.png');
  const picture = sharp(path.join(from, file));
  const { width, height } = await picture.metadata();
  sizes[name] = { width, height };
  bytesIn += (await stat(path.join(from, file))).size;
  for (const target of WIDTHS) {
    const made = await picture.clone().resize({ width: target, withoutEnlargement: true }).webp({ quality: 82 }).toFile(path.join(to, `${name}-${target}.webp`));
    bytesOut += made.size;
  }
}
await writeFile('content/shots.json', `${JSON.stringify(sizes, null, 2)}\n`);
console.log(`${Object.keys(sizes).length} pictures in ${WIDTHS.length} widths: ${(bytesIn / 1024).toFixed(0)} KB of PNG became ${(bytesOut / 1024).toFixed(0)} KB of WebP.`);
