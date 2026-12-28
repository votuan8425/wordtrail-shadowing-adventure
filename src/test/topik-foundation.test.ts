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
  vocabThemes: {
    id: string; name: string; desc: string; icon: string; color: string;
    words: [string, string][];
  }[];
  phraseGroups: {
    id: string; name: string; desc: string; icon: string; color: string;
    phrases: { kr: string; ro: string; vi: string; note?: string }[];
  }[];
  strategies: {
    examId: string; recognize: string; steps: string[]; traps: string[]; time: string;
  }[];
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

  it("9 điểm ngữ pháp cơ bản hiện có được tái dùng đồng nhất, không mâu thuẫn", () => {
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

  it("không còn phần nào ở trạng thái Sắp có", () => {
    expect((F as unknown as Record<string, unknown>)["comingSoon"]).toBeUndefined();
    expect(html).not.toContain("Sắp có");
    expect(html).not.toContain("data-fdn-soon");
  });
});

describe("Kiến thức nền tảng TOPIK I — gắn vào màn Luyện đề", () => {
  it("nạp file dữ liệu và tăng phiên bản iframe để tránh cache cũ", () => {
    expect(html).toContain("/kr-topik-foundation.js?v=4");
    const version = Number(root.match(/hoc-tieng-han\.html\?v=(\d+)/)?.[1] ?? 0);
    expect(version).toBeGreaterThanOrEqual(42);
  });

  it("có lối vào, mục lục, màn cấu trúc đề và màn ngữ pháp có tìm/lọc/nghe", () => {
    expect(html).toContain('id="foundationEntry"');
    expect(html).toContain("Kiến thức nền tảng");
    expect(html).toContain("renderFoundationMenu");
    expect(html).toContain("renderFoundationExam");
    expect(html).toContain("renderFoundationGrammar");
    expect(html).toContain("renderFoundationVocab");
    expect(html).toContain("renderFoundationPhrases");
    expect(html).toContain("renderFoundationStrategy");
    for (const id of ["fdnGoExam", "fdnGoGrammar", "fdnGoVocab", "fdnGoPhrases", "fdnGoStrategy"]) {
      expect(html, `mục lục thiếu nút ${id}`).toContain(`id="${id}"`);
    }
    expect(html).toContain('id="fdnSearch"');
    expect(html).toContain("data-fdn-group");
    expect(html).toContain("data-fdn-speak");
    // Nghe ví dụ dùng chung cơ chế speechSynthesis hiện có + cảnh báo thiếu giọng Hàn.
    expect(html).toContain("speak(b.dataset.fdnSpeak)");
    expect(html).toContain("hookExamVoicesChanged()");
    expect(html).toContain('id="examVoiceWarn"');
  });
});

// ===== Đợt 2: Từ vựng nền tảng / Mẫu câu giao tiếp / Chiến lược từng dạng =====
type KhoWord = { kr: string; roman: string; vi: string };
type KhoTopic = { id: string; name: string; words?: KhoWord[] };

// Dựng lại kho từ vựng đúng như hoc-tieng-han.html: TOPICS inline + tính từ
// + TOPIK I cấp 2 + 500 + 220 từ nạp thêm vào từng topic.
function loadVocabKho(): KhoTopic[] {
  const topicsSource = /const TOPICS = (\[[\s\S]*?\n\]);/.exec(html)?.[1];
  if (!topicsSource) throw new Error("Không đọc được danh sách chủ đề");
  const topics = vm.runInNewContext(`(${topicsSource})`) as KhoTopic[];
  const sandbox = vm.createContext({ window: {} });
  for (const file of ["kr-adjectives.js", "kr-topik-2.js", "kr-topik-500.js", "kr-topik-220.js", "kr-foundation-words.js", "kr-gloss-words.js", "kr-topik1-extra.js"]) {
    vm.runInContext(readFileSync(resolve("public", file), "utf8"), sandbox, { filename: file });
  }
  const g = sandbox["window"] as {
    KR_ADJ_TOPICS: KhoTopic[];
    KR_TOPIK_I_2_WORDS: KhoWord[];
    KR_TOPIK_500: Record<string, KhoWord[]>;
    KR_TOPIK_220: Record<string, KhoWord[]>;
    KR_FOUNDATION_WORDS: Record<string, KhoWord[]>;
    KR_GLOSS_WORDS: Record<string, KhoWord[]>;
    KR_TOPIK1_EXTRA: [string, string][];
  };
  topics.push(...g.KR_ADJ_TOPICS);
  topics.find((t) => t.id === "topik1")?.words?.push(...g.KR_TOPIK_I_2_WORDS);
  for (const extra of [g.KR_TOPIK_500, g.KR_TOPIK_220, g.KR_FOUNDATION_WORDS, g.KR_GLOSS_WORDS]) {
    for (const [topicId, words] of Object.entries(extra)) {
      topics.find((t) => t.id === topicId)?.words?.push(...words);
    }
  }
  // Tham chiếu bổ sung TOPIK I: đẩy chính object từ gốc vào topik1.
  const topik1 = topics.find((t) => t.id === "topik1");
  for (const [topicId, kr] of g.KR_TOPIK1_EXTRA) {
    const word = topics.find((t) => t.id === topicId)?.words?.find((w) => w.kr === kr);
    if (word && topik1?.words) topik1.words.push(word);
  }
  return topics;
}

