import {
  BookOpen,
  Clock3,
  Lightbulb,
  MessageSquareQuote,
  NotebookText,
  Volume2,
} from "lucide-react";

import { speak } from "@/lib/speak";

import type { ShadowingLesson } from "@/data/shadowing-lessons";
import { KR_GUIDE_FORM_MAP } from "@/data/kr-guide-form-map";
import { getLessonGuide } from "@/data/shadowing-lesson-guides";
import { formatTime, lessonDuration, SHADOWING_TOPICS, splitTitle } from "@/lib/shadowing";

/**
 * "Học kiến thức" view for one lesson: the lesson's key sentences with
 * vocabulary, the main verb and usage notes. Shown instead of the audio /
 * video player when the user picks the 📖 mode; it never plays audio.
 * Đợt 4: same content, restructured cards matching the shadowing design.
 */
export function LessonGuideView({ lesson }: { lesson: ShadowingLesson }) {
  const guide = getLessonGuide(lesson.id);
  const title = splitTitle(lesson.title);
  const topic = SHADOWING_TOPICS.find((t) => t.id === lesson.topic);

  return (
    <div>
      <div className="flex items-start gap-3 rounded-[1.75rem] border border-border bg-card p-4 shadow-soft">
        <span
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-2xl"
          aria-hidden
        >
          {title.icon}
        </span>
        <div className="min-w-0 flex-1">
          <h1 className="break-words text-lg font-extrabold leading-snug">{title.name}</h1>
          {title.kr && (
            <p className="mt-0.5 break-words text-sm font-bold text-muted-foreground" lang="ko">
              {title.kr}
            </p>
          )}
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            {topic && (
              <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0.5 text-xs font-semibold text-secondary-foreground">
                {topic.label}
              </span>
            )}
            <span className="inline-flex items-center gap-1 text-xs font-semibold tabular-nums text-muted-foreground">
              <Clock3 className="size-3" strokeWidth={1.8} />
              {formatTime(lessonDuration(lesson))} · {lesson.lines.length} câu
            </span>
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-2.5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-soft">
          <BookOpen className="size-4.5" strokeWidth={1.8} />
        </span>
        <div className="min-w-0">
          <h2 className="text-base font-extrabold leading-tight">Câu thường dùng trong bài</h2>
          {guide && guide.sentences.length > 0 && (
            <p className="text-xs tabular-nums text-muted-foreground">
              {guide.sentences.length} câu · từ vựng, động từ chính và cách dùng
            </p>
          )}
        </div>
      </div>

      {!guide || guide.sentences.length === 0 ? (
        <p className="mt-3.5 rounded-[1.75rem] border border-border bg-card p-5 text-sm leading-relaxed text-muted-foreground shadow-soft">
          Bài này chưa có phần học kiến thức. Nội dung đang được soạn, quay lại sau nhé.
        </p>
      ) : (
        <ol className="mt-3.5 space-y-3.5">
          {guide.sentences.map((s, i) => (
            <li
              key={i}
              className="overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-soft"
            >
              <div className="flex items-start gap-3 p-4 pb-3">
                <span
                  className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-extrabold tabular-nums text-primary-foreground"
                  aria-hidden
                >
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="break-words text-lg font-bold leading-relaxed" lang="ko">
                    {s.kr}
                  </p>
                  <p className="mt-0.5 break-words text-sm leading-relaxed text-muted-foreground">
                    {s.vi}
                  </p>
                </div>
              </div>

              {(s.vocab.length > 0 || s.verb || s.usage) && (
                <div className="space-y-3 border-t border-border bg-secondary/40 px-4 py-3.5">
                  {s.vocab.length > 0 && (
                    <div>
                      <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-muted-foreground">
                        <NotebookText className="size-3.5" strokeWidth={1.8} /> Từ vựng mới
                      </p>
                      <ul className="mt-2 flex flex-wrap gap-1.5">
                        {s.vocab.map((v, vi) => (
                          <li
                            key={vi}
                            className="rounded-full border border-border bg-card px-2.5 py-1 text-[13px] shadow-soft"
                          >
                            <span className="font-bold" lang="ko">
                              {KR_GUIDE_FORM_MAP[v.word] ?? v.word}
                            </span>{" "}
                            <span className="text-muted-foreground">— {v.meaning}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {s.verb && (
                    <p className="flex items-start gap-1.5 text-sm leading-relaxed">
                      <MessageSquareQuote
                        className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                        strokeWidth={1.8}
                      />
                      <span className="min-w-0">
                        <span className="text-xs font-extrabold uppercase tracking-wide text-muted-foreground">
                          Động từ/tính từ chính:{" "}
                        </span>
                        <span className="font-bold" lang="ko">
                          {s.verb.form}
                        </span>{" "}
                        — {s.verb.meaning}
                      </span>
                    </p>
                  )}

                  {s.usage && (
                    <p className="flex items-start gap-1.5 text-sm leading-relaxed">
                      <Lightbulb
                        className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                        strokeWidth={1.8}
                      />
                      <span className="min-w-0">
                        <span className="text-xs font-extrabold uppercase tracking-wide text-muted-foreground">
                          Cách dùng:{" "}
                        </span>
                        {s.usage}
                      </span>
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => speak(s.kr)}
                    aria-label={`Nghe phát âm: ${s.kr}`}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-bold shadow-soft transition-transform duration-200 active:scale-95 motion-reduce:transition-none"
                  >
                    <Volume2 className="size-4" strokeWidth={1.8} aria-hidden />
                    Nghe câu này
                  </button>
                </div>
              )}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
