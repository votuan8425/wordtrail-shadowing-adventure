/**
 * Offline cache for the Shadowing tab (video, audio and posters).
 *
 * Media are Vite asset files (video URLs contain `shadowing_video_` and end
 * in `.mp4`, audio URLs contain `shadowing_` and end in `.mp3`, posters are
 * `shadowing_video_*.jpg` on the asset CDN). The user does NOT download
 * files to Files — the app saves media into Cache Storage (when on WiFi)
 * ONLY when the user taps "Lưu" (playing a lesson never caches anything in
 * the background), and the service worker in public/sw.js serves the saved
 * copies back with Range support for seeking, so re-watching/re-listening
 * costs no 4G/5G. These helpers are the UI-side API for checking, saving
 * and clearing those caches.
 */

// Keep in sync with the cache names in public/sw.js.
export const VIDEO_CACHE_NAME = "shadowing-videos-v1";
export const AUDIO_CACHE_NAME = "shadowing-audio-v1";
export const POSTER_CACHE_NAME = "shadowing-posters-v1";
export const SHELL_CACHE_NAME = "wordtrail-shell-v2";

/** True when the browser has Cache Storage (needed for offline media). */
export function supportsOfflineCache(): boolean {
  return typeof window !== "undefined" && "caches" in window;
}

/**
 * True exactly for shadowing video asset URLs: the URL contains
 * `shadowing_video_` and the part before any `?` query ends in `.mp4`.
 */
export function isVideoRequestUrl(url: string): boolean {
  if (!url.includes("shadowing_video_")) return false;
  const path = url.split("?")[0] ?? "";
  return path.endsWith(".mp4");
}

/** True for shadowing lesson audio URLs (`shadowing_*.mp3`, not video). */
export function isAudioRequestUrl(url: string): boolean {
  if (!url.includes("shadowing_") || url.includes("shadowing_video_")) return false;
  const path = url.split("?")[0] ?? "";
  return path.endsWith(".mp3");
}

/** True for shadowing video poster URLs (`shadowing_video_*.jpg`). */
export function isPosterRequestUrl(url: string): boolean {
  if (!url.includes("shadowing_video_")) return false;
  const path = url.split("?")[0] ?? "";
  return path.endsWith(".jpg");
}

/**
 * Parse a Range header (`bytes=A-B`, `bytes=A-`, `bytes=-N`) against a
 * known total size. Returns null when the range is missing, malformed, or
 * unsatisfiable. `end` is always clamped to totalSize - 1.
 */
