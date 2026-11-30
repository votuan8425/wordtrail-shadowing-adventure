import { describe, expect, it } from "vitest";

import { SHADOWING_LESSONS } from "@/data/shadowing-lessons";
import { videoLessons, buildFavoritesQueue } from "@/lib/shadowing";
import { SHADOWING_VIDEO_POSTERS } from "@/lib/shadowing-video-posters";

describe("video covers and shared favorites", () => {
  it("provides a distinct static JPEG cover for all 27 videos", () => {
    const covers = videoLessons(SHADOWING_LESSONS).map((lesson) => {
      expect(lesson.video).toBeDefined();
      const cover = lesson.video ? SHADOWING_VIDEO_POSTERS[lesson.video] : undefined;
      expect(cover).toMatch(/\/__l5e\/assets-v1\/.+\.jpg$/);
      return cover;
    });
    expect(covers).toHaveLength(27);
    expect(new Set(covers).size).toBe(27);
  });

  it("includes a starred video lesson in the existing audio favorites queue", () => {
    const video = videoLessons(SHADOWING_LESSONS).find((lesson) => lesson.id === "di-lai");
    expect(video?.video).toBeDefined();
    expect(buildFavoritesQueue(SHADOWING_LESSONS, ["di-lai"], "default")).toEqual(["di-lai"]);
  });
});