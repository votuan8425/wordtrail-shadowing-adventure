// Chủ đề "Trái nghĩa" (19/12): học theo cặp từ trái nghĩa — thẻ hiện cả hai
// từ + nghĩa/phiên âm + ví dụ đầy đủ từng từ; học một cặp tính tiến độ hai
// từ và đồng bộ sang topic gốc; chấm lại không nhân đôi Leitner/tiến độ.
import { readFileSync } from "node:fs";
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
  const w = dom.window;
  const doc = w.document;
  return {
    w,
    doc,
    errors,
    click: (id: string) => (doc.getElementById(id) as HTMLElement).click(),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    learned: () => JSON.parse(w.localStorage.getItem("kr_learned") || "{}") as any,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    eval: (code: string) => w.eval(code) as any,
  };
}

// Chạm vào thẻ cặp để hiện nghĩa + ví dụ (mặt đầu chỉ hai từ tiếng Hàn).
const reveal = (app: ReturnType<typeof loadApp>) =>
  (app.doc.getElementById("card") as HTMLElement).click();

// Phiên học cặp xác định: 밝다 ⇄ 어둡다 rồi 싸다 ⇄ 비싸다.
function startPairSession(app: ReturnType<typeof loadApp>) {
  app.eval(`
    selTopic = TOPICS.find(t=>t.id==='trainghia');
    selMode = 'antonym'; inReviewTab = false; inStatsTab = false; inExamTab = false;
    const findPair = (x,y)=>selTopic.pairs.find(p=>
      (p.a.kr===x && p.b.kr===y) || (p.a.kr===y && p.b.kr===x));
    session = {mode:'antonym',
      words:[findPair('밝다','어둡다'), findPair('싸다','비싸다')].map(antonymPairItem),
      idx:0, correct:0, wrong:0};
    render();
  `);
}

describe("dữ liệu cặp trái nghĩa", () => {
  it("192 cặp / 384 từ, mỗi từ một cặp duy nhất, đủ nghĩa + phiên âm + ví dụ, không thêm từ mới vào kho", () => {
    expect(html).toContain("/kr-antonym-pairs.js?v=3");
    const app = loadApp();
    expect(app.errors).toEqual([]);
    const audit = app.eval(`(()=>{
      const t = TOPICS.find(x=>x.id==='trainghia');
      const ids = t.words.map(w=>wordIdentity(w));
      return {
        dataPairs: window.KR_ANTONYM_PAIRS.length,
        pairs: t.pairs.length,
        words: t.words.length,
        uniqueIds: new Set(ids).size,
        incomplete: t.words.filter(w=>!w.roman || !w.vi || !(w.ex||[]).length).map(w=>w.kr),
        uniqueKho: uniqueWordCount(),
        hasBright: t.pairs.some(p=>[p.a.kr,p.b.kr].sort().join()===['밝다','어둡다'].sort().join()),
        hasCheap: t.pairs.some(p=>[p.a.kr,p.b.kr].sort().join()===['싸다','비싸다'].sort().join()),
        bitter: t.words.filter(w=>w.kr==='쓰다').map(w=>w.vi),
      };
    })()`);
    expect(audit.dataPairs).toBe(192);
    expect(audit.pairs).toBe(192);
    expect(audit.words).toBe(384); // tiến độ tính theo từ = cặp x 2
    expect(audit.uniqueIds).toBe(384);
    expect(audit.incomplete).toEqual([]);
    expect(audit.uniqueKho).toBe(3431); // audit 28/12: gộp lemma/trùng (-19 định danh) + 24 mục gloss còn thiếu; bảng số không tính
    expect(audit.hasBright).toBe(true);
    expect(audit.hasCheap).toBe(true);
    expect(audit.bitter).toEqual(["đắng"]); // 쓰다 đắng, không lẫn 쓰다 viết
  }, 30000);
});

