// Trắc nghiệm từ vựng (19/12/2026): trả lời đúng/sai đều hiện panel kết quả
// (từ tiếng Hàn + roman + nghĩa — dạng chỉ nghe âm thanh bắt buộc hiện từ),
// KHÔNG tự chuyển câu; người dùng tự bấm "Câu tiếp theo"/"Xem kết quả".
// Áp dụng trắc nghiệm chủ đề + trắc nghiệm ôn tập; gõ từ cùng chuẩn nhãn nút.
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
  return { window: dom.window, document: dom.window.document as Document, errors };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function click(w: any, el: Element | null) {
  if (!el) throw new Error("click null");
  el.dispatchEvent(new w.MouseEvent("click", { bubbles: true }));
}
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

// Dựng phiên trắc nghiệm chủ đề với dạng câu cố định (không random).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function startTopicMC(w: any, qModes: string[]) {
  return w.eval(`(() => {
    selTopic = TOPICS.find(x=>x.id==='giadinh');
    const words = ${JSON.stringify(qModes)}.map((m,i)=>({...selTopic.words[i], _qMode:m}));
    session = {mode:'mc', words, idx:0, correct:0, wrong:0};
    selMode='mc'; inReviewTab=false; render();
    return words.map(x=>({kr:x.kr, vi:x.vi, roman:x.roman}));
  })()`);
}

function optionByText(doc: Document, text: string) {
  return (
    [...doc.querySelectorAll("#opts .option-btn")].find(
      (b) => b.querySelector(".opt-text")?.textContent === text,
    ) ?? null
  );
}
function wrongOption(doc: Document, correctText: string) {
  return (
    [...doc.querySelectorAll("#opts .option-btn")].find(
      (b) => b.querySelector(".opt-text")?.textContent !== correctText,
    ) ?? null
  );
}

describe("trắc nghiệm chủ đề: hiện kết quả, không tự chuyển câu", () => {
  it("dạng nghe trả lời ĐÚNG: hiện từ + roman + nghĩa, chờ >1,6s vẫn ở câu cũ, bấm tiếp mới qua", async () => {
    const { window: w, document: doc, errors } = loadApp();
    const [word] = startTopicMC(w, ["listen", "kr2vi"]);
    // Trước khi trả lời dạng nghe không lộ từ tiếng Hàn.
    expect(doc.getElementById("app")?.textContent).not.toContain(word.kr);
    click(w, optionByText(doc, word.vi));
    const fb = doc.getElementById("mcFeedback");
    expect(fb?.textContent).toContain("Chính xác!");
    expect(fb?.textContent).toContain(word.kr);
    expect(fb?.textContent).toContain(word.roman);
    expect(fb?.textContent).toContain(word.vi);
    expect(doc.querySelector("#opts .option-btn.correct")).toBeTruthy();
    const next = doc.getElementById("mcNext") as HTMLElement;
    expect(next.style.display).not.toBe("none");
    expect(next.textContent).toContain("Câu tiếp theo");
    expect(w.eval("session.correct")).toBe(1);
    // Bấm đáp án lần hai không chấm lại.
    click(w, wrongOption(doc, word.vi));
    expect(w.eval("session.correct")).toBe(1);
    expect(w.eval("session.wrong")).toBe(0);
    // Không tự chuyển sau thời gian chờ của timer cũ (1,6s).
    await sleep(1900);
    expect(w.eval("session.idx")).toBe(0);
    expect(doc.getElementById("mcFeedback")?.textContent).toContain(word.kr);
    click(w, next);
    expect(w.eval("session.idx")).toBe(1);
    expect(errors).toEqual([]);
  }, 30000);

  it("dạng nghe trả lời SAI ở câu cuối: hiện từ + nghĩa + lựa chọn đã chọn, xếp học lại nên nút là Câu tiếp theo", async () => {
    const { window: w, document: doc } = loadApp();
    const [word] = startTopicMC(w, ["listen"]);
    const wrong = wrongOption(doc, word.vi);
    const pickedText = wrong?.querySelector(".opt-text")?.textContent;
    click(w, wrong);
    const fb = doc.getElementById("mcFeedback");
    expect(fb?.textContent).toContain("Chưa đúng");
    expect(fb?.textContent).toContain(word.kr);
    expect(fb?.textContent).toContain(word.vi);
    expect(fb?.textContent).toContain(`Bạn đã chọn: ${pickedText}`);
    expect(doc.querySelector("#opts .option-btn.correct")).toBeTruthy();
    expect(doc.querySelector("#opts .option-btn.wrong")).toBeTruthy();
    expect(w.eval("session.wrong")).toBe(1);
    expect(w.eval("session.words.length")).toBe(2); // requeue học lại
    const next = doc.getElementById("mcNext") as HTMLElement;
    expect(next.textContent).toContain("Câu tiếp theo");
    await sleep(1900);
    expect(w.eval("session.idx")).toBe(0);
    click(w, next);
    expect(w.eval("session.idx")).toBe(1);
  }, 30000);

  it("câu cuối trả lời đúng: nút là Xem kết quả, bấm mới ra màn hoàn thành", async () => {
    const { window: w, document: doc } = loadApp();
    const [word] = startTopicMC(w, ["vi2kr"]);
    click(w, optionByText(doc, word.kr));
    expect(doc.getElementById("mcFeedback")?.textContent).toContain(word.vi);
    const next = doc.getElementById("mcNext") as HTMLElement;
    expect(next.textContent).toContain("Xem kết quả");
    await sleep(1900);
    expect(doc.getElementById("app")?.textContent).not.toContain("Hoàn thành!");
    click(w, next);
    expect(doc.getElementById("app")?.textContent).toContain("Hoàn thành!");
  }, 30000);
});

