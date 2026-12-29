// Tách bạch từ vựng / ngữ pháp trong phân tích câu ví dụ (user chốt
// 29/12/2026): TỪ VỰNG MỚI chỉ có từ gốc + dạng chia + nhãn ngắn + nghĩa
// thuần; đuôi câu/cấu trúc/tiểu từ nằm ở NGỮ PHÁP TRONG CÂU, không gộp
// vào mục từ và không lặp hai nơi. Áp dụng cả giải thích luyện đề.
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { createRequire } from "node:module";
import { describe, expect, it } from "vitest";

const require = createRequire(import.meta.url);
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
    },
  });
  return dom.window;
}

const w = loadApp();
const doc = w.document;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function render(htmlText: string): any {
  const container = doc.createElement("div");
  container.innerHTML = htmlText;
  doc.body.appendChild(container);
  return container;
}
const glossOf = (e: object) =>
  render(w.eval(`splitGlossHTML(${JSON.stringify(e)})`) as string);
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const vocabTexts = (c: any) =>
  [...c.querySelectorAll(".vc-gloss")].map((el: Element) =>
    el.textContent?.replace(/\s+/g, " ").trim(),
  );
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const grammarTexts = (c: any) =>
  [...c.querySelectorAll(".vc-grammar")].map((el: Element) =>
    el.textContent?.replace(/\s+/g, " ").trim(),
  );

