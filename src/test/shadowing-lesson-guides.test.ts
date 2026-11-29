import { describe, expect, it } from "vitest";

import { SHADOWING_LESSONS } from "@/data/shadowing-lessons";
import { SHADOWING_LESSON_GUIDES, getLessonGuide } from "@/data/shadowing-lesson-guides";

describe("shadowing lesson guides", () => {
  it("covers every lesson (27/27)", () => {
    expect(Object.keys(SHADOWING_LESSON_GUIDES).length).toBe(SHADOWING_LESSONS.length);
    expect(Object.keys(SHADOWING_LESSON_GUIDES).length).toBe(27);
    for (const lesson of SHADOWING_LESSONS) {
      expect(SHADOWING_LESSON_GUIDES[lesson.id]).toBeDefined();
    }
  });

  it("uses only lesson ids that exist", () => {
    const ids = new Set(SHADOWING_LESSONS.map((l) => l.id));
    for (const guide of Object.values(SHADOWING_LESSON_GUIDES)) {
      expect(ids.has(guide.lessonId)).toBe(true);
      expect(Object.keys(SHADOWING_LESSON_GUIDES)).toContain(guide.lessonId);
    }
  });

  it("copies every guide sentence verbatim from its lesson", () => {
    for (const guide of Object.values(SHADOWING_LESSON_GUIDES)) {
      const lesson = SHADOWING_LESSONS.find((l) => l.id === guide.lessonId)!;
      for (const s of guide.sentences) {
        // kr + vi must match ONE line of the lesson, together.
        expect(lesson.lines.some((line) => line.kr === s.kr && line.vi === s.vi)).toBe(true);
      }
    }
  });

  it("keeps every vocab word inside its own sentence and every guide to 1–10 sentences", () => {
    for (const guide of Object.values(SHADOWING_LESSON_GUIDES)) {
      expect(guide.sentences.length).toBeGreaterThanOrEqual(1);
      expect(guide.sentences.length).toBeLessThanOrEqual(10);
      for (const s of guide.sentences) {
        expect(s.usage.trim().length).toBeGreaterThan(0);
        expect(s.vocab.length).toBeLessThanOrEqual(4);
        for (const v of s.vocab) {
          expect(s.kr).toContain(v.word);
          expect(v.meaning.trim().length).toBeGreaterThan(0);
        }
        if (s.verb) expect(s.verb.form.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("returns the di-cho guide and undefined for an unknown id", () => {
    const guide = getLessonGuide("di-cho");
    expect(guide?.lessonId).toBe("di-cho");
    expect(guide?.sentences.length).toBe(10);
    expect(getLessonGuide("khong-co-bai-nay")).toBeUndefined();
  });
});
