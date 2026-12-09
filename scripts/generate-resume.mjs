import { spawn, spawnSync } from "node:child_process";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  statSync,
} from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PDFDocument } from "pdf-lib";
import { startStaticServer } from "./lib/static-server.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "/caelum-portfolio").replace(
  /\/$/,
  "",
);
const outRoot = path.join(root, "out");
const pdfPath = path.join(
  root,
  "public",
  "resume",
  "elias-caelum-resume.pdf",
);

const browserCandidates = [
  process.env.CHROME_PATH,
  process.env.EDGE_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/usr/bin/google-chrome",
  "/usr/bin/google-chrome-stable",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "/usr/bin/microsoft-edge",
].filter(Boolean);

const browser = browserCandidates.find((candidate) => existsSync(candidate));
if (!browser) {
  throw new Error(
    "No Chrome or Edge installation found. Set CHROME_PATH or EDGE_PATH.",
  );
}

console.log("Building a fresh static export of the résumé…");
const build = spawnSync(
  process.execPath,
  [path.join(root, "scripts", "build-static.mjs")],
  {
    cwd: root,
    env: process.env,
    stdio: "inherit",
  },
);
if (build.status !== 0) {
  throw new Error("The static export failed; the résumé PDF was not updated.");
}

const tempDir = mkdtempSync(path.join(os.tmpdir(), "caelum-resume-"));
const profileDir = path.join(tempDir, "profile");
const tempPdf = path.join(tempDir, "elias-caelum-resume.pdf");
mkdirSync(profileDir, { recursive: true });

const app = await startStaticServer({
  root: outRoot,
  basePath,
  port: 0,
});

try {
  console.log(`Printing ${app.url}resume/ …`);
  const child = spawn(
    browser,
    [
      "--headless=new",
      "--disable-gpu",
      "--disable-dev-shm-usage",
      "--no-sandbox",
      "--hide-scrollbars",
      "--no-first-run",
      "--no-default-browser-check",
      "--no-pdf-header-footer",
      "--print-to-pdf-no-header",
      "--run-all-compositor-stages-before-draw",
      "--virtual-time-budget=5000",
      `--user-data-dir=${profileDir}`,
      `--print-to-pdf=${tempPdf}`,
      `${app.url}resume/`,
    ],
    { stdio: "ignore" },
  );

  let browserError;
  child.on("error", (error) => {
    browserError = error;
  });

  const startedAt = Date.now();
  let lastSize = 0;
  let stableSince = 0;

  // The HTTP server lives in this process, so keep the event loop free while
  // Chrome renders and prints the page.
  while (Date.now() - startedAt < 120_000) {
    if (browserError) throw browserError;

    if (existsSync(tempPdf)) {
      const size = statSync(tempPdf).size;
      if (size > 1_000 && size === lastSize) {
        stableSince ||= Date.now();
        if (Date.now() - stableSince > 400) break;
      } else {
        lastSize = size;
        stableSince = 0;
      }
    }

    if (child.exitCode !== null && browserError) break;
    await new Promise((resolve) => setTimeout(resolve, 200));
  }

  if (!existsSync(tempPdf)) {
    throw new Error("The browser did not produce a PDF.");
  }

  const exitDeadline = Date.now() + 5_000;
  while (child.exitCode === null && Date.now() < exitDeadline) {
    await new Promise((resolve) => setTimeout(resolve, 100));
  }

  if (child.exitCode === null) {
    if (process.platform === "win32") {
      spawnSync("taskkill", ["/PID", String(child.pid), "/T", "/F"], {
        stdio: "ignore",
      });
    } else {
      child.kill("SIGKILL");
    }
  }

  const bytes = readFileSync(tempPdf);
  const pdf = await PDFDocument.load(bytes);
  const page = pdf.getPage(0);
  const { width, height } = page.getSize();

  if (pdf.getPageCount() !== 1) {
    throw new Error(
      `Expected one A4 page, received ${pdf.getPageCount()}. Check the print CSS.`,
    );
  }

  if (Math.abs(width - 595.28) > 1 || Math.abs(height - 841.89) > 1) {
    throw new Error(
      `Expected A4 dimensions, received ${width.toFixed(2)} × ${height.toFixed(2)} pt.`,
    );
  }

  copyFileSync(tempPdf, pdfPath);
  const deployedPdf = path.join(outRoot, "resume", "elias-caelum-resume.pdf");
  if (existsSync(path.dirname(deployedPdf))) {
    copyFileSync(tempPdf, deployedPdf);
  }

  console.log(
    `Résumé PDF updated: 1 A4 page, ${(bytes.length / 1024).toFixed(1)} KB`,
  );
} finally {
  await app.close();
  rmSync(tempDir, { recursive: true, force: true });
}
