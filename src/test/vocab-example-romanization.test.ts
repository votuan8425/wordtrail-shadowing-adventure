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
  "kr-homonyms.js",
  "kr-adjectives.js",
  "kr-topik-2.js",
  "kr-topik-500.js",
  "kr-topik-220.js",
  "kr-foundation-words.js",
]) {
  vm.runInContext(readFileSync(resolve("public", file), "utf8"), sandbox, {
    filename: file,
  });
}
const globals = sandbox["window"] as {
  KR_EXAMPLE_ROMANIZATION: Record<string, string>;
  KR_RELATED_EXAMPLES: Record<string, { ex?: Example[] }>;
  KR_HOM: Record<string, [string, string, string, string][]>;
  KR_HOM_GLOSS: Record<string, string>;
  KR_ADJ_TOPICS: Topic[];
  KR_TOPIK_I_2_WORDS: Word[];
  KR_TOPIK_500: Record<string, Word[]>;
  KR_TOPIK_220: Record<string, Word[]>;
  KR_FOUNDATION_WORDS: Record<string, Word[]>;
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
  ...Object.entries(globals.KR_TOPIK_220).flatMap(([topicId, words]) =>
    words.map((word) => ({ topicId, word })),
  ),
  ...Object.entries(globals.KR_FOUNDATION_WORDS).flatMap(([topicId, words]) =>
    words.map((word) => ({ topicId, word })),
  ),
];

const normalizeRomanKey = (value: string) =>
  value.trim().replace(/\s+/g, " ").replace(/[.!?]+$/, "");
const normalizedRomanization = new Map(
  Object.entries(globals.KR_EXAMPLE_ROMANIZATION).map(([kr, roman]) => [
    normalizeRomanKey(kr),
    roman,
  ]),
);
const exampleRoman = (example: Example) =>
  example.roman?.trim() ||
  globals.KR_EXAMPLE_ROMANIZATION[example.kr]?.trim() ||
  normalizedRomanization.get(normalizeRomanKey(example.kr))?.trim();

type CoverageRow = { head: string; example: Example };
const coverageRows: CoverageRow[] = [
  ...allWords.flatMap(({ word }) =>
    word.ex.map((example) => ({ head: word.kr, example })),
  ),
  ...Object.entries(globals.KR_RELATED_EXAMPLES).flatMap(([head, related]) =>
    (related.ex ?? []).map((example) => ({ head, example })),
  ),
  ...Object.entries(globals.KR_HOM).flatMap(([head, senses]) =>
    senses.map(([, kr, vi, roman]) => ({
      head,
      example: { kr, vi, roman, g: globals.KR_HOM_GLOSS[kr] ?? "" },
    })),
  ),
];

const particles = [
  "에서는", "에서", "에게서", "한테서", "으로부터", "로부터", "에게", "한테",
  "께서", "께", "으로", "로", "이랑", "랑", "하고", "보다", "처럼", "만큼",
  "마다", "조차", "마저", "밖에", "부터", "까지", "들이", "들을", "들과", "들",
  "님이", "님", "은", "는", "이", "가", "을", "를", "에", "의", "도", "만",
  "와", "과", "이나", "나", "든지", "라도", "이며", "이고",
].sort((a, b) => b.length - a.length);
const endings = [
  "입니다", "이에요", "예요", "습니다", "했어요", "았어요", "었어요", "해요",
  "아요", "어요", "하세요", "세요", "십시오", "합시다", "거예요", "네요", "군요",
  "잖아요", "지만", "니까", "려고", "면서", "다가", "거나", "도록", "해야",
  "하지", "하고", "하면", "해서", "해", "게", "지", "고", "서", "면", "러",
  "며", "자", "요", "다", "까", "니", "네", "군", "죠", "래요", "대요", "라서",
  "이라서", "아서", "어서", "여서", "으면", "는", "은", "을", "던", "인", "한",
  "할", "된", "될",
].sort((a, b) => b.length - a.length);
const irregularLemmas: [string, string][] = [
  ["봤", "보다"], ["봐", "보다"], ["갔", "가다"], ["줬", "주다"],
  ["걸려", "걸리다"], ["보냈", "보내다"], ["썼", "쓰다"], ["났", "나다"],
  ["탈", "타다"], ["낼", "내다"], ["더워", "덥다"], ["와서", "오다"],
  ["살", "사다"], ["저으", "젓다"], ["꺼야", "끄다"], ["해서", "하다"],
  ["떠", "뜨다"], ["합니다", "하다"], ["할", "하다"], ["해", "하다"],
  ["했", "하다"],
];
const grammarOnlyChunks = new Set([
  "가정:봅시다",
  "그릇:아닙니다",
  "사다:수",
  "사다:있는",
  "사다:하지",
  "볶다:달라고",
]);

