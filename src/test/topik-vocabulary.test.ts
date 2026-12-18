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
for (const file of ["kr-adjectives.js", "kr-topik-2.js"]) {
  vm.runInContext(readFileSync(resolve("public", file), "utf8"), sandbox, {
    filename: file,
  });
}
const globals = sandbox["window"] as {
  KR_ADJ_TOPICS: Topic[];
  KR_TOPIK_I_2_WORDS: Word[];
};
const existingWords = [
  ...topics.flatMap((topic) => topic.words ?? []),
  ...globals.KR_ADJ_TOPICS.flatMap((topic) => topic.words ?? []),
];
const additions = globals.KR_TOPIK_I_2_WORDS;

describe("Từ vựng bổ sung TOPIK I cấp 2", () => {
  it("thêm đủ 75 từ mới vào chủ đề TOPIK I", () => {
    expect(additions).toHaveLength(75);
    expect(topics.find((topic) => topic.id === "topik1")?.words).toHaveLength(100);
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

  it("được gắn thêm vào đúng chủ đề TOPIK I mà không thay đổi danh sách gốc", () => {
    expect(html).toContain(
      'if(topikI && window.KR_TOPIK_I_2_WORDS) topikI.words.push(...window.KR_TOPIK_I_2_WORDS);',
    );
    expect(html).toContain('<script src="/kr-topik-2.js?v=3"></script>');
  });
});