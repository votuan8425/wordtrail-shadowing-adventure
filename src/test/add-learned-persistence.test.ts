// Trạng thái +/✓ đã học phải bền vững và nhất quán ở MỌI bề mặt
// (user báo 30/12/2026: từ ở panel "Từ liên quan" đã cộng nhưng hôm sau
// vào "từ cần ôn hôm nay" vẫn hiện +). Nguyên nhân cũ: nút + ở panel liên
// quan chỉ thêm vào phiên học hiện tại, không ghi kr_learned. File này khóa:
//  - từ liên quan đã học từ trước hiện ✓ ngay trong thẻ đến hạn hôm nay;
//  - bấm + ở panel liên quan ghi kr_learned, nạp lại app hôm sau vẫn ✓;
//  - bấm ✓ gỡ thật, mọi nút cùng từ về +;
//  - khóa cũ mặt chữ trần của đồng âm gỡ được (không kẹt ✓);
//  - thêm ở một bề mặt thì bề mặt khác (gloss/exam/opt/foundation/syn)
//    cùng ✓, gỡ thì cùng về +.
import { readFileSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const require = createRequire(import.meta.url);
// jsdom không có @types trong repo; dùng any có chủ đích cho harness này.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const { JSDOM, VirtualConsole } = require("jsdom") as any;

const html = readFileSync(resolve("public/hoc-tieng-han.html"), "utf8");

function loadApp(seed: Record<string, unknown> = {}, fixedDate = "2026-12-30T10:00:00") {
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
  const fixedMs = new Date(fixedDate).getTime();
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
      // Đồng hồ cố định để kiểm tra "hôm sau" thật: app đọc ngày qua new Date().
      const RealDate = window.Date;
      class FakeDate extends RealDate {
        constructor(...args: unknown[]) {
          // @ts-expect-error truyền nguyên tham số cho Date thật
          super(...(args.length ? args : [fixedMs]));
        }
        static override now() {
          return fixedMs;
        }
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (window as any).Date = FakeDate;
      for (const [k, v] of Object.entries(seed)) {
        window.localStorage.setItem(k, typeof v === "string" ? v : JSON.stringify(v));
      }
      window.addEventListener("error", (e) => errors.push(String(e.message)));
    },
  });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const w = dom.window as any;
  return { window: dom.window, w, errors };
}

const entry = (d: string, lvl: number, next: string) => ({ d, lvl, next });

// Dữ liệu kiểu backup thật của user 30/12/2026 (thu nhỏ, không commit backup):
// từ chính đến hạn hôm nay, từ liên quan đã học từ hôm trước/hôm kia.
function backupLikeSeed() {
  return {
    kr_learned: {
      topik1: {
        "선생님": entry("2026-12-28", 1, "2026-12-30"), // đến hạn hôm nay
        "도서관": entry("2026-12-28", 1, "2026-12-30"),
        "도서실": entry("2026-12-18", 5, "2027-01-28"), // liên quan của 도서관, đã học
        "요리": entry("2026-12-28", 1, "2026-12-30"),
        "음식": entry("2026-12-27", 2, "2026-12-31"), // liên quan của 요리, đã học
        "아침": entry("2026-10-26", 5, "2026-12-14"),
        "오전": entry("2026-12-27", 2, "2027-01-01"), // liên quan của 아침, đã học
        "저녁": entry("2026-10-26", 5, "2027-01-28"),
        "춥다": entry("2026-12-28", 1, "2026-12-30"),
        "덥다": entry("2026-12-27", 2, "2027-01-01"), // đối lập của 춥다, đã học
      },
    },
  };
}

// Render panel từ liên quan của một từ như thẻ flashcard thật rồi bind.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function renderRelated(w: any, kr: string, vi: string) {
  const doc = w.document;
  const container = doc.createElement("div");
  container.innerHTML = w.synBlockHTML({ kr, vi, roman: "", ex: [] });
  doc.body.appendChild(container);
  w.bindExampleSpeakButtons(container);
  return container;
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const synBtn = (container: any, kr: string) =>
  [...container.querySelectorAll(".syn-add")].find((b: any) => b.dataset.kr === kr);

