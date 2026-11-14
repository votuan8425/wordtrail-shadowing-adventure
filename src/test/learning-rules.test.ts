import { describe, expect, it } from "vitest";

import { pickDailyWords, wordsThisWeek } from "@/lib/learned-words";
import { nextJump, skip } from "@/lib/shadowing";

const learned = {
  가족: { vi: "gia đình", t: "Gia đình", d: "2026-11-14" },
  학교: { vi: "trường học", d: "2026-11-10" },
  밥: { vi: "cơm", d: "2026-11-01" },
  물: { vi: "nước", d: "2026-11-08" },
};

describe("Từ của ngày", () => {
  it("needs at least 3 learned words", () => {
    expect(pickDailyWords({ 가족: learned.가족, 밥: learned.밥 })).toEqual([]);
  });
  it("picks the same 3 words for the same day", () => {
    const a = pickDailyWords(learned, "2026-11-14");
    expect(a).toHaveLength(3);
    expect(pickDailyWords(learned, "2026-11-14")).toEqual(a);
  });
});

describe("Luyện dịch", () => {
  it("counts only words learned in the last 7 days", () => {
    const words = wordsThisWeek(learned, new Date("2026-11-14T12:00:00Z")).map((w) => w.kr);
    expect(words.sort()).toEqual(["가족", "물", "학교"].sort());
  });
});

describe("Shadowing player", () => {
  it("skips 5 seconds and clamps to the track", () => {
    expect(skip(10, 1, 60)).toBe(15);
    expect(skip(3, -1, 60)).toBe(0);
    expect(skip(58, 1, 60)).toBe(60);
  });
  it("jumps between selected lines and stops after the last unless looping", () => {
    const segs = [
      { s: 2, e: 4 },
      { s: 10, e: 12 },
    ];
    expect(nextJump(3, segs, false)).toBeNull();
    expect(nextJump(5, segs, false)).toBe(10);
    expect(nextJump(13, segs, false)).toBe("stop");
    expect(nextJump(13, segs, true)).toBe(2);
  });
});
