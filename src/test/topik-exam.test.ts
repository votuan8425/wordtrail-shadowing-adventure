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
  form?: string;
  label?: string;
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
  // Dịch toàn bộ câu (phần Đọc): qVi dịch đề/đoạn văn, optionsVi dịch từng
  // đáp án (câu/cụm/từ/dạng chia; chỉ tiểu từ thuần và sắp xếp thứ tự để "").
  // Phần Nghe không có.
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

function loadExamVocabFull(id: string): ExamVocab[][] {
  const file = `kr-topik-exam-vocab-${id}.js`;
  expect(existsSync(resolve("public", file)), `thiếu file public/${file}`).toBe(true);
  const sandbox = vm.createContext({ window: {} });
  vm.runInContext(readFileSync(resolve("public", file), "utf8"), sandbox, {
    filename: file,
  });
  const globals = sandbox["window"] as {
    KR_TOPIK_EXAM_VOCAB_FULL?: Record<string, ExamVocab[][]>;
  };
  const full = globals.KR_TOPIK_EXAM_VOCAB_FULL?.[id];
  expect(full, `window.KR_TOPIK_EXAM_VOCAB_FULL["${id}"] không tồn tại`).toBeTruthy();
  return full as ExamVocab[][];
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

  it("giải thích từ vựng 100%: supplement đủ 12 dạng × 58 câu, gộp không trùng, hơn hẳn từ trọng tâm", () => {
    // Tiêu chí 100%: mọi từ nội dung trong kịch bản/đề/câu hỏi + 4 đáp án
    // có mục nghĩa (trừ tiểu từ/đuôi ngữ pháp thuần và emoji); q.vocab là
    // từ trọng tâm, file kr-topik-exam-vocab-<id>.js bổ sung phần còn lại
    // theo đúng thứ tự câu. Độ phủ ngữ nghĩa được rà soát thủ công từng câu
    // + kiểm chứng độc lập; test này khóa cấu trúc và quy mô để không tụt.
    let totalQ = 0;
    let totalKey = 0;
    let totalFull = 0;
    for (const id of EXPECTED) {
      const type = loadExamType(id);
      const full = loadExamVocabFull(id);
      expect(full.length, `${id}: supplement đủ 58 mảng`).toBe(58);
      expect(html, `${id}: supplement được nạp lười`).toContain(
        "EXAM_VOCAB_FULL_IDS",
      );
      type.questions.forEach((question, index) => {
        const label = `${id} câu ${index + 1}`;
        const extra = full[index]!;
        expect(Array.isArray(extra), `${label}: supplement là mảng`).toBe(true);
        const seen = new Set<string>();
        for (const word of [...(question.vocab ?? []), ...extra]) {
          expect(word.kr?.trim(), `${label}: kr không rỗng`).toBeTruthy();
          expect(word.vi?.trim(), `${label}: vi không rỗng`).toBeTruthy();
          expect(word.roman?.trim(), `${label}: roman không rỗng`).toBeTruthy();
          if (word.form !== undefined) {
            expect(word.form.trim(), `${label}: form không rỗng`).toBeTruthy();
            expect(word.label?.trim(), `${label}: form phải kèm label`).toBeTruthy();
          }
          const identity = `${word.kr}\u0000${word.vi}`;
          expect(seen.has(identity), `${label}: trùng mục ${word.kr}`).toBe(false);
          seen.add(identity);
        }
        totalQ++;
        totalKey += question.vocab?.length ?? 0;
        totalFull += seen.size;
      });
    }
    expect(totalQ).toBe(696);
    // Trước đợt này chỉ có ~4.144 mục trọng tâm (~6/câu); sau gộp phải đạt
    // quy mô giải thích toàn bộ câu (trung bình >18 mục/câu).
    expect(totalFull).toBeGreaterThan(totalKey * 3);
    expect(totalFull / totalQ).toBeGreaterThan(18);
  });

  it("giao diện giải thích 100%: từ trọng tâm trước, phần còn lại mở rộng, nút + ở ô đáp án", () => {
    expect(html).toContain("Giải thích từ vựng 100%");
    expect(html).toContain("exam-vocab-more");
    expect(html).toContain("Xem tất cả từ còn lại trong câu");
    expect(html).toContain("examOptionAddHTML");
    expect(html).toContain("exam-opt-add");
    expect(html).toContain("KR_TOPIK_EXAM_VOCAB_FULL");
  });

  it("hộp từ vựng then chốt hiện sau khi trả lời ở cả phần Đọc lẫn phần Nghe", () => {
    // renderExamQuestion dùng chung cho 12 dạng: khối giải thích sau khi trả
    // lời phải gọi examVocabHTML(q) vô điều kiện theo phần (không gate theo
    // hasScript/EXAM_READ_ORDER), nếu không phần Đọc sẽ thiếu hộp từ vựng.
    const start = html.indexOf("function renderExamQuestion");
    expect(start, "hàm renderExamQuestion tồn tại").toBeGreaterThanOrEqual(0);
    const end = html.indexOf("function renderExamResult", start);
    const body = html.slice(start, end);
    expect(body).toContain("${examVocabHTML(q, type, s.qIdxs[s.idx])}");
    expect(body).not.toMatch(/hasScript \? `[^`]*examVocabHTML/);
    expect(body).not.toMatch(/isRead \? `[^`]*examVocabHTML/);
    // Hộp từ vựng nằm trong khối answered (sau giải thích, trước nút câu tiếp).
    const explainAt = body.indexOf("exam-explain");
    const vocabAt = body.indexOf("${examVocabHTML(q, type, s.qIdxs[s.idx])}");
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

  it("nội dung đọc câu hỏi Đọc: đề trước (tách từng câu), 4 đáp án sau, chỗ trống thành khoảng dừng", () => {
    // Trích hàm thuần examSplitSpeechText + examQuestionSpeechParts từ HTML
    // và chạy trên dữ liệu thật.
    const extractFn = (name: string) => {
      const start = html.indexOf(`function ${name}`);
      expect(start, `hàm ${name} tồn tại`).toBeGreaterThanOrEqual(0);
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
      return html.slice(start, i);
    };
    const sandbox = vm.createContext({});
    vm.runInContext(extractFn("examSplitSpeechText"), sandbox);
    vm.runInContext(extractFn("examQuestionSpeechParts"), sandbox);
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
        // Đề tách theo từng câu nên số đoạn >= dòng đề + 4 đáp án; mỗi đoạn
        // đề tối đa 80 ký tự để Chrome không cắt utterance dài giữa chừng.
        expect(parts.length, `${label}: số đoạn đọc >= dòng đề + 4 đáp án`).toBeGreaterThanOrEqual(lines + 4);
        for (const part of parts.slice(0, -4)) {
          expect(part.length, `${label}: đoạn đề đủ ngắn`).toBeLessThanOrEqual(80);
        }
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
      "목이 마릅니다.",
      "시원한, 을 마시고 싶습니다.",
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

          // Từ vựng then chốt: dạng đã bổ sung thì mọi câu phải có 3–8 mục
          // (dạng Ngữ pháp thêm 1 mục điểm ngữ pháp vào cuối vocab)
          // hợp lệ; dạng chưa bổ sung thì nếu có vocab cũng phải hợp lệ.
          if (VOCAB_READY.includes(id)) {
            expect(question.vocab, `${label}: phải có từ vựng then chốt`).toBeTruthy();
          }
          if (question.vocab !== undefined) {
            expect(Array.isArray(question.vocab), `${label}: vocab là mảng`).toBe(true);
            expect(question.vocab.length, `${label}: vocab có 3–8 mục`).toBeGreaterThanOrEqual(3);
            expect(question.vocab.length, `${label}: vocab có 3–8 mục`).toBeLessThanOrEqual(8);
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

describe("Sửa lỗi kiểm toán Luyện đề 18/12/2026", () => {
  const extractFn = (name: string) => {
    const start = html.indexOf(`function ${name}`);
    expect(start, `hàm ${name} tồn tại`).toBeGreaterThanOrEqual(0);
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
    return html.slice(start, i);
  };
  const extractConst = (name: string, end: string) => {
    const start = html.indexOf(`const ${name}`);
    expect(start, `const ${name} tồn tại`).toBeGreaterThanOrEqual(0);
    const stop = html.indexOf(end, start);
    expect(stop).toBeGreaterThan(start);
    return html.slice(start, stop + end.length);
  };

  it("giọng A/B: có giọng nam/nữ thật thì dùng đúng giới tính, một giọng thì lệch cao độ rõ", () => {
    const voice = (name: string) => ({ name, lang: "ko-KR", localService: true });
    let voices: ReturnType<typeof voice>[] = [];
    const ctx: Record<string, unknown> = {
      speechSynthesis: { getVoices: () => voices },
    };
    ctx["window"] = ctx;
    const sandbox = vm.createContext(ctx);
    vm.runInContext(extractFn("examKoVoices"), sandbox);
    vm.runInContext(extractFn("examVoiceGender"), sandbox);
    vm.runInContext(extractFn("examPickVoices"), sandbox);
    const pick = sandbox["examPickVoices"] as () => {
      a: { voice: { name: string } | null; pitch: number };
      b: { voice: { name: string } | null; pitch: number };
    };
    // Máy có cả giọng nam (InJoon) và nữ (SunHi): A nam, B nữ, cao độ tự nhiên.
    voices = [voice("Microsoft SunHi Online (Natural) - Korean"), voice("Microsoft InJoon Online (Natural) - Korean")];
    let got = pick();
    expect(got.a.voice?.name).toContain("InJoon");
    expect(got.b.voice?.name).toContain("SunHi");
    expect(got.a.pitch).toBe(1.0);
    expect(got.b.pitch).toBe(1.0);
    // Chỉ một giọng nữ (iPhone phổ biến): cùng giọng, A thấp rõ, B cao rõ.
    voices = [voice("Yuna")];
    got = pick();
    expect(got.a.voice?.name).toBe("Yuna");
    expect(got.b.voice?.name).toBe("Yuna");
    expect(got.a.pitch).toBeLessThanOrEqual(0.8);
    expect(got.b.pitch).toBeGreaterThanOrEqual(1.25);
    // Giọng nữ + giọng không rõ giới tính: A lấy giọng còn lại hạ cao độ.
    voices = [voice("Yuna"), voice("Google 한국의")];
    got = pick();
    expect(got.a.voice?.name).toBe("Google 한국의");
    expect(got.b.voice?.name).toBe("Yuna");
    expect(got.a.pitch).toBeLessThan(got.b.pitch);
    // Mẹo làm bài không hứa giới tính tuyệt đối nữa.
    const tip = loadExamType("nghe-tra-loi-cau-hoi").tip.join(" ");
    expect(tip).not.toContain("là nam, giọng cao (người B) là nữ");
    expect(tip).toContain("cao độ");
  });

  it("trả lời xong thì dừng âm thanh đang phát", () => {
    const start = html.indexOf("function renderExamQuestion");
    const end = html.indexOf("function renderExamResult", start);
    const body = html.slice(start, end);
    const handler = body.indexOf("app.querySelectorAll('#examOpts .option-btn')");
    expect(handler).toBeGreaterThanOrEqual(0);
    const stopAt = body.indexOf("stopExamSpeech()", handler);
    const pickedAt = body.indexOf("s.picked = Number(btn.dataset.i)", handler);
    expect(stopAt).toBeGreaterThan(handler);
    expect(stopAt).toBeLessThan(pickedAt);
  });

  it("tô màu vocab khớp dạng -하다 đã chia và bất quy tắc ㅂ", () => {
    const sandbox = vm.createContext({});
    vm.runInContext(extractConst("EXAM_PARTICLES", "];"), sandbox);
    vm.runInContext(extractConst("EXAM_IRREGULAR_FORMS", "};"), sandbox);
    vm.runInContext(extractFn("escHtml"), sandbox);
    vm.runInContext(extractFn("highlightExamVocab"), sandbox);
    const hl = sandbox["highlightExamVocab"] as (
      text: string,
      vocab: { kr: string; vi: string; roman: string }[],
    ) => string;
    const w = (kr: string) => ({ kr, vi: "x", roman: "x" });
    expect(hl("어제 공부했어요.", [w("공부하다")])).toContain(">공부</span>했어요");
    expect(hl("자료를 준비했습니다.", [w("준비하다")])).toContain(">준비</span>했습니다");
    expect(hl("오늘은 추워요.", [w("춥다")])).toContain(">추워</span>요");
    expect(hl("따뜻한 커피", [w("따뜻하다")])).toContain(">따뜻</span>한");
  });

  it("dịch đáp án đầy đủ ở Điền từ, Chủ đề, Đọc hiểu; Ngữ pháp có mục điểm ngữ pháp", () => {
    for (const id of ["dien-cho-trong", "chon-chu-de", "doc-hieu-doan-van"]) {
      loadExamType(id).questions.forEach((q, i) => {
        q.optionsVi?.forEach((vi, k) => {
          expect(vi.trim(), `${id} câu ${i + 1} đáp án ${k + 1} có dịch`).toBeTruthy();
        });
      });
    }
    const grammar = loadExamType("chon-ngu-phap-dung").questions;
    expect(grammar[9]!.vocab!.at(-1)!.kr).toBe("-지만");
    expect(grammar[14]!.vocab!.at(-1)!.kr).toBe("-(으)ㄹ 수 있다");
    expect(grammar[34]!.vocab!.at(-1)!.kr).toBe("-기 전에");
    expect(new Set(grammar.map((q) => q.vocab!.at(-1)!.kr)).size).toBeGreaterThan(20);
  });

  it("nội dung đã sửa: câu sai ngữ pháp, 자릿값, 낮 12시, kịch bản, mẹo, nhãn khoảng câu", () => {
    expect(loadExamType("dien-cho-trong").questions[46]!.q).toContain("여행을 가려고");
    const ds = loadExamType("dung-sai-noi-dung").questions;
    expect(ds[15]!.q).toContain("도착: 낮 12시");
    expect(ds[15]!.options[3]).toContain("낮 12시에");
    expect(ds[49]!.options[3]).toContain("텐트 자리 값이");
    expect(loadExamType("xac-dinh-dia-diem").questions[38]!.script![1]!.t).toBe("어디에서 수리해요?");
    expect(loadExamType("chon-ngu-phap-dung").questions[18]!.explain).toContain("chưa đủ kính ngữ");
    expect(loadExamType("chon-cau-tra-loi").tip.join(" ")).not.toContain("Câu hỏi có 네/아니요 thì");
    expect(loadExamType("doc-hieu-doan-van").tip.join(" ")).toContain("이 글을 쓴 목적은 무엇입니까?");
    for (const id of LISTENING) {
      expect(loadExamType(id).range.toLowerCase(), `${id} range`).toContain("luyện theo dạng");
    }
    expect(loadExamType("dien-cho-trong").range).toContain("luyện theo dạng");
    expect(loadExamType("chon-ngu-phap-dung").range).toContain("luyện theo dạng");
  });
});
