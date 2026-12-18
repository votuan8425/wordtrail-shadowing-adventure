/**
 * Service worker: offline Shadowing media + app shell.
 *
 * Classic script, no imports.
 *
 * Media (video `shadowing_video_*.mp4`, audio `shadowing_*.mp3`, posters
 * `shadowing_video_*.jpg`): served from Cache Storage ONLY when the user
 * explicitly saved them with the "Lưu" buttons. Playing/listening never
 * caches anything in the background — an uncached media request passes
 * straight through to the network exactly once (no double download, no
 * surprise full-file download when previewing a few seconds).
 * Cached media supports Range via Blob.slice, so seeking does not load
 * the whole file into memory. A malformed or multi-range Range header is
 * ignored and the full 200 response is served (RFC 9110); only a valid
 * but unsatisfiable single range gets a 416.
 *
 * App shell (same-origin HTML/JS/CSS GETs, excluding /api): network-first
 * so online users always get fresh code, falling back to the cached copy
 * when offline so the app (and saved media) can still open without
 * network. The page also caches the shell explicitly when saving media.
 */

// Keep in sync with the cache names in src/lib/video-cache.ts.
const VIDEO_CACHE_NAME = "shadowing-videos-v1";
const AUDIO_CACHE_NAME = "shadowing-audio-v1";
const POSTER_CACHE_NAME = "shadowing-posters-v1";
const SHELL_CACHE_NAME = "wordtrail-shell-v2";
const CURRENT_CACHES = [VIDEO_CACHE_NAME, AUDIO_CACHE_NAME, POSTER_CACHE_NAME, SHELL_CACHE_NAME];

function pathOf(url) {
  return url.split("?")[0];
}

/** Same rules as isVideo/Audio/PosterRequestUrl() in src/lib/video-cache.ts. */
function mediaCacheFor(url) {
  const path = pathOf(url);
  if (url.indexOf("shadowing_video_") !== -1) {
    if (path.slice(-4) === ".mp4") return { cacheName: VIDEO_CACHE_NAME, type: "video/mp4" };
    if (path.slice(-4) === ".jpg") return { cacheName: POSTER_CACHE_NAME, type: "image/jpeg" };
    return null;
  }
  if (url.indexOf("shadowing_") !== -1 && path.slice(-4) === ".mp3") {
    return { cacheName: AUDIO_CACHE_NAME, type: "audio/mpeg" };
  }
  return null;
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

/** Valid single range that cannot be satisfied → 416. Anything else → ignore. */
function isUnsatisfiableRange(range, totalSize) {
  if (!range || totalSize <= 0) return false;
  const m = /^bytes=(\d+)-(\d*)$/.exec(range);
  if (m) {
    const start = Number(m[1]);
    const end = m[2] === "" ? totalSize - 1 : Number(m[2]);
    return start >= totalSize || start > end;
  }
  const suffix = /^bytes=-(\d+)$/.exec(range);
  if (suffix) return Number(suffix[1]) <= 0;
  return false;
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
              (name.indexOf("shadowing-") === 0 || name.indexOf("wordtrail-shell-") === 0) &&
              CURRENT_CACHES.indexOf(name) === -1,
          )
          .map((name) => caches.delete(name)),
      );
      await self.clients.claim();
    })(),
  );
});

// The page sends the current media URL lists; drop cached media from older
// builds (stale hashed filenames) so the caches do not grow forever.
self.addEventListener("message", (event) => {
  const data = event.data;
  if (!data) return;
  let keep = null;
  if (data.type === "prune-offline-cache" && data.keep && typeof data.keep === "object") {
    keep = data.keep;
  } else if (data.type === "prune-video-cache" && Array.isArray(data.urls)) {
    keep = {};
    keep[VIDEO_CACHE_NAME] = data.urls;
  }
  if (!keep) return;
  event.waitUntil(
    (async () => {
      for (const cacheName of Object.keys(keep)) {
        if (CURRENT_CACHES.indexOf(cacheName) === -1 || !Array.isArray(keep[cacheName])) continue;
        const keepSet = new Set(keep[cacheName]);
        const cache = await caches.open(cacheName);
        const keys = await cache.keys();
        await Promise.all(
          keys.filter((req) => !keepSet.has(req.url)).map((req) => cache.delete(req)),
        );
      }
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  const media = mediaCacheFor(event.request.url);
  if (media) {
    event.respondWith(
      (async () => {
        try {
          const cache = await caches.open(media.cacheName);
          const cached = await cache.match(event.request.url);
          if (!cached) {
            // Not saved by the user: pass through once, cache nothing.
            return fetch(event.request);
          }
          const range = event.request.headers.get("Range");
          if (!range) return cached;
          const blob = await cached.blob();
          const total = blob.size;
          const parsed = parseRangeHeader(range, total);
          if (!parsed) {
            if (isUnsatisfiableRange(range, total)) {
              return new Response(null, {
                status: 416,
                headers: { "Content-Range": "bytes */" + total },
              });
            }
            // Malformed / multi-range: ignore the header, serve full 200.
            return new Response(blob, {
              status: 200,
              headers: {
                "Content-Length": String(total),
                "Accept-Ranges": "bytes",
                "Content-Type": media.type,
              },
            });
          }
          return new Response(blob.slice(parsed.start, parsed.end + 1), {
            status: 206,
            headers: {
              "Content-Range": "bytes " + parsed.start + "-" + parsed.end + "/" + total,
              "Content-Length": String(parsed.end - parsed.start + 1),
              "Accept-Ranges": "bytes",
              "Content-Type": media.type,
            },
          });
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
