// Tách mục TỪ VỰNG MỚI thành mỗi mục một từ (20/12/2026): mục gộp từ hai
// từ nội dung trở lên (불을 켜세요, 시장에 갔어요, 맛있는 음식…) phải tách
// từng mục riêng — một từ gốc + dạng chia/nhãn ngữ pháp của chính từ đó +
// nghĩa riêng đúng ngữ cảnh + nút + riêng từng từ, thứ tự theo câu.
// Cụm một từ nội dung + trợ động từ/đuôi ngữ pháp (-아/어 주다, -을 거예요,
// -을 수 있어요…), số + đơn vị đếm (네 명, 두 사람, 삼 일) và mẫu ngữ pháp
// giữ nguyên một mục. Áp dụng nhất quán: thẻ topic, từ liên quan, đồng âm,
// chủ đề Trái nghĩa (dùng lại ví dụ topic gốc) và Động từ qua glossTokenInfo.
import { readFileSync, readdirSync } from "node:fs";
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

const { window: w, errors } = loadApp();
const doc = w.document;

type GlossItem = { html: string; add: { kr: string; vi: string } | null };
const itemsOf = (clause: string) =>
  w.eval(`glossClauseItems(${JSON.stringify(clause)},'')`) as GlossItem[];
const addKrs = (clause: string) => itemsOf(clause).map((it) => it.add?.kr ?? null);
const textOf = (clause: string) =>
  itemsOf(clause)
    .map((it) => it.html.replace(/<[^>]+>/g, ""))
    .join(" ;; ");

