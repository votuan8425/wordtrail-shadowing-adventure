// Hiệu năng + ghép cặp (19/12/2026): ghép đúng phải xanh + disabled +
// Leitner tăng thật (lỗi cũ: _mid chứa NUL bị parser HTML đổi thành U+FFFD
// nên không khớp matched/reviewWord); bấm chip khoảng Ôn tập cập nhật tại
// chỗ với số liệu đúng; danh sách ôn trong topic giới hạn 50 dòng/lượt;
// thân chủ đề nền tảng đang đóng không dựng HTML.
import { readFileSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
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

// Seed n từ đầu của một topic thành đã học (mức 2, học từ lâu, đến hạn).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function seedLearned(w: any, topicId: string, n: number, d: string) {
  return w.eval(`(() => {
    const t = TOPICS.find(x=>x.id===${JSON.stringify(topicId)});
    const words = t.words.slice(0, ${n});
    words.forEach(word => setLearnedEntry(
      identityOf(t.id, word.kr, word.vi),
      {d:${JSON.stringify(d)}, lvl:2, next:'2020-01-02'}, t.id));
    saveLearned();
    return words.map(x=>({kr:x.kr, vi:x.vi}));
  })()`);
}

describe("ghép cặp: ghép đúng xanh + disabled + Leitner tăng", () => {
  const { window: w, errors } = loadApp();
  const doc = w.document;
  seedLearned(w, "giadinh", 8, "2020-01-01");

  it("app nạp không lỗi, vào được màn ghép cặp", () => {
    expect(errors).toEqual([]);
    w.eval("reviewRange='all'; inReviewTab=true; reviewMode='match'; matchSession=null; render();");
    doc.getElementById("startMatch").click();
    expect(doc.querySelectorAll("#leftCol .match-card")).toHaveLength(6);
    expect(doc.querySelectorAll("#rightCol .match-card")).toHaveLength(6);
    // _mid chỉ là chỉ số, không chứa ký tự điều khiển.
    for (const el of doc.querySelectorAll(".match-card")) {
      expect(el.dataset.mid).toMatch(/^\d+$/);
    }
  });

  it("ghép sai: rung rồi tự bỏ chọn, bấm thẻ khác bỏ chọn ngay", async () => {
    const left = doc.querySelector('#leftCol .match-card[data-mid="0"]');
    const wrongRight = doc.querySelector('#rightCol .match-card[data-mid="1"]');
    left.click();
    wrongRight.click();
    expect(left.classList.contains("wrong")).toBe(true);
    expect(wrongRight.classList.contains("wrong")).toBe(true);
    expect(doc.querySelector(".match-feedback").textContent).toContain("Chưa đúng");
    // Bấm thẻ khác trong lúc đang rung: bỏ chọn ngay, chọn thẻ mới.
    const other = doc.querySelector('#leftCol .match-card[data-mid="2"]');
    other.click();
    expect(left.classList.contains("wrong")).toBe(false);
    expect(left.classList.contains("selected")).toBe(false);
    expect(other.classList.contains("selected")).toBe(true);
    // Ghép sai lần nữa rồi chờ timer bỏ chọn tại chỗ.
    const wrong2 = doc.querySelector('#rightCol .match-card[data-mid="3"]');
    wrong2.click();
    expect(wrong2.classList.contains("wrong")).toBe(true);
    await new Promise((r) => setTimeout(r, 500));
    expect(wrong2.classList.contains("wrong")).toBe(false);
    expect(other.classList.contains("selected")).toBe(false);
  });

  it("ghép đúng: hai thẻ xanh + disabled, tiến trình tăng, Leitner 2→3", () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const pair = w.eval("matchSession.pairs[0]") as any;
    const before = JSON.parse(w.localStorage.getItem("kr_learned"));
    expect(before[pair._topicId][pair.kr].lvl).toBe(2);
    const left = doc.querySelector('#leftCol .match-card[data-mid="0"]');
    const right = doc.querySelector('#rightCol .match-card[data-mid="0"]');
    left.click();
    right.click();
    for (const el of [left, right]) {
      expect(el.classList.contains("matched")).toBe(true);
      expect(el.disabled).toBe(true);
      expect(el.classList.contains("selected")).toBe(false);
    }
    expect(doc.getElementById("sessCount").textContent).toBe("1/6");
    const after = JSON.parse(w.localStorage.getItem("kr_learned"));
    expect(after[pair._topicId][pair.kr].lvl).toBe(3);
    // Bấm lại thẻ đã ghép: vẫn disabled, không đổi tiến trình.
    left.click();
    expect(doc.getElementById("sessCount").textContent).toBe("1/6");
  });

  it("ghép hết các cặp còn lại ra màn kết quả", () => {
    for (let i = 1; i < 6; i++) {
      doc.querySelector(`#leftCol .match-card[data-mid="${i}"]`).click();
      doc.querySelector(`#rightCol .match-card[data-mid="${i}"]`).click();
    }
    expect(doc.body.textContent).toContain("Ghép đúng hết rồi!");
    expect(doc.body.textContent).toContain("nối đúng 6 cặp");
  });
});

