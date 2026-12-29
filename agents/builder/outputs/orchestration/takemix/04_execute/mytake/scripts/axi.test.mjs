import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
const axiUrl = new URL("./lib/axi.mjs", import.meta.url);

test("S01-T12 toon gives exact text for object, table, list and empty list", async () => {
  const { toon } = await import(axiUrl);
  assert.equal(toon({ name: "mytake", count: 2 }), "name: mytake\ncount: 2");
  assert.equal(
    toon({ items: [{ id: 1, label: "a" }, { id: 2, label: "b,c" }] }),
    'items[2]{id,label}:\n  1,a\n  2,"b,c"'
  );
  assert.equal(toon({ items: [] }), "items[0]:");
  assert.equal(toon({ tags: ["a", "b,c"] }), 'tags[2]: a,"b,c"');
});

test("S01-T12 toon quotes reserved and unsafe strings and throws on nested objects", async () => {
  const { toon } = await import(axiUrl);
  assert.equal(toon({ s: "42" }), 's: "42"');
  assert.equal(toon({ s: "" }), 's: ""');
  assert.equal(toon({ s: " a " }), 's: " a "');
  assert.equal(toon({ s: "-x" }), 's: "-x"');
  assert.equal(toon({ s: "true" }), 's: "true"');
  assert.equal(toon({ s: "a:b" }), 's: "a:b"');
  assert.equal(toon({ s: 'a"b' }), 's: "a\\"b"');
  assert.equal(toon({ s: "a\\b" }), 's: "a\\\\b"');
  assert.equal(toon({ s: "a\nb" }), 's: "a\\nb"');
  assert.equal(toon({ s: "[x]" }), 's: "[x]"');
  assert.throws(() => toon({ a: { b: 1 } }));
});

test("S01-T13 command exits 1 with error: when main throws", () => {
  const dir = mkdtempSync(join(tmpdir(), "mytake-axi-"));
  try {
    const file = join(dir, "throws.mjs");
    writeFileSync(
      file,
      `import { runCli } from ${JSON.stringify(axiUrl.href)};
runCli({ url: import.meta.url, name: "throws", help: "Usage: throws", options: {}, maxArgs: 0, timeoutMs: 1000 }, () => {
  throw new Error("boom");
});
`
    );
    const result = spawnSync(process.execPath, [file], { encoding: "utf8" });
    assert.equal(result.status, 1);
    assert.match(result.stdout, /^error: /m);
    assert.match(result.stdout, /^help: /m);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("S01-T13 command exits 1 when time limit passes", () => {
  const dir = mkdtempSync(join(tmpdir(), "mytake-axi-"));
  try {
    const file = join(dir, "slow.mjs");
    writeFileSync(
      file,
      `import { runCli } from ${JSON.stringify(axiUrl.href)};
runCli({ url: import.meta.url, name: "slow", help: "Usage: slow", options: {}, maxArgs: 0, timeoutMs: 50 }, () => new Promise(() => {}));
`
    );
    const result = spawnSync(process.execPath, [file], { encoding: "utf8", timeout: 3000 });
    assert.equal(result.status, 1);
    assert.match(result.stdout, /time|limit/i);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
