// Từ lấy từ Luyện đề TOPIK I không có ví dụ (user báo 26/12/2026):
// 820 định danh (882 - 85 mục chết - 15 lemma dạng chia/trùng + 24 mục gloss còn thiếu + 14 mục nút + ngoài kho, audit/kiểm chứng 28-29/12/2026) từ luyện đề/gloss/đồng nghĩa/đồng âm chưa có trong kho được
// bổ sung mục đầy đủ (kr-exam-words.js) vào topic phù hợp. Test khóa:
// 1) mọi mục trong mọi topic có ví dụ đầy đủ (kr/vi/g + phiên âm),
// 2) mọi đường thêm từ (+ Đã học luyện đề, đáp án ABCD, TỪ VỰNG MỚI,
//    đồng/trái nghĩa, đồng âm, nền tảng) đều trỏ tới mục có trong kho —
//    thêm từ không còn tạo mục trống ex:[] ở topic runtime,
// 3) từ đã lưu trên máy dạng trống ví dụ được điền ví dụ khi nạp app.
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { createRequire } from "node:module";
import { describe, expect, it } from "vitest";

const require = createRequire(import.meta.url);
// jsdom không có @types trong repo; dùng any có chủ đích cho harness này.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const { JSDOM, VirtualConsole } = require("jsdom") as any;

const html = readFileSync(resolve("public/hoc-tieng-han.html"), "utf8");

function loadApp(seedExamWords?: unknown) {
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
      if (seedExamWords) {
        window.localStorage.setItem("kr_exam_words", JSON.stringify(seedExamWords));
      }
      window.addEventListener("error", (e) => errors.push(String(e.message)));
    },
  });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return { w: dom.window as any, errors };
}

const { w, errors } = loadApp();

