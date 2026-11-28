import { describe, expect, it } from "vitest";

import type { ShadowingLesson } from "@/data/shadowing-lessons";
import { buildPlaylist, parseStoredTopics, toggleTopic } from "@/lib/shadowing";

const lesson = (id: string, topic: ShadowingLesson["topic"], end: number): ShadowingLesson => ({
  id,
  topic,
  title: id,
  audio: "",
  lines: [{ kr: "", vi: "", s: 0, e: end, w: [] }],
});

describe("toggleTopic", () => {
  it("adds a topic when absent and removes it when present", () => {
    expect(toggleTopic([], "an-uong")).toEqual(["an-uong"]);
    expect(toggleTopic(["an-uong", "mua-sam"], "an-uong")).toEqual(["mua-sam"]);
    expect(toggleTopic(["an-uong"], "doi-song")).toEqual(["an-uong", "doi-song"]);
  });

  it("never duplicates a topic", () => {
    expect(toggleTopic(["an-uong"], "an-uong")).toEqual([]);
  });
});

describe("parseStoredTopics", () => {
  it("keeps only known topic ids, in stored order", () => {
    expect(parseStoredTopics(["an-uong", "mua-sam"])).toEqual(["an-uong", "mua-sam"]);
    expect(parseStoredTopics(["an-uong", "khong-co", 42, null, "doi-song"])).toEqual([
      "an-uong",
      "doi-song",
    ]);
  });

  it("returns [] for anything that is not an array of topic ids", () => {
    expect(parseStoredTopics(null)).toEqual([]);
    expect(parseStoredTopics("an-uong")).toEqual([]);
    expect(parseStoredTopics({})).toEqual([]);
    expect(parseStoredTopics([])).toEqual([]);
  });
});

describe("favorite-topics playlist", () => {
  // Durations: a 30s, b 90s, c 60s, d 120s (desc order: d, b, c, a).
  const lessons = [
    lesson("a", "an-uong", 30),
    lesson("b", "mua-sam", 90),
    lesson("c", "an-uong", 60),
    lesson("d", "doi-song", 120),
  ];

  it("plays only the favorite topics, in the current list order", () => {
    expect(buildPlaylist(lessons, ["an-uong", "doi-song"], [], "default")).toEqual(["a", "c", "d"]);
    expect(buildPlaylist(lessons, ["an-uong", "doi-song"], [], "desc")).toEqual(["d", "c", "a"]);
  });

  it("keeps favorite lessons first inside the favorite-topics queue", () => {
    expect(buildPlaylist(lessons, ["an-uong", "doi-song"], ["d"], "default")).toEqual(["d", "a", "c"]);
  });

  it("builds nothing when there is no favorite topic yet", () => {
    expect(buildPlaylist(lessons, [], [], "default")).toEqual([]);
    expect(buildPlaylist(lessons, [], ["a"], "desc")).toEqual([]);
  });
});
