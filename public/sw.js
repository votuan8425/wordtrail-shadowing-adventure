/**
 * Service worker for offline Shadowing videos.
 *
 * Classic script, no imports. It ONLY handles GET requests for shadowing
 * video assets (URLs containing `shadowing_video_` and ending in `.mp4`
 * before any query string). Every other request — pages, APIs, other files —
 * is left alone so the browser handles it normally.
 *
 * How it works: a video already in the cache is served from there (with
 * Range support so the player can seek). On first play the video streams
 * straight through to the player while a full copy is saved to the cache in
 * the background, so the next play costs no data. Partial (206) responses
 * are NEVER cached — only complete responses go into the cache.
 */

// Keep in sync with VIDEO_CACHE_NAME in src/lib/video-cache.ts.
const CACHE_NAME = "shadowing-videos-v1";

/** Same rule as isVideoRequestUrl() in src/lib/video-cache.ts. */
function isVideoRequestUrl(url) {
  if (url.indexOf("shadowing_video_") === -1) return false;
  const path = url.split("?")[0];
  return path.slice(-4) === ".mp4";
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

  // Suffix form: bytes=-N → the last N bytes.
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
  // Nothing to precache — videos are cached on demand, on first play.
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(
        names
          .filter((name) => name.indexOf("shadowing-videos-") === 0 && name !== CACHE_NAME)
          .map((name) => caches.delete(name)),
      );
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  // Only video GETs. Everything else gets no respondWith: the browser
  // handles it normally.
  if (event.request.method !== "GET" || !isVideoRequestUrl(event.request.url)) return;

  event.respondWith(
    (async () => {
      try {
        const cache = await caches.open(CACHE_NAME);
        const cached = await cache.match(event.request.url);

        if (cached) {
          const range = event.request.headers.get("Range");
          if (!range) return cached;
          const buf = await cached.arrayBuffer();
          const total = buf.byteLength;
          const parsed = parseRangeHeader(range, total);
          if (!parsed) {
            return new Response(null, {
              status: 416,
              headers: { "Content-Range": "bytes */" + total },
            });
          }
          return new Response(buf.slice(parsed.start, parsed.end + 1), {
            status: 206,
            headers: {
              "Content-Range": "bytes " + parsed.start + "-" + parsed.end + "/" + total,
              "Content-Length": String(parsed.end - parsed.start + 1),
              "Accept-Ranges": "bytes",
              "Content-Type": "video/mp4",
            },
          });
        }

        // Not cached yet: save the full response in the background, and
        // stream the live fetch to the player right away (never cache a
        // partial 206 response).
        event.waitUntil(
          (async () => {
            try {
              const full = await fetch(event.request.url);
              if (full && full.ok) {
                const c = await caches.open(CACHE_NAME);
                await c.put(event.request.url, full);
              }
            } catch (e) {}
          })(),
        );
        return fetch(event.request);
      } catch (e) {
        return fetch(event.request);
      }
    })(),
  );
});