describe("tách bạch từ vựng và ngữ pháp trong câu ví dụ", () => {
  it("회사원입니다: mục từ chỉ 회사원, 입니다 ở mục ngữ pháp", () => {
    const c = glossOf({
      kr: "아버지는 회사원입니다.",
      vi: "Bố tôi là nhân viên công ty.",
      g: "아버지는: bố (chủ đề). 회사원입니다: là nhân viên công ty (N+입니다, thể trang trọng 'là N').",
    });
    const vocab = vocabTexts(c);
    expect(vocab.some((t: string) => t.startsWith("회사원: nhân viên công ty"))).toBe(true);
    expect(vocab.join(" ")).not.toContain("이다");
    expect(vocab.join(" ")).not.toContain("N+입니다");
    expect(vocab.join(" ")).not.toContain("thể trang trọng");
    expect(grammarTexts(c).some((t: string) => t.startsWith("입니다"))).toBe(true);
    const btn = [...c.querySelectorAll(".gloss-add")].find(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (b: any) => b.dataset.kr === "회사원",
    );
    expect(btn).toBeTruthy();
  });

  it("danh từ + đuôi là khác: 네 명입니다 → 네 명, nghĩa thuần", () => {
    const c = glossOf({
      kr: "우리 가족은 네 명입니다.",
      vi: "Gia đình tôi có 4 người.",
      g: "가족: gia đình. 네 명입니다: là 4 người (네 'bốn' + 명 'người' + 입니다)",
    });
    const vocab = vocabTexts(c);
    expect(vocab.some((t: string) => t.startsWith("네 명:"))).toBe(true);
    expect(vocab.join(" ")).not.toContain("이다");
    expect(grammarTexts(c).some((t: string) => t.startsWith("입니다"))).toBe(true);
  });

  it("nghĩa gloss chứa phân rã chia dạng bị bỏ, giữ nhãn ngắn", () => {
    const c = glossOf({
      kr: "사랑해요.",
      vi: "Tôi yêu bạn.",
      g: "사랑해요: yêu thương (사랑하다 → 사랑해요)",
    });
    const vocab = vocabTexts(c);
    expect(vocab).toHaveLength(1);
    expect(vocab[0]).toContain("사랑하다 → 사랑해요");
    expect(vocab[0]).toContain("yêu thương");
    expect(vocab[0]).not.toContain("(사랑하다 →");
  });

  it("mục tiểu từ/đuôi thuần bị loại khỏi TỪ VỰNG MỚI, mẫu chứa động từ thành mục động từ", () => {
    const c = glossOf({
      kr: "의자에 앉으세요.",
      vi: "Hãy ngồi lên ghế.",
      g: "의자: ghế. -에 앉으세요: hãy ngồi lên. 은: tiểu từ chủ đề. 이에요: là (đuôi lịch sự)",
    });
    const vocab = vocabTexts(c);
    expect(vocab.some((t: string) => t.startsWith("의자:"))).toBe(true);
    expect(vocab.some((t: string) => t.startsWith("앉다 → 앉으세요"))).toBe(true);
    expect(vocab.join(" ")).not.toContain("tiểu từ chủ đề");
    expect(vocab.join(" ")).not.toContain("이에요:");
    expect(grammarTexts(c).length).toBeGreaterThan(0);
  });

  it("nghĩa bị thay bằng ghi chú ngữ pháp về nghĩa kho thuần", () => {
    const c = glossOf({
      kr: "추가는 나중에 해요.",
      vi: "Phần bổ sung làm sau.",
      g: "추가는: trợ từ chủ đề -는. 나중에: sau này. 해요: làm",
    });
    const vocab = vocabTexts(c);
    expect(vocab.some((t: string) => t.startsWith("추가:"))).toBe(true);
    expect(vocab.join(" ")).not.toContain("trợ từ chủ đề");
  });

  it("luyện đề: mục mẫu ngữ pháp sang mục Ngữ pháp trong câu, nghĩa từ thuần", () => {
    const out = w.eval(`(() => {
      const type = examTypes().find(t => t.id === 'chon-ngu-phap-dung');
      const qi = type.questions.findIndex(q => (q.vocab || []).some(v => /^[-~]/.test(v.kr)));
      return examVocabHTML(type.questions[qi], type, qi);
    })()`) as string;
    const c = render(out);
    const krHeads = [...c.querySelectorAll(".exam-vocab-kr")].map((el: Element) =>
      el.textContent?.trim(),
    );
    expect(krHeads.some((kr: string) => /^[-~]/.test(kr))).toBe(false);
    expect(c.querySelector(".exam-grammar")).toBeTruthy();
    expect(grammarTexts(c).length).toBeGreaterThan(0);
    // Nghĩa hiển thị không còn ghi chú cấu trúc; định danh data-vi giữ nguyên.
    expect(
      w.eval(
        `examPureVi({kr:'하다',vi:'làm; phải làm (-아야 하다); quyết định (-기로 하다)',label:'phải'})`,
      ),
    ).toBe("làm");
    expect(
      w.eval(`examPureVi({kr:'있다',vi:'đang (trong -고 있다)',label:'đang'})`),
    ).not.toContain("đang");
  });

  it("gộp từ trùng do dính trợ từ về từ gốc trần, tiến độ chuyển theo alias", () => {
    const audit = w.eval(`(() => {
      const merged = ['학생들','친구들','누구와','누구하고','어디에서','오후부터',
        '언제부터','조금만','안에','장을 보다','나중에','마지막으로','후에','전에',
        '예전에','끝으로','처음으로','다음에','오랜만에','절대로','때문에'];
      const inStore = [];
      TOPICS.forEach(t => {
        if (t.id === 'trainghia') return;
        (t.words || []).forEach(x => { if (merged.includes(x.kr)) inStore.push(t.id + ':' + x.kr); });
      });
      return {
        inStore,
        aliasId: wordIdentity({ kr: '학생들', vi: 'các học sinh' }),
        baseId: wordIdentity({ kr: '학생', vi: 'học sinh' }),
        glossAdd: glossClauseItems('도서관에서: ở thư viện', '')[0]?.add?.kr,
        examKr: (() => {
          const type = examTypes().find(t => t.id === 'sap-xep-thu-tu');
          const q = type.questions[0];
          return examVocabOf(q, type, 0).map(x => x.kr);
        })(),
      };
    })()`) as { inStore: string[]; aliasId: string; baseId: string; glossAdd: string; examKr: string[] };
    expect(audit.inStore).toEqual([]);
    expect(audit.aliasId).toBe(audit.baseId);
    expect(audit.glossAdd).toBe("도서관");
    expect(audit.examKr).not.toContain("그다음에");
  });
});
