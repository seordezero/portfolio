// Smaller copies of every site image, so pages load the size they show and not the original.
// public/<path>.jpg -> public/sized/<width>/<path>.webp, at 640 px (grid thumbnails) and 1400 px (project pages).
// The lightbox opens the 2000 px copy, never the multi-MB original. Only missing or outdated copies are made, so a second run is quick.
import sharp from "sharp";
import { readdirSync, statSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";

const roots = ["public/alternative/projects", "public/alternative/feral", "public/images"];
const widths = [640, 1400, 2000];
const files = [];
const walk = (d) => {
  if (!existsSync(d)) return;
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(jpe?g|png|webp)$/i.test(f)) files.push(p);
  }
};
roots.forEach(walk);

let made = 0;
await Promise.all(files.map(async (src) => {
  const rel = src.slice("public".length + 1).replace(/\.\w+$/, ".webp");
  for (const w of widths) {
    const out = join("public", "sized", String(w), rel);
    if (existsSync(out) && statSync(out).mtimeMs >= statSync(src).mtimeMs) continue;
    mkdirSync(dirname(out), { recursive: true });
    await sharp(src).rotate().resize({ width: w, height: w, fit: "inside", withoutEnlargement: true }).webp({ quality: 78 }).toFile(out);
    made++;
  }
}));
console.log(`sizes: ${files.length} images, ${made} copies made`);
