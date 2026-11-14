import { describe, expect, it } from "vitest";

import { SHADOWING_LESSONS } from "@/data/shadowing-lessons";
import { activeLineIndex, segmentsFor, wordProgress } from "@/lib/shadowing";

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
