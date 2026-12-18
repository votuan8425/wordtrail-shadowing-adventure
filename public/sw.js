/**
 * Service worker: offline Shadowing videos + app shell.
 *
 * Classic script, no imports.
 *
 * Videos (URLs containing `shadowing_video_` and ending in `.mp4`):
 * served from Cache Storage when present (Range via Blob.slice, so seeking
 * does not load the whole file into memory). On first play the live response
 * streams to the player and a clone is cached — the file is downloaded once,
 * never fetched twice. Partial (206) responses are never cached.
 *
 * App shell (same-origin HTML/JS/CSS GETs, excluding /api): network-first so
 * online users always get fresh code, falling back to the cached copy when
 * offline so the app (and saved videos) can still open without network.
 */

// Keep in sync with VIDEO_CACHE_NAME in src/lib/video-cache.ts.
const CACHE_NAME = "shadowing-videos-v1";
const SHELL_CACHE_NAME = "wordtrail-shell-v1";

/** Same rule as isVideoRequestUrl() in src/lib/video-cache.ts. */
function isVideoRequestUrl(url) {
  if (url.indexOf("shadowing_video_") === -1) return false;
  const path = url.split("?")[0];
  return path.slice(-4) === ".mp4";
}

function isShellRequest(request) {
  if (request.method !== "GET") return false;
  let url;
  try {
    url = new URL(request.url);
  } catch (e) {
    return false;
  }
  if (url.origin !== self.location.origin) return false;
  if (url.pathname.indexOf("/api/") === 0) return false;
  return (
    request.mode === "navigate" ||
    /\.(html|js|css)$/.test(url.pathname) ||
    url.pathname === "/"
  );
}

/**
 * Parse a Range header (`bytes=A-B`, `bytes=A-`, `bytes=-N`) against a
 * known total size. Null when missing, malformed, or unsatisfiable.
 * Same logic as parseRangeHeader() in src/lib/video-cache.ts.
 */
function parseRangeHeader(range, totalSize) {
  if (!range || totalSize <= 0) return null;
  if (range.indexOf("bytes=") !== 0) return null;
  const spec = range.slice("bytes=".length);
  if (!spec) return null;

  if (spec.charAt(0) === "-") {
    const n = Number(spec.slice(1));
    if (!Number.isInteger(n) || n <= 0) return null;
    return { start: Math.max(0, totalSize - n), end: totalSize - 1 };
  }

  const m = /^(\d+)-(\d*)$/.exec(spec);
  if (!m) return null;
  const start = Number(m[1]);
  const end = m[2] === "" ? totalSize - 1 : Math.min(Number(m[2]), totalSize - 1);
  if (start >= totalSize || start > end) return null;
  return { start, end };
}

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(
        names
          .filter(
            (name) =>
              (name.indexOf("shadowing-videos-") === 0 && name !== CACHE_NAME) ||
              (name.indexOf("wordtrail-shell-") === 0 && name !== SHELL_CACHE_NAME),
          )
          .map((name) => caches.delete(name)),
      );
      await self.clients.claim();
    })(),
  );
});

// The page sends the current video URL list; drop cached videos from older
// builds (stale hashed filenames) so the cache does not grow forever.
self.addEventListener("message", (event) => {
  const data = event.data;
  if (!data || data.type !== "prune-video-cache" || !Array.isArray(data.urls)) return;
  const keep = new Set(data.urls);
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const keys = await cache.keys();
      await Promise.all(
        keys.filter((req) => !keep.has(req.url)).map((req) => cache.delete(req)),
      );
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  if (isVideoRequestUrl(event.request.url)) {
    event.respondWith(
      (async () => {
        try {
          const cache = await caches.open(CACHE_NAME);
          const cached = await cache.match(event.request.url);

          if (cached) {
            const range = event.request.headers.get("Range");
            if (!range) return cached;
            const blob = await cached.blob();
            const total = blob.size;
            const parsed = parseRangeHeader(range, total);
            if (!parsed) {
              return new Response(null, {
                status: 416,
                headers: { "Content-Range": "bytes */" + total },
              });
            }
            return new Response(blob.slice(parsed.start, parsed.end + 1), {
              status: 206,
              headers: {
                "Content-Range": "bytes " + parsed.start + "-" + parsed.end + "/" + total,
                "Content-Length": String(parsed.end - parsed.start + 1),
                "Accept-Ranges": "bytes",
                "Content-Type": "video/mp4",
              },
            });
          }

          // Not cached: stream the single live fetch to the player and cache
          // a clone of that same response (no second download). Only complete
          // 200 responses are cached; a 206 partial is left uncached.
          const response = await fetch(event.request);
          if (response && response.ok && response.status === 200) {
            const copy = response.clone();
            event.waitUntil(
              (async () => {
                try {
                  const c = await caches.open(CACHE_NAME);
                  await c.put(event.request.url, copy);
                } catch (e) {}
              })(),
            );
          }
          return response;
        } catch (e) {
          return fetch(event.request);
        }
      })(),
    );
    return;
  }

  if (isShellRequest(event.request)) {
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(event.request);
          if (response && response.ok) {
            const copy = response.clone();
            event.waitUntil(
              (async () => {
                try {
                  const c = await caches.open(SHELL_CACHE_NAME);
                  await c.put(event.request, copy);
                } catch (e) {}
              })(),
            );
          }
          return response;
        } catch (e) {
          const cache = await caches.open(SHELL_CACHE_NAME);
          const cached =
            (await cache.match(event.request)) ||
            (event.request.mode === "navigate" ? await cache.match("/") : undefined);
          if (cached) return cached;
          throw e;
        }
      })(),
    );
  }
});
