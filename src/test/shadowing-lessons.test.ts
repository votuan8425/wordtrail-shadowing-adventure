import { describe, expect, it } from "vitest";

import { SHADOWING_LESSONS } from "@/data/shadowing-lessons";

describe("shadowing lessons", () => {
  it("has no duplicate lessons", () => {
    const ids = SHADOWING_LESSONS.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
    const openings = SHADOWING_LESSONS.map((l) => l.lines.slice(0, 5).map((x) => x.kr).join("|"));
    expect(new Set(openings).size).toBe(openings.length);
  });

  it("keeps every line and word in time order", () => {
    for (const lesson of SHADOWING_LESSONS) {
      lesson.lines.forEach((line, i) => {
        expect(line.e).toBeGreaterThanOrEqual(line.s);
        if (i > 0) expect(line.s).toBeGreaterThanOrEqual(lesson.lines[i - 1]?.s ?? 0);
      });
    }
  });
});
