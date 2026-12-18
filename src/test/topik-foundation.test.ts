import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import vm from "node:vm";
import { describe, expect, it } from "vitest";

import { GRAMMAR_POINTS } from "@/data/grammar";

type FoundationExample = { kr: string; ro: string; vi: string };
type FoundationPoint = {
  id: string;
  title: string;
  form: string;
  use: string[];
  examples: FoundationExample[];
  note?: string;
};
type FoundationGroup = {
  id: string;
  name: string;
  desc: string;
  icon: string;
  color: string;
  points: FoundationPoint[];
};
type Foundation = {
  exam: {
    totalScore: number;
    levels: { level: number; score: number }[];
    sections: {
      id: string;
      questions: number;
      minutes: number;
      score: number;
      types: string[];
    }[];
    timePlan: { title: string; points: string[] }[];
    order: string[];
    notes: string[];
  };
  grammarGroups: FoundationGroup[];
  comingSoon: { id: string; name: string }[];
};

const html = readFileSync(resolve("public/hoc-tieng-han.html"), "utf8");
const root = readFileSync(resolve("src/routes/__root.tsx"), "utf8");

function loadFoundation(): Foundation {
  const file = "kr-topik-foundation.js";
  expect(existsSync(resolve("public", file)), `thiếu file public/${file}`).toBe(true);
  const sandbox = vm.createContext({ window: {} });
  vm.runInContext(readFileSync(resolve("public", file), "utf8"), sandbox, {
    filename: file,
  });
  const globals = sandbox["window"] as { KR_TOPIK_FOUNDATION?: Foundation };
  expect(globals.KR_TOPIK_FOUNDATION, "window.KR_TOPIK_FOUNDATION không tồn tại").toBeTruthy();
  return globals.KR_TOPIK_FOUNDATION as Foundation;
}

const F = loadFoundation();
const allPoints = F.grammarGroups.flatMap((g) => g.points);

describe("Kiến thức nền tảng TOPIK I — cấu trúc đề", () => {
  it("Nghe 30 câu/40 phút, Đọc 40 câu/60 phút, thang 200, mốc 80/140", () => {
    const listen = F.exam.sections.find((s) => s.id === "listen");
    const read = F.exam.sections.find((s) => s.id === "read");
    expect(listen).toMatchObject({ questions: 30, minutes: 40, score: 100 });
    expect(read).toMatchObject({ questions: 40, minutes: 60, score: 100 });
    expect(F.exam.totalScore).toBe(200);
    expect(F.exam.levels).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ level: 1, score: 80 }),
        expect.objectContaining({ level: 2, score: 140 }),
      ]),
    );
    for (const sec of F.exam.sections) expect(sec.types.length).toBeGreaterThanOrEqual(4);
    expect(F.exam.timePlan.length).toBeGreaterThanOrEqual(2);
    expect(F.exam.order.length).toBeGreaterThanOrEqual(2);
    expect(F.exam.notes.length).toBeGreaterThanOrEqual(2);
  });
});

