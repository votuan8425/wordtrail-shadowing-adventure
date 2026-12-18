import type { ShadowingLesson } from "@/data/shadowing-lessons";
import { getLessonGuide } from "@/data/shadowing-lesson-guides";
import { SHADOWING_TOPICS, splitTitle } from "@/lib/shadowing";

/**
 * "Học kiến thức" view for one lesson: the lesson's key sentences with
 * vocabulary, the main verb and usage notes. Shown instead of the audio /
 * video player when the user picks the 📖 mode; it never plays audio.
 */
export function LessonGuideView({ lesson }: { lesson: ShadowingLesson }) {
  const guide = getLessonGuide(lesson.id);
  const title = splitTitle(lesson.title);
  const topic = SHADOWING_TOPICS.find((t) => t.id === lesson.topic);

  return (
    <div>
      <h1 className="text-xl font-extrabold tracking-tight">
        <span aria-hidden>{title.icon} </span>
        {title.name}
        {title.kr && (
          <span className="mt-0.5 block text-base font-bold text-muted-foreground" lang="ko">
            {title.kr}
          </span>
        )}
      </h1>
      {topic && (
        <p className="mt-1 text-sm text-muted-foreground">
          {topic.icon} Chủ đề: {topic.label}
        </p>
      )}

      <h2 className="mt-5 text-base font-extrabold">📖 Câu thường dùng trong bài</h2>

      {!guide || guide.sentences.length === 0 ? (
        <p className="mt-3 rounded-[1.25rem] border border-border bg-card p-4 text-sm leading-relaxed text-muted-foreground shadow-soft">
          📖 Bài này chưa có phần học kiến thức. Nội dung đang được soạn, quay lại sau nhé.
        </p>
      ) : (
        <ol className="mt-3 space-y-3">
          {guide.sentences.map((s, i) => (
            <li key={i} className="rounded-[1.25rem] border border-border bg-card p-4 shadow-soft">
              <p className="text-lg font-bold leading-relaxed" lang="ko">
                {s.kr}
              </p>
              <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{s.vi}</p>

              {s.vocab.length > 0 && (
                <div className="mt-2">
                  <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                    Từ vựng mới
                  </p>
                  <ul className="mt-1 space-y-0.5">
                    {s.vocab.map((v, vi) => (
                      <li key={vi} className="text-sm">
                        <span className="font-bold" lang="ko">
                          {v.word}
                        </span>{" "}
                        — {v.meaning}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {s.verb && (
                <p className="mt-2 text-sm">
                  <span className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                    Động từ chính:{" "}
                  </span>
                  <span className="font-bold" lang="ko">
                    {s.verb.form}
                  </span>{" "}
                  — {s.verb.meaning}
                </p>
              )}

              <p className="mt-2 text-sm">
                <span className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                  Cách dùng:{" "}
                </span>
                {s.usage}
              </p>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
