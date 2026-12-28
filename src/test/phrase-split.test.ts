// Tách mục cụm ghép thành từng từ riêng (user yêu cầu 26/12/2026, vd
// 돈을 바꾸다 phải là 돈 "tiền" + 바꾸다 "đổi"): rà soát 294 mục chứa dấu
// cách, tách 123 cụm hai từ độc lập, giữ 171 biểu thức số/thời gian, mẫu
// ngữ pháp, cụm cố định và hợp chất một từ. Test khóa:
// 1) cụm đã tách không còn trong topic nào, mục còn dấu cách đều thuộc
//    danh sách giữ nguyên, mọi từ thành phần có mục đầy đủ ví dụ,
// 2) 돈 ở Tiền/TOPIK I, 바꾸다 ở Động từ/TOPIK I,
// 3) tiến độ/từ khó của cụm cũ chuyển sang cả hai thành phần,
// 4) nút + trỏ tới cụm cũ (luyện đề/gloss) thêm/gỡ cả hai thành phần.
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { createRequire } from "node:module";
import { describe, expect, it } from "vitest";

const require = createRequire(import.meta.url);
// jsdom không có @types trong repo; dùng any có chủ đích cho harness này.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const { JSDOM, VirtualConsole } = require("jsdom") as any;

const html = readFileSync(resolve("public/hoc-tieng-han.html"), "utf8");

function loadApp(seed: Record<string, unknown> = {}) {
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
      for (const [k, v] of Object.entries(seed)) {
        window.localStorage.setItem(k, JSON.stringify(v));
      }
      window.addEventListener("error", (e) => errors.push(String(e.message)));
    },
  });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return { w: dom.window as any, errors };
}

const { w, errors } = loadApp();

