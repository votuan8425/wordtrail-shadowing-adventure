/**
 * Offline video cache for the Shadowing Video tab.
 *
 * Videos are Vite asset MP4s (URLs contain `shadowing_video_` and end in
 * `.mp4`). The user does NOT download files to Files — the app saves videos
 * into Cache Storage (when on WiFi) and plays them back from the cache, so
 * re-watching costs no 4G/5G. The service worker in public/sw.js serves
 * cached videos (with Range support for seeking) and fills the cache in the
 * background on first play; these helpers are the UI-side API for checking,
 * saving and clearing that cache.
 */

export const VIDEO_CACHE_NAME = "shadowing-videos-v1";

/** True when the browser has Cache Storage (needed for offline video). */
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

/** Headers for a 206 Partial Content response over [start, end]. */
export function buildRangeResponseHeaders(
  totalSize: number,
  start: number,
  end: number,
): {
  "Content-Range": string;
  "Content-Length": string;
  "Accept-Ranges": string;
  "Content-Type": string;
} {
  return {
    "Content-Range": `bytes ${start}-${end}/${totalSize}`,
    "Content-Length": `${end - start + 1}`,
    "Accept-Ranges": "bytes",
    "Content-Type": "video/mp4",
  };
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

/** Open (creating if needed) the shadowing videos cache. */
export function openVideoCache(): Promise<Cache> {
  return caches.open(VIDEO_CACHE_NAME);
}

/** True when this video URL already has a full response in the cache. */
export async function isVideoCached(url: string): Promise<boolean> {
  if (!supportsOfflineCache()) return false;
  try {
    return (await (await openVideoCache()).match(url)) !== undefined;
  } catch {
    return false;
  }
}

/** The subset of `urls` that already have a full response in the cache. */
export async function cachedVideoUrls(urls: string[]): Promise<Set<string>> {
  const cached = new Set<string>();
  for (const url of urls) {
    if (await isVideoCached(url)) cached.add(url);
  }
  return cached;
}

/**
 * Fetch a video in full and store the response in the cache.
 * Returns the stored byte size. Throws when the fetch fails (!res.ok).
 */
export async function saveVideoToCache(url: string): Promise<number> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to cache video: ${url} (HTTP ${res.status})`);
  const headerSize = Number(res.headers.get("content-length"));
  const size =
    Number.isFinite(headerSize) && headerSize > 0
      ? headerSize
      : (await res.clone().arrayBuffer()).byteLength;
  await (await openVideoCache()).put(url, res);
  return size;
}

/** Delete the whole shadowing videos cache. False when unsupported or on error. */
export async function deleteVideoCache(): Promise<boolean> {
  if (!supportsOfflineCache()) return false;
  try {
    return await caches.delete(VIDEO_CACHE_NAME);
  } catch {
    return false;
  }
}
