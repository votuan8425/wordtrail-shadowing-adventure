import { createFileRoute, Link } from "@tanstack/react-router";
import { ListChecks, LoaderCircle, Pause, Play, Repeat, RotateCcw, RotateCw, Star, X } from "lucide-react";
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { SHADOWING_LESSONS, type ShadowingLesson, type ShadowingLine, type ShadowingTopic } from "@/data/shadowing-lessons";
import {
  KARAOKE_LEAD,
  activeLineIndex,
  formatTime,
  nextJump,
  segmentsFor,
  skip,
  SHADOWING_TOPICS,
  lessonDuration,
  sortLessons,
  type LengthSortOrder,
  splitTitle,
  wordProgress,
} from "@/lib/shadowing";

export const Route = createFileRoute("/shadowing")({
  validateSearch: (search: Record<string, unknown>): { bai?: string } => {
    const bai = search["bai"];
    return typeof bai === "string" && bai ? { bai } : {};
  },
  head: () => ({
    meta: [
      { title: "Shadowing tiếng Hàn – nghe và nói theo" },
      {
        name: "description",
        content: "Luyện shadowing tiếng Hàn: nghe âm thanh, chữ chạy theo từng từ như karaoke.",
      },
      { property: "og:title", content: "Shadowing tiếng Hàn" },
      { property: "og:description", content: "Nghe và nói theo, chữ sáng lên theo từng từ đang đọc." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ShadowingPage,
});

const FAV_KEY = "kr_shadowing_favorites";
const SORT_LABELS: Record<LengthSortOrder, string> = {
  default: "⇅ Mặc định",
  asc: "↑ Ngắn nhất trước",
  desc: "↓ Dài nhất trước",
};

function ShadowingPage() {
  const { bai } = Route.useSearch();
  const navigate = Route.useNavigate();
  const lesson = SHADOWING_LESSONS.find((l) => l.id === bai) ?? null;
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedTopic, setSelectedTopic] = useState<ShadowingTopic | "all">("all");
  const [sortOrder, setSortOrder] = useState<LengthSortOrder>("default");
  const visibleLessons = sortLessons(
    selectedTopic === "all" ? SHADOWING_LESSONS : SHADOWING_LESSONS.filter((l) => l.topic === selectedTopic),
    favorites,
    sortOrder,
  );

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(FAV_KEY) ?? "[]");
      if (Array.isArray(saved)) setFavorites(saved.filter((x) => typeof x === "string"));
    } catch {
      /* ignore */
    }
  }, []);

  // Opening a lesson or going back to the list starts at the top of the page.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [lesson?.id]);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(FAV_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  };

  return (
    <div className="dark shadowing-theme relative z-10 min-h-screen bg-background text-foreground">
      <div className={`mx-auto max-w-2xl px-4 pt-5 ${lesson ? "pb-56" : "pb-10"}`}>
        {lesson ? (
          <Button asChild variant="ghost" className="mb-5 px-0 text-muted-foreground">
            <Link to="/shadowing" search={{}}>
              ← Danh sách bài
            </Link>
          </Button>
        ) : (
          <Button asChild variant="ghost" className="mb-5 px-0 text-muted-foreground">
            <Link to="/">← Về trang học</Link>
          </Button>
        )}

        {lesson ? (
          <LessonPlayer
            key={lesson.id}
            lesson={lesson}
            favorite={favorites.includes(lesson.id)}
            onFavorite={() => toggleFavorite(lesson.id)}
          />
        ) : (
          <>
            <h1 className="text-2xl font-extrabold">🎧 Shadowing</h1>
            <p className="mt-1 text-sm text-muted-foreground">{SHADOWING_LESSONS.length} bài nghe · chạm vào bài để bắt đầu</p>
            {/* Filter + sort stay visible while scrolling the lesson list. */}
            <div className="sticky top-0 z-10 -mx-4 bg-background px-4 pb-3 pt-4">
            <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Chủ đề">
              {[
                { id: "all" as const, text: `Tất cả (${SHADOWING_LESSONS.length})` },
                ...SHADOWING_TOPICS.map((t) => ({
                  id: t.id,
                  text: `${t.icon} ${t.label} (${SHADOWING_LESSONS.filter((l) => l.topic === t.id).length})`,
                })),
              ].map((chip) => {
                const on = selectedTopic === chip.id;
                return (
                  <Button
                    key={chip.id}
                    size="sm"
                    variant={on ? "default" : "outline"}
                    className="shrink-0 rounded-full"
                    aria-pressed={on}
                    onClick={() => setSelectedTopic(on || chip.id === "all" ? "all" : chip.id)}
                  >
                    {chip.text}
                  </Button>
                );
              })}
            </div>
            <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
              <p className="min-w-0 text-xs text-muted-foreground">
                {selectedTopic !== "all" && `Hiển thị ${visibleLessons.length} / ${SHADOWING_LESSONS.length} bài`}
              </p>
              <Button
                size="sm"
                variant="outline"
                className="shrink-0"
                onClick={() => setSortOrder((o) => (o === "default" ? "asc" : o === "asc" ? "desc" : "default"))}
              >
                {SORT_LABELS[sortOrder]}
              </Button>
            </div>
            </div>
            {visibleLessons.length === 0 && (
              <p className="mt-5 text-sm text-muted-foreground">Không có bài nào trong chủ đề này.</p>
            )}
            <ul className="mt-3 grid grid-cols-3 gap-2 sm:gap-3">
              {visibleLessons.map((l) => {
                const fav = favorites.includes(l.id);
                const { icon, name, kr } = splitTitle(l.title);
                return (
                  <li
                    key={l.id}
                    className={`relative flex min-w-0 flex-col rounded-lg border bg-card transition-colors hover:border-primary/60 focus-within:border-primary motion-reduce:transition-none ${
                      fav ? "border-primary/50" : "border-border"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => navigate({ search: { bai: l.id } })}
                      className="flex h-full min-w-0 flex-1 flex-col rounded-lg p-2 pt-2.5 text-left outline-none sm:p-3"
                    >
                      <span className="text-2xl leading-none" aria-hidden>
                        {icon}
                      </span>
                      <span className="mt-2 line-clamp-3 break-words text-[13px] font-bold leading-snug sm:text-sm">
                        {name}
                      </span>
                      {kr && (
                        <span className="mt-0.5 line-clamp-1 text-xs text-muted-foreground" lang="ko">
                          {kr}
                        </span>
                      )}
                      <span className="mt-auto pt-2 text-[11px] tabular-nums text-muted-foreground">
                        {l.lines.length} câu · {formatTime(lessonDuration(l))}
                      </span>
                    </button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className={`absolute right-0.5 top-0.5 h-8 w-8 ${fav ? "text-primary" : "text-muted-foreground"}`}
                      onClick={() => toggleFavorite(l.id)}
                      aria-label={`${fav ? "Bỏ yêu thích" : "Yêu thích"}: ${name}`}
                      aria-pressed={fav}
                      title="Yêu thích"
                    >
                      <Star className={fav ? "fill-current" : ""} />
                    </Button>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}

function LessonPlayer({
  lesson,
  favorite,
  onFavorite,
}: {
  lesson: ShadowingLesson;
  favorite: boolean;
  onFavorite: () => void;
}) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const lineRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [showVi, setShowVi] = useState(true);
  const [selecting, setSelecting] = useState(false);
  const [selected, setSelected] = useState<number[]>([]);
  const [segmentMode, setSegmentMode] = useState(false);
  const [loop, setLoop] = useState(false);
  const [buffering, setBuffering] = useState(false);
  const [error, setError] = useState("");

  const segments = useMemo(
    () => (segmentMode ? segmentsFor(lesson.lines, selected) : []),
    [segmentMode, lesson.lines, selected],
  );
  const title = splitTitle(lesson.title);
  const shown = playing ? time + KARAOKE_LEAD : time;
  const activeIndex = activeLineIndex(lesson.lines, shown);

  const play = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    setError("");
    try {
      await audio.play();
    } catch (err) {
      // A pause or new seek interrupting a pending play() is expected, not a failure.
      if (err instanceof DOMException && err.name === "AbortError") return;
      setBuffering(false);
      setError("Không phát được âm thanh. Bấm phát để thử lại.");
    }
  }, []);

  const seek = useCallback((t: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = Math.max(0, Math.min(t, Number.isFinite(audio.duration) ? audio.duration : t));
    setTime(audio.currentTime);
  }, []);

  // Smooth karaoke progress + segment jumping while playing.
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    const tick = () => {
      const audio = audioRef.current;
      if (audio) {
        const jump = nextJump(audio.currentTime, segments, loop);
        if (jump === "stop") audio.pause();
        else if (typeof jump === "number") audio.currentTime = jump;
        setTime(audio.currentTime);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, segments, loop]);

  // Metadata can finish loading before hydration attaches the audio event handlers.
  useEffect(() => {
    const audio = audioRef.current;
    if (audio && audio.readyState >= 1 && Number.isFinite(audio.duration)) setDuration(audio.duration);
  }, []);

  // Keep the active line visible above the player bar.
  useEffect(() => {
    if (!playing || selecting) return;
    const el = lineRefs.current[activeIndex];
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < 70 || rect.bottom > window.innerHeight - 210) {
      el.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        block: "center",
      });
    }
  }, [activeIndex, playing, selecting]);

  const playSelection = () => {
    const first = segmentsFor(lesson.lines, selected)[0];
    if (!first) return;
    setSegmentMode(true);
    setSelecting(false);
    seek(first.s);
    play();
  };

  const toggleLine = useCallback((i: number) => {
    audioRef.current?.pause();
    setSegmentMode(false);
    setSelected((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));
  }, []);

  // Stable handlers so only the active line re-renders on each animation frame.
  const onLinePress = useCallback(
    (i: number) => {
      if (selecting) {
        toggleLine(i);
        return;
      }
      setSegmentMode(false);
      seek(lesson.lines[i]?.s ?? 0);
      play();
    },
    [selecting, toggleLine, seek, play, lesson.lines],
  );
  const setLineRef = useCallback((i: number, el: HTMLLIElement | null) => {
    lineRefs.current[i] = el;
  }, []);

  return (
    <div>
      <div className="flex items-start gap-2">
        <h1 className="min-w-0 flex-1 text-xl font-extrabold">
          <span aria-hidden>{title.icon} </span>
          {title.name}
          {title.kr && (
            <span className="mt-0.5 block text-base font-bold text-muted-foreground" lang="ko">
              {title.kr}
            </span>
          )}
        </h1>
        <Button
          variant="ghost"
          size="icon"
          onClick={onFavorite}
          aria-label={favorite ? "Bỏ yêu thích" : "Yêu thích"}
          aria-pressed={favorite}
          title="Yêu thích"
          className={favorite ? "shrink-0 text-primary" : "shrink-0 text-muted-foreground"}
        >
          <Star className={favorite ? "fill-current" : ""} />
        </Button>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <label className="flex items-center gap-2 text-sm text-muted-foreground">
          <input
            type="checkbox"
            className="accent-primary"
            checked={showVi}
            onChange={(e) => setShowVi(e.target.checked)}
          />{" "}
          Nghĩa tiếng Việt
        </label>
        <Button
          size="sm"
          variant={selecting ? "secondary" : "outline"}
          onClick={() => setSelecting(!selecting)}
          aria-pressed={selecting}
        >
          <ListChecks /> Chọn đoạn
        </Button>
      </div>

      {selecting && (
        <div className="sticky top-0 z-10 mt-3 flex items-center gap-2 border-y border-border bg-background py-3">
          <span className="flex-1 text-sm text-muted-foreground">Đã chọn {selected.length} câu</span>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Bỏ chọn tất cả"
            title="Bỏ chọn tất cả"
            onClick={() => {
              setSelected([]);
              setSegmentMode(false);
            }}
          >
            <X />
          </Button>
          <Button size="sm" disabled={!selected.length} onClick={playSelection}>
            <Play /> Nghe đoạn
          </Button>
        </div>
      )}

      <audio
        ref={audioRef}
        src={lesson.audio}
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onWaiting={() => setBuffering(true)}
        onPlaying={() => setBuffering(false)}
        onCanPlay={() => setBuffering(false)}
        onSeeked={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onDurationChange={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d)) setDuration(d);
        }}
        onError={() => {
          setBuffering(false);
          setPlaying(false);
          setError("Không tải được âm thanh. Vui lòng thử lại.");
        }}
        onEnded={() => {
          if (loop) {
            seek(segments[0]?.s ?? 0);
            play();
          } else {
            setPlaying(false);
            setBuffering(false);
          }
        }}
      />

      <ol className="mt-4 space-y-2">
        {lesson.lines.map((line, i) => (
          <LessonLine
            key={i}
            index={i}
            line={line}
            time={i === activeIndex ? shown : 0}
            state={i === activeIndex ? "active" : i < activeIndex ? "past" : "future"}
            selected={selected.includes(i)}
            selecting={selecting}
            showVi={showVi}
            onPress={onLinePress}
            onToggle={toggleLine}
            itemRef={setLineRef}
          />
        ))}
      </ol>

      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-border bg-background/95 px-4 pb-6 pt-3 backdrop-blur">
        <div className="mx-auto max-w-2xl">
          {error && (
            <p role="alert" className="mb-2 text-sm text-destructive">
              {error}
            </p>
          )}
          <div className="mb-1 flex min-h-5 items-center justify-between gap-2 text-xs text-muted-foreground">
            <span>
              {segmentMode ? `${selected.length} câu đã chọn` : "Toàn bài"}
              {loop ? " · Lặp lại" : ""}
            </span>
            {segmentMode && (
              <Button
                size="sm"
                variant="ghost"
                className="h-6 px-2 text-xs"
                onClick={() => {
                  audioRef.current?.pause();
                  setSegmentMode(false);
                }}
              >
                Toàn bài <X />
              </Button>
            )}
          </div>
          <input
            type="range"
            min={0}
            max={duration || 1}
            step={0.1}
            value={Math.min(time, duration || time)}
            onChange={(e) => {
              const t = Number(e.target.value);
              if (segmentMode && !segments.some((seg) => t >= seg.s && t < seg.e)) setSegmentMode(false);
              seek(t);
            }}
            className="w-full accent-primary"
            aria-label="Vị trí"
          />
          <div className="flex justify-between text-xs tabular-nums text-muted-foreground">
            <span>{formatTime(time)}</span>
            <span>{formatTime(duration)}</span>
          </div>
          <div className="mt-2 flex items-center justify-center gap-4">
            <Button
              variant="outline"
              size="icon"
              className="h-11 w-11 rounded-full"
              onClick={() => {
                if (segmentMode) setSegmentMode(false);
                seek(skip(time, -1, duration || time));
              }}
              aria-label="Lùi 5 giây"
              title="Lùi 5 giây"
            >
              <span className="relative">
                <RotateCcw className="size-6" />
                <span className="absolute inset-0 flex items-center justify-center text-[9px]">5</span>
              </span>
            </Button>
            <Button
              size="icon"
              className="h-14 w-14 rounded-full"
              onClick={() => {
                if (playing) {
                  audioRef.current?.pause();
                } else {
                  if (segmentMode && nextJump(time, segments, false) !== null) seek(segments[0]?.s ?? 0);
                  play();
                }
              }}
              aria-label={playing ? "Tạm dừng" : "Phát"}
            >
              {buffering ? (
                <LoaderCircle className="size-6 animate-spin" />
              ) : playing ? (
                <Pause className="size-6 fill-current" />
              ) : (
                <Play className="size-6 fill-current" />
              )}
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-11 w-11 rounded-full"
              onClick={() => {
                if (segmentMode) setSegmentMode(false);
                seek(skip(time, 1, duration || time + 5));
              }}
              aria-label="Tiếp 5 giây"
              title="Tiếp 5 giây"
            >
              <span className="relative">
                <RotateCw className="size-6" />
                <span className="absolute inset-0 flex items-center justify-center text-[9px]">5</span>
              </span>
            </Button>
            <Button
              variant={loop ? "default" : "ghost"}
              size="icon"
              className="h-11 w-11 rounded-full"
              onClick={() => setLoop(!loop)}
              aria-label="Nghe lặp lại"
              aria-pressed={loop}
              title={loop ? "Tắt lặp lại" : "Lặp toàn bài hoặc các câu đã chọn"}
            >
              <Repeat className="size-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}


type LineState = "past" | "active" | "future";

const LessonLine = memo(function LessonLine({
  index,
  line,
  time,
  state,
  selected,
  selecting,
  showVi,
  onPress,
  onToggle,
  itemRef,
}: {
  index: number;
  line: ShadowingLine;
  /** Display time; only meaningful (non-zero) for the active line. */
  time: number;
  state: LineState;
  selected: boolean;
  selecting: boolean;
  showVi: boolean;
  onPress: (i: number) => void;
  onToggle: (i: number) => void;
  itemRef: (i: number, el: HTMLLIElement | null) => void;
}) {
  return (
    <li
      ref={(el) => itemRef(index, el)}
      className={`flex items-start gap-2 rounded-lg border p-3 transition-colors motion-reduce:transition-none ${
        state === "active"
          ? "border-primary bg-card"
          : selected
            ? "border-primary/50 bg-primary/5"
            : "border-transparent"
      }`}
    >
      {selecting && (
        <input
          type="checkbox"
          checked={selected}
          onChange={() => onToggle(index)}
          aria-label={`Chọn câu ${index + 1}`}
          className="mt-2 h-5 w-5 shrink-0 accent-primary"
        />
      )}
      <Button
        variant="ghost"
        className="block h-auto min-w-0 flex-1 whitespace-normal p-0 text-left hover:bg-transparent"
        onClick={() => onPress(index)}
        aria-label={`Nghe câu ${index + 1}: ${line.kr}`}
        aria-current={state === "active" ? "true" : undefined}
      >
        <span className="block text-xl font-bold leading-relaxed" lang="ko">
          {line.w.map(([word, ws, we], wi) => {
            const progress = state === "active" ? wordProgress(time, ws, we) : state === "past" ? 1 : 0;
            const pct = `${(progress * 100).toFixed(1)}%`;
            return (
              <span
                key={wi}
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: `linear-gradient(90deg, var(--karaoke) ${pct}, var(--muted-foreground) ${pct})`,
                }}
              >
                {word}{" "}
              </span>
            );
          })}
        </span>
        {showVi && <span className="mt-1 block text-sm font-normal text-muted-foreground">{line.vi}</span>}
      </Button>
    </li>
  );
});
