import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(root, "public");
const imagesDir = path.join(publicDir, "images");

await mkdir(imagesDir, { recursive: true });

const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="64" fill="#1D3BFF"/>
  <g stroke="#D6FA4F" stroke-width="34" stroke-linecap="round">
    <path d="M256 104V408"/>
    <path d="M124 180 388 332"/>
    <path d="M388 180 124 332"/>
  </g>
</svg>`;

const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#080B10"/>
  <g stroke="#F2F3ED" stroke-opacity="0.08" stroke-width="1">
    <line x1="150" y1="0" x2="150" y2="630"/>
    <line x1="300" y1="0" x2="300" y2="630"/>
    <line x1="450" y1="0" x2="450" y2="630"/>
    <line x1="600" y1="0" x2="600" y2="630"/>
    <line x1="750" y1="0" x2="750" y2="630"/>
    <line x1="900" y1="0" x2="900" y2="630"/>
    <line x1="1050" y1="0" x2="1050" y2="630"/>
    <line x1="0" y1="157" x2="1200" y2="157"/>
    <line x1="0" y1="315" x2="1200" y2="315"/>
    <line x1="0" y1="472" x2="1200" y2="472"/>
  </g>
  <rect x="790" y="0" width="410" height="630" fill="#1D3BFF"/>
  <rect x="790" y="0" width="16" height="630" fill="#D6FA4F"/>
  <g stroke="#D6FA4F" stroke-width="17" stroke-linecap="round">
    <path d="M115 100V190"/>
    <path d="M68 127 162 163"/>
    <path d="M162 127 68 163"/>
  </g>
  <text x="190" y="118" font-family="Consolas, monospace" font-size="14" letter-spacing="4" fill="#9AA2A8">ELIAS CAELUM / PORTFOLIO 2026</text>
  <text x="58" y="275" font-family="Arial, sans-serif" font-weight="bold" font-size="44" letter-spacing="0" fill="#F2F3ED">Design engineer</text>
  <text x="58" y="337" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="54" fill="#D6FA4F">with a pulse.</text>
  <text x="64" y="407" font-family="Arial, sans-serif" font-size="20" fill="#C9CFC7">Considered digital products, brands and</text>
  <text x="64" y="437" font-family="Arial, sans-serif" font-size="20" fill="#C9CFC7">interfaces — from first sketch to</text>
  <text x="64" y="467" font-family="Arial, sans-serif" font-size="20" fill="#C9CFC7">production code.</text>
  <line x1="64" y1="505" x2="230" y2="505" stroke="#F2F3ED" stroke-opacity="0.25"/>
  <text x="64" y="548" font-family="Consolas, monospace" font-size="11" letter-spacing="2" fill="#9AA2A8">LISBON, PORTUGAL</text>
  <text x="64" y="572" font-family="Consolas, monospace" font-size="11" letter-spacing="2" fill="#9AA2A8">PRODUCT / BRAND / WEB</text>
  <text x="64" y="596" font-family="Consolas, monospace" font-size="11" letter-spacing="2" fill="#9AA2A8">ELIASCAELUM.COM</text>
</svg>`;

const portrait = await sharp(path.join(imagesDir, "portrait.jpg"))
  .resize(320, 420, { fit: "cover", position: "top" })
  .modulate({ saturation: 0.85 })
  .png()
  .toBuffer();

const ogBase = await sharp(Buffer.from(ogSvg)).png().toBuffer();
await sharp(ogBase)
  .composite([{ input: portrait, left: 834, top: 105 }])
  .png({ quality: 92 })
  .toFile(path.join(imagesDir, "og.png"));

await writeFile(path.join(publicDir, "icon.svg"), iconSvg);

const iconBuffer = Buffer.from(iconSvg);
await sharp(iconBuffer).resize(512, 512).png().toFile(path.join(publicDir, "icon-512.png"));
await sharp(iconBuffer).resize(192, 192).png().toFile(path.join(publicDir, "icon-192.png"));
await sharp(iconBuffer).resize(180, 180).png().toFile(path.join(publicDir, "apple-icon.png"));

const faviconPng = await sharp(iconBuffer).resize(32, 32).png().toBuffer();
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);
const directory = Buffer.alloc(16);
directory.writeUInt8(32, 0);
directory.writeUInt8(32, 1);
directory.writeUInt8(0, 2);
directory.writeUInt8(0, 3);
directory.writeUInt16LE(1, 4);
directory.writeUInt16LE(32, 6);
directory.writeUInt32LE(faviconPng.length, 8);
directory.writeUInt32LE(22, 12);
await writeFile(
  path.join(publicDir, "favicon.ico"),
  Buffer.concat([header, directory, faviconPng]),
);

console.log("Assets generated: new OG, icon set, apple icon and favicon.");