describe("lưới topic + màn chọn số cặp", () => {
  it("thẻ Trái nghĩa trong lưới 3 cột hiện cặp/từ + tiến độ; mở vào chọn số cặp", () => {
    const app = loadApp();
    app.eval(`selTopic=null; selGroup=null; selMode=null; session=null; render();`);
    const card = [...app.doc.querySelectorAll(".topic-main")].find(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (b: any) => b.dataset.id === "trainghia",
    ) as HTMLElement;
    expect(card).toBeTruthy();
    expect(card.textContent).toContain("Trái nghĩa");
    expect(card.textContent).toContain("192 cặp · 384 từ");
    expect(card.textContent).toContain("0%");
    expect(app.doc.querySelector(".topic-grid")).toBeTruthy();

    card.click();
    expect(app.doc.body.textContent).toContain("192 cặp · 384 từ");
    expect(app.doc.body.textContent).toContain("Đã học 0/384 từ");
    expect(app.doc.body.textContent).toContain("Hôm nay học bao nhiêu cặp?");
    expect(app.doc.getElementById("countNote")?.textContent).toBe("10 cặp = 20 từ (học 1 được 2)");
    // Ví dụ cặp mẫu sáng/tối + rẻ/đắt.
    expect(app.doc.body.textContent).toContain("밝다");
    expect(app.doc.body.textContent).toContain("어둡다");
    expect(app.doc.body.textContent).toContain("싸다");
    expect(app.doc.body.textContent).toContain("비싸다");

    // Chọn 5 cặp rồi bắt đầu: phiên 5 thẻ cặp.
    const chip5 = [...app.doc.querySelectorAll(".count-chip")].find(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (c: any) => c.dataset.n === "5",
    ) as HTMLElement;
    chip5.click();
    expect(app.doc.getElementById("countNote")?.textContent).toBe("5 cặp = 10 từ (học 1 được 2)");
    app.click("pairBtn");
    expect(app.eval("session.mode")).toBe("antonym");
    expect(app.eval("session.words.length")).toBe(5);
    expect(app.doc.querySelector(".study-count")?.textContent).toBe("1/5");
    expect(app.doc.body.textContent).toContain("Cặp trái nghĩa · học 1 được 2");
  }, 30000);
});

