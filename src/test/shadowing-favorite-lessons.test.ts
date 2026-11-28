import { describe, expect, it } from "vitest";

import type { ShadowingLesson } from "@/data/shadowing-lessons";
import { buildFavoritesQueue, migrateFavorites } from "@/lib/shadowing";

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

describe("migrateFavorites", () => {
  it("maps merged-away ids to the merged lesson, without duplicates", () => {
    expect(migrateFavorites(["weather", "spring"])).toEqual(["doi-song-hang-ngay"]);
    expect(migrateFavorites(["doi-song-hang-ngay", "weather"])).toEqual(["doi-song-hang-ngay"]);
    expect(migrateFavorites(["cafe-order", "hiking"])).toEqual(["o-quan-ca-phe", "hiking"]);
  });

  it("maps the two earlier merges too", () => {
    expect(migrateFavorites(["podcast-seoul", "podcast-busan"])).toEqual(["podcast-seoul-busan"]);
    expect(migrateFavorites(["class-1", "class-2"])).toEqual(["basic-conversation"]);
  });

  it("keeps ids that were not merged", () => {
    expect(migrateFavorites(["hiking", "errands"])).toEqual(["hiking", "errands"]);
    expect(migrateFavorites([])).toEqual([]);
  });
});
