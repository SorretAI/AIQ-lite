import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { buildSql, makeKey, wranglerPath } from "./owner-key.mjs";

const script = fileURLToPath(new URL("./owner-key.mjs", import.meta.url));

test("S01-T8 buildSql contains the hash and never the key", () => {
  const key = makeKey();
  assert.match(key, /^[A-Za-z0-9_-]{43}$/);
  const hash = createHash("sha256").update(key).digest("hex");
  const sql = buildSql(hash, 1700000000);
  assert.match(sql, /owner_auth/);
  assert.match(sql, /sessions/);
  assert.ok(sql.includes(hash));
  assert.ok(!sql.includes(key));
  assert.ok(!sql.includes(key.slice(0, 8)));
});

test("S01-T11 owner-key --help and --version exit 0 and bad args exit 2 without wrangler", () => {
  const env = { ...process.env, PATH: "" };
  const help = spawnSync(process.execPath, [script, "--help"], { encoding: "utf8", env, timeout: 5000 });
  assert.equal(help.status, 0);
  assert.match(help.stdout, /Usage:/);
  const version = spawnSync(process.execPath, [script, "--version"], { encoding: "utf8", env, timeout: 5000 });
  assert.equal(version.status, 0);
  assert.match(version.stdout, /^mytake 0\.1\.0$/m);
  const bogus = spawnSync(process.execPath, [script, "--bogus"], { encoding: "utf8", env, timeout: 5000 });
  assert.equal(bogus.status, 2);
  assert.match(bogus.stdout, /--bogus/);
  const localBogus = spawnSync(process.execPath, [script, "--local", "--bogus"], { encoding: "utf8", env, timeout: 5000 });
  assert.equal(localBogus.status, 2);
  assert.match(localBogus.stdout, /--bogus/);
});

test("S02-T9 wranglerPath uses the app's installed wrangler and the script never calls npx", () => {
  assert.match(wranglerPath(), /node_modules[/\\]\.bin[/\\]wrangler$/);
  const source = readFileSync(script, "utf8");
  assert.doesNotMatch(source, /\bnpx\b/);
});
