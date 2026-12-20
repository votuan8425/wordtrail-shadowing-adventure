// Flashcard hai mặt (20/12, user sửa lại ý): mặt đầu chỉ hiện từ tiếng Hàn
// (+ loa/sao từ khó), chạm vào thẻ mới hiện nghĩa + giải thích + nút chấm;
// không có nút "Xem nghĩa" riêng. Nút "Từ trước" quay lại xem/chấm lại từ
// cũ (đã chấm thì hiện đầy đủ ngay) mà không nhân đôi Leitner/tiến độ.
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
  it("không có nút Xem nghĩa riêng; có gợi ý chạm thẻ; iframe ?v=57", () => {
    for (const dead of ["Xem mặt trước", "study-flip", "front-content", "back-content", "flipped"]) {
      expect(html, dead).not.toContain(dead);
    }
    expect(html).toContain("Chạm vào thẻ để xem nghĩa");
    const root = readFileSync(resolve("src/routes/__root.tsx"), "utf8");
    expect(root).toContain("/hoc-tieng-han.html?v=57");
  });

  it("mở thẻ chỉ thấy từ Hàn + loa/sao + gợi ý; chạm thẻ mới thấy nghĩa + ví dụ + nút chấm", () => {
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
    expect(card.textContent).toContain("Chạm vào thẻ để xem nghĩa");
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

  it("nút + TỪ VỰNG MỚI và panel Giải thích hoạt động sau khi chạm thẻ", () => {
    const app = loadApp();
    startTopicFlash(app);
    app.reveal();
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
