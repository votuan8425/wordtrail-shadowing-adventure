// User báo 28/12/2026: thẻ 외투, câu "추워서 외투를 입었어요." phần phân
// tích chỉ liệt kê từ vựng 춥다/외투/입다, thiếu ngữ pháp câu đang dùng
// (-아/어서, quá khứ -았/었어요). Test khóa: mục "Ngữ pháp trong câu" hiện
// dưới TỪ VỰNG MỚI, nhận diện đúng mẫu thật sự xuất hiện trong câu, mục từ
// vựng hiện dạng chia thật (춥다 → 추워서, 입다 → 입었어요), độ phủ toàn kho.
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

function detect(kr: string, vi = ""): { pat: string; form: string }[] {
  return w.eval(
    `detectSentenceGrammar(${JSON.stringify(kr)}, ${JSON.stringify(vi)})`,
  ) as { pat: string; form: string }[];
}
const pats = (kr: string, vi = "") => detect(kr, vi).map((i) => i.pat);

describe("ngữ pháp trong câu ví dụ (28/12/2026)", () => {
  it("app nạp không lỗi", () => {
    expect(errors).toEqual([]);
  });

  it("thẻ 외투: -아/어서 + quá khứ, từ vựng hiện dạng chia thật", () => {
    const out = w.eval(`(()=>{
      let coat=null;
      for(const t of TOPICS) for(const x of (t.words||[])) if(x.kr==='외투') coat=x;
      const e=(coat.ex||[]).find(x=>x.kr.includes('추워서'));
      return splitGlossHTML(e).replace(/<[^>]+>/g,' ').replace(/\\s+/g,' ');
    })()`) as string;
    expect(out).toContain("춥다 → 추워서");
    expect(out).toContain("입다 → 입었어요 (quá khứ)");
    expect(out).toContain("Ngữ pháp trong câu");
    expect(out).toContain("-아/어서 (추워서)");
    expect(out).toContain("-았/었어요 (입었어요)");
    // Mục ngữ pháp nằm dưới TỪ VỰNG MỚI
    expect(out.indexOf("Từ vựng mới")).toBeLessThan(out.indexOf("Ngữ pháp trong câu"));
  });

  it("nhận diện đúng các mẫu nối câu / thì / kính ngữ / mẫu câu", () => {
    expect(pats("피곤해서 버스에서 졸고 있어요.", "Vì mệt nên đang ngủ gật trên xe buýt"))
      .toEqual(expect.arrayContaining(["-아/어서", "에서", "-고 있다"]));
    expect(pats("운동을 하니까 몸이 가벼워졌어요.", "Vì tập thể dục nên cơ thể nhẹ nhàng"))
      .toEqual(expect.arrayContaining(["-(으)니까", "-아/어지다", "-았/었어요"]));
    expect(pats("물을 마시고 싶어요.", "Tôi muốn uống nước")).toContain("-고 싶다");
    expect(pats("한국어를 할 수 있어요.", "Tôi có thể nói tiếng Hàn")).toContain("-(으)ㄹ 수 있다");
    expect(pats("복도에서 뛰지 마세요.", "Đừng chạy ở hành lang"))
      .toEqual(expect.arrayContaining(["에서", "-지 마세요"]));
    expect(pats("내일 비가 올 거예요.", "Ngày mai trời sẽ mưa")).toContain("-(으)ㄹ 거예요");
    expect(pats("시간이 있으면 같이 가요.", "Nếu có thời gian thì cùng đi")).toContain("-(으)면");
    expect(pats("문이 닫혀 있어요.", "Cửa đang đóng")).toContain("-아/어 있다");
    expect(pats("비가 올 것 같아요.", "Có vẻ trời sẽ mưa"))
      .toContain("-(으)ㄴ/는/-(으)ㄹ 것 같다");
    expect(pats("할머니께서 주무세요.", "Bà đang ngủ"))
      .toEqual(expect.arrayContaining(["께서", "-(으)세요 + từ kính ngữ"]));
    expect(pats("날마다 운동해요.", "Ngày nào cũng tập thể dục")).toContain("마다");
    expect(pats("엄마가 저를 도와줘요.", "Mẹ giúp tôi")).toContain("-아/어 주다");
    expect(pats("예쁜 꽃이에요.", "Là bông hoa đẹp"))
      .toEqual(expect.arrayContaining(["-(으)ㄴ + danh từ", "이에요/예요"]));
    expect(pats("저보다 키가 커요.", "Cao hơn tôi")).toContain("보다 (더)");
    expect(pats("하나밖에 없어요.", "Chỉ có một cái"))
      .toEqual(expect.arrayContaining(["밖에", "있다/없다"]));
  });

  it("không gán sai mẫu cho danh từ đồng hình / tiểu từ dính", () => {
    // 사고 = tai nạn, không phải 사다 + -고
    expect(pats("사고가 났어요.", "Đã xảy ra tai nạn")).not.toContain("-고");
    // 물을 = 물 + 을, không phải bổ nghĩa của 묻다
    expect(pats("물을 마셨어요.", "Tôi đã uống nước")).not.toContain("-(으)ㄹ + danh từ");
    // 동생하고 = 동생 + 하고 (tiểu từ), không phải nối câu -고
    const dong = pats("동생하고 자주 싸워요.", "Tôi thường cãi nhau với em");
    expect(dong).toContain("하고");
    expect(dong).not.toContain("-고");
    // 만나 = 만나다 gốc 아/어, không phải tiểu từ 나
    expect(pats("오랜만에 고향 친구를 만나 감격했어요.", "Gặp lại bạn quê nên cảm kích"))
      .not.toContain("(이)나");
    // 먹어 보다 = thử, không phải so sánh 보다
    const tryPats = pats("여러 음식을 먹어 보다 보면 좋아하는 맛을 찾을 수 있어요.",
      "Nếu thử ăn nhiều món, bạn có thể tìm được hương vị mình thích");
    expect(tryPats).toContain("-아/어 보다");
    expect(tryPats).not.toContain("보다 (더)");
    // 크기/더하기 là danh từ nguyên vẹn, không phải danh từ hóa -기
    expect(pats("더 큰 크기 있어요?", "Có size lớn hơn không?")).not.toContain("-기");
    expect(pats("사 더하기 사는 팔이에요.", "Bốn cộng bốn bằng tám")).not.toContain("-기");
  });

  it("không gán sai các lớp lỗi kiểm chứng độc lập bắt được", () => {
    // Bổ nghĩa -(으)ㄴ không cộng thêm quá khứ lịch sự
    expect(pats("찬 음료수를 좋아해요.", "Tôi thích đồ uống lạnh"))
      .not.toContain("-았/었어요");
    // -지 phủ định không phải -지요?
    const neg = pats("부모님께 연락하지 않는 것도 불효예요.",
      "Không liên lạc với cha mẹ cũng là bất hiếu");
    expect(neg).toContain("-지 않다");
    expect(neg).not.toContain("-지요?");
    expect(pats("늦지 마세요.", "Đừng đến muộn")).toEqual(["-지 마세요"]);
    // Phủ định ngắn 안 không phải -지 않다
    const shortNeg = pats("고기를 안 먹어요.", "Tôi không ăn thịt");
    expect(shortNeg).toContain("안 + động/tính từ");
    expect(shortNeg).not.toContain("-지 않다");
    // Gốc 하다 chưa có trong kho vẫn ra -고 싶다/-고 있다
    expect(pats("유학하고 싶어요.", "Tôi muốn du học")).toContain("-고 싶다");
    expect(pats("조사하고 있어요.", "Cảnh sát đang điều tra")).toContain("-고 있다");
    // 줄였어요 là quá khứ 줄이다, không phải quá khứ 이다
    const jul = pats("식비를 줄였어요.", "Tôi đã giảm chi phí ăn uống");
    expect(jul).toContain("-았/었어요");
    expect(jul).not.toContain("이었어요/였어요");
    // 마실래요 không có kính ngữ -시-
    const masil = pats("커피 한 잔 마실래요?", "Bạn uống một ly cà phê không?");
    expect(masil).toContain("-(으)ㄹ래요");
    expect(masil).not.toContain("-(으)실래요?");
    expect(pats("커피 한 잔 하실래요?", "Bạn có muốn uống một ly cà phê không?"))
      .toContain("-(으)실래요?");
    // 감기 때문에 là danh từ + 때문에, không phải -기 때문에
    const gamgi = pats("감기 때문에 학교에 못 갔어요.", "Vì cảm cúm nên không đi học được");
    expect(gamgi).toContain("때문에");
    expect(gamgi).not.toContain("-기 때문에");
    // Danh từ + 후에/때문에, -(으)려면, -아/어 보이다, -기 위해서
    expect(pats("수업 후에 만나요.", "Sau giờ học gặp nhau nhé")).toContain("후에");
    expect(pats("성공하려면 노력이 필요해요.", "Muốn thành công thì cần nỗ lực"))
      .toContain("-(으)려면");
    expect(pats("젊어 보여요.", "Trông trẻ trung")).toContain("-아/어 보이다");
    expect(pats("합격하기 위해서 열심히 공부해요.", "Tôi học chăm chỉ để đỗ"))
      .toContain("-기 위해서");
    // Số đếm 삼만 không phải tiểu từ 만; 아직도 không phải 도
    expect(pats("삼만 원이에요.", "Ba mươi nghìn won")).not.toContain("만");
    expect(pats("아직도 비가 와요.", "Trời vẫn còn mưa")).not.toContain("도");
  });

  it("độ phủ toàn kho: gần như mọi câu ví dụ có mục ngữ pháp", () => {
    const audit = w.eval(`(()=>{
      const exSet = new Map();
      TOPICS.forEach(t=>(t.words||[]).forEach(x=>(x.ex||[]).forEach(e=>{
        if(e && e.kr && !exSet.has(e.kr)) exSet.set(e.kr, e);
      })));
      Object.values(window.KR_RELATED_EXAMPLES||{}).forEach(c=>(c.ex||[]).forEach(e=>{
        if(e.kr && !exSet.has(e.kr)) exSet.set(e.kr, e);
      }));
      let total=0, withG=0, items=0; const none=[];
      for(const e of exSet.values()){
        const its = detectSentenceGrammar(e.kr, e.vi);
        total++; items += its.length;
        if(its.length) withG++; else none.push(e.kr);
      }
      return { total, withG, items, none };
    })()`) as { total: number; withG: number; items: number; none: string[] };
    expect(audit.total).toBeGreaterThan(4300); // 29/12: gỡ 48 thẻ ngữ pháp khỏi kho từ vựng
    // Chỉ biển cấm cụm danh từ + câu chào 안녕하세요 là không có mục ngữ pháp.
    expect(audit.none.length).toBeLessThanOrEqual(3);
    expect(audit.withG).toBeGreaterThanOrEqual(audit.total - 3);
    expect(audit.items).toBeGreaterThan(6500);
  });

  it("topic Động từ: có mục ngữ pháp, không trùng công thức quá khứ/trang trọng/thân mật", () => {
    const audit = w.eval(`(()=>{
      const vt = TOPICS.find(t=>t.id==='dongtu');
      let total=0, withG=0, dup=0;
      for(const x of vt.words) for(const e of (x.ex||[])){
        total++;
        const h = e.extra || '';
        if(h.includes('Ngữ pháp trong câu')) withG++;
        if(h.includes('Thì quá khứ') && h.includes('-았/었어요')) dup++;
        if(h.includes('Đuôi trang trọng') && h.includes('-(스)ㅂ니다)')) dup++;
        if(h.includes('Đuôi thân mật lịch sự') && h.includes('-아/어요 (')) dup++;
      }
      return { total, withG, dup };
    })()`) as { total: number; withG: number; dup: number };
    expect(audit.total).toBeGreaterThan(600);
    expect(audit.withG).toBeGreaterThan(300); // đuôi thân mật đã có khung công thức, không lặp mục ngữ pháp
    expect(audit.dup).toBe(0);
  });
});

