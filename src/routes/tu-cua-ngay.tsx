import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";

import { pickDailyWords, readLearned, todayKey, type LearnedMap } from "@/lib/learned-words";
import { speak } from "@/lib/speak";

export const Route = createFileRoute("/tu-cua-ngay")({
  head: () => ({
    meta: [
      { title: "Từ của ngày — Câu chuyện tiếng Hàn" },
      {
        name: "description",
        content:
          "Mỗi ngày 3 từ bạn đã học được AI dệt thành một câu chuyện ngắn vui, giúp nhớ từ qua bối cảnh.",
      },
      { property: "og:title", content: "Từ của ngày — Câu chuyện tiếng Hàn" },
      {
        property: "og:description",
        content: "3 từ mỗi ngày, một câu chuyện ngắn do AI viết, có nút nghe.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DailyStoryPage,
});

const STORY_KEY = "kr_daily_story";
type Story = { title: string; sentences: { kr: string; vi: string }[] };

function DailyStoryPage() {
  const [learned, setLearned] = useState<LearnedMap>({});
  const [story, setStory] = useState<Story | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const words = useMemo(() => pickDailyWords(learned), [learned]);

  useEffect(() => setLearned(readLearned()), []);

  useEffect(() => {
    if (!words.length) return;
    try {
      const saved = JSON.parse(localStorage.getItem(STORY_KEY) || "null");
      if (saved && saved.date === todayKey() && saved.words.join() === words.map((w) => w.kr).join())
        setStory(saved.story);
    } catch {
      /* ignore */
    }
  }, [words]);

  async function generate() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/story", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ words: words.map((w) => ({ kr: w.kr, vi: w.vi })) }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Lỗi");
      const next: Story = { title: data.title || "Câu chuyện hôm nay", sentences: data.sentences };
      setStory(next);
      try {
        localStorage.setItem(
          STORY_KEY,
          JSON.stringify({ date: todayKey(), words: words.map((w) => w.kr), story: next }),
        );
      } catch {
        /* ignore */
      }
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
          <Link to="/" className="text-sm font-semibold text-muted-foreground">
            ← Về trang học
          </Link>
          <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
            {new Date().toLocaleDateString("vi-VN", { weekday: "long", day: "numeric", month: "numeric" })}
          </span>
        </div>
        <h1 className="text-2xl font-extrabold">🌅 Từ của ngày</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Mỗi ngày chọn 3 từ bạn đã học, AI dệt thành một câu chuyện ngắn để bạn nhớ từ qua bối cảnh.
        </p>

        {words.length < 3 ? (
          <div className="mt-5 rounded-2xl border border-border bg-card p-5">
            <p className="font-bold">Bạn cần học ít nhất 3 từ</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Tính năng này chọn từ trong số từ bạn đã học. Học thêm vài từ rồi quay lại nhé.
            </p>
            <Link
              to="/"
              className="mt-4 inline-block rounded-xl bg-primary px-4 py-2 text-sm font-bold text-primary-foreground"
            >
              Học từ mới
            </Link>
          </div>
        ) : (
          <>
            <div className="mt-5 grid grid-cols-3 gap-2.5">
              {words.map((w) => (
                <button
                  key={w.kr}
                  onClick={() => speak(w.kr)}
                  className="rounded-2xl border border-border bg-card p-3 text-center transition-colors active:border-primary"
                >
                  <p className="text-lg font-extrabold" lang="ko">
                    {w.kr}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{w.vi}</p>
                  {w.topic && <p className="mt-1 text-[10px] text-muted-foreground">📂 {w.topic}</p>}
                </button>
              ))}
            </div>
            <p className="mt-2 text-center text-xs text-muted-foreground">Chạm vào từ để nghe phát âm</p>

            {!story && (
              <button
                onClick={generate}
                disabled={loading}
                className="mt-5 w-full rounded-2xl bg-primary px-4 py-4 text-base font-bold text-primary-foreground disabled:opacity-60"
              >
                {loading ? "AI đang viết câu chuyện…" : "✨ Tạo câu chuyện với 3 từ này"}
              </button>
            )}
            {error && <p className="mt-3 text-sm font-semibold text-destructive">{error}</p>}

            {story && (
              <div className="mt-6">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-lg font-extrabold">📖 {story.title}</h2>
                  <button
                    onClick={() => speak(story.sentences.map((s) => s.kr).join(" "))}
                    className="shrink-0 rounded-xl border border-border px-3 py-1.5 text-sm font-semibold"
                  >
                    🔊 Nghe cả truyện
                  </button>
                </div>
                <ol className="mt-3 space-y-3">
                  {story.sentences.map((s, i) => (
                    <li key={i} className="rounded-2xl border border-border bg-card p-4">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-base font-bold" lang="ko">
                          {s.kr}
                        </p>
                        <button aria-label="Nghe câu này" onClick={() => speak(s.kr)} className="shrink-0 text-lg">
                          🔊
                        </button>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">{s.vi}</p>
                    </li>
                  ))}
                </ol>
                <button
                  onClick={generate}
                  disabled={loading}
                  className="mt-4 w-full rounded-2xl border border-border py-3 font-bold disabled:opacity-60"
                >
                  {loading ? "AI đang viết…" : "🔁 Viết câu chuyện khác"}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