describe("Ôn tập: bấm chip khoảng cập nhật tại chỗ, số liệu đúng", () => {
  const { window: w, errors } = loadApp();
  const doc = w.document;
  const today = w.eval("todayStr()") as string;
  seedLearned(w, "giadinh", 3, today);
  // 5 từ cũ nữa (từ thứ 4..8 của Gia đình) + đánh dấu 2 từ khó.
  w.eval(`(() => {
    const t = TOPICS.find(x=>x.id==='giadinh');
    t.words.slice(3,8).forEach(word => setLearnedEntry(
      identityOf(t.id, word.kr, word.vi), {d:'2020-01-01', lvl:2, next:'2020-01-02'}, t.id));
    saveLearned();
    toggleDifficult('giadinh', t.words[0].kr, t.words[0].vi);
    toggleDifficult('giadinh', t.words[4].kr, t.words[4].vi);
  })()`);

  it("số đếm cache khớp wordsInRange mọi khoảng", () => {
    expect(errors).toEqual([]);
    const counts = w.eval(`(() => {
      const stats = learnedStats();
      const out = {};
      for (const r of Object.keys(REVIEW_RANGE_LABELS))
        out[r] = [stats.rangeCounts[r], wordsInRange(r).length];
      out.total = [stats.total, totalLearnedCount()];
      out.hard = [stats.hard, difficultCount()];
      return out;
    })()`);
    for (const [k, pair] of Object.entries(counts as Record<string, number[]>)) {
      expect(pair[0], k).toBe(pair[1]);
    }
    expect(counts.today[0]).toBe(3);
    expect(counts.all[0]).toBe(8);
    expect(counts.difficult[0]).toBe(2);
  });

  it("bấm chip đổi đúng số từ, hero không dựng lại", () => {
    w.eval("reviewRange='today'; inReviewTab=true; reviewMode=null; reviewSession=null; render();");
    const hero = doc.querySelector(".rv-hero");
    expect(doc.body.textContent).toContain("3 từ đã chọn");
    expect(doc.querySelectorAll(".rv-word")).toHaveLength(3);

    doc.querySelector('.rv-range[data-r="all"]').click();
    expect(doc.querySelector(".rv-hero")).toBe(hero); // cập nhật từng phần
    expect(doc.body.textContent).toContain("8 từ đã chọn");
    expect(doc.querySelectorAll(".rv-word")).toHaveLength(8);
    expect(doc.querySelector('.rv-range[data-r="all"]').classList.contains("selected")).toBe(true);
    expect(doc.querySelector('.rv-range[data-r="today"]').classList.contains("selected")).toBe(false);

    doc.querySelector('.rv-range[data-r="difficult"]').click();
    expect(doc.body.textContent).toContain("2 từ đã chọn");
    expect(doc.querySelectorAll(".rv-word")).toHaveLength(2);

    doc.querySelector('.rv-range[data-r="today"]').click();
    expect(doc.body.textContent).toContain("3 từ đã chọn");
    expect(doc.querySelectorAll(".rv-word")).toHaveLength(3);
  });

  it("chấm thẻ chỉ đổi mức thì không ghi lại kr_learned_vi", () => {
    const writes = w.eval(`(() => {
      const proto = Object.getPrototypeOf(localStorage);
      const orig = proto.setItem;
      const seen = [];
      proto.setItem = function(k, v) { seen.push(k); return orig.call(this, k, v); };
      const t = TOPICS.find(x=>x.id==='giadinh');
      reviewWord('giadinh', t.words[1].kr, true, t.words[1].vi); // đã học, chỉ tăng mức
      const afterGrade = [...seen];
      seen.length = 0;
      reviewWord('giadinh', t.words[10].kr, true, t.words[10].vi); // từ mới
      const afterNew = [...seen];
      proto.setItem = orig;
      return {afterGrade, afterNew};
    })()`);
    expect(writes.afterGrade).toContain("kr_learned");
    expect(writes.afterGrade).not.toContain("kr_learned_vi");
    expect(writes.afterNew).toContain("kr_learned_vi");
  });
});

describe("danh sách dài + nền tảng lười", () => {
  const { window: w, errors } = loadApp();
  const doc = w.document;

  it("danh sách ôn trong topic hiện 50 dòng, Xem thêm từng lượt", () => {
    expect(errors).toEqual([]);
    seedLearned(w, "topik1", 120, "2020-01-01");
    w.eval("selTopic=TOPICS.find(t=>t.id==='topik1'); selMode='review'; inReviewTab=false; render();");
    expect(doc.querySelectorAll("#rvTopicList .rv-word")).toHaveLength(50);
    doc.getElementById("rvMoreBtn").click();
    expect(doc.querySelectorAll("#rvTopicList .rv-word")).toHaveLength(100);
    doc.getElementById("rvMoreBtn").click();
    expect(doc.querySelectorAll("#rvTopicList .rv-word")).toHaveLength(120);
    expect(doc.getElementById("rvMoreBtn")).toBeNull();
  });

  it("thân chủ đề từ vựng nền tảng đang đóng chưa dựng, mở mới dựng", () => {
    w.eval("inExamTab=true; foundationView='vocab'; render();");
    const closed = doc.querySelector("[data-fdn-lazy]");
    expect(closed).toBeTruthy();
    expect(closed.innerHTML).toBe("");
    const card = closed.closest("[data-fdn-vocab-theme-card]");
    const toggle = card.querySelector("[data-fdn-vocab-toggle]");
    toggle.click();
    expect(card.classList.contains("open")).toBe(true);
    expect(card.querySelectorAll(".fdn-word").length).toBeGreaterThan(0);
  });
});
