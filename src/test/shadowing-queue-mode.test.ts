import { describe, expect, it } from "vitest";

import type { ShadowingLesson } from "@/data/shadowing-lessons";
import {
  lessonDuration,
  playlistStep,
  queueDisplay,
  queueModeForOpen,
  visibleListQueue,
} from "@/lib/shadowing";

// Queue of three lessons: 30s + 90s + 60s = 180s total.
const DURATIONS = [30, 90, 60];

const lesson = (id: string, end: number): ShadowingLesson => ({
  id,
  topic: "an-uong",
  title: id,
  audio: "",
  lines: [{ kr: "", vi: "", s: 0, e: end, w: [] }],
});

describe("queueDisplay in single mode (tapped one lesson card)", () => {
  it("shows only the lesson being played, not the whole queue", () => {
    // Mid-lesson 2: 45s in, of a 90s lesson — total is 90s, not 180s.
    expect(queueDisplay(DURATIONS, 1, 45, "single")).toEqual({
      total: 90,
      position: 45,
      crossLesson: false,
    });
    // First lesson from the start.
    expect(queueDisplay(DURATIONS, 0, 0, "single")).toEqual({
      total: 30,
      position: 0,
      crossLesson: false,
    });
  });

  it("shows the tapped lesson's length in the user's reported case", () => {
    // "Ăn uống ngoài" 17:04 (1024s) inside a list whose total is 72:45.
    const list = [1024, 1864, 1477];
    const shown = queueDisplay(list, 0, 0, "single");
    expect(shown.total).toBe(1024);
    expect(shown.total).not.toBe(1024 + 1864 + 1477);
  });
});

describe("queueDisplay in playlist mode (Phát danh sách / Bài yêu thích)", () => {
  it("shows the whole queue total and the elapsed time across lessons", () => {
    // 30s (lesson 1) + 45s into lesson 2 = 75s of 180s.
    expect(queueDisplay(DURATIONS, 1, 45, "playlist")).toEqual({
      total: 180,
      position: 75,
      crossLesson: true,
    });
    expect(queueDisplay(DURATIONS, 0, 12.5, "playlist")).toEqual({
      total: 180,
      position: 12.5,
      crossLesson: true,
    });
  });

  it("falls back to a single lesson when it is outside the queue", () => {
    expect(queueDisplay(DURATIONS, -1, 10, "playlist")).toEqual({
      total: 0,
      position: 10,
      crossLesson: false,
    });
  });

  it("falls back to a single lesson for an empty queue", () => {
    expect(queueDisplay([], -1, 10, "playlist")).toEqual({
      total: 0,
      position: 10,
      crossLesson: false,
    });
  });
});

describe("queueModeForOpen", () => {
  it("tapping a lesson card opens in single mode", () => {
    expect(queueModeForOpen("list")).toBe("single");
  });

  it("Phát danh sách and Bài yêu thích open in playlist mode", () => {
    expect(queueModeForOpen("playlist")).toBe("playlist");
    expect(queueModeForOpen("favorites")).toBe("playlist");
  });
});

describe("continuous playback still works in single mode", () => {
  // Same three lessons as above, as a visible list: a 30s, b 90s, c 60s.
  const lessons = [lesson("a", 30), lesson("b", 90), lesson("c", 60)];
  const queue = visibleListQueue(lessons);

  it("advances to the next lesson when one ends, and stops after the last", () => {
    // Opened mid-list at "b": next is "c", then stop.
    expect(playlistStep(queue, "b", 1)).toBe("c");
    expect(playlistStep(queue, "c", 1)).toBeNull();
  });

  it("the bar switches to the new lesson's length after advancing", () => {
    // After advancing to "c", single mode shows c's 60s, not the 180s total.
    const shown = queueDisplay(DURATIONS, 2, 0, "single");
    expect(shown.total).toBe(60);
    expect(shown.total).toBe(lessonDuration(lessons[2]!));
  });
});
