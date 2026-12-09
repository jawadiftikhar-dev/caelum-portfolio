import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";
import { gzipSync } from "node:zlib";

const types = {
  ".avif": "image/avif",
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".pdf": "application/pdf",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webmanifest": "application/manifest+json",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
};

function resolveFile(root, basePath, urlPath) {
  const relative = basePath ? urlPath.slice(basePath.length) : urlPath;
  let candidate = path.join(root, relative);
  if (!candidate.startsWith(root)) return null;

  if (existsSync(candidate) && statSync(candidate).isDirectory()) {
    candidate = path.join(candidate, "index.html");
  } else if (!existsSync(candidate) && existsSync(`${candidate}.html`)) {
    candidate = `${candidate}.html`;
  } else if (!existsSync(candidate) && !path.extname(candidate)) {
    candidate = path.join(candidate, "index.html");
  }

  return existsSync(candidate) && statSync(candidate).isFile() ? candidate : null;
}

/**
 * Tiny static host for `out/`. It emulates the GitHub Pages project path so
 * local previews and the PDF generator see exactly the deployed URL shape.
 */
export function startStaticServer({
  root,
  basePath = "",
  port = 4173,
  host = "127.0.0.1",
}) {
  const prefix = basePath.replace(/\/$/, "");

  const server = createServer((request, response) => {
    const url = new URL(request.url ?? "/", "http://localhost");
    let pathname = decodeURIComponent(url.pathname);

    if (prefix && pathname === "/") {
      response.writeHead(302, { Location: `${prefix}/` });
      response.end();
      return;
    }

    if (prefix && pathname !== prefix && !pathname.startsWith(`${prefix}/`)) {
      response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Not found");
      return;
    }

    if (prefix && pathname === prefix) {
      response.writeHead(302, { Location: `${prefix}/` });
      response.end();
      return;
    }

    if (pathname.endsWith("/")) pathname += "index.html";
    const file = resolveFile(root, prefix, pathname);

    if (!file) {
      const notFound = path.join(root, "404.html");
      if (existsSync(notFound)) {
        response.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
        createReadStream(notFound).pipe(response);
        return;
      }
      response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Not found");
      return;
    }

    const extension = path.extname(file);
    const type = types[extension] ?? "application/octet-stream";
    const compressible =
      /\.(?:html|css|js|json|txt|xml|svg|webmanifest)$/.test(extension) &&
      /gzip/.test(request.headers["accept-encoding"] ?? "");

    if (compressible) {
      const body = gzipSync(readFileSync(file));
      response.writeHead(200, {
        "Content-Type": type,
        "Content-Encoding": "gzip",
        Vary: "Accept-Encoding",
        "Cache-Control": file.includes(`${path.sep}_next${path.sep}`)
          ? "public, max-age=31536000, immutable"
          : "no-cache",
      });
      response.end(body);
      return;
    }

    response.writeHead(200, {
      "Content-Type": type,
      "Cache-Control": file.includes(`${path.sep}_next${path.sep}`)
        ? "public, max-age=31536000, immutable"
        : "no-cache",
    });
    createReadStream(file).pipe(response);
  });

  return new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(port, host, () => {
      const address = server.address();
      const actualPort =
        typeof address === "object" && address ? address.port : port;
      resolve({
        server,
        port: actualPort,
        url: `http://${host}:${actualPort}${prefix}/`,
        close: () =>
          new Promise((closeResolve) => server.close(() => closeResolve())),
      });
    });
  });
}
