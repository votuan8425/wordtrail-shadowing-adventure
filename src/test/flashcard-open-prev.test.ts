// Flashcard lật hai chiều (20/12, user chốt 3 điểm): mặt đầu chỉ hiện từ
// tiếng Hàn (+ loa/sao từ khó), KHÔNG dòng gợi ý "bấm vào để xem nghĩa";
// chạm vào thẻ chuyển sang nghĩa + giải thích + nút chấm; chạm vùng trống
// mặt nghĩa chuyển về mặt đầu, chạm nữa lại sang mặt nghĩa. Không có nút
// "Xem nghĩa" riêng. Nút "Từ trước" quay lại xem/chấm lại từ cũ (đã chấm
// thì hiện đầy đủ ngay) mà không nhân đôi Leitner/tiến độ.
// Áp dụng học topic + ôn tập (Trái nghĩa ở antonym-topic.test.ts).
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
  // Chỉ nạp dữ liệu thẻ học (đồng/trái nghĩa, phiên âm ví dụ); luyện đề
  // không liên quan flashcard nên bỏ qua cho nhẹ.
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
    kr: () => doc.querySelector(".kr-word")?.textContent,
    click: (id: string) => (doc.getElementById(id) as HTMLElement).click(),
    // Chạm vào thẻ để hiện nghĩa + giải thích.
    reveal: () => (doc.getElementById("card") as HTMLElement).click(),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    learned: () => JSON.parse(w.localStorage.getItem("kr_learned") || "{}") as any,
  };
}

// Phiên học topic Gia đình với 3 từ đầu: 가족 / 아버지 / 어머니.
function startTopicFlash(app: ReturnType<typeof loadApp>) {
  app.w.eval(`
    selTopic = TOPICS.find(t=>t.id==='giadinh');
    selMode = 'flash'; inReviewTab = false; inStatsTab = false; inExamTab = false;
    session = {mode:'flash', words: selTopic.words.slice(0,3).map(x=>({...x})), idx:0, correct:0, wrong:0};
    render();
  `);
}