function chunkStems(chunk: string) {
  const stems = new Set([chunk]);
  let stem = chunk;
  for (;;) {
    const suffix = [...particles, ...endings].find(
      (candidate) => stem.endsWith(candidate) && stem.length > candidate.length,
    );
    if (!suffix) break;
    stem = stem.slice(0, -suffix.length);
    stems.add(stem);
  }
  return stems;
}

function glossLabels(g: string) {
  return g
    .split(/\.\s+/)
    .map((clause) => /^([^:]+):/.exec(clause.trim())?.[1]?.trim())
    .filter((label): label is string => Boolean(label && /[가-힣]/.test(label)));
}

function chunkCovered({ head, example }: CoverageRow, chunk: string) {
  if (grammarOnlyChunks.has(`${head}:${chunk}`)) return true;
  const stems = chunkStems(chunk);
  const labels = [...glossLabels(example.g), head];
  if ([...stems].some((stem) => stem && (example.g.includes(stem) || head.includes(stem)))) {
    return true;
  }
  if (
    labels.some((label) =>
      [...stems].some((stem) => stem && (stem.includes(label) || label.includes(stem))),
    )
  ) {
    return true;
  }
  if (
    irregularLemmas.some(
      ([surface, lemma]) =>
        chunk.startsWith(surface) && (example.g.includes(lemma) || head.includes(lemma)),
    )
  ) {
    return true;
  }
  // Dạng chia bất quy tắc của headword/nhãn gloss thường giữ âm tiết đầu
  // (vd 즐거운/즐겁다, 어두워서/어둡다); 우산/학교 không khớp nhãn nào theo cách này.
  return labels.some((label) => label.length >= 2 && label[0] === chunk[0]);
}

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
        const roman = exampleRoman(example);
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
        const roman = exampleRoman(example);
        expect(roman, `${kr} thiếu phiên âm ví dụ "${example.kr}"`).toBeTruthy();
      }
    }
  });

  it("tra phiên âm bền với lệch khoảng trắng/dấu câu và thẻ dữ liệu đã tăng phiên bản cache", () => {
    expect(html).toContain("function exampleRomanization(e)");
    expect(html).toContain("replace(/\\s+/g,' ')");
    expect(
      exampleRoman({
        kr: "친구에게  우산을 빌려줬어요",
        vi: "",
        g: "",
      }),
    ).toBe("chin-ku-e-ke u-sa-nưl bil-lyơ-chwơ-ssơ-yo.");
    const root = readFileSync(resolve("src/routes/__root.tsx"), "utf8");
    const version = (source: string, pattern: RegExp) =>
      Number(pattern.exec(source)?.[1] ?? 0);
    expect(version(root, /hoc-tieng-han\.html\?v=(\d+)/)).toBeGreaterThanOrEqual(29);
    expect(version(html, /example-romanization\.js\?v=(\d+)/)).toBeGreaterThanOrEqual(6);
    expect(version(html, /kr-related-examples\.js\?v=(\d+)/)).toBeGreaterThanOrEqual(3);
    expect(version(html, /kr-adjectives\.js\?v=(\d+)/)).toBeGreaterThanOrEqual(2);
    expect(version(html, /kr-topik-2\.js\?v=(\d+)/)).toBeGreaterThanOrEqual(2);
    expect(version(html, /kr-topik-500\.js\?v=(\d+)/)).toBeGreaterThanOrEqual(2);
    expect(version(html, /kr-topik-220\.js\?v=(\d+)/)).toBeGreaterThanOrEqual(1);
  });

  it("mọi cụm từ nội dung trong ví dụ đều có gloss hoặc là headword", () => {
    const missing: string[] = [];
    for (const row of coverageRows) {
      expect(row.example.vi.trim(), `${row.head} dịch ví dụ`).toBeTruthy();
      expect(row.example.g.trim(), `${row.head} giải thích ví dụ`).toBeTruthy();
      expect(exampleRoman(row.example), `${row.head} phiên âm ví dụ`).toBeTruthy();
      for (const rawChunk of row.example.kr.split(/\s+/)) {
        const chunk = rawChunk.replace(/^[.,!?~"“”‘’()[\]]+|[.,!?~"“”‘’()[\]]+$/g, "");
        if (/[가-힣]/.test(chunk) && !chunkCovered(row, chunk)) {
          missing.push(`${row.head} | ${row.example.kr} | thiếu gloss: ${chunk}`);
        }
      }
    }
    expect(coverageRows.length).toBeGreaterThan(2700);
    expect(missing).toEqual([]);
  });
});
