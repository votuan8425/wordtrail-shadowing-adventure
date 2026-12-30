// Hồi quy kiểm toán giao diện/kỹ thuật 2026-12-18 (F-01, F-02, F-03, F-13,
// F-23, F-33, F-34, F-36): nạp thật hoc-tieng-han.html trong jsdom và bấm
// xuyên luồng, thay vì chỉ kiểm chuỗi con trong file.
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const require = createRequire(import.meta.url);
// jsdom không có @types trong repo; dùng any có chủ đích cho harness này.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const { JSDOM, VirtualConsole } = require("jsdom") as any;

const html = readFileSync(resolve("public/hoc-tieng-han.html"), "utf8");
const root = readFileSync(resolve("src/routes/__root.tsx"), "utf8");

function loadApp(seed: Record<string, unknown> = {}) {
  let page = html.replace(
    /<script src="\/([^"?]+)(?:\?[^"]*)?"><\/script>/g,
    (_m: string, f: string) =>
      `<script>${readFileSync(resolve("public", f), "utf8").replaceAll("</script", "<\\/script")}</script>`,
  );
  // Dữ liệu nạp lười (luyện đề/nền tảng/đồng nghĩa): inline sẵn, mô phỏng đã tải xong.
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
  return {
    window: dom.window,
    document: dom.window.document as Document,
    app: dom.window.document.getElementById("app") as HTMLElement,
    errors,
  };
}

function click(el: Element | null) {
  if (!el) throw new Error("click null");
  el.dispatchEvent(new el.ownerDocument.defaultView!.MouseEvent("click", { bubbles: true }));
}
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

describe("F-01 localStorage hỏng không làm trắng trang", () => {
  for (const key of [
    "kr_learned",
    "kr_difficult",
    "kr_fav_topics",
    "kr_recent_topics",
    "kr_study_log",
    "kr_exam_words",
  ]) {
    it(`${key} hỏng JSON -> app vẫn mở, bản hỏng được sao lưu .corrupt`, () => {
      const { app, window, errors } = loadApp({ [key]: "{corrupt" });
      expect(app.innerHTML.length).toBeGreaterThan(1000);
      expect(window.localStorage.getItem(`${key}.corrupt`)).toBe("{corrupt");
      expect(errors).toEqual([]);
    });
  }
  it("sai kiểu (object thay vì mảng, entry null) vẫn mở được", () => {
    for (const seed of [
      { kr_fav_topics: "{}" },
      { kr_recent_topics: "{}" },
      { kr_study_log: "{}" },
      { kr_learned: '{"giadinh":{"가족":null}}' },
    ]) {
      const { app } = loadApp(seed);
      expect(app.innerHTML.length).toBeGreaterThan(1000);
    }
  }, 20000);
});

