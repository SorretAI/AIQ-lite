import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const publicDir = fileURLToPath(new URL("../public/", import.meta.url));

function walk(dir, base = dir, list = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, base, list);
    else list.push(relative(base, full).split(sep).join("/"));
  }
  return list;
}

function readPublic(rel) {
  return readFileSync(join(publicDir, rel), "utf8");
}

function cssBlocks(css) {
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const blocks = [];
  for (const match of clean.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const selectors = match[1]
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean);
    blocks.push({ selectors, body: match[2] });
  }
  return blocks;
}

function pxValue(body, property) {
  const match = body.match(new RegExp(`${property}\\s*:\\s*(\\d+(?:\\.\\d+)?)px`, "i"));
  return match ? Number(match[1]) : null;
}

function blockWithSelector(blocks, selector) {
  return blocks.find((block) => block.selectors.includes(selector));
}

test("S02-T7 style.css gives controls at least 16px text and 44px height, and visible focus", () => {
  const blocks = cssBlocks(readPublic("style.css"));
  for (const selector of ["input", "button", "select", "textarea"]) {
    const block = blockWithSelector(blocks, selector);
    assert.ok(block, `missing rule for ${selector}`);
    assert.ok((pxValue(block.body, "font-size") ?? 0) >= 16, `${selector} text under 16px`);
    assert.ok((pxValue(block.body, "min-height") ?? 0) >= 44, `${selector} height under 44px`);
  }
  const buttonLike = blocks.find((block) =>
    block.selectors.some((selector) => [".button", "a.button", '[role="button"]'].includes(selector))
  );
  assert.ok(buttonLike, "missing button-like link rule");
  assert.ok((pxValue(buttonLike.body, "font-size") ?? 0) >= 16);
  assert.ok((pxValue(buttonLike.body, "min-height") ?? 0) >= 44);

  const focus = blocks.find((block) => block.selectors.some((s) => s.includes(":focus-visible")));
  assert.ok(focus, "missing :focus-visible rule");
  assert.match(focus.body, /outline\s*:\s*(?!none)[^;]+/i);
});

