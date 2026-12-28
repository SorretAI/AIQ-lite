import { readFileSync, realpathSync, writeSync } from "node:fs";
import { parseArgs } from "node:util";
import { fileURLToPath } from "node:url";

const CONTROL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/;
const NUMERIC = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/;

export class UsageError extends Error {
  constructor(message) {
    super(message);
    this.name = "UsageError";
  }
}

function quoteString(text) {
  if (CONTROL.test(text)) throw new TypeError("control character in string");
  const quote =
    text === "" ||
    text !== text.trim() ||
    text.startsWith("-") ||
    NUMERIC.test(text) ||
    text === "true" ||
    text === "false" ||
    text === "null" ||
    /[,:"\\[\]{}\t\r\n]/.test(text);
  if (!quote) return text;
  const escaped = text
    .replaceAll("\\", "\\\\")
    .replaceAll('"', '\\"')
    .replaceAll("\n", "\\n")
    .replaceAll("\r", "\\r")
    .replaceAll("\t", "\\t");
  return `"${escaped}"`;
}

function formatScalar(value) {
  if (value === null) return "null";
  if (typeof value === "string") return quoteString(value);
  if (typeof value === "boolean") return String(value);
  if (typeof value === "number") {
    if (!Number.isFinite(value)) throw new TypeError("non-finite number");
    return String(value);
  }
  throw new TypeError("nested or unsupported value");
}

function plainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function toonEntry(key, value) {
  if (Array.isArray(value)) {
    if (value.length === 0) return [`${key}[0]:`];
    if (value.every(plainObject)) {
      const keys = Object.keys(value[0]);
      const same = value.every(
        (row) =>
          Object.keys(row).length === keys.length &&
          keys.every((name) => Object.hasOwn(row, name))
      );
      if (!same) throw new TypeError("table rows need the same keys");
      const lines = [`${key}[${value.length}]{${keys.join(",")}}:`];
      for (const row of value) {
        lines.push(`  ${keys.map((name) => formatScalar(row[name])).join(",")}`);
      }
      return lines;
    }
    if (value.some((item) => item !== null && typeof item === "object")) {
      throw new TypeError("nested or mixed list");
    }
    return [`${key}[${value.length}]: ${value.map(formatScalar).join(",")}`];
  }
  if (plainObject(value)) throw new TypeError("nested object");
  return [`${key}: ${formatScalar(value)}`];
}

export function toon(object) {
  if (!plainObject(object)) throw new TypeError("toon needs an object");
  const lines = [];
  for (const [key, value] of Object.entries(object)) {
    lines.push(...toonEntry(key, value));
  }
  return lines.join("\n");
}

function isMain(url) {
  const entry = process.argv[1];
  if (!entry) return false;
  try {
    return realpathSync(entry) === fileURLToPath(url);
  } catch {
    return false;
  }
}

function version() {
  const pkg = JSON.parse(readFileSync(new URL("../../package.json", import.meta.url), "utf8"));
  return pkg.version;
}

function writeError(name, error, usage) {
  process.exitCode = usage ? 2 : 1;
  const message = error instanceof Error ? error.message : String(error);
  process.stdout.write(`error: ${message}\nhelp: ${name} --help\n`);
}

export function runCli(config, main) {
  if (!isMain(config.url)) return;
  const { name, help, options = {}, maxArgs = 0, timeoutMs = null } = config;

  let parsed;
  try {
    parsed = parseArgs({
      args: process.argv.slice(2),
      options: { ...options, help: { type: "boolean" }, version: { type: "boolean" } },
      strict: true,
      allowPositionals: true
    });
  } catch (error) {
    const usage = typeof error?.code === "string" && error.code.startsWith("ERR_PARSE_ARGS");
    writeError(name, error, usage);
    return;
  }

  if (parsed.values.help) {
    process.stdout.write(help.endsWith("\n") ? help : `${help}\n`);
    return;
  }
  if (parsed.values.version) {
    try {
      process.stdout.write(`mytake ${version()}\n`);
    } catch (error) {
      writeError(name, error, false);
    }
    return;
  }
  if (parsed.positionals.length > maxArgs) {
    writeError(name, new UsageError(`unexpected argument: ${parsed.positionals[maxArgs]}`), true);
    return;
  }

  let timer;
  if (timeoutMs !== null) {
    timer = setTimeout(() => {
      writeSync(1, `error: timed out after ${timeoutMs}ms\n`);
      process.exit(1);
    }, timeoutMs);
  }

  Promise.resolve()
    .then(() => main({ values: parsed.values, args: parsed.positionals }))
    .then((result) => {
      if (timer) clearTimeout(timer);
      if (result !== undefined) process.stdout.write(`${toon(result)}\n`);
    })
    .catch((error) => {
      if (timer) clearTimeout(timer);
      writeError(name, error, error instanceof UsageError);
    });
}
