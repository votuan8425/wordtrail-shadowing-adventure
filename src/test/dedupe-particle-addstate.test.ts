// User báo 28/12/2026: (1) nhiều từ lặp trùng nhau, (2) mục TỪ VỰNG MỚI
// dính trợ từ (도서관에서: ở thư viện — chỉ nên là 도서관: thư viện),
// (3) flashcard: từ đã học rồi nút vẫn hiện + thay vì ✓.
// Test khóa: gloss khử trùng trong cùng ví dụ + đầu mục trần không trợ từ,
// luyện đề gộp trùng định danh + tách cụm, nghĩa chuẩn hóa theo định danh,
// trạng thái ✓ khớp đã học (kể cả khóa cũ) và đồng bộ mọi loại nút.
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { createRequire } from "node:module";
import { describe, expect, it } from "vitest";

const require = createRequire(import.meta.url);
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

describe("khử trùng + đầu mục trần + trạng thái ✓ (28/12/2026)", () => {
  it("app nạp không lỗi", () => {
    expect(errors).toEqual([]);
  });

  it("gloss: không trùng định danh trong cùng ví dụ, không đầu mục dính trợ từ", () => {
    const audit = w.eval(`(()=>{
      const stripTags = s=>s.replace(/<[^>]+>/g,'');
      const exSet = new Set();
      TOPICS.forEach(t=>(t.words||[]).forEach(x=>(x.ex||[]).forEach(e=>exSet.add(e))));
      const relEx = [];
      Object.values(window.KR_RELATED_EXAMPLES||{}).forEach(c=>(c.ex||[]).forEach(e=>relEx.push(e)));
      let total = 0, dup = 0, particleHead = 0;
      const feed = (items)=>{
        total += items.length;
        const seen = new Set();
        for(const it of items){
          if(!it.add) continue;
          const id = wordIdentity(it.add);
          if(seen.has(id)) dup++;
          seen.add(id);
          const head = stripTags(it.html).split(':')[0].trim();
          if(!head.includes(' ') && !head.includes('→') && head!==it.add.kr
             && head.startsWith(it.add.kr)) particleHead++;
        }
      };
      for(const e of [...exSet, ...relEx]){
        if(!e.g) continue;
        feed(dedupeGlossItems(e.g.split(/\\.\\s+/).map(x=>x.trim().replace(/\\.$/,''))
          .filter(Boolean).flatMap(cl=>glossClauseItems(cl,''))));
      }
      for(const g of Object.values(window.KR_HOM_GLOSS||{})){
        feed(dedupeGlossItems(g.split(/\\.\\s+/).map(x=>x.trim().replace(/\\.$/,''))
          .filter(Boolean).flatMap(cl=>glossClauseItems(cl,''))));
      }
      return { total, dup, particleHead };
    })()`) as { total: number; dup: number; particleHead: number };
    expect(audit.dup).toBe(0);
    expect(audit.particleHead).toBe(0);
    expect(audit.total).toBeGreaterThan(14000);
  });

  it("도서관에서 hiện 도서관: thư viện, nút + ghi đúng 도서관", () => {
    const out = w.eval(`(()=>{
      const items = glossClauseItems('도서관에서: ở thư viện', '');
      return items.map(it=>({ text: it.html.replace(/<[^>]+>/g,''), add: it.add }));
    })()`) as { text: string; add: { kr: string; vi: string } }[];
    expect(out).toHaveLength(1);
    expect(out[0]?.text).toContain("도서관:");
    expect(out[0]?.text).not.toContain("도서관에서");
    expect(out[0]?.add.kr).toBe("도서관");
  });

  it("kho từ: không trùng cùng topic, nghĩa thống nhất theo định danh", () => {
    const audit = w.eval(`(()=>{
      const seenTopic = new Set(), viById = new Map();
      let dupTopic = 0, entries = 0;
      TOPICS.forEach(t=>(t.words||[]).forEach(x=>{
        entries++;
        const id = wordIdentity(x);
        const key = t.id + '\\u0000' + id;
        if(seenTopic.has(key)) dupTopic++;
        seenTopic.add(key);
        if(!viById.has(id)) viById.set(id, new Set());
        viById.get(id).add(x.vi);
      }));
      const multiVi = [...viById.values()].filter(s=>s.size>1).length;
      return { entries, dupTopic, multiVi, identities: viById.size };
    })()`) as { entries: number; dupTopic: number; multiVi: number; identities: number };
    expect(audit.dupTopic).toBe(0);
    expect(audit.multiVi).toBe(0);
    expect(audit.entries).toBe(4932); // 29/12: gộp 29 lượt mục trùng do dính trợ từ về từ gốc trần
  });

  it("luyện đề: không trùng định danh trong câu, không còn mục cụm đã tách", () => {
    const audit = w.eval(`(()=>{
      let total = 0, dup = 0, phrase = 0, questions = 0;
      for(const type of examTypes()){
        type.questions.forEach((q, qi)=>{
          questions++;
          const seen = new Set();
          for(const v of examVocabOf(q, type, qi).filter(x=>!examEntryIsGrammar(x))){
            total++;
            const id = wordIdentity(v);
            if(seen.has(id)) dup++;
            seen.add(id);
            if(phraseComponents(v.kr)) phrase++;
          }
        });
      }
      return { questions, total, dup, phrase };
    })()`) as { questions: number; total: number; dup: number; phrase: number };
    expect(audit.questions).toBe(696);
    expect(audit.dup).toBe(0);
    expect(audit.phrase).toBe(0);
    expect(audit.total).toBeGreaterThan(13000);
  });

  it("đã học toàn bộ kho thì mọi nút gloss/luyện đề đều ✓", () => {
    const audit = w.eval(`(()=>{
      const today = todayStr();
      TOPICS.forEach(t=>(t.words||[]).forEach(x=>{
        setLearnedEntry(wordIdentity(x), {d:today, lvl:1, next:today}, t.id);
      }));
      let glossNotDone = 0, glossTotal = 0;
      const exSet = new Set();
      TOPICS.forEach(t=>(t.words||[]).forEach(x=>(x.ex||[]).forEach(e=>exSet.add(e))));
      for(const e of exSet){
        if(!e.g) continue;
        const items = dedupeGlossItems(e.g.split(/\\.\\s+/).map(x=>x.trim().replace(/\\.$/,''))
          .filter(Boolean).flatMap(cl=>glossClauseItems(cl,'')));
        for(const it of items){
          if(!it.add) continue;
          glossTotal++;
          if(!examWordIsLearned(it.add)) glossNotDone++;
        }
      }
      let examNotDone = 0, examTotal = 0;
      for(const type of examTypes()){
        type.questions.forEach((q, qi)=>{
          for(const v of examVocabOf(q, type, qi).filter(x=>!examEntryIsGrammar(x))){
            examTotal++;
            if(!examWordIsLearned(v)) examNotDone++;
          }
        });
      }
      return { glossTotal, glossNotDone, examTotal, examNotDone };
    })()`) as { glossTotal: number; glossNotDone: number; examTotal: number; examNotDone: number };
    expect(audit.glossNotDone).toBe(0);
    expect(audit.examNotDone).toBe(0);
  });

  it("khóa đã học cũ (mặt chữ trần đồng âm, khác:) vẫn hiện ✓", () => {
    const today = new Date().toISOString().slice(0, 10);
    const seeded = loadApp({
      kr_learned: {
        topik1: { "눈": { d: today, lvl: 2, next: today } },
        dongtu: { "쓰다\u0000khác:dùng, sử dụng, tiêu dùng": { d: today, lvl: 2, next: today } },
      },
      kr_exam_words: [
        { kr: "도서관", vi: "thư viện", roman: "", ex: [] },
        { kr: "도서관", vi: "thư viện", roman: "", ex: [] },
      ],
    });
    expect(seeded.errors).toEqual([]);
    const audit = seeded.w.eval(`(()=>{
      const examTopic = _topicById.get('luyen-de');
      return {
        nun: examWordIsLearned({kr:'눈', vi:'tuyết'}),
        sseuda: examWordIsLearned({kr:'쓰다', vi:'dùng, sử dụng, tiêu dùng'}),
        examWords: examTopic ? examTopic.words.map(x=>x.kr) : [],
      };
    })()`) as { nun: boolean; sseuda: boolean; examWords: string[] };
    expect(audit.nun).toBe(true);
    expect(audit.sseuda).toBe(true);
    // 도서관 đã có trong kho: bản lưu runtime trùng bị gỡ, không lặp mục.
    expect(audit.examWords).toEqual([]);
  });

  it("thêm/gỡ đồng bộ mọi loại nút cùng từ ngay lập tức", () => {
    const fresh = loadApp();
    expect(fresh.errors).toEqual([]);
    const audit = fresh.w.eval(`(()=>{
      document.body.innerHTML =
        '<div id="box">' +
        glossItemHTML({html:'<b lang="ko">도서관</b>: thư viện',
          add:{kr:'도서관', vi:'thư viện', roman:''}}) +
        '<button type="button" class="exam-vocab-add" data-kr="도서관" data-vi="thư viện">+ Đã học</button>' +
        '<button type="button" class="exam-vocab-add exam-opt-add" data-kr="도서관" data-vi="thư viện">+</button>' +
        '<button type="button" class="opt-add" data-kr="도서관" data-vi="thư viện">+</button>' +
        '</div>';
      const box = document.getElementById('box');
      bindExampleSpeakButtons(box);
      const states = ()=>[...box.querySelectorAll('button')].map(b=>b.textContent.trim());
      const before = states();
      box.querySelector('.gloss-add').click();
      const afterAdd = states();
      box.querySelector('.gloss-add').click();
      const afterRemove = states();
      return { before, afterAdd, afterRemove,
        learned: examWordIsLearned({kr:'도서관', vi:'thư viện'}) };
    })()`) as { before: string[]; afterAdd: string[]; afterRemove: string[]; learned: boolean };
    expect(audit.before).toEqual(["+", "+ Đã học", "+", "+"]);
    expect(audit.afterAdd).toEqual(["✓", "✓ Đã học", "✓", "✓"]);
    expect(audit.afterRemove).toEqual(["+", "+ Đã học", "+", "+"]);
    expect(audit.learned).toBe(false);
  });

  it("thứ tự ôn: học lâu lên trước, xáo trộn trong nhóm, không recent-first", () => {
    const fresh = loadApp();
    expect(fresh.errors).toEqual([]);
    const audit = fresh.w.eval(`(()=>{
      const today = todayStr();
      const mk = (kr, daysAgo)=>({kr, vi:'nghĩa '+kr, _topicId:'topik1',
        _d:addDays(today, -daysAgo)});
      const words = [];
      // 8 từ học 40 ngày trước, 4 từ hôm qua, 4 từ hôm nay.
      for(let i=0;i<8;i++) words.push(mk('old'+i, 40));
      for(let i=0;i<4;i++) words.push(mk('yday'+i, 1));
      for(let i=0;i<4;i++) words.push(mk('today'+i, 0));
      words.forEach(w=>setLearnedEntry(wordIdentity(w),
        {d:w._d, lvl:1, next:today}, 'topik1'));
      const orders = [];
      for(let r=0;r<20;r++) orders.push(orderReviewWords(words).map(w=>w.kr));
      const bucketOf = (kr)=> kr.startsWith('old') ? 0 : kr.startsWith('yday') ? 1 : 2;
      const bucketed = orders.every(o=>{
        const b = o.map(bucketOf);
        return b.every((v,i)=> i===0 || b[i-1]<=v);
      });
      const distinctOldOrders = new Set(orders.map(o=>o.slice(0,8).join(','))).size;
      return { bucketed, distinctOldOrders, first: orders[0] };
    })()`) as { bucketed: boolean; distinctOldOrders: number; first: string[] };
    expect(audit.bucketed).toBe(true);
    expect(audit.first.slice(0, 8).every((k) => k.startsWith("old"))).toBe(true);
    expect(audit.first.slice(-4).every((k) => k.startsWith("today"))).toBe(true);
    // Xáo trộn thật: 20 lần vào phiên cho nhiều thứ tự khác nhau trong nhóm.
    expect(audit.distinctOldOrders).toBeGreaterThan(5);
  });

  it("Đến hạn học lại: lọc đúng từ đến hạn/quá hạn, số đếm khớp, quá hạn lâu lên trước", () => {
    const fresh = loadApp();
    expect(fresh.errors).toEqual([]);
    const audit = fresh.w.eval(`(()=>{
      const today = todayStr();
      const real = TOPICS.find(t=>t.id==='topik1').words.slice(0,5);
      const names = ['overdue40','overdue10','dueToday','future1','future30'];
      const offs = [-40,-10,0,1,30];
      const nameOf = {};
      real.forEach((w,i)=>{
        nameOf[w.kr] = names[i];
        setLearnedEntry(wordIdentity(w),
          {d:addDays(today,-60), lvl:2, next:addDays(today,offs[i])}, 'topik1');
      });
      const dueWords = wordsInRange('due').map(w=>nameOf[w.kr]).sort();
      const ordered = orderReviewWords(wordsInRange('due'), true).map(w=>nameOf[w.kr]);
      return {
        dueWords,
        count: learnedStats().rangeCounts.due,
        dueStat: learnedStats().due,
        ordered,
        label: REVIEW_RANGE_LABELS.due,
      };
    })()`) as { dueWords: string[]; count: number; dueStat: number;
      ordered: string[]; label: string };
    expect(audit.dueWords).toEqual(["dueToday", "overdue10", "overdue40"]);
    expect(audit.count).toBe(3);
    expect(audit.dueStat).toBe(3);
    expect(audit.ordered).toEqual(["overdue40", "overdue10", "dueToday"]);
    expect(audit.label).toBe("Đến hạn học lại");
    // Không có từ đến hạn: danh sách rỗng, không lỗi.
    const empty = loadApp();
    expect(empty.w.eval(`wordsInRange('due').length`)).toBe(0);
    expect(empty.w.eval(`learnedStats().rangeCounts.due`)).toBe(0);
  });

  it("TỪ VỰNG MỚI không thiếu từ nội dung: 여행객이 많아요 có 많다", () => {
    const audit = w.eval(`(()=>{
      const exSet = new Set();
      TOPICS.forEach(t=>(t.words||[]).forEach(x=>(x.ex||[]).forEach(e=>exSet.add(e))));
      const relEx = [];
      Object.values(window.KR_RELATED_EXAMPLES||{}).forEach(c=>(c.ex||[]).forEach(e=>relEx.push(e)));
      let before = 0, after = 0, sentences = 0;
      for(const e of [...exSet, ...relEx]){
        if(!e.g) continue;
        sentences++;
        const items = dedupeGlossItems(e.g.split(/\\.\\s+/)
          .map(x=>x.trim().replace(/\\.$/,'')).filter(Boolean)
          .flatMap(cl=>glossClauseItems(cl,'')));
        before += items.length;
        after += glossMissingItems(e, items).length;
      }
      const travel = [...exSet].find(e=>e.kr==='여행객이 많아요.');
      return { sentences, before, after, added: after-before,
        travel: splitGlossHTML(travel).replace(/<[^>]+>/g,' ') };
    })()`) as { sentences: number; before: number; after: number;
      added: number; travel: string };
    expect(audit.sentences).toBeGreaterThan(4500);
    // Đo thật 29/12 sau tách bạch từ vựng/ngữ pháp: mục bổ sung tự động
    // còn 498 (mục trùng do dính trợ từ đã gộp, gloss gốc phủ nhiều hơn; rà lại 29/12 gỡ thẻ ngữ pháp + mục meta).
    expect(audit.added).toBe(500);
    expect(audit.travel).toContain("여행객");
    expect(audit.travel).toContain("많다 → 많아요");
    expect(audit.travel).toContain("nhiều");
  });
});
