// TOPIK I trên 700 từ + đồng bộ "đã học" xuyên topic (user yêu cầu 18/12/2026):
// học một từ ở TOPIK I thì topic gốc (Động từ/Gia đình…) cũng tính đã học và
// ngược lại; đồng âm khác nghĩa không lây; ôn tập/thống kê không đếm trùng;
// dữ liệu học cũ tự đồng bộ, không mất tiến độ.
import { readFileSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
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

describe("TOPIK I trên 700 từ bằng tham chiếu từ topic khác", () => {
  it("TOPIK I có 1.842 từ, vốn từ duy nhất 3.431, không trùng định danh trong topic", () => {
    const { w, errors } = loadApp();
    expect(errors).toEqual([]);
    // Đếm qua tiến độ: học hết TOPIK I bằng dữ liệu seed không khả thi ở đây,
    // nên kiểm tra trực tiếp độ dài qua stageProgress của giai đoạn Luyện thi.
    const stage = w.stageProgress({ ids: ["topik1"] });
    expect(stage.totalN).toBe(1842); // audit 28/12: gộp lemma/trùng + 자율적
    expect(stage.totalN).toBeGreaterThan(700);
    expect(w.uniqueWordCount()).toBe(3431);
  });
});

describe("Đồng bộ đã học xuyên topic", () => {
  it("học ở TOPIK I thì topic gốc cũng đã học, tổng chỉ tính một lần, ôn tập một thẻ", () => {
    const { w } = loadApp();
    w.reviewWord("topik1", "가족", true, "gia đình");
    expect(w.learnedCount("topik1")).toBe(1);
    expect(w.learnedCount("giadinh")).toBe(1);
    expect(w.totalLearnedCount()).toBe(1);
    expect(w.allLearnedWordsFlat()).toHaveLength(1);
    expect(w.dueWordsFlat().length).toBeLessThanOrEqual(1);
  });

  it("học ở Động từ thì TOPIK I tăng tiến độ; bỏ đánh dấu gỡ ở mọi topic", () => {
    const { w, window } = loadApp();
    w.reviewWord("dongtu", "배우다", true, "học (kiến thức/kỹ năng mới)");
    expect(w.learnedCount("dongtu")).toBe(1);
    expect(w.learnedCount("topik1")).toBe(1);
    expect(w.learnedCount("truonghoc")).toBe(1);
    // Sai ngay trong ngày học đầu: gỡ khỏi mọi topic.
    w.reviewWord("topik1", "배우다", false, "học (kiến thức/kỹ năng mới)");
    expect(w.learnedCount("dongtu")).toBe(0);
    expect(w.learnedCount("topik1")).toBe(0);
    expect(w.totalLearnedCount()).toBe(0);
    const learned = JSON.parse(window.localStorage.getItem("kr_learned") ?? "{}");
    expect(learned["dongtu"]?.["배우다"]).toBeUndefined();
    expect(learned["topik1"]?.["배우다"]).toBeUndefined();
  });

  it("đồng âm khác nghĩa không lây: 눈 mắt không tính cho 눈 tuyết", () => {
    const { w } = loadApp();
    w.reviewWord("topik1", "눈", true, "mắt");
    expect(w.learnedCount("cothe")).toBe(1);
    expect(w.learnedCount("thoitiet")).toBe(0);
    // Trong TOPIK I có cả hai nghĩa nhưng chỉ một nghĩa được tính đã học.
    expect(w.learnedCount("topik1")).toBe(1);
    expect(w.totalLearnedCount()).toBe(1);
  });

  it("từ khó đồng bộ xuyên topic và không nhân đôi trong danh sách ôn", () => {
    const { w } = loadApp();
    w.toggleDifficult("topik1", "가족", "gia đình");
    expect(w.isDifficult("giadinh", "가족", "gia đình")).toBe(true);
    expect(w.difficultCount()).toBe(1);
    expect(w.difficultWordsFlat()).toHaveLength(1);
    w.toggleDifficult("giadinh", "가족", "gia đình");
    expect(w.isDifficult("topik1", "가족", "gia đình")).toBe(false);
    expect(w.difficultCount()).toBe(0);
  });

  it("+ Đã học từ Luyện đề khớp đúng nghĩa đồng âm và đồng bộ mọi topic", () => {
    const { w } = loadApp();
    expect(w.addExamVocabToLearned({ kr: "눈", vi: "tuyết", roman: "nun" })).toBe(true);
    expect(w.learnedCount("thoitiet")).toBe(1);
    expect(w.learnedCount("topik1")).toBe(1);
    expect(w.learnedCount("cothe")).toBe(0);
    // Thêm lại cùng từ không ghi trùng.
    expect(w.addExamVocabToLearned({ kr: "눈", vi: "tuyết", roman: "nun" })).toBe(false);
    expect(w.totalLearnedCount()).toBe(1);
  });

  it("+ Đã học từ Kiến thức nền tảng đồng bộ sang TOPIK I và Động từ", () => {
    const { w } = loadApp();
    expect(w.addFoundationWordToLearned("quanan", "주문하다")).toBe(true);
    expect(w.learnedCount("quanan")).toBe(1);
    expect(w.learnedCount("dongtu")).toBe(1);
    expect(w.learnedCount("topik1")).toBe(1);
    expect(w.totalLearnedCount()).toBe(1);
  });
});

describe("Dữ liệu học cũ tự đồng bộ, không mất tiến độ", () => {
  it("khóa cũ chỉ mặt chữ lan sang topic mới chứa từ, giữ mức/ngày học", () => {
    const { w } = loadApp({
      kr_learned: {
        dongtu: { "배우다": entry("2026-12-10", 3, "2026-12-20") },
        cothe: { "눈": entry("2026-12-11", 2, "2026-12-19") },
        topik1: { "개": entry("2026-12-09", 1, "2026-12-12") },
      },
      kr_difficult: { giadinh: ["가족"] },
    });
    // 배우다 (Động từ) + 눈 mắt + 개 chó đều có mặt trong TOPIK I.
    expect(w.learnedCount("topik1")).toBe(3);
    expect(w.learnedCount("truonghoc")).toBe(1);
    expect(w.learnedCount("thoitiet")).toBe(0); // 눈 tuyết chưa học
    expect(w.learnedCount("muasam")).toBe(0); // 개 đơn vị đếm chưa học
    expect(w.totalLearnedCount()).toBe(3);
    expect(w.isDifficult("topik1", "가족", "gia đình")).toBe(true);
    expect(w.difficultCount()).toBe(1);
  });

  it("xung đột mức giữa các topic: giữ mức cao nhất và ngày học sớm nhất", () => {
    const { w, window } = loadApp({
      kr_learned: {
        giadinh: { "가족": entry("2026-12-01", 2, "2026-12-08") },
        topik1: { "가족": entry("2026-12-05", 4, "2026-12-25") },
      },
    });
    const learned = JSON.parse(window.localStorage.getItem("kr_learned") ?? "{}");
    expect(learned["giadinh"]["가족"]).toEqual(entry("2026-12-01", 4, "2026-12-25"));
    expect(learned["topik1"]["가족"]).toEqual(entry("2026-12-01", 4, "2026-12-25"));
    expect(w.totalLearnedCount()).toBe(1);
  });

  it("backup cũ: tóm tắt đếm từ duy nhất, không nhân theo topic", () => {
    const { w } = loadApp();
    const parsed = w.parseBackup({
      learned: {
        giadinh: { "가족": entry("2026-12-01", 2, "2026-12-08") },
        topik1: { "가족": entry("2026-12-01", 2, "2026-12-08") },
      },
      difficult: { giadinh: ["가족"], topik1: ["가족"] },
    });
    expect(parsed._summary.learnedWords).toBe(1);
    expect(parsed._summary.difficultWords).toBe(1);
  });
});
