/**
 * Renders the favicons from public/icon.svg into the PNG sizes browsers and
 * search engines ask for, plus a multi-size favicon.ico.
 *
 * Google shows the favicon cropped to a circle in results, so the icon is a
 * full-bleed yellow square with the mark kept inside the circle: no border to
 * be cut through, and nothing left for Google to downscale from a tiny file.
 *
 *   node scripts/make-icons.mjs
 *
 * Re-run it after changing public/icon.svg.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const publicDir = join(dirname(fileURLToPath(import.meta.url)), "..", "public");
const svg = readFileSync(join(publicDir, "icon.svg"));

// Rasterise once at high density so every size is a clean downscale.
const render = (size) =>
  sharp(svg, { density: 1200 }).resize(size, size).png().toBuffer();

const PNGS = { "icon-192.png": 192, "icon-512.png": 512, "apple-touch-icon.png": 180 };
for (const [name, size] of Object.entries(PNGS)) {
  writeFileSync(join(publicDir, name), await render(size));
  console.log("wrote", name);
}

// ICO with embedded PNGs (supported by every current browser and Google).
const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map(render));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((size, i) => {
  const entry = 6 + 16 * i;
  header.writeUInt8(size, entry);
  header.writeUInt8(size, entry + 1);
  header.writeUInt16LE(1, entry + 4);
  header.writeUInt16LE(32, entry + 6);
  header.writeUInt32LE(images[i].length, entry + 8);
  header.writeUInt32LE(offset, entry + 12);
  offset += images[i].length;
});
writeFileSync(join(publicDir, "favicon.ico"), Buffer.concat([header, ...images]));
console.log("wrote favicon.ico");
