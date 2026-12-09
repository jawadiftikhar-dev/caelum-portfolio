import sharp from "sharp";
import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const widths = [480, 800, 1200, 1600];
const dirs = [
  path.join(root, "public", "images", "work"),
  path.join(root, "public", "images", "journal"),
];

for (const dir of dirs) {
  const files = await readdir(dir);
  for (const file of files.filter((name) => name.endsWith(".webp"))) {
    if (/-(480|800|1200|1600)\.webp$/.test(file)) continue;
    const input = path.join(dir, file);
    const base = file.replace(/\.webp$/, "");
    for (const width of widths) {
      const output = path.join(dir, `${base}-${width}.webp`);
      try {
        const inputStat = await stat(input);
        const outputStat = await stat(output).catch(() => null);
        if (outputStat && outputStat.mtimeMs > inputStat.mtimeMs) continue;
      } catch {
        // generate if the output does not exist
      }
      const info = await sharp(input)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 78, effort: 4 })
        .toFile(output);
      console.log(`${base}-${width}.webp`, `${Math.round(info.size / 1024)}KB`);
    }
  }
}

const portrait = path.join(root, "public", "images", "portrait.jpg");
for (const width of [400, 800, 1200]) {
  const output = path.join(root, "public", "images", `portrait-${width}.webp`);
  const info = await sharp(portrait)
    .resize({ width })
    .modulate({ saturation: 0.78, brightness: 1.02 })
    .webp({ quality: 80, effort: 4 })
    .toFile(output);
  console.log(`portrait-${width}.webp`, `${Math.round(info.size / 1024)}KB`);
}

console.log("Responsive image variants generated.");
