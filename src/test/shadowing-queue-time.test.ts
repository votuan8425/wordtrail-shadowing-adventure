import { describe, expect, it } from "vitest";

import { queueElapsed, queueSeekTarget, queueTotalDuration } from "@/lib/shadowing";

// Queue of three lessons: 30s + 90s + 60s = 180s total.
const DURATIONS = [30, 90, 60];

describe("queueTotalDuration", () => {
  it("sums the lessons in the queue", () => {
    expect(queueTotalDuration(DURATIONS)).toBe(180);
    expect(queueTotalDuration([120])).toBe(120);
  });

  it("is 0 for an empty queue", () => {
    expect(queueTotalDuration([])).toBe(0);
  });

  it("ignores negative / non-finite entries", () => {
    expect(queueTotalDuration([30, -5, Number.NaN, 10])).toBe(40);
  });
});

describe("queueElapsed", () => {
  it("is just the current time at the start of the queue", () => {
    expect(queueElapsed(DURATIONS, 0, 0)).toBe(0);
    expect(queueElapsed(DURATIONS, 0, 12.5)).toBe(12.5);
  });

  it("adds the earlier lessons in the middle of the queue", () => {
    // 30s (lesson 1) + 45s into lesson 2 = 75s.
    expect(queueElapsed(DURATIONS, 1, 45)).toBe(75);
    // 30s + 90s + 20s into lesson 3 = 140s.
    expect(queueElapsed(DURATIONS, 2, 20)).toBe(140);
  });

  it("clamps to the end of the current lesson", () => {
    // 10s past the end of lesson 1 still counts as 30s.
    expect(queueElapsed(DURATIONS, 0, 40)).toBe(30);
    // End of the last lesson = the whole queue.
    expect(queueElapsed(DURATIONS, 2, 60)).toBe(180);
    expect(queueElapsed(DURATIONS, 2, 999)).toBe(180);
  });

  it("clamps negative times to the start of the current lesson", () => {
    expect(queueElapsed(DURATIONS, 1, -5)).toBe(30);
  });
});

describe("queueSeekTarget", () => {
  it("maps the start of the queue to the first lesson", () => {
    expect(queueSeekTarget(DURATIONS, 0)).toEqual({ lessonIndex: 0, time: 0 });
  });

  it("maps a mid-lesson position to the right lesson and second", () => {
    // 75s = 30s (lesson 1) + 45s into lesson 2.
    expect(queueSeekTarget(DURATIONS, 75)).toEqual({ lessonIndex: 1, time: 45 });
    // 140s = 30s + 90s + 20s into lesson 3.
    expect(queueSeekTarget(DURATIONS, 140)).toEqual({ lessonIndex: 2, time: 20 });
  });

  it("maps a position exactly on a boundary to the next lesson at 0s", () => {
    // 30s is the end of lesson 1 / the start of lesson 2.
    expect(queueSeekTarget(DURATIONS, 30)).toEqual({ lessonIndex: 1, time: 0 });
    // 120s is the end of lesson 2 / the start of lesson 3.
    expect(queueSeekTarget(DURATIONS, 120)).toEqual({ lessonIndex: 2, time: 0 });
  });

  it("maps the end of the queue (and beyond) to the last lesson at its end", () => {
    expect(queueSeekTarget(DURATIONS, 180)).toEqual({ lessonIndex: 2, time: 60 });
    expect(queueSeekTarget(DURATIONS, 999)).toEqual({ lessonIndex: 2, time: 60 });
  });

  it("clamps negative positions to the start of the first lesson", () => {
    expect(queueSeekTarget(DURATIONS, -10)).toEqual({ lessonIndex: 0, time: 0 });
  });

  it("round-trips with queueElapsed", () => {
    for (const [i, t] of [
      [0, 5],
      [1, 0],
      [1, 89.9],
      [2, 59.9],
    ] as const) {
      const total = queueElapsed(DURATIONS, i, t);
      const back = queueSeekTarget(DURATIONS, total);
      expect(back.lessonIndex).toBe(i);
      expect(back.time).toBeCloseTo(t, 6);
    }
  });

  it("returns lessonIndex -1 for an empty queue", () => {
    expect(queueSeekTarget([], 0)).toEqual({ lessonIndex: -1, time: 0 });
  });
});
