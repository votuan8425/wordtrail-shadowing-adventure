import { describe, expect, it } from "vitest";

import type { ShadowingLesson } from "@/data/shadowing-lessons";
import { buildFavoritesQueue } from "@/lib/shadowing";

const lesson = (id: string, topic: ShadowingLesson["topic"], end: number): ShadowingLesson => ({
  id,
  topic,
  title: id,
  audio: "",
  lines: [{ kr: "", vi: "", s: 0, e: end, w: [] }],
});

describe("buildFavoritesQueue", () => {
  // Durations: a 30s, b 90s, c 60s, d 120s (desc order: d, b, c, a).
  const lessons = [
    lesson("a", "an-uong", 30),
    lesson("b", "mua-sam", 90),
    lesson("c", "an-uong", 60),
    lesson("d", "doi-song", 120),
  ];

  it("plays only the starred lessons, regardless of topic", () => {
    expect(buildFavoritesQueue(lessons, ["a", "d"], "default")).toEqual(["a", "d"]);
    expect(buildFavoritesQueue(lessons, ["c", "b"], "default")).toEqual(["b", "c"]);
  });

  it("follows the current length sort", () => {
    expect(buildFavoritesQueue(lessons, ["a", "c", "d"], "desc")).toEqual(["d", "c", "a"]);
    expect(buildFavoritesQueue(lessons, ["a", "c", "d"], "asc")).toEqual(["a", "c", "d"]);
  });

  it("builds nothing when there is no starred lesson yet", () => {
    expect(buildFavoritesQueue(lessons, [], "default")).toEqual([]);
    expect(buildFavoritesQueue(lessons, [], "desc")).toEqual([]);
  });

  it("drops starred ids that no longer exist (e.g. merged lessons)", () => {
    expect(buildFavoritesQueue(lessons, ["a", "khong-co", "d"], "default")).toEqual(["a", "d"]);
  });
});