describe("tô màu ngữ pháp khi bấm Giải thích ở flashcard (02/01/2027)", () => {
  function plan(kr: string, vi: string) {
    return w.eval(
      `grammarHighlightPlan({kr:${JSON.stringify(kr)},vi:${JSON.stringify(vi)}}, null)
        .items.map(i=>({pat:i.pat,color:i.color,
          text:i.spans.map(s=>${JSON.stringify(kr)}.slice(s.start,s.end))}))`,
    ) as { pat: string; color: number; text: string[] }[];
  }

  it("에서/까지 được tô đúng âm tiết tiểu từ, tối đa 3 màu, màu theo thứ tự câu", () => {
    expect(plan("도서관에서 책을 읽었어요.", "Tôi đã đọc sách ở thư viện.")).toEqual([
      { pat: "에서", color: 0, text: ["에서"] },
      { pat: "을/를", color: 1, text: ["을"] },
      { pat: "-았/었어요", color: 2, text: ["었어요"] },
    ]);
    const p = plan("집에서 학교까지 걸어갔어요.", "Tôi đi bộ từ nhà đến trường.");
    expect(p.map((i) => i.pat)).toEqual(["에서", "까지", "-았/었어요"]);
    expect(p[0]!.text).toEqual(["에서"]);
    expect(p[1]!.text).toEqual(["까지"]);
    // Không tô thân từ 걸어, chỉ đuôi quá khứ rút gọn 갔어요.
    expect(p[2]!.text).toEqual(["갔어요"]);
  });

  it("câu nhiều ngữ pháp chỉ chọn 3 yếu tố, đa dạng loại, không chồng màu", () => {
    const p = plan(
      "피곤해서 버스에서 책을 읽고 집에 갔어요.",
      "Vì mệt nên tôi đọc sách trên xe buýt rồi về nhà.",
    );
    expect(p.length).toBe(3);
    expect(new Set(p.map((i) => i.color)).size).toBe(3);
    expect(p.map((i) => i.pat)).toContain("에서");
  });

  it("은/는·이/가·을/를 tô được; dạng chia 다른/있는 không bị nhận nhầm tiểu từ", () => {
    expect(plan("우리 가족은 네 명입니다.", "Gia đình tôi có 4 người.").map((i) => i.pat))
      .toEqual(["은/는", "입니다"]);
    expect(plan("날씨가 좋아요.", "Thời tiết đẹp.")[0]).toEqual(
      { pat: "이/가", color: 0, text: ["가"] },
    );
    const pats2 = plan("다른 사람에게 물어보세요.", "Hãy hỏi người khác.").map((i) => i.pat);
    expect(pats2).not.toContain("은/는");
    expect(pats2).toContain("에게");
    // 물을 = 물 + 을 (nghĩa nước khớp câu), không phải 묻다 bổ nghĩa.
    expect(plan("물을 마시고 싶어요.", "Tôi muốn uống nước.").map((i) => i.pat))
      .toEqual(["을/를", "-고 싶다"]);
  });

  it("chưa bấm Giải thích câu như cũ; bấm mới tô, màu khớp danh sách; Thu gọn ẩn màu", () => {
    const out = w.eval(`(()=>{
      const host=document.createElement('div');
      host.innerHTML=exampleBlocksHTML([{kr:'도서관에서 책을 읽었어요.',
        vi:'Tôi đã đọc sách ở thư viện.', g:'도서관: thư viện. 책: sách. 읽다: đọc.'}], true);
      document.body.appendChild(host); bindExampleSpeakButtons(host);
      const plain=host.querySelector('.ex-kr-plain'), hl=host.querySelector('.ex-kr-hl');
      const before={plainHidden:plain.hidden, hlHidden:hl.hidden,
        plainText:plain.textContent,
        marks:[...hl.querySelectorAll('mark')].map(m=>m.textContent+'|'+m.className+'|'+m.dataset.pat),
        gram:[...host.querySelectorAll('.vc-grammar')].map(x=>x.className)};
      host.querySelector('.ex-toggle').click();
      const open={plainHidden:plain.hidden, hlHidden:hl.hidden};
      host.querySelector('.ex-toggle').click();
      const closed={plainHidden:plain.hidden, hlHidden:hl.hidden};
      host.remove();
      return {before, open, closed};
    })()`) as {
      before: { plainHidden: boolean; hlHidden: boolean; plainText: string;
        marks: string[]; gram: string[] };
      open: { plainHidden: boolean; hlHidden: boolean };
      closed: { plainHidden: boolean; hlHidden: boolean };
    };
    expect(out.before.plainHidden).toBe(false);
    expect(out.before.hlHidden).toBe(true);
    expect(out.before.plainText).toBe("도서관에서 책을 읽었어요.");
    expect(out.before.marks).toEqual([
      "에서|gram-hl gram-hl-0|에서",
      "을|gram-hl gram-hl-1|을/를",
      "었어요|gram-hl gram-hl-2|-았/었어요",
    ]);
    // Mục ngữ pháp bên dưới mang cùng màu để đối chiếu.
    expect(out.before.gram).toEqual([
      "vc vc-grammar gram-c0",
      "vc vc-grammar gram-c1",
      "vc vc-grammar gram-c2",
    ]);
    expect(out.open).toEqual({ plainHidden: true, hlHidden: false });
    expect(out.closed).toEqual({ plainHidden: false, hlHidden: true });
  });

  it("quét toàn kho: mọi câu tối đa 3 màu, span hợp lệ, không chồng, không rỗng", () => {
    const audit = w.eval(`(()=>{
      const exSet=new Map();
      for(const t of TOPICS) for(const x of (t.words||[])) for(const e of (x.ex||[]))
        if(e.kr && !exSet.has(e.kr)) exSet.set(e.kr,e);
      let total=0, withPlan=0, maxColors=0, bad=0;
      for(const e of exSet.values()){
        total++;
        const body = e.extra ? e.extra : splitGlossHTML(e, true);
        const plan = e._gramPlan;
        if(!plan || !plan.items.length) continue;
        withPlan++;
        maxColors=Math.max(maxColors, new Set(plan.items.map(i=>i.color)).size);
        let prevEnd=-1;
        for(const s of plan.spans){
          if(s.start<0 || s.end>e.kr.length || s.start>=s.end) bad++;
          if(s.start<prevEnd) bad++;
          if(!e.kr.slice(s.start,s.end).trim()) bad++;
          prevEnd=Math.max(prevEnd,s.end);
        }
        // Mọi màu trong câu đều có mục cùng màu trong phần Giải thích.
        for(const it of plan.items)
          if(!body.includes('gram-c'+it.color)) bad++;
      }
      return {total, withPlan, maxColors, bad};
    })()`) as { total: number; withPlan: number; maxColors: number; bad: number };
    expect(audit.total).toBeGreaterThan(3900);
    expect(audit.withPlan).toBeGreaterThan(3900);
    expect(audit.maxColors).toBe(3);
    expect(audit.bad).toBe(0);
  });
});
