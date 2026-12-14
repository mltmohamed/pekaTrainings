/**
 * Prévisualise le build statique comme le ferait Nginx sur le VPS :
 * fichier exact → dossier/index.html → page 404 de la langue (statut 404).
 * Usage : npm run build && npm run preview   (port : PORT=4173 par défaut)
 */
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import path from "node:path";

const ROOT = path.resolve("build/client");
const PORT = Number(process.env.PORT) || 4173;
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
  ".webmanifest": "application/manifest+json",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
  ".avif": "image/avif",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".data": "text/x-script",
};

async function resolveFile(urlPath) {
  const safePath = path.normalize(decodeURIComponent(urlPath)).replace(/^(\.\.[/\\])+/, "");
  for (const candidate of [safePath, path.join(safePath, "index.html")]) {
    const file = path.join(ROOT, candidate);
    if (!file.startsWith(ROOT)) continue;
    const info = await stat(file).catch(() => null);
    if (info?.isFile()) return file;
  }
  return null;
}

createServer(async (request, response) => {
  const { pathname } = new URL(request.url ?? "/", "http://localhost");
  const file = await resolveFile(pathname);
  const notFoundPage = pathname.startsWith("/en/") ? "en/404/index.html" : "404/index.html";
  const target = file ?? path.join(ROOT, notFoundPage);
  response.writeHead(file ? 200 : 404, {
    "Content-Type": TYPES[path.extname(target)] ?? "application/octet-stream",
  });
  createReadStream(target).pipe(response);
}).listen(PORT, () => console.log(`Prévisualisation : http://localhost:${PORT}`));
