import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";

const root = new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const workDir = `${root}public/images/work`;
const journalDir = `${root}public/images/journal`;
await mkdir(workDir, { recursive: true });
await mkdir(journalDir, { recursive: true });

const workImages = [
  ["meridian-cover", "1512917774080-9991f1c4c750"],
  ["meridian-2", "1497366754035-f200968a6e72"],
  ["meridian-3", "1600585154340-be6161a56a0c"],
  ["terra-cover", "1470770841072-f978cf4d019e"],
  ["terra-2", "1464822759023-fed622ff2c3b"],
  ["terra-3", "1441974231531-c6227db76b6e"],
  ["motive-cover", "1449824913935-59a10b8d2000"],
  ["motive-2", "1503376780353-7e6692767b70"],
  ["motive-3", "1449965408869-eaa3f722e40d"],
  ["forma-cover", "1518005020951-eccb494ad742"],
  ["forma-2", "1486406146926-c627a92ad1ab"],
  ["forma-3", "1513694203232-719a280e022f"],
  ["aster-cover", "1544367567-0f2fcb009e0b"],
  ["aster-2", "1490750967868-88aa4486c946"],
  ["aster-3", "1515377905703-c4788e51af15"],
  ["nocturne-cover", "1483412033650-1015ddeb83d1"],
  ["nocturne-2", "1493225457124-a3eb161ffa5f"],
  ["nocturne-3", "1511379938547-c1f69419868d"],
];

const journalImages = [
  ["quiet-interfaces", "1487958449943-2429e8be8625"],
  ["design-engineering", "1461749280684-dccba630e2f6"],
  ["motion-with-manners", "1500530855697-b586d89ba3ee"],
  ["typography-system", "1519682337058-a94d519337bc"],
  ["design-systems-users", "1497366811353-6870744d04b2"],
  ["portfolio-as-product", "1516321318423-f06f85e504b3"],
];

async function download(name, id, dir, width) {
  const url = `https://images.unsplash.com/photo-${id}?fm=jpg&fit=max&w=${width}&q=88`;
  const response = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0 (design portfolio asset fetch)" },
  });
  if (!response.ok) throw new Error(`${name}: HTTP ${response.status}`);
  const input = Buffer.from(await response.arrayBuffer());
  const output = `${dir}/${name}.webp`;
  const info = await sharp(input)
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 82, effort: 5 })
    .toFile(output);
  console.log(`${name}.webp`, `${Math.round(info.size / 1024)}KB`, `${info.width}x${info.height}`);
}

for (const [name, id] of workImages) {
  await download(name, id, workDir, name.endsWith("cover") ? 1800 : 1500);
}
for (const [name, id] of journalImages) {
  await download(name, id, journalDir, 1500);
}

const credits = [
  "# Image credits",
  "",
  "The photography in this demo is downloaded from Unsplash and used under the [Unsplash License](https://unsplash.com/license). The images are placeholders for the fictional case studies and journal; replace them with photographs of your real work where possible.",
  "",
  "## Case studies",
  "",
  ...workImages.map(([name, id]) => `- \`work/${name}.webp\` — https://unsplash.com/photos/${id}`),
  "",
  "## Journal",
  "",
  ...journalImages.map(([name, id]) => `- \`journal/${name}.webp\` — https://unsplash.com/photos/${id}`),
  "",
  "Portrait: generated for the fictional persona in this demo.",
  "",
];
await writeFile(`${root}public/images/CREDITS.md`, credits.join("\n"));
console.log("Credits written.");
