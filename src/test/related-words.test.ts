import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import vm from "node:vm";
import { describe, expect, it } from "vitest";

type Example = { kr: string; vi: string; roman?: string; g?: string };
type Word = { kr: string; vi: string; ex: Example[] };
type Topic = { words?: Word[] };
type RelatedRow = [kr: string, vi: string, roman: string, note?: string];
type RelatedContent = { note?: string; ex: Example[] };

const html = readFileSync(resolve("public/hoc-tieng-han.html"), "utf8");
const topicsSource = /const TOPICS = (\[[\s\S]*?\n\]);/.exec(html)?.[1];
if (!topicsSource) throw new Error("Không đọc được danh sách chủ đề");
const topics = vm.runInNewContext(`(${topicsSource})`) as Topic[];

const sandbox = vm.createContext({ window: {} });
for (const file of ["kr-synonyms.js", "kr-homonyms.js", "kr-related-examples.js", "example-romanization.js"]) {
  vm.runInContext(readFileSync(resolve("public", file), "utf8"), sandbox, { filename: file });
}
const globals = sandbox["window"] as {
  KR_SYN: Record<string, { s?: RelatedRow[]; a?: RelatedRow[] }>;
  KR_HOM: Record<string, string[][]>;
  KR_RELATED_EXAMPLES: Record<string, RelatedContent>;
  KR_HOM_GLOSS: Record<string, string>;
  KR_EXAMPLE_ROMANIZATION: Record<string, string>;
};

const knownWords = new Map<string, Word>();
for (const topic of topics) {
  for (const word of topic.words ?? []) {
    if (!knownWords.has(word.kr)) knownWords.set(word.kr, word);
  }
}

describe("Từ liên quan được thêm vào buổi học", () => {
  it("mọi từ đồng nghĩa và trái nghĩa đều có ví dụ, phiên âm và giải thích", () => {
    for (const [base, groups] of Object.entries(globals.KR_SYN)) {
      for (const type of ["s", "a"] as const) {
        for (const [kr] of groups[type] ?? []) {
          const examples = knownWords.get(kr)?.ex ?? globals.KR_RELATED_EXAMPLES[kr]?.ex;
          expect(examples, `${base} → ${kr}`).toBeDefined();
          expect(examples?.length, `${base} → ${kr}`).toBeGreaterThan(0);
          const example = examples?.[0];
          expect(example?.kr.trim(), `${base} → ${kr}: câu ví dụ`).toBeTruthy();
          expect(example?.vi.trim(), `${base} → ${kr}: bản dịch`).toBeTruthy();
          const roman = example?.roman || (example ? globals.KR_EXAMPLE_ROMANIZATION[example.kr] : "");
          expect(roman?.trim(), `${base} → ${kr}: phiên âm`).toBeTruthy();
          expect(example?.g?.trim(), `${base} → ${kr}: giải thích`).toBeTruthy();
        }
      }
    }
  });

  it("mọi ví dụ của nghĩa khác đều có giải thích khi được thêm vào buổi học", () => {
    for (const [kr, meanings] of Object.entries(globals.KR_HOM)) {
      for (const [, sentence] of meanings) {
        if (!sentence) throw new Error(`${kr}: nghĩa khác thiếu câu ví dụ`);
        expect(globals.KR_HOM_GLOSS[sentence]?.trim(), `${kr}: ${sentence}`).toBeTruthy();
      }
    }
  });
});
