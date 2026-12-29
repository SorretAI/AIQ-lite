import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const swSource = readFileSync(
  fileURLToPath(new URL("../public/sw.js", import.meta.url)),
  "utf8"
);
const versionMatch = swSource.match(/const CACHE_VERSION = (\d+);/);
assert.ok(versionMatch, "public/sw.js must define CACHE_VERSION");
const CACHE_VERSION = Number(versionMatch[1]);
const CACHE_NAME = `mytake-${CACHE_VERSION}`;

test("R1b-C5 the cache version went up with the new file", async () => {
  const { SHELL } = await import("../public/sw-route.js");
  assert.ok(SHELL.includes("/reel.js"));
  assert.ok(CACHE_VERSION >= 3);
});

function createEnv(options = {}) {
  const cacheStores = new Map();
  for (const [name, entries] of Object.entries(options.cachesSeed || {})) {
    const store = new Map();
    for (const [path, body] of Object.entries(entries)) {
      store.set(path, body instanceof Response ? body : new Response(String(body)));
    }
    cacheStores.set(name, store);
  }
  const openedCaches = [];
  const deletedCaches = [];

  function cacheFor(name) {
    if (!cacheStores.has(name)) cacheStores.set(name, new Map());
    const store = cacheStores.get(name);
    return {
      async addAll(requests) {
        for (const request of requests) {
          const url = typeof request === "string" ? request : request.url;
          const pathname = new URL(url, "http://localhost").pathname;
          if (!store.has(pathname)) store.set(pathname, new Response(`cached ${pathname}`));
        }
      },
      async match(key, matchOptions = {}) {
        const url = typeof key === "string" ? key : key.url;
        const pathname = new URL(url, "http://localhost").pathname;
        return store.get(pathname);
      },
      async put(key, value) {
        const url = typeof key === "string" ? key : key.url;
        store.set(new URL(url, "http://localhost").pathname, value);
      }
    };
  }

  const caches = {
    async open(name) {
      openedCaches.push(name);
      return cacheFor(name);
    },
    async keys() {
      return [...cacheStores.keys()];
    },
    async delete(name) {
      deletedCaches.push(name);
      return cacheStores.delete(name);
    }
  };

  const listeners = {};
  const flags = { skippedWaiting: false, claimed: false };
  const self = {
    location: { origin: "http://localhost" },
    addEventListener(type, handler) {
      (listeners[type] ||= []).push(handler);
    },
    async skipWaiting() {
      flags.skippedWaiting = true;
    },
    clients: {
      async claim() {
        flags.claimed = true;
      }
    }
  };

  const fetchImpl =
    options.fetchImpl ||
    (async () => new Response("network", { status: 200 }));

  return {
    self,
    caches,
    fetch: fetchImpl,
    listeners,
    flags,
    cacheStores,
    openedCaches,
    deletedCaches
  };
}

let importCounter = 0;

async function loadSw(env) {
  globalThis.self = env.self;
  globalThis.caches = env.caches;
  globalThis.fetch = env.fetch;
  importCounter += 1;
  const moduleUrl = `${new URL("../public/sw.js", import.meta.url).href}?case=${importCounter}`;
  await import(moduleUrl);
  return env;
}

async function dispatchFetch(env, request) {
  let respondPromise = null;
  let responded = false;
  const waits = [];
  const event = {
    request,
    respondWith(promise) {
      responded = true;
      respondPromise = Promise.resolve(promise);
    },
    waitUntil(promise) {
      waits.push(Promise.resolve(promise));
    }
  };
  for (const handler of env.listeners.fetch || []) {
    await handler(event);
  }
  if (waits.length) await Promise.all(waits);
  const response = responded ? await respondPromise : null;
  return { responded, response };
}

async function dispatchLifecycle(env, type) {
  const waits = [];
  const event = {
    waitUntil(promise) {
      waits.push(Promise.resolve(promise));
    }
  };
  for (const handler of env.listeners[type] || []) {
    await handler(event);
  }
  if (waits.length) await Promise.all(waits);
}

async function takeShare(env) {
  let called = false;
  let result;
  const port = {
    postMessage(value) {
      called = true;
      result = value;
    }
  };
  const event = { data: { type: "take-share" }, ports: [port] };
  for (const handler of env.listeners.message || []) {
    await handler(event);
  }
  await Promise.resolve();
  return { called, result };
}

async function encodedShare(item) {
  const form = new FormData();
  form.set("title", item.title);
  form.set("text", item.text);
  form.set("url", item.url);
  const request = new Request("http://localhost/share", { method: "POST", body: form });
  const contentType = request.headers.get("content-type");
  const bytes = new Uint8Array(await request.arrayBuffer());
  return { contentType, bytes };
}

