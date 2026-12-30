// Dạng gốc → dạng chia trong gloss câu ví dụ (yêu cầu 2026-12-18, thẻ 방금):
// mục động/tính từ đã chia phải hiện dạng gốc + nhãn thì/dạng, trạng từ/danh
// từ giữ nguyên, đồng âm không nhầm. Rà soát 100% mọi mục gloss, không lấy mẫu.
import { readFileSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import { KR_GUIDE_FORM_MAP } from "@/data/kr-guide-form-map";
import { SHADOWING_LESSON_GUIDES } from "@/data/shadowing-lesson-guides";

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
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const D = (w as any).__krGlossDerivation;
const head = (h: string, m: string) => D.krGlossHeadHTML(h, m) as string | null;
const plain = (s: string | null) => (s ?? "").replace(/<[^>]+>/g, "");

describe("dạng gốc → dạng chia trong TỪ VỰNG MỚI", () => {
  it("app nạp không lỗi và có bộ suy dạng gốc", () => {
    expect(errors).toEqual([]);
    expect(D).toBeTruthy();
  });

  it("thẻ 방금: 도착했어요 hiện 도착하다 → 도착했어요 (quá khứ), 방금 giữ nguyên", () => {
    expect(plain(head("도착했어요", "đã đến nơi"))).toBe("도착하다 → 도착했어요 (quá khứ)");
    expect(head("방금", "vừa mới xong")).toBeNull();
    const out = w.eval(
      `splitGlossHTML({g:"방금: vừa mới xong. 도착했어요: đã đến nơi"})`,
    ) as string;
    expect(out).toContain("도착하다 → 도착했어요");
    expect(out).toContain("(quá khứ)");
    expect(out).toContain("방금");
    expect(out).not.toContain("방금 →");
  });

  it("bất quy tắc tiêu biểu đúng dạng gốc và nhãn", () => {
    const cases: Array<[string, string, string]> = [
      ["들었어요", "đã nghe", "듣다 → 들었어요 (quá khứ)"],
      ["걸었어요", "đã đi bộ", "걷다 → 걸었어요 (quá khứ)"],
      ["추웠어요", "đã lạnh", "춥다 → 추웠어요 (quá khứ)"],
      ["몰라요", "không biết", "모르다 → 몰라요 (hiện tại lịch sự)"],
      ["했어요", "đã làm", "하다 → 했어요 (quá khứ)"],
      ["됐어요", "đã được", "되다 → 됐어요 (quá khứ)"],
      ["빨개요", "đỏ", "빨갛다 → 빨개요 (hiện tại lịch sự)"],
      ["나았어요", "đã khỏi", "낫다 → 나았어요 (quá khứ)"],
      ["지었어요", "đã xây", "짓다 → 지었어요 (quá khứ)"],
      ["빨라요", "nhanh", "빠르다 → 빨라요 (hiện tại lịch sự)"],
      ["바빠요", "bận", "바쁘다 → 바빠요 (hiện tại lịch sự)"],
      ["예뻐요", "đẹp", "예쁘다 → 예뻐요 (hiện tại lịch sự)"],
      ["마셨어요", "đã uống", "마시다 → 마셨어요 (quá khứ)"],
      ["기다렸어요", "đã đợi", "기다리다 → 기다렸어요 (quá khứ)"],
      ["보냈어요", "đã gửi", "보내다 → 보냈어요 (quá khứ)"],
      ["계세요", "có mặt (kính ngữ)", "계시다 → 계세요 (kính ngữ -(으)세요)"],
      ["주세요", "cho tôi xin", "주다 → 주세요 (kính ngữ -(으)세요)"],
    ];
    for (const [h, m, expected] of cases) {
      expect(plain(head(h, m)), h).toBe(expected);
    }
  });

  it("trạng từ/danh từ đồng hình không bị gắn dạng gốc sai", () => {
    const keep: Array<[string, string]> = [
      ["방금", "vừa mới xong"],
      ["올해", "năm nay"],
      ["잘", "kỹ, cẩn thận"],
      ["불", "đèn, ánh sáng"],
      ["사고", "tai nạn"],
      ["길", "đường"],
      ["잔", "cái ly"],
      ["가", "tiểu từ chủ ngữ"],
      ["와", "cùng với"],
      ["세", "ba"],
      ["내", "của tôi"],
      ["지난해", "năm ngoái"],
      ["나라", "nước, quốc gia"],
      ["덜", "ít hơn"],
      ["바다", "biển"],
      ["감자", "khoai tây"],
      ["피자", "pizza"],
      ["줄", "hàng (xếp hàng)"],
      ["눈", "mắt"],
      ["날", "ngày"],
    ];
    for (const [h, m] of keep) expect(head(h, m), h).toBeNull();
  });

  it("đồng âm phân giải theo nghĩa, không nhầm", () => {
    expect(plain(head("들었어요", "đã nghe"))).toContain("듣다 →");
    expect(plain(head("들었어요", "nhấc lên, cầm lên"))).toContain("들다 →");
    expect(plain(head("써요", "viết"))).toContain("쓰다 →");
    expect(plain(head("살아요", "sống, ở"))).toContain("살다 →");
    expect(plain(head("사요", "mua"))).toContain("사다 →");
  });

  it("cụm ghép, cụm nhiều từ, copula và dạng ghi sẵn trong ngoặc", () => {
    expect(plain(head("갈 거예요", "sẽ đi"))).toContain("가다 → 갈 거예요");
    expect(plain(head("보고 있어요", "đang xem"))).toContain("보다 → 보고 있어요 (đang)");
    expect(plain(head("계산해 주세요", "tính tiền giúp tôi"))).toContain("계산하다 →");
    expect(plain(head("시장에 갔어요", "đã đi chợ"))).toContain("가다 → 갔어요 (quá khứ)");
    expect(plain(head("맛있는 음식", "món ăn ngon"))).toContain("맛있다 → 맛있는");
    // Tách bạch từ vựng/ngữ pháp (29/12/2026): danh từ + đuôi "là" chỉ
    // hiện danh từ trần ở mục từ vựng, đuôi 이다 nằm ở mục ngữ pháp.
    expect(plain(head("명소예요", "là danh lam thắng cảnh"))).toBe("명소");
    expect(plain(head("쌍둥이라서", "vì là sinh đôi"))).toBe("쌍둥이");
    expect(plain(head("놓았어요 (놓다)", "đặt xuống"))).toBe("놓다 → 놓았어요 (quá khứ)");
    expect(plain(head("마세요 (말다)", "đừng"))).toBe("말다 → 마세요 (kính ngữ -(으)세요)");
  });

  it("đồng âm (formatGrammar) cũng hiện dạng gốc", () => {
    const out = w.eval(`formatGrammar("슬픈: buồn. 큰: lớn")`) as string;
    expect(out).toContain("슬프다 → 슬픈");
    expect(out).toContain("크다 → 큰");
  });

  it("rà soát 100%: mọi mục gloss topic/liên quan/đồng âm đều qua bộ suy", () => {
    const clauses = (g: string) =>
      String(g || "")
        .split(/\.\s+/)
        .map((x) => x.trim().replace(/\.$/, ""))
        .filter(Boolean);
    const audit = (glosses: string[]) => {
      let total = 0;
      let derived = 0;
      for (const g of glosses) {
        for (const cl of clauses(g)) {
          total++;
          const m = cl.match(/^([^:]+):\s*(.+)$/);
          if (m?.[1] && m[2] && head(m[1].trim(), m[2])) derived++;
        }
      }
      return { total, derived };
    };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const topics = w.eval("TOPICS") as any[];
    const topicGloss: string[] = [];
    for (const t of topics) {
      // Trái nghĩa là chủ đề tham chiếu: ví dụ đã đếm ở topic gốc của từng từ.
      if (t.type === "antonym") continue;
      for (const word of t.words || [])
        for (const e of word.ex || []) if (e.g) topicGloss.push(e.g);
    }
    const topicAudit = audit(topicGloss);
    expect(topicAudit.total).toBe(14339); // 30/12: +506 mệnh đề gloss từ 105 ví dụ theo nghĩa (theo lượt xuất hiện topic)
    expect(topicAudit.derived).toBeGreaterThanOrEqual(2800);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const rel = (w as any).KR_RELATED_EXAMPLES || {};
    const relGloss: string[] = [];
    for (const v of Object.values(rel) as any[])
      for (const e of v.ex || []) if (e.g) relGloss.push(e.g);
    const relAudit = audit(relGloss);
    expect(relAudit.total).toBe(2380); // đo thật 29/12: bỏ 15 đoạn meta 예요/이에요 lặp + mệnh đề 보고 (보다) trùng đầu mục
    expect(relAudit.derived).toBe(727); // đo thật 29/12: 739-15 đoạn meta 예요/이에요 - mệnh đề 보고 (보다) trùng

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const hom = (w as any).KR_HOM_GLOSS || {};
    const homAudit = audit(Object.values(hom) as string[]);
    expect(homAudit.total).toBe(791); // 29/12: khử 1 mệnh đề gloss trùng 나이테
    expect(homAudit.derived).toBeGreaterThanOrEqual(154);
  });

  it("Học kiến thức Shadowing: bảng dạng gốc khớp từ vựng guide", () => {
    expect(KR_GUIDE_FORM_MAP["몰라요"]).toBe("모르다 → 몰라요 (hiện tại lịch sự)");
    expect(KR_GUIDE_FORM_MAP["나라"]).toBeUndefined();
    expect(KR_GUIDE_FORM_MAP["덜"]).toBeUndefined();
    const guideWords = new Set<string>();
    for (const guide of Object.values(SHADOWING_LESSON_GUIDES))
      for (const s of guide.sentences) for (const v of s.vocab) guideWords.add(v.word);
    for (const [word, display] of Object.entries(KR_GUIDE_FORM_MAP)) {
      expect(guideWords.has(word), word).toBe(true);
      expect(display, word).toContain("→");
    }
    expect(Object.keys(KR_GUIDE_FORM_MAP).length).toBe(125);
  });
});