describe("thẻ cặp: hai từ + ví dụ đầy đủ từng từ", () => {
  it("hiện cả hai từ đối xứng, nghĩa + phiên âm + loa từng từ, ví dụ + dịch + phiên âm + TỪ VỰNG MỚI nút +", () => {
    const app = loadApp();
    startPairSession(app);
    // Mặt đầu: chỉ hai từ tiếng Hàn + loa/sao, chưa nghĩa/ví dụ/nút chấm.
    const front = app.doc.getElementById("card")!;
    expect([...front.querySelectorAll(".pair-kr")].map((e) => e.textContent)).toEqual(["어둡다", "밝다"]);
    expect(front.querySelectorAll(".pair-vi").length).toBe(0);
    expect(front.querySelectorAll(".example").length).toBe(0);
    expect(front.textContent).not.toContain("để xem nghĩa");
    expect(front.querySelector(".flash-hint")).toBeNull();
    expect(app.doc.getElementById("evalYes")).toBeNull();
    // Chạm thẻ: hiện đầy đủ nghĩa + phiên âm + ví dụ từng từ.
    reveal(app);
    const card = app.doc.getElementById("card")!;
    const pairKrs = [...card.querySelectorAll(".pair-kr")].map((e) => e.textContent);
    expect(pairKrs).toEqual(["어둡다", "밝다"]); // thứ tự trong dữ liệu cặp
    expect(card.querySelector(".pair-vs")?.textContent).toBe("⇄");
    expect(card.textContent).toContain("eo-dup-da");
    expect(card.textContent).toContain("bak-da");
    const pairVis = [...card.querySelectorAll(".pair-vi")].map((e) => e.textContent);
    expect(pairVis).toEqual(["tối, tối tăm", "sáng"]);
    // Loa + sao từ khó cho từng từ.
    expect(card.querySelectorAll("[data-speak-kr]").length).toBe(2);
    expect(card.querySelectorAll("[data-hard-kr]").length).toBe(2);
    // Ví dụ của CẢ hai từ: câu tiếng Hàn hiện, bản dịch ẩn trong panel
    // Giải thích đang đóng cho tới khi bấm Giải thích (user 29/12).
    const ex = app.eval(
      `session.words[0].a.ex[0].kr + '|' + session.words[0].b.ex[0].kr + '|' + session.words[0].a.ex[0].vi + '|' + session.words[0].b.ex[0].vi`,
    ) as string;
    const [exA, exB, exViA, exViB] = ex.split("|");
    expect(card.textContent).toContain(exA);
    expect(card.textContent).toContain(exB);
    expect(card.querySelectorAll(".pair-side .example").length).toBeGreaterThanOrEqual(2);
    expect(card.querySelectorAll(".example .speak-btn-sm").length).toBeGreaterThanOrEqual(2);
    const firstExamples = [...card.querySelectorAll(".pair-side")].map(
      (side) => side.querySelector(".example")!,
    );
    expect(firstExamples.length).toBe(2);
    firstExamples.forEach((example, i) => {
      expect(example.querySelector(":scope > .ex-vi")).toBeNull();
      expect(example.classList.contains("open")).toBe(false);
      const panel = example.querySelector(".ex-more")! as HTMLElement & { inert: boolean };
      expect(panel.hasAttribute("inert")).toBe(true);
      expect(panel.querySelector(".ex-vi")?.textContent).toBe(i === 0 ? exViA : exViB);
    });
    // Mở Giải thích của ví dụ đầu: dịch câu + phiên âm + TỪ VỰNG MỚI + nút +.
    (card.querySelector(".ex-toggle") as HTMLElement).click();
    expect(firstExamples[0].classList.contains("open")).toBe(true);
    const more = card.querySelector(".example .ex-more")! as HTMLElement & { inert: boolean };
    expect(more.inert).toBe(false);
    expect(more.textContent).toContain(exViA);
    expect(more.textContent).toContain("Phiên âm (đọc gần giống tiếng Việt)");
    expect(more.textContent).toContain("Từ vựng mới");
    expect(more.querySelector(".gloss-add")).toBeTruthy();
    // Điều hướng cặp + nút chấm cả cặp.
    expect(app.doc.getElementById("prevBtn")?.textContent).toContain("Cặp trước");
    expect((app.doc.getElementById("prevBtn") as HTMLButtonElement).disabled).toBe(true);
    expect(app.doc.getElementById("evalYes")?.textContent).toContain("Đã nhớ");
    expect(app.doc.getElementById("evalNo")?.textContent).toContain("Chưa nhớ");
  }, 30000);
});

