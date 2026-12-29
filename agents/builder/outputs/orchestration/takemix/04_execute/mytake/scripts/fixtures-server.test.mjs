import { test } from "node:test";
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { createServer } from "node:net";
import http from "node:http";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("./fixtures-server.mjs", import.meta.url));
const host = "127.0.0.1";
const port = 8788;

function get(path) {
  return new Promise((resolve, reject) => {
    const req = http.get({ host, port, path }, (res) => {
      let body = "";
      res.setEncoding("utf8");
      res.on("data", (chunk) => (body += chunk));
      res.on("end", () => resolve({ status: res.statusCode, body }));
    });
    req.on("error", reject);
  });
}

async function startServer() {
  const child = spawn(process.execPath, [script], { stdio: ["ignore", "pipe", "pipe"] });
  let out = "";
  let err = "";
  child.stdout.setEncoding("utf8");
  child.stderr.setEncoding("utf8");
  child.stderr.on("data", (chunk) => (err += chunk));
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      child.kill();
      reject(new Error(`server did not listen: ${out}${err}`));
    }, 5000);
    child.stdout.on("data", (chunk) => {
      out += chunk;
      if (out.includes("listening:")) {
        clearTimeout(timer);
        resolve();
      }
    });
    child.once("exit", (code) => {
      clearTimeout(timer);
      reject(new Error(`server exited ${code}: ${out}${err}`));
    });
  });
  return child;
}

function stopServer(child) {
  return new Promise((resolve) => {
    if (child.exitCode !== null) return resolve();
    child.once("exit", () => resolve());
    child.kill();
  });
}

test("S01-T14 fixtures server --help and --version exit 0 and start no server", () => {
  const help = spawnSync(process.execPath, [script, "--help"], { encoding: "utf8", timeout: 5000 });
  assert.equal(help.status, 0);
  assert.match(help.stdout, /Usage:/);
  assert.doesNotMatch(help.stdout, /listening:/);
  const ver = spawnSync(process.execPath, [script, "--version"], { encoding: "utf8", timeout: 5000 });
  assert.equal(ver.status, 0);
  assert.match(ver.stdout, /^mytake 0\.1\.0$/m);
  assert.doesNotMatch(ver.stdout, /listening:/);
});

test("S01-T15 fixtures server refuses unknown and extra arguments with exit 2", () => {
  const unknown = spawnSync(process.execPath, [script, "--bogus"], { encoding: "utf8", timeout: 5000 });
  assert.equal(unknown.status, 2);
  assert.match(unknown.stdout, /--bogus/);
  const extra = spawnSync(process.execPath, [script, "extra"], { encoding: "utf8", timeout: 5000 });
  assert.equal(extra.status, 2);
  assert.match(extra.stdout, /extra/);
});

test("S01-T16 fixtures server exits 1 when port 8788 is busy and prints no listening line", async () => {
  let holder = null;
  try {
    holder = await new Promise((resolve) => {
      const server = createServer();
      server.once("error", () => resolve(null));
      server.listen(port, host, () => resolve(server));
    });
    const result = await new Promise((resolve) => {
      const child = spawn(process.execPath, [script], { stdio: ["ignore", "pipe", "pipe"] });
      let out = "";
      child.stdout.setEncoding("utf8");
      child.stdout.on("data", (chunk) => (out += chunk));
      child.once("exit", (code) => resolve({ code, out }));
    });
    assert.equal(result.code, 1);
    assert.doesNotMatch(result.out, /listening:/);
  } finally {
    if (holder) await new Promise((resolve) => holder.close(resolve));
  }
});

test("S01-T17 fixtures server answers bad target with 404 and keeps serving", async () => {
  const child = await startServer();
  try {
    const bad = await get("//[");
    assert.equal(bad.status, 404);
    const page = await get("/article.html");
    assert.equal(page.status, 200);
    assert.match(page.body, /Library may open/);
  } finally {
    await stopServer(child);
  }
});