test("S02-T10 manifest has share target, standalone start, and both existing icons", () => {
  const manifest = JSON.parse(readPublic("manifest.webmanifest"));
  assert.equal(manifest.id, "/");
  assert.equal(manifest.name, "MyTake");
  assert.equal(manifest.short_name, "MyTake");
  assert.equal(manifest.start_url, "/");
  assert.equal(manifest.scope, "/");
  assert.equal(manifest.display, "standalone");
  assert.equal(typeof manifest.background_color, "string");
  assert.equal(typeof manifest.theme_color, "string");
  assert.match(manifest.background_color, /^#[0-9a-f]{6}$/i);
  assert.match(manifest.theme_color, /^#[0-9a-f]{6}$/i);
  assert.deepEqual(manifest.share_target, {
    action: "/share",
    method: "POST",
    enctype: "multipart/form-data",
    params: { title: "title", text: "text", url: "url" }
  });

  for (const expected of [
    { src: "/icons/icon-192.png", sizes: "192x192" },
    { src: "/icons/icon-512.png", sizes: "512x512" }
  ]) {
    const icon = (manifest.icons || []).find((entry) => entry.src === expected.src);
    assert.ok(icon, `missing icon ${expected.src}`);
    assert.equal(icon.sizes, expected.sizes);
    assert.equal(icon.type, "image/png");
    const purposes = String(icon.purpose || "").split(/\s+/);
    assert.ok(purposes.includes("any"));
    assert.ok(purposes.includes("maskable"));
    const bytes = readFileSync(join(publicDir, expected.src.slice(1)));
    assert.equal(bytes.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
    const width = bytes.readUInt32BE(16);
    const height = bytes.readUInt32BE(20);
    assert.equal(`${width}x${height}`, expected.sizes);
  }

  const html = readPublic("index.html");
  const links = [...html.matchAll(/<link\b[^>]*>/gi)].map((match) => match[0]);
  assert.ok(
    links.some(
      (tag) => /\brel=["']manifest["']/i.test(tag) && /\bhref=["']\/manifest\.webmanifest["']/i.test(tag)
    ),
    "index.html does not link the manifest"
  );
  assert.ok(links.some((tag) => /\brel=["']icon["']/i.test(tag)), "index.html has no icon link");
  assert.match(html, /<meta\s+name=["']theme-color["'][^>]*content=["']#[0-9a-f]{6}["']/i);
  assert.match(html, /<meta\s+name=["']robots["'][^>]*content=["']noindex["']/i);
  assert.match(readPublic("_headers"), /^\s*X-Robots-Tag:\s*noindex\s*$/im);
});

test("S02-T11 SHELL lists every public file it must and none that are missing", async () => {
  const { SHELL } = await import("../public/sw-route.js");
  assert.ok(Array.isArray(SHELL));
  const expected = new Set();
  for (const rel of walk(publicDir)) {
    if (rel.startsWith("plus/") || rel === "_headers" || rel === "sw.js") continue;
    if (rel === "index.html") expected.add("/");
    else if (rel === "help.html") expected.add("/help");
    else expected.add(`/${rel}`);
  }
  assert.deepEqual([...SHELL].sort(), [...expected].sort());
  assert.ok(!SHELL.includes("/index.html"));
  assert.ok(!SHELL.includes("/help.html"));
  assert.equal(new Set(SHELL).size, SHELL.length);
});

test("S02-T12 public files have no outside http address, no inline script and no innerHTML", () => {
  for (const rel of walk(publicDir)) {
    if (rel.endsWith(".png")) continue;
    const text = readPublic(rel);
    assert.doesNotMatch(text, /https?:\/\//i, `outside address in ${rel}`);
    assert.doesNotMatch(text, /\.innerHTML\b/, `innerHTML in ${rel}`);
    if (rel.endsWith(".html")) {
      assert.doesNotMatch(text, /<style\b/i, `inline style block in ${rel}`);
      assert.doesNotMatch(text, /\sstyle\s*=/i, `inline style attribute in ${rel}`);
      assert.doesNotMatch(text, /<script\b[^>]*>\s*[^<\s]/i, `inline script in ${rel}`);
      assert.doesNotMatch(text, /<script(?![^>]*\bsrc=)[^>]*>/i, `script without src in ${rel}`);
      assert.doesNotMatch(text, /\son[a-z]+\s*=/i, `inline event handler in ${rel}`);
    }
  }
});

test("S02-T13 strings.js has the same non-empty keys in English and Spanish and every data-string exists", () => {
  const sandbox = { window: {} };
  vm.runInNewContext(readPublic("strings.js"), sandbox);
  const all = sandbox.window.MYTAKE_STRINGS;
  assert.ok(all && typeof all === "object");
  assert.ok(all.en && typeof all.en === "object");
  assert.ok(all.es && typeof all.es === "object");
  assert.deepEqual(Object.keys(all.en).sort(), Object.keys(all.es).sort());
  for (const lang of ["en", "es"]) {
    for (const [key, value] of Object.entries(all[lang])) {
      assert.equal(typeof value, "string", `${lang}.${key} is not text`);
      assert.ok(value.trim().length > 0, `${lang}.${key} is empty`);
    }
  }
  for (const rel of walk(publicDir)) {
    if (!rel.endsWith(".html")) continue;
    const html = readPublic(rel);
    for (const match of html.matchAll(/data-string=["']([^"']+)["']/g)) {
      assert.ok(Object.hasOwn(all.en, match[1]), `${rel} uses unknown data-string ${match[1]}`);
    }
  }
});

test("S02-E1 help page is linked from the main page and covers opening, signing in, installing and sharing", () => {
  assert.match(readPublic("index.html"), /href=["']\/help["']/);
  const help = readPublic("help.html");
  for (const key of [
    "helpOpenHeading",
    "helpOpenText",
    "helpOpenFail",
    "helpSignInHeading",
    "helpSignInText",
    "helpSignInFail",
    "helpInstallHeading",
    "helpInstallText",
    "helpInstallFail",
    "helpShareHeading",
    "helpShareText",
    "helpShareFail"
  ]) {
    assert.ok(help.includes(`data-string="${key}"`), `help.html is missing ${key}`);
  }
  assert.ok(readPublic("help.js").length > 0);
});

test("R7 Help and Back to MyTake links are at least 44px high", () => {
  const blocks = cssBlocks(readPublic("style.css"));
  const linkBlock = blocks.find((block) => {
    const covers = block.selectors.some((selector) => ["main a", "p a", "a"].includes(selector));
    return covers && (pxValue(block.body, "min-height") ?? 0) >= 44;
  });
  assert.ok(linkBlock, "links in main need min-height of at least 44px");
  assert.match(linkBlock.body, /display\s*:\s*(inline-flex|flex|inline-block|block)/i);
  assert.match(readPublic("index.html"), /<a\b[^>]*href=["']\/help["']/i);
  assert.match(readPublic("help.html"), /<a\b[^>]*href=["']\/["']/i);
});

test("R10 Spanish callerUnknown reads No se puede saber aquí", () => {
  const sandbox = { window: {} };
  vm.runInNewContext(readPublic("strings.js"), sandbox);
  assert.equal(sandbox.window.MYTAKE_STRINGS.es.callerUnknown, "No se puede saber aquí");
});
