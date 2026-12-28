// Audit nghiêm ngặt 28/12/2026 (findings A + F): khóa các lỗi runtime rõ ràng
// đã sửa — crash 다, nút + nghĩa nguyên câu, chèn sai 알다/늘다, gloss đồng âm
// lẫn "Câu ví dụ:", mảnh vỡ "...", quiz trùng nghĩa, ngữ pháp trong câu sai
// mẫu/thiếu mẫu, phiên âm ví dụ sai âm.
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
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return { w: dom.window as any, errors };
}

const { w, errors } = loadApp();
const pats = (kr: string, vi = ""): string[] =>
  (w.eval(`detectSentenceGrammar(${JSON.stringify(kr)}, ${JSON.stringify(vi)})`) as { pat: string }[])
    .map((i) => i.pat);

describe("audit A+F 28/12/2026 — runtime gloss/quiz/grammar", () => {
  // Quét render toàn bộ ~4.100 ví dụ duy nhất: đo ~6,5s khi chạy song
  // song toàn suite nên timeout riêng 30s (không giới hạn phạm vi quét).
  it("app nạp không lỗi; mọi ví dụ render không crash (다)", () => {
    expect(errors).toEqual([]);
    const crash = w.eval(`(()=>{
      const exSet=new Set();
      TOPICS.forEach(t=>(t.words||[]).forEach(x=>(x.ex||[]).forEach(e=>exSet.add(e))));
      let n=0;
      for(const e of exSet){ try{ exampleBlocksHTML([e]); }catch(err){ n++; } }
      return n;
    })()`) as number;
    expect(crash).toBe(0);
    expect(
      w.eval(
        `splitGlossHTML({kr:"숙제를 다 했어요.",vi:"Tôi đã làm xong hết bài tập.",g:"숙제를: bài tập (tân ngữ). 다 했어요: đã làm xong hết."}).includes("숙제")`,
      ),
    ).toBe(true);
  }, 30000);

  it("không nút + nào mang nghĩa nguyên câu dịch; không chèn 알다/늘다", () => {
    const audit = w.eval(`(()=>{
      const norm=s=>String(s||"").trim().replace(/[.!?]+$/,"").toLowerCase();
      const exSet=new Set();
      TOPICS.forEach(t=>(t.words||[]).forEach(x=>(x.ex||[]).forEach(e=>exSet.add(e))));
      let bad=0, alda=0, neul=0, cau=0;
      for(const e of exSet){
        const html=splitGlossHTML(e);
        if(html.includes("Câu ví dụ:")) cau++;
        if(html.includes("늘다 → 는")) neul++;
        for(const m of html.matchAll(/data-kr="([^"]*)" data-vi="([^"]*)"/g)){
          if(norm(m[2])===norm(e.vi) && norm(e.vi).split(/\\s+/).length>=3) bad++;
          if(m[1]==="알다" && !/(알|아세|아는)/.test(e.kr)) alda++;
        }
      }
      return {bad, alda, neul, cau};
    })()`) as { bad: number; alda: number; neul: number; cau: number };
    expect(audit).toEqual({ bad: 0, alda: 0, neul: 0, cau: 0 });
  });

  it("gloss đồng âm không lẫn Câu ví dụ:, không trùng đầu mục", () => {
    const audit = w.eval(`(()=>{
      let cau=0, dup=0;
      for(const g of Object.values(window.KR_HOM_GLOSS||{})){
        const h=formatGrammar(g);
        if(h.includes("Câu ví dụ:")) cau++;
        const heads=[...h.matchAll(/<b lang="ko">([^<]+)<\\/b>/g)].map(m=>m[1]);
        if(new Set(heads).size<heads.length) dup++;
      }
      return {cau, dup};
    })()`) as { cau: number; dup: number };
    expect(audit).toEqual({ cau: 0, dup: 0 });
  });

  it("quiz: đáp án nhiễu không trùng/chứa nghĩa đúng", () => {
    const bad = w.eval(`(()=>{
      const pool=[
        {kr:"교사",vi:"giáo viên"},{kr:"선생님",vi:"giáo viên"},
        {kr:"메뉴",vi:"thực đơn"},{kr:"차림표",vi:"thực đơn, menu"},
        {kr:"학교",vi:"trường học"},{kr:"병원",vi:"bệnh viện"},
        {kr:"시장",vi:"chợ"},{kr:"공원",vi:"công viên"},
      ];
      let n=0;
      for(let r=0;r<300;r++){
        const ds=pickDistractors({kr:"교사",vi:"giáo viên",_topicId:"__none__"},pool);
        const vis=["giáo viên",...ds.map(d=>d.vi)];
        if(new Set(vis).size<vis.length) n++;
        if(ds.some(d=>d.kr==="선생님")) n++;
      }
      return n;
    })()`) as number;
    expect(bad).toBe(0);
  });

  it("ngữ pháp trong câu: benefactive/đuôi là/quá khứ/kính ngữ/-기/-게 하다", () => {
    expect(pats("사과 세 개 주세요.")).not.toContain("-아/어 주다");
    expect(pats("물 좀 가져다 주세요.")).toContain("-아/어 주다");
    expect(pats("여기에 싸인해 주세요.")).toContain("-아/어 주다");
    expect(pats("저는 선물을 줍니다.")).toEqual(["-(스)ㅂ니다"]);
    expect(pats("책 반납은 내일까지예요.")).toEqual(
      expect.arrayContaining(["까지", "이에요/예요"]),
    );
    expect(pats("혼자 왔는데 1인석이 있어요?")).toEqual(
      expect.arrayContaining(["-(으)ㄴ데/는데", "-았/었-"]),
    );
    expect(pats("혼자 왔는데 1인석이 있어요?")).not.toContain("-았/었어요");
    expect(pats("어제 집에 있었어요.")).toEqual(
      expect.arrayContaining(["있다/없다", "-았/었어요"]),
    );
    expect(pats("약속을 어기면 안 됩니다.")).toEqual(
      expect.arrayContaining(["-(으)면 안 되다", "-(스)ㅂ니다"]),
    );
    expect(pats("내일 친구를 만날 겁니다.")).toContain("-(으)ㄹ 겁니다");
    expect(pats("그는 큰 일을 할 그릇이 아닙니다.")).toContain("아닙니다");
    expect(pats("어머니께서 주무시고 계세요.")).toContain("-고 계시다");
    expect(pats("어머니께서 주무시고 계세요.")).not.toContain("-고");
    expect(pats("민수 씨, 안녕하세요?")).toContain("안녕하시다 + -(으)세요");
    expect(pats("오늘 듣기 시험이 있어요.")).not.toContain("-기");
    expect(pats("노란색은 봄꽃을 떠올리게 해요.")).toContain("-게 하다");
    expect(pats("자주 오게 돼요.")).toContain("-게 되다");
    expect(pats("친구와의 만남이 즐거워요.")).toEqual(
      expect.arrayContaining(["와/과", "의"]),
    );
  });

  it("phiên âm ví dụ: sửa âm sai rõ + dấu hỏi", () => {
    const roman = (kr: string) =>
      w.eval(`exampleRomanization({kr:${JSON.stringify(kr)}})`) as string;
    expect(roman("부모와 같이 살아요.")).toBe("bu-mo-wa ka-thi sa-ra-yo.");
    expect(roman("공원에서 산책해요.")).toBe("kong-wơn-e-sơ san-che-khe-yo.");
    expect(roman("오렌지색 옷을 입었어요.")).toBe("ô-ren-chi-sek o-sưl i-bơ-ssơ-yo.");
    expect(roman("이름이 뭐예요?")).toMatch(/\?$/);
    expect(roman("부모님은 항상 저를 응원해 주십니다.")).not.toBe("");
  });

  it("dữ liệu A: lỗi ngôn ngữ rõ đã sửa tại nguồn", () => {
    const src = html + readFileSync(resolve("public/kr-adjectives.js"), "utf8")
      + readFileSync(resolve("public/kr-foundation-words.js"), "utf8");
    for (const wrong of [
      "부모님은 항상 저를 응원해 주세요.",
      "[Thân mật ~아/어요] 익다 + 어요",
      "환불하고 싶어요.",
      "친구와 반갑게 안았습니다.",
      "chăm chỉ, tận tâm, thành thật",
      "lần; số (đơn vị đếm lần/số thứ tự, đi với số Hán)",
      "bất quy tắc 으",
      "[Quá khứ ~았/어요]",
      "kính ngữ của 'ege'",
    ]) expect(src).not.toContain(wrong);
    for (const right of [
      "부모님은 항상 저를 응원해 주십니다.",
      "환불받고 싶어요.",
      "친구를 반갑게 안았습니다.",
      "chăm chỉ, tận tâm, nghiêm túc",
    ]) expect(src).toContain(right);
  });
  it("alias lemma/trùng: khóa cũ resolve sang mục chuẩn, không thẻ trống", () => {
    const audit = w.eval(`(()=>{
      const pairs = [['어플','앱'],['알러지','알레르기'],['싸인','사인'],
        ['싸인하다','사인하다'],['인석','1인석'],['축구하기','축구'],
        ['종이돈','지폐'],['굽혀서','굽히다'],['굽히고','굽히다'],
        ['성공하려면','성공하다'],['새로운','새롭다'],['합리적인','합리적이다'],
        ['주문한','주문하다'],['하얗게','하얗다'],['뛰어올랐다','뛰어오르다'],
        ['처음에는','처음'],['지금은','지금'],['이번에는','이번'],
        ['봉사 활동','봉사활동'],['그다음에','그다음'],['10일','십일'],
        ['5월','오월'],['삼 층','삼층'],['40만','사십만 원'],['영업 시간','영업시간']];
      return pairs.map(([oldKr,newKr])=>({
        oldKr, newKr,
        identity: wordIdentity({kr:oldKr}),
        legacy: resolveLegacyIdentity('topik1', oldKr),
        occ: wordOccurrences(wordIdentity({kr:oldKr})).length,
        canonical: glossCanonical(oldKr, 'nghĩa gloss').kr,
      }));
    })()`) as { oldKr: string; newKr: string; identity: string; legacy: string; occ: number; canonical: string }[];
    for (const row of audit) {
      expect(row.identity, row.oldKr).toBe(row.newKr);
      expect(row.legacy, row.oldKr).toBe(row.newKr);
      expect(row.occ, `${row.oldKr} -> ${row.newKr} phải có mục trong kho`).toBeGreaterThan(0);
      expect(row.canonical, row.oldKr).toBe(row.newKr);
    }
    // 서비스: nghĩa tặng kèm giữ identity riêng, không gộp sang dịch vụ.
    expect(w.eval(`wordIdentity({kr:'서비스',vi:'dịch vụ; (ở quán ăn) món tặng kèm miễn phí'})`))
      .toBe("서비스\u0000tặng-kèm");
    expect(w.eval(`wordIdentity({kr:'서비스',vi:'dịch vụ'})`))
      .toBe("서비스\u0000dịch-vụ");
  });


  it("kiểm chứng 29/12: 0 mảnh gloss vô nghĩa, antonym gloss cặp, 1인석/KTX +, 서비스 trần, phiên âm + F5", () => {
    const audit = w.eval(`(()=>{
      const exSet = new Set();
      TOPICS.forEach(t=>(t.words||[]).forEach(x=>(x.ex||[]).forEach(e=>exSet.add(e))));
      const rel = [];
      Object.values(window.KR_RELATED_EXAMPLES||{}).forEach(v=>(v.ex||[]).forEach(e=>rel.push(e)));
      const badHeads = new Map(); let glossItems = 0;
      const scanHeads = (html)=>{
        for(const m of html.matchAll(/<div class="vc vc-gloss"><span class="vc-text"><b lang="ko">([^<]+)<\\/b>/g)){
          glossItems++;
          // KTX là tên riêng thật trong kho, đầu mục số thuần (10/1 trong
          // gloss đồng âm) là số thật; còn lại đầu mục phải chứa âm tiết
          // Hangul hoàn chỉnh (không jamo rời, không mảnh tiếng Việt).
          if(!/[가-힣]/.test(m[1]) && m[1]!=='KTX' && !/^\\d+$/.test(m[1])) badHeads.set(m[1], (badHeads.get(m[1])||0)+1);
        }
        for(const m of html.matchAll(/<b lang="ko">([ㄱ-ㅎㅏ-ㅣ])<\\/b>/g))
          badHeads.set('jamo:'+m[1], (badHeads.get('jamo:'+m[1])||0)+1);
      };
      for(const e of [...exSet, ...rel]) scanHeads(exampleBlocksHTML([e]));
      Object.values(window.KR_HOM_GLOSS||{}).forEach(g=>scanHeads(formatGrammar(g)));
      // Phiên âm: dấu hỏi khớp câu, không chữ số, câu trùng một phiên âm.
      const qbad = [], digit = [], byKr = new Map();
      TOPICS.forEach(t=>(t.words||[]).forEach(x=>(x.ex||[]).forEach(e=>{
        const r = exampleRomanization(e);
        if(e.kr.trim().endsWith('?') && r && !r.trim().endsWith('?')) qbad.push(e.kr);
        if(/\\d/.test(r)) digit.push(e.kr);
        if(!byKr.has(e.kr)) byKr.set(e.kr, {vi:new Set(), g:new Set(), roman:new Set()});
        const g = byKr.get(e.kr); g.vi.add(e.vi); g.g.add(e.g); g.roman.add(r);
      })));
      let dupVi = 0, dupG = 0, dupRoman = 0;
      byKr.forEach(g=>{ if(g.vi.size>1) dupVi++; if(g.g.size>1) dupG++; if(g.roman.size>1) dupRoman++; });
      const t = TOPICS.find(x=>x.id==='trainghia');
      const pairVi = (kr)=>{ const p = t.pairs.find(p=>p.a.kr===kr||p.b.kr===kr);
        return p.a.kr===kr ? p.viA : p.viB; };
      const findPlus = (needle)=>{
        for(const tt of TOPICS) for(const x of tt.words||[]) for(const e of x.ex||[])
          if(e.kr.includes(needle))
            return [...exampleBlocksHTML([e]).matchAll(/data-kr="([^"]*)"/g)].map(m=>m[1]);
        return [];
      };
      return {
        glossItems, badHeads:[...badHeads.entries()],
        qbad:[...new Set(qbad)], digit:[...new Set(digit)], dupVi, dupG, dupRoman,
        pairs:t.pairs.length,
        chulseok:pairVi('출석하다'), yeongsang:pairVi('영상'), kkeda:pairVi('깨다'),
        checkin:pairVi('체크인'), chwiso:pairVi('취소하다'),
        in1:findPlus('1인석'), ktx:findPlus('KTX를'), ho2:findPlus('2호선'),
        serviceBare:wordIdentity({kr:'서비스'}),
        aliasVi:resolveLegacyIdentity('topik1','어플\\u0000khác:ứng dụng (app)'),
      };
    })()`) as {
      glossItems: number; badHeads: [string, number][];
      qbad: string[]; digit: string[]; dupVi: number; dupG: number; dupRoman: number;
      pairs: number; chulseok: string; yeongsang: string; kkeda: string;
      checkin: string; chwiso: string; in1: string[]; ktx: string[]; ho2: string[];
      serviceBare: string; aliasVi: string;
    };
    expect(audit.glossItems).toBeGreaterThan(10000);
    expect(audit.badHeads).toEqual([]);
    expect(audit.qbad).toEqual([]);
    expect(audit.digit).toEqual([]);
    expect(audit.dupVi).toBe(0);
    expect(audit.dupG).toBe(0);
    expect(audit.dupRoman).toBe(0);
    expect(audit.pairs).toBe(192);
    expect(audit.chulseok).toBe("có mặt, đi học đầy đủ");
    expect(audit.yeongsang).toBe("trên 0 độ (độ dương)");
    expect(audit.kkeda).toBe("tỉnh giấc, thức giấc");
    expect(audit.checkin).toBe("làm thủ tục nhận phòng");
    expect(audit.chwiso).toBe("hủy bỏ (lịch hẹn, đơn hàng…)");
    expect(audit.in1).toContain("1인석");
    expect(audit.ktx).toContain("KTX");
    expect(audit.ho2).toContain("2호선");
    expect(audit.serviceBare).toBe("서비스\u0000tặng-kèm");
    expect(audit.aliasVi).toBe("앱");
  }, 60000);
});
