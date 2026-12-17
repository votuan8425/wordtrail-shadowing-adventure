import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import vm from "node:vm";
import { describe, expect, it } from "vitest";

type ExamScriptLine = {
  s: string;
  t: string;
};
type ExamQuestion = {
  // Câu Nghe có script (kịch bản ẩn, đọc bằng giọng trình duyệt); câu Đọc không có.
  script?: ExamScriptLine[];
  q: string;
  options: string[];
  answer: number;
  explain: string;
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

  for (const id of EXPECTED) {
    describe(`dạng ${id}`, () => {
      it("file dữ liệu tồn tại, nạp được và được gắn vào app", () => {
        const type = loadExamType(id);
        expect(type.id).toBe(id);
        expect(html).toMatch(new RegExp(`<script src="/kr-topik-exam-${id}\\.js\\?v=\\d+"></script>`));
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
        });
      });
    });
  }
});
