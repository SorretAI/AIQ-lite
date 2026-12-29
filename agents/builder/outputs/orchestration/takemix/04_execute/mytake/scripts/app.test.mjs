import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const appSource = readFileSync(fileURLToPath(new URL("../public/app.js", import.meta.url)), "utf8");
const stringsSource = readFileSync(
  fileURLToPath(new URL("../public/strings.js", import.meta.url)),
  "utf8"
);
const reelSource = readFileSync(
  fileURLToPath(new URL("../public/reel.js", import.meta.url)),
  "utf8"
);
const indexHtml = readFileSync(
  fileURLToPath(new URL("../public/index.html", import.meta.url)),
  "utf8"
);

function initialElementData(html) {
  const data = {};
  for (const match of html.matchAll(/<[a-z][^>]*>/gi)) {
    const tag = match[0];
    const idMatch = tag.match(/\bid=["']([^"']+)["']/i);
    if (!idMatch) continue;
    const id = idMatch[1];
    const tagNameMatch = tag.match(/^<([a-z0-9-]+)/i);
    const tagName = tagNameMatch[1];
    const rest = html.slice(match.index + tag.length);
    const closeIndex = rest.search(new RegExp(`</${tagName}\\s*>`, "i"));
    let inner = closeIndex >= 0 ? rest.slice(0, closeIndex) : "";
    if (inner.includes("<")) inner = "";
    const dataStringMatch = tag.match(/\bdata-string=["']([^"']+)["']/i);
    data[id] = {
      hidden: /\bhidden\b/i.test(tag),
      text: inner,
      dataString: dataStringMatch ? dataStringMatch[1] : null
    };
  }
  return data;
}

function loadStrings() {
  const sandbox = { window: {} };
  vm.runInNewContext(stringsSource, sandbox);
  return JSON.parse(JSON.stringify(sandbox.window.MYTAKE_STRINGS));
}

class FakeElement {
  constructor(id, attrs = {}) {
    this.id = id;
    this.attrs = { ...attrs };
    this.hidden = false;
    this.textContent = "";
    this.value = "";
    this.listeners = {};
    this.focusCount = 0;
  }

  addEventListener(type, handler) {
    (this.listeners[type] ||= []).push(handler);
  }

  async dispatch(type, event = {}) {
    const full = {
      preventDefault() {},
      ...event
    };
    for (const handler of this.listeners[type] || []) {
      await handler(full);
    }
  }

  focus() {
    this.focusCount += 1;
    this.ownerDocument.activeElement = this;
  }

  getAttribute(name) {
    return Object.hasOwn(this.attrs, name) ? this.attrs[name] : null;
  }

  setAttribute(name, value) {
    this.attrs[name] = String(value);
  }

  removeAttribute(name) {
    delete this.attrs[name];
  }

  set innerHTML(value) {
    throw new Error("innerHTML used");
  }

  append(...nodes) {
    (this.children ||= []).push(...nodes);
  }

  replaceChildren(...nodes) {
    this.children = nodes;
  }
}

function jsonResponse(data, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    async json() {
      return data;
    },
    async text() {
      return JSON.stringify(data);
    }
  };
}

