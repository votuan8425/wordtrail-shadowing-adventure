import { describe, expect, it } from "vitest";

import { SHADOWING_LESSONS } from "@/data/shadowing-lessons";
import { lessonDuration, videoLessons } from "@/lib/shadowing";

// NOTE: the three MP4s are built by a separate step and do not exist yet in
// src/assets/shadowing/. Importing the data module therefore fails until
// they land — every test in this file (and every other test importing the
// data module) fails with "Failed to resolve import" until then. That is
// expected; do not work around it by mocking the videos.

/**
 * The only lessons with a video version, in the order the Video tab lists
 * them (data order).
 */
const VIDEO_LESSON_IDS = ["an-uong-ngoai", "ngay-dau-di-lam", "nau-mon-han-canh-cay"] as const;

/** Planned video length (mm:ss from the build plan) for each video lesson.
 * Updated 2026-11-28 after the audio fix: the three videos were rebuilt
 * from the corrected audio (durations changed from 17:04 / 24:37 / 23:00). */
const EXPECTED_VIDEO_SECONDS: Record<(typeof VIDEO_LESSON_IDS)[number], number> = {
  "an-uong-ngoai": 17 * 60 + 6,
  "ngay-dau-di-lam": 23 * 60 + 26,
  "nau-mon-han-canh-cay": 21 * 60 + 56,
};

describe("shadowing videos", () => {
  it("lists exactly the three planned video lessons", () => {
    expect(videoLessons(SHADOWING_LESSONS).map((l) => l.id)).toEqual([...VIDEO_LESSON_IDS]);
  });

  it("gives each video lesson a video file and no other lesson one", () => {
    for (const lesson of SHADOWING_LESSONS) {
      if ((VIDEO_LESSON_IDS as readonly string[]).includes(lesson.id)) {
        expect(lesson.video).toEqual(expect.stringMatching(/\.mp4$/));
      } else {
        expect(lesson.video).toBeUndefined();
      }
    }
  });

  it("keeps each video the same length as its audio", () => {
    // The video is cut from the same processed audio, so its length must
    // match the lesson length in the data (end of the last line) within a
    // second. The real file metadata still needs checking once the MP4s
    // exist — this test only pins the data side of that match.
    for (const id of VIDEO_LESSON_IDS) {
      const lesson = SHADOWING_LESSONS.find((l) => l.id === id)!;
      expect(lessonDuration(lesson)).toBeCloseTo(EXPECTED_VIDEO_SECONDS[id], 0);
    }
  });
});
