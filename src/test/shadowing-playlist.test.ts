import { describe, expect, it } from "vitest";

import type { ShadowingLesson } from "@/data/shadowing-lessons";
import {
  buildPlaylist,
  nearestPlaybackRate,
  nextPlaybackRate,
  PLAYBACK_RATES,
  playlistStep,
  sortLessons,
  visibleListQueue,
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
  it("offers six slider steps from 0.25× to 1.5×, default 1×", () => {
    expect([...PLAYBACK_RATES]).toEqual([0.25, 0.5, 0.75, 1, 1.25, 1.5]);
    expect(PLAYBACK_RATES).toContain(1);
  });

  it("cycles 0.25× → 0.5× → 0.75× → 1× → 1.25× → 1.5× → 0.25×", () => {
    expect(nextPlaybackRate(0.25)).toBe(0.5);
    expect(nextPlaybackRate(0.5)).toBe(0.75);
    expect(nextPlaybackRate(0.75)).toBe(1);
    expect(nextPlaybackRate(1)).toBe(1.25);
    expect(nextPlaybackRate(1.25)).toBe(1.5);
    expect(nextPlaybackRate(1.5)).toBe(0.25);
  });

  it("snaps a slider value to the nearest offered speed", () => {
    expect(nearestPlaybackRate(1)).toBe(1);
    expect(nearestPlaybackRate(0.25)).toBe(0.25);
    expect(nearestPlaybackRate(1.5)).toBe(1.5);
    expect(nearestPlaybackRate(0.6)).toBe(0.5);
    expect(nearestPlaybackRate(1.4)).toBe(1.5);
    expect(nearestPlaybackRate(0.1)).toBe(0.25);
    expect(nearestPlaybackRate(2)).toBe(1.5);
  });
});

describe("opening from the visible list", () => {
  // Same durations as the playlist queue above: a 30s, b 90s, c 60s, d 120s.
  const lessons = [
    lesson("a", "an-uong", 30),
    lesson("b", "mua-sam", 90),
    lesson("c", "an-uong", 60),
    lesson("d", "doi-song", 120),
  ];

  it("queues the whole visible list, in its current order", () => {
    // Default order: as listed. Desc: longest first.
    expect(visibleListQueue(lessons)).toEqual(["a", "b", "c", "d"]);
    expect(visibleListQueue(sortLessons(lessons, [], "desc"))).toEqual(["d", "b", "c", "a"]);
    // Favorites stay first even when the list is length-sorted.
    expect(visibleListQueue(sortLessons(lessons, ["c"], "desc"))).toEqual(["c", "d", "b", "a"]);
  });

  it("advances to the next lesson in the list and stops after the last", () => {
    const queue = visibleListQueue(lessons);
    // Opened mid-list at "b": next is "c", then "d", then stop.
    expect(playlistStep(queue, "b", 1)).toBe("c");
    expect(playlistStep(queue, "c", 1)).toBe("d");
    expect(playlistStep(queue, "d", 1)).toBeNull();
  });
});
