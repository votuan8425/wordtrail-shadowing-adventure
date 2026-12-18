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
for (const file of [
  "kr-synonyms.js",
  "kr-homonyms.js",
  "kr-related-examples.js",
  "example-romanization.js",
]) {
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
  it("mọi nghĩa khác có đủ bốn trường đúng ngôn ngữ, không bị tách thành ký tự", () => {
    for (const [kr, meanings] of Object.entries(globals.KR_HOM)) {
      for (const row of meanings) {
        expect(row, kr).toHaveLength(4);
        const [meaning = "", sentence = "", translation = "", roman = ""] = row;
        expect(meaning.trim().length, kr).toBeGreaterThan(1);
        expect(sentence, kr).toMatch(/[가-힣]/);
        expect(sentence.trim().length, kr).toBeGreaterThan(4);
        expect(translation, kr).not.toMatch(/[가-힣]/);
        expect(translation.trim().length, kr).toBeGreaterThan(4);
        expect(roman, kr).not.toMatch(/[가-힣]/);
        expect(roman.trim().length, kr).toBeGreaterThan(4);
      }
    }
  });

  it("thêm nghĩa khác giữ giải thích riêng thay vì nghĩa gốc của từ", () => {
    const escSource = /function escHtml\(s\)\{[\s\S]*?\n\}/.exec(html)?.[0];
    const formatSource = /function formatGrammar\(g\)\{[\s\S]*?\n\}/.exec(html)?.[0];
    const blockSource = /function synBlockHTML\(w\)\{[\s\S]*?\n\}/.exec(html)?.[0];
    if (!escSource || !formatSource || !blockSource)
      throw new Error("Không đọc được hàm thêm nghĩa khác");
    const added: { ex: { kr: string; g: string; extra: string }[] }[] = [];
    const context = vm.createContext({
      window: globals,
      relatedContent: () => null,
      synFindWord: () => ({}),
      synAddBtn: (word: { ex?: { kr: string; g: string; extra: string }[] }) => {
        if (word.ex) added.push({ ex: word.ex });
        return "";
      },
    });
    vm.runInContext(
      `${escSource}\n${formatSource}\n${blockSource}\nsynBlockHTML({kr:'고장',roman:'go-jang'});`,
      context,
    );
    const example = added[0]?.ex[0];
    expect(example?.kr).toBe("이 고장은 사과로 유명해요.");
    expect(example?.extra).toContain("vùng này (chủ đề)");
    expect(example?.extra).not.toContain("고장 (hư hỏng) + 은");
  });

  it.each([
    ["고장", "vùng, địa phương", "이 고장은 사과로 유명해요."],
    ["조상", "tượng (tượng điêu khắc)", "공원에 조상이 있어요."],
    ["가구", "hộ gia đình", "이 건물에는 열 가구가 살아요."],
    ["검사", "công tố viên", "제 형은 검사예요."],
    ["소식", "ăn ít (ăn lượng nhỏ)", "건강을 위해 소식을 해요."],
    ["봉투", "phong bì thư", "편지를 봉투에 넣었어요."],
  ])("%s giữ nghĩa và câu ví dụ hoàn chỉnh", (kr, meaning, sentence) => {
    const rows = globals.KR_HOM[kr];
    expect(rows).toHaveLength(1);
    expect(rows?.[0]?.slice(0, 2)).toEqual([meaning, sentence]);
    expect(globals.KR_HOM_GLOSS[sentence]?.trim().length).toBeGreaterThan(20);
  });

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
          const roman =
            example?.roman || (example ? globals.KR_EXAMPLE_ROMANIZATION[example.kr] : "");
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