describe("tách cụm ghép thành từng từ riêng (kr-phrase-split.js)", () => {
  it("app nạp không lỗi, gắn script + code gộp", () => {
    expect(errors).toEqual([]);
    expect(html).toContain('<script src="/kr-phrase-split.js?v=3"></script>');
    expect(html).toContain("if(window.KR_PHRASE_SPLIT)");
  });

  it("tách 123 cụm, giữ 170; cụm đã tách không còn trong topic, mục dấu cách còn lại đều thuộc danh sách giữ", () => {
    const audit = w.eval(`(()=>{
      const ps = window.KR_PHRASE_SPLIT;
      const removeSet = new Set(ps.remove.map(([kr,vi])=>kr+'\\u0000'+vi));
      const keepSet = new Set(ps.keep.map(([kr,vi])=>kr+'\\u0000'+vi));
      const stillThere = [], spaceNotKeep = new Set(), missingEx = [];
      let entries = 0;
      TOPICS.forEach(t=>(t.words||[]).forEach(x=>{
        entries++;
        if(removeSet.has(x.kr+'\\u0000'+x.vi)) stillThere.push(t.id+':'+x.kr);
        if(x.kr.includes(' ') && !keepSet.has(x.kr+'\\u0000'+x.vi)) spaceNotKeep.add(x.kr);
        if(!x.ex || !x.ex.length || x.ex.some(e=>!e.kr?.trim() || !e.vi?.trim() || !e.g?.trim()))
          missingEx.push(t.id+':'+x.kr);
      }));
      const compMissing = [];
      for(const [phrase, comps] of Object.entries(ps.components))
        comps.forEach(([kr,vi])=>{
          const occ = wordOccurrences(wordIdentity({kr,vi}));
          if(!occ.length || occ.some(o=>!o.word.ex || !o.word.ex.length))
            compMissing.push(phrase+'->'+kr);
        });
      const keepByCat = {};
      ps.keep.forEach(([, , cat])=>{ keepByCat[cat] = (keepByCat[cat]||0)+1; });
      return { remove: ps.remove.length, keep: ps.keep.length, keepByCat,
        entries, stillThere, spaceNotKeep: [...spaceNotKeep], missingEx, compMissing,
        newWords: Object.values(ps.newWords).reduce((n,rows)=>n+rows.length,0),
        topik1: TOPICS.find(t=>t.id==='topik1').words.length,
        dongtu: TOPICS.find(t=>t.id==='dongtu').words.length };
    })()`) as {
      remove: number; keep: number; keepByCat: Record<string, number>; entries: number;
      stillThere: string[]; spaceNotKeep: string[]; missingEx: string[];
      compMissing: string[]; newWords: number; topik1: number; dongtu: number;
    };
    expect(audit.remove).toBe(123);
    expect(audit.keep).toBe(170); // -1 영업 시간 gộp vào 영업시간 (audit 28/12)
    expect(audit.keepByCat).toEqual({
      "number-time": 107, grammar: 41, fixed: 18, lexicalized: 4,
    });
    expect(audit.entries).toBe(5039); // audit 28/12: -20 lượt lemma/trùng + 24 mục gloss còn thiếu
    expect(audit.stillThere).toEqual([]);
    expect(audit.spaceNotKeep).toEqual([]);
    expect(audit.missingEx).toEqual([]);
    expect(audit.compMissing).toEqual([]);
    expect(audit.newWords).toBe(18);
    expect(audit.topik1).toBe(1842);
    expect(audit.dongtu).toBe(506); // +7 mục gloss còn thiếu -1 뛰어올랐다 gộp (audit 28/12)
  });

  it("돈 ở Tiền + TOPIK I, 바꾸다 ở Động từ + TOPIK I, cụm 돈을 바꾸다 không còn", () => {
    const occ = (kr: string, vi: string) =>
      w.eval(`wordOccurrences(wordIdentity({kr:${JSON.stringify(kr)},vi:${JSON.stringify(vi)}})).map(o=>o.topicId)`) as string[];
    expect(occ("돈", "tiền")).toEqual(expect.arrayContaining(["tien", "topik1"]));
    expect(occ("바꾸다", "đổi, thay đổi")).toEqual(expect.arrayContaining(["dongtu", "topik1"]));
    expect(occ("돈을 바꾸다", "đổi tiền")).toEqual([]);
    expect(w.eval(`phraseComponents('돈을 바꾸다')`)).toEqual([
      ["돈", "tiền"],
      ["바꾸다", "đổi, thay đổi"],
    ]);
  });

  it("tiến độ + từ khó của cụm cũ chuyển sang cả hai thành phần, bản lưu luyện đề gỡ cụm", () => {
    const today = new Date().toISOString().slice(0, 10);
    const seeded = loadApp({
      kr_learned: {
        tien: { "돈을 바꾸다": { d: today, lvl: 2, next: today } },
        topik1: { "돈을 바꾸다": { d: today, lvl: 2, next: today } },
      },
      kr_difficult: { tien: ["돈을 바꾸다"] },
      kr_exam_words: [{ kr: "돈을 바꾸다", vi: "đổi tiền", roman: "do-neul ba-kku-da", ex: [] }],
    });
    expect(seeded.errors).toEqual([]);
    const audit = seeded.w.eval(`(()=>{
      const learned = JSON.parse(localStorage.getItem('kr_learned')||'{}');
      const difficult = JSON.parse(localStorage.getItem('kr_difficult')||'{}');
      return {
        don: examWordIsLearned({kr:'돈',vi:'tiền'}),
        bakkuda: examWordIsLearned({kr:'바꾸다',vi:'đổi, thay đổi'}),
        phrase: examWordIsLearned({kr:'돈을 바꾸다',vi:'đổi tiền'}),
        learnedKeys: Object.fromEntries(Object.entries(learned).map(([k,v])=>[k,Object.keys(v).sort()])),
        difficultKeys: Object.fromEntries(Object.entries(difficult).map(([k,v])=>[k,[...v].sort()])),
        examWords: JSON.parse(localStorage.getItem('kr_exam_words')||'[]'),
      };
    })()`) as {
      don: boolean; bakkuda: boolean; phrase: boolean;
      learnedKeys: Record<string, string[]>; difficultKeys: Record<string, string[]>;
      examWords: unknown[];
    };
    expect(audit.don).toBe(true);
    expect(audit.bakkuda).toBe(true);
    expect(audit.phrase).toBe(true);
    expect(audit.learnedKeys).toEqual({
      tien: ["돈"], topik1: ["돈", "바꾸다"], dongtu: ["바꾸다"],
    });
    expect(audit.difficultKeys).toEqual({
      tien: ["돈"], topik1: ["돈", "바꾸다"], dongtu: ["바꾸다"],
    });
    expect(audit.examWords).toEqual([]);
  });

  it("nút + trỏ tới cụm cũ thêm/gỡ cả hai thành phần", () => {
    const audit = w.eval(`(()=>{
      const phrase = {kr:'사진을 찍다', vi:'chụp ảnh'};
      const before = examWordIsLearned(phrase);
      toggleExamVocabLearned(phrase);
      const mid = {
        phrase: examWordIsLearned(phrase),
        sajin: examWordIsLearned({kr:'사진',vi:'ảnh, bức ảnh'}),
        jjikda: examWordIsLearned({kr:'찍다',vi:'chụp, đóng dấu'}),
      };
      toggleExamVocabLearned(phrase);
      return { before, mid, after: examWordIsLearned(phrase) };
    })()`) as { before: boolean; mid: Record<string, boolean>; after: boolean };
    expect(audit.before).toBe(false);
    expect(audit.mid).toEqual({ phrase: true, sajin: true, jjikda: true });
    expect(audit.after).toBe(false);
  });
});