describe("trắc nghiệm ôn tập + gõ từ: cùng chuẩn", () => {
  it("ôn tập dạng nghe sai: hiện từ + nghĩa, Leitner hạ đúng một lần, không tự chuyển", async () => {
    const { window: w, document: doc } = loadApp();
    const word = w.eval(`(() => {
      const t = TOPICS.find(x=>x.id==='giadinh');
      const words = [0,1].map(i=>({...t.words[i], _topicId:t.id, _qMode:'listen'}));
      words.forEach(x=>setLearnedEntry(identityOf(t.id,x.kr,x.vi), {d:'2020-01-01',lvl:2,next:'2020-01-02'}, t.id));
      saveLearned();
      reviewSession = {words, idx:0, correct:0, wrong:0};
      reviewMode='mc'; inReviewTab=true; render();
      return {kr:words[0].kr, vi:words[0].vi, roman:words[0].roman};
    })()`);
    click(w, wrongOption(doc, word.vi));
    const fb = doc.getElementById("mcFeedback");
    expect(fb?.textContent).toContain("Chưa đúng");
    expect(fb?.textContent).toContain(word.kr);
    expect(fb?.textContent).toContain(word.vi);
    const lvl = () =>
      w.eval(`learnedEntryOf('giadinh', reviewSession.words[0]).lvl`);
    expect(lvl()).toBe(1);
    click(w, optionByText(doc, word.vi)); // bấm lần hai không chấm lại
    expect(lvl()).toBe(1);
    expect(w.eval("reviewSession.wrong")).toBe(1);
    await sleep(1900);
    expect(w.eval("reviewSession.idx")).toBe(0);
    click(w, doc.getElementById("mcNext"));
    expect(w.eval("reviewSession.idx")).toBe(1);
  }, 30000);

  it("gõ từ câu cuối: hiện đáp án, nút Xem kết quả, không tự chuyển", async () => {
    const { window: w, document: doc } = loadApp();
    const word = w.eval(`(() => {
      const t = TOPICS.find(x=>x.id==='giadinh');
      const words = [{...t.words[0], _topicId:t.id}];
      reviewSession = {words, idx:0, correct:0, wrong:0, _lastTypeIdx:-1};
      reviewMode='type'; inReviewTab=true; render();
      return {kr:words[0].kr, vi:words[0].vi};
    })()`);
    const input = doc.getElementById("typeInput") as HTMLInputElement;
    input.value = word.kr;
    click(w, doc.getElementById("checkBtn"));
    expect(doc.getElementById("app")?.textContent).toContain(word.kr);
    const next = doc.getElementById("nextBtn");
    expect(next?.textContent).toContain("Xem kết quả");
    await sleep(1900);
    expect(w.eval("reviewSession.idx")).toBe(0);
    click(w, next);
    expect(w.eval("reviewSession.idx")).toBe(1);
  }, 30000);

  it("không còn timer tự chuyển câu trong luồng trắc nghiệm từ vựng", () => {
    expect(html).not.toMatch(/scheduleScreen\(\(\)=>\{[^}]*goNext/);
    expect(html).not.toContain("}, 1600)");
  });
});

// Sau khi chọn đáp án (25/12/2026): mỗi ô A/B/C/D hiện thêm nửa còn lại của
// cặp Hàn + Việt kế bên đáp án (vd "quán cà phê - 카페") để học luôn các đáp
// án còn lại; trước khi chọn không hiện để khỏi lộ đáp án.
describe("trắc nghiệm: sau khi chọn hiện cặp Hàn + Việt ở cả 4 ô", () => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function topicPairs(w: any): { kr: string; vi: string }[] {
    return w.eval(
      `TOPICS.find(x=>x.id==='giadinh').words.map(x=>({kr:x.kr, vi:x.vi}))`,
    );
  }
  function expectAllPairs(doc: Document, pairs: { kr: string; vi: string }[], qMode: string) {
    const btns = [...doc.querySelectorAll("#opts .option-btn")];
    expect(btns.length).toBe(4);
    for (const b of btns) {
      const label = b.querySelector(".opt-text")?.textContent ?? "";
      const pair = b.querySelector(".opt-pair")?.textContent ?? "";
      expect(pair.startsWith("- ")).toBe(true);
      const other = pair.slice(2);
      const match =
        qMode === "vi2kr"
          ? pairs.some((p) => p.kr === label && p.vi === other)
          : pairs.some((p) => p.vi === label && p.kr === other);
      expect(match, `${label} ${pair}`).toBe(true);
    }
  }

  it("chủ đề dạng nghe chọn nghĩa: trước chọn không có cặp, chọn xong 4 ô hiện nghĩa - tiếng Hàn", () => {
    const { window: w, document: doc, errors } = loadApp();
    const [word] = startTopicMC(w, ["listen"]);
    expect(doc.querySelectorAll("#opts .opt-pair").length).toBe(0);
    click(w, optionByText(doc, word.vi));
    expectAllPairs(doc, topicPairs(w), "listen");
    // Ô đúng hiện đúng từ của câu hỏi.
    const correctBtn = doc.querySelector("#opts .option-btn.correct");
    expect(correctBtn?.querySelector(".opt-pair")?.textContent).toBe(`- ${word.kr}`);
    expect(doc.getElementById("mcFeedback")?.textContent).toContain("Chính xác!");
    expect(errors).toEqual([]);
  }, 30000);

  it("chủ đề dạng nhìn nghĩa chọn từ Hàn, trả lời sai: 4 ô hiện tiếng Hàn - nghĩa", () => {
    const { window: w, document: doc } = loadApp();
    const [word] = startTopicMC(w, ["vi2kr"]);
    expect(doc.querySelectorAll("#opts .opt-pair").length).toBe(0);
    click(w, wrongOption(doc, word.kr));
    expectAllPairs(doc, topicPairs(w), "vi2kr");
    const correctBtn = doc.querySelector("#opts .option-btn.correct");
    expect(correctBtn?.querySelector(".opt-pair")?.textContent).toBe(`- ${word.vi}`);
    expect(doc.querySelector("#opts .option-btn.wrong")).toBeTruthy();
  }, 30000);


  it("nút + ở ô đáp án: trước chọn không hiện, chọn xong bấm thêm/gỡ hai chiều, tiến độ tăng/giảm", () => {
    const { window: w, document: doc, errors } = loadApp();
    const [word] = startTopicMC(w, ["listen"]);
    expect(doc.querySelectorAll("#opts .opt-add").length).toBe(0);
    click(w, optionByText(doc, word.vi));
    const adds = [...doc.querySelectorAll("#opts .opt-add")] as HTMLElement[];
    expect(adds.length).toBe(4);
    // Chọn một đáp án nhiễu chưa học để bấm +/✓.
    const wraps = [...doc.querySelectorAll("#opts .option-wrap")];
    const targetWrap = wraps.find(
      (x) => !x.querySelector(".option-btn")?.classList.contains("correct"),
    )!;
    const addBtn = targetWrap.querySelector(".opt-add") as HTMLElement;
    expect(addBtn.textContent).toBe("+");
    const before = w.eval("learnedCount('giadinh')") as number;
    click(w, addBtn);
    expect(addBtn.textContent).toBe("✓");
    expect(addBtn.getAttribute("aria-pressed")).toBe("true");
    expect(w.eval("learnedCount('giadinh')")).toBe(before + 1);
    click(w, addBtn);
    expect(addBtn.textContent).toBe("+");
    expect(addBtn.getAttribute("aria-pressed")).toBe("false");
    expect(w.eval("learnedCount('giadinh')")).toBe(before);
    expect(errors).toEqual([]);
  }, 30000);

  it("ôn tập dạng nhìn từ Hàn chọn nghĩa: chọn xong 4 ô hiện nghĩa - tiếng Hàn", () => {
    const { window: w, document: doc } = loadApp();
    const word = w.eval(`(() => {
      const t = TOPICS.find(x=>x.id==='giadinh');
      const words = [{...t.words[0], _topicId:t.id, _qMode:'kr2vi'}];
      reviewSession = {words, idx:0, correct:0, wrong:0};
      reviewMode='mc'; inReviewTab=true; render();
      return {kr:words[0].kr, vi:words[0].vi};
    })()`);
    expect(doc.querySelectorAll("#opts .opt-pair").length).toBe(0);
    click(w, optionByText(doc, word.vi));
    expectAllPairs(doc, topicPairs(w), "kr2vi");
    const correctBtn = doc.querySelector("#opts .option-btn.correct");
    expect(correctBtn?.querySelector(".opt-pair")?.textContent).toBe(`- ${word.kr}`);
  }, 30000);
});
