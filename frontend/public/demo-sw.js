/*
 * Keeps the retention demo usable without internet during a pitch.
 * Registered only for /demo and /id/demo, so no other page is affected.
 */
const CACHE = "envien-demo-v1";
const PAGES = ["/demo", "/demo/supplier", "/id/demo", "/id/demo/supplier"];
const NETWORK_TIMEOUT_MS = 3000;

const findAssets = (text) => [...new Set(text.match(/\/_next\/static\/[^"'\\\s)<>]+/g) ?? [])];

async function fetchFresh(url) {
  const response = await fetch(url, { cache: "no-cache" });
  if (!response.ok) throw new Error(`${response.status} for ${url}`);
  return response;
}

/** Saves all pages with everything they load, then drops files of older deployments. */
async function saveDemo() {
  const cache = await caches.open(CACHE);
  const pages = await Promise.all(PAGES.map(async (page) => [page, await fetchFresh(page)]));
  const assets = new Set();

  for (const [, response] of pages) {
    findAssets(await response.clone().text()).forEach((asset) => assets.add(asset));
  }

  const save = async (asset) => {
    const response = (await cache.match(asset)) ?? (await fetchFresh(asset));
    if (asset.includes(".css")) {
      const css = await response.clone().text();
      // Fonts are referenced relative to the stylesheet.
      const fonts = [...css.matchAll(/url\(["']?([^"')]+\.woff2[^"')]*)/g)].map(
        ([, path]) => new URL(path, new URL(asset, self.location.origin)).pathname,
      );
      fonts.forEach((font) => assets.add(font));
    }
    await cache.put(asset, response);
  };

  const pageAssets = [...assets];
  await Promise.all(pageAssets.map(save));
  await Promise.all([...assets].filter((asset) => !pageAssets.includes(asset)).map(save));
  // Pages go in last: a saved page always has its files.
  await Promise.all(pages.map(([page, response]) => cache.put(page, response)));

  const wanted = new Set([...PAGES, ...assets].map((path) => new URL(path, self.location.origin).pathname));
  for (const request of await cache.keys()) {
    if (!wanted.has(new URL(request.url).pathname)) await cache.delete(request);
  }
}

async function openPage(request) {
  const saved = await caches.match(new URL(request.url).pathname, { cacheName: CACHE });
  if (!saved) return fetch(request);

  const timeout = new Promise((resolve) => setTimeout(resolve, NETWORK_TIMEOUT_MS, saved));
  return Promise.race([fetch(request).catch(() => saved), timeout]);
}

async function openAsset(request) {
  const saved = await caches.match(request, { cacheName: CACHE, ignoreSearch: true });
  return saved ?? fetch(request);
}

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(saveDemo());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("message", (event) => {
  if (event.data !== "save-demo") return;
  event.waitUntil(
    saveDemo()
      .catch(async () => {
        // Offline right now: still fine when an earlier visit saved everything.
        const cache = await caches.open(CACHE);
        const saved = await Promise.all(PAGES.map((page) => cache.match(page)));
        if (!saved.every(Boolean)) throw new Error("Demo is not saved yet");
      })
      .then(() => event.source?.postMessage("demo-saved"))
      .catch(() => undefined),
  );
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== self.location.origin) return;

  if (event.request.mode === "navigate") event.respondWith(openPage(event.request));
  else if (url.pathname.startsWith("/_next/static/")) event.respondWith(openAsset(event.request));
});
