import path from "node:path";
import { fileURLToPath } from "node:url";
import { startStaticServer } from "./lib/static-server.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "/caelum-portfolio").replace(
  /\/$/,
  "",
);
const port = Number(process.env.PORT ?? 4173);
const host = "127.0.0.1";

const app = await startStaticServer({
  root: path.join(root, "out"),
  basePath,
  port,
  host,
});

console.log(`Static preview: http://${host}:${app.port}${basePath}/`);
console.log("Press Ctrl+C to stop.");