const kho = loadVocabKho();
const khoByTopic = new Map(
  kho.map((t) => [t.id, new Map((t.words ?? []).map((w) => [w.kr, w]))]),
);

describe("Kiến thức nền tảng TOPIK I — từ vựng nền tảng (đợt 2)", () => {
  it("kho từ vựng: 2.764 mục gốc + 1.012 tham chiếu bổ sung TOPIK I / 25 topic", () => {
    expect(kho).toHaveLength(25);
    expect(kho.reduce((n, t) => n + (t.words ?? []).length, 0)).toBe(3776);
    expect(kho.find((t) => t.id === "topik1")?.words).toHaveLength(1518);
  });

  it("đủ chủ đề hay ra đề, mỗi chủ đề có đủ từ chọn lọc, không trùng trong chủ đề", () => {
    const ids = F.vocabThemes.map((t) => t.id);
    for (const id of [
      "thoi-gian", "dia-diem", "mua-sam-gia-ca", "an-uong", "giao-thong",
      "truong-hoc", "cong-viec", "suc-khoe", "thoi-tiet", "cam-xuc", "gia-dinh",
    ]) {
      expect(ids, `thiếu chủ đề từ vựng ${id}`).toContain(id);
    }
    expect(new Set(ids).size).toBe(ids.length);
    const refs = F.vocabThemes.flatMap((t) => t.words);
    expect(refs.length).toBeGreaterThanOrEqual(300);
    expect(new Set(refs.map((r) => r[1])).size).toBeGreaterThanOrEqual(300);
    for (const theme of F.vocabThemes) {
      expect(theme.name.trim(), `${theme.id} thiếu tên`).not.toBe("");
      expect(theme.words.length, `${theme.id} quá ít từ`).toBeGreaterThanOrEqual(20);
      expect(new Set(theme.words.map((r) => r[1])).size, `${theme.id} trùng từ`).toBe(
        theme.words.length,
      );
    }
  });

  it("mọi tham chiếu [topic, kr] tồn tại thật trong kho và có phiên âm + nghĩa", () => {
    for (const theme of F.vocabThemes) {
      for (const [topicId, kr] of theme.words) {
        const word = khoByTopic.get(topicId)?.get(kr);
        expect(word, `${theme.id}: ${topicId}:${kr} không có trong kho`).toBeTruthy();
        expect(word?.roman.trim(), `${topicId}:${kr} thiếu phiên âm`).toBeTruthy();
        expect(word?.vi.trim(), `${topicId}:${kr} thiếu nghĩa`).toBeTruthy();
      }
    }
  });

  it("UI hiển thị từ kho, có tìm/lọc/nghe và + Đã học dùng chung kr_learned, không ghi trùng", () => {
    expect(html).toContain('id="fdnVocabSearch"');
    expect(html).toContain("data-fdn-vocab-theme");
    expect(html).toContain("data-fdn-add-kr");
    expect(html).toContain("addFoundationWordToLearned");
    // Ghi theo định danh từ và đồng bộ xuyên topic (TOPIK I + topic gốc);
    // đồng âm khác nghĩa là định danh khác nhau nên học riêng.
    expect(html).toContain("if(!topicId || !kr || foundationWordIsLearned(topicId, kr)) return false;");
    expect(html).toContain("setLearnedEntry(item ? wordIdentity(item.word) : identityOf(topicId, kr),");
    expect(html).toContain("✓ Đã học");
  });
});

