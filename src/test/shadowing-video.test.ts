import { describe, expect, it } from "vitest";

import { SHADOWING_LESSONS } from "@/data/shadowing-lessons";
import { lessonDuration, videoLessons } from "@/lib/shadowing";

// NOTE: the eighteen MP4s are built by a separate step and do not exist yet in
// src/assets/shadowing/. Importing the data module therefore fails until
// they land — every test in this file (and every other test importing the
// data module) fails with "Failed to resolve import" until then. That is
// expected; do not work around it by mocking the videos.

/**
 * The only lessons with a video version, in the order the Video tab lists
 * them (data order). Batch 1 (2026-11-29) added five: di-lai, hiking,
 * street-friends, restaurant-last-dish, subway-bag-open.
 * Batch 2 (2026-11-29) added five more: elevator-hold-door,
 * vending-machine, ac-store, self-checkout, phone-call.
 * Batch 3 (2026-11-29) added five more: doi-song-hang-ngay, di-cho,
 * errands, basic-conversation, restaurant-reservation.
 */
const VIDEO_LESSON_IDS = [
  "doi-song-hang-ngay",
  "di-cho",
  "di-lai",
  "hiking",
  "an-uong-ngoai",
  "errands",
  "street-friends",
  "basic-conversation",
  "restaurant-reservation",
  "restaurant-last-dish",
  "subway-bag-open",
  "elevator-hold-door",
  "vending-machine",
  "ac-store",
  "self-checkout",
  "phone-call",
  "ngay-dau-di-lam",
  "nau-mon-han-canh-cay",
] as const;

/** Planned video length (seconds) for each video lesson.
 * Updated 2026-11-28 after the audio fix: the three videos were rebuilt
 * from the corrected audio (durations changed from 17:04 / 24:37 / 23:00).
 * Updated again 2026-11-28 after the gap cut (step 2): silent gaps between
 * lines were cut to 1.0s, so the audio got much shorter. These numbers are
 * the NEW audio lengths (end of the last line). WARNING: the three MP4s
 * still carry the old audio + burned-in karaoke and MUST be rebuilt from
 * the new audio before this match is real — this test only pins the data
 * side of that match (see the test below).
 * Batch 1 (2026-11-29): the five new videos were built from audio that
 * passed QA with no changes (see qa_batch1.json), so their lengths are the
 * current end of the last line.
 * Batch 2 (2026-11-29): same — the five new videos were built from audio
 * that passed QA with no changes (see qa_batch2.json), so their lengths
 * are the current end of the last line.
 * Batch 3 (2026-11-29): three of the five videos were built from audio
 * with one silent gap each cut to 1.0s (see qa_batch3.json): errands
 * -0.46s, doi-song-hang-ngay -0.12s, di-cho -0.16s; basic-conversation
 * and restaurant-reservation passed QA with no changes. Lengths below
 * are the NEW end of the last line after the cuts. */
const EXPECTED_VIDEO_SECONDS: Record<(typeof VIDEO_LESSON_IDS)[number], number> = {
  "an-uong-ngoai": 987.5,
  "ngay-dau-di-lam": 832.51,
  "nau-mon-han-canh-cay": 681.59,
  "di-lai": 96.65,
  hiking: 138.85,
  "street-friends": 151.66,
  "subway-bag-open": 198.61,
  "restaurant-last-dish": 210.58,
  "phone-call": 216.38,
  "vending-machine": 225.86,
  "elevator-hold-door": 235.83,
  "self-checkout": 241.87,
  "ac-store": 255.19,
  errands: 278.16,
  "doi-song-hang-ngay": 315.65,
  "basic-conversation": 337.05,
  "di-cho": 363.28,
  "restaurant-reservation": 385.85,
};

describe("shadowing videos", () => {
  it("lists exactly the eighteen planned video lessons", () => {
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
