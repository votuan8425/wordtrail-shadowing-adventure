import { describe, expect, it } from "vitest";

import { SHADOWING_LESSONS } from "@/data/shadowing-lessons";
import { videoDownloadFilename, videoDownloadList, videoLessons } from "@/lib/shadowing";

// The Video tab has ONE download button at the top ("Tải tất cả video"),
// which fires one plain <a href={url} download={filename}> click per video:
// same-origin Vite asset URLs, so the browser honours the download
// attribute — on iPhone Brave each file lands in Files and plays offline.
// No service worker / PWA cache (unreliable on iPhone Brave).

describe("shadowing video download", () => {
  it("gives every video lesson a download link with a valid .mp4 filename", () => {
    const videos = videoLessons(SHADOWING_LESSONS);
    expect(videos.length).toBeGreaterThan(0);
    for (const lesson of videos) {
      // The href: a non-empty same-origin video URL ending in .mp4.
      expect(lesson.video).toEqual(expect.stringMatching(/\.mp4$/));
      // The saved filename: non-empty, ends in .mp4, readable (lesson id).
      const filename = videoDownloadFilename(lesson);
      expect(filename).toBe(`${lesson.id}.mp4`);
      expect(filename).toEqual(expect.stringMatching(/\.mp4$/));
    }
  });

  it("gives every video lesson a distinct download filename", () => {
    const filenames = videoLessons(SHADOWING_LESSONS).map((l) => videoDownloadFilename(l));
    expect(new Set(filenames).size).toBe(filenames.length);
  });

  it("offers no download filename for lessons without a video", () => {
    for (const lesson of SHADOWING_LESSONS) {
      if (!lesson.video) expect(videoDownloadFilename(lesson)).toBeUndefined();
    }
  });

  it("lists every video lesson once for the download-all button", () => {
    const list = videoDownloadList(SHADOWING_LESSONS);
    const videos = videoLessons(SHADOWING_LESSONS);
    expect(list).toHaveLength(videos.length);
    expect(list.length).toBeGreaterThan(0);
    // Same-origin .mp4 URL + saved filename = lesson id, in Video-tab order.
    expect(list.map((e) => e.url)).toEqual(videos.map((l) => l.video));
    expect(list.map((e) => e.filename)).toEqual(videos.map((l) => `${l.id}.mp4`));
    for (const entry of list) {
      expect(entry.url).toEqual(expect.stringMatching(/\.mp4$/));
      expect(entry.filename).toEqual(expect.stringMatching(/\.mp4$/));
    }
    expect(new Set(list.map((e) => e.filename)).size).toBe(list.length);
    expect(new Set(list.map((e) => e.url)).size).toBe(list.length);
  });
});
