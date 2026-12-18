import { describe, expect, it } from "vitest";

import {
  AUDIO_CACHE_NAME,
  POSTER_CACHE_NAME,
  VIDEO_CACHE_NAME,
  formatBytes,
  isAudioRequestUrl,
  isPosterRequestUrl,
  isUnsatisfiableRange,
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

  describe("audio and poster cache URLs", () => {
    it("uses the cache names the service worker expects", () => {
      expect(AUDIO_CACHE_NAME).toBe("shadowing-audio-v1");
      expect(POSTER_CACHE_NAME).toBe("shadowing-posters-v1");
    });

    it("matches lesson audio but not video or posters", () => {
      expect(isAudioRequestUrl("/assets/shadowing_di_lai-ABC123.mp3")).toBe(true);
      expect(isAudioRequestUrl("/assets/shadowing_video_di_lai-ABC123.mp4")).toBe(false);
      expect(isAudioRequestUrl("/assets/shadowing_video_di_lai.jpg")).toBe(false);
      expect(isAudioRequestUrl("/assets/intro.mp3")).toBe(false);
    });

    it("matches video posters but not the videos themselves", () => {
      expect(isPosterRequestUrl("/__l5e/assets-v1/x/shadowing_video_di_lai.jpg")).toBe(true);
      expect(isPosterRequestUrl("/assets/shadowing_video_di_lai-ABC123.mp4")).toBe(false);
      expect(isPosterRequestUrl("/assets/shadowing_di_lai-ABC123.mp3")).toBe(false);
    });
  });

  describe("isUnsatisfiableRange (416 vs ignore-and-serve-200)", () => {
    it("flags a valid single range past the end of the file", () => {
      expect(isUnsatisfiableRange("bytes=1000-2000", 1000)).toBe(true);
      expect(isUnsatisfiableRange("bytes=500-400", 1000)).toBe(true);
      expect(isUnsatisfiableRange("bytes=-0", 1000)).toBe(true);
    });

    it("does not flag satisfiable ranges", () => {
      expect(isUnsatisfiableRange("bytes=0-99", 1000)).toBe(false);
      expect(isUnsatisfiableRange("bytes=-500", 1000)).toBe(false);
    });

    it("does not flag malformed or multi-range headers (serve 200 instead)", () => {
      expect(isUnsatisfiableRange("bytes=0-99,200-299", 1000)).toBe(false);
      expect(isUnsatisfiableRange("bytes=abc-", 1000)).toBe(false);
      expect(isUnsatisfiableRange("items=0-99", 1000)).toBe(false);
      expect(isUnsatisfiableRange(null, 1000)).toBe(false);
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
