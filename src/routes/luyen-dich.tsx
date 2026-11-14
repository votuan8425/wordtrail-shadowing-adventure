import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";

import { readLearned, wordsThisWeek, type LearnedMap } from "@/lib/learned-words";
import { speak } from "@/lib/speak";

export const Route = createFileRoute("/luyen-dich")({
  head: () => ({
    meta: [
      { title: "Luyện dịch đoạn văn tiếng Hàn" },
      {
        name: "description",
        content: "Luyện dịch đoạn văn tiếng Hàn do AI tạo từ các từ bạn đã học trong tuần.",
      },
      { property: "og:title", content: "Luyện dịch đoạn văn tiếng Hàn" },
      {
        property: "og:description",
        content: "Đoạn văn 7 câu từ từ vựng tuần này, có đáp án và nút nghe.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: TranslatePage,
});

const MIN_WORDS = 15;
const STORAGE_KEY = "kr_translations";

type Sentence = { vi: string; kr: string; note?: string };
type Passage = {
  id: string;
  createdAt: string;
  title: string;
  sentences: Sentence[];
  words: string[];
  answers: string[];
  attempts: number;
};

function TranslatePage() {
  const [learned, setLearned] = useState<LearnedMap>({});
  const [passages, setPassages] = useState<Passage[]>([]);
  const [current, setCurrent] = useState<Passage | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setLearned(readLearned());
    try {
      setPassages(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));
    } catch {
      /* ignore */
    }
  }, []);

  const weekWords = useMemo(() => wordsThisWeek(learned), [learned]);

  const save = (list: Passage[]) => {
    setPassages(list);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      /* ignore */
    }
  };

  const update = (p: Passage) => {
    setCurrent(p);
    save(passages.map((x) => (x.id === p.id ? p : x)));
  };

  async function generate() {
    setLoading(true);
    setError("");
    const picked = [...weekWords].sort(() => Math.random() - 0.5).slice(0, 20);
    try {
      const res = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ words: picked }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Lỗi");
      const p: Passage = {
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        title: data.title || "Đoạn văn mới",
        sentences: data.sentences,
        words: picked.map((w) => w.kr),
        answers: data.sentences.map(() => ""),
        attempts: 0,
      };
      save([p, ...passages]);
      setCurrent(p);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Lỗi");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="dark relative z-10 min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-2xl px-4 pb-16 pt-5">
        <div className="mb-5 flex items-center justify-between">
          {current ? (
            <button onClick={() => setCurrent(null)} className="text-sm font-semibold text-muted-foreground">
              ← Danh sách
            </button>
          ) : (
            <Link to="/" className="text-sm font-semibold text-muted-foreground">
              ← Về trang học
            </Link>
          )}
          <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
            {weekWords.length} từ tuần này
          </span>
        </div>

        {current ? (
          <PassageView passage={current} onChange={update} />
        ) : (
          <>
            <h1 className="text-2xl font-extrabold">✍️ Luyện dịch đoạn văn</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              AI viết một đoạn văn 7 câu từ các từ bạn đã học trong 7 ngày qua. Bạn dịch sang tiếng Hàn rồi
              xem đáp án.
            </p>
            {weekWords.length < MIN_WORDS ? (
              <div className="mt-5 rounded-2xl border border-border bg-card p-5">
                <p className="font-bold">Bạn cần học thêm {MIN_WORDS - weekWords.length} từ nữa</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Cần ít nhất {MIN_WORDS} từ đã học trong tuần để tạo bài luyện dịch.
                </p>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full bg-primary"
                    style={{ width: `${(weekWords.length / MIN_WORDS) * 100}%` }}
                  />
                </div>
                <Link
                  to="/"
                  className="mt-4 inline-block rounded-xl bg-primary px-4 py-2 text-sm font-bold text-primary-foreground"
                >
                  Học thêm từ
                </Link>
              </div>
            ) : (
              <button
                onClick={generate}
                disabled={loading}
                className="mt-5 w-full rounded-2xl bg-primary px-4 py-4 text-base font-bold text-primary-foreground disabled:opacity-60"
              >
                {loading ? "AI đang viết đoạn văn…" : "✨ Tạo đoạn văn mới"}
              </button>
            )}
            {error && <p className="mt-3 text-sm font-semibold text-destructive">{error}</p>}

            <h2 className="mt-8 text-lg font-bold">Đoạn văn đã luyện ({passages.length})</h2>
            {passages.length === 0 && (
              <p className="mt-2 text-sm text-muted-foreground">Chưa có đoạn văn nào.</p>
            )}
            <div className="mt-3 space-y-3">
              {passages.map((p) => (
                <div key={p.id} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4">
                  <button className="min-w-0 flex-1 text-left" onClick={() => setCurrent(p)}>
                    <p className="truncate font-bold">{p.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(p.createdAt).toLocaleDateString("vi-VN")} · {p.sentences.length} câu · đã làm{" "}
                      {p.attempts ?? 0} lần
                    </p>
                  </button>
                  <button
                    aria-label="Xoá"
                    className="text-sm text-muted-foreground"
                    onClick={() => confirm("Xoá đoạn văn này?") && save(passages.filter((x) => x.id !== p.id))}
                  >
                    🗑
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function PassageView({ passage, onChange }: { passage: Passage; onChange: (p: Passage) => void }) {
  const [shown, setShown] = useState<boolean[]>(() => passage.sentences.map(() => false));
  const answers = passage.answers ?? passage.sentences.map(() => "");

  const setAnswer = (i: number, value: string) => {
    const next = [...answers];
    next[i] = value;
    onChange({ ...passage, answers: next });
  };

  return (
    <div>
      <h1 className="text-xl font-extrabold">{passage.title}</h1>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {passage.words.map((w) => (
          <span key={w} className="rounded-full bg-accent px-2 py-0.5 text-xs text-accent-foreground">
            {w}
          </span>
        ))}
      </div>
      <button
        onClick={() => speak(passage.sentences.map((s) => s.kr).join(" "))}
        className="mt-3 rounded-xl border border-border px-3 py-1.5 text-sm font-semibold"
      >
        🔊 Nghe cả đoạn
      </button>
      <ol className="mt-4 space-y-4">
        {passage.sentences.map((s, i) => (
          <li key={i} className="rounded-2xl border border-border bg-card p-4">
            <p className="text-xs font-bold text-muted-foreground">Câu {i + 1}</p>
            <p className="mt-1 font-semibold">{s.vi}</p>
            <textarea
              value={answers[i] ?? ""}
              onChange={(e) => setAnswer(i, e.target.value)}
              placeholder="Viết câu tiếng Hàn của bạn…"
              rows={2}
              lang="ko"
              className="mt-3 w-full resize-none rounded-xl border border-input bg-background p-3 text-base outline-none focus:border-primary"
            />
            <div className="mt-2 flex gap-2">
              <button
                onClick={() => setShown((prev) => prev.map((v, j) => (j === i ? !v : v)))}
                className="rounded-xl bg-primary px-3 py-1.5 text-sm font-bold text-primary-foreground"
              >
                {shown[i] ? "Ẩn đáp án" : "Xem đáp án"}
              </button>
              <button
                onClick={() => speak(s.kr)}
                className="rounded-xl border border-border px-3 py-1.5 text-sm font-semibold"
              >
                🔊 Nghe
              </button>
            </div>
            <div
              className="grid transition-all duration-300 ease-out"
              style={{ gridTemplateRows: shown[i] ? "1fr" : "0fr", opacity: shown[i] ? 1 : 0 }}
            >
              <div className="overflow-hidden">
                <div className="mt-3 rounded-xl bg-muted p-3">
                  <p className="text-lg font-bold" lang="ko">
                    {s.kr}
                  </p>
                  {s.note && <p className="mt-1 text-sm text-muted-foreground">📘 {s.note}</p>}
                </div>
              </div>
            </div>
          </li>
        ))}
      </ol>
      <button
        onClick={() => {
          onChange({
            ...passage,
            answers: passage.sentences.map(() => ""),
            attempts: (passage.attempts ?? 0) + 1,
          });
          setShown(passage.sentences.map(() => false));
        }}
        className="mt-6 w-full rounded-2xl border border-border py-3 font-bold"
      >
        🔁 Làm lại từ đầu
      </button>
    </div>
  );
}