export function parseRangeHeader(
  range: string | null,
  totalSize: number,
): { start: number; end: number } | null {
  if (!range || totalSize <= 0) return null;
  if (!range.startsWith("bytes=")) return null;
  const spec = range.slice("bytes=".length);
  if (!spec) return null;

  // Suffix form: bytes=-N → the last N bytes.
  if (spec.startsWith("-")) {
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

/**
 * True when a Range header is a syntactically valid single range that
 * simply cannot be satisfied for this size (the one case that deserves a
 * 416). Malformed or multi-range headers are NOT unsatisfiable — per RFC
 * 9110 they must be ignored and the full 200 response served instead.
 */
export function isUnsatisfiableRange(range: string | null, totalSize: number): boolean {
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

const KB = 1024;
const MB = KB * KB;
const GB = MB * KB;

/** Human-readable size with a Vietnamese decimal comma, e.g. `34,5 MB`. */
export function formatBytes(bytes: number): string {
  if (bytes < KB) return `${bytes} B`;
  const value = bytes < MB ? bytes / KB : bytes < GB ? bytes / MB : bytes / GB;
  const unit = bytes < MB ? "KB" : bytes < GB ? "MB" : "GB";
  return `${value.toFixed(1).replace(".", ",")} ${unit}`;
}

/** Open (creating if needed) one of the offline caches. */
export function openOfflineCache(cacheName: string): Promise<Cache> {
  return caches.open(cacheName);
}

/** True when this URL already has a full response in the given cache. */
export async function isCachedIn(cacheName: string, url: string): Promise<boolean> {
  if (!supportsOfflineCache()) return false;
  try {
    return (await (await openOfflineCache(cacheName)).match(url)) !== undefined;
  } catch {
    return false;
  }
}

/** The subset of `urls` that already have a full response in the cache. */
export async function cachedUrlsIn(cacheName: string, urls: string[]): Promise<Set<string>> {
  const cached = new Set<string>();
  if (!supportsOfflineCache()) return cached;
  try {
    const cache = await openOfflineCache(cacheName);
    for (const url of urls) {
      if ((await cache.match(url)) !== undefined) cached.add(url);
    }
  } catch {
    /* Cache Storage read failed — report what we have so far. */
  }
  return cached;
}

/** Back-compat wrappers for the video cache. */
export function isVideoCached(url: string): Promise<boolean> {
  return isCachedIn(VIDEO_CACHE_NAME, url);
}
export function cachedVideoUrls(urls: string[]): Promise<Set<string>> {
  return cachedUrlsIn(VIDEO_CACHE_NAME, urls);
}

/**
 * Fetch a media file in full and store the response in the cache.
 * Returns the stored byte size. Throws when the fetch fails (!res.ok) or
 * the cache write fails (e.g. QuotaExceededError). The service worker
 * passes this fetch straight through (it never caches on its own), so the
 * file is downloaded exactly once.
 */
export async function saveToCache(cacheName: string, url: string): Promise<number> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to cache ${url} (HTTP ${res.status})`);
  const headerSize = Number(res.headers.get("content-length"));
  const size =
    Number.isFinite(headerSize) && headerSize > 0
      ? headerSize
      : (await res.clone().arrayBuffer()).byteLength;
  await (await openOfflineCache(cacheName)).put(url, res);
  return size;
}

export function saveVideoToCache(url: string): Promise<number> {
  return saveToCache(VIDEO_CACHE_NAME, url);
}
export function saveAudioToCache(url: string): Promise<number> {
  return saveToCache(AUDIO_CACHE_NAME, url);
}
export function savePosterToCache(url: string): Promise<number> {
  return saveToCache(POSTER_CACHE_NAME, url);
}

/** Delete one offline cache. False when unsupported or on error. */
export async function deleteOfflineCache(cacheName: string): Promise<boolean> {
  if (!supportsOfflineCache()) return false;
  try {
    return await caches.delete(cacheName);
  } catch {
    return false;
  }
}

export function deleteVideoCache(): Promise<boolean> {
  return deleteOfflineCache(VIDEO_CACHE_NAME);
}

/**
 * Byte size of a media URL via a HEAD request (no body download), so the
 * UI can show the total download size BEFORE the user taps "Lưu tất cả".
 * Null when the size cannot be determined.
 */
export async function fetchContentLength(url: string): Promise<number | null> {
  try {
    const res = await fetch(url, { method: "HEAD" });
    if (!res.ok) return null;
    const size = Number(res.headers.get("content-length"));
    return Number.isFinite(size) && size > 0 ? size : null;
  } catch {
    return null;
  }
}

/**
 * Cache the app shell pieces needed to reopen the app offline: the home
 * and shadowing pages plus the JS/CSS assets this page already loaded.
 * Best-effort per URL — one failure must not fail the whole save pass.
 */
export async function saveAppShell(): Promise<void> {
  if (!supportsOfflineCache()) return;
  const urls = new Set<string>(["/", "/shadowing"]);
  try {
    for (const entry of performance.getEntriesByType("resource")) {
      const u = new URL(entry.name);
      if (u.origin === window.location.origin && /\.(js|css)$/.test(u.pathname)) {
        urls.add(u.pathname + u.search);
      }
    }
  } catch {
    /* performance entries unavailable — the two pages above still cache. */
  }
  const cache = await openOfflineCache(SHELL_CACHE_NAME);
  await Promise.all(
    [...urls].map(async (url) => {
      try {
        const res = await fetch(url);
        if (res.ok) await cache.put(url, res);
      } catch {
        /* best effort */
      }
    }),
  );
}

export type ServiceWorkerStatus =
  "unsupported" | "controlling" | "registered" | "not-registered" | "error";

/**
 * Real service-worker state for the offline panel: saved media only plays
 * offline when a worker actually controls the page, so the UI must not
 * claim "Đã lưu" success based on Cache Storage alone.
 */
export async function serviceWorkerStatus(): Promise<ServiceWorkerStatus> {
  if (typeof window === "undefined" || !("serviceWorker" in navigator)) return "unsupported";
  try {
    if (navigator.serviceWorker.controller) return "controlling";
    const registration = await navigator.serviceWorker.getRegistration();
    return registration ? "registered" : "not-registered";
  } catch {
    return "error";
  }
}

/**
 * Ask the service worker to drop cached media from older builds (stale
 * hashed filenames) so the caches do not grow forever. `keep` maps cache
 * name → the absolute URLs that are still current.
 */
export function pruneOfflineCaches(keep: Record<string, string[]>): void {
  try {
    navigator.serviceWorker?.controller?.postMessage({
      type: "prune-offline-cache",
      keep,
    });
  } catch {
    /* no controller yet — pruning happens on a later visit. */
  }
}
