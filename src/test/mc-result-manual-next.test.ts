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
