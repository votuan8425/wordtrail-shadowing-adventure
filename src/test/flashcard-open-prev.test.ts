// Flashcard một mặt (19/12): mở thẻ hiện thẳng nghĩa + ví dụ + TỪ VỰNG MỚI,
// không còn bước "Xem nghĩa"/chạm-lật; nút "Từ trước" quay lại xem/chấm lại
// từ cũ mà không nhân đôi Leitner/tiến độ. Áp dụng học topic + ôn tập.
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

describe("flashcard hiện thẳng nghĩa, không lật thẻ", () => {
  it("không còn nút Xem nghĩa/mặt trước-sau/chạm-lật trong code", () => {
    for (const dead of ["Xem nghĩa", "Xem mặt trước", "study-flip", "front-content", "back-content", "flipped", "chạm vào thẻ"]) {
      expect(html, dead).not.toContain(dead);
    }
    const root = readFileSync(resolve("src/routes/__root.tsx"), "utf8");
    expect(root).toContain("/hoc-tieng-han.html?v=55");
  });

  it("mở thẻ thấy ngay từ + roman + nghĩa + ví dụ + nút chấm; thẻ đầu không quay lại được", () => {
    const app = loadApp();
    expect(app.errors).toEqual([]);
    startTopicFlash(app);
    expect(app.kr()).toBe("가족");
    const card = app.doc.getElementById("card")!;
    expect(card.textContent).toContain("ga-jok");
    expect(card.querySelector(".meaning")?.textContent).toBe("gia đình");
    expect(card.querySelectorAll(".example").length).toBeGreaterThan(0);
    expect(card.textContent).toContain("우리 가족은 네 명입니다.");
    // Nút chấm hiện ngay, không phải lật mới thấy.
    expect(app.doc.getElementById("evalYes")).toBeTruthy();
    expect(app.doc.getElementById("evalNo")).toBeTruthy();
    // Thẻ đầu: Từ trước + Từ tiếp đều disabled.
    const prev = app.doc.getElementById("prevBtn") as HTMLButtonElement;
    const next = app.doc.getElementById("nextBtn") as HTMLButtonElement;
    expect(prev.textContent).toContain("Từ trước");
    expect(prev.disabled).toBe(true);
    expect(next.disabled).toBe(true);
    // Chạm vào thẻ không đổi gì (không còn lật).
    (card as HTMLElement).click();
    expect(app.kr()).toBe("가족");
    expect(app.doc.querySelector(".meaning")?.textContent).toBe("gia đình");
  }, 30000);

  it("nút + TỪ VỰNG MỚI và panel Giải thích vẫn hoạt động trên thẻ mở sẵn", () => {
    const app = loadApp();
    startTopicFlash(app);
    const toggle = app.doc.querySelector(".ex-toggle") as HTMLElement;
    toggle.click();
    const more = app.doc.querySelector(".example .ex-more")!;
    expect(more.textContent).toContain("Từ vựng mới");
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
  it("quay lại đúng từ; chấm lại cùng kết quả không đổi Leitner/số đếm; đổi kết quả cập nhật đúng từ + hàng học lại", () => {
    const app = loadApp();
    startTopicFlash(app);

    // 가족: Đã nhớ → Leitner mức 1, sang 아버지.
    app.click("evalYes");
    expect(app.kr()).toBe("아버지");
    expect(app.learned().giadinh["가족"].lvl).toBe(1);
    expect(app.w.eval("session.correct")).toBe(1);

    // Từ trước → về 가족, thấy lựa chọn cũ được đánh dấu; Từ tiếp bật.
    app.click("prevBtn");
    expect(app.kr()).toBe("가족");
    expect(app.doc.querySelector(".study-count")?.textContent).toBe("1/3");
    expect(app.doc.getElementById("evalYes")!.classList.contains("eval-chosen")).toBe(true);
    expect((app.doc.getElementById("nextBtn") as HTMLButtonElement).disabled).toBe(false);
    // Từ tiếp → 아버지 mà không chấm lại.
    app.click("nextBtn");
    expect(app.kr()).toBe("아버지");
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

    // Đi hết phiên: 아버지 Đã nhớ, 어머니 Chưa nhớ → gặp lại 어머니 cuối
    // phiên, chấm Đã nhớ → màn hoàn thành đếm theo từ duy nhất.
    app.click("evalYes");
    expect(app.kr()).toBe("어머니");
    app.click("evalNo");
    expect(app.kr()).toBe("어머니"); // thẻ học lại
    expect(app.doc.querySelector(".study-count")?.textContent).toBe("4/4");
    app.click("evalYes");
    expect(app.doc.body.textContent).toContain("Hoàn thành!");
    const stats = [...app.doc.querySelectorAll(".result-stat b")].map((b) => b.textContent);
    expect(stats).toEqual(["2", "1", "3"]); // Đã nhớ / Chưa nhớ / Tổng
  }, 30000);
});

describe("phiên ôn tập flashcard: hiện thẳng + Từ trước + chấm lại", () => {
  it("nghĩa hiện ngay; chấm lại cùng kết quả không tăng mức; đổi kết quả hạ đúng mức", () => {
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
    expect(app.doc.querySelector(".meaning")?.textContent).toBe("gia đình");
    expect(app.doc.body.textContent).toContain("Mức ghi nhớ 2/5");
    expect((app.doc.getElementById("prevBtn") as HTMLButtonElement).disabled).toBe(true);

    // Đã nhớ: mức 2 → 3, sang 아버지.
    app.click("evalYes");
    expect(app.kr()).toBe("아버지");
    expect(app.learned().giadinh["가족"].lvl).toBe(3);

    // Từ trước + chấm Đã nhớ lại: mức giữ 3, số đếm không nhân đôi.
    app.click("prevBtn");
    expect(app.kr()).toBe("가족");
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