function createHarness(options = {}) {
  const elements = {};
  const initial = initialElementData(indexHtml);
  for (const [id, info] of Object.entries(initial)) {
    const attrs = info.dataString ? { "data-string": info.dataString } : {};
    const element = new FakeElement(id, attrs);
    element.hidden = info.hidden;
    element.textContent = info.text;
    elements[id] = element;
  }

  const document = {
    documentElement: { lang: "en" },
    activeElement: null,
    getElementById(id) {
      return elements[id] || null;
    },
    createElement(tag) {
      return new FakeElement(`new-${tag}`);
    },
    querySelectorAll(selector) {
      if (selector === "[data-string]") return dataStringElements;
      return [];
    }
  };
  const dataStringElements = Object.entries(initial)
    .filter(([, info]) => info.dataString)
    .map(([id]) => elements[id]);
  for (const element of Object.values(elements)) element.ownerDocument = document;

  const location = {
    href: `http://localhost/${options.search || ""}`,
    pathname: "/",
    search: options.search || "",
    hash: ""
  };
  const history = {
    calls: [],
    replaceState(_state, _title, url) {
      history.calls.push(url);
      const resolved = new URL(url, location.href);
      location.href = resolved.href;
      location.pathname = resolved.pathname;
      location.search = resolved.search;
      location.hash = resolved.hash;
    }
  };

  const store = new Map();
  const sessionStorage = {
    getItem(key) {
      return store.has(key) ? store.get(key) : null;
    },
    setItem(key, value) {
      store.set(key, String(value));
    },
    removeItem(key) {
      store.delete(key);
    },
    clear() {
      store.clear();
    }
  };

  const timers = [];
  function setTimeout(fn, ms) {
    const timer = { fn, ms, cancelled: false, ran: false };
    timers.push(timer);
    return timer;
  }
  function clearTimeout(timer) {
    if (timer) timer.cancelled = true;
  }
  function runTimers() {
    for (const timer of timers) {
      if (!timer.cancelled && !timer.ran) {
        timer.ran = true;
        timer.fn();
      }
    }
  }

  let signedIn = options.signedIn === true;
  const calls = [];
  const clipboardTexts = [];
  const worker = options.worker || {
    postMessage(message, transfer) {
      if (options.noWorkerAnswer) return;
      const port = transfer && transfer[0];
      if (!port) return;
      if (message.type === "take-share") {
        Promise.resolve(options.shareResult).then((result) => port.postMessage(result));
      }
    }
  };

  const serviceWorker = {
    controller: worker,
    register() {
      return Promise.resolve({});
    },
    ready: Promise.resolve({ active: worker })
  };

  let callerCheck = options.callerCheck || (() => jsonResponse({ present: true, made_up_accepted: false }));

  async function fetchMock(url, init = {}) {
    calls.push({ url, init });
    if (url === "/api/me") {
      if (options.mePending) return new Promise(() => {});
      const shouldFail =
        typeof options.meFails === "function" ? options.meFails() : options.meFails === true;
      if (shouldFail) throw new Error("offline");
      return jsonResponse({ level: signedIn ? "owner" : "free", signed_in: signedIn });
    }
    if (url === "/api/login") {
      const body = JSON.parse(init.body || "{}");
      if (body.key === "good") {
        signedIn = true;
        return jsonResponse({ ok: true });
      }
      return jsonResponse({ error: "wrong_key" }, 401);
    }
    if (url === "/api/logout") {
      signedIn = false;
      return jsonResponse(null, 204);
    }
    if (url === "/api/caller-check") {
      return callerCheck(init);
    }
    if (url === "/api/reel" && options.reel) {
      return options.reel(init);
    }
    return jsonResponse({ error: "not_found" }, 404);
  }

  class FakeMessageChannel {
    constructor() {
      const channel = this;
      this.port1 = {
        onmessage: null,
        postMessage(data) {
          if (channel.port2.onmessage) channel.port2.onmessage({ data });
        }
      };
      this.port2 = {
        onmessage: null,
        postMessage(data) {
          if (channel.port1.onmessage) channel.port1.onmessage({ data });
        }
      };
    }
  }

  const sandbox = {
    document,
    location,
    history,
    sessionStorage,
    navigator: {
      language: options.language || "en",
      serviceWorker: options.noServiceWorker ? undefined : serviceWorker,
      clipboard: {
        async writeText(text) {
          clipboardTexts.push(text);
        }
      }
    },
    fetch: fetchMock,
    URL,
    URLSearchParams,
    MessageChannel: FakeMessageChannel,
    setTimeout,
    clearTimeout,
    console,
    JSON
  };
  sandbox.window = sandbox;

  const context = vm.createContext(sandbox);
  sandbox.MYTAKE_STRINGS = loadStrings();

  async function flush() {
    for (let i = 0; i < 40; i += 1) await Promise.resolve();
    await new Promise((resolve) => setImmediate(resolve));
    for (let i = 0; i < 40; i += 1) await Promise.resolve();
  }

  function run() {
    vm.runInContext(reelSource, context);
    vm.runInContext(appSource, context);
  }

  return {
    elements,
    document,
    location,
    history,
    sessionStorage,
    calls,
    clipboardTexts,
    timers,
    runTimers,
    // One round of the two-second polls that are due.
    async poll() {
      const due = timers.filter((timer) => timer.ms === 2000 && !timer.cancelled && !timer.ran);
      for (const timer of due) {
        timer.ran = true;
        timer.fn();
      }
      await flush();
      return due.length;
    },
    flush,
    run,
    isSignedIn: () => signedIn
  };
}

test("S02-T8 app.js focuses the signed-in heading after sign-in, the key box after sign-out, and nothing on load", async () => {
  const app = createHarness({ signedIn: false });
  app.run();
  await app.flush();
  assert.equal(app.document.activeElement, null, "load must not move focus");

  app.elements.key.value = "good";
  await app.elements["sign-in-form"].dispatch("submit");
  await app.flush();
  assert.equal(app.isSignedIn(), true);
  assert.equal(app.document.activeElement, app.elements["signed-in-heading"]);
  assert.equal(app.elements["signed-in-part"].hidden, false);

  await app.elements["sign-out"].dispatch("click");
  await app.flush();
  assert.equal(app.isSignedIn(), false);
  assert.equal(app.document.activeElement, app.elements.key);
  assert.equal(app.elements["sign-in-form"].hidden, false);
  assert.equal(app.elements["sign-out"].hidden, true);
});

test("S02-T19 a shared text with img onerror is shown as text, hidden while signed out, visible after sign-in", async () => {
  const hostile = '<img src=x onerror="alert(1)">';
  const app = createHarness({
    signedIn: false,
    search: "?shared=1",
    shareResult: { ok: true, item: { title: "Story title", text: hostile, url: "" } }
  });
  app.run();
  await app.flush();

  assert.equal(app.location.search, "");
  assert.equal(app.elements["signed-in-part"].hidden, true);
  assert.equal(app.elements["signed-out-share"].hidden, false);
  assert.equal(app.elements["shared-text"].textContent, "");
  assert.equal(app.sessionStorage.getItem("mytake-shared") !== null, true);

  app.elements.key.value = "good";
  await app.elements["sign-in-form"].dispatch("submit");
  await app.flush();
  assert.equal(app.elements["signed-in-part"].hidden, false);
  assert.equal(app.elements["shared-title"].textContent, "Story title");
  assert.equal(app.elements["shared-text"].textContent, hostile);
  assert.equal(app.elements["shared-url"].textContent, "(empty)");
});