describe("flashcard mặt đầu chỉ tiếng Hàn, chạm thẻ mới hiện nghĩa", () => {
  it("không nút Xem nghĩa riêng, không dòng gợi ý chạm thẻ; iframe ?v=61", () => {
    for (const dead of [
      "Xem mặt trước",
      "study-flip",
      "front-content",
      "back-content",
      "flipped",
      "Chạm vào thẻ để xem nghĩa",
      "flash-hint",
    ]) {
      expect(html, dead).not.toContain(dead);
    }
    const root = readFileSync(resolve("src/routes/__root.tsx"), "utf8");
    expect(root).toContain("/hoc-tieng-han.html?v=75");
  });

  it("mở thẻ chỉ thấy từ Hàn + loa/sao, không dòng gợi ý; chạm thẻ mới thấy nghĩa + ví dụ + nút chấm", () => {
    const app = loadApp();
    expect(app.errors).toEqual([]);
    startTopicFlash(app);
    expect(app.kr()).toBe("가족");
    const card = app.doc.getElementById("card")!;
    // Mặt đầu: không nghĩa, không roman, không ví dụ, không nút chấm.
    expect(card.querySelector(".meaning")).toBeNull();
    expect(card.querySelector(".roman-pill")).toBeNull();
    expect(card.querySelectorAll(".example").length).toBe(0);
    expect(card.textContent).not.toContain("gia đình");
    expect(card.textContent).not.toContain("để xem nghĩa");
    expect(card.querySelector(".flash-hint")).toBeNull();
    expect(app.doc.getElementById("evalYes")).toBeNull();
    expect(app.doc.getElementById("evalNo")).toBeNull();
    // Loa + sao từ khó vẫn có ở mặt đầu; bấm loa không lật thẻ.
    expect(app.doc.getElementById("speakBtn")).toBeTruthy();
    expect(app.doc.getElementById("starBtn")).toBeTruthy();
    app.click("speakBtn");
    expect(app.doc.querySelector(".meaning")).toBeNull();
    // Thẻ đầu: Từ trước + Từ tiếp đều disabled.
    const prev = app.doc.getElementById("prevBtn") as HTMLButtonElement;
    const next = app.doc.getElementById("nextBtn") as HTMLButtonElement;
    expect(prev.textContent).toContain("Từ trước");
    expect(prev.disabled).toBe(true);
    expect(next.disabled).toBe(true);

    // Chạm vào thẻ: hiện roman + nghĩa + ví dụ + nút chấm.
    app.reveal();
    expect(app.kr()).toBe("가족");
    const card2 = app.doc.getElementById("card")!;
    expect(card2.textContent).toContain("ga-jok");
    expect(card2.querySelector(".meaning")?.textContent).toBe("gia đình");
    expect(card2.querySelectorAll(".example").length).toBeGreaterThan(0);
    expect(card2.textContent).toContain("우리 가족은 네 명입니다.");
    expect(app.doc.getElementById("evalYes")).toBeTruthy();
    expect(app.doc.getElementById("evalNo")).toBeTruthy();
  }, 30000);

  it("mặt nghĩa ẩn dịch câu ví dụ; bấm Giải thích mới hiện dịch + phân tích, Thu gọn ẩn lại; nút + hoạt động", () => {
    const app = loadApp();
    startTopicFlash(app);
    app.reveal();
    // Nghĩa của từ chính vẫn hiện; câu ví dụ tiếng Hàn hiện nhưng bản dịch
    // của câu chỉ nằm trong panel Giải thích đang đóng (inert, chưa .open).
    expect(app.doc.querySelector(".meaning")?.textContent).toBe("gia đình");
    const example = app.doc.querySelector(".example")!;
    expect(example.querySelector(".ex-kr")?.textContent).toContain("우리 가족은 네 명입니다.");
    expect(example.querySelector(":scope > .ex-vi")).toBeNull();
    const more = example.querySelector(".ex-more")! as HTMLElement & { inert: boolean };
    expect(example.classList.contains("open")).toBe(false);
    expect(more.hasAttribute("inert")).toBe(true);
    expect(more.querySelector(".ex-vi")?.textContent).toBe("Gia đình tôi có 4 người.");
    const toggle = app.doc.querySelector(".ex-toggle") as HTMLElement;
    expect(toggle.textContent).toContain("Giải thích");
    toggle.click();
    expect(example.classList.contains("open")).toBe(true);
    expect(more.inert).toBe(false);
    expect(toggle.textContent).toContain("Thu gọn");
    expect(more.textContent).toContain("Gia đình tôi có 4 người.");
    expect(more.textContent).toContain("Phiên âm (đọc gần giống tiếng Việt)");
    expect(more.textContent).toContain("Từ vựng mới");
    expect(more.textContent).toContain("Ngữ pháp trong câu");
    // Thu gọn: dịch câu ẩn lại cùng panel.
    toggle.click();
    expect(example.classList.contains("open")).toBe(false);
    expect(more.inert).toBe(true);
    expect(toggle.textContent).toContain("Giải thích");
    toggle.click();
    const addBtn = [...app.doc.querySelectorAll(".gloss-add")].find(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (b: any) => !b.disabled,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ) as any;
    expect(addBtn).toBeTruthy();
    addBtn.click();
    expect(addBtn.textContent).toBe("✓");
    expect(
      app.w.eval(
        `examWordIsLearned({kr:${JSON.stringify(addBtn.dataset.kr)},vi:${JSON.stringify(addBtn.dataset.vi)}})`,
      ),
    ).toBe(true);
    // Vẫn ở nguyên thẻ, nghĩa vẫn hiện.
    expect(app.kr()).toBe("가족");
    expect(app.doc.querySelector(".meaning")?.textContent).toBe("gia đình");
  }, 30000);
});