describe("từ luyện đề bổ sung ví dụ (kr-exam-words.js)", () => {
  it("app nạp không lỗi, gắn script + code gộp", () => {
    expect(errors).toEqual([]);
    expect(html).toContain('<script src="/kr-exam-words.js?v=3"></script>');
    expect(html).toContain("if(window.KR_EXAM_WORDS)");
  });

  it("820 mục phân bổ topic, mọi mục đủ ví dụ + dịch + phiên âm + phân tích", () => {
    const audit = w.eval(`(()=>{
      const byTopic = window.KR_EXAM_WORDS || {};
      const counts = {};
      let total = 0; const bad = [];
      for (const [topicId, words] of Object.entries(byTopic)) {
        counts[topicId] = words.length;
        total += words.length;
        if (!TOPICS.some(t=>t.id===topicId)) bad.push('topic lạ: '+topicId);
        words.forEach(word=>{
          if (!word.kr?.trim() || !word.roman?.trim() || !word.vi?.trim() ||
              !word.ex?.length || word.ex.some(e=>!e.kr?.trim() || !e.vi?.trim() ||
                !e.roman?.trim() || !e.g?.trim()))
            bad.push(topicId+':'+word.kr);
        });
      }
      return { total, counts, bad };
    })()`) as { total: number; counts: Record<string, number>; bad: string[] };
    expect(audit.total).toBe(820);
    expect(audit.counts["topik1"]).toBe(303);
    expect(audit.counts["dongtu"]).toBe(117);
    expect(audit.bad).toEqual([]);
  });

  it("100% mục trong mọi topic có ví dụ đầy đủ", () => {
    const audit = w.eval(`(()=>{
      const romanMap = window.KR_EXAMPLE_ROMANIZATION || {};
      let entries = 0; const missing = [], incomplete = [];
      TOPICS.forEach(t=>(t.words||[]).forEach(word=>{
        entries++;
        if (!word.ex || !word.ex.length) { missing.push(t.id+':'+word.kr); return; }
        word.ex.forEach(e=>{
          if (!e.kr?.trim() || !e.vi?.trim() || !e.g?.trim() ||
              !(e.roman?.trim() || romanMap[e.kr]?.trim()))
            incomplete.push(t.id+':'+word.kr);
        });
      }));
      return { entries, missing, incomplete };
    })()`) as { entries: number; missing: string[]; incomplete: string[] };
    expect(audit.entries).toBe(4932); // 29/12: gộp 29 lượt mục trùng do dính trợ từ về từ gốc trần
    expect(audit.missing).toEqual([]);
    expect(audit.incomplete).toEqual([]);
  });

  it("mọi đường thêm từ đều có mục trong kho: luyện đề/gloss/đồng nghĩa/đồng âm/nền tảng = 0 ngoài kho", () => {
    const audit = w.eval(`(()=>{
      const khoId = new Set();
      TOPICS.forEach(t=>(t.words||[]).forEach(x=>khoId.add(wordIdentity(x))));
      const covered = (v)=>{
        if(khoId.has(wordIdentity(v))) return true;
        // Cụm ghép đã tách: nút + thêm cả hai từ thành phần trong kho.
        const comps = phraseComponents(v.kr);
        return !!comps && comps.every(([kr,vi])=>khoId.has(wordIdentity({kr,vi})));
      };
      const outside = (items)=>items.filter(v=>!covered(v)).length;
      // Luyện đề: toàn bộ từ vựng giải thích 696 câu (gồm đáp án ABCD).
      const exam = new Map();
      for (const type of examTypes())
        type.questions.forEach((q,qi)=>examVocabOf(q,type,qi).filter(v=>!examEntryIsGrammar(v)).forEach(v=>
          exam.set(v.kr+'\\u0000'+v.vi, v)));
      // TỪ VỰNG MỚI: đích nút + của mọi câu ví dụ + ví dụ liên quan/đồng âm.
      const gloss = new Map();
      const pushGloss = (g)=>{
        String(g||'').split(/\\.\\s+/).map(x=>x.trim().replace(/\\.$/,'')).filter(Boolean)
          .forEach(cl=>glossClauseItems(cl,'').forEach(it=>{
            if (it.add) gloss.set(it.add.kr+'\\u0000'+it.add.vi, it.add);
          }));
      };
      TOPICS.forEach(t=>{ if(t.type==='antonym') return;
        (t.words||[]).forEach(word=>(word.ex||[]).forEach(e=>pushGloss(e.g))); });
      Object.values(window.KR_RELATED_EXAMPLES||{}).forEach(v=>(v.ex||[]).forEach(e=>pushGloss(e.g)));
      Object.values(window.KR_HOM_GLOSS||{}).forEach(g=>pushGloss(g));
      // Đồng/trái nghĩa + đồng âm.
      const syn = new Map(), hom = new Map();
      for (const d of Object.values(window.KR_SYN||{}))
        [...(d.s||[]),...(d.a||[])].forEach(([k,v,r])=>syn.set(k+'\\u0000'+v,{kr:k,vi:v,roman:r}));
      for (const [kr,arr] of Object.entries(window.KR_HOM||{}))
        arr.forEach(([v])=>hom.set(kr+'\\u0000'+v,{kr,vi:v}));
      // Kiến thức nền tảng: mọi tham chiếu phân giải được.
      const fdn = window.KR_TOPIK_FOUNDATION;
      const refs = (fdn?.vocabThemes||[]).flatMap(t=>t.words||[]);
      const unresolved = refs.filter(r=>!foundationWordOf(r)).length;
      return {
        examTotal: exam.size, examOutside: outside([...exam.values()]),
        glossTotal: gloss.size, glossOutside: outside([...gloss.values()]),
        synTotal: syn.size, synOutside: outside([...syn.values()]),
        homTotal: hom.size, homOutside: outside([...hom.values()]),
        foundationRefs: refs.length, foundationUnresolved: unresolved,
      };
    })()`) as { examTotal:number; examOutside:number; glossTotal:number; glossOutside:number; synTotal:number; synOutside:number; homTotal:number; homOutside:number; foundationRefs:number; foundationUnresolved:number };
    // 28/12/2026: gộp trùng định danh + tách cụm thành thành phần nên
    // số mục duy nhất giảm 3021 -> 3014, vẫn 0 ngoài kho.
    expect(audit.examTotal).toBe(2788); // 29/12 rà lại: bỏ trợ động từ cấu trúc + mục ngữ pháp khỏi danh sách từ, nghĩa thuần khử trùng
    expect(audit.examOutside).toBe(0);
    expect(audit.glossOutside).toBe(0);
    expect(audit.synOutside).toBe(0);
    expect(audit.homOutside).toBe(0);
    expect(audit.foundationUnresolved).toBe(0);
  }, 60000);

  it("thêm từ luyện đề qua nút +: đánh dấu topic gốc, không tạo mục trống ở Luyện đề", () => {
    // 알맞다 trước đây chưa có trong kho (thêm vào sẽ trống ví dụ).
    expect(w.eval(`findTopicWord('topik1','알맞다') !== null ||
      wordOccurrences(wordIdentity({kr:'알맞다',vi:'phù hợp'})).length > 0`)).toBe(true);
    const before = w.eval(`(TOPICS.find(t=>t.id==='luyen-de')?.words.length) || 0`) as number;
    w.eval(`addExamVocabToLearned({kr:'알맞다', vi:'phù hợp', roman:'al-mat-da'})`);
    expect(w.eval(`examWordIsLearned({kr:'알맞다',vi:'phù hợp'})`)).toBe(true);
    const after = w.eval(`(TOPICS.find(t=>t.id==='luyen-de')?.words.length) || 0`) as number;
    expect(after).toBe(before);
    // Thẻ của từ có ví dụ đầy đủ.
    expect(w.eval(`wordOccurrences(wordIdentity({kr:'알맞다',vi:'phù hợp'}))
      .every(o=>o.word.ex && o.word.ex.length && o.word.ex[0].vi && o.word.ex[0].g)`)).toBe(true);
  });

  it("từ đã lưu dạng trống ví dụ: gỡ mục trùng runtime, thẻ kho có ví dụ đầy đủ", () => {
    const seeded = loadApp([
      { kr: "알맞다", vi: "phù hợp", roman: "al-mat-da", ex: [] },
      { kr: "쓰다", vi: "đội (mũ)", roman: "sseu-da", ex: [] },
    ]);
    expect(seeded.errors).toEqual([]);
    const audit = seeded.w.eval(`(()=>{
      const t = TOPICS.find(x=>x.id==='luyen-de');
      const stored = JSON.parse(localStorage.getItem('kr_exam_words') || '[]');
      const occEx = (kr,vi)=>wordOccurrences(wordIdentity({kr,vi}))
        .filter(o=>o.topicId!=='luyen-de')
        .map(o=>({exLen:(o.word.ex||[]).length, exVi:o.word.ex?.[0]?.vi||'',
          exG:o.word.ex?.[0]?.g||''}));
      return {
        words: t ? t.words.map(x=>({kr:x.kr})) : [],
        stored,
        storeEx: [...occEx('알맞다','phù hợp'), ...occEx('쓰다','đội, đeo, che (mũ, kính, ô)')],
      };
    })()`) as { words: { kr: string }[]; stored: unknown[];
      storeEx: { exLen: number; exVi: string; exG: string }[] };
    // Hai từ đã có mục đầy đủ trong kho: mục runtime trùng bị gỡ (khử
    // trùng 28/12/2026), thẻ học lấy từ kho nên vẫn có ví dụ đầy đủ.
    expect(audit.words).toEqual([]);
    expect(audit.stored).toEqual([]);
    expect(audit.storeEx.length).toBeGreaterThan(0);
    for (const word of audit.storeEx) {
      expect(word.exLen).toBeGreaterThan(0);
      expect(word.exVi).toBeTruthy();
      expect(word.exG).toBeTruthy();
    }
  });

  it("quét render thật exampleBlocksHTML toàn kho + related/homonym: 0 nút + ngoài kho, bấm + không tạo ex:[]", () => {
    // Kiểm chứng 29/12/2026: test cũ chỉ quét glossClauseItems nên bỏ qua
    // glossMissingItems bổ sung runtime và báo 0 ngoài kho sai thực tế
    // (14 nút + tạo thẻ trống). Quét đường render thật mà người học thấy.
    const audit = w.eval(`(()=>{
      const khoId = new Set();
      TOPICS.forEach(t=>(t.words||[]).forEach(x=>khoId.add(wordIdentity(x))));
      const covered = (v)=>{
        if(khoId.has(wordIdentity(v))) return true;
        const comps = phraseComponents(v.kr);
        return !!comps && comps.every(([kr,vi])=>khoId.has(wordIdentity({kr,vi})));
      };
      const outside = new Map(); let plus = 0;
      const scan = (html)=>{
        for(const m of html.matchAll(/data-kr="([^"]*)" data-vi="([^"]*)"/g)){
          plus++;
          const v = {kr:m[1], vi:m[2]};
          if(!covered(v)) outside.set(v.kr+'\\u0000'+v.vi, v);
        }
      };
      const exSet = new Set();
      TOPICS.forEach(t=>(t.words||[]).forEach(x=>(x.ex||[]).forEach(e=>exSet.add(e))));
      for(const e of exSet) scan(exampleBlocksHTML([e]));
      Object.values(window.KR_RELATED_EXAMPLES||{}).forEach(v=>(v.ex||[]).forEach(e=>scan(exampleBlocksHTML([e]))));
      Object.values(window.KR_HOM_GLOSS||{}).forEach(g=>scan(formatGrammar(g)));
      return {plus, outside:[...outside.values()]};
    })()`) as { plus: number; outside: { kr: string; vi: string }[] };
    expect(audit.plus).toBeGreaterThan(10000);
    expect(audit.outside).toEqual([]);
    // 14 định danh từng ngoài kho nay là mục thật đủ ví dụ; dạng chia suy
    // về gốc trong kho.
    const fixed = w.eval(`(()=>{
      const words = ['장모님','개학하다','채용하다','좌회전하다','우회전하다','직진하다',
        '반대쪽','등산하다','삼월','유학하다','가득하다','삼각형','2호선','급'];
      return words.map(kr=>{
        const occ = glossOccurrences(kr);
        return {kr, n:occ.length, ex:occ[0]?.ex?.length||0, roman:occ[0]?.roman||''};
      });
    })()`) as { kr: string; n: number; ex: number; roman: string }[];
    for (const row of fixed) {
      expect(row.n, row.kr).toBeGreaterThan(0);
      expect(row.ex, row.kr).toBeGreaterThan(0);
      expect(row.roman, row.kr).toBeTruthy();
    }
    expect(w.eval(`glossAddTarget('던지지','đừng ném').kr`)).toBe("던지다");
    expect(w.eval(`glossAddTarget('만지지','đừng chạm').kr`)).toBe("만지다");
    expect(w.eval(`glossAddTarget('밀어','đẩy').kr`)).toBe("밀다");
  }, 60000);
});
