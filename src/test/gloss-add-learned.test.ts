// Nút + ở mục TỪ VỰNG MỚI (đợt 1): mỗi mục từ vựng thật có nút + ở bên phải,
// bấm vào thêm dạng gốc vào danh sách học (kr_learned, đồng bộ xuyên topic,
// đồng âm tách nghĩa); mục ngữ pháp thuần không có nút.
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { createRequire } from "node:module";
import { describe, expect, it } from "vitest";

const require = createRequire(import.meta.url);
// jsdom không có @types trong repo; dùng any có chủ đích cho harness này.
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
  return { window: dom.window, errors };
}

const { window: w, errors } = loadApp();
const doc = w.document;

// Render một đoạn HTML gloss vào container mới và bind sự kiện như thẻ thật.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function renderGloss(htmlText: string): any {
  const container = doc.createElement("div");
  container.innerHTML = htmlText;
  doc.body.appendChild(container);
  w.eval("bindExampleSpeakButtons")(container);
  return container;
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const buttonsIn = (container: any) => [...container.querySelectorAll(".gloss-add")];
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const learnedLS = () => JSON.parse(w.localStorage.getItem("kr_learned") || "{}") as any;

describe("nút + mục TỪ VỰNG MỚI thêm vào danh sách học", () => {
  it("app nạp không lỗi", () => {
    expect(errors).toEqual([]);
  });

  it("시장/과일/싸다 → 싸요 có nút +, tiểu từ 은/에게 không có", () => {
    const out = w.eval(
      `splitGlossHTML({g:"시장: chợ. 과일: trái cây. 싸요: rẻ. 은: tiểu từ chủ đề. 에게: cho, với (người). 가: tiểu từ chủ ngữ"})`,
    ) as string;
    const container = renderGloss(out);
    const btns = buttonsIn(container);
    expect(btns.map((b) => b.dataset.kr)).toEqual(["시장", "과일", "싸다"]);
    expect(btns.map((b) => b.textContent)).toEqual(["+", "+", "+"]);
    expect(btns.every((b) => !b.disabled)).toBe(true);
    // Roman lấy từ kho từ đã có headword.
    expect(btns[0].dataset.roman).toBe("si-jang");
    expect(btns[0].dataset.vi).toBe("chợ");
    expect(btns[2].dataset.vi).toBe("rẻ");
    // Mục dạng chia hiện dạng gốc → dạng chia như cũ.
    expect(container.textContent).toContain("싸다 → 싸요");
  });

  it("bấm + ghi kr_learned đúng định danh, đồng bộ xuyên topic và mọi nút cùng từ, không lật thẻ", () => {
    const gloss = `splitGlossHTML({g:"시장: chợ. 과일: trái cây. 싸요: rẻ"})`;
    const staleHtml = w.eval(gloss) as string; // HTML dựng trước khi học
    const c1 = renderGloss(staleHtml);
    const c2 = renderGloss(w.eval(gloss) as string);
    let parentClicks = 0;
    c1.addEventListener("click", () => parentClicks++);

    const before = w.eval("learnedCount('muasam')") as number;
    const marketBtn = buttonsIn(c1).find((b) => b.dataset.kr === "시장");
    marketBtn.click();

    expect(parentClicks).toBe(0); // stopPropagation: không lật thẻ/đóng panel
    const learned = learnedLS();
    expect(learned.muasam["시장"]).toBeTruthy();
    expect(learned.topik1["시장"]).toBeTruthy(); // đồng bộ xuyên topic
    expect(w.eval("learnedCount('muasam')")).toBe(before + 1);
    expect(w.eval("examWordIsLearned({kr:'시장',vi:'chợ'})")).toBe(true);
    // Mọi nút cùng từ đang hiện chuyển ✓, vẫn bấm được để gỡ (không disabled).
    for (const c of [c1, c2]) {
      const b = buttonsIn(c).find((x) => x.dataset.kr === "시장");
      expect(b.textContent).toBe("✓");
      expect(b.disabled).toBe(false);
      expect(b.getAttribute("aria-pressed")).toBe("true");
      expect(b.classList.contains("done")).toBe(true);
    }
    // HTML dựng sẵn từ trước (e.extra) được làm mới trạng thái khi bind.
    const c3 = renderGloss(staleHtml);
    const staleBtn = buttonsIn(c3).find((b) => b.dataset.kr === "시장");
    expect(staleBtn.textContent).toBe("✓");
    expect(staleBtn.disabled).toBe(false);

    // 과일: doan + topik1; 싸다: muasam + topik1 + tt_dovat.
    buttonsIn(c1).find((b) => b.dataset.kr === "과일").click();
    buttonsIn(c1).find((b) => b.dataset.kr === "싸다").click();
    const after = learnedLS();
    expect(after.doan["과일"]).toBeTruthy();
    expect(after.topik1["과일"]).toBeTruthy();
    expect(after.muasam["싸다\u0000rẻ"]).toBeTruthy();
    expect(after.topik1["싸다\u0000rẻ"]).toBeTruthy();
    expect(after.tt_dovat["싸다\u0000rẻ"]).toBeTruthy();
    // Ôn tập thấy các từ vừa thêm.
    const flat = w.eval("allLearnedWordsFlat().map(x=>x.kr)") as string[];
    expect(flat).toContain("시장");
    expect(flat).toContain("과일");
    expect(flat).toContain("싸다");
  });

  it("đồng âm khác nghĩa không lây: 눈 mắt ≠ 눈 tuyết", () => {
    const out = w.eval(`splitGlossHTML({g:"눈: mắt. 눈: tuyết"})`) as string;
    const container = renderGloss(out);
    const btns = buttonsIn(container);
    expect(btns.map((b) => b.dataset.vi)).toEqual(["mắt", "tuyết"]);
    btns[0].click();
    const learned = learnedLS();
    expect(learned.cothe["눈\u0000mắt"]).toBeTruthy();
    expect(learned.topik1["눈\u0000mắt"]).toBeTruthy();
    expect(learned.thoitiet?.["눈\u0000tuyết"]).toBeFalsy();
    expect(learned.topik1["눈\u0000tuyết"]).toBeFalsy();
    expect(btns[0].textContent).toBe("✓");
    expect(btns[1].textContent).toBe("+");
    expect(btns[1].disabled).toBe(false);
  });

  it("ngữ pháp thuần/ghi chú meta không gắn nút +", () => {
    const cases = [
      "이에요: là (đuôi câu hỏi)",
      "예요: là (đuôi lịch sự)",
      "을: tiểu từ tân ngữ",
      "에서: ở, tại (nơi diễn ra hành động)",
    ];
    for (const g of cases) {
      const out = w.eval(`splitGlossHTML({g:${JSON.stringify(g)}})`) as string;
      const container = renderGloss(out);
      expect(buttonsIn(container), g).toEqual([]);
    }
    // Mẫu chứa động từ nội dung (-에 가요) thành mục động từ thuần 가다
    // kèm nút + (tách bạch từ vựng/ngữ pháp 29/12/2026).
    const patOut = w.eval(
      `splitGlossHTML({g:"-에 가요: đi đến (nơi chốn)"})`,
    ) as string;
    const patContainer = renderGloss(patOut);
    expect(buttonsIn(patContainer).map((b) => b.dataset.kr)).toEqual(["가다"]);
    // Số + đơn vị giờ dính tiểu từ thời gian: hiện 8시, nút + ghi đơn vị 시.
    const timeOut = w.eval(`splitGlossHTML({g:"8시에: vào lúc 8 giờ"})`) as string;
    expect(buttonsIn(renderGloss(timeOut)).map((b) => b.dataset.kr)).toEqual(["시"]);
    // Cụm nhiều từ tách từng token: 이 과일은 → 이 (này) + 과일.
    const out = w.eval(`splitGlossHTML({g:"이 과일은: trái cây này"})`) as string;
    const container = renderGloss(out);
    expect(buttonsIn(container).map((b) => b.dataset.kr)).toEqual(["이", "과일"]);
  });

  it("đồng âm (formatGrammar) mỗi mục một nút +, dạng gốc đúng", () => {
    const out = w.eval(`formatGrammar("슬픈: buồn. 큰: lớn. 은: tiểu từ chủ đề")`) as string;
    const container = renderGloss(`<div class="vc-list">${out}</div>`);
    const btns = buttonsIn(container);
    expect(btns.map((b) => b.dataset.kr)).toEqual(["슬프다", "크다"]);
    // Mục tiểu từ thuần 은 không còn nằm trong TỪ VỰNG MỚI (29/12/2026).
    expect(container.querySelectorAll(".vc-gloss").length).toBe(2);
  });

  it("từ luyện đề nay có mục đầy đủ trong kho: thêm vào topic gốc, không tạo mục trống", () => {
    // 세탁소 trước 26/12 chưa có trong kho (thêm vào sẽ trống ví dụ ở
    // topic runtime luyen-de); nay là mục thật ở TOPIK I kèm ví dụ.
    const out = w.eval(`splitGlossHTML({g:"세탁소: tiệm giặt ủi"})`) as string;
    const container = renderGloss(out);
    const btns = buttonsIn(container);
    expect(btns.map((b) => b.dataset.kr)).toEqual(["세탁소"]);
    expect(btns[0].dataset.roman).toBe("se-tak-so");
    btns[0].click();
    expect(learnedLS()["topik1"]["세탁소"]).toBeTruthy();
    expect(learnedLS()["luyen-de"]?.["세탁소"]).toBeFalsy();
    expect(btns[0].textContent).toBe("✓");
  });

  it("từ thật sự chưa có trong kho vẫn vào topic luyen-de, roman để trống", () => {
    const out = w.eval(`splitGlossHTML({g:"뽀로로: nhân vật Pororo"})`) as string;
    const container = renderGloss(out);
    const btns = buttonsIn(container);
    expect(btns.map((b) => b.dataset.kr)).toEqual(["뽀로로"]);
    expect(btns[0].dataset.roman).toBe("");
    btns[0].click();
    const examWords = JSON.parse(w.localStorage.getItem("kr_exam_words") || "[]");
    expect(examWords).toContainEqual(
      expect.objectContaining({ kr: "뽀로로", vi: "nhân vật Pororo", roman: "" }),
    );
    expect(learnedLS()["luyen-de"]["뽀로로"]).toBeTruthy();
    expect(btns[0].textContent).toBe("✓");
  });

  it("topic Động từ (e.extra sinh tự động) có nút + và bấm được", () => {
    const extra = w.eval(`(()=>{
      const vt = TOPICS.find(t=>t.id==='dongtu');
      for(const word of vt.words) for(const e of (word.ex||[]))
        if(e.extra && e.extra.includes('gloss-add')) return e.extra;
      return '';
    })()`) as string;
    expect(extra).toContain("gloss-add");
    const container = renderGloss(extra);
    const btns = buttonsIn(container);
    expect(btns.length).toBeGreaterThan(0);
    const target = btns.find((b) => b.textContent === "+");
    expect(target).toBeTruthy();
    target.click();
    expect(target.textContent).toBe("✓");
    expect(
      w.eval(
        `examWordIsLearned({kr:${JSON.stringify(target.dataset.kr)},vi:${JSON.stringify(target.dataset.vi)}})`,
      ),
    ).toBe(true);
  });

  it("ví dụ từ liên quan và đồng âm (synBlockHTML) có nút +", () => {
    // Ví dụ từ liên quan qua exampleBlocksHTML.
    const rel = w.eval(`(()=>{
      for(const v of Object.values(window.KR_RELATED_EXAMPLES||{})){
        const ex = (v.ex||[]).find(e=>e.g);
        if(ex) return exampleBlocksHTML([ex]);
      }
      return '';
    })()`) as string;
    expect(rel).toContain("gloss-add");

    // Đồng âm: gloss của nghĩa khác nằm trong e.extra của thẻ khi thêm từ
    // đồng âm vào phiên học (synBlockHTML → synAddBtn → exampleBlocksHTML).
    const syn = w.eval(`(()=>{
      for(const t of TOPICS) for(const word of (t.words||[])){
        const htmlText = synBlockHTML(word);
        if(!htmlText.includes('data-p="h"')) continue;
        const added = window._synAdd.find(o=>o.ex && o.ex[0] && o.ex[0].extra &&
          o.ex[0].extra.includes('gloss-add'));
        if(added) return exampleBlocksHTML(added.ex);
      }
      return '';
    })()`) as string;
    expect(syn).toContain("gloss-add");
    const container = renderGloss(syn);
    expect(buttonsIn(container).length).toBeGreaterThan(0);
  });

  it("rà soát toàn bộ gloss: mục có nút + đều có dạng gốc + nghĩa dùng được", () => {
    const audit = w.eval(`(()=>{
      let items = 0, withAdd = 0, bad = [];
      const push = (g)=>{
        String(g||'').split(/\\.\\s+/).map(x=>x.trim().replace(/\\.$/,'')).filter(Boolean)
          .forEach(cl=>glossClauseItems(cl,'').forEach(it=>{
            items++;
            if(it.add){
              withAdd++;
              if(!it.add.kr || !it.add.vi || (/\\d/.test(it.add.kr) && !glossOccurrences(it.add.kr).length) ||
                 /^(은|는|을|를|에|에서|에게|와|과|의|로|으로|가)$/.test(it.add.kr))
                bad.push(cl+' => '+JSON.stringify(it.add));
            }
          }));
      };
      TOPICS.forEach(t=>(t.words||[]).forEach(word=>(word.ex||[]).forEach(e=>{ if(e.g) push(e.g); })));
      Object.values(window.KR_RELATED_EXAMPLES||{}).forEach(v=>(v.ex||[]).forEach(e=>push(e.g)));
      Object.values(window.KR_HOM_GLOSS||{}).forEach(g=>push(g));
      return {items, withAdd, bad: bad.slice(0, 10)};
    })()`) as { items: number; withAdd: number; bad: string[] };
    expect(audit.items).toBeGreaterThan(11000);
    expect(audit.withAdd).toBeGreaterThan(10000);
    expect(audit.bad).toEqual([]);
  });
});