describe("nút Từ trước + chấm lại không nhân đôi tiến độ (học topic)", () => {
  it("thẻ tiếp theo lại mặt đầu; quay lại từ đã chấm hiện đầy đủ; chấm lại/đổi kết quả đúng Leitner + hàng học lại", () => {
    const app = loadApp();
    startTopicFlash(app);

    // 가족: chạm thẻ → Đã nhớ → Leitner mức 1, sang 아버지 mặt đầu.
    app.reveal();
    app.click("evalYes");
    expect(app.kr()).toBe("아버지");
    expect(app.doc.querySelector(".meaning")).toBeNull();
    expect(app.doc.getElementById("evalYes")).toBeNull();
    expect(app.learned().giadinh["가족"].lvl).toBe(1);
    expect(app.w.eval("session.correct")).toBe(1);

    // Từ trước → về 가족, hiện đầy đủ ngay + lựa chọn cũ được đánh dấu;
    // Từ tiếp bật và quay lại 아버지 vẫn mặt đầu (chưa chạm xem).
    app.click("prevBtn");
    expect(app.kr()).toBe("가족");
    expect(app.doc.querySelector(".meaning")?.textContent).toBe("gia đình");
    expect(app.doc.querySelector(".study-count")?.textContent).toBe("1/3");
    expect(app.doc.getElementById("evalYes")!.classList.contains("eval-chosen")).toBe(true);
    expect((app.doc.getElementById("nextBtn") as HTMLButtonElement).disabled).toBe(false);
    app.click("nextBtn");
    expect(app.kr()).toBe("아버지");
    expect(app.doc.querySelector(".meaning")).toBeNull();
    expect(app.w.eval("session.correct")).toBe(1);

    // Quay lại chấm Đã nhớ lần nữa: Leitner + số đếm giữ nguyên.
    app.click("prevBtn");
    app.click("evalYes");
    expect(app.kr()).toBe("아버지");
    expect(app.learned().giadinh["가족"].lvl).toBe(1);
    expect(app.w.eval("session.correct")).toBe(1);
    expect(app.w.eval("session.wrong")).toBe(0);
    expect(app.w.eval("session.words.length")).toBe(3);

    // Quay lại đổi sang Chưa nhớ: từ mới học hôm nay bị gỡ khỏi đã học,
    // số đếm chuyển sang sai, thẻ được xếp học lại cuối phiên (3 → 4).
    app.click("prevBtn");
    app.click("evalNo");
    expect(app.kr()).toBe("아버지");
    expect(app.learned().giadinh?.["가족"]).toBeFalsy();
    expect(app.w.eval("session.correct")).toBe(0);
    expect(app.w.eval("session.wrong")).toBe(1);
    expect(app.w.eval("session.words.length")).toBe(4);
    expect(app.doc.querySelector(".study-count")?.textContent).toBe("2/4");
    expect(app.doc.querySelector(".study-remaining")?.textContent).toBe("còn 2 thẻ");

    // Đổi lại Đã nhớ: Leitner mức 1 như chấm đúng một lần, thẻ học lại bị
    // gỡ (4 → 3), số đếm về đúng.
    app.click("prevBtn");
    expect(app.doc.getElementById("evalNo")!.classList.contains("eval-chosen")).toBe(true);
    app.click("evalYes");
    expect(app.kr()).toBe("아버지");
    expect(app.learned().giadinh["가족"].lvl).toBe(1);
    expect(app.w.eval("session.correct")).toBe(1);
    expect(app.w.eval("session.wrong")).toBe(0);
    expect(app.w.eval("session.words.length")).toBe(3);
    expect(app.doc.querySelector(".study-count")?.textContent).toBe("2/3");

    // Đi hết phiên: 아버지 chạm + Đã nhớ, 어머니 chạm + Chưa nhớ → gặp lại
    // 어머니 cuối phiên ở mặt đầu, chạm + Đã nhớ → hoàn thành.
    app.reveal();
    app.click("evalYes");
    expect(app.kr()).toBe("어머니");
    expect(app.doc.querySelector(".meaning")).toBeNull();
    app.reveal();
    app.click("evalNo");
    expect(app.kr()).toBe("어머니"); // thẻ học lại, mặt đầu
    expect(app.doc.querySelector(".meaning")).toBeNull();
    expect(app.doc.querySelector(".study-count")?.textContent).toBe("4/4");
    app.reveal();
    app.click("evalYes");
    expect(app.doc.body.textContent).toContain("Hoàn thành!");
    const stats = [...app.doc.querySelectorAll(".result-stat b")].map((b) => b.textContent);
    expect(stats).toEqual(["2", "1", "3"]); // Đã nhớ / Chưa nhớ / Tổng
  }, 30000);
});

