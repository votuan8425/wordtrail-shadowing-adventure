import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import vm from "node:vm";
import { describe, expect, it } from "vitest";

type ExamScriptLine = {
  s: string;
  t: string;
};
type ExamVocab = {
  kr: string;
  vi: string;
  roman: string;
  pron?: string;
};
type ExamQuestion = {
  // Câu Nghe có script (kịch bản ẩn, đọc bằng giọng trình duyệt); câu Đọc không có.
  script?: ExamScriptLine[];
  q: string;
  options: string[];
  answer: number;
  explain: string;
  // Từ vựng then chốt hiện trong hộp giải thích (mỗi từ một màu, bấm thêm vào đã học).
  vocab?: ExamVocab[];
  // Dịch toàn bộ câu (phần Đọc): qVi dịch đề/đoạn văn, optionsVi dịch đáp án
  // là câu hoàn chỉnh (đáp án từ/tiểu từ để ""). Phần Nghe không có.
  qVi?: string;
  optionsVi?: string[];
};
type ExamType = {
  id: string;
  name: string;
  range: string;
  desc: string;
  tip: string[];
  questions: ExamQuestion[];
};

// Các dạng câu hỏi đã có dữ liệu; thêm id vào đây khi soạn xong dạng mới.
const EXPECTED = ["dien-cho-trong", "chon-ngu-phap-dung", "chon-chu-de", "chon-cau-tra-loi", "dung-sai-noi-dung", "y-chinh", "sap-xep-thu-tu", "doc-hieu-doan-van", "chon-hinh-anh", "xac-dinh-dia-diem", "nghe-hoi-thoai-ngan", "nghe-tra-loi-cau-hoi"];
// Dạng Nghe: mọi câu đều phải có script để đọc bằng giọng trình duyệt.
const LISTENING = ["chon-cau-tra-loi", "chon-hinh-anh", "xac-dinh-dia-diem", "nghe-hoi-thoai-ngan", "nghe-tra-loi-cau-hoi"];
// Dạng Đọc: có nút nghe đọc câu hỏi (đề + 4 đáp án) bằng giọng tiếng Hàn.
const READING = ["dien-cho-trong", "chon-ngu-phap-dung", "chon-chu-de", "dung-sai-noi-dung", "y-chinh", "sap-xep-thu-tu", "doc-hieu-doan-van"];
// Dạng đã bổ sung từ vựng then chốt cho toàn bộ câu hỏi (thêm id theo từng đợt;
// khi đủ 12 dạng thì toàn bộ 696 câu đều có từ vựng).
const VOCAB_READY = ["dien-cho-trong", "chon-ngu-phap-dung", "nghe-hoi-thoai-ngan", "chon-hinh-anh", "xac-dinh-dia-diem", "nghe-tra-loi-cau-hoi", "chon-chu-de", "dung-sai-noi-dung", "doc-hieu-doan-van", "chon-cau-tra-loi", "y-chinh", "sap-xep-thu-tu"];
// Dạng Đọc đã bổ sung dịch toàn bộ câu (thêm id theo từng đợt; khi đủ 7 dạng
// thì toàn bộ 406 câu Đọc đều có qVi + optionsVi).
const TRANSLATION_READY = ["dien-cho-trong", "chon-ngu-phap-dung", "chon-chu-de", "dung-sai-noi-dung", "y-chinh", "sap-xep-thu-tu", "doc-hieu-doan-van"];

const html = readFileSync(resolve("public/hoc-tieng-han.html"), "utf8");

function loadExamType(id: string): ExamType {
  const file = `kr-topik-exam-${id}.js`;
  expect(existsSync(resolve("public", file)), `thiếu file public/${file}`).toBe(true);
  const sandbox = vm.createContext({ window: {} });
  vm.runInContext(readFileSync(resolve("public", file), "utf8"), sandbox, {
    filename: file,
  });
  const globals = sandbox["window"] as {
    KR_TOPIK_EXAM?: Record<string, ExamType>;
  };
  const type = globals.KR_TOPIK_EXAM?.[id];
  expect(type, `window.KR_TOPIK_EXAM["${id}"] không tồn tại`).toBeTruthy();
  return type as ExamType;
}

