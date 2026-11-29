import { describe, expect, it } from "vitest";

import { SHADOWING_LESSONS } from "@/data/shadowing-lessons";
import {
  SHADOWING_TOPICS,
  activeLineIndex,
  lessonDuration,
  segmentsFor,
  sortLessons,
  wordProgress,
} from "@/lib/shadowing";

describe("shadowing lessons", () => {
  it("has no duplicate lessons", () => {
    const ids = SHADOWING_LESSONS.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
    const openings = SHADOWING_LESSONS.map((l) => l.lines.slice(0, 5).map((x) => x.kr).join("|"));
    expect(new Set(openings).size).toBe(openings.length);
  });

  it("shows exactly the transcript words on screen", () => {
    for (const lesson of SHADOWING_LESSONS) {
      for (const line of lesson.lines) {
        expect(line.w.map(([word]) => word).join(" ")).toBe(line.kr);
      }
    }
  });

  it("keeps lines from overlapping in time", () => {
    for (const lesson of SHADOWING_LESSONS) {
      lesson.lines.forEach((line, i) => {
        expect(line.e).toBeGreaterThan(line.s);
        if (i > 0) expect(line.s).toBeGreaterThanOrEqual(lesson.lines[i - 1]?.e ?? 0);
      });
    }
  });

  it("keeps every word inside its line, in order", () => {
    for (const lesson of SHADOWING_LESSONS) {
      for (const line of lesson.lines) {
        let prevEnd = line.s;
        for (const [, start, end] of line.w) {
          expect(start).toBeGreaterThanOrEqual(prevEnd);
          expect(end).toBeGreaterThan(start);
          expect(end).toBeLessThanOrEqual(line.e);
          prevEnd = end;
        }
      }
    }
  });
});

describe("karaoke timing", () => {
  const lines = SHADOWING_LESSONS[0]!.lines;

  it("has no active line before the first one starts", () => {
    expect(activeLineIndex(lines, lines[0]!.s - 0.01)).toBe(-1);
  });

  it("stays on a line through the pause after it", () => {
    expect(activeLineIndex(lines, lines[1]!.s - 0.01)).toBe(0);
    expect(activeLineIndex(lines, lines[1]!.s)).toBe(1);
  });

  it("fills a word from 0 to 1 across its duration", () => {
    expect(wordProgress(1, 2, 3)).toBe(0);
    expect(wordProgress(2.5, 2, 3)).toBe(0.5);
    expect(wordProgress(4, 2, 3)).toBe(1);
  });
});

describe("playing selected lines", () => {
  const line = (s: number, e: number) => ({ kr: "", vi: "", s, e, w: [] });
  const lines = [line(0, 2), line(3, 5), line(6, 8), line(9, 11)];

  it("keeps the pause between neighbouring lines", () => {
    expect(segmentsFor(lines, [1, 0])).toEqual([{ s: 0, e: 5 }]);
  });

  it("skips lines that were not chosen", () => {
    expect(segmentsFor(lines, [0, 2, 3])).toEqual([
      { s: 0, e: 2 },
      { s: 6, e: 11 },
    ]);
  });
});

describe("topics and length sort", () => {
  const ids = (ls: { id: string }[]) => ls.map((l) => l.id);
  const byId = (id: string) => SHADOWING_LESSONS.find((l) => l.id === id)!;

  it("gives every lesson a valid topic and every topic a lesson", () => {
    const topicIds = SHADOWING_TOPICS.map((t) => t.id);
    for (const l of SHADOWING_LESSONS) expect(topicIds).toContain(l.topic);
    for (const t of topicIds) expect(SHADOWING_LESSONS.some((l) => l.topic === t)).toBe(true);
    const counts = topicIds.map((t) => SHADOWING_LESSONS.filter((l) => l.topic === t).length);
    expect(counts).toEqual([8, 6, 4, 2, 3, 1, 3]);
  });

  it("measures length as the end of the last line, 0 when empty", () => {
    // Updated 2026-11-28 after the gap cut (step 2): long silent gaps
    // between lines were cut to 1.0s, so both lessons got shorter.
    // Updated 2026-11-29 after the batch-3 gap cut (qa_batch3.py):
    // one silent gap in errands was cut to 1.0s (-0.46s).
    expect(lessonDuration(byId("errands"))).toBeCloseTo(278.16);
    expect(lessonDuration(byId("hiking"))).toBeCloseTo(138.85);
    expect(lessonDuration({ lines: [] })).toBe(0);
  });

  it("always puts favorites first, even the longest before the shortest", () => {
    for (const order of ["default", "asc", "desc"] as const) {
      const out = ids(sortLessons(SHADOWING_LESSONS, ["errands"], order));
      expect(out[0]).toBe("errands");
      expect(out.indexOf("errands")).toBeLessThan(out.indexOf("hiking"));
    }
  });

  it("sorts by length within each group", () => {
    const favs = ["errands", "hiking", "street-friends"];
    for (const order of ["asc", "desc"] as const) {
      const out = sortLessons(SHADOWING_LESSONS, favs, order);
      const sign = order === "asc" ? 1 : -1;
      for (const group of [out.slice(0, 3), out.slice(3)]) {
        for (let i = 1; i < group.length; i++) {
          expect(sign * (lessonDuration(group[i]!) - lessonDuration(group[i - 1]!))).toBeGreaterThanOrEqual(0);
        }
      }
      expect(ids(out.slice(0, 3)).sort()).toEqual([...favs].sort());
    }
  });

  it("keeps original order by default", () => {
    expect(ids(sortLessons(SHADOWING_LESSONS, [], "default"))).toEqual(ids(SHADOWING_LESSONS));
    const out = ids(sortLessons(SHADOWING_LESSONS, ["hiking"], "default"));
    expect(out).toEqual(["hiking", ...ids(SHADOWING_LESSONS).filter((x) => x !== "hiking")]);
  });
});
