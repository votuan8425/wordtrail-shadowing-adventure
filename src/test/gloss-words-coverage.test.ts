// Tích hợp từ gốc TỪ VỰNG MỚI (gloss) 19/12/2026: 1.023 mục mới + 19 mục
// đợt đồng/trái nghĩa cùng ngày (kr-gloss-words.js) gộp vào topic theo
// nghĩa, 455 + 17 tham chiếu TOPIK I,
// phiên âm câu ví dụ phủ 100%, và độ phủ gloss: chạy bộ phân loại thật
// (glossClauseItems/glossAddTarget) trên mọi câu ví dụ — số đích duy nhất
// còn ngoài kho khóa ở ngưỡng đo được sau tích hợp (102; phần còn lại chủ
// yếu cụm nhiều từ, dạng suy/chia, tên riêng và nghĩa đồng âm phụ).
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { createRequire } from "node:module";
import vm from "node:vm";
import { describe, expect, it } from "vitest";

const require = createRequire(import.meta.url);
// jsdom không có @types trong repo; dùng any có chủ đích cho harness này.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const { JSDOM, VirtualConsole } = require("jsdom") as any;

const html = readFileSync(resolve("public/hoc-tieng-han.html"), "utf8");

type Example = { kr: string; vi: string; g: string };
type Word = { kr: string; roman: string; vi: string; ex: Example[] };
type Topic = { id: string; words?: Word[] };

