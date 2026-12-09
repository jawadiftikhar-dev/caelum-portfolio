import { spawnSync } from "node:child_process";
import {
  copyFileSync,
  existsSync,
  readdirSync,
  renameSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const repoSlug =
  process.env.GITHUB_REPOSITORY?.split("/").pop() ?? "caelum-portfolio";
const owner =
  process.env.GITHUB_REPOSITORY_OWNER ?? "jawadiftikhar-dev";
const customDomain = (process.env.CUSTOM_DOMAIN ?? "")
  .trim()
  .replace(/^https?:\/\//, "")
  .replace(/\/$/, "");
const isUserSite =
  repoSlug.toLowerCase() === `${owner.toLowerCase()}.github.io`;
const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH ??
  (customDomain || isUserSite ? "" : `/${repoSlug}`);
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (customDomain ? `https://${customDomain}` : `https://${owner}.github.io`);

const apiDir = path.join(root, "src", "app", "api");
const apiStash = path.join(root, ".static-export-api");
const nextBin = path.join(
  root,
  "node_modules",
  "next",
  "dist",
  "bin",
  "next",
);

// A static export cannot contain POST route handlers. Move the server-only
// API routes aside for the duration of the build, then restore them so the
// normal `next start` workflow keeps working.
if (existsSync(apiStash)) {
  if (existsSync(apiDir)) {
    rmSync(apiStash, { recursive: true, force: true });
  } else {
    renameSync(apiStash, apiDir);
  }
}

let stashed = false;
if (existsSync(apiDir)) {
  renameSync(apiDir, apiStash);
  stashed = true;
}

console.log(`Static export → ${siteUrl}${basePath || "/"}`);

let result;
try {
  result = spawnSync(process.execPath, [nextBin, "build"], {
    cwd: root,
    env: {
      ...process.env,
      NEXT_TELEMETRY_DISABLED: "1",
      STATIC_EXPORT: "true",
      NEXT_PUBLIC_STATIC_EXPORT: "true",
      NEXT_PUBLIC_BASE_PATH: basePath,
      NEXT_PUBLIC_SITE_URL: siteUrl,
    },
    stdio: "inherit",
  });
} finally {
  if (stashed) {
    renameSync(apiStash, apiDir);
  }
}

if (result.status !== 0) {
  process.exit(result.status ?? 1);
}

function collectFiles(directory, prefix = "") {
  const files = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    const relative = prefix ? `${prefix}.${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      files.push(...collectFiles(fullPath, relative));
    } else {
      files.push({ fullPath, relative });
    }
  }
  return files;
}

/**
 * Next 16 on Windows writes segment-cache payloads into nested `__next.*`
 * directories, while the client requests a flat, dot-separated filename.
 * Flattening the payloads makes prefetching work on GitHub Pages and in the
 * local static preview. Linux builds may already be flat, so this is a no-op.
 */
function flattenRscPayloads(directory) {
  let flattened = 0;
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const fullPath = path.join(directory, entry.name);
    if (entry.name.startsWith("__next.")) {
      for (const file of collectFiles(fullPath)) {
        const target = path.join(directory, `${entry.name}.${file.relative}`);
        copyFileSync(file.fullPath, target);
        flattened += 1;
      }
      rmSync(fullPath, { recursive: true, force: true });
    } else {
      flattened += flattenRscPayloads(fullPath);
    }
  }
  return flattened;
}

const flattened = flattenRscPayloads(path.join(root, "out"));
if (flattened > 0) {
  console.log(`Flattened ${flattened} RSC prefetch payloads for static hosting.`);
}

if (customDomain) {
  writeFileSync(path.join(root, "out", "CNAME"), `${customDomain}\n`);
  console.log(`Custom domain: ${customDomain}`);
}

// GitHub Pages runs Jekyll by default, which ignores the `_next` directory.
writeFileSync(path.join(root, "out", ".nojekyll"), "");
console.log(`Static export ready in out/ → ${siteUrl}${basePath || ""}/`);
