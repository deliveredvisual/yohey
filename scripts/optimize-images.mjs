// Resize original camera files into web-ready masters for src/assets/photos.
// Usage: node scripts/optimize-images.mjs <input-dir> [output-dir]
// Originals stay out of git. Astro then makes AVIF/WebP sizes at build time.
import { readdir, mkdir } from 'node:fs/promises';
import { join, parse } from 'node:path';
import sharp from 'sharp';

const [input, output = 'src/assets/photos'] = process.argv.slice(2);
if (!input) {
  console.error('Usage: node scripts/optimize-images.mjs <input-dir> [output-dir]');
  process.exit(1);
}
await mkdir(output, { recursive: true });

for (const file of await readdir(input)) {
  if (!/\.(jpe?g|png|tiff?|webp)$/i.test(file)) continue;
  const out = join(output, `${parse(file).name.toLowerCase()}.jpg`);
  const info = await sharp(join(input, file))
    .rotate() // apply EXIF orientation, then metadata (incl. GPS) is dropped
    .resize({ width: 2560, height: 2560, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true, progressive: true })
    .toFile(out);
  console.log(`${out}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`);
}
