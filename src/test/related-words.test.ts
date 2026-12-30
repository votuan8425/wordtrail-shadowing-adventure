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
  "kr-adjectives.js",
  "kr-topik-2.js",
  "kr-topik-500.js",
  "kr-topik-220.js",
  "kr-foundation-words.js",
  "kr-gloss-words.js",
  "kr-exam-words.js",
  "kr-phrase-split.js",
]) {
  vm.runInContext(readFileSync(resolve("public", file), "utf8"), sandbox, { filename: file });
}
const globals = sandbox["window"] as {
  KR_SYN: Record<string, { s?: RelatedRow[]; a?: RelatedRow[] }>;
  KR_HOM: Record<string, string[][]>;
  KR_RELATED_EXAMPLES: Record<string, RelatedContent>;
  KR_HOM_GLOSS: Record<string, string>;
  KR_EXAMPLE_ROMANIZATION: Record<string, string>;
  KR_ADJ_TOPICS: Topic[];
  KR_TOPIK_I_2_WORDS: Word[];
  KR_TOPIK_500: Record<string, Word[]>;
  KR_TOPIK_220: Record<string, Word[]>;
  KR_FOUNDATION_WORDS: Record<string, Word[]>;
  KR_GLOSS_WORDS: Record<string, Word[]>;
  KR_EXAM_WORDS: Record<string, Word[]>;
  KR_PHRASE_SPLIT: { newWords: Record<string, string[][]> };
};