describe("học 1 được 2 + đồng bộ topic gốc + chấm lại không nhân đôi", () => {
  it("Đã nhớ một cặp: tiến độ +2, topic gốc đồng bộ, Ôn tập đúng 2 thẻ; chấm lại/đổi kết quả không nhân đôi", () => {
    const app = loadApp();
    startPairSession(app);

    // 어둡다 ⇄ 밝다: chạm thẻ → Đã nhớ → cả hai từ đã học, tiến độ +2.
    reveal(app);
    app.click("evalYes");
    expect(app.eval("learnedCount('trainghia')")).toBe(2);
    expect(app.learned().trainghia["어둡다"].lvl).toBe(1);
    expect(app.learned().trainghia["밝다"].lvl).toBe(1);
    // Đồng bộ topic gốc: 어둡다 ở TOPIK I + Tính từ/Đồ vật, 밝다 ở Tính từ/Đồ vật.
    expect(app.learned().topik1["어둡다"].lvl).toBe(1);
    expect(app.learned().tt_dovat["어둡다"].lvl).toBe(1);
    expect(app.learned().tt_dovat["밝다"].lvl).toBe(1);
    expect(app.eval("totalLearnedCount()")).toBe(2);
    expect(app.eval("allLearnedWordsFlat().length")).toBe(2); // Ôn tập: mỗi từ một thẻ
    expect(app.eval("session.correct")).toBe(1);
    expect(app.doc.querySelector(".study-count")?.textContent).toBe("2/2");

    // Cặp trước + chấm Đã nhớ lại: Leitner + tiến độ + số đếm giữ nguyên.
    app.click("prevBtn");
    expect(app.doc.getElementById("evalYes")!.classList.contains("eval-chosen")).toBe(true);
    app.click("evalYes");
    expect(app.learned().trainghia["어둡다"].lvl).toBe(1);
    expect(app.learned().trainghia["밝다"].lvl).toBe(1);
    expect(app.eval("learnedCount('trainghia')")).toBe(2);
    expect(app.eval("session.correct")).toBe(1);
    expect(app.eval("session.words.length")).toBe(2);

    // Đổi sang Chưa nhớ: hai từ mới học hôm nay bị gỡ ở mọi topic,
    // cặp được xếp học lại cuối phiên (2 → 3).
    app.click("prevBtn");
    app.click("evalNo");
    expect(app.eval("learnedCount('trainghia')")).toBe(0);
    expect(app.learned().topik1?.["어둡다"]).toBeFalsy();
    expect(app.learned().tt_dovat?.["밝다"]).toBeFalsy();
    expect(app.eval("session.correct")).toBe(0);
    expect(app.eval("session.wrong")).toBe(1);
    expect(app.eval("session.words.length")).toBe(3);

    // Đổi lại Đã nhớ: mức 1 như chấm đúng một lần, gỡ thẻ học lại (3 → 2).
    app.click("prevBtn");
    app.click("evalYes");
    expect(app.learned().trainghia["어둡다"].lvl).toBe(1);
    expect(app.learned().trainghia["밝다"].lvl).toBe(1);
    expect(app.eval("learnedCount('trainghia')")).toBe(2);
    expect(app.eval("session.words.length")).toBe(2);

    // Cặp 싸다 ⇄ 비싸다 (mặt đầu): chạm thẻ → Chưa nhớ → gặp lại cuối
    // phiên ở mặt đầu, chạm thẻ → Đã nhớ → hoàn thành.
    expect(app.doc.getElementById("evalNo")).toBeNull();
    reveal(app);
    app.click("evalNo");
    expect(app.doc.querySelector(".study-count")?.textContent).toBe("3/3");
    expect(app.eval("learnedCount('trainghia')")).toBe(2);
    expect(app.doc.getElementById("evalYes")).toBeNull();
    reveal(app);
    app.click("evalYes");
    expect(app.doc.body.textContent).toContain("Hoàn thành!");
    expect(app.doc.body.textContent).toContain("2 cặp = 4 từ");
    const stats = [...app.doc.querySelectorAll(".result-stat b")].map((b) => b.textContent);
    expect(stats).toEqual(["1", "1", "2"]); // Cặp đã nhớ / chưa nhớ / tổng cặp
    expect(app.eval("learnedCount('trainghia')")).toBe(4);
    expect(app.learned().muasam["싸다\u0000rẻ"].lvl).toBe(1);
    expect(app.learned().muasam["비싸다"].lvl).toBe(1);

    // Thống kê hiện chủ đề Trái nghĩa với tiến độ theo từ.
    app.eval(`session=null; selMode=null; selTopic=null; inStatsTab=true; render();`);
    expect(app.doc.body.textContent).toContain("Trái nghĩa");
    expect(app.doc.body.textContent).toContain("4/384 từ");
  }, 30000);

  it("từ đã học ở topic gốc phản ánh vào tiến độ Trái nghĩa; đồng âm khác nghĩa không lây", () => {
    const app = loadApp();
    // Học 크다 ở TOPIK I + 작다 ở Tính từ/Kích thước → Trái nghĩa tính 2 từ.
    app.eval(`reviewWord('topik1','크다',true,'to, lớn')`);
    app.eval(`reviewWord('tt_kichthuoc','작다',true,'nhỏ')`);
    expect(app.eval("learnedCount('trainghia')")).toBe(2);
    app.eval(`selTopic=TOPICS.find(t=>t.id==='trainghia'); selMode=null; session=null; render();`);
    expect(app.doc.body.textContent).toContain("Đã học 2/384 từ");

    // Cặp 달다 ⇄ 쓰다 (đắng): học xong chỉ tính 쓰다 đắng, không lây 쓰다 viết.
    app.eval(`
      selMode='antonym';
      const p = selTopic.pairs.find(x=>x.a.kr==='달다' || x.b.kr==='달다');
      session={mode:'antonym', words:[antonymPairItem(p)], idx:0, correct:0, wrong:0};
      render();
    `);
    reveal(app);
    app.click("evalYes");
    expect(app.eval(`examWordIsLearned({kr:'쓰다',vi:'đắng'})`)).toBe(true);
    expect(app.eval(`examWordIsLearned({kr:'쓰다',vi:'viết'})`)).toBe(false);
    expect(app.learned().dongtu?.["쓰다"]).toBeFalsy();
    expect(app.eval("learnedCount('trainghia')")).toBe(4);
  }, 30000);

  it("chọn cặp ưu tiên cặp còn từ chưa học trước cặp đã học", () => {
    const app = loadApp();
    const picked = app.eval(`(()=>{
      const t = TOPICS.find(x=>x.id==='trainghia');
      const keepFresh = new Set(['밝다','어둡다','싸다','비싸다']);
      const today = todayStr();
      learned = {trainghia:{}};
      t.words.forEach(w=>{
        if(!keepFresh.has(w.kr)) learned.trainghia[wordIdentity(w)] = {d:today, lvl:1, next:addDays(today,2)};
      });
      syncLearnedAcrossTopics(); saveLearned();
      return pickAntonymPairs(t, 5).map(p=>p.a.kr+'/'+p.b.kr);
    })()`) as string[];
    expect(picked).toHaveLength(5);
    const firstTwo = picked.slice(0, 2).sort();
    expect(firstTwo).toEqual(["싸다/비싸다", "어둡다/밝다"].sort());
  }, 30000);
});

