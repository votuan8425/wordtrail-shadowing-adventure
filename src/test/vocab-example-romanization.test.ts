import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import vm from "node:vm";
import { describe, expect, it } from "vitest";

type Example = { kr: string; vi: string; g: string; roman?: string };
type Word = { kr: string; roman: string; vi: string; ex: Example[] };
type Topic = { id: string; type?: string; words?: Word[] };

const html = readFileSync(resolve("public/hoc-tieng-han.html"), "utf8");
const topicsSource = /const TOPICS = (\[[\s\S]*?\n\]);/.exec(html)?.[1];
if (!topicsSource) throw new Error("Không đọc được danh sách chủ đề");
const topics = vm.runInNewContext(`(${topicsSource})`) as Topic[];

const sandbox = vm.createContext({ window: {} });
for (const file of [
  "example-romanization.js",
  "kr-related-examples.js",
  "kr-adjectives.js",
  "kr-topik-2.js",
  "kr-topik-500.js",
]) {
  vm.runInContext(readFileSync(resolve("public", file), "utf8"), sandbox, {
    filename: file,
  });
}
const globals = sandbox["window"] as {
  KR_EXAMPLE_ROMANIZATION: Record<string, string>;
  KR_RELATED_EXAMPLES: Record<string, { ex?: Example[] }>;
  KR_ADJ_TOPICS: Topic[];
  KR_TOPIK_I_2_WORDS: Word[];
  KR_TOPIK_500: Record<string, Word[]>;
};

const allWords: { topicId: string; word: Word }[] = [
  ...topics
    .filter((topic) => topic.type !== "table")
    .flatMap((topic) =>
      (topic.words ?? []).map((word) => ({ topicId: topic.id, word })),
    ),
  ...globals.KR_ADJ_TOPICS.flatMap((topic) =>
    (topic.words ?? []).map((word) => ({ topicId: topic.id, word })),
  ),
  ...globals.KR_TOPIK_I_2_WORDS.map((word) => ({ topicId: "topik1", word })),
  ...Object.entries(globals.KR_TOPIK_500).flatMap(([topicId, words]) =>
    words.map((word) => ({ topicId, word })),
  ),
];

describe("Phiên âm ví dụ từ vựng", () => {
  it("mọi mục từ có phiên âm, nghĩa và ít nhất một ví dụ", () => {
    expect(allWords.length).toBeGreaterThan(1400);
    for (const { topicId, word } of allWords) {
      expect(word.kr.trim(), `${topicId}: từ`).toBeTruthy();
      expect(word.roman.trim(), `${topicId}:${word.kr} phiên âm`).toBeTruthy();
      expect(word.vi.trim(), `${topicId}:${word.kr} nghĩa`).toBeTruthy();
      expect(word.ex.length, `${topicId}:${word.kr} ví dụ`).toBeGreaterThan(0);
    }
  });

  it("mọi câu ví dụ có dịch, giải thích và phiên âm hiển thị được", () => {
    let examples = 0;
    for (const { topicId, word } of allWords) {
      for (const example of word.ex) {
        examples++;
        expect(example.kr.trim(), `${topicId}:${word.kr} ví dụ`).toBeTruthy();
        expect(
          example.vi.trim(),
          `${topicId}:${word.kr} dịch ví dụ`,
        ).toBeTruthy();
        expect(
          example.g.trim(),
          `${topicId}:${word.kr} giải thích ví dụ`,
        ).toBeTruthy();
        const roman =
          example.roman?.trim() ||
          globals.KR_EXAMPLE_ROMANIZATION[example.kr]?.trim();
        expect(
          roman,
          `${topicId}:${word.kr} thiếu phiên âm ví dụ "${example.kr}"`,
        ).toBeTruthy();
      }
    }
    expect(examples).toBeGreaterThan(2000);
  });

  it("ví dụ của từ liên quan cũng có phiên âm", () => {
    for (const [kr, related] of Object.entries(globals.KR_RELATED_EXAMPLES)) {
      for (const example of related.ex ?? []) {
        const roman =
          example.roman?.trim() ||
          globals.KR_EXAMPLE_ROMANIZATION[example.kr]?.trim();
        expect(roman, `${kr} thiếu phiên âm ví dụ "${example.kr}"`).toBeTruthy();
      }
    }
  });
});
