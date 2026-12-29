import { createServer } from "node:http";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { runCli } from "./lib/axi.mjs";

const host = "127.0.0.1";
const port = 8788;
const fixturesUrl = new URL("../test/fixtures/", import.meta.url);
const png = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=",
  "base64"
);

const allowedFiles = new Set(
  readdirSync(fixturesUrl).filter((name) => statSync(new URL(name, fixturesUrl)).isFile())
);

function contentTypeFor(name) {
  if (name.endsWith(".html")) return "text/html; charset=utf-8";
  if (name.endsWith(".png")) return "image/png";
  return "application/octet-stream";
}

function send(res, status, contentType, body, method) {
  res.writeHead(status, {
    "Content-Type": contentType,
    "Content-Length": body.length,
    "X-Content-Type-Options": "nosniff"
  });
  res.end(method === "HEAD" ? undefined : body);
}

const help = `Usage: node scripts/fixtures-server.mjs

Serves the test fixtures over HTTP on http://${host}:${port}.
With no options it starts the server and runs until stopped.

Options:
  --help       Show this help and exit 0.
  --version    Show mytake and its version and exit 0.

Exit codes:
  0  Success.
  1  Failure, such as a busy port.
  2  Wrong usage.

Time limit: none while serving.`;

function main() {
  const server = createServer((req, res) => {
    const method = req.method ?? "GET";
    if (method !== "GET" && method !== "HEAD") {
      res.writeHead(405, { Allow: "GET, HEAD", "Content-Type": "text/plain; charset=utf-8" });
      res.end("Method not allowed");
      return;
    }

    let pathname;
    try {
      pathname = new URL(req.url ?? "/", `http://${host}:${port}`).pathname;
    } catch {
      send(res, 404, "text/plain; charset=utf-8", Buffer.from("Not found"), method);
      return;
    }
    const name = pathname.slice(1);

    if (name === "thumb.png") {
      send(res, 200, "image/png", png, method);
      return;
    }

    if (allowedFiles.has(name)) {
      const body = readFileSync(new URL(name, fixturesUrl));
      send(res, 200, contentTypeFor(name), body, method);
      return;
    }

    send(res, 404, "text/plain; charset=utf-8", Buffer.from("Not found"), method);
  });

  return new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(port, host, () => {
      server.removeListener("error", reject);
      console.log(`listening: "http://${host}:${port}"`);
      resolve();
    });
  });
}

runCli(
  {
    url: import.meta.url,
    name: "fixtures-server",
    help,
    options: {},
    maxArgs: 0,
    timeoutMs: null
  },
  main
);
