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
  const ids = [
    "status",
    "sign-in-form",
    "key",
    "sign-out",
    "signed-out-share",
    "signed-in-part",
    "signed-in-heading",
    "shared-empty",
    "shared-fields",
    "shared-title",
    "shared-text",
    "shared-url",
    "shared-refused",
    "copy-shared",
    "clear-shared",
    "copy-status",
    "paste-text",
    "use-paste",
    "checks-section",
    "check-caller",
    "checker-status",
    "share-lost"
  ];
  for (const id of ids) elements[id] = new FakeElement(id);

  const document = {
    documentElement: { lang: "en" },
    activeElement: null,
    getElementById(id) {
      return elements[id] || null;
    },
    querySelectorAll(selector) {
      if (selector === "[data-string]") return dataStringElements;
      return [];
    }
  };
  const dataStringElements = Object.keys(loadStrings().en).map((key) => {
    const element = new FakeElement(`label-${key}`, { "data-string": key });
    element.ownerDocument = document;
    return element;
  });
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
      serviceWorker: options.noServiceWorker ? undefined : serviceWorker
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
    vm.runInContext(appSource, context);
  }

  return {
    elements,
    document,
    location,
    history,
    sessionStorage,
    calls,
    timers,
    runTimers,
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