describe("Luyện đề TOPIK I", () => {
  it("app có nút vào phần luyện đề", () => {
    expect(html).toContain('id="examTabBtn"');
  });

  it("hộp giải thích có từ vựng tô màu và nút thêm vào mục đã học", () => {
    expect(html).toContain("exam-vocab");
    expect(html).toContain("addExamVocabToLearned");
    expect(html).toContain("examWordIsLearned");
    // Từ thêm từ luyện đề dùng chung hệ thống kr_learned; từ chưa có topic
    // nào chứa thì lưu ở kr_exam_words và hiện thành topic Luyện đề TOPIK I.
    expect(html).toContain("kr_exam_words");
    expect(html).toContain("luyen-de");
  });

  it("toàn bộ 696 câu của 12 dạng đều có từ vựng then chốt", () => {
    expect([...VOCAB_READY].sort()).toEqual([...EXPECTED].sort());
    let total = 0;
    let withVocab = 0;
    for (const id of EXPECTED) {
      const type = loadExamType(id);
      total += type.questions.length;
      withVocab += type.questions.filter(
        (question) => Array.isArray(question.vocab) && question.vocab.length >= 3,
      ).length;
    }
    expect(total).toBe(696);
    expect(withVocab).toBe(696);
  });

  it("hộp từ vựng then chốt hiện sau khi trả lời ở cả phần Đọc lẫn phần Nghe", () => {
    // renderExamQuestion dùng chung cho 12 dạng: khối giải thích sau khi trả
    // lời phải gọi examVocabHTML(q) vô điều kiện theo phần (không gate theo
    // hasScript/EXAM_READ_ORDER), nếu không phần Đọc sẽ thiếu hộp từ vựng.
    const start = html.indexOf("function renderExamQuestion");
    expect(start, "hàm renderExamQuestion tồn tại").toBeGreaterThanOrEqual(0);
    const end = html.indexOf("function renderExamResult", start);
    const body = html.slice(start, end);
    expect(body).toContain("${examVocabHTML(q)}");
    expect(body).not.toMatch(/hasScript \? `[^`]*examVocabHTML/);
    expect(body).not.toMatch(/isRead \? `[^`]*examVocabHTML/);
    // Hộp từ vựng nằm trong khối answered (sau giải thích, trước nút câu tiếp).
    const explainAt = body.indexOf("exam-explain");
    const vocabAt = body.indexOf("${examVocabHTML(q)}");
    const nextAt = body.indexOf('id="examNext"');
    expect(explainAt).toBeGreaterThanOrEqual(0);
    expect(vocabAt).toBeGreaterThan(explainAt);
    expect(nextAt).toBeGreaterThan(vocabAt);
  });

  it("phần Đọc có dịch toàn bộ câu trong hộp giải thích", () => {
    expect(html).toContain("exam-translation");
    expect(html).toContain("examTranslationHTML");
    expect(html).toContain("${examTranslationHTML(q)}");
    let total = 0;
    for (const id of TRANSLATION_READY) {
      const type = loadExamType(id);
      type.questions.forEach((question, index) => {
        const label = `${id} câu ${index + 1}`;
        expect(question.qVi?.trim(), `${label}: qVi không rỗng`).toBeTruthy();
        expect(
          Array.isArray(question.optionsVi) && question.optionsVi.length === 4,
          `${label}: optionsVi đủ 4 phần tử`,
        ).toBe(true);
        for (const optionVi of question.optionsVi ?? []) {
          expect(typeof optionVi, `${label}: optionsVi là chuỗi`).toBe("string");
        }
        total++;
      });
    }
    if ([...TRANSLATION_READY].sort().join() === [...READING].sort().join()) {
      expect(total).toBe(406);
    }
  });

  it("phần Đọc có nút nghe đọc câu hỏi, không tự phát", () => {
    expect(html).toContain('id="examReadListen"');
    expect(html).toContain("playExamQuestion");
    expect(html).toContain("examQuestionSpeechParts");
    expect(html).toContain("EXAM_READ_ORDER.includes(type.id)");
    // Chỉ phần Nghe tự phát khi vào câu; nút Đọc chỉ phát khi bấm.
    expect(html).toContain("getElementById('examReadListen').onclick=()=>playExamQuestion(q)");
  });

  it("nội dung đọc câu hỏi Đọc: đề trước, 4 đáp án sau, chỗ trống thành khoảng dừng", () => {
    // Trích hàm thuần examQuestionSpeechParts từ HTML và chạy trên dữ liệu thật.
    const start = html.indexOf("function examQuestionSpeechParts");
    expect(start, "hàm examQuestionSpeechParts tồn tại").toBeGreaterThanOrEqual(0);
    let i = html.indexOf("{", start);
    let depth = 0;
    for (; i < html.length; i++) {
      if (html[i] === "{") depth++;
      else if (html[i] === "}") {
        depth--;
        if (depth === 0) {
          i++;
          break;
        }
      }
    }
    const sandbox = vm.createContext({});
    vm.runInContext(html.slice(start, i), sandbox);
    const partsOf = sandbox["examQuestionSpeechParts"] as (
      q: ExamQuestion,
    ) => string[];
    expect(typeof partsOf).toBe("function");

    for (const id of READING) {
      const type = loadExamType(id);
      type.questions.forEach((question, index) => {
        const label = `${id} câu ${index + 1}`;
        const parts = partsOf(question);
        const lines = question.q.split(/\n+/).filter((s) => s.trim()).length;
        expect(parts.length, `${label}: số đoạn đọc = dòng đề + 4 đáp án`).toBe(lines + 4);
        for (const part of parts) {
          expect(part.trim(), `${label}: đoạn đọc không rỗng`).toBeTruthy();
          expect(part, `${label}: không đọc ký tự chỗ trống`).not.toContain("㉠");
          expect(part, `${label}: không đọc ký tự chỗ trống`).not.toMatch(/\(\s*\)/);
        }
        for (let k = 0; k < 4; k++) {
          expect(parts[parts.length - 4 + k], `${label}: đáp án ${k + 1} đọc sau đề`).toMatch(
            new RegExp(`^${k + 1}번\\. `),
          );
        }
      });
    }

    // Mẫu cụ thể: chỗ trống ( ) thành dấu phẩy (khoảng dừng), đáp án theo thứ tự.
    const fill = loadExamType("dien-cho-trong").questions[0]!;
    expect(partsOf(fill)).toEqual([
      "목이 마릅니다. 시원한, 을 마시고 싶습니다.",
      "1번. 밥",
      "2번. 빵",
      "3번. 물",
      "4번. 과일",
    ]);
    // Dạng Sắp xếp: đọc (가)(나)(다)(라) theo thứ tự hiển thị,
    // đáp án "(나)-(라)-(다)-(가)" đọc thành dãy chữ.
    const order = loadExamType("sap-xep-thu-tu").questions[0]!;
    const orderParts = partsOf(order);
    expect(orderParts[1]).toMatch(/^\(가\) /);
    expect(orderParts[2]).toMatch(/^\(나\) /);
    expect(orderParts[3]).toMatch(/^\(다\) /);
    expect(orderParts[4]).toMatch(/^\(라\) /);
    expect(orderParts[5]).toBe("1번. 나, 라, 다, 가");
  });

  for (const id of EXPECTED) {
    describe(`dạng ${id}`, () => {
      it("file dữ liệu tồn tại, nạp được và được gắn vào app", () => {
        const type = loadExamType(id);
        expect(type.id).toBe(id);
        expect(html).toMatch(new RegExp(`'/kr-topik-exam-${id}\\.js\\?v=\\d+'`)); // nạp lười khi mở Luyện đề (F-29)
      });

      it("có tên, khoảng câu, mô tả và mẹo làm nhanh", () => {
        const type = loadExamType(id);
        expect(type.name?.trim(), "name").toBeTruthy();
        expect(type.range?.trim(), "range").toBeTruthy();
        expect(type.desc?.trim(), "desc").toBeTruthy();
        expect(Array.isArray(type.tip), "tip là mảng").toBe(true);
        expect(type.tip.length, "tip không rỗng").toBeGreaterThan(0);
        for (const tip of type.tip) {
          expect(tip.trim(), "từng mẹo không rỗng").toBeTruthy();
        }
      });

      it("có ít nhất 50 câu hỏi hợp lệ, không trùng câu", () => {
        const type = loadExamType(id);
        expect(Array.isArray(type.questions), "questions là mảng").toBe(true);
        expect(type.questions.length).toBeGreaterThanOrEqual(50);

        const seen = new Set<string>();
        type.questions.forEach((question, index) => {
          const label = `câu ${index + 1}`;
          expect(question.q?.trim(), `${label}: q không rỗng`).toBeTruthy();
          // Câu Nghe dùng chung một câu lệnh q ("다음을 듣고...") nên khóa chống
          // trùng phải gồm cả kịch bản; câu Đọc chỉ cần q.
          const seenKey = question.script
            ? `${question.script.map((line) => line.t).join("\n")}\n${question.q}`
            : question.q;
          expect(seen.has(seenKey), `${label}: trùng câu với câu trước`).toBe(false);
          seen.add(seenKey);

          expect(question.options, `${label}: đúng 4 đáp án`).toHaveLength(4);
          for (const option of question.options) {
            expect(option?.trim(), `${label}: đáp án không rỗng`).toBeTruthy();
          }
          expect(new Set(question.options).size, `${label}: đáp án không trùng nhau`).toBe(4);

          expect(Number.isInteger(question.answer), `${label}: answer là số nguyên`).toBe(true);
          expect(question.answer, `${label}: answer trong 0–3`).toBeGreaterThanOrEqual(0);
          expect(question.answer, `${label}: answer trong 0–3`).toBeLessThanOrEqual(3);

          expect(question.explain?.trim(), `${label}: explain không rỗng`).toBeTruthy();

          // Câu Nghe: nếu có script thì phải là mảng lượt thoại hợp lệ
          // (người nói A/B, lời thoại không rỗng) để đọc bằng giọng trình duyệt.
          if (LISTENING.includes(id)) {
            expect(question.script, `${label}: dạng Nghe phải có script`).toBeTruthy();
          }
          if (question.script !== undefined) {
            expect(Array.isArray(question.script), `${label}: script là mảng`).toBe(true);
            expect(question.script.length, `${label}: script không rỗng`).toBeGreaterThan(0);
            question.script.forEach((line, lineIndex) => {
              const lineLabel = `${label} lượt ${lineIndex + 1}`;
              expect(["A", "B"], `${lineLabel}: s thuộc A/B`).toContain(line.s);
              expect(line.t?.trim(), `${lineLabel}: t không rỗng`).toBeTruthy();
            });
          }

          // Từ vựng then chốt: dạng đã bổ sung thì mọi câu phải có 3–7 mục
          // hợp lệ; dạng chưa bổ sung thì nếu có vocab cũng phải hợp lệ.
          if (VOCAB_READY.includes(id)) {
            expect(question.vocab, `${label}: phải có từ vựng then chốt`).toBeTruthy();
          }
          if (question.vocab !== undefined) {
            expect(Array.isArray(question.vocab), `${label}: vocab là mảng`).toBe(true);
            expect(question.vocab.length, `${label}: vocab có 3–7 mục`).toBeGreaterThanOrEqual(3);
            expect(question.vocab.length, `${label}: vocab có 3–7 mục`).toBeLessThanOrEqual(7);
            const vocabSeen = new Set<string>();
            question.vocab.forEach((word, wordIndex) => {
              const wordLabel = `${label} từ vựng ${wordIndex + 1}`;
              expect(word.kr?.trim(), `${wordLabel}: kr không rỗng`).toBeTruthy();
              expect(word.vi?.trim(), `${wordLabel}: vi không rỗng`).toBeTruthy();
              expect(word.roman?.trim(), `${wordLabel}: roman không rỗng`).toBeTruthy();
              if (word.pron !== undefined) {
                expect(word.pron.trim(), `${wordLabel}: pron không rỗng`).toBeTruthy();
              }
              expect(vocabSeen.has(word.kr), `${wordLabel}: trùng từ ${word.kr}`).toBe(false);
              vocabSeen.add(word.kr);
            });
          }
        });
      });
    });
  }
});