test("S02-T20 no answer from the worker or ?shared=lost shows the lost message and paste box and cleans the address", async () => {
  const lost = createHarness({ signedIn: true, search: "?shared=lost" });
  lost.run();
  await lost.flush();
  assert.equal(lost.location.search, "");
  assert.equal(lost.elements["share-lost"].hidden, false);
  assert.equal(lost.elements["paste-text"].hidden, false);
  assert.equal(lost.elements["use-paste"].hidden, false);
  assert.ok(lost.history.calls.length > 0);

  const silent = createHarness({ signedIn: true, search: "?shared=1", noWorkerAnswer: true });
  silent.run();
  await silent.flush();
  assert.ok(silent.timers.some((timer) => timer.ms <= 3000));
  silent.runTimers();
  await silent.flush();
  assert.equal(silent.location.search, "");
  assert.equal(silent.elements["share-lost"].hidden, false);
  assert.equal(silent.elements["paste-text"].hidden, false);
  assert.equal(silent.elements["use-paste"].hidden, false);
});

test("S02-T18 page caller check sends the made-up header and reports each answer", async () => {
  const htmlRefusal = {
    ok: false,
    status: 403,
    async json() {
      throw new Error("not json");
    },
    async text() {
      return "<html>blocked</html>";
    }
  };
  const cases = [
    {
      name: "ignored",
      response: () => jsonResponse({ present: true, made_up_accepted: false }),
      expected: "Good: the made-up address was ignored"
    },
    {
      name: "other 403",
      response: () => htmlRefusal,
      expected: "Good: the made-up address was ignored"
    },
    {
      name: "accepted",
      response: () => jsonResponse({ present: true, made_up_accepted: true }),
      expected: "Not safe: the made-up address was accepted"
    },
    {
      name: "own 403",
      response: () => jsonResponse({ error: "forbidden" }, 403),
      expected: "Not known here"
    },
    {
      name: "absent",
      response: () => jsonResponse({ present: false, made_up_accepted: false }),
      expected: "Not known here"
    }
  ];
  for (const item of cases) {
    const app = createHarness({ signedIn: true, callerCheck: item.response });
    app.run();
    await app.flush();
    await app.elements["check-caller"].dispatch("click");
    await app.flush();
    assert.equal(app.elements["checker-status"].textContent, item.expected, item.name);
    const call = app.calls.find((entry) => entry.url === "/api/caller-check");
    assert.ok(call, `no caller-check call for ${item.name}`);
    const headers = call.init.headers || {};
    const headerKey = Object.keys(headers).find((key) => key.toLowerCase() === "cf-connecting-ip");
    assert.equal(headerKey && headers[headerKey], "203.0.113.7", item.name);
  }
});

test("R1 Use this replaces an earlier share with pasted text and empty title and link", async () => {
  const app = createHarness({
    signedIn: true,
    search: "?shared=1",
    shareResult: {
      ok: true,
      item: { title: "Old title", text: "Old text", url: "https://old.example/item" }
    }
  });
  app.run();
  await app.flush();
  assert.equal(app.elements["shared-title"].textContent, "Old title");
  app.elements["paste-text"].value = "New pasted text";
  await app.elements["use-paste"].dispatch("click");
  await app.flush();
  assert.equal(app.elements["shared-title"].textContent, "(empty)");
  assert.equal(app.elements["shared-text"].textContent, "New pasted text");
  assert.equal(app.elements["shared-url"].textContent, "(empty)");
  assert.deepEqual(JSON.parse(app.sessionStorage.getItem("mytake-shared")), {
    title: "",
    text: "New pasted text",
    url: ""
  });
});

test("R2 empty or blank paste changes nothing and says Paste something first.", async () => {
  const item = { title: "Old title", text: "Old text", url: "https://old.example/item" };
  const app = createHarness({
    signedIn: true,
    search: "?shared=1",
    shareResult: { ok: true, item }
  });
  app.run();
  await app.flush();
  const before = app.sessionStorage.getItem("mytake-shared");
  for (const blank of ["", "   ", "\n\t \n"]) {
    app.elements["paste-text"].value = blank;
    await app.elements["use-paste"].dispatch("click");
    await app.flush();
    assert.equal(app.sessionStorage.getItem("mytake-shared"), before, JSON.stringify(blank));
    assert.equal(app.elements["shared-title"].textContent, item.title);
    assert.equal(app.elements["shared-text"].textContent, item.text);
    assert.equal(app.elements["shared-url"].textContent, item.url);
    assert.equal(app.elements["copy-status"].textContent, "Paste something first.");
  }
});

