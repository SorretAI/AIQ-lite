import { createHash, randomBytes } from "node:crypto";
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { UsageError, runCli } from "./lib/axi.mjs";

export function wranglerPath() {
  return fileURLToPath(new URL("../node_modules/.bin/wrangler", import.meta.url));
}

export function makeKey() {
  return randomBytes(32).toString("base64url");
}

export function buildSql(hashHex, now) {
  const hash = hashHex.replaceAll("'", "''");
  return (
    `INSERT INTO owner_auth (id, key_hash, created_at) VALUES (1, '${hash}', ${now}) ` +
    "ON CONFLICT(id) DO UPDATE SET key_hash = excluded.key_hash, created_at = excluded.created_at;\n" +
    "DELETE FROM sessions WHERE kind = 'owner';"
  );
}

const help = `Usage: npm run owner-key -- --local
       npm run owner-key -- --remote

Makes a new owner sign-in key, stores only its SHA-256 hash and prints the key once.

Options:
  --local      Use the local D1 database.
  --remote     Use the remote D1 database.
  --help       Show this help and exit 0.
  --version    Show mytake and its version and exit 0.

Exit codes:
  0  Success.
  1  Failure, including wrangler errors.
  2  Wrong usage.

Time limit: 60 seconds.`;

function runWrangler(mode, sql) {
  const flag = mode === "local" ? "--local" : "--remote";
  const bin = wranglerPath();
  if (!existsSync(bin)) {
    throw new Error("wrangler is not installed; run npm ci");
  }
  const result = spawnSync(bin, ["d1", "execute", "DB", flag, "--command", sql], {
    encoding: "utf8",
    timeout: 60000,
    maxBuffer: 10 * 1024 * 1024
  });
  if (result.stderr) process.stderr.write(result.stderr);
  if (result.stdout) process.stderr.write(result.stdout);
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`wrangler exited ${result.status ?? "without status"}`);
}

async function main({ values }) {
  if (!values.local && !values.remote) {
    return {
      command: "owner-key",
      description: "Makes a new owner sign-in key, stores only its hash and prints the key once.",
      usage: "npm run owner-key -- --local"
    };
  }
  if (values.local && values.remote) {
    throw new UsageError("choose one of --local or --remote");
  }
  const mode = values.local ? "local" : "remote";
  const key = makeKey();
  const hash = createHash("sha256").update(key).digest("hex");
  const sql = buildSql(hash, Math.floor(Date.now() / 1000));
  runWrangler(mode, sql);
  process.stdout.write(`${key}\n`);
}

runCli(
  {
    url: import.meta.url,
    name: "owner-key",
    help,
    options: {
      local: { type: "boolean" },
      remote: { type: "boolean" }
    },
    maxArgs: 0,
    timeoutMs: 60000
  },
  main
);