describe("Kiến thức nền tảng TOPIK I — mẫu câu giao tiếp (đợt 2)", () => {
  it("đủ tình huống hội thoại Nghe cấp 1–2, mỗi tình huống đủ mẫu", () => {
    const ids = F.phraseGroups.map((g) => g.id);
    for (const id of [
      "chao-hoi", "gioi-thieu", "hoi-duong", "mua-hang", "goi-mon",
      "dat-hen", "dien-thoai", "hoi-thoi-gian", "truong-hoc", "suc-khoe",
    ]) {
      expect(ids, `thiếu tình huống ${id}`).toContain(id);
    }
    expect(new Set(ids).size).toBe(ids.length);
    const total = F.phraseGroups.reduce((n, g) => n + g.phrases.length, 0);
    expect(total).toBeGreaterThanOrEqual(60);
    for (const g of F.phraseGroups) {
      expect(g.phrases.length, `${g.id} quá ít mẫu câu`).toBeGreaterThanOrEqual(6);
    }
  });

  it("mọi mẫu câu đủ Hàn + phiên âm (không Hangul) + dịch Việt, không trùng câu", () => {
    const seen = new Set<string>();
    for (const g of F.phraseGroups) {
      for (const p of g.phrases) {
        expect(p.kr, `${g.id}: mẫu thiếu tiếng Hàn`).toMatch(/[가-힣]/);
        expect(p.ro.trim(), `${g.id}: ${p.kr} thiếu phiên âm`).not.toBe("");
        expect(p.ro, `${g.id}: phiên âm chứa Hangul`).not.toMatch(/[가-힣]/);
        expect(p.vi.trim(), `${g.id}: ${p.kr} thiếu dịch Việt`).not.toBe("");
        expect(seen.has(p.kr), `mẫu câu trùng: ${p.kr}`).toBe(false);
        seen.add(p.kr);
      }
    }
  });

  it("UI mẫu câu có tìm/lọc và nút nghe dùng chung speak() ko-KR", () => {
    expect(html).toContain('id="fdnPhraseSearch"');
    expect(html).toContain("data-fdn-phrase-group");
    expect(html).toContain("foundationPhraseListHTML");
    // Nút nghe mẫu câu/từ vựng dùng chung data-fdn-speak -> speak() như ví dụ ngữ pháp.
    expect(html).toContain("speak(b.dataset.fdnSpeak)");
  });
});

const EXAM_IDS_12 = [
  "chon-cau-tra-loi", "nghe-hoi-thoai-ngan", "chon-hinh-anh", "xac-dinh-dia-diem",
  "nghe-tra-loi-cau-hoi", "dien-cho-trong", "chon-ngu-phap-dung", "chon-chu-de",
  "dung-sai-noi-dung", "y-chinh", "sap-xep-thu-tu", "doc-hieu-doan-van",
];

function loadExamTips(): Map<string, { name: string; range: string; desc: string; tip: string[]; questions: unknown[] }> {
  const out = new Map();
  for (const id of EXAM_IDS_12) {
    const file = `kr-topik-exam-${id}.js`;
    const sandbox = vm.createContext({ window: {} });
    vm.runInContext(readFileSync(resolve("public", file), "utf8"), sandbox, { filename: file });
    const type = (sandbox["window"] as { KR_TOPIK_EXAM?: Record<string, never> })
      .KR_TOPIK_EXAM?.[id];
    expect(type, `thiếu dữ liệu dạng ${id}`).toBeTruthy();
    out.set(id, type);
  }
  return out;
}

describe("Kiến thức nền tảng TOPIK I — chiến lược từng dạng (đợt 2)", () => {
  it("đủ đúng 12 dạng Nghe + Đọc, không thừa/thiếu/trùng", () => {
    expect(F.strategies.map((s) => s.examId).sort()).toEqual([...EXAM_IDS_12].sort());
  });

  it("mỗi dạng có nhận diện, trình tự, bẫy và phân bổ thời gian", () => {
    for (const s of F.strategies) {
      expect(s.recognize.trim(), `${s.examId} thiếu nhận diện`).not.toBe("");
      expect(s.steps.length, `${s.examId} thiếu trình tự làm`).toBeGreaterThanOrEqual(3);
      expect(s.traps.length, `${s.examId} thiếu bẫy thường gặp`).toBeGreaterThanOrEqual(2);
      expect(s.time.trim(), `${s.examId} thiếu phân bổ thời gian`).not.toBe("");
      for (const line of [...s.steps, ...s.traps]) expect(line.trim()).not.toBe("");
    }
  });

  it("chiến lược không chép lại mẹo gốc: tên/mô tả/mẹo hiển thị đọc từ dữ liệu 12 dạng", () => {
    const exam = loadExamTips();
    let totalQuestions = 0;
    for (const s of F.strategies) {
      const type = exam.get(s.examId);
      expect(type?.tip.length, `${s.examId} thiếu Mẹo làm nhanh gốc`).toBeGreaterThanOrEqual(3);
      totalQuestions += type?.questions.length ?? 0;
      // Nội dung bổ sung không được sao chép nguyên văn mẹo gốc (tránh hai nguồn lệch nhau).
      for (const tip of type?.tip ?? []) {
        expect(s.steps, `${s.examId} chép nguyên văn mẹo gốc`).not.toContain(tip);
        expect(s.traps, `${s.examId} chép nguyên văn mẹo gốc`).not.toContain(tip);
      }
    }
    expect(totalQuestions).toBe(696);
    // UI đọc tip/name/desc/range trực tiếp từ window.KR_TOPIK_EXAM.
    expect(html).toContain("examTypesByIds(EXAM_LISTEN_ORDER)");
    expect(html).toContain("examTypesByIds(EXAM_READ_ORDER)");
    expect(html).toContain("Mẹo làm nhanh của dạng này");
    expect(html).toContain("tips.map(");
  });

  it("nút Luyện dạng này ngay nhảy đúng dạng, không phá state đã học", () => {
    expect(html).toContain("data-fdn-practice");
    expect(html).toContain("Luyện dạng này ngay");
    expect(html).toContain("examTypeId = b.dataset.fdnPractice;");
    expect(html).toContain("foundationView = null;");
    expect(html).toContain("data-fdn-strat-sec");
  });
});

