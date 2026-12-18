import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import vm from "node:vm";
import { describe, expect, it } from "vitest";

type Example = { kr: string; vi: string; g: string };
type Word = { kr: string; roman: string; vi: string; ex: Example[] };
type Topic = { id: string; words?: Word[] };

const html = readFileSync(resolve("public/hoc-tieng-han.html"), "utf8");
const topicsSource = /const TOPICS = (\[[\s\S]*?\n\]);/.exec(html)?.[1];
if (!topicsSource) throw new Error("Không đọc được danh sách chủ đề");
const topics = vm.runInNewContext(`(${topicsSource})`) as Topic[];
const sandbox = vm.createContext({ window: {} });
for (const file of [
  "kr-adjectives.js",
  "kr-topik-2.js",
  "kr-topik-500.js",
  "kr-topik-220.js",
]) {
  vm.runInContext(readFileSync(resolve("public", file), "utf8"), sandbox, {
    filename: file,
  });
}
const globals = sandbox["window"] as {
  KR_ADJ_TOPICS: Topic[];
  KR_TOPIK_I_2_WORDS: Word[];
  KR_TOPIK_500: Record<string, Word[]>;
  KR_TOPIK_220: Record<string, Word[]>;
};
const existingWords = [
  ...topics.flatMap((topic) => topic.words ?? []),
  ...globals.KR_ADJ_TOPICS.flatMap((topic) => topic.words ?? []),
  ...globals.KR_TOPIK_I_2_WORDS,
  ...Object.values(globals.KR_TOPIK_500).flat(),
];
const additionsByTopic = globals.KR_TOPIK_220;
const additions = Object.values(additionsByTopic).flat();

describe("Từ vựng bổ sung TOPIK cấp 1–2 đợt 2 (220 từ)", () => {
  it("thêm đủ 220 từ mới, phân bổ vào các topic theo nghĩa", () => {
    expect(additions).toHaveLength(220);
    const topicIds = new Set([
      ...topics.map((topic) => topic.id),
      ...globals.KR_ADJ_TOPICS.map((topic) => topic.id),
    ]);
    for (const topicId of Object.keys(additionsByTopic)) {
      expect(topicIds.has(topicId), `topic ${topicId} không tồn tại`).toBe(true);
    }
  });

  it("không lặp từ đã có trong các chủ đề từ vựng", () => {
    const known = new Set(existingWords.map((word) => word.kr));
    const added = new Set<string>();

    for (const word of additions) {
      expect(known.has(word.kr), `${word.kr} đã có sẵn`).toBe(false);
      expect(added.has(word.kr), `${word.kr} bị lặp trong danh sách mới`).toBe(false);
      added.add(word.kr);
    }
  });

  it("mọi từ mới có phiên âm, nghĩa, ví dụ dịch sang tiếng Việt và giải thích", () => {
    for (const word of additions) {
      expect(word.roman.trim(), `${word.kr}: phiên âm`).toBeTruthy();
      expect(word.vi.trim(), `${word.kr}: nghĩa`).toBeTruthy();
      expect(word.ex.length, `${word.kr}: ví dụ`).toBeGreaterThan(0);

      for (const example of word.ex) {
        expect(example.kr, `${word.kr}: câu tiếng Hàn`).toMatch(/[가-힣]/);
        expect(example.vi.trim(), `${word.kr}: bản dịch`).toBeTruthy();
        expect(example.g.trim(), `${word.kr}: giải thích`).toBeTruthy();
      }
    }
  });

  it("được gắn vào các topic tương ứng trong app", () => {
    expect(html).toContain('<script src="/kr-topik-220.js?v=1"></script>');
    expect(html).toContain("if(window.KR_TOPIK_220)");
  });
});