describe("Kiến thức nền tảng TOPIK I — ngữ pháp cốt lõi", () => {
  it("đủ nhóm chức năng và điểm ngữ pháp cấp 1–2, không trùng id", () => {
    expect(F.grammarGroups.length).toBeGreaterThanOrEqual(8);
    expect(allPoints.length).toBeGreaterThanOrEqual(50);
    expect(new Set(allPoints.map((p) => p.id)).size).toBe(allPoints.length);
    expect(new Set(F.grammarGroups.map((g) => g.id)).size).toBe(F.grammarGroups.length);
    // Phạm vi tối thiểu của đợt 1 phải có mặt.
    const ids = new Set(allPoints.map((p) => p.id));
    for (const id of [
      "eun-neun", "i-ga", "eul-reul", "e", "eseo", "ege", "ui", "and-with",
      "present", "past", "future", "an", "ji-ana", "mot", "su-itda",
      "go-sipda", "euryeogo-hada", "boda-deo", "aseo", "eunikka", "eumyeon",
      "go", "jiman", "modifier", "honorific", "euseyo", "question",
    ]) {
      expect(ids.has(id), `thiếu điểm ngữ pháp ${id}`).toBe(true);
    }
  });

  it("mọi điểm có cấu trúc, cách dùng, lưu ý và ≥2 ví dụ đủ Hàn/phiên âm/dịch", () => {
    for (const g of F.grammarGroups) {
      expect(g.name.trim(), `nhóm ${g.id} thiếu tên`).not.toBe("");
      expect(g.points.length, `nhóm ${g.id} không có điểm nào`).toBeGreaterThan(0);
      for (const p of g.points) {
        expect(p.title.trim(), `${p.id} thiếu tiêu đề`).not.toBe("");
        expect(p.form.trim(), `${p.id} thiếu cấu trúc`).not.toBe("");
        expect(p.use.length, `${p.id} thiếu cách dùng`).toBeGreaterThan(0);
        expect((p.note ?? "").trim(), `${p.id} thiếu lưu ý dễ nhầm`).not.toBe("");
        expect(p.examples.length, `${p.id} cần ít nhất 2 ví dụ`).toBeGreaterThanOrEqual(2);
        for (const e of p.examples) {
          expect(e.kr, `${p.id}: ví dụ thiếu tiếng Hàn`).toMatch(/[가-힣]/);
          expect(e.ro.trim(), `${p.id}: ví dụ thiếu phiên âm`).not.toBe("");
          expect(e.ro, `${p.id}: phiên âm không được chứa Hangul`).not.toMatch(/[가-힣]/);
          expect(e.vi.trim(), `${p.id}: ví dụ thiếu dịch Việt`).not.toBe("");
        }
      }
    }
    const exampleCount = allPoints.reduce((n, p) => n + p.examples.length, 0);
    expect(exampleCount).toBeGreaterThanOrEqual(100);
  });

  it("8 điểm ngữ pháp cơ bản hiện có được tái dùng đồng nhất, không mâu thuẫn", () => {
    const byId = new Map(allPoints.map((p) => [p.id, p]));
    for (const base of GRAMMAR_POINTS) {
      const point = byId.get(base.id);
      expect(point, `thiếu điểm tái dùng ${base.id}`).toBeTruthy();
      // Ví dụ gốc phải xuất hiện nguyên văn (Hàn + phiên âm + dịch).
      for (const ex of base.examples) {
        expect(
          point?.examples.some((e) => e.kr === ex.kr && e.ro === ex.ro && e.vi === ex.vi),
          `${base.id}: ví dụ gốc “${ex.kr}” bị thay đổi`,
        ).toBe(true);
      }
    }
  });

  it("3 phần đợt 2 ở trạng thái Sắp có", () => {
    expect(F.comingSoon.map((s) => s.id)).toEqual(["tu-vung", "mau-cau", "chien-luoc"]);
  });
});

describe("Kiến thức nền tảng TOPIK I — gắn vào màn Luyện đề", () => {
  it("nạp file dữ liệu và tăng phiên bản iframe để tránh cache cũ", () => {
    expect(html).toContain("/kr-topik-foundation.js?v=1");
    const version = Number(root.match(/hoc-tieng-han\.html\?v=(\d+)/)?.[1] ?? 0);
    expect(version).toBeGreaterThanOrEqual(38);
  });

  it("có lối vào, mục lục, màn cấu trúc đề và màn ngữ pháp có tìm/lọc/nghe", () => {
    expect(html).toContain('id="foundationEntry"');
    expect(html).toContain("Kiến thức nền tảng");
    expect(html).toContain("renderFoundationMenu");
    expect(html).toContain("renderFoundationExam");
    expect(html).toContain("renderFoundationGrammar");
    expect(html).toContain("Sắp có");
    expect(html).toContain('id="fdnSearch"');
    expect(html).toContain("data-fdn-group");
    expect(html).toContain("data-fdn-speak");
    // Nghe ví dụ dùng chung cơ chế speechSynthesis hiện có + cảnh báo thiếu giọng Hàn.
    expect(html).toContain("speak(b.dataset.fdnSpeak)");
    expect(html).toContain("hookExamVoicesChanged()");
    expect(html).toContain('id="examVoiceWarn"');
  });
});