describe("dấu +/✓ nút gloss-add không bị vòng tròn ::before che (lỗi 20/12)", () => {
  it("CSS: ký tự nằm trong span z-index trên ::before, nút disabled không bị mờ", () => {
    // Nguyên nhân lỗi: ::before position:absolute nền đặc vẽ đè ký tự trần.
    expect(html).toMatch(/\.gloss-add::before\{[^}]*z-index:0/);
    expect(html).toMatch(/\.gloss-add-ic\{[^}]*position:relative;[^}]*z-index:1/);
    expect(html).toMatch(/\.gloss-add\{[^}]*isolation:isolate/);
    expect(html).toMatch(/\.gloss-add:disabled\{[^}]*opacity:1/);
    // Sao yêu thích đang bật không dùng --accent (tương phản sáng chỉ 2.19).
    expect(html).not.toMatch(/\.star-btn\.active\{color:var\(--accent\);/);
    expect(html).not.toMatch(/\.topic-fav-btn\.active\{color:var\(--accent\);/);
  });

  it("HTML nút có span.gloss-add-ic chứa +/✓; refresh giữ span, kể cả HTML cũ không span", () => {
    const out = w.eval(
      `splitGlossHTML({g:"원인: nguyên nhân. 알다: biết"})`,
    ) as string;
    const container = renderGloss(out);
    const btns = buttonsIn(container);
    expect(btns.length).toBe(2);
    for (const b of btns) {
      const ic = b.querySelector(".gloss-add-ic");
      expect(ic).toBeTruthy();
      expect(["+", "✓"]).toContain(ic.textContent);
      expect(b.textContent).toBe(ic.textContent);
    }
    // HTML dựng sẵn kiểu cũ (ký tự trần, chưa có span) → refresh tự tạo span.
    const legacy = doc.createElement("div");
    legacy.innerHTML =
      '<button type="button" class="gloss-add" data-kr="원인" data-vi="nguyên nhân" data-roman="">+</button>';
    doc.body.appendChild(legacy);
    w.eval("refreshGlossAddButtons")(legacy);
    const legacyBtn = legacy.querySelector(".gloss-add");
    expect(legacyBtn.querySelector(".gloss-add-ic")).toBeTruthy();
    expect(["+", "✓"]).toContain(legacyBtn.textContent);
  });
});

describe("nút +/✓ TỪ VỰNG MỚI bấm hai chiều thêm/gỡ (yêu cầu 20/12)", () => {
  it("bấm + thêm (✓, tiến độ tăng mọi topic) → bấm ✓ gỡ (+, tiến độ giảm, Leitner xóa) → thêm lại mức 1", () => {
    const out = w.eval(
      `splitGlossHTML({g:"원인: nguyên nhân. 알다: biết"})`,
    ) as string;
    const c1 = renderGloss(out);
    const c2 = renderGloss(out);
    const btn = buttonsIn(c1).find((b) => b.dataset.kr === "원인");
    const twin = buttonsIn(c2).find((b) => b.dataset.kr === "원인");
    expect(btn.textContent).toBe("+");
    expect(btn.disabled).toBe(false);

    const topicIds = w.eval(
      `[...new Set(wordOccurrences(wordIdentity({kr:'원인',vi:'nguyên nhân'})).map(o=>o.topicId))]`,
    ) as string[];
    expect(topicIds.length).toBeGreaterThan(0);
    const counts = () =>
      topicIds.map((id) => w.eval(`learnedCount(${JSON.stringify(id)})`) as number);
    const before = counts();
    const totalBefore = w.eval("totalLearnedCount()") as number;

    // Bấm +: thêm vào danh sách học, đồng bộ mọi topic + mọi nút cùng từ.
    btn.click();
    expect(btn.textContent).toBe("✓");
    expect(twin.textContent).toBe("✓");
    expect(btn.disabled).toBe(false);
    expect(btn.getAttribute("aria-pressed")).toBe("true");
    expect(btn.getAttribute("aria-label")).toContain("gỡ khỏi danh sách học");
    expect(counts()).toEqual(before.map((n) => n + 1));
    expect(w.eval("totalLearnedCount()")).toBe(totalBefore + 1);
    expect(w.eval("examWordIsLearned({kr:'원인',vi:'nguyên nhân'})")).toBe(true);
    for (const id of topicIds) expect(learnedLS()[id]?.["원인"]).toBeTruthy();
    expect(
      (w.eval("allLearnedWordsFlat().map(x=>x.kr)") as string[]).includes("원인"),
    ).toBe(true);

    // Bấm ✓: gỡ khỏi danh sách học ở mọi topic, tiến độ giảm đúng như cũ.
    btn.click();
    expect(btn.textContent).toBe("+");
    expect(twin.textContent).toBe("+");
    expect(btn.getAttribute("aria-pressed")).toBe("false");
    expect(counts()).toEqual(before);
    expect(w.eval("totalLearnedCount()")).toBe(totalBefore);
    expect(w.eval("examWordIsLearned({kr:'원인',vi:'nguyên nhân'})")).toBe(false);
    for (const id of topicIds) expect(learnedLS()[id]?.["원인"]).toBeFalsy();
    expect(
      (w.eval("allLearnedWordsFlat().map(x=>x.kr)") as string[]).includes("원인"),
    ).toBe(false);
    // kr_learned_vi phái sinh cũng không còn từ đã gỡ.
    const vi = JSON.parse(w.localStorage.getItem("kr_learned_vi") || "{}");
    expect(vi["원인"]).toBeFalsy();

    // Thêm lại sau khi gỡ: mục Leitner mới mức 1 như từ mới.
    twin.click();
    expect(twin.textContent).toBe("✓");
    expect(btn.textContent).toBe("✓");
    expect(counts()).toEqual(before.map((n) => n + 1));
    expect(learnedLS()[topicIds[0]!]["원인"].lvl).toBe(1);
  });

  it("gỡ từ chỉ có ở topic runtime luyen-de cũng sạch; gỡ từ chưa học không lỗi", () => {
    expect(
      w.eval("removeExamVocabFromLearned({kr:'없는단어xyz',vi:'không có'})"),
    ).toBe(false);
    // 뽀로로 đã được thêm ở test trước vào luyen-de (nếu chưa thì thêm trước).
    w.eval("addExamVocabToLearned({kr:'뽀로로',vi:'nhân vật Pororo',roman:''})");
    expect(w.eval("examWordIsLearned({kr:'뽀로로',vi:'nhân vật Pororo'})")).toBe(true);
    expect(
      w.eval("toggleExamVocabLearned({kr:'뽀로로',vi:'nhân vật Pororo'})"),
    ).toBe(false);
    expect(learnedLS()["luyen-de"]?.["뽀로로"]).toBeFalsy();
    expect(
      w.eval("toggleExamVocabLearned({kr:'뽀로로',vi:'nhân vật Pororo',roman:''})"),
    ).toBe(true);
    expect(learnedLS()["luyen-de"]["뽀로로"].lvl).toBe(1);
  });
});
