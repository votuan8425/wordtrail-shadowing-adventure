// Từ nhiều nghĩa (user yêu cầu 30/12/2026, thẻ 차 xe/trà): mỗi nghĩa thật
// phải có ít nhất một ví dụ riêng kèm nhãn nghĩa; cách dịch đồng nghĩa của
// cùng một nghĩa không bị tách. Rà toàn bộ mục có dấu ; hoặc / trong nghĩa.
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { createRequire } from "node:module";
import { describe, expect, it } from "vitest";

const require = createRequire(import.meta.url);
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const { JSDOM, VirtualConsole } = require("jsdom") as any;

const html = readFileSync(resolve("public/hoc-tieng-han.html"), "utf8");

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

describe("ví dụ theo từng nghĩa của từ nhiều nghĩa", () => {
  it("rà toàn bộ: 231 mục ứng viên, 101 mục đa nghĩa, 209 nghĩa đều có ví dụ gắn nhãn", () => {
    expect(errors).toEqual([]);
    const audit = w.eval(`(()=>{
      const identities = new Map();
      TOPICS.forEach(t=>(t.words||[]).forEach(x=>{
        const id = wordIdentity(x);
        if(!identities.has(id)) identities.set(id,x);
      }));
      const candidates = [...identities.values()].filter(x=>/[;\\/]/.test(String(x.vi||'')));
      const rows = window.KR_MULTI_SENSE_EXAMPLES || [];
      const byKey = new Map(rows.map(([kr,vi,senses])=>[kr+'\\u0000'+vi,senses]));
      let sensesTotal = 0, added = 0, missing = [], untagged = [], wrongOrder = [];
      const seenWords = new Set(); let occurrences = 0;
      TOPICS.forEach(t=>(t.words||[]).forEach(x=>{
        const senses = byKey.get(x.kr+'\\u0000'+x.vi);
        if(!senses) return;
        occurrences++;
        if(seenWords.has(x)) return;
        seenWords.add(x);
        const senseOrder = senses.map(([label])=>label);
        const shownOrder = [...new Set((x.ex||[]).map(e=>e.sense).filter(Boolean))];
        if(JSON.stringify(shownOrder)!==JSON.stringify(senseOrder))
          wrongOrder.push(x.kr+':'+shownOrder.join('/'));
        senses.forEach(([label, exampleKr, addedEx])=>{
          const ex = (x.ex||[]).find(e=>e.sense===label && e.kr===(exampleKr || addedEx?.kr));
          if(addedEx && (!ex || ex.kr!==addedEx.kr)) missing.push(x.kr+':'+label);
          if(exampleKr && (!ex || ex.kr!==exampleKr)) missing.push(x.kr+':'+label);
        });
      }));
      rows.forEach(([kr,vi,senses])=>{
        sensesTotal += senses.length;
        senses.forEach(([label, exampleKr, addedEx])=>{
          if(addedEx) added++;
          if(!label || (!exampleKr && !addedEx)) missing.push(kr+':'+label);
          if(addedEx && (!addedEx.kr || !addedEx.vi || !addedEx.roman || !addedEx.g))
            missing.push(kr+':thiếu trường '+label);
        });
        const word = [...identities.values()].find(x=>x.kr===kr && x.vi===vi);
        if(!word) missing.push(kr+':không có mục');
        else if((word.ex||[]).filter(e=>e.sense).length < senses.length) untagged.push(kr);
      });
      return {
        candidates: candidates.length,
        multi: rows.length,
        sensesTotal,
        added,
        occurrences,
        missing,
        untagged,
        wrongOrder,
      };
    })()`);
    expect(audit.candidates).toBe(231);
    expect(audit.multi).toBe(101);
    expect(audit.sensesTotal).toBe(209);
    // 104 nghĩa trước đây thiếu ví dụ + 1 câu 전주 được thay cho rõ nghĩa.
    expect(audit.added).toBe(105);
    expect(audit.occurrences).toBeGreaterThan(audit.multi);
    expect(audit.missing).toEqual([]);
    expect(audit.untagged).toEqual([]);
    expect(audit.wrongOrder).toEqual([]);
  });

  it("thẻ 차 có ví dụ xe và trà, nhãn nghĩa, dịch ẩn tới Giải thích, loa từng ví dụ", () => {
    const result = w.eval(`(()=>{
      const word = TOPICS.flatMap(t=>t.words||[]).find(x=>x.kr==='차' && x.vi==='xe, ô tô; trà');
      const host = document.createElement('div');
      host.innerHTML = exampleBlocksHTML(word.ex, true);
      document.body.appendChild(host);
      bindExampleSpeakButtons(host);
      const blocks = [...host.querySelectorAll('.example')];
      const before = blocks.map(b=>({
        sense: b.querySelector('.ex-sense')?.textContent || '',
        kr: b.querySelector('.ex-kr')?.textContent || '',
        visibleVi: [...b.querySelectorAll(':scope > .ex-vi')].length,
        hiddenVi: b.querySelector('.ex-more .ex-vi')?.textContent || '',
        speak: b.querySelector('.speak-btn-sm')?.dataset.kr || '',
        open: b.classList.contains('open'),
      }));
      blocks[1].querySelector('.ex-toggle').click();
      return {
        examples: word.ex.map(e=>({sense:e.sense,kr:e.kr,vi:e.vi,roman:exampleRomanization(e),g:e.g})),
        before,
        secondOpen: blocks[1].classList.contains('open'),
        firstOpen: blocks[0].classList.contains('open'),
        secondText: blocks[1].textContent,
      };
    })()`);
    expect(result.examples).toEqual([
      expect.objectContaining({ sense: "xe/ô tô", kr: "차를 타고 학교에 가요." }),
      expect.objectContaining({
        sense: "trà",
        kr: "따뜻한 차를 마셔요.",
        vi: "Tôi uống trà ấm.",
      }),
    ]);
    expect(result.examples[1].roman).toBeTruthy();
    expect(result.examples[1].g).toContain("차: trà");
    expect(result.before).toEqual([
      expect.objectContaining({
        sense: "Nghĩa: xe/ô tô",
        visibleVi: 0,
        hiddenVi: "Tôi đi xe đến trường.",
        speak: "차를 타고 학교에 가요.",
        open: false,
      }),
      expect.objectContaining({
        sense: "Nghĩa: trà",
        visibleVi: 0,
        hiddenVi: "Tôi uống trà ấm.",
        speak: "따뜻한 차를 마셔요.",
        open: false,
      }),
    ]);
    expect(result.secondOpen).toBe(true);
    expect(result.firstOpen).toBe(false);
    expect(result.secondText).toContain("Từ vựng mới");
    expect(result.secondText).toContain("Ngữ pháp trong câu");
  });

  it("đồng âm tách mục và nghĩa khác đều có ví dụ riêng", () => {
    const audit = w.eval(`(()=>{
      const hom = window.KR_HOM || {};
      let keys = 0, senses = 0, missing = 0;
      Object.values(hom).forEach(rows=>{
        keys++;
        rows.forEach(([vi,kr,translation,roman])=>{
          senses++;
          if(!vi || !kr || !translation || !roman) missing++;
        });
      });
      const byKr = new Map();
      TOPICS.forEach(t=>(t.words||[]).forEach(x=>{
        if(!byKr.has(x.kr)) byKr.set(x.kr,new Map());
        byKr.get(x.kr).set(wordIdentity(x),x);
      }));
      let splitHeads = 0, splitEntries = 0, splitMissing = 0;
      byKr.forEach(map=>{
        if(map.size<2) return;
        splitHeads++;
        map.forEach(x=>{ splitEntries++; if(!(x.ex||[]).length) splitMissing++; });
      });
      return {keys,senses,missing,splitHeads,splitEntries,splitMissing};
    })()`);
    expect(audit).toEqual({
      keys: 119,
      senses: 145,
      missing: 0,
      splitHeads: 14,
      splitEntries: 34,
      splitMissing: 0,
    });
  });
});