describe("Hồi quy kiểm toán ngữ pháp/nền tảng 2026-12-18", () => {
  const byId = new Map(allPoints.map((p) => [p.id, p]));
  const text = JSON.stringify(F);

  it("63 điểm duy nhất: 보다 chỉ dạy một lần, có điểm số đếm–đơn vị", () => {
    expect(allPoints).toHaveLength(63);
    expect(allPoints.filter((p) => p.title.includes("So sánh hơn"))).toHaveLength(1);
    expect(byId.has("boda-particle")).toBe(false);
    expect(byId.get("numbers")?.use.join(" ")).toContain("몇 + đơn vị");
    expect(html).toContain("data-fdn-numbers");
  });

  it("không còn note bịa -까지요, phiên âm sai đã sửa", () => {
    expect(text).not.toContain("까지요 ở cuối câu hỏi xác nhận");
    for (const bad of ["chuốt-xơ-yo", "i-chô-gư-rô", "cha-nyơ-nê", "đưt-nưn", "han-gu-gui", "mu-ợt"]) {
      expect(text, `còn phiên âm sai ${bad}`).not.toContain(bad);
    }
    expect(text).toContain("chuơt-xơ-yo");
    expect(text).toContain("i-chôc-gư-rô");
  });

  it("chiến lược không dạy loại đáp án đúng, không chồng phạm vi câu", () => {
    const s1 = F.strategies.find((s) => s.examId === "chon-cau-tra-loi");
    expect(s1?.traps.join(" ")).toContain("không nhất thiết mở đầu bằng 네/아니요");
    expect(F.strategies.find((s) => s.examId === "dien-cho-trong")?.recognize).toContain("chia nhau");
    expect(F.strategies.find((s) => s.examId === "sap-xep-thu-tu")?.recognize).toContain("nằm trong cụm");
    for (const id of ["chon-cau-tra-loi", "nghe-hoi-thoai-ngan", "chon-hinh-anh", "xac-dinh-dia-diem", "nghe-tra-loi-cau-hoi"]) {
      expect(F.strategies.find((s) => s.examId === id)?.recognize, `${id} thiếu phạm vi câu`).toMatch(/câu \d+–\d+/);
    }
  });

  it("từ nền tảng đủ thứ trong tuần, vị trí, 집/방 và đơn vị đếm", () => {
    const refs = new Set(F.vocabThemes.flatMap((t) => t.words.map(([topic, kr]) => `${topic}:${kr}`)));
    for (const ref of [
      "thoigian:화요일", "thoigian:수요일", "thoigian:목요일",
      "topik1:앞", "topik1:뒤", "topik1:옆", "topik1:집", "topik1:방", "topik1:문",
      "giadinh:명", "muasam:개", "giadinh:살", "thoigian:번", "thoigian:시", "thoigian:분",
    ]) {
      expect(refs.has(ref), `thiếu tham chiếu ${ref}`).toBe(true);
    }
    expect(F.vocabThemes.some((t) => t.id === "so-dem-don-vi")).toBe(true);
    // 신분증 ở chủ đề Du lịch, không còn ở Nhà ở.
    const nhaO = F.vocabThemes.find((t) => t.id === "nha-o-do-vat");
    expect(nhaO?.words.some(([, kr]) => kr === "신분증")).toBe(false);
  });

  it("UI giải thích hai hệ phiên âm và văn phong mẫu câu", () => {
    expect(html).toContain("hai cách viết");
    expect(html).toContain("roman Latin");
    expect(html).toContain("Văn phong:");
  });
});