describe("phiên ôn tập flashcard: mặt đầu tiếng Hàn + Từ trước + chấm lại", () => {
  it("chạm thẻ mới thấy nghĩa; chấm lại cùng kết quả không tăng mức; đổi kết quả hạ đúng mức", () => {
    const app = loadApp();
    app.w.eval(`
      learned = {giadinh:{
        '가족':{d:'2026-12-01',lvl:2,next:'2026-12-10'},
        '아버지':{d:'2026-12-01',lvl:1,next:'2026-12-10'},
      }};
      saveLearned();
      inReviewTab = true; inStatsTab = false; inExamTab = false; reviewMode = 'flash';
      const t = TOPICS.find(x=>x.id==='giadinh');
      reviewSession = {words: t.words.slice(0,2).map(x=>({...x,_topicId:'giadinh'})), idx:0, correct:0, wrong:0};
      render();
    `);
    expect(app.kr()).toBe("가족");
    expect(app.doc.querySelector(".meaning")).toBeNull();
    expect(app.doc.getElementById("evalYes")).toBeNull();
    expect(app.doc.body.textContent).toContain("Mức ghi nhớ 2/5");
    expect((app.doc.getElementById("prevBtn") as HTMLButtonElement).disabled).toBe(true);

    // Chạm thẻ → nghĩa hiện; Đã nhớ: mức 2 → 3, sang 아버지 mặt đầu.
    app.reveal();
    expect(app.doc.querySelector(".meaning")?.textContent).toBe("gia đình");
    app.click("evalYes");
    expect(app.kr()).toBe("아버지");
    expect(app.doc.querySelector(".meaning")).toBeNull();
    expect(app.learned().giadinh["가족"].lvl).toBe(3);

    // Từ trước hiện đầy đủ ngay + chấm Đã nhớ lại: mức giữ 3, không nhân đôi.
    app.click("prevBtn");
    expect(app.kr()).toBe("가족");
    expect(app.doc.querySelector(".meaning")?.textContent).toBe("gia đình");
    app.click("evalYes");
    expect(app.kr()).toBe("아버지");
    expect(app.learned().giadinh["가족"].lvl).toBe(3);
    expect(app.w.eval("reviewSession.correct")).toBe(1);

    // Đổi sang Chưa nhớ: hoàn nguyên mức 2 rồi hạ → mức 1, xếp học lại.
    app.click("prevBtn");
    app.click("evalNo");
    expect(app.kr()).toBe("아버지");
    expect(app.learned().giadinh["가족"].lvl).toBe(1);
    expect(app.w.eval("reviewSession.correct")).toBe(0);
    expect(app.w.eval("reviewSession.wrong")).toBe(1);
    expect(app.w.eval("reviewSession.words.length")).toBe(3);
    expect(app.doc.querySelector(".study-count")?.textContent).toBe("2/3");
  }, 30000);
});

