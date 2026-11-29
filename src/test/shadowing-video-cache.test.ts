import { describe, expect, it } from "vitest";

import {
  VIDEO_CACHE_NAME,
  buildRangeResponseHeaders,
  formatBytes,
  isVideoRequestUrl,
  parseRangeHeader,
  supportsOfflineCache,
} from "@/lib/video-cache";

describe("shadowing video cache", () => {
  it("uses the cache name the service worker expects", () => {
    expect(VIDEO_CACHE_NAME).toBe("shadowing-videos-v1");
  });

  it("reports no offline cache support in this jsdom environment", () => {
    // jsdom has no Cache Storage; the real browser check is
    // `typeof window !== "undefined" && "caches" in window`.
    expect(supportsOfflineCache()).toBe(false);
  });

  describe("isVideoRequestUrl", () => {
    it("matches a hashed Vite video asset URL", () => {
      expect(isVideoRequestUrl("/assets/shadowing_video_di_lai-ABC123.mp4")).toBe(true);
    });

    it("matches a video asset URL with a query string", () => {
      expect(isVideoRequestUrl("/assets/shadowing_video_di_lai-ABC123.mp4?v=2")).toBe(true);
    });

    it("rejects audio and other files even with the video marker", () => {
      expect(isVideoRequestUrl("/assets/shadowing_video_di_lai-ABC123.mp3")).toBe(false);
      expect(isVideoRequestUrl("/assets/shadowing_video_di_lai-ABC123.webm")).toBe(false);
    });

    it("rejects .mp4 files without the video marker", () => {
      expect(isVideoRequestUrl("/assets/intro-ABC123.mp4")).toBe(false);
    });

    it("rejects API and page URLs", () => {
      expect(isVideoRequestUrl("/api/story")).toBe(false);
      expect(isVideoRequestUrl("/shadowing")).toBe(false);
      expect(isVideoRequestUrl("https://example.com/api/shadowing_video_list")).toBe(false);
    });
  });

  describe("parseRangeHeader", () => {
    it("parses bytes=A-B", () => {
      expect(parseRangeHeader("bytes=0-99", 1000)).toEqual({ start: 0, end: 99 });
    });

    it("parses bytes=A- to the end of the file", () => {
      expect(parseRangeHeader("bytes=100-", 1000)).toEqual({ start: 100, end: 999 });
    });

    it("parses bytes=-N as the last N bytes", () => {
      expect(parseRangeHeader("bytes=-500", 1000)).toEqual({ start: 500, end: 999 });
    });

    it("clamps a suffix larger than the file to the whole file", () => {
      expect(parseRangeHeader("bytes=-5000", 1000)).toEqual({ start: 0, end: 999 });
    });

    it("clamps an end past the file to the last byte", () => {
      expect(parseRangeHeader("bytes=0-9999", 1000)).toEqual({ start: 0, end: 999 });
    });

    it("returns null for a missing, empty, or non-bytes range", () => {
      expect(parseRangeHeader(null, 1000)).toBeNull();
      expect(parseRangeHeader("", 1000)).toBeNull();
      expect(parseRangeHeader("items=0-99", 1000)).toBeNull();
    });

    it("returns null for unparseable numbers", () => {
      expect(parseRangeHeader("bytes=abc-", 1000)).toBeNull();
      expect(parseRangeHeader("bytes=-", 1000)).toBeNull();
      expect(parseRangeHeader("bytes=0-", 1000)).not.toBeNull();
    });

    it("returns null when start is at or past the end of the file", () => {
      expect(parseRangeHeader("bytes=1000-2000", 1000)).toBeNull();
      expect(parseRangeHeader("bytes=1500-", 1000)).toBeNull();
    });

    it("returns null when start is past the clamped end", () => {
      expect(parseRangeHeader("bytes=500-400", 1000)).toBeNull();
    });

    it("returns null for a zero or negative suffix and a non-positive size", () => {
      expect(parseRangeHeader("bytes=-0", 1000)).toBeNull();
      expect(parseRangeHeader("bytes=0-99", 0)).toBeNull();
      expect(parseRangeHeader("bytes=0-99", -5)).toBeNull();
    });
  });

  describe("buildRangeResponseHeaders", () => {
    it("builds exact 206 headers", () => {
      expect(buildRangeResponseHeaders(1000, 0, 99)).toEqual({
        "Content-Range": "bytes 0-99/1000",
        "Content-Length": "100",
        "Accept-Ranges": "bytes",
        "Content-Type": "video/mp4",
      });
    });

    it("sizes Content-Length from the inclusive range", () => {
      const headers = buildRangeResponseHeaders(36175872, 1000000, 1999999);
      expect(headers["Content-Range"]).toBe("bytes 1000000-1999999/36175872");
      expect(headers["Content-Length"]).toBe("1000000");
    });
  });

  describe("formatBytes", () => {
    it("formats bytes without a decimal", () => {
      expect(formatBytes(0)).toBe("0 B");
      expect(formatBytes(512)).toBe("512 B");
      expect(formatBytes(1023)).toBe("1023 B");
    });

    it("formats KB with a Vietnamese decimal comma", () => {
      expect(formatBytes(1024)).toBe("1,0 KB");
      expect(formatBytes(1536)).toBe("1,5 KB");
    });

    it("formats MB and GB with a Vietnamese decimal comma", () => {
      expect(formatBytes(34.5 * 1024 * 1024)).toBe("34,5 MB");
      expect(formatBytes(2.5 * 1024 * 1024 * 1024)).toBe("2,5 GB");
    });
  });
});
