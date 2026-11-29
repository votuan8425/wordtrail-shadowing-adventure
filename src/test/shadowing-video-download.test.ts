import { describe, expect, it } from "vitest";

import { SHADOWING_LESSONS } from "@/data/shadowing-lessons";
import { videoDownloadFilename, videoLessons } from "@/lib/shadowing";

// The download link is a plain <a href={lesson.video} download={filename}>:
// same-origin Vite asset URL, so the browser honours the download
// attribute — on iPhone Brave the file lands in Files and plays offline.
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
});