describe("lật hai chiều: chạm mặt nghĩa về mặt đầu, chạm nữa lại sang nghĩa", () => {
  it("học topic: lật qua lại nhiều lần; loa/+/Giải thích trên mặt nghĩa không lật nhầm; vuốt không lật", () => {
    const app = loadApp();
    startTopicFlash(app);
    const meaning = () => app.doc.querySelector(".meaning")?.textContent;

    // Mặt đầu → chạm thẻ → mặt nghĩa.
    app.reveal();
    expect(meaning()).toBe("gia đình");

    // Phần tử tương tác trên mặt nghĩa không lật thẻ: loa, Giải thích, +.
    app.click("speakBtn");
    expect(meaning()).toBe("gia đình");
    (app.doc.querySelector(".ex-toggle") as HTMLElement).click();
    expect(meaning()).toBe("gia đình");
    const addBtn = [...app.doc.querySelectorAll(".gloss-add")].find(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (b: any) => !b.disabled,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ) as any;
    addBtn.click();
    expect(addBtn.textContent).toBe("✓");
    expect(meaning()).toBe("gia đình");

    // Vuốt/cuộn (pointerdown rồi click lệch xa) không lật nhầm.
    const card = app.doc.getElementById("card")!;
    card.dispatchEvent(new app.w.MouseEvent("pointerdown", { bubbles: true, clientX: 100, clientY: 100 }));
    card.dispatchEvent(new app.w.MouseEvent("click", { bubbles: true, clientX: 100, clientY: 220 }));
    expect(meaning()).toBe("gia đình");

    // Chạm vùng trống mặt nghĩa (chữ nghĩa) → về mặt đầu, mất nút chấm,
    // không dòng gợi ý.
    (app.doc.querySelector(".meaning") as HTMLElement).click();
    expect(app.kr()).toBe("가족");
    expect(app.doc.querySelector(".meaning")).toBeNull();
    expect(app.doc.getElementById("evalYes")).toBeNull();
    expect(app.doc.getElementById("card")!.textContent).not.toContain("để xem nghĩa");

    // Chạm nữa → mặt nghĩa; lật thêm một vòng nữa vẫn đúng.
    app.reveal();
    expect(meaning()).toBe("gia đình");
    (app.doc.querySelector(".kr-word") as HTMLElement).click();
    expect(app.doc.querySelector(".meaning")).toBeNull();
    app.reveal();
    expect(meaning()).toBe("gia đình");

    // Chấm Đã nhớ, quay lại: hiện mặt nghĩa + lựa chọn cũ; lật về mặt đầu
    // rồi lật lại mặt nghĩa, chấm lại cùng kết quả không nhân đôi Leitner.
    app.click("evalYes");
    expect(app.kr()).toBe("아버지");
    app.click("prevBtn");
    expect(meaning()).toBe("gia đình");
    expect(app.doc.getElementById("evalYes")!.classList.contains("eval-chosen")).toBe(true);
    (app.doc.querySelector(".meaning") as HTMLElement).click();
    expect(app.doc.querySelector(".meaning")).toBeNull();
    expect(app.doc.getElementById("evalYes")).toBeNull();
    app.reveal();
    expect(meaning()).toBe("gia đình");
    expect(app.doc.getElementById("evalYes")!.classList.contains("eval-chosen")).toBe(true);
    app.click("evalYes");
    expect(app.kr()).toBe("아버지");
    expect(app.learned().giadinh["가족"].lvl).toBe(1);
    expect(app.w.eval("session.correct")).toBe(1);
  }, 30000);

  it("ôn tập: chạm mặt nghĩa về mặt đầu, chạm nữa lại sang nghĩa rồi chấm", () => {
    const app = loadApp();
    app.w.eval(`
      learned = {giadinh:{'가족':{d:'2026-12-01',lvl:2,next:'2026-12-10'}}};
      saveLearned();
      inReviewTab = true; inStatsTab = false; inExamTab = false; reviewMode = 'flash';
      const t = TOPICS.find(x=>x.id==='giadinh');
      reviewSession = {words: t.words.slice(0,1).map(x=>({...x,_topicId:'giadinh'})), idx:0, correct:0, wrong:0};
      render();
    `);
    expect(app.doc.querySelector(".meaning")).toBeNull();
    app.reveal();
    expect(app.doc.querySelector(".meaning")?.textContent).toBe("gia đình");
    (app.doc.querySelector(".meaning") as HTMLElement).click();
    expect(app.doc.querySelector(".meaning")).toBeNull();
    expect(app.doc.getElementById("evalYes")).toBeNull();
    app.reveal();
    expect(app.doc.querySelector(".meaning")?.textContent).toBe("gia đình");
    app.click("evalYes");
    expect(app.learned().giadinh["가족"].lvl).toBe(3);
    expect(app.w.eval("reviewSession.correct")).toBe(1);
  }, 30000);
});