function shareRequestFromEncoded(encoded, gate) {
  let sent = false;
  return {
    url: "http://localhost/share",
    method: "POST",
    headers: {
      get(name) {
        return name.toLowerCase() === "content-type" ? encoded.contentType : null;
      }
    },
    body: {
      getReader() {
        return {
          async read() {
            if (!sent) {
              sent = true;
              if (gate) await gate;
              return { done: false, value: encoded.bytes };
            }
            return { done: true, value: undefined };
          },
          async cancel() {}
        };
      }
    }
  };
}

async function postShare(env, item) {
  const encoded = await encodedShare(item);
  return dispatchFetch(env, shareRequestFromEncoded(encoded));
}

test("T-d a posted share is kept, handed over once, forgotten, redirected cleanly, not cached, and /api/me is not answered", async () => {
  const env = createEnv({
    cachesSeed: { [CACHE_NAME]: { "/": "cached home" } }
  });
  await loadSw(env);
  const item = { title: "Private title", text: "Private text", url: "https://example.org/private" };
  const { responded, response } = await postShare(env, item);
  assert.equal(responded, true);
  assert.equal(response.status, 303);
  const location = response.headers.get("location");
  assert.ok(location, "missing Location header");
  const locationUrl = new URL(location, "http://localhost");
  assert.equal(locationUrl.pathname, "/");
  assert.equal(locationUrl.search, "?shared=1");
  for (const value of [item.title, item.text, item.url]) {
    assert.ok(!location.includes(value), `share value leaked into address: ${location}`);
  }

  for (const [name, store] of env.cacheStores) {
    for (const [key, cached] of store) {
      const body = await cached.clone().text();
      for (const value of [item.title, item.text, item.url]) {
        assert.ok(!key.includes(value), `cache key ${name} ${key} has share`);
        assert.ok(!body.includes(value), `cache body ${name} ${key} has share`);
      }
    }
  }

  const first = await takeShare(env);
  assert.equal(first.called, true);
  assert.deepEqual(first.result, { ok: true, item });
  const second = await takeShare(env);
  assert.equal(second.called, true);
  assert.equal(second.result, null);

  const me = await dispatchFetch(env, new Request("http://localhost/api/me", { method: "GET" }));
  assert.equal(me.responded, false);
  assert.equal(me.response, null);
});

test("T-d with the network down / comes from the cache", async () => {
  const env = createEnv({
    cachesSeed: { [CACHE_NAME]: { "/": "cached home page" } },
    fetchImpl: async () => {
      throw new Error("network down");
    }
  });
  await loadSw(env);
  const { responded, response } = await dispatchFetch(
    env,
    new Request("http://localhost/?from=share", { method: "GET" })
  );
  assert.equal(responded, true);
  assert.ok(response);
  assert.equal(await response.text(), "cached home page");
});

test("T-d activating deletes only older mytake- caches", async () => {
  const env = createEnv({
    cachesSeed: {
      "mytake-0": { "/": "old zero" },
      "mytake-1": { "/": "old one" },
      [CACHE_NAME]: { "/": "current" },
      "other-cache": { "/": "other" }
    }
  });
  await loadSw(env);
  await dispatchLifecycle(env, "activate");
  assert.deepEqual(
    [...env.cacheStores.keys()].sort(),
    [CACHE_NAME, "other-cache"].sort()
  );
  assert.equal(env.flags.claimed, true);
});

test("R11 two shares close together do not mix windows: take gives newest by arrival and empties list", async () => {
  const env = createEnv();
  await loadSw(env);
  const older = { title: "Older", text: "arrived first", url: "" };
  const newer = { title: "Newer", text: "arrived second", url: "" };
  const encodedOlder = await encodedShare(older);
  const encodedNewer = await encodedShare(newer);

  let releaseOlder;
  const olderGate = new Promise((resolve) => {
    releaseOlder = resolve;
  });

  const olderFetch = dispatchFetch(env, shareRequestFromEncoded(encodedOlder, olderGate));
  const newerFetch = dispatchFetch(env, shareRequestFromEncoded(encodedNewer));
  const newerResult = await newerFetch;
  assert.equal(newerResult.response.status, 303);
  releaseOlder();
  const olderResult = await olderFetch;
  assert.equal(olderResult.response.status, 303);

  const first = await takeShare(env);
  assert.deepEqual(first.result, { ok: true, item: newer });
  const second = await takeShare(env);
  assert.equal(second.result, null);

  for (let index = 0; index < 7; index += 1) {
    const item = { title: `Item ${index}`, text: `body ${index}`, url: "" };
    const posted = await postShare(env, item);
    assert.equal(posted.response.status, 303);
  }
  const latest = await takeShare(env);
  assert.deepEqual(latest.result, { ok: true, item: { title: "Item 6", text: "body 6", url: "" } });
  const empty = await takeShare(env);
  assert.equal(empty.result, null);
});