const knownWords = new Map<string, Word>();
const allTopics: Topic[] = [
  ...topics,
  ...globals.KR_ADJ_TOPICS,
  { words: globals.KR_TOPIK_I_2_WORDS },
  ...Object.values(globals.KR_TOPIK_500).map((words) => ({ words })),
  ...Object.values(globals.KR_TOPIK_220).map((words) => ({ words })),
  ...Object.values(globals.KR_FOUNDATION_WORDS).map((words) => ({ words })),
  ...Object.values(globals.KR_GLOSS_WORDS).map((words) => ({ words })),
  ...Object.values(globals.KR_EXAM_WORDS).map((words) => ({ words })),
];
// Từ thành phần mới từ tách cụm (vd 사무소 từ 관리 사무소) cũng là mục thật trong kho.
for (const rows of Object.values(globals.KR_PHRASE_SPLIT.newWords)) {
  for (const [kr, , vi, exKr, exVi, exRoman, g] of rows) {
    if (kr && !knownWords.has(kr))
      knownWords.set(kr, { kr, vi: vi ?? "", ex: [{ kr: exKr ?? "", vi: exVi ?? "", roman: exRoman ?? "", g: g ?? "" }] });
  }
}
for (const topic of allTopics) {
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
    // formatGrammar dựng mỗi mục gloss qua glossClauseItems/glossItemHTML
    // (kèm nút +); trích cả hai hàm thật, chỉ stub phần suy dạng gốc/thêm từ
    // (đã có test riêng gloss-add-learned).
    const clauseSource = /function glossClauseItems\(clause, suffix\)\{[\s\S]*?\n\}/.exec(html)?.[0];
    // glossClauseItems dùng GLOSS_GRAMMAR_HEADS (audit 28/12): trích cả
    // hằng số thật thay vì stub, đúng kiến trúc runtime.
    const grammarHeadsSource = /const GLOSS_GRAMMAR_HEADS = new Set\([\s\S]*?\);/.exec(html)?.[0];
    const dedupeSource = /function dedupeGlossItems\(items\)\{[\s\S]*?\n\}/.exec(html)?.[0];
    const itemSource = /function glossItemHTML\(item\)\{[\s\S]*?\n\}/.exec(html)?.[0];
    const btnSource = /function glossAddBtnHTML\(add\)\{[\s\S]*?\n\}/.exec(html)?.[0];
    if (!escSource || !formatSource || !blockSource || !clauseSource || !grammarHeadsSource || !dedupeSource || !itemSource || !btnSource)
      throw new Error("Không đọc được hàm thêm nghĩa khác");
    const added: { ex: { kr: string; g: string; extra: string }[] }[] = [];
    const context = vm.createContext({
      window: globals,
      _formatGrammarCache: new Map(),
      krGlossHeadHTML: () => null,
      glossAddTarget: () => null,
      glossTokenInfo: () => null,
      glossAllDict: () => ({}),
      // Helper tách bạch từ vựng/ngữ pháp (29/12/2026): stub đúng hành vi
      // cần cho ca này — bỏ ghi chú vai trò tiểu từ khỏi nghĩa mục từ.
      glossMeaningIsGrammarOnly: () => false,
      glossPureMeaning: (m: string) =>
        String(m).replace(/\s*\((chủ đề|chủ ngữ|tân ngữ)\)/g, ""),
      glossCanonical: () => null,
      glossStripParticleChain: () => null,
      glossKnownWord: () => false,
      glossPhraseUnits: () => null,
      krDeriveCopula: () => null,
      krDeriveHead: () => null,
      examWordIsLearned: () => false,
      wordIdentity: (x: { kr: string }) => x.kr,
      relatedContent: () => null,
      synFindWord: () => ({}),
      cleanVocabItem: (it: unknown) => it,
      aliasKr: (kr: string) => kr,
      HOMONYM_SENSES: {},
      senseKeyOf: () => "",
      splitGlossHTML: (e: { g: string }) =>
        (context as unknown as { formatGrammar: (g: string) => string }).formatGrammar(e.g),
      synAddBtn: (word: { ex?: { kr: string; g: string; extra: string }[] }) => {
        if (word.ex) added.push({ ex: word.ex });
        return "";
      },
    });
    vm.runInContext(
      `${escSource}\n${grammarHeadsSource}\n${btnSource}\n${itemSource}\n${clauseSource}\n${dedupeSource}\n${formatSource}\n${blockSource}\nsynBlockHTML({kr:'고장',roman:'go-jang'});`,
      context,
    );
    const example = added[0]?.ex[0];
    expect(example?.kr).toBe("이 고장은 사과로 유명해요.");
    expect(example?.extra).toContain("vùng này");
    expect(example?.extra).not.toContain("(chủ đề)");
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

describe("Thêm thẻ từ liên quan mở đúng nghĩa", () => {
  it("headword cùng chữ khác nghĩa không bị mở sai thẻ", () => {
    const fnSource = /function relatedContent\(k\)\{[\s\S]*?\n\}/.exec(html)?.[0];
    const findSource = /function synFindWord\(k,v,r\)\{[\s\S]*?\n\}/.exec(html)?.[0];
    if (!fnSource || !findSource) throw new Error("Không đọc được synFindWord");
    const stubTopics = [
        { id: "dongtu", words: [
          { kr: "차다", vi: "đá (bóng)", ex: [] },
          { kr: "쓰다", vi: "viết", ex: [] },
          { kr: "싸다", vi: "rẻ", ex: [] },
          { kr: "타다", vi: "đi (phương tiện), cưỡi", ex: [] },
        ] },
        { id: "tt_muivi", words: [{ kr: "쓰다", vi: "đắng", ex: [] }] },
        { id: "thoitiet", words: [
          { kr: "공기", vi: "không khí", ex: [] },
          { kr: "해", vi: "mặt trời", ex: [] },
        ] },
        { id: "topik1", words: [{ kr: "출발하다", vi: "khởi hành", ex: [] }] },
    ];
    // synFindWord tra qua chỉ mục mặt chữ _occByKr (hiệu năng).
    const occByKr = new Map<string, { topicId: string; word: unknown }[]>();
    for (const t of stubTopics) {
      for (const word of t.words) {
        const arr = occByKr.get(word.kr) ?? [];
        arr.push({ topicId: t.id, word });
        occByKr.set(word.kr, arr);
      }
    }
    const context = vm.createContext({
      window: globals,
      TOPICS: stubTopics,
      _occByKr: occByKr,
      aliasKr: (kr: string) => kr,
    });
    vm.runInContext(`${fnSource}\n${findSource}`, context);
    const find = (context as { synFindWord: (k: string, v: string, r: string) => { vi: string; ex: unknown[] } }).synFindWord;
    expect(find("차다", "lạnh", "cha-đa").vi).toBe("lạnh");
    expect(find("공기", "bát (cơm)", "kong-ki").vi).toBe("bát (cơm)");
    expect(find("해", "năm", "he").vi).toBe("năm");
    expect(find("쓰다", "đội (mũ)", "ssư-đa").vi).toBe("đội (mũ)");
    expect(find("쓰다", "dùng", "ssư-đa").vi).toBe("dùng");
    expect(find("싸다", "gói lại", "ssa-đa").vi).toBe("gói lại");
    expect(find("타다", "lên xe", "tha-đa").vi).toBe("lên xe");
    expect(find("출발하다", "xuất phát", "chul-bal-ha-đa").vi).toBe("xuất phát");
    // Nghĩa khớp headword thì vẫn mở thẻ headword giàu ví dụ hơn
    expect(find("쓰다", "đắng", "ssư-đa").vi).toBe("đắng");
    for (const [k, v] of [["차다", "lạnh"], ["공기", "bát (cơm)"], ["쓰다", "đội (mũ)"]] as const) {
      expect(find(k, v, "").ex.length, `${k}/${v} có ví dụ đúng nghĩa`).toBeGreaterThan(0);
    }
  });

  it("không còn mục từ liên quan chết, mọi đích là headword và mọi cặp đều hai chiều", () => {
    const targets = new Set<string>();
    for (const groups of Object.values(globals.KR_SYN)) {
      for (const type of ["s", "a"] as const) {
        for (const [kr] of groups[type] ?? []) targets.add(kr);
      }
    }
    for (const kr of Object.keys(globals.KR_RELATED_EXAMPLES)) {
      expect(targets.has(kr), `${kr} phải được một cặp đồng/trái nghĩa trỏ tới`).toBe(true);
    }
    const pairs = new Set<string>();
    for (const [base, groups] of Object.entries(globals.KR_SYN)) {
      for (const type of ["s", "a"] as const) {
        for (const [kr] of groups[type] ?? []) pairs.add(`${base}|${type}|${kr}`);
      }
    }
    // Đợt đồng/trái nghĩa 19/12/2026: khép toàn bộ cặp một chiều (441 chiều
    // ngược), gỡ 9 cặp gán sai, thêm 349 cặp mới hai chiều. Không còn ngoại
    // lệ: mọi đích phải là headword và chiều ngược phải tồn tại.
    let synDirected = 0;
    let antDirected = 0;
    for (const [base, groups] of Object.entries(globals.KR_SYN)) {
      expect(knownWords.has(base), `${base} phải là headword`).toBe(true);
      for (const type of ["s", "a"] as const) {
        for (const [kr, vi, roman] of groups[type] ?? []) {
          if (type === "s") synDirected++;
          else antDirected++;
          expect(knownWords.has(kr), `${base} -> ${kr} đích phải là headword`).toBe(true);
          expect(vi.trim(), `${base} -> ${kr} thiếu nghĩa`).toBeTruthy();
          expect(roman.trim(), `${base} -> ${kr} thiếu phiên âm`).toBeTruthy();
          expect(pairs.has(`${kr}|${type}|${base}`), `${kr} -> ${base} (${type}) thiếu chiều ngược`).toBe(true);
        }
      }
    }
    expect(Object.keys(globals.KR_SYN)).toHaveLength(3226); // 30/12: bổ sung liên kết cho 1.693 định danh trước đây trống
    expect(synDirected).toBe(1476); // 30/12: +133 cặp đồng/gần nghĩa hai chiều đã kiểm chứng
    expect(antDirected).toBe(4452); // 30/12: +1.763 cặp trái nghĩa/liên quan hai chiều đã kiểm chứng
    // 5 từ gloss còn thiếu đã có mục từ; 적어지다 có cặp trái nghĩa 많아지다.
    for (const kr of ["물가", "사고", "휴지통", "노래방", "적어지다"]) {
      expect(knownWords.has(kr), `${kr} phải có mục từ`).toBe(true);
    }
    expect(pairs.has("적어지다|a|많아지다")).toBe(true);
    expect(pairs.has("많아지다|a|적어지다")).toBe(true);
    expect(pairs.has("휴지통|s|쓰레기통")).toBe(true);
    // Liên kết đồng âm bổ sung 30/12 mang dấu định danh nguồn để panel chỉ
    // hiện đúng nghĩa của thẻ (사과 táo ≠ 사과 xin lỗi, 눈 tuyết ≠ 눈 mắt).
    const appleRows = globals.KR_SYN["사과"]?.a ?? [];
    expect(appleRows.some(([kr, , , note]) => kr === "과일" && note?.includes("sense:사과|táo"))).toBe(true);
    expect(appleRows.some(([kr, , , note]) => kr === "사과하다" && note?.includes("sense:사과|xin-lỗi"))).toBe(true);
    const snowRows = globals.KR_SYN["눈"]?.a ?? [];
    expect(snowRows.some(([kr, , , note]) => kr === "겨울" && note?.includes("sense:눈|tuyết"))).toBe(true);
    expect(snowRows.some(([kr, , , note]) => kr === "보다" && note?.includes("sense:눈|mắt"))).toBe(true);
  });

  it("mọi cặp đồng nghĩa đều có giải thích khác nhau ở cả hai chiều (30/12)", () => {
    let directed = 0;
    const pairNotes = new Map<string, string>();
    for (const [base, groups] of Object.entries(globals.KR_SYN)) {
      for (const [kr, , , rawNote] of groups.s ?? []) {
        directed++;
        const note = (rawNote ?? "").replace(/^\u0001sense:[^\u0001]+\u0001/, "").trim();
        expect(note, `${base} -> ${kr} thiếu giải thích khác nhau`).toBeTruthy();
        expect(note.length, `${base} -> ${kr} giải thích quá ngắn`).toBeGreaterThan(25);
        expect(note, `${base} -> ${kr} phải nêu cả hai từ`).toContain(base);
        expect(note, `${base} -> ${kr} phải nêu cả hai từ`).toContain(kr);
        const key = [base, kr].sort().join("|");
        if (pairNotes.has(key)) expect(note, `${key} hai chiều phải cùng giải thích`).toBe(pairNotes.get(key));
        else pairNotes.set(key, note);
      }
    }
    expect(directed).toBe(1476);
    expect(pairNotes.size).toBe(738);
    const yachae = globals.KR_SYN["야채"]?.s?.find(([kr]) => kr === "채소")?.[3] ?? "";
    expect(yachae).toContain("채소 재배");
    expect(yachae).toContain("khẩu ngữ");
    expect(html).toContain("<b>Khác nhau:</b>");
  });
});
