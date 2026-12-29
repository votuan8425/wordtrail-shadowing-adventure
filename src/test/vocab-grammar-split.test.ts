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

describe("rà lại 29/12/2026: nhãn/dạng/đầu mục còn sót", () => {
  it("nhãn không chứa mẫu ngữ pháp, dạng chia không phải cả cấu trúc, nghĩa không dịch cấu trúc", () => {
    const cases = [
      { kr: "친구를 만나서 밥을 먹었어요.", vi: "Gặp bạn rồi ăn cơm.", g: "만나다: gặp. 만나서: gặp rồi (만나다 → 만나서 (nối câu -아/어서 (vì/rồi)))." },
      { kr: "내일 학교에 갈 거예요.", vi: "Ngày mai tôi sẽ đi học.", g: "가다: đi. 갈 거예요: sẽ đi (가다 → 갈 거예요 (tương lai/dự định (-을 거예요)))." },
      { kr: "아침을 안 먹었어요.", vi: "Tôi không ăn sáng.", g: "먹다: ăn. 안 먹었어요: đã không ăn (먹다 → 안 먹었어요 (phủ định 안 + quá khứ))." },
      { kr: "운동하세요.", vi: "Hãy tập thể dục.", g: "운동하세요: hãy tập thể dục (운동하다 → 운동하세요 (kính ngữ -(으)세요))." },
      { kr: "버스로 학교에 가요.", vi: "Đi học bằng xe buýt.", g: "버스: xe buýt. 으로/로: bằng (phương tiện); về phía. 학교: trường học." },
      { kr: "산 정상에서 바다가 보여요.", vi: "Từ đỉnh núi nhìn thấy biển.", g: "바다: biển. 바다가: biển (바다 → 바다가 (đang... thì -다가))." },
    ];
    for (const e of cases) {
      const vocab = vocabTexts(glossOf(e)).join(" | ");
      expect(vocab).not.toMatch(/-[가-힣(]/);
      expect(vocab).not.toContain("갈 거예요");
      expect(vocab).not.toContain("안 먹었어요");
      expect(vocab).not.toContain("으로/로");
      expect(vocab).not.toContain("바다가");
      expect(vocab).not.toMatch(/: (hãy|vì|đã) /);
    }
  });

  it("đầu mục số + đơn vị bỏ trợ từ/đuôi là, dạng chia trần hiện gốc → dạng", () => {
    const c = glossOf({
      kr: "두 사람은 아홉 시에 왔어요.",
      vi: "Hai người đến lúc chín giờ.",
      g: "두 사람은: hai người. 아홉 시에: chín giờ. 목말라요: khát nước.",
    });
    const vocab = vocabTexts(c);
    expect(vocab.some((t: string) => t.startsWith("두 사람:"))).toBe(true);
    expect(vocab.some((t: string) => t.startsWith("아홉 시:"))).toBe(true);
    expect(vocab.some((t: string) => t.startsWith("목마르다 → 목말라요"))).toBe(true);
    expect(vocab.join(" ")).not.toContain("두 사람은:");
    expect(vocab.join(" ")).not.toContain("아홉 시에:");
  });

  it("đồng âm: nghĩa thuần đúng nghĩa, nút + không trỏ nghĩa kho mặc định", () => {
    const out = w.eval(`(() => {
      window._synAdd = [];
      const word = TOPICS.flatMap(t=>t.words||[]).find(x=>x.kr==='형');
      synBlockHTML(word);
      const item = window._synAdd.find(o=>o.kr==='형' && /hình phạt/.test(o.vi));
      return item ? item.ex[0].extra : '';
    })()`) as string;
    const c = render(out);
    const vocab = vocabTexts(c).join(" | ");
    expect(vocab).toContain("형: hình phạt");
    expect(vocab).not.toContain("trong câu này mang nghĩa");
    const btn = [...c.querySelectorAll(".gloss-add")].find(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (b: any) => b.dataset.kr === "형",
    ) as HTMLButtonElement | undefined;
    expect(btn?.dataset["vi"]).toBe("hình phạt");
  });

  it("luyện đề toàn bộ: không mẫu ngữ pháp/trợ động từ trong danh sách từ, nhãn ngắn, data-vi thuần", () => {
    const audit = w.eval(`(() => {
      let rows = 0; const bad = [];
      examTypes().forEach(type=>type.questions.forEach((q,qi)=>{
        examVocabOf(q,type,qi).filter(x=>!examEntryIsGrammar(x)).forEach(x=>{
          rows++;
          if(/^[-~]/.test(x.kr) || x.kr.includes('...') || x.kr.includes('/')) bad.push('kr:'+x.kr);
          if(['수 있다','먹을 수 있다','사용해도 되다','이다'].includes(x.kr)) bad.push('structure:'+x.kr);
          if(x.kr==='보다' && /^(hơn|so với)/.test(x.vi)) bad.push('structure:보다 hơn');
          if(x.kr==='수' && /^khả năng/.test(x.vi)) bad.push('structure:수 khả năng');
          if(x.form && /\\s/.test(x.form)) bad.push('form:'+x.kr+' '+x.form);
          if(x.form && x.form.startsWith(x.kr) && GLOSS_PARTICLE_SUFFIXES.includes(x.form.slice(x.kr.length))) bad.push('particle:'+x.form);
          if(x.label && (/-[가-힣(]/.test(x.label) || x.label.includes('('))) bad.push('label:'+x.kr+' '+x.label);
          if(/-[가-힣]|~/.test(x.vi)) bad.push('vi:'+x.kr+' '+x.vi);
        });
      }));
      const kept = { bodaXem: 0, anTrong: 0 };
      examTypes().forEach(type=>type.questions.forEach((q,qi)=>{
        examVocabOf(q,type,qi).filter(x=>!examEntryIsGrammar(x)).forEach(x=>{
          if(x.kr==='보다' && /^(xem|thử|làm)/.test(x.vi)) kept.bodaXem++;
          if(x.kr==='안' && /bên trong|^trong/.test(x.vi)) kept.anTrong++;
        });
      }));
      return { rows, bad: bad.slice(0,20), badCount: bad.length, kept };
    })()`) as { rows: number; bad: string[]; badCount: number; kept: { bodaXem: number; anTrong: number } };
    expect(audit.rows).toBeGreaterThan(12000);
    expect(audit.bad).toEqual([]);
    expect(audit.badCount).toBe(0);
    // 보다 "xem/thử" và 안 "bên trong" là từ vựng thật, không bị loại nhầm.
    expect(audit.kept.bodaXem).toBeGreaterThan(0);
    expect(audit.kept.anTrong).toBeGreaterThan(0);
  });

  it("luyện chia: giải thích bất quy tắc ㅂ đúng họ đuôi, ví dụ lý thuyết ngoài pool vẫn có nghĩa", () => {
    const audit = w.eval(`(() => ({
      dop: conjExplain({kr:'돕다',pos:'verb'}, CONJ_FORM_BY_ID['eumyeon']),
      gop: conjExplain({kr:'곱다',pos:'verb'}, CONJ_FORM_BY_ID['future']),
      gongbuVi: (conjFindWord('공부하다','verb') || {}).vi || '',
    }))()`) as { dop: string; gop: string; gongbuVi: string };
    expect(audit.dop).toContain("도우면");
    expect(audit.dop).not.toContain("đổi thành 와");
    expect(audit.gop).toContain("고울 거예요");
    expect(audit.gop).not.toContain("đổi thành 와");
    expect(audit.gongbuVi).not.toBe("");
  });

  it("kho từ vựng không còn mục ngữ pháp thuần, nền tảng không tham chiếu dạng dính trợ từ, luyện chia không trùng mặt chữ", () => {
    const audit = w.eval(`(() => {
      const grammarHeads = [];
      TOPICS.forEach(t=>{ if(t.id==='trainghia') return;
        (t.words||[]).forEach(x=>{ if(/^[-~]/.test(x.kr) || x.kr.includes('...')) grammarHeads.push(t.id+':'+x.kr); }); });
      const refs = (foundationData().vocabThemes||[]).flatMap(t=>t.words||[]);
      const pool = conjPool();
      return {
        grammarHeads,
        particleRefs: refs.filter(r=>aliasKr(r[1])!==r[1]).length,
        unresolved: refs.filter(r=>!foundationWordOf(r)).length,
        conjVerbDup: pool.verb.length - new Set(pool.verb.map(x=>x.kr)).size,
        conjAdjDup: pool.adj.length - new Set(pool.adj.map(x=>x.kr)).size,
        entries: TOPICS.reduce((a,t)=>a+(t.words||[]).length,0),
        topik: TOPICS.find(t=>t.id==='topik1').words.length,
      };
    })()`) as {
      grammarHeads: string[];
      particleRefs: number;
      unresolved: number;
      conjVerbDup: number;
      conjAdjDup: number;
      entries: number;
      topik: number;
    };
    expect(audit.grammarHeads).toEqual([]);
    expect(audit.particleRefs).toBeLessThanOrEqual(1); // tham chiếu alias 나중에 -> 나중, hiển thị từ gốc
    expect(audit.unresolved).toBe(0);
    expect(audit.conjVerbDup).toBe(0);
    expect(audit.conjAdjDup).toBe(0);
    expect(audit.entries).toBe(4932);
    expect(audit.topik).toBe(1760);
  });
  it("audit độc lập: gộp biến thể trùng, panel liên quan theo nghĩa, pool chia có 공부하다", () => {
    const audit = w.eval(`(() => {
      const removed = ['누가','혼자서','걸어서','다른','달라고','말씀하시다','위해','위해서','대해','대한','가져다주다','고장나다','삼 월','휴대 전화','1인분','한번','에','에게','에서','수 있다','먹을 수 있다','사용해도 되다'];
      const inStore = [];
      TOPICS.forEach(t=>{ if(t.id==='trainghia') return;
        (t.words||[]).forEach(x=>{ if(removed.includes(x.kr)) inStore.push(t.id+':'+x.kr); }); });
      const dongtu = TOPICS.find(t=>t.id==='dongtu').words.map(x=>x.kr);
      const chestnut = synBlockHTML({kr:'밤', vi:'quả hạt dẻ', roman:'bam'});
      const pear = synBlockHTML({kr:'배', vi:'quả lê', roman:'bae'});
      const aunt = synBlockHTML({kr:'이모', vi:'dì (em/chị mẹ)', roman:'i-mo'});
      const pool = conjPool();
      return {
        inStore,
        dongtuBad: dongtu.filter(k=>['기타','노래','머리','문','스키','일찍','잘','짠하다'].includes(k)),
        chestnutHasNight: /야간|ban ngày/.test(chestnut),
        pearHasBack: /cánh tay/.test(pear),
        auntHasRestaurantSense: /quán ăn/.test(aunt),
        poolHasGongbu: pool.verb.some(x=>x.kr==='공부하다'),
        poolVerb: pool.verb.length,
        poolAdj: pool.adj.length,
        explainPast: conjExplain({kr:'먹다',pos:'verb'}, CONJ_FORM_BY_ID['past-yo']),
        explainSseuda: conjExplain({kr:'쓰다',pos:'verb'}, CONJ_FORM_BY_ID['ae-yo']),
      };
    })()`) as Record<string, unknown>;
    expect(audit["inStore"]).toEqual([]);
    expect(audit["dongtuBad"]).toEqual([]);
    expect(audit["chestnutHasNight"]).toBe(false);
    expect(audit["pearHasBack"]).toBe(false);
    expect(audit["auntHasRestaurantSense"]).toBe(true);
    expect(audit["poolHasGongbu"]).toBe(true);
    expect(audit["poolVerb"]).toBe(637);
    expect(audit["poolAdj"]).toBe(223);
    expect(String(audit["explainPast"])).toContain("었어요");
    expect(String(audit["explainPast"])).not.toContain("thêm 어요");
    expect(String(audit["explainSseuda"])).toContain("một âm tiết");
  });

});