describe("thẻ cặp lật hai chiều", () => {
  it("chạm mặt nghĩa về mặt đầu (chỉ hai từ Hàn), chạm nữa lại sang nghĩa; loa không lật nhầm", () => {
    const app = loadApp();
    startPairSession(app);
    reveal(app);
    expect(app.doc.querySelectorAll(".pair-vi").length).toBe(2);
    // Loa từng từ trên mặt nghĩa không lật thẻ.
    (app.doc.querySelector("[data-speak-kr]") as HTMLElement).click();
    expect(app.doc.querySelectorAll(".pair-vi").length).toBe(2);
    // Chạm vùng trống mặt nghĩa → mặt đầu: chỉ hai từ Hàn, không nghĩa/ví
    // dụ/nút chấm/dòng gợi ý.
    (app.doc.querySelector(".pair-vs") as HTMLElement).click();
    const front = app.doc.getElementById("card")!;
    expect([...front.querySelectorAll(".pair-kr")].map((e) => e.textContent)).toEqual(["어둡다", "밝다"]);
    expect(front.querySelectorAll(".pair-vi").length).toBe(0);
    expect(front.querySelectorAll(".example").length).toBe(0);
    expect(front.textContent).not.toContain("để xem nghĩa");
    expect(app.doc.getElementById("evalYes")).toBeNull();
    // Chạm nữa → mặt nghĩa + nút chấm, chấm cả cặp như cũ.
    reveal(app);
    expect(app.doc.querySelectorAll(".pair-vi").length).toBe(2);
    app.click("evalYes");
    expect(app.eval("learnedCount('trainghia')")).toBe(2);
  }, 30000);
});
