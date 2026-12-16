// A tiny static server for playing The Gilded Menagerie locally.
// Node 22, standard library only: `node serve.ts` serves game/ and prints
// the address to open. `--port 9000` picks a different port. It refuses
// any path that climbs out of game/ and does nothing else clever — the
// game is one self-contained page with no network requests of its own.

import { createReadStream, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const gameRoot = resolve(fileURLToPath(new URL("./game", import.meta.url)));

const args = process.argv.slice(2);
const portFlag = args.indexOf("--port");
const requested = portFlag === -1 ? 8080 : Number(args[portFlag + 1]);
const port =
  Number.isInteger(requested) && requested > 0 && requested < 65536 ? requested : 8080;

const MIME: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

const server = createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url ?? "/").split("?")[0]);
  const rel = urlPath === "/" ? "index.html" : urlPath.replace(/^\/+/, "");
  const filePath = normalize(join(gameRoot, rel));
  if (filePath !== gameRoot && !filePath.startsWith(gameRoot + sep)) {
    res.writeHead(403, { "content-type": "text/plain" });
    res.end("outside game/\n");
    return;
  }
  let stat;
  try {
    stat = statSync(filePath);
  } catch {
    res.writeHead(404, { "content-type": "text/plain" });
    res.end("not found: " + rel + "\n");
    return;
  }
  if (!stat.isFile()) {
    res.writeHead(404, { "content-type": "text/plain" });
    res.end("not a file: " + rel + "\n");
    return;
  }
  res.writeHead(200, {
    "content-type": MIME[extname(filePath).toLowerCase()] ?? "application/octet-stream",
    "content-length": stat.size,
    "cache-control": "no-store",
  });
  createReadStream(filePath).pipe(res);
});

server.listen(port, () => {
  console.log("The Gilded Menagerie is open at http://localhost:" + port + "/");
  console.log("Serving " + gameRoot + " — Ctrl+C to close the book.");
});
