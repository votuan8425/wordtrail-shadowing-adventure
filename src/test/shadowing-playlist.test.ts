import { describe, expect, it } from "vitest";

import type { ShadowingLesson } from "@/data/shadowing-lessons";
import {
  buildPlaylist,
  nextPlaybackRate,
  playlistStep,
} from "@/lib/shadowing";

const lesson = (id: string, topic: ShadowingLesson["topic"], end: number): ShadowingLesson => ({
  id,
  topic,
  title: id,
  audio: "",
  lines: [{ kr: "", vi: "", s: 0, e: end, w: [] }],
});

describe("playlist queue", () => {
  // Durations: a 30s, b 90s, c 60s, d 120s (desc order: d, b, c, a).
  const lessons = [
    lesson("a", "an-uong", 30),
    lesson("b", "mua-sam", 90),
    lesson("c", "an-uong", 60),
    lesson("d", "doi-song", 120),
  ];

  it("combines several topics and keeps the current list order", () => {
    expect(buildPlaylist(lessons, ["an-uong", "mua-sam"], [], "default")).toEqual(["a", "b", "c"]);
    expect(buildPlaylist(lessons, ["mua-sam", "an-uong"], [], "desc")).toEqual(["b", "c", "a"]);
  });

  it("keeps favorites first inside the queue", () => {
    expect(buildPlaylist(lessons, ["an-uong", "doi-song"], ["d"], "default")).toEqual(["d", "a", "c"]);
  });

  it("builds nothing when no topic is selected", () => {
    expect(buildPlaylist(lessons, [], [], "default")).toEqual([]);
    expect(buildPlaylist(lessons, [], ["a"], "desc")).toEqual([]);
  });
});

describe("playlist stepping", () => {
  const queue = ["a", "b", "c"];

  it("moves to the previous and next lesson", () => {
    expect(playlistStep(queue, "b", 1)).toBe("c");
    expect(playlistStep(queue, "b", -1)).toBe("a");
  });

  it("stops at both ends of the queue", () => {
    expect(playlistStep(queue, "a", -1)).toBeNull();
    expect(playlistStep(queue, "c", 1)).toBeNull();
  });

  it("does nothing for a lesson outside the queue", () => {
    expect(playlistStep(queue, "z", 1)).toBeNull();
    expect(playlistStep(queue, "z", -1)).toBeNull();
    expect(playlistStep([], "a", 1)).toBeNull();
  });
});

describe("playback speed", () => {
  it("cycles 0.75× → 1× → 1.25× → 1.5× → 0.75×", () => {
    expect(nextPlaybackRate(0.75)).toBe(1);
    expect(nextPlaybackRate(1)).toBe(1.25);
    expect(nextPlaybackRate(1.25)).toBe(1.5);
    expect(nextPlaybackRate(1.5)).toBe(0.75);
  });
});
