import { readShare } from "./intake.js";
import { SHELL, routeFor } from "./sw-route.js";

const CACHE_VERSION = 3;
const CACHE_NAME = `mytake-${CACHE_VERSION}`;
const pendingShares = [];
let nextShareSequence = 0;

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      await cache.addAll(SHELL.map((url) => new Request(url, { cache: "reload" })));
      await self.skipWaiting();
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith("mytake-") && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })()
  );
});

async function shellAnswer(request) {
  const url = new URL(request.url);
  try {
    return await fetch(request);
  } catch {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(url.pathname, { ignoreSearch: true });
    if (cached) return cached;
    return new Response("Offline", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8" }
    });
  }
}

async function shareAnswer(request) {
  const sequence = nextShareSequence;
  nextShareSequence += 1;
  const result = await readShare(request);
  pendingShares.push({ sequence, result });
  pendingShares.sort((a, b) => a.sequence - b.sequence);
  if (pendingShares.length > 5) {
    pendingShares.splice(0, pendingShares.length - 5);
  }
  return Response.redirect(new URL("/?shared=1", self.location.origin).href, 303);
}

self.addEventListener("message", (event) => {
  const data = event.data;
  if (!data || data.type !== "take-share") return;
  const port = event.ports && event.ports[0];
  if (!port) return;
  const newest = pendingShares.length ? pendingShares[pendingShares.length - 1] : null;
  const result = newest ? newest.result : null;
  pendingShares.length = 0;
  port.postMessage(result);
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  const route = routeFor(event.request.method, url.pathname);
  if (route === "share") {
    event.respondWith(shareAnswer(event.request));
  } else if (route === "shell") {
    event.respondWith(shellAnswer(event.request));
  }
});