test("R3 /api/me failure shows connect message and Try again; waiting item does not say Sign in to see", async () => {
  let fail = true;
  const app = createHarness({
    signedIn: false,
    search: "?shared=1",
    shareResult: { ok: true, item: { title: "Waiting", text: "Body", url: "" } },
    meFails: () => fail
  });
  app.run();
  await app.flush();
  assert.equal(
    app.elements["status"].textContent,
    "Can't connect. Check your connection and try again."
  );
  assert.equal(app.elements["try-again"].hidden, false);
  assert.equal(app.elements["signed-out-share"].hidden, true);
  assert.notEqual(app.elements["signed-out-share"].textContent, "Sign in to see what you shared.");
  const meCalls = () => app.calls.filter((call) => call.url === "/api/me").length;
  assert.equal(meCalls(), 1);
  fail = false;
  await app.elements["try-again"].dispatch("click");
  await app.flush();
  assert.equal(meCalls(), 2);
  assert.equal(app.elements["try-again"].hidden, true);
  assert.equal(app.elements["status"].textContent, "Not signed in.");
  assert.equal(app.elements["signed-out-share"].hidden, false);
  assert.equal(app.elements["signed-out-share"].textContent, "Sign in to see what you shared.");
});

test("R4 a lost new share replaces an older stored item and removes it everywhere", async () => {
  const old = { title: "Old title", text: "Old text", url: "https://old.example/item" };
  const stored = JSON.parse(JSON.stringify({ ...old }));
  const lost = createHarness({ signedIn: true, search: "?shared=lost" });
  lost.sessionStorage.setItem("mytake-shared", JSON.stringify(stored));
  lost.run();
  await lost.flush();
  assert.equal(lost.sessionStorage.getItem("mytake-shared"), null);
  assert.equal(lost.elements["shared-fields"].hidden, true);
  assert.equal(lost.elements["shared-title"].textContent, "");
  assert.equal(lost.elements["shared-text"].textContent, "");
  assert.equal(lost.elements["shared-url"].textContent, "");
  assert.equal(
    lost.elements["share-lost"].textContent,
    "The share was lost. Paste a link or text below."
  );

  const silent = createHarness({
    signedIn: true,
    search: "?shared=1",
    noWorkerAnswer: true
  });
  silent.sessionStorage.setItem("mytake-shared", JSON.stringify(stored));
  silent.run();
  await silent.flush();
  silent.runTimers();
  await silent.flush();
  assert.equal(silent.sessionStorage.getItem("mytake-shared"), null);
  assert.equal(silent.elements["shared-fields"].hidden, true);
  assert.equal(silent.elements["shared-title"].textContent, "");
  assert.equal(silent.elements["shared-text"].textContent, "");
});

test("R5 signed-out lost share tells the user to sign in then paste", async () => {
  const app = createHarness({ signedIn: false, search: "?shared=lost" });
  app.run();
  await app.flush();
  assert.equal(
    app.elements["share-lost"].textContent,
    "The share was lost. Sign in, then paste the link or text."
  );
  assert.equal(app.elements["share-lost"].hidden, false);
});

test("R6 whitespace-only fields show (empty) while storage and copy stay exact", async () => {
  const item = { title: " \n\t ", text: "  keep  \n", url: "   " };
  const app = createHarness({
    signedIn: true,
    search: "?shared=1",
    shareResult: { ok: true, item }
  });
  app.run();
  await app.flush();
  assert.equal(app.elements["shared-title"].textContent, "(empty)");
  assert.equal(app.elements["shared-text"].textContent, item.text);
  assert.equal(app.elements["shared-url"].textContent, "(empty)");
  assert.deepEqual(JSON.parse(app.sessionStorage.getItem("mytake-shared")), item);
  await app.elements["copy-shared"].dispatch("click");
  await app.flush();
  assert.deepEqual(app.clipboardTexts, [JSON.stringify(item)]);
});

test("R8 Use this says Text added, Clear focuses paste, and old Copied never stays", async () => {
  const app = createHarness({
    signedIn: true,
    search: "?shared=1",
    shareResult: { ok: true, item: { title: "Old", text: "Body", url: "" } }
  });
  app.run();
  await app.flush();
  await app.elements["copy-shared"].dispatch("click");
  await app.flush();
  assert.equal(app.elements["copy-status"].textContent, "Copied what arrived.");
  app.elements["paste-text"].value = "Fresh";
  await app.elements["use-paste"].dispatch("click");
  await app.flush();
  assert.equal(app.elements["copy-status"].textContent, "Text added.");
  await app.elements["copy-shared"].dispatch("click");
  await app.flush();
  assert.equal(app.elements["copy-status"].textContent, "Copied what arrived.");
  await app.elements["clear-shared"].dispatch("click");
  await app.flush();
  assert.equal(app.elements["copy-status"].textContent, "");
  assert.equal(app.document.activeElement, app.elements["paste-text"]);
});