// Kho cũ (trước đợt gloss) dựng bằng vm để kiểm tra không trùng headword.
const topicsSource = /const TOPICS = (\[[\s\S]*?\n\]);/.exec(html)?.[1];
if (!topicsSource) throw new Error("Không đọc được danh sách chủ đề");
const oldTopics = vm.runInNewContext(`(${topicsSource})`) as Topic[];
const sandbox = vm.createContext({ window: {} });
for (const file of [
  "kr-adjectives.js",
  "kr-topik-2.js",
  "kr-topik-500.js",
  "kr-topik-220.js",
  "kr-foundation-words.js",
  "kr-gloss-words.js",
  "example-romanization.js",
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
  KR_FOUNDATION_WORDS: Record<string, Word[]>;
  KR_GLOSS_WORDS: Record<string, Word[]>;
  KR_EXAMPLE_ROMANIZATION: Record<string, string>;
};
const oldHeadwords = new Set(
  [
    ...oldTopics.flatMap((t) => t.words ?? []),
    ...globals.KR_ADJ_TOPICS.flatMap((t) => t.words ?? []),
    ...globals.KR_TOPIK_I_2_WORDS,
    ...Object.values(globals.KR_TOPIK_500).flat(),
    ...Object.values(globals.KR_TOPIK_220).flat(),
    ...Object.values(globals.KR_FOUNDATION_WORDS).flat(),
  ].map((w) => w.kr),
);
const glossByTopic = globals.KR_GLOSS_WORDS;
const glossWords = Object.values(glossByTopic).flat();

function loadApp() {
  let page = html.replace(
    /<script src="\/([^"?]+)(?:\?[^"]*)?"><\/script>/g,
    (_m: string, f: string) =>
      `<script>${readFileSync(resolve("public", f), "utf8").replaceAll("</script", "<\\/script")}</script>`,
  );
  const lazy = [
    "example-romanization.js",
    "kr-related-examples.js",
    "kr-synonyms.js",
    "kr-homonyms.js",
    "kr-topik-foundation.js",
    ...readdirSync(resolve("public")).filter((f) => f.startsWith("kr-topik-exam-")),
  ];
  const lazyCode = lazy
    .map(
      (f) =>
        `<script>${readFileSync(resolve("public", f), "utf8").replaceAll("</script", "<\\/script")}</script>`,
    )
    .join("");
  page = page.replace("<script>\nconst TOPICS", `${lazyCode}<script>\nconst TOPICS`);
  const errors: string[] = [];
  const dom = new JSDOM(page, {
    url: "https://example.test/hoc-tieng-han.html",
    runScripts: "dangerously",
    pretendToBeVisual: true,
    virtualConsole: new VirtualConsole(),
    beforeParse(window: Window & typeof globalThis) {
      window.scrollTo = () => {};
      window.confirm = () => true;
      Object.defineProperty(window, "speechSynthesis", {
        value: { getVoices: () => [], cancel() {}, speak() {}, paused: false, resume() {} },
      });
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (window as any).SpeechSynthesisUtterance = class {
        text: string;
        constructor(t: string) {
          this.text = t;
        }
      };
      window.addEventListener("error", (e) => errors.push(String(e.message)));
    },
  });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return { w: dom.window as any, errors };
}

const { w, errors } = loadApp();

describe("từ gốc TỪ VỰNG MỚI (kr-gloss-words.js)", () => {
  it("app nạp không lỗi, gắn script + code gộp, tăng ?v= file liên quan", () => {
    expect(errors).toEqual([]);
    expect(html).toContain('<script src="/kr-gloss-words.js?v=4"></script>');
    expect(html).toContain("if(window.KR_GLOSS_WORDS)");
    expect(html).toContain('<script src="/kr-topik1-extra.js?v=4"></script>');
    expect(html).toContain("/example-romanization.js?v=12");
  });

  it("1.038 mục phân bổ đúng topic (tính từ vào topic con tt_*)", () => {
    expect(glossWords).toHaveLength(1038); // -4 lemma/trùng gộp sang mục chuẩn (어플/알러지/축구하기/종이돈, audit 28/12)
    const counts = Object.fromEntries(
      Object.entries(glossByTopic).map(([id, words]) => [id, words.length]),
    );
    expect(counts).toEqual({
      giadinh: 32, truonghoc: 43, quanan: 41, doan: 55, dilam: 38,
      muasam: 37, thoitiet: 17, giaothong: 27, sukhoe: 16, dulich: 35,
      bangso: 35, dongtu: 194, thoigian: 65, tien: 40, mausac: 23,
      camxuc: 40, cothe: 9, topik1: 239,
      tt_tinhcach: 10, tt_ngoaihinh: 2, tt_kichthuoc: 3, tt_muivi: 7,
      tt_trangthai: 23, tt_dovat: 7,
    });
  });

  it("mọi mục đủ kr/roman/vi + ví dụ kr/vi/g, phiên âm câu ví dụ phủ 100%", () => {
    for (const word of glossWords) {
      expect(word.kr.trim(), "kr").toBeTruthy();
      expect(word.roman.trim(), `${word.kr}: phiên âm`).toBeTruthy();
      expect(word.vi.trim(), `${word.kr}: nghĩa`).toBeTruthy();
      expect(word.ex.length, `${word.kr}: ví dụ`).toBeGreaterThan(0);
      for (const ex of word.ex) {
        expect(ex.kr, `${word.kr}: câu Hàn`).toMatch(/[가-힣]/);
        expect(ex.vi.trim(), `${word.kr}: dịch ví dụ`).toBeTruthy();
        expect(ex.g.trim(), `${word.kr}: giải thích`).toBeTruthy();
        expect(
          globals.KR_EXAMPLE_ROMANIZATION[ex.kr]?.trim(),
          `${word.kr}: thiếu phiên âm câu "${ex.kr}"`,
        ).toBeTruthy();
      }
    }
  });

  it("không trùng headword với kho cũ và không trùng nội bộ đợt mới", () => {
    const seen = new Set<string>();
    for (const word of glossWords) {
      expect(oldHeadwords.has(word.kr), `${word.kr} đã có trong kho cũ`).toBe(false);
      expect(seen.has(word.kr), `${word.kr} trùng trong đợt mới`).toBe(false);
      seen.add(word.kr);
    }
    // 게 (con cua) được thêm theo corrections; chuẩn hóa lemma audit
    // 28/12: 인석 -> 1인석, 싸인 -> 사인, bỏ 어플/알러지/축구하기/종이돈.
    expect(seen.has("게")).toBe(true);
    expect(seen.has("1인석")).toBe(true);
    expect(seen.has("인석")).toBe(false);
    expect(seen.has("사인")).toBe(true);
    expect(seen.has("싸인")).toBe(false);
    for (const old of ["어플", "알러지", "축구하기", "종이돈"])
      expect(seen.has(old), old).toBe(false);
  });

  it("kho sau tích hợp: 3.431 định danh duy nhất, TOPIK I 1.842, không trùng định danh trong topic", () => {
    const audit = w.eval(`(()=>{
      const dup = [];
      TOPICS.forEach(t=>{
        const seen = new Set();
        (t.words||[]).forEach(x=>{
          const id = wordIdentity(x);
          if(seen.has(id)) dup.push(t.id+':'+x.kr);
          seen.add(id);
        });
      });
      return {
        unique: uniqueWordCount(),
        topik1: TOPICS.find(t=>t.id==='topik1').words.length,
        totalEntries: TOPICS.reduce((n,t)=>n+(t.words||[]).length,0),
        extraRefs: window.KR_TOPIK1_EXTRA.length,
        dup,
      };
    })()`) as { unique: number; topik1: number; totalEntries: number; extraRefs: number; dup: string[] };
    expect(audit.unique).toBe(3431); // audit 28/12: gộp lemma/trùng + 24 mục gloss còn thiếu
    expect(audit.topik1).toBe(1842); // audit 28/12: -6 lemma/trùng ở TOPIK I + 자율적
    expect(audit.totalEntries).toBe(5039); // audit 28/12: -20 lượt lemma/trùng + 24 mục gloss còn thiếu
    expect(audit.extraRefs).toBe(1011); // bỏ tham chiếu 배달 어플/앱 thừa, 앱 đã ở TOPIK I (audit 28/12)
    expect(audit.dup).toEqual([]);
  });

  it("từ gloss TOPIK 1–2 hiện cả ở TOPIK I và đồng bộ đã học về topic gốc", () => {
    // 게 nằm ở doan, tham chiếu sang topik1; học ở TOPIK I thì doan cũng đã học.
    expect(w.eval(`findTopicWord('topik1','게','con cua') !== null`)).toBe(true);
    w.eval(`reviewWord('topik1','게',true,'con cua')`);
    expect(w.eval(`learnedCount('doan')`)).toBe(1);
    expect(w.eval(`examWordIsLearned({kr:'게',vi:'con cua'})`)).toBe(true);
    // 말 (lời nói) thuộc nhóm đồng âm: định danh tách khỏi 말 (ngựa).
    expect(w.eval(`wordIdentity({kr:'말',vi:'lời nói, tiếng'})`)).toBe("말\u0000lời");
    expect(w.eval(`examWordIsLearned({kr:'말',vi:'ngựa'})`)).toBe(false);
  });

  it("độ phủ TỪ VỰNG MỚI: đích gloss còn ngoài kho bằng 0", () => {
    const audit = w.eval(`(()=>{
      const khoId = new Set();
      TOPICS.forEach(t=>(t.words||[]).forEach(x=>khoId.add(wordIdentity(x))));
      const targets = new Map();
      let items = 0, withAdd = 0;
      const push = (g)=>{
        String(g||'').split(/\\.\\s+/).map(x=>x.trim().replace(/\\.$/,'')).filter(Boolean)
          .forEach(cl=>glossClauseItems(cl,'').forEach(it=>{
            items++;
            if(it.add){
              withAdd++;
              const id = wordIdentity(it.add);
              const comps = phraseComponents(it.add.kr);
              const covered = khoId.has(id) ||
                (!!comps && comps.every(([kr,vi])=>khoId.has(wordIdentity({kr,vi}))));
              if(!covered) targets.set(id, (targets.get(id)||0)+1);
            }
          }));
      };
      // Trái nghĩa là chủ đề tham chiếu: ví dụ đã đếm ở topic gốc của từng từ.
      TOPICS.forEach(t=>{ if(t.type==='antonym') return;
        (t.words||[]).forEach(word=>(word.ex||[]).forEach(e=>{ if(e.g) push(e.g); })); });
      Object.values(window.KR_RELATED_EXAMPLES||{}).forEach(v=>(v.ex||[]).forEach(e=>push(e.g)));
      Object.values(window.KR_HOM_GLOSS||{}).forEach(g=>push(g));
      return { items, withAdd, uncovered: targets.size,
               uncoveredHits: [...targets.values()].reduce((a,b)=>a+b,0) };
    })()`) as { items: number; withAdd: number; uncovered: number; uncoveredHits: number };
    expect(audit.items).toBeGreaterThan(15000);
    expect(audit.withAdd).toBeGreaterThan(14000);
    // Đo 20/12/2026 sau khi tách mỗi mục TỪ VỰNG MỚI thành một từ: 98 đích
    // duy nhất / 174 lượt. Đích duy nhất giảm (102 → 98) nhờ sửa dạng bổ
    // nghĩa/dẫn lời (주문한→주문하다, 목말라요→목마르다, 온다고 했어요→오다),
    // nhưng lượt tăng (166 → 174) vì đơn vị số + đơn vị đếm thuần Hàn giữ
    // nguyên một mục nay có nút + riêng khi tách khỏi mệnh đề gộp (한 잔,
    // 아홉 시, 두 사람, 몇 시…) và nghĩa ngữ cảnh mới (첫/기본/얼마나).
    // Phần còn lại chủ yếu là cụm số + đơn vị không tách được, tên riêng
    // (민수, 하노이) và nghĩa đồng âm phụ (쓰다 dùng/đeo, 반 nửa).
    expect(audit.uncovered).toBe(0);
    expect(audit.uncoveredHits).toBe(0);
  });
});
