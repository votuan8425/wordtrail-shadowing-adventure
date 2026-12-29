// Luyện tập chia động từ/tính từ (TOPIK I cấp 2): danh mục 32 dạng, lý
// thuyết, 4 kiểu bài tập, nút +/✓ dạng gốc, chip chủ đề, thống kê theo dạng.
// Bảng vàng dưới đây viết tay độc lập với bộ sinh dạng chia trong app.
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const require = createRequire(import.meta.url);
// jsdom không có @types trong repo; dùng any có chủ đích cho harness này.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const { JSDOM, VirtualConsole } = require("jsdom") as any;

const html = readFileSync(resolve("public/hoc-tieng-han.html"), "utf8");

function loadApp() {
  const page = html.replace(
    /<script src="\/([^"?]+)(?:\?[^"]*)?"><\/script>/g,
    (_m: string, f: string) =>
      `<script>${readFileSync(resolve("public", f), "utf8").replaceAll("</script", "<\\/script")}</script>`,
  );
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

// Bảng vàng: 18 động từ × 19 dạng, 14 tính từ × 15 dạng (null = dạng không
// áp dụng cho từ đó, vd 그렇다/있다 không dùng -아/어져요/-게).
const VERB_FORMS = [
  "ae-yo", "seumnida", "past-yo", "past-seumnida", "future", "can", "ya-haeyo",
  "ji-anayo", "go", "ae-seo", "eunikka", "eumyeon", "adnominal", "seyo",
  "eupsida", "go-sipeoyo", "go-isseoyo", "eun-hue", "neun-dongan",
];
const ADJ_FORMS = [
  "ae-yo", "seumnida", "past-yo", "past-seumnida", "future", "can", "ya-haeyo",
  "ji-anayo", "go", "ae-seo", "eunikka", "eumyeon", "adnominal", "jyeoyo", "ge",
];
const GOLDEN_VERB: Record<string, string[]> = {
  "먹다": "먹어요|먹습니다|먹었어요|먹었습니다|먹을 거예요|먹을 수 있어요|먹어야 해요|먹지 않아요|먹고|먹어서|먹으니까|먹으면|먹는|먹으세요|먹읍시다|먹고 싶어요|먹고 있어요|먹은 후에|먹는 동안".split("|"),
  "가다": "가요|갑니다|갔어요|갔습니다|갈 거예요|갈 수 있어요|가야 해요|가지 않아요|가고|가서|가니까|가면|가는|가세요|갑시다|가고 싶어요|가고 있어요|간 후에|가는 동안".split("|"),
  "오다": "와요|옵니다|왔어요|왔습니다|올 거예요|올 수 있어요|와야 해요|오지 않아요|오고|와서|오니까|오면|오는|오세요|옵시다|오고 싶어요|오고 있어요|온 후에|오는 동안".split("|"),
  "공부하다": "공부해요|공부합니다|공부했어요|공부했습니다|공부할 거예요|공부할 수 있어요|공부해야 해요|공부하지 않아요|공부하고|공부해서|공부하니까|공부하면|공부하는|공부하세요|공부합시다|공부하고 싶어요|공부하고 있어요|공부한 후에|공부하는 동안".split("|"),
  "마시다": "마셔요|마십니다|마셨어요|마셨습니다|마실 거예요|마실 수 있어요|마셔야 해요|마시지 않아요|마시고|마셔서|마시니까|마시면|마시는|마시세요|마십시다|마시고 싶어요|마시고 있어요|마신 후에|마시는 동안".split("|"),
  "읽다": "읽어요|읽습니다|읽었어요|읽었습니다|읽을 거예요|읽을 수 있어요|읽어야 해요|읽지 않아요|읽고|읽어서|읽으니까|읽으면|읽는|읽으세요|읽읍시다|읽고 싶어요|읽고 있어요|읽은 후에|읽는 동안".split("|"),
  "만들다": "만들어요|만듭니다|만들었어요|만들었습니다|만들 거예요|만들 수 있어요|만들어야 해요|만들지 않아요|만들고|만들어서|만드니까|만들면|만드는|만드세요|만듭시다|만들고 싶어요|만들고 있어요|만든 후에|만드는 동안".split("|"),
  "살다": "살아요|삽니다|살았어요|살았습니다|살 거예요|살 수 있어요|살아야 해요|살지 않아요|살고|살아서|사니까|살면|사는|사세요|삽시다|살고 싶어요|살고 있어요|산 후에|사는 동안".split("|"),
  "알다": "알아요|압니다|알았어요|알았습니다|알 거예요|알 수 있어요|알아야 해요|알지 않아요|알고|알아서|아니까|알면|아는|아세요|압시다|알고 싶어요|알고 있어요|안 후에|아는 동안".split("|"),
  "돕다": "도와요|돕습니다|도왔어요|도왔습니다|도울 거예요|도울 수 있어요|도와야 해요|돕지 않아요|돕고|도와서|도우니까|도우면|돕는|도우세요|도웁시다|돕고 싶어요|돕고 있어요|도운 후에|돕는 동안".split("|"),
  "듣다": "들어요|듣습니다|들었어요|들었습니다|들을 거예요|들을 수 있어요|들어야 해요|듣지 않아요|듣고|들어서|들으니까|들으면|듣는|들으세요|들읍시다|듣고 싶어요|듣고 있어요|들은 후에|듣는 동안".split("|"),
  "낫다": "나아요|낫습니다|나았어요|나았습니다|나을 거예요|나을 수 있어요|나아야 해요|낫지 않아요|낫고|나아서|나으니까|나으면|낫는|나으세요|나읍시다|낫고 싶어요|낫고 있어요|나은 후에|낫는 동안".split("|"),
  "모르다": "몰라요|모릅니다|몰랐어요|몰랐습니다|모를 거예요|모를 수 있어요|몰라야 해요|모르지 않아요|모르고|몰라서|모르니까|모르면|모르는|모르세요|모릅시다|모르고 싶어요|모르고 있어요|모른 후에|모르는 동안".split("|"),
  "쓰다": "써요|씁니다|썼어요|썼습니다|쓸 거예요|쓸 수 있어요|써야 해요|쓰지 않아요|쓰고|써서|쓰니까|쓰면|쓰는|쓰세요|씁시다|쓰고 싶어요|쓰고 있어요|쓴 후에|쓰는 동안".split("|"),
  "하다": "해요|합니다|했어요|했습니다|할 거예요|할 수 있어요|해야 해요|하지 않아요|하고|해서|하니까|하면|하는|하세요|합시다|하고 싶어요|하고 있어요|한 후에|하는 동안".split("|"),
  // Bất quy tắc ㅂ thiếu trong set của bộ sinh chung + 르 ghép.
  "굽다": "구워요|굽습니다|구웠어요|구웠습니다|구울 거예요|구울 수 있어요|구워야 해요|굽지 않아요|굽고|구워서|구우니까|구우면|굽는|구우세요|구웁시다|굽고 싶어요|굽고 있어요|구운 후에|굽는 동안".split("|"),
  "줍다": "주워요|줍습니다|주웠어요|주웠습니다|주울 거예요|주울 수 있어요|주워야 해요|줍지 않아요|줍고|주워서|주우니까|주우면|줍는|주우세요|주웁시다|줍고 싶어요|줍고 있어요|주운 후에|줍는 동안".split("|"),
  "뛰어오르다": "뛰어올라요|뛰어오릅니다|뛰어올랐어요|뛰어올랐습니다|뛰어오를 거예요|뛰어오를 수 있어요|뛰어올라야 해요|뛰어오르지 않아요|뛰어오르고|뛰어올라서|뛰어오르니까|뛰어오르면|뛰어오르는|뛰어오르세요|뛰어오릅시다|뛰어오르고 싶어요|뛰어오르고 있어요|뛰어오른 후에|뛰어오르는 동안".split("|"),
};
const GOLDEN_ADJ: Record<string, (string | null)[]> = {
  "춥다": "추워요|춥습니다|추웠어요|추웠습니다|추울 거예요|추울 수 있어요|추워야 해요|춥지 않아요|춥고|추워서|추우니까|추우면|추운|추워져요|춥게".split("|"),
  "무겁다": "무거워요|무겁습니다|무거웠어요|무거웠습니다|무거울 거예요|무거울 수 있어요|무거워야 해요|무겁지 않아요|무겁고|무거워서|무거우니까|무거우면|무거운|무거워져요|무겁게".split("|"),
  "예쁘다": "예뻐요|예쁩니다|예뻤어요|예뻤습니다|예쁠 거예요|예쁠 수 있어요|예뻐야 해요|예쁘지 않아요|예쁘고|예뻐서|예쁘니까|예쁘면|예쁜|예뻐져요|예쁘게".split("|"),
  "크다": "커요|큽니다|컸어요|컸습니다|클 거예요|클 수 있어요|커야 해요|크지 않아요|크고|커서|크니까|크면|큰|커져요|크게".split("|"),
  "바쁘다": "바빠요|바쁩니다|바빴어요|바빴습니다|바쁠 거예요|바쁠 수 있어요|바빠야 해요|바쁘지 않아요|바쁘고|바빠서|바쁘니까|바쁘면|바쁜|바빠져요|바쁘게".split("|"),
  "그렇다": [..."그래요|그렇습니다|그랬어요|그랬습니다|그럴 거예요|그럴 수 있어요|그래야 해요|그렇지 않아요|그렇고|그래서|그러니까|그러면|그런".split("|"), null, "그렇게"],
  "길다": "길어요|깁니다|길었어요|길었습니다|길 거예요|길 수 있어요|길어야 해요|길지 않아요|길고|길어서|기니까|길면|긴|길어져요|길게".split("|"),
  "조용하다": "조용해요|조용합니다|조용했어요|조용했습니다|조용할 거예요|조용할 수 있어요|조용해야 해요|조용하지 않아요|조용하고|조용해서|조용하니까|조용하면|조용한|조용해져요|조용하게".split("|"),
  "맛있다": "맛있어요|맛있습니다|맛있었어요|맛있었습니다|맛있을 거예요|맛있을 수 있어요|맛있어야 해요|맛있지 않아요|맛있고|맛있어서|맛있으니까|맛있으면|맛있는|맛있어져요|맛있게".split("|"),
  "있다": [..."있어요|있습니다|있었어요|있었습니다|있을 거예요|있을 수 있어요|있어야 해요|있지 않아요|있고|있어서|있으니까|있으면|있는".split("|"), null, null],
  // Bất quy tắc ㅂ thiếu trong set của bộ sinh chung (무섭다/새롭다/두껍다)
  // + 르 목마르다 → 목말라요.
  "무섭다": "무서워요|무섭습니다|무서웠어요|무서웠습니다|무서울 거예요|무서울 수 있어요|무서워야 해요|무섭지 않아요|무섭고|무서워서|무서우니까|무서우면|무서운|무서워져요|무섭게".split("|"),
  "새롭다": "새로워요|새롭습니다|새로웠어요|새로웠습니다|새로울 거예요|새로울 수 있어요|새로워야 해요|새롭지 않아요|새롭고|새로워서|새로우니까|새로우면|새로운|새로워져요|새롭게".split("|"),
  "두껍다": "두꺼워요|두껍습니다|두꺼웠어요|두꺼웠습니다|두꺼울 거예요|두꺼울 수 있어요|두꺼워야 해요|두껍지 않아요|두껍고|두꺼워서|두꺼우니까|두꺼우면|두꺼운|두꺼워져요|두껍게".split("|"),
  "목마르다": [..."목말라요|목마릅니다|목말랐어요|목말랐습니다|목마를 거예요|목마를 수 있어요|목말라야 해요|목마르지 않아요|목마르고|목말라서|목마르니까|목마르면|목마른".split("|"), null, null],
};

describe("bảng vàng dạng chia + audit kho/đáp án nhiễu", () => {
  it("32 từ mẫu × dạng chính khớp đáp án viết tay; mọi từ×dạng có 3 đáp án nhiễu khác đáp án", () => {
    const { window: w, errors } = loadApp();
    const result = w.eval(`(() => {
      const verbForms = ${JSON.stringify(VERB_FORMS)};
      const adjForms = ${JSON.stringify(ADJ_FORMS)};
      const goldenVerb = ${JSON.stringify(GOLDEN_VERB)};
      const goldenAdj = ${JSON.stringify(GOLDEN_ADJ)};
      const mismatches = [];
      for (const [kr, expected] of Object.entries(goldenVerb))
        verbForms.forEach((id, i) => {
          const got = conjForm(kr, 'verb', id);
          if (got !== expected[i]) mismatches.push([kr, id, expected[i], got]);
        });
      for (const [kr, expected] of Object.entries(goldenAdj))
        adjForms.forEach((id, i) => {
          if (expected[i] === null) {
            if (conjWordAllowed(CONJ_FORM_BY_ID[id], {kr, pos:'adj'}))
              mismatches.push([kr, id, 'không áp dụng', 'vẫn cho phép']);
            return;
          }
          const got = conjForm(kr, 'adj', id);
          if (got !== expected[i]) mismatches.push([kr, id, expected[i], got]);
        });
      const pool = conjPool();
      const bad = [];
      for (const pos of ['verb','adj']) for (const item of pool[pos]) for (const f of CONJ_FORMS) {
        if (!conjWordAllowed(f, item)) continue;
        const ans = conjForm(item.kr, item.pos, f.id);
        for (const kind of ['mc','fill']) {
          const d = conjDistractors(item, f.id, kind);
          if (d.length !== 3 || new Set(d).size !== 3 || d.includes(ans))
            bad.push([item.kr, pos, f.id, kind, ans, d]);
        }
      }
      const theoryBad = [];
      CONJ_FORMS.forEach(f => f.examples.forEach(e => {
        if (!e.kr.includes(conjForm(e.base, e.pos, f.id))) theoryBad.push([f.id, e.base, e.kr]);
      }));
      // Ca kiểm chứng bổ sung: ㅂ시다 bất quy tắc, ㄹ+는, 뿌듯하다, 뵙다, 없다.
      const extra = [
        [conjForm('춥다','adj','eupsida'), '추웁시다'],
        [conjForm('듣다','verb','eupsida'), '들읍시다'],
        [conjForm('낫다','verb','eupsida'), '나읍시다'],
        [conjForm('그렇다','adj','eupsida'), '그럽시다'],
        [conjForm('만들다','verb','neun-dongan'), '만드는 동안'],
        [conjForm('살다','verb','adnominal'), '사는'],
        [conjForm('알다','verb','adnominal'), '아는'],
        [conjForm('뿌듯하다','adj','ae-yo'), '뿌듯해요'],
        [conjForm('뿌듯하다','adj','eumyeon'), '뿌듯하면'],
        [conjForm('뿌듯하다','adj','adnominal'), '뿌듯한'],
        [conjForm('찾아뵙다','verb','ae-yo'), '찾아뵈어요'],
        [conjForm('찾아뵙다','verb','eumyeon'), '찾아뵈면'],
        [conjForm('없다','adj','adnominal'), '없는'],
        [conjForm('먹다','verb','eun-hue'), '먹은 후에'],
        [conjForm('먹다','verb','giro'), '먹기로 했어요'],
        [conjForm('먹다','verb','ryeogo'), '먹으려고 해요'],
      ].filter(([got, want]) => got !== want);
      return {mismatches, extra, bad: bad.slice(0, 10), theoryBad,
        verb: pool.verb.length, adj: pool.adj.length, forms: CONJ_FORMS.length,
        verbHasItda: pool.verb.some(i => i.kr === '있다' || i.kr === '없다'),
        adjHasMugeop: pool.adj.some(i => i.kr === '무겁다')};
    })()`);
    expect(result.mismatches).toEqual([]);
    expect(result.extra).toEqual([]);
    expect(result.bad).toEqual([]);
    expect(result.theoryBad).toEqual([]);
    expect(result.forms).toBe(32);
    expect(result.verb).toBeGreaterThan(400);
    expect(result.adj).toBeGreaterThan(150);
    expect(result.verbHasItda).toBe(false);
    expect(result.adjHasMugeop).toBe(true);
    expect(errors).toEqual([]);
  }, 60000);

  it("dạng chỉ-động-từ không sinh câu tính từ và ngược lại", () => {
    const { window: w } = loadApp();
    const result = w.eval(`(() => {
      const out = {};
      for (const formId of ['seyo','eupsida','eulkka','go-sipeoyo','go-isseoyo','juseyo','ji-maseyo','bo-seyo','ryeogo','giro','gi-jeone','eun-hue','neun-dongan']) {
        const used = new Set(); const poss = new Set();
        for (let i = 0; i < 30; i++) {
          const q = conjMakeQuestion({formId, count:10, mode:'mc', scope:'all'}, 'mc', used, {});
          if (q) poss.add(q.pos);
        }
        out[formId] = [...poss];
      }
      for (const formId of ['jyeoyo','ge']) {
        const used = new Set(); const poss = new Set();
        for (let i = 0; i < 30; i++) {
          const q = conjMakeQuestion({formId, count:10, mode:'mc', scope:'all'}, 'mc', used, {});
          if (q) poss.add(q.pos);
        }
        out[formId] = [...poss];
      }
      return out;
    })()`);
    for (const [formId, poss] of Object.entries(result as Record<string, string[]>)) {
      expect(poss, formId).toEqual([formId === "jyeoyo" || formId === "ge" ? "adj" : "verb"]);
    }
  }, 30000);

  // Kiểm chứng độc lập 2026-12-29: biến thể đúng song song (주어요/되어요/
  // 지어요…) từng đứng làm đáp án nhiễu → câu có hai đáp án đúng; tính từ
  // 지다/되다 + -아/어져요 sinh dạng kép sai; giải thích 찾아뵙다 lệch dạng.
  it("biến thể đúng song song không làm đáp án nhiễu, bài gõ chấp nhận, dạng kép bị loại", () => {
    const { window: w, document: doc, errors } = loadApp();
    const result = w.eval(`(() => {
      const pool = conjPool();
      // Rà toàn kho theo mẫu độc lập: nhiễu mc/fill không chứa 되어/되었,
      // 지어/지었 của từ 지다, dạng không rút gọn của gốc một âm tiết
      // ㅐ/ㅗ/ㅚ/ㅜ/ㅣ (trừ 오다) hay ghép 보다/주다/두다/추다/내다.
      const dec = (ch) => { const c = ch.charCodeAt(0) - 0xAC00;
        return {jung: Math.floor((c % 588) / 28), jong: c % 28}; };
      const parallel = [];
      let sets = 0;
      for (const pos of ['verb','adj']) for (const item of pool[pos]) for (const f of CONJ_FORMS) {
        if (!conjWordAllowed(f, item)) continue;
        const stem = item.kr.slice(0, -1);
        const x = dec(stem[stem.length - 1]);
        const naiveAe = stem + ((x.jung === 0 || x.jung === 8) ? '아' : '어');
        const naivePast = naiveAe.slice(0, -1) +
          String.fromCharCode(naiveAe.charCodeAt(naiveAe.length - 1) + 20);
        for (const kind of ['mc','fill']) {
          sets++;
          const d = conjDistractors(item, f.id, kind);
          if (d.length !== 3 || new Set(d).size !== 3)
            parallel.push([item.kr, f.id, kind, 'thiếu nhiễu', d]);
          for (const dis of d) {
            if (/되어|되었/.test(dis) && !/되어져/.test(dis))
              parallel.push([item.kr, f.id, kind, dis]);
            if (item.kr.endsWith('지다') && (dis.includes(stem + '어') || dis.includes(stem.slice(0,-1) + '지었')))
              parallel.push([item.kr, f.id, kind, dis]);
            if (((stem.length === 1 && x.jong === 0 && [1,8,11,13,20].includes(x.jung) && item.kr !== '오다') ||
                 /(보다|주다|두다|추다|내다)$/.test(item.kr)) &&
                (dis.includes(naiveAe) || dis.includes(naivePast)))
              parallel.push([item.kr, f.id, kind, dis]);
          }
        }
      }
      const accept = [
        ['주다','verb','ae-yo','주어요',true], ['주다','verb','past-yo','주었어요',true],
        ['보다','verb','ae-yo','보아요',true], ['가보다','verb','ae-yo','가보아요',true],
        ['보여주다','verb','ae-yo','보여주어요',true],
        ['시작되다','verb','ae-yo','시작되어요',true], ['시작되다','verb','past-yo','시작되었어요',true],
        ['오래되다','adj','ae-yo','오래되어요',true],
        ['좋아지다','verb','ae-yo','좋아지어요',true], ['깨지다','verb','past-yo','깨지었어요',true],
        ['멋지다','adj','ae-yo','멋지어요',true], ['시다','adj','ae-yo','시어요',true],
        ['치다','verb','ae-yo','치어요',true], ['매다','verb','ae-yo','매어요',true],
        ['찾아뵙다','verb','ae-yo','찾아봬요',true], ['놓다','verb','ae-yo','놔요',true],
        ['공부하다','verb','ae-seo','공부하여서',true],
        // Rút gọn bắt buộc / sai hẳn thì không chấp nhận.
        ['펴다','verb','ae-yo','펴어요',false], ['켜다','verb','ae-yo','켜어요',false],
        ['오다','verb','ae-yo','오아요',false], ['가다','verb','ae-yo','가아요',false],
        ['마시다','verb','ae-yo','마시어요',false], ['주다','verb','ae-yo','주아요',false],
      ].filter(([kr,pos,fid,val,want]) => conjIsAccepted({kr,pos}, fid, val) !== want);
      const allowed = (kr,pos,fid) => conjWordAllowed(CONJ_FORM_BY_ID[fid], {kr,pos});
      const sem = [
        ['비싸지다','adj','jyeoyo',false], ['멋지다','adj','jyeoyo',false],
        ['오래되다','adj','jyeoyo',false], ['오래되다','adj','ge',false],
        ['비싸지다','adj','ge',false], ['멋지다','adj','ge',true],
        ['시작되다','verb','seyo',false], ['시작되다','verb','eupsida',false],
        ['시작되다','verb','juseyo',false], ['시작되다','verb','eulkka',true],
        ['좋아지다','verb','seyo',false], ['깨지다','verb','juseyo',false],
        ['좋아지다','verb','go-sipeoyo',true], ['헤어지다','verb','giro',true],
        ['던지다','verb','seyo',true], ['만지다','verb','juseyo',true],
      ].filter(([kr,pos,fid,want]) => allowed(kr,pos,fid) !== want);
      return {parallel: parallel.slice(0, 10), sets, accept, sem,
        explainBw: conjExplain({kr:'찾아뵙다',pos:'verb'}, CONJ_FORM_BY_ID['ae-yo']),
        explainL: conjExplain({kr:'살다',pos:'verb'}, CONJ_FORM_BY_ID['seumnida'])};
    })()`);
    expect(result.parallel).toEqual([]);
    expect(result.sets).toBeGreaterThan(30000);
    expect(result.accept).toEqual([]);
    expect(result.sem).toEqual([]);
    expect(result.explainBw).toContain("ㅂ rụng thành 뵈");
    expect(result.explainBw).not.toContain("ㅂ đổi thành 우");
    expect(result.explainL).toContain("patchim ㄹ rụng");
    // Bài gõ trên giao diện: gõ 주어요 cho 주다 phải được tính đúng.
    w.eval(`inConjTab=true; conjView='play'; conjTheoryOverlay=null;
      conjSession={config:{formId:'ae-yo',count:1,mode:'type',scope:'verb'},
        questions:[{formId:'ae-yo',kind:'type',pos:'verb',
          word:{kr:'주다',vi:'cho',roman:'',topicId:'dongtu'},answer:'줘요',isRetry:false}],
        idx:0,correct:0,wrong:0,results:[],
        current:{answered:false,ok:false,picked:'',attempts:0,hint:'',revealed:false},
        finished:false,historyRecorded:false};
      render();`);
    const input = doc.getElementById("conjTypeInput") as HTMLInputElement;
    input.value = "주어요";
    click(w, doc.getElementById("conjCheck"));
    expect(doc.getElementById("conjFeedback")?.textContent).toContain("Chính xác!");
    expect(errors).toEqual([]);
  }, 60000);

  // Kiểm chứng độc lập 2026-12-29 (đợt 2): 짠하다 là tính từ nhưng nằm ở
  // topic Động từ nên pool sinh dạng mệnh lệnh/đề nghị và bổ nghĩa 짠하는;
  // lý thuyết -(으)세요/-(으)ㄹ까요? khẳng định tuyệt đối chỉ động từ (sai:
  // 바쁘세요? kính ngữ, 추울까요? đoán); ví dụ -(으)면 안 돼요 gán 늦다 là adj.
  it("짠하다 ở phía tính từ, lý thuyết seyo/eulkka không khẳng định tuyệt đối, 늦다 là verb trong ví dụ", () => {
    const { window: w, errors } = loadApp();
    const result = w.eval(`(() => {
      const pool = conjPool();
      const verbSide = pool.verb.filter(i => i.kr === '짠하다');
      const adjSide = pool.adj.filter(i => i.kr === '짠하다');
      const item = adjSide[0] || null;
      const dongWord = TOPICS.find(t => t.id === 'camxuc').words.find(x => x.kr === '짠하다');
      const verbOnly = ['seyo','eupsida','eulkka','go-sipeoyo','juseyo','ji-maseyo',
        'bo-seyo','ryeogo','giro','gi-jeone','eun-hue','neun-dongan','go-isseoyo'];
      const seyo = CONJ_FORM_BY_ID['seyo'], eulkka = CONJ_FORM_BY_ID['eulkka'];
      const myeonAn = CONJ_FORM_BY_ID['myeon-an'];
      return {
        verbCount: verbSide.length, adjCount: adjSide.length,
        item: item && {pos:item.pos, vi:item.vi, roman:item.roman, topicId:item.topicId,
          ex0:item.ex[0] && item.ex[0].kr},
        sameIdentity: !!item && !!dongWord && wordIdentity(item) === wordIdentity(dongWord),
        chips: item ? conjTopicChipsHTML(item) : '',
        addBtn: item ? glossAddBtnHTML({kr:item.kr, vi:item.vi, roman:item.roman}) : '',
        verbOnlyAllowed: item ? verbOnly.filter(id => conjWordAllowed(CONJ_FORM_BY_ID[id], item)) : verbOnly,
        adjForms: item ? ['adnominal','jyeoyo','ge','ae-yo'].map(id =>
          conjWordAllowed(CONJ_FORM_BY_ID[id], item) ? conjForm(item.kr, item.pos, id) : null) : [],
        seyoPos: seyo.pos, seyoShort: seyo.short, seyoNote: seyo.note,
        eulkkaPos: eulkka.pos, eulkkaShort: eulkka.short, eulkkaNote: eulkka.note,
        seyoLabel: conjPosLabel(seyo.pos, seyo.id),
        eulkkaLabel: conjPosLabel(eulkka.pos, eulkka.id),
        neutExample: myeonAn.examples.find(e => e.base === '늦다') || null,
        // Pool vẫn xếp 늦다 phía tính từ (bổ nghĩa 늦은) — chỉ sửa nhãn ví dụ.
        neutAdj: pool.adj.some(i => i.kr === '늦다'),
        neutVerb: pool.verb.some(i => i.kr === '늦다'),
      };
    })()`);
    expect(result.verbCount).toBe(0);
    expect(result.adjCount).toBe(1);
    expect(result.item).toMatchObject({
      pos: "adj", vi: "xót xa, thương cảm", roman: "jjan-ha-da",
      topicId: "camxuc", ex0: "마음이 짠해요.",
    });
    expect(result.sameIdentity).toBe(true);
    expect(result.chips).toContain("study-topic-chip");
    expect(result.addBtn).toContain("짠하다");
    expect(result.verbOnlyAllowed).toEqual([]);
    expect(result.adjForms).toEqual(["짠한", "짠해져요", "짠하게", "짠해요"]);
    // Phạm vi bài tập giữ nguyên verb-only, chỉ wording lý thuyết đúng lại.
    expect(result.seyoPos).toBe("verb");
    expect(result.eulkkaPos).toBe("verb");
    expect(result.seyoNote).not.toContain("không dùng với tính từ");
    expect(result.seyoNote).toContain("바쁘세요");
    expect(result.seyoShort).not.toContain("Chỉ động từ");
    expect(result.eulkkaNote).not.toMatch(/^Chỉ động từ/);
    expect(result.eulkkaNote).toContain("추울까요");
    expect(result.eulkkaShort).not.toContain("Chỉ động từ");
    expect(result.seyoLabel).toBe("Luyện với động từ");
    expect(result.eulkkaLabel).toBe("Luyện với động từ");
    expect(result.neutExample).toMatchObject({ pos: "verb", kr: "늦으면 안 돼요." });
    expect(result.neutAdj).toBe(true);
    expect(result.neutVerb).toBe(false);
    expect(errors).toEqual([]);
  }, 30000);
});

describe("luồng luyện chia trên giao diện", () => {
  it("trang chủ → danh sách → lý thuyết 무겁다 → trắc nghiệm đúng/sai, +/✓, chip chủ đề, không tự chuyển câu", async () => {
    const { window: w, document: doc, errors } = loadApp();
    const homeBtn = doc.getElementById("conjTabBtn");
    expect(homeBtn?.textContent).toContain("Luyện tập chia động từ/tính từ");
    click(w, homeBtn);
    expect(w.eval("currentScreenHash()")).toBe("chia-dong-tu");
    expect(doc.getElementById("app")?.textContent).toContain("Luyện hỗn hợp");
    expect(doc.getElementById("app")?.textContent).toContain("Đuôi câu");
    expect(doc.getElementById("app")?.textContent).toContain("Mẫu câu");
    expect(doc.getElementById("app")?.textContent).toContain("Nối câu & bổ nghĩa");
    // Bottom nav không có mục active trong mục chia.
    expect(doc.querySelector(".bottom-nav button.on")).toBeNull();

    click(w, doc.querySelector('[data-conj-theory="ae-yo"]'));
    const theory = doc.getElementById("app")?.textContent || "";
    expect(theory).toContain("무겁다");
    expect(theory).toContain("무거워요");
    expect(theory).toContain("짐이 무거워요");
    expect(theory).toContain("Bất quy tắc");
    click(w, doc.getElementById("conjBack"));

    click(w, doc.querySelector('[data-conj-practice="ae-yo"]'));
    click(w, doc.querySelector('[data-conj-setup="mode:mc"]'));
    click(w, doc.querySelector('[data-conj-setup="scope:adj"]'));
    click(w, doc.getElementById("conjStart"));
    expect(w.eval("conjSession.questions.length")).toBe(10);
    expect(w.eval("conjSession.questions.every(q=>q.pos==='adj' && q.formId==='ae-yo')")).toBe(true);
    // Chip chủ đề hiện ngay ở đề bài.
    expect(doc.querySelectorAll(".conj-question .study-topic-chip").length).toBeGreaterThan(0);

    // Mở lý thuyết trong lúc làm bài không mất câu.
    click(w, doc.getElementById("conjOpenTheory"));
    expect(doc.querySelector(".conj-overlay")?.textContent).toContain("-아/어요");
    click(w, doc.getElementById("conjCloseTheory2"));
    expect(w.eval("conjSession.idx")).toBe(0);

    const answer1 = w.eval("conjSession.questions[0].answer") as string;
    const word1 = w.eval("conjSession.questions[0].word") as { kr: string; vi: string };
    const correctBtn = [...doc.querySelectorAll("#opts .option-btn")].find(
      (b) => b.querySelector(".opt-text")?.textContent === answer1,
    );
    click(w, correctBtn ?? null);
    const fb = doc.getElementById("conjFeedback");
    expect(fb?.textContent).toContain("Chính xác!");
    expect(fb?.textContent).toContain(answer1);
    expect(fb?.querySelectorAll(".study-topic-chip").length).toBeGreaterThan(0);
    // Không tự chuyển câu.
    await new Promise((r) => setTimeout(r, 300));
    expect(w.eval("conjSession.idx")).toBe(0);

    // Nút +/✓ thêm dạng gốc, hai chiều.
    const addBtn = fb?.querySelector(".gloss-add") as HTMLElement;
    expect(addBtn.dataset["kr"]).toBe(word1.kr);
    expect(addBtn.textContent).toContain("+");
    click(w, addBtn);
    expect(addBtn.textContent).toContain("✓");
    expect(w.eval(`examWordIsLearned(${JSON.stringify(word1)})`)).toBe(true);
    click(w, addBtn);
    expect(addBtn.textContent).toContain("+");
    expect(w.eval(`examWordIsLearned(${JSON.stringify(word1)})`)).toBe(false);
    click(w, addBtn);
    expect(w.eval(`examWordIsLearned(${JSON.stringify(word1)})`)).toBe(true);

    click(w, doc.getElementById("conjNext"));
    expect(w.eval("conjSession.idx")).toBe(1);
    const answer2 = w.eval("conjSession.questions[1].answer") as string;
    const wrongBtn = [...doc.querySelectorAll("#opts .option-btn")].find(
      (b) => b.querySelector(".opt-text")?.textContent !== answer2,
    );
    click(w, wrongBtn ?? null);
    expect(doc.getElementById("conjFeedback")?.textContent).toContain("Chưa đúng");
    expect(doc.getElementById("conjFeedback")?.textContent).toContain(answer2);
    // Câu sai xếp lại cuối phiên, thống kê chỉ tính lần đầu.
    expect(w.eval("conjSession.questions.length")).toBe(11);
    const stats = JSON.parse(w.localStorage.getItem("kr_conj_stats") || "{}");
    expect(stats["ae-yo"].total).toBe(2);
    expect(stats["ae-yo"].correct).toBe(1);
    expect(w.localStorage.getItem("kr_conj_progress")).toBeTruthy();
    expect(errors).toEqual([]);
  }, 30000);

  it("gõ đáp án: sai gần đúng còn 1 lần thử, gõ đúng hiện panel; điền câu + đổi đuôi sinh đúng kiểu", () => {
    const { window: w, document: doc, errors } = loadApp();
    w.eval(`inConjTab=true; conjStartSession({formId:'future', count:10, mode:'type', scope:'verb'}); render();`);
    const answer = w.eval("conjSession.questions[0].answer") as string;
    const input = doc.getElementById("conjTypeInput") as HTMLInputElement;
    input.value = answer + "요";
    click(w, doc.getElementById("conjCheck"));
    expect(doc.getElementById("app")?.textContent).toContain("Còn 1 lần thử");
    expect(w.eval("conjSession.current.answered")).toBe(false);
    const input2 = doc.getElementById("conjTypeInput") as HTMLInputElement;
    input2.value = answer.replace(/\s+/g, ""); // chấp nhận viết liền 갈거예요
    click(w, doc.getElementById("conjCheck"));
    expect(doc.getElementById("conjFeedback")?.textContent).toContain("Chính xác!");
    expect(w.eval("conjSession.idx")).toBe(0);

    const kinds = w.eval(`(() => {
      const fillUsed = new Set(); const fills = [];
      for (let i = 0; i < 10; i++) {
        const q = conjMakeQuestion({formId:'ae-yo', count:10, mode:'fill', scope:'all'}, 'fill', fillUsed, {});
        if (q) fills.push(q);
      }
      const trUsed = new Set(); const transforms = [];
      for (let i = 0; i < 10; i++) {
        const q = conjMakeQuestion({formId:'past-yo', count:10, mode:'transform', scope:'all'},
          i % 2 ? 'transform-type' : 'transform-mc', trUsed, {});
        if (q) transforms.push(q);
      }
      return {
        fillKinds: fills.map(q => q.kind),
        fillBlankOk: fills.every(q => q.blank.includes('____') && q.sentence.includes(q.answer)),
        fillOptions: fills.map(q => q.options.length),
        transformKinds: transforms.map(q => q.kind),
        transformSourceOk: transforms.every(q => q.sourceText && q.sourceFormId !== q.formId),
      };
    })()`);
    expect(kinds.fillKinds).toEqual(Array(10).fill("fill"));
    expect(kinds.fillBlankOk).toBe(true);
    expect(kinds.fillOptions).toEqual(Array(10).fill(4));
    expect(kinds.transformSourceOk).toBe(true);
    expect(errors).toEqual([]);
  }, 30000);

  it("kết thúc phiên: màn kết quả thống kê theo dạng, kr_conj_stats/history ghi, progress xóa; phiên dở làm tiếp/bỏ được", () => {
    const { window: w, document: doc, errors } = loadApp();
    w.eval(`inConjTab=true; conjStartSession({formId:'ae-yo', count:10, mode:'mc', scope:'adj'}); render();`);
    for (let i = 0; i < 10; i++) {
      const answer = w.eval("conjSession.questions[conjSession.idx].answer") as string;
      const btn = [...doc.querySelectorAll("#opts .option-btn")].find(
        (b) => b.querySelector(".opt-text")?.textContent === answer,
      );
      click(w, btn ?? null);
      click(w, doc.getElementById("conjNext"));
    }
    const result = doc.getElementById("app")?.textContent || "";
    expect(result).toContain("Hoàn thành phiên luyện chia!");
    expect(result).toContain("100%");
    expect(result).toContain("Thống kê theo dạng trong phiên");
    expect(result).toContain("-아/어요");
    expect(result).toContain("10/10");
    expect(result).toContain("Luyện hỗn hợp");
    expect(result).toContain("Chọn dạng khác");
    const stats = JSON.parse(w.localStorage.getItem("kr_conj_stats") || "{}");
    expect(stats["ae-yo"]).toMatchObject({ total: 10, correct: 10 });
    const history = JSON.parse(w.localStorage.getItem("kr_conj_history") || "[]");
    expect(history.length).toBe(1);
    expect(history[0]).toMatchObject({ formId: "ae-yo", total: 10, correct: 10 });
    expect(w.localStorage.getItem("kr_conj_progress")).toBeNull();

    // Phiên dở: trả lời 1 câu, thoát ra danh sách, làm tiếp rồi bỏ phiên.
    w.eval(`conjStartSession({formId:'past-yo', count:10, mode:'mc', scope:'verb'}); render();`);
    const answer = w.eval("conjSession.questions[0].answer") as string;
    click(
      w,
      [...doc.querySelectorAll("#opts .option-btn")].find(
        (b) => b.querySelector(".opt-text")?.textContent === answer,
      ) ?? null,
    );
    click(w, doc.getElementById("conjNext"));
    click(w, doc.getElementById("exit"));
    expect(doc.getElementById("app")?.textContent).toContain("phiên đang làm dở");
    click(w, doc.getElementById("conjResume"));
    expect(w.eval("conjSession.idx")).toBe(1);
    click(w, doc.getElementById("exit"));
    click(w, doc.getElementById("conjDiscard"));
    expect(doc.getElementById("app")?.textContent).not.toContain("phiên đang làm dở");
    expect(w.localStorage.getItem("kr_conj_progress")).toBeNull();
    expect(errors).toEqual([]);
  }, 30000);

  it("backup chứa 3 khóa chia mới và hash chia-dong-tu mở đúng mục", () => {
    const { window: w, document: doc } = loadApp();
    const parsed = w.eval(`parseBackup({
      learned: {},
      conjStats: {'ae-yo': {total: 5, correct: 3, lastAt: '2026-12-29T00:00:00.000Z'}, 'dang-la': {total: 9, correct: 9}},
      conjHistory: [{at: '2026-12-29T00:00:00.000Z', formId: 'ae-yo', mode: 'mc', scope: 'adj', total: 10, correct: 8}],
      conjProgress: null,
    })`);
    expect(parsed.conjStats).toEqual({
      "ae-yo": { total: 5, correct: 3, lastAt: "2026-12-29T00:00:00.000Z" },
    });
    expect(parsed.conjHistory.length).toBe(1);
    expect(parsed.conjProgress).toBeNull();
    // Backup cũ không có khóa chia vẫn đọc được (không ném lỗi).
    expect(w.eval(`parseBackup({learned:{}, favTopics:['dongtu']}) !== null`)).toBe(true);

    w.dispatchEvent(
      new w.MessageEvent("message", {
        data: { krGoto: "chia-dong-tu" },
        origin: "https://example.test",
      }),
    );
    expect(w.eval("inConjTab")).toBe(true);
    expect(doc.getElementById("app")?.textContent).toContain("Luyện tập chia động từ/tính từ");
    w.dispatchEvent(
      new w.MessageEvent("message", { data: { krGoto: "" }, origin: "https://example.test" }),
    );
    expect(w.eval("inConjTab")).toBe(false);
  }, 30000);
});