describe("nút +/✓ từ liên quan là trạng thái đã học bền vững", () => {
  it("từ liên quan đã học hiện ✓ trong thẻ đến hạn hôm nay, chưa học hiện +", () => {
    const { w, errors } = loadApp(backupLikeSeed());
    expect(errors).toEqual([]);
    expect(w.todayStr()).toBe("2026-12-30");
    const dueKr = w.wordsInRange("due").map((x: { kr: string }) => x.kr);
    expect(dueKr).toContain("선생님");
    expect(dueKr).toContain("도서관");

    // 도서관 (đến hạn) -> 도서실 đã học: phải ✓, không phải + như lỗi cũ.
    const c1 = renderRelated(w, "도서관", "thư viện");
    const b1 = synBtn(c1, "도서실");
    expect(b1, "panel 도서관 có nút 도서실").toBeTruthy();
    expect(b1.textContent).toBe("✓");
    expect(b1.getAttribute("aria-pressed")).toBe("true");
    expect(b1.classList.contains("done")).toBe(true);
    expect(b1.title).toContain("Gỡ khỏi danh sách học");

    const c2 = renderRelated(w, "요리", "món ăn, việc nấu ăn");
    expect(synBtn(c2, "음식").textContent).toBe("✓");

    const c3 = renderRelated(w, "아침", "buổi sáng");
    expect(synBtn(c3, "오전").textContent).toBe("✓");
    expect(synBtn(c3, "저녁").textContent).toBe("✓");

    const c4 = renderRelated(w, "춥다", "lạnh (thời tiết)");
    expect(synBtn(c4, "덥다").textContent).toBe("✓");

    // 교사 chưa học: vẫn + để cộng.
    const c5 = renderRelated(w, "선생님", "giáo viên");
    const b5 = synBtn(c5, "교사");
    expect(b5.textContent).toBe("+");
    expect(b5.getAttribute("aria-pressed")).toBe("false");
    expect(b5.title).toContain("Thêm vào danh sách học");
  });

  it("bấm + ở panel liên quan ghi kr_learned; nạp lại hôm sau vẫn ✓ và tới hạn đúng ngày", () => {
    const first = loadApp(backupLikeSeed(), "2026-12-30T10:00:00");
    const c = renderRelated(first.w, "선생님", "giáo viên");
    const btn = synBtn(c, "교사");
    expect(btn.textContent).toBe("+");
    btn.click();
    expect(btn.textContent).toBe("✓");
    expect(first.w.examWordIsLearned({ kr: "교사", vi: "giáo viên" })).toBe(true);
    const learned = JSON.parse(first.window.localStorage.getItem("kr_learned") || "{}");
    const topicsWith = Object.keys(learned).filter((t) => learned[t]["교사"]);
    expect(topicsWith.length).toBeGreaterThan(0);
    // Thêm mới: lvl 1, hạn ôn +2 ngày (chưa đến hạn hôm sau).
    expect(learned[topicsWith[0]!]["교사"]).toEqual(entry("2026-12-30", 1, "2027-01-01"));

    // Nạp lại app vào hôm sau với đúng localStorage đã ghi.
    const dump: Record<string, string> = {};
    for (let i = 0; i < first.window.localStorage.length; i++) {
      const k = first.window.localStorage.key(i);
      if (k) dump[k] = first.window.localStorage.getItem(k) || "";
    }
    const nextDay = loadApp(dump, "2026-12-31T09:00:00");
    expect(nextDay.errors).toEqual([]);
    expect(nextDay.w.todayStr()).toBe("2026-12-31");
    const c2 = renderRelated(nextDay.w, "선생님", "giáo viên");
    expect(synBtn(c2, "교사").textContent).toBe("✓");
    expect(nextDay.w.wordsInRange("due").map((x: { kr: string }) => x.kr)).not.toContain("교사");

    // Tới ngày hạn (01/01): 교사 vào danh sách cần ôn, panel vẫn ✓.
    const dueDay = loadApp(dump, "2027-01-01T09:00:00");
    expect(dueDay.w.wordsInRange("due").map((x: { kr: string }) => x.kr)).toContain("교사");
    const c3 = renderRelated(dueDay.w, "선생님", "giáo viên");
    expect(synBtn(c3, "교사").textContent).toBe("✓");
  });

  it("bấm ✓ ở panel liên quan gỡ thật khỏi mọi topic, mọi nút cùng từ về +", () => {
    const { w, window } = loadApp(backupLikeSeed());
    const c1 = renderRelated(w, "도서관", "thư viện");
    const c2 = renderRelated(w, "도서관", "thư viện");
    expect(synBtn(c1, "도서실").textContent).toBe("✓");
    synBtn(c1, "도서실").click();
    expect(synBtn(c1, "도서실").textContent).toBe("+");
    expect(synBtn(c2, "도서실").textContent).toBe("+");
    expect(w.examWordIsLearned({ kr: "도서실", vi: "phòng đọc sách" })).toBe(false);
    const learned = JSON.parse(window.localStorage.getItem("kr_learned") || "{}");
    for (const t of Object.keys(learned)) expect(learned[t]["도서실"]).toBeUndefined();
    // Cộng lại được ngay, lvl 1 từ đầu.
    synBtn(c1, "도서실").click();
    expect(synBtn(c1, "도서실").textContent).toBe("✓");
    expect(w.examWordIsLearned({ kr: "도서실", vi: "phòng đọc sách" })).toBe(true);
  });

  it("thêm ở panel liên quan thì gloss/exam/opt/foundation cùng ✓; gỡ thì cùng về +", () => {
    const { w } = loadApp(backupLikeSeed());
    const doc = w.document;
    // Bốn bề mặt khác của cùng từ 교사, dựng như HTML thật của app.
    const box = doc.createElement("div");
    box.innerHTML =
      w.splitGlossHTML({ g: "교사: giáo viên" }) +
      `<button type="button" class="exam-vocab-add" data-kr="교사" data-vi="giáo viên">+ Đã học</button>` +
      `<button type="button" class="exam-vocab-add exam-opt-add" data-kr="교사" data-vi="giáo viên">+</button>` +
      `<button type="button" class="opt-add" data-kr="교사" data-vi="giáo viên">+</button>`;
    doc.body.appendChild(box);
    w.bindExampleSpeakButtons(box);
    const surfaces = () => [
      box.querySelector(".gloss-add"),
      box.querySelector(".exam-vocab-add:not(.exam-opt-add)"),
      box.querySelector(".exam-opt-add"),
      box.querySelector(".opt-add"),
    ];
    expect(surfaces().map((b: any) => b.textContent)).toEqual(["+", "+ Đã học", "+", "+"]);

    const c = renderRelated(w, "선생님", "giáo viên");
    synBtn(c, "교사").click();
    expect(surfaces().map((b: any) => b.textContent)).toEqual(["✓", "✓ Đã học", "✓", "✓"]);
    expect(surfaces().every((b: any) => b.getAttribute("aria-pressed") === "true")).toBe(true);

    // Gỡ từ nút gloss: panel liên quan cũng về +.
    box.querySelector(".gloss-add").click();
    expect(surfaces().map((b: any) => b.textContent)).toEqual(["+", "+ Đã học", "+", "+"]);
    expect(synBtn(c, "교사").textContent).toBe("+");
    expect(w.examWordIsLearned({ kr: "교사", vi: "giáo viên" })).toBe(false);
  });

  it("liên kết bổ sung của đồng âm chỉ hiện đúng nghĩa của thẻ, nút + đúng trạng thái", () => {
    const { w } = loadApp({
      kr_learned: {
        topik1: {
          "과일": entry("2026-12-28", 1, "2026-12-30"),
          "겨울": entry("2026-12-28", 1, "2026-12-30"),
        },
      },
    });
    const apple = renderRelated(w, "사과", "táo");
    expect(synBtn(apple, "과일")?.textContent).toBe("✓");
    expect(synBtn(apple, "사과하다")).toBeUndefined();
    expect(apple.textContent).not.toContain("sense:사과");

    const apology = renderRelated(w, "사과", "lời xin lỗi");
    expect(synBtn(apology, "사과하다")?.textContent).toBe("+");
    expect(synBtn(apology, "과일")).toBeUndefined();

    const snow = renderRelated(w, "눈", "tuyết");
    expect(synBtn(snow, "겨울")?.textContent).toBe("✓");
    expect(synBtn(snow, "보다")).toBeUndefined();

    const eye = renderRelated(w, "눈", "mắt");
    expect(synBtn(eye, "보다")?.textContent).toBe("+");
    expect(synBtn(eye, "겨울")).toBeUndefined();
  });

  it("khóa cũ mặt chữ trần của đồng âm: nút hiện ✓ và bấm gỡ được về +", () => {
    // 눈 chỉ có khóa trần ở topic không chứa 눈 (không phân giải được nghĩa):
    // identityIsLearned coi là đã học, gỡ phải gỡ khóa trần đó.
    const { w, window } = loadApp({
      kr_learned: { muasam: { "눈": entry("2026-12-01", 2, "2026-12-05") } },
    });
    expect(w.examWordIsLearned({ kr: "눈", vi: "mắt" })).toBe(true);
    expect(w.toggleExamVocabLearned({ kr: "눈", vi: "mắt" })).toBe(false);
    expect(w.examWordIsLearned({ kr: "눈", vi: "mắt" })).toBe(false);
    const learned = JSON.parse(window.localStorage.getItem("kr_learned") || "{}");
    for (const t of Object.keys(learned)) expect(learned[t]["눈"]).toBeUndefined();
    // Sau khi gỡ, cộng đúng nghĩa mắt được bình thường, không lây nghĩa tuyết.
    expect(w.toggleExamVocabLearned({ kr: "눈", vi: "mắt" })).toBe(true);
    expect(w.examWordIsLearned({ kr: "눈", vi: "tuyết" })).toBe(false);
  });
});
