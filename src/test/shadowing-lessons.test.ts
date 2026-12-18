import { describe, expect, it } from "vitest";

import { SHADOWING_LESSONS } from "@/data/shadowing-lessons";
import {
  SHADOWING_TOPICS,
  activeLineIndex,
  formatTime,
  lessonDuration,
  nextJump,
  segmentResumeTarget,
  segmentsFor,
  sortLessons,
  wordProgress,
} from "@/lib/shadowing";

describe("shadowing lessons", () => {
  it("has no duplicate lessons", () => {
    const ids = SHADOWING_LESSONS.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
    const openings = SHADOWING_LESSONS.map((l) =>
      l.lines
        .slice(0, 5)
        .map((x) => x.kr)
        .join("|"),
    );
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
          expect(
            sign * (lessonDuration(group[i]!) - lessonDuration(group[i - 1]!)),
          ).toBeGreaterThanOrEqual(0);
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

describe("audit fixes 2026-12-18", () => {
  it("gives long words a minimum karaoke display window (M11)", () => {
    // 감사합니다 compressed into 0.12s: fill must not finish at the measured end.
    expect(wordProgress(0.12, 0, 0.12, "감사합니다.")).toBeLessThan(1);
    expect(wordProgress(0.3, 0, 0.12, "감사합니다.")).toBe(1);
    // Short words keep their measured window.
    expect(wordProgress(0.12, 0, 0.12, "네,")).toBe(1);
    expect(wordProgress(2.5, 2, 3, "감사합니다.")).toBe(0.5);
  });

  it("formats hour-plus totals as h:mm:ss (S4)", () => {
    expect(formatTime(65)).toBe("1:05");
    expect(formatTime(3599)).toBe("59:59");
    expect(formatTime(11923)).toBe("3:18:43");
  });

  it("resumes segment playback at the next segment, not the first (S3)", () => {
    const segments = [
      { s: 0, e: 2 },
      { s: 6, e: 8 },
    ];
    expect(segmentResumeTarget(1, segments)).toBeNull();
    expect(segmentResumeTarget(4, segments)).toBe(6);
    expect(segmentResumeTarget(9, segments)).toBe(0);
    expect(segmentResumeTarget(4, [])).toBeNull();
  });

  it("widens the segment end margin at higher playback rates (S3)", () => {
    const segments = [{ s: 0, e: 10 }];
    // 30ms before the end: still inside at 1x, already jumping at 1.5x.
    expect(nextJump(9.97, segments, false, 1)).toBeNull();
    expect(nextJump(9.97, segments, false, 1.5)).toBe("stop");
  });

  it("has no known transcript spelling errors left (M8)", () => {
    const all = SHADOWING_LESSONS.flatMap((l) => l.lines.map((x) => x.kr)).join("\n");
    for (const wrong of [
      "배개",
      "모둠 회의",
      "덕분해요",
      "시트에요",
      "자리에요",
      "재림 이에요",
      "얼마에요",
    ]) {
      expect(all).not.toContain(wrong);
    }
    expect(all).toContain("베개");
    expect(all).toContain("모둠회 중자");
  });
});