test("R9 signed-out-share is a status; share-lost and shared-refused stay with filled or empty text", async () => {
  const tag = (id) => {
    const match = indexHtml.match(new RegExp(`<[^>]+id=["']${id}["'][^>]*>`, "i"));
    return match ? match[0] : "";
  };
  assert.match(tag("signed-out-share"), /\brole=["']status["']/i);

  const fresh = createHarness({ signedIn: true });
  fresh.run();
  await fresh.flush();
  assert.equal(fresh.elements["share-lost"].hidden, false);
  assert.equal(fresh.elements["share-lost"].textContent, "");
  assert.equal(fresh.elements["shared-refused"].hidden, false);
  assert.equal(fresh.elements["shared-refused"].textContent, "");

  const lost = createHarness({ signedIn: true, search: "?shared=lost" });
  lost.run();
  await lost.flush();
  assert.equal(lost.elements["share-lost"].hidden, false);
  assert.equal(
    lost.elements["share-lost"].textContent,
    "The share was lost. Paste a link or text below."
  );

  const refused = createHarness({
    signedIn: true,
    search: "?shared=1",
    shareResult: { ok: false, code: "has_file" }
  });
  refused.run();
  await refused.flush();
  assert.equal(refused.elements["shared-refused"].hidden, false);
  assert.equal(
    refused.elements["shared-refused"].textContent,
    "Your share included a file. Share a link or text instead."
  );
});

test("T-b Clear and sign-out remove item from page and sessionStorage; Copy writes exact JSON", async () => {
  const item = { title: "Title", text: "Some text\nline 2", url: "https://example.org/x" };
  const app = createHarness({
    signedIn: true,
    search: "?shared=1",
    shareResult: { ok: true, item }
  });
  app.run();
  await app.flush();
  await app.elements["copy-shared"].dispatch("click");
  await app.flush();
  assert.deepEqual(app.clipboardTexts, [
    JSON.stringify({ title: item.title, text: item.text, url: item.url })
  ]);
  await app.elements["clear-shared"].dispatch("click");
  await app.flush();
  assert.equal(app.sessionStorage.getItem("mytake-shared"), null);
  assert.equal(app.elements["shared-fields"].hidden, true);
  assert.equal(app.elements["shared-title"].textContent, "");
  assert.equal(app.elements["shared-text"].textContent, "");
  assert.equal(app.elements["shared-url"].textContent, "");

  app.elements["paste-text"].value = "New text";
  await app.elements["use-paste"].dispatch("click");
  await app.flush();
  assert.notEqual(app.sessionStorage.getItem("mytake-shared"), null);
  await app.elements["sign-out"].dispatch("click");
  await app.flush();
  assert.equal(app.sessionStorage.getItem("mytake-shared"), null);
  assert.equal(app.elements["shared-fields"].hidden, true);
  assert.equal(app.elements["shared-title"].textContent, "");
  assert.equal(app.elements["shared-text"].textContent, "");
  assert.equal(app.elements["shared-url"].textContent, "");
});

test("R12 every visible status element starts empty with no data-string; share-lost stays empty before /api/me answers", async () => {
  let checked = 0;
  for (const match of indexHtml.matchAll(/<([a-z][a-z0-9-]*)\b([^>]*\brole=["']status["'][^>]*)>/gi)) {
    const tagName = match[1];
    const attrs = match[2];
    if (/\bhidden\b/i.test(attrs)) continue;
    checked += 1;
    const id = (attrs.match(/\bid=["']([^"']+)["']/i) || [])[1] || "status";
    const rest = indexHtml.slice(match.index + match[0].length);
    const closeIndex = rest.search(new RegExp(`</${tagName}\\s*>`, "i"));
    const inner = closeIndex >= 0 ? rest.slice(0, closeIndex) : "";
    assert.equal(inner.trim(), "", `${id} must be empty in HTML`);
    assert.doesNotMatch(attrs, /\bdata-string\b/i, `${id} must have no data-string`);
  }
  assert.ok(checked > 0, "expected at least one visible status element");

  const app = createHarness({ signedIn: false, mePending: true });
  app.run();
  assert.equal(app.elements["share-lost"].textContent, "", "share-lost must be empty right after app.js starts");
  await app.flush();
  assert.equal(app.elements["share-lost"].textContent, "", "share-lost must stay empty before /api/me answers");
});

test("T-c every refusal code shows its own text on the page", async () => {
  const strings = loadStrings().en;
  const codes = {
    has_file: "refusedHasFile",
    repeated: "refusedRepeated",
    unknown_field: "refusedUnknownField",
    too_large: "refusedTooLarge",
    too_long: "refusedTooLong",
    bad_share: "refusedBadShare",
    empty: "refusedEmpty"
  };
  const seen = new Set();
  for (const [code, key] of Object.entries(codes)) {
    const app = createHarness({
      signedIn: true,
      search: "?shared=1",
      shareResult: { ok: false, code }
    });
    app.run();
    await app.flush();
    assert.equal(app.elements["shared-refused"].textContent, strings[key], code);
    assert.equal(app.elements["shared-refused"].hidden, false, code);
    seen.add(app.elements["shared-refused"].textContent);
  }
  assert.equal(seen.size, Object.keys(codes).length);
});

const REEL = {
  id: "r0000000000000001",
  title: "Robot dog",
  author: "example",
  hook: "A library tries a robot dog.",
  points: ["Children read more aloud.", "The dog listens quietly."],
  transcript: "A library tries a robot dog. Children read more aloud."
};
const DONE = { status: "done", reel: REEL };
const WORKING = { status: "working" };

// The route with a script of answers: one for POST, a queue for GET (the last one repeats).
function route({ post = WORKING, get = [{ status: "none" }] } = {}) {
  const log = [];
  const queue = [...get];
  const answer = async (value) => {
    const next = typeof value === "function" ? await value() : value;
    if (next instanceof Error) throw next;
    return next.http ? jsonResponse(next.body, next.http) : jsonResponse(next);
  };
  return {
    log,
    handler(init) {
      const method = init.method || "GET";
      log.push({ method, init });
      if (method === "POST") return answer(post);
      return answer(queue.length > 1 ? queue.shift() : queue[0]);
    }
  };
}

async function start(api, options = {}) {
  const app = createHarness({ signedIn: true, reel: api.handler, ...options });
  app.run();
  await app.flush();
  return app;
}

async function use(app, text = "https://www.tiktok.com/@example/video/1") {
  app.elements["paste-text"].value = text;
  await app.elements["use-paste"].dispatch("click");
  await app.flush();
}

const gate = () => {
  let release;
  const promise = new Promise((resolve) => (release = resolve));
  return { promise, release };
};

const line = (app) => app.elements["reel-status"].textContent;
const off = (app) => app.elements["use-paste"].getAttribute("aria-disabled") === "true";
const posts = (api) => api.log.filter((call) => call.method === "POST");

test("R1b-C1 Use this keeps the old behaviour, sends the text, asks every 2 seconds and shows the reel", async () => {
  const api = route({ get: [{ status: "none" }, WORKING, DONE] });
  const app = await start(api);
  assert.equal(line(app), "");
  await use(app, "some text");
  assert.equal(app.elements["shared-text"].textContent, "some text");
  assert.equal(app.elements["copy-status"].textContent, "Text added.");
  assert.deepEqual(JSON.parse(posts(api)[0].init.body), { text: "some text" });
  assert.equal(posts(api)[0].init.headers["Content-Type"], "application/json");
  assert.equal(line(app), loadStrings().en.reelWorking);
  assert.match(line(app), /few minutes/);
  assert.equal(off(app), true);
  assert.equal(app.elements["reel-result"].hidden, true);

  await use(app, "another");
  assert.equal(posts(api).length, 1, "the button is off while working");
  assert.equal(app.elements["shared-text"].textContent, "some text");

  assert.equal(await app.poll(), 1);
  assert.equal(off(app), true);
  assert.equal(await app.poll(), 1);
  assert.equal(off(app), false);
  assert.equal(line(app), loadStrings().en.reelDone);
  assert.equal(app.elements["reel-result"].hidden, false);
  assert.equal(app.elements["reel-title"].textContent, REEL.title);
  assert.equal(app.elements["reel-author"].textContent, REEL.author);
  assert.equal(app.elements["reel-hook"].textContent, REEL.hook);
  assert.deepEqual(app.elements["reel-points"].children.map((item) => item.textContent), REEL.points);
  assert.equal(app.elements["reel-transcript"].textContent, REEL.transcript);
  assert.match(indexHtml, /data-string="reelPicked"/);
  assert.equal(loadStrings().en.reelPicked, "Picked from the transcript");
  assert.equal(await app.poll(), 0, "no more asking");
});

test("R1b-C2 the reel is text only and an empty transcript says No speech found", async () => {
  const hostile = '<img src=x onerror="alert(1)">';
  const api = route({
    post: WORKING,
    get: [{ status: "none" }, { status: "done", reel: { ...REEL, title: hostile, points: [hostile], transcript: "" } }]
  });
  const app = await start(api);
  await use(app);
  await app.poll();
  assert.equal(app.elements["reel-title"].textContent, hostile);
  assert.deepEqual(app.elements["reel-points"].children.map((item) => item.textContent), [hostile]);
  assert.equal(app.elements["reel-transcript"].textContent, "No speech found");
});

const CODES = [
  "too_long", "too_large", "download_timeout", "transcribe_timeout", "private", "blocked", "removed", "sign_in",
  "refused", "unreadable", "details_timeout", "convert", "transcribe", "stopped", "short_link", "not_set_up",
  "internal", "busy", "no_reel_link", "link_refused"
];

test("R1b-C3 every refusal and failure has its own plain line in English and Spanish", async () => {
  const cases = [
    ...CODES.map((code) => [code, { status: "failed", reason_code: code }]),
    ["no_reel_link", { status: "no_reel_link" }],
    ["busy", { status: "busy" }],
    ["helper_off", { http: 503, body: { error: "helper_off" } }],
    ["bad_text", { http: 400, body: { error: "bad_text" } }],
    ["forbidden", { http: 403, body: { error: "forbidden" } }]
  ];
  const strings = loadStrings();
  for (const lang of ["en", "es"]) {
    const seen = new Map();
    for (const [code, post] of cases) {
      const app = await start(route({ post }), { language: lang });
      await use(app);
      assert.equal(line(app), strings[lang][`reel_${code}`], `${lang} ${code}`);
      assert.ok(line(app), `${lang} ${code}`);
      assert.equal(off(app), false, code);
      assert.equal(await app.poll(), 0, code);
      seen.set(code, line(app));
    }
    assert.equal(new Set(seen.values()).size, seen.size, lang);
  }
  assert.match(strings.en.reel_no_reel_link, /^No reel link found/);
});

test("R1b-C3 an unknown code still gives a plain line", async () => {
  const app = await start(route({ post: { status: "failed", reason_code: "constructor" } }));
  await use(app);
  assert.equal(line(app), loadStrings().en.reel_internal);
});

test("R1b-C3 after a reload the last result comes back and Clear can hide it", async () => {
  const app = await start(route({ get: [DONE] }));
  assert.equal(app.elements["reel-result"].hidden, false);
  assert.equal(app.elements["reel-title"].textContent, REEL.title);
  assert.equal(app.elements["clear-shared"].hidden, false);
  await app.elements["clear-shared"].dispatch("click");
  await app.flush();
  assert.equal(app.elements["reel-result"].hidden, true);
  assert.equal(app.elements["reel-title"].textContent, "");
  assert.equal(line(app), "");
  assert.equal(app.elements["clear-shared"].hidden, true);

  const working = await start(route({ get: [WORKING, DONE] }));
  assert.equal(off(working), true);
  assert.equal(line(working), loadStrings().en.reelWorking);
  await working.poll();
  assert.equal(working.elements["reel-title"].textContent, REEL.title);

  const failed = await start(route({ get: [{ status: "failed", reason_code: "private" }] }));
  assert.equal(line(failed), loadStrings().en.reel_private);

  for (const get of [{ status: "none" }, { http: 503, body: { error: "helper_off" } }, new Error("down")]) {
    const quiet = await start(route({ get: [get] }));
    assert.equal(line(quiet), "");
    assert.equal(off(quiet), false);
  }
});

test("R1b-C3 signing in brings the last result back; signed out nothing is asked", async () => {
  const api = route({ get: [DONE] });
  const app = await start(api, { signedIn: false });
  assert.equal(api.log.length, 0);
  app.elements.key.value = "good";
  await app.elements["sign-in-form"].dispatch("submit");
  await app.flush();
  assert.equal(app.elements["reel-title"].textContent, REEL.title);
});

test("R1b-C3 Clear and sign out stop the asking and a late answer is not shown", async () => {
  for (const id of ["clear-shared", "sign-out"]) {
    const late = gate();
    const api = route({ get: [{ status: "none" }, async () => (await late.promise, DONE)] });
    const app = await start(api);
    await use(app);
    await app.poll();
    await app.elements[id].dispatch("click");
    await app.flush();
    late.release();
    await app.flush();
    assert.equal(app.elements["reel-result"].hidden, true, id);
    assert.equal(app.elements["reel-title"].textContent, "", id);
    assert.equal(line(app), "", id);
    assert.equal(off(app), false, id);
    assert.equal(await app.poll(), 0, id);
  }
  const waiting = await start(route({}));
  await use(waiting);
  await waiting.elements["clear-shared"].dispatch("click");
  assert.equal(await waiting.poll(), 0, "the waiting poll is cancelled");

  const late = gate();
  const sending = await start(route({ post: async () => (await late.promise, WORKING) }));
  await use(sending);
  await sending.elements["sign-out"].dispatch("click");
  late.release();
  await sending.flush();
  assert.equal(line(sending), "");
  assert.equal(await sending.poll(), 0);
});

test("R1b-C3 a late answer about an older link does not overwrite a newer one", async () => {
  const late = gate();
  const old = { status: "done", reel: { ...REEL, title: "Old reel" } };
  const api = route({ get: [async () => (await late.promise, old)] });
  const app = createHarness({ signedIn: true, reel: api.handler });
  app.run();
  await app.flush();
  await use(app);
  late.release();
  await app.flush();
  assert.equal(app.elements["reel-result"].hidden, true);
  assert.equal(app.elements["reel-title"].textContent, "");
  assert.equal(line(app), loadStrings().en.reelWorking);
});

test("R1b-C3 a new link hides the old reel", async () => {
  const app = await start(route({ get: [DONE] }));
  await use(app);
  assert.equal(app.elements["reel-result"].hidden, true);
  assert.equal(app.elements["reel-title"].textContent, "");
});

test("R1b-C1 asking gives up only after three lost answers in a row", async () => {
  const down = { http: 503, body: { error: "helper_off" } };
  const api = route({ get: [{ status: "none" }, down, new Error("lost"), WORKING, down, down, down] });
  const app = await start(api);
  await use(app);
  for (let i = 0; i < 5; i += 1) assert.equal(await app.poll(), 1, `poll ${i}`);
  assert.equal(line(app), loadStrings().en.reelWorking);
  await app.poll();
  assert.equal(line(app), loadStrings().en.reel_helper_off);
  assert.equal(off(app), false);
  assert.equal(await app.poll(), 0);
});

test("R1b-C1 a helper that forgot the reel says it stopped", async () => {
  const app = await start(route({ get: [{ status: "none" }] }));
  await use(app);
  await app.poll();
  assert.equal(line(app), loadStrings().en.reel_stopped);
});

test("R1b-C4 when the route answers 404 the button behaves as before", async () => {
  const api = route({ post: { http: 404, body: { error: "not_found" } }, get: [{ http: 404, body: { error: "not_found" } }] });
  const app = await start(api);
  for (const text of ["first", "second"]) {
    await use(app, text);
    assert.equal(app.elements["shared-text"].textContent, text);
    assert.equal(app.elements["copy-status"].textContent, "Text added.");
    assert.equal(line(app), "");
    assert.equal(off(app), false);
    assert.equal(app.elements["reel-result"].hidden, true);
    assert.equal(await app.poll(), 0);
  }
});

test("R1b-C3 the status line is a status and the result is in the signed-in part", () => {
  assert.match(indexHtml, /<p id="reel-status" role="status"><\/p>/);
  assert.match(indexHtml, /<script src="\/reel\.js" defer><\/script>\s*<script src="\/app\.js" defer>/);
});

const LINK = "https://www.tiktok.com/@example/video/1";

async function startShared(item, api = route({}), options = {}) {
  return start(api, { search: "?shared=1", shareResult: { ok: true, item }, ...options });
}

async function useShared(app) {
  await app.elements["use-shared"].dispatch("click");
  await app.flush();
}

const sent = (api) => posts(api).map((call) => JSON.parse(call.init.body).text);
const sharedOff = (app) => app.elements["use-shared"].getAttribute("aria-disabled") === "true";

test("U1 Use this sits first beside the shared link and is described by the shared heading", () => {
  assert.match(
    indexHtml,
    /<p>\s*<button id="use-shared" type="button" aria-describedby="signed-in-heading" data-string="useThis">Use this<\/button>\s*<button id="copy-shared"/
  );
});

test("U1 use-shared shows only when signed in with a shared item, and Clear and sign out hide it", async () => {
  const item = { title: "T", text: LINK, url: "" };
  for (const id of ["clear-shared", "sign-out"]) {
    const app = await startShared(item);
    assert.equal(app.elements["use-shared"].hidden, false);
    await app.elements[id].dispatch("click");
    await app.flush();
    assert.equal(app.elements["use-shared"].hidden, true, id);
  }
  const empty = await start(route({}));
  assert.equal(empty.elements["use-shared"].hidden, true);
  const signedOut = await startShared(item, route({}), { signedIn: false });
  assert.equal(signedOut.elements["use-shared"].hidden, true);
  const refused = await start(route({}), { search: "?shared=1", shareResult: { ok: false, code: "has_file" } });
  assert.equal(refused.elements["use-shared"].hidden, true);
});

test("U2 use-shared sends the original text and link, each once, and leaves the item and paste box", async () => {
  const cases = [
    [{ title: "T", text: "  words  ", url: "" }, "  words  "],
    [{ title: "T", text: "", url: LINK }, LINK],
    [{ title: "T", text: " \n ", url: LINK }, LINK],
    [{ title: "T", text: LINK, url: LINK }, LINK],
    [{ title: "T", text: `look ${LINK}`, url: LINK }, `look ${LINK}`],
    [{ title: "T", text: "look", url: LINK }, `look\n${LINK}`],
    [{ title: LINK, text: "", url: "" }, LINK]
  ];
  for (const [item, expected] of cases) {
    const api = route({});
    const app = await startShared(item, api);
    await app.elements["copy-shared"].dispatch("click");
    await app.flush();
    app.elements["paste-text"].value = "untouched";
    await useShared(app);
    assert.deepEqual(sent(api), [expected]);
    assert.equal(app.elements["copy-status"].textContent, "");
    assert.equal(app.elements["paste-text"].value, "untouched");
    assert.deepEqual(JSON.parse(app.sessionStorage.getItem("mytake-shared")), item);
    assert.equal(line(app), loadStrings().en.reelWorking);
  }
});

test("U2 an item with nothing in it says paste first and sends nothing", async () => {
  const api = route({});
  const app = await startShared({ title: " ", text: "", url: "" }, api);
  await useShared(app);
  assert.deepEqual(sent(api), []);
  assert.equal(app.elements["copy-status"].textContent, loadStrings().en.pasteFirst);
});

test("U3 both Use this buttons are off while a reel is worked on, then back", async () => {
  const api = route({ get: [{ status: "none" }, DONE] });
  const app = await startShared({ title: "", text: LINK, url: "" }, api);
  app.elements["use-shared"].focus();
  await useShared(app);
  assert.equal(off(app), true);
  assert.equal(sharedOff(app), true);
  await useShared(app);
  await use(app, "another");
  assert.equal(posts(api).length, 1);
  assert.equal(app.elements["use-shared"].hidden, false);
  assert.equal(app.document.activeElement, app.elements["use-shared"]);
  await app.poll();
  assert.equal(off(app), false);
  assert.equal(sharedOff(app), false);
});

test("U4 where the reel route answers 404, use-shared is hidden and Use this stays", async () => {
  const gone = { http: 404, body: { error: "not_found" } };
  const app = await startShared({ title: "", text: LINK, url: "" }, route({ post: gone, get: [gone] }));
  assert.equal(app.elements["use-shared"].hidden, true);
  await use(app, "pasted");
  assert.equal(app.elements["use-shared"].hidden, true);
  assert.equal(app.elements["use-paste"].hidden, false);

  const late = await startShared({ title: "", text: LINK, url: "" }, route({ post: gone }));
  await useShared(late);
  assert.equal(late.elements["use-shared"].hidden, true);
});