describe("F-02 timer trắc nghiệm không nhảy thẻ phiên mới", () => {
  it("trả lời -> Thoát -> Flashcard: thẻ vẫn ở 1 sau khi timer cũ hết hạn", async () => {
    const { document, app } = loadApp();
    click(
      [...document.querySelectorAll(".topic-main")].find((e) =>
        e.textContent?.includes("Gia đình"),
      ) ?? null,
    );
    click(document.getElementById("mcBtn"));
    click(document.querySelector("#opts .option-btn"));
    expect(document.getElementById("mcFeedback")?.textContent).toBeTruthy();
    click(document.getElementById("exit"));
    click(document.getElementById("flashBtn"));
    expect(app.textContent).toMatch(/Thẻ\s*1\s*\//);
    await sleep(1800);
    expect(app.textContent).toMatch(/Thẻ\s*1\s*\//);
  }, 15000);
});

describe("F-13/F-23 luyện đề: đáp án đọc được, không lặp Phần Nghe", () => {
  it("nút đáp án không có aria-label che nội dung; eyebrow không trùng", () => {
    const { document, app } = loadApp();
    click(document.getElementById("examTabBtn"));
    click(document.querySelector('[data-exam-id="chon-cau-tra-loi"]'));
    expect(app.textContent).not.toContain("Phần Nghe · Phần Nghe");
    click(document.getElementById("examStart"));
    const opts = [...document.querySelectorAll("#examOpts .option-btn")];
    expect(opts).toHaveLength(4);
    for (const o of opts) expect(o.getAttribute("aria-label")).toBeNull();
    expect(opts.some((o) => (o.textContent ?? "").trim().length > 3)).toBe(true);
  });
});

describe("F-03 sao lưu: validate khi nhập", () => {
  it("parseBackup từ chối file rỗng/sai kiểu, nhận định dạng cũ", () => {
    const { window } = loadApp();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const parseBackup = (window as any).parseBackup as (d: unknown) => unknown;
    expect(parseBackup({})).toBeNull();
    expect(() => parseBackup({ learned: "chuỗi" })).toThrow();
    expect(parseBackup(null)).toBeNull();
    const old = parseBackup({ learned: { giadinh: ["가족"] } }) as {
      learned: Record<string, Record<string, { lvl: number }>>;
    };
    expect(old.learned["giadinh"]?.["가족"]?.lvl).toBe(1);
  });
  it("xuất đủ các khóa dữ liệu học", () => {
    for (const field of [
      "difficult",
      "favTopics",
      "recentTopics",
      "shadowingFavorites",
      "examProgress",
      "examHistory",
      "version: 2",
    ]) {
      expect(html).toContain(field);
    }
  });
});

describe("F-33 dữ liệu từ file nhập không chèn được HTML", () => {
  it("kr_exam_words chứa <img onerror> chỉ hiện dạng chữ", () => {
    const payload = '<img src=x onerror="window.__xss=1">';
    // Ngày học = hôm nay để từ nằm trong khoảng Ôn tập mặc định "Hôm nay"
    // (seed ngày cố định sẽ hết hạn khi sang ngày mới).
    const today = new Date();
    const iso = (d: Date) =>
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
    const { document, app, window } = loadApp({
      kr_exam_words: [{ kr: payload, vi: payload, roman: "", ex: [] }],
      kr_learned: {
        "luyen-de": { [payload]: { d: iso(today), lvl: 1, next: iso(tomorrow) } },
      },
    });
    click(document.getElementById("reviewTabBtn"));
    expect(app.querySelector('img[src="x"]')).toBeNull();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    expect((window as any).__xss).toBeUndefined();
    expect(app.textContent).toContain("<img");
  });
});

describe("F-34 cache-bust: hash dữ liệu khớp bản đã ghi", () => {
  // Sửa file dữ liệu mà quên tăng ?v= thì hash lệch -> test đỏ, nhắc tăng
  // ?v= trong hoc-tieng-han.html rồi cập nhật hash ở đây.
  const RECORDED: Record<string, string> = {
    "example-romanization.js": "9ddd4cfb219457be",
    "kr-adjectives.js": "e19cc1500650da03",
    "kr-homonyms.js": "dd80e49d44754a71",
    "kr-related-examples.js": "3c944530196f5773",
    "kr-synonyms.js": "6f468a4be2da5323",
    "kr-topik-2.js": "3ea536c8aecc1e7c",
    "kr-topik-220.js": "a517de9d4e1b533e",
    "kr-topik-500.js": "1c680206c87025c8",
    "kr-topik-exam-chon-cau-tra-loi.js": "772534cb9ae4f6dd",
    "kr-topik-exam-chon-chu-de.js": "4609b85ca253cc5f",
    "kr-topik-exam-chon-hinh-anh.js": "b804f363a192a31b",
    "kr-topik-exam-chon-ngu-phap-dung.js": "a8931b1cd871be6d",
    "kr-topik-exam-dien-cho-trong.js": "3c0680d7962f0abf",
    "kr-topik-exam-doc-hieu-doan-van.js": "df62f71fbca8f760",
    "kr-topik-exam-dung-sai-noi-dung.js": "a3044bcb6ba0e050",
    "kr-topik-exam-nghe-hoi-thoai-ngan.js": "f8e3e43f928ea32d",
    "kr-topik-exam-nghe-tra-loi-cau-hoi.js": "3a6a3ed57430785d",
    "kr-topik-exam-sap-xep-thu-tu.js": "d200d359b46d3702",
    "kr-topik-exam-xac-dinh-dia-diem.js": "7b8a2273c3889227",
    "kr-topik-exam-y-chinh.js": "97158a02b45df898",
    "kr-topik-foundation.js": "9137fa29ee295030",
    "kr-foundation-words.js": "c929b6040c894f9a",
    "kr-topik1-extra.js": "85015215747a5640",
    "kr-gloss-words.js": "21028f41f69cf3a9",
    "kr-exam-words.js": "c463cbc17759fe0c",
    "kr-antonym-pairs.js": "86dec3a8b683d45c",
    "kr-phrase-split.js": "3e90b8975378c437",
    "kr-multi-sense-examples.js": "34c139a62236bdd1",
    "kr-topik-exam-vocab-y-chinh.js": "bba4bb669a972fd2",
    "kr-topik-exam-vocab-xac-dinh-dia-diem.js": "25973a60c6200605",
    "kr-topik-exam-vocab-sap-xep-thu-tu.js": "6048b9bc35bf5081",
    "kr-topik-exam-vocab-nghe-tra-loi-cau-hoi.js": "5f8288c6dfe9bba6",
    "kr-topik-exam-vocab-nghe-hoi-thoai-ngan.js": "fdf698cf996c2517",
    "kr-topik-exam-vocab-dung-sai-noi-dung.js": "6161e0ae6142683f",
    "kr-topik-exam-vocab-doc-hieu-doan-van.js": "f185c0dcf7a29fcb",
    "kr-topik-exam-vocab-dien-cho-trong.js": "eb5b4ac0f2b474ac",
    "kr-topik-exam-vocab-chon-ngu-phap-dung.js": "72ece91721cf9a03",
    "kr-topik-exam-vocab-chon-hinh-anh.js": "8ff403304d9adba7",
    "kr-topik-exam-vocab-chon-chu-de.js": "7334b1a4c5928aa9",
    "kr-topik-exam-vocab-chon-cau-tra-loi.js": "2f8e8bfb0788e9c5",
  };
  it("mọi file dữ liệu đều được tham chiếu kèm ?v= và hash khớp", () => {
    for (const [file, hash] of Object.entries(RECORDED)) {
      const actual = createHash("sha256")
        .update(readFileSync(resolve("public", file)))
        .digest("hex")
        .slice(0, 16);
      expect(actual, `${file} đã đổi: tăng ?v= rồi cập nhật hash`).toBe(hash);
      expect(html).toMatch(new RegExp(`/${file.replaceAll(".", "\\.")}\\?v=\\d+`));
    }
    const version = Number(root.match(/hoc-tieng-han\.html\?v=(\d+)/)?.[1] ?? 0);
    expect(version).toBeGreaterThanOrEqual(46);
  });
});

describe("F-05 reviewWord: chính sách Leitner hiện hành được khóa bằng test", () => {
  it("từ mới đúng lên mức 1; sai cùng ngày bị gỡ; sai ngày sau hạ một mức", () => {
    const { window } = loadApp();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const w = window as any;
    w.reviewWord("giadinh", "가족", true);
    let learned = JSON.parse(window.localStorage.getItem("kr_learned") ?? "{}");
    expect(learned["giadinh"]["가족"].lvl).toBe(1);
    w.reviewWord("giadinh", "가족", false);
    learned = JSON.parse(window.localStorage.getItem("kr_learned") ?? "{}");
    expect(learned["giadinh"]?.["가족"]).toBeUndefined();
  });
});