describe("tách mục TỪ VỰNG MỚI mỗi mục một từ", () => {
  it("app nạp không lỗi", () => {
    expect(errors).toEqual([]);
  });

  it("thẻ 방이 너무 어두워요. 불을 켜세요. hiện 불 riêng + 켜다 riêng, nút + từng từ", () => {
    const found = w.eval(`(()=>{
      for(const t of TOPICS) for(const word of (t.words||[])) for(const e of (word.ex||[]))
        if(e.kr.includes('불을 켜세요')) return {kr:e.kr, html:splitGlossHTML(e)};
      return null;
    })()`) as { kr: string; html: string } | null;
    expect(found?.kr).toBe("방이 너무 어두워요. 불을 켜세요.");
    const container = doc.createElement("div");
    container.innerHTML = found!.html;
    doc.body.appendChild(container);
    w.eval("bindExampleSpeakButtons")(container);
    const text = container.textContent.replace(/\s+/g, " ");
    expect(text).toContain("불: đèn");
    expect(text).toContain("켜다 → 켜세요 (kính ngữ): bật (điện, máy)"); // nhãn ngắn, mẫu -(으)세요 nằm ở mục ngữ pháp
    expect(text).not.toContain("불을 켜세요 (켜다");
    const btns = [...container.querySelectorAll(".gloss-add")];
    const krs = btns.map((b) => (b as HTMLElement).dataset["kr"]);
    const iBul = krs.indexOf("불");
    expect(iBul).toBeGreaterThanOrEqual(0);
    expect(krs[iBul + 1]).toBe("켜다"); // đúng thứ tự trong câu, hai nút riêng
    // Bấm + của 불 chỉ ghi 불, không lây 켜다; bấm tiếp 켜다 mới ghi 켜다.
    (btns[iBul] as HTMLElement).click();
    expect(w.eval(`examWordIsLearned({kr:'불',vi:'lửa; đèn'})`)).toBe(true);
    expect(w.eval(`examWordIsLearned({kr:'켜다',vi:'bật (điện, máy)'})`)).toBe(false);
    (btns[iBul + 1] as HTMLElement).click();
    expect(w.eval(`examWordIsLearned({kr:'켜다',vi:'bật (điện, máy)'})`)).toBe(true);
  });

  it.each([
    ["시장에 갔어요: đã đi chợ", ["시장", "가다"]],
    ["맛있는 음식: món ăn ngon", ["맛있다", "음식"]],
    ["기본 안주: đồ nhắm cơ bản", ["기본", "안주"]],
    ["첫 손님: khách đầu tiên", ["첫", "손님"]],
    ["감기 때문에: vì cảm", ["감기", "때문"]],
    ["한 명 있습니다: có một người", ["한 명", "있다"]],
    ["저보다 두 살 많아요: nhiều hơn tôi 2 tuổi", ["저", "두 살", "많다"]],
    ["음식을 만들어 주셨어요: đã làm đồ ăn cho", ["음식", "만들다"]],
    ["신분증을 보여 주세요: hãy cho xem giấy tờ tùy thân", ["신분증", "보이다"]],
    ["약을 먹었어요: đã uống thuốc", ["약", "먹다"]],
    ["머리가 부드러워요: tóc mềm", ["머리", "부드럽다"]],
    ["미소 지어요: mỉm cười", ["미소", "짓다"]],
    ["손해를 보다: chịu lỗ (cụm từ cố định)", ["손해", "보다"]],
    ["얼마나 들어요?: tốn bao nhiêu?", ["얼마나", "들다"]],
    // Chống suy nhầm đồng hình
    ["물을 마셨어요: đã uống nước", ["물", "마시다"]],
    ["이번 주는: tuần này", ["이번", "주"]],
    ["손을 드세요: hãy giơ tay", ["손", "들다"]],
    ["이 상자가: cái thùng này", ["이", "상자"]],
    ["화가 나요: tức giận", ["화", "나다"]],
  ])("tách %s thành từng từ riêng", (clause, expected) => {
    expect(addKrs(clause)).toEqual(expected);
  });

  it("nghĩa riêng đúng ngữ cảnh, nút + giữ định danh kho", () => {
    expect(textOf("불을 켜세요: hãy bật đèn")).toContain("불: đèn");
    expect(itemsOf("불을 켜세요: hãy bật đèn")[0]?.add?.vi).toBe("lửa; đèn");
    expect(textOf("약을 먹었어요: đã uống thuốc")).toContain("uống (thuốc)");
    expect(itemsOf("약을 먹었어요: đã uống thuốc")[1]?.add?.vi).toBe("ăn");
    expect(textOf("머리가 부드러워요: tóc mềm")).toContain("머리: tóc");
    expect(textOf("신분증을 보여 주세요: hãy cho xem giấy tờ")).toContain("cho xem");
  });

  it.each([
    ["응원해 주세요: ủng hộ cho tôi", ["응원하다"]],
    ["갈 거예요: sẽ đi", ["가다"]],
    ["계산할 수 있어요?: có thể thanh toán không", ["계산하다"]],
    ["먹어 보다: ăn thử", ["먹다"]],
    ["안 맵다: không cay", ["맵다"]],
    ["온다고 했어요: nói là sẽ đến", ["오다"]],
    ["네 명입니다: là 4 người", ["네 명"]],
    ["두 사람은: hai người (chủ đề)", ["두 사람"]],
    ["삼 일: ba ngày", ["삼 일"]],
  ])("giữ một mục %s (cấu trúc một từ / số + đơn vị)", (clause, expected) => {
    expect(addKrs(clause)).toEqual(expected);
  });

  it("số chữ số + đơn vị: nút + ghi đơn vị đếm, không ghi 8시 vào danh sách học", () => {
    expect(addKrs("8시에 출근해요: đi làm lúc 8 giờ")).toEqual(["시", "출근하다"]);
  });

  it("rà soát toàn bộ: tách 1.370 mệnh đề gộp, cụm giữ nguyên theo nhóm lý do", () => {
    const audit = w.eval(`(()=>{
      const storeKr = new Set();
      TOPICS.forEach(t=>(t.words||[]).forEach(x=>storeKr.add(x.kr)));
      let clauses=0, multiHeads=0, splitClauses=0, splitItems=0, keptSingle=0, items=0;
      const keptByKind={}, badSpace=[], badDigit=[];
      const numPhrase = /^(한|두|세|네|다섯|여섯|일곱|여덟|아홉|열|스무|몇|일|이|삼|사|오|육|칠|팔|구|십|백|천|만) (명|개|마리|잔|병|장|줄|권|번|살|시|시간|일|주|월|년|학년|도|원|분|초|사람)$/;
      const push=(g)=>{
        String(g||'').split(/\\.\\s+/).map(x=>x.trim().replace(/\\.$/,'')).filter(Boolean).forEach(cl=>{
          let parts=[cl];
          if(cl.includes(';')){
            const ps=cl.split(/;\\s+/).map(x=>x.trim()).filter(Boolean);
            if(ps.length>1 && ps.every(x=>/^[^:]+:\\s*.+$/.test(x))) parts=ps;
          }
          for(const part of parts){
            clauses++;
            const m=part.match(/^([^:]+):\\s*(.+)$/);
            const head=m?m[1].trim():part, meaning=m?m[2]:'';
            const its=glossClauseItems(part,'');
            items+=its.length;
            its.forEach(it=>{ if(it.add){
              if(/\\d/.test(it.add.kr) && !storeKr.has(it.add.kr)) badDigit.push(part+' => '+it.add.kr);
              if(it.add.kr.includes(' ') && !numPhrase.test(it.add.kr) && !storeKr.has(it.add.kr))
                badSpace.push(part+' => '+it.add.kr);
            }});
            if(/\\s/.test(head) && /[가-힣]/.test(head) && meaning){
              multiHeads++;
              if(its.length>1){ splitClauses++; splitItems+=its.length; }
              else{
                keptSingle++;
                const units=glossPhraseUnits(head,meaning);
                let kind='unresolved/pattern';
                if(/^.+?\\s*\\([가-힣0-9]+\\)[?!.]?$/.test(head)) kind='paren-base';
                else if(/^[-~]/.test(head)||head.includes('~')||head.includes(' = ')||/[a-zA-Zà-ỹÀ-Ỹ]/.test(head)) kind='pattern/meta';
                else if(units&&units.length===1) kind='single-unit:'+units[0].kind;
                else if(units&&units.length>=2) kind='units-but-kept';
                keptByKind[kind]=(keptByKind[kind]||0)+1;
              }
            }
          }
        });
      };
      TOPICS.forEach(t=>{ if(t.type==='antonym') return;
        (t.words||[]).forEach(word=>(word.ex||[]).forEach(e=>{ if(e.g) push(e.g); })); });
      Object.values(window.KR_RELATED_EXAMPLES||{}).forEach(v=>(v.ex||[]).forEach(e=>push(e.g)));
      Object.values(window.KR_HOM_GLOSS||{}).forEach(g=>push(g));
      let antClauses=0, antSplit=0, antItems=0; const seen=new Set();
      const at=TOPICS.find(t=>t.type==='antonym');
      (at?.words||[]).forEach(word=>(word.ex||[]).forEach(e=>{
        if(!e.g||seen.has(e)) return; seen.add(e);
        String(e.g).split(/\\.\\s+/).map(x=>x.trim().replace(/\\.$/,'')).filter(Boolean).forEach(cl=>{
          antClauses++; const its=glossClauseItems(cl,''); antItems+=its.length;
          if(its.length>1) antSplit++;
        });
      }));
      let verbExamples=0, verbItems=0, verbWithAdd=0;
      const vt=TOPICS.find(t=>t.id==='dongtu');
      vt.words.forEach(word=>(word.ex||[]).forEach(e=>{
        verbExamples++;
        const toks=e.kr.replace(/[.?!,]/g,'').trim().split(/\\s+/);
        const vocab=toks.slice(0,-1).map(t=>glossTokenInfo(t,glossAllDict(),e.vi)).filter(Boolean);
        verbItems+=vocab.length; verbWithAdd+=vocab.filter(v=>v.add).length;
      }));
      return {clauses,multiHeads,splitClauses,splitItems,keptSingle,keptByKind,items,
        badSpace,badDigit,antClauses,antSplit,antItems,verbExamples,verbItems,verbWithAdd};
    })()`) as {
      clauses: number;
      multiHeads: number;
      splitClauses: number;
      splitItems: number;
      keptSingle: number;
      keptByKind: Record<string, number>;
      items: number;
      badSpace: string[];
      badDigit: string[];
      antClauses: number;
      antSplit: number;
      antItems: number;
      verbExamples: number;
      verbItems: number;
      verbWithAdd: number;
    };
    // Audit 28/12 rút gọn gloss trùng/meta + tách cụm số thành từng từ:
    // đầu mục nhiều token đo thật 3.360, khóa ở mức đo.
    expect(audit.clauses).toBeGreaterThan(15000);
    expect(audit.multiHeads).toBeGreaterThanOrEqual(3360);
    // 1.370 mệnh đề gộp tách thành 2.824 mục riêng.
    expect(audit.splitClauses).toBeGreaterThanOrEqual(1300);
    expect(audit.splitItems).toBeGreaterThanOrEqual(2700);
    expect(audit.items).toBeGreaterThan(16000);
    // 2.125 đầu mục nhiều token giữ một mục: 1.640 dạng "form (base)" của một
    // từ (chủ yếu liên quan/đồng âm), 244 cấu trúc một từ nội dung, 69 số +
    // đơn vị đếm, 143 mẫu ngữ pháp/meta, 29 mảnh cụm cố định/mẫu còn lại.
    expect(audit.keptByKind["paren-base"]).toBe(1235); // đo thật 29/12 sau tách bạch từ vựng/ngữ pháp: mệnh đề ngữ pháp thuần không còn là mục từ vựng
    expect(audit.keptByKind["single-unit:structure"]).toBeGreaterThanOrEqual(200);
    expect(audit.keptByKind["single-unit:number"]).toBeGreaterThanOrEqual(50);
    expect(audit.keptByKind["pattern/meta"]).toBeGreaterThanOrEqual(100);
    expect(audit.keptByKind["unresolved/pattern"]).toBeLessThanOrEqual(51); // đo 26/12 sau 879 ví dụ mới: 51, chủ yếu mẫu ngữ pháp
    // 3 cụm còn 1 mục nội dung sau khi loại đơn vị ngữ pháp thuần khỏi
    // TỪ VỰNG MỚI (tách bạch 29/12/2026) — không phải cụm chưa tách.
    expect(audit.keptByKind["units-but-kept"] ?? 0).toBeLessThanOrEqual(3);
    // Đích nút + chứa chữ số chỉ khi là mục kho thật (1인석/2호선); chứa khoảng trắng chỉ ở đơn vị số + đơn
    // vị đếm hoặc headword kho thật sự có khoảng trắng.
    expect(audit.badDigit).toEqual([]);
    expect(audit.badSpace).toEqual([]);
    // Trái nghĩa dùng lại ví dụ topic gốc: 159 lượt mệnh đề tách khi hiển thị.
    expect(audit.antSplit).toBeGreaterThanOrEqual(140);
    expect(audit.antItems).toBeGreaterThan(audit.antClauses);
    // Động từ e.extra qua glossTokenInfo: 567 ví dụ, 979 mục, 973 có nút +.
    expect(audit.verbExamples).toBeGreaterThan(500);
    expect(audit.verbItems).toBeGreaterThan(900);
    expect(audit.verbWithAdd).toBeGreaterThan(900);
  });
});
