import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronDown, ListChecks, LoaderCircle, Maximize, Minimize, Pause, PictureInPicture2, Play, RefreshCw, Repeat, RotateCcw, RotateCw, SkipBack, SkipForward, Star, X } from "lucide-react";
import { memo, useCallback, useEffect, useMemo, useRef, useState, type RefObject } from "react";

import { Button } from "@/components/ui/button";
import { LessonGuideView } from "@/components/lesson-guide-view";
import { SHADOWING_VIDEO_POSTERS } from "@/lib/shadowing-video-posters";
import { SHADOWING_LESSONS, type ShadowingLesson, type ShadowingLine, type ShadowingTopic } from "@/data/shadowing-lessons";
import {
  KARAOKE_LEAD,
  activeLineIndex,
  buildFavoritesQueue,
  buildPlaylist,
  formatTime,
  nextJump,
  nearestPlaybackRate,
  PLAYBACK_RATES,
  playlistStep,
  queueDisplay,
  queueSeekTarget,
  segmentsFor,
  skip,
  SHADOWING_TOPICS,
  lessonDuration,
  migrateFavorites,
  sortLessons,
  type LengthSortOrder,
  type PlaybackRate,
  type QueueMode,
  splitTitle,
  videoLessons,
  visibleListQueue,
  wordProgress,
} from "@/lib/shadowing";
import {
  cachedVideoUrls,
  deleteVideoCache,
  formatBytes,
  saveVideoToCache,
  supportsOfflineCache,
} from "@/lib/video-cache";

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
  /** "listen" = the audio list/player (unchanged); "video" = video lessons only. */
  const [tab, setTab] = useState<"listen" | "video">("listen");
  /**
   * Lessons with a video version (the Video tab lists only these). Starred
   * ones float to the top; the rest keep the data order (no length sort here —
   * the sort control lives in the "Nghe" tab).
   */
  const videoList = useMemo(() => sortLessons(videoLessons(SHADOWING_LESSONS), favorites, "default"), [favorites]);
  /** Id of the lesson whose video player is open (null = list view). */
  const [videoId, setVideoId] = useState<string | null>(null);
  const videoLesson = SHADOWING_LESSONS.find((l) => l.id === videoId) ?? null;
  /**
   * How an open lesson is shown: "play" = the audio player / video player
   * (unchanged); "guide" = the "Học kiến thức" guide instead of the player.
   * Switching to the guide unmounts the player, so playback stops; the
   * lesson itself stays open (bai / videoId are untouched).
   */
  const [lessonMode, setLessonMode] = useState<"play" | "guide">("play");
  /** The open <video> element, so switching away can pause it explicitly. */
  const videoElRef = useRef<HTMLVideoElement | null>(null);
  /** URLs of videos already saved in the browser cache for offline viewing. */
  const [cachedUrls, setCachedUrls] = useState<Set<string>>(new Set());
  /** True while a "save all" pass is running. */
  const [saving, setSaving] = useState(false);
  /** Progress of the current save pass: videos processed / total, bytes saved in this pass. */
  const [saveProgress, setSaveProgress] = useState({ done: 0, total: 0, bytes: 0 });
  /** How many videos failed to save in the last pass (0 = no error line). */
  const [saveFailed, setSaveFailed] = useState(0);
  /** Whether this browser can cache videos (Cache Storage available). Set on mount. */
  const [offlineSupported, setOfflineSupported] = useState(false);
  /** Set on unmount so a save pass in flight stops after the current video. */
  const saveCancelRef = useRef(false);
  useEffect(() => {
    setOfflineSupported(supportsOfflineCache());
    return () => {
      saveCancelRef.current = true;
    };
  }, []);

  /** Re-read which videos are in the cache (single source of truth for the card badges). */
  const refreshCachedStatus = useCallback(async () => {
    if (!supportsOfflineCache()) return;
    try {
      setCachedUrls(
        await cachedVideoUrls(videoList.map((l) => l.video).filter((u): u is string => typeof u === "string")),
      );
    } catch {
      /* Cache Storage read failed — keep the last known status. */
    }
  }, [videoList]);

  // Load the saved status when the Video tab opens (and when the list changes).
  useEffect(() => {
    if (tab !== "video" || !offlineSupported) return;
    void refreshCachedStatus();
  }, [tab, offlineSupported, refreshCachedStatus]);

  /**
   * Save every video into Cache Storage, one at a time, skipping videos
   * already cached. A failed video is counted and skipped so the rest still
   * save; tapping again resumes with only the videos still missing. The
   * button shows progress ("Đang lưu 5/27… (123,4 MB)") while it runs.
   */
  const saveAllVideos = useCallback(async () => {
    if (saving || !supportsOfflineCache()) return;
    setSaving(true);
    setSaveFailed(0);
    setSaveProgress({ done: 0, total: videoList.length, bytes: 0 });
    let failed = 0;
    let savedBytes = 0;
    for (let i = 0; i < videoList.length; i++) {
      if (saveCancelRef.current) break;
      const lesson = videoList[i];
      if (lesson?.video && !cachedUrls.has(lesson.video)) {
        try {
          savedBytes += await saveVideoToCache(lesson.video);
        } catch {
          failed += 1;
        }
      }
      setSaveProgress({ done: i + 1, total: videoList.length, bytes: savedBytes });
    }
    setSaveFailed(failed);
    setSaving(false);
    await refreshCachedStatus();
  }, [saving, videoList, cachedUrls, refreshCachedStatus]);

  /** Delete all cached videos, but only after the user confirms. */
  const clearCachedVideos = useCallback(async () => {
    if (saving || cachedUrls.size === 0) return;
    if (!window.confirm("Xóa tất cả video đã lưu ngoại tuyến để giải phóng dung lượng?")) return;
    try {
      await deleteVideoCache();
    } catch {
      /* Even if the delete threw, re-read the status below. */
    }
    await refreshCachedStatus();
  }, [saving, cachedUrls, refreshCachedStatus]);

  // Playlist: topics picked for a queue (multi-select, separate from the
  // single-topic view filter above). The queue survives moving between
  // lessons because this page stays mounted while only `bai` changes.
  const [playlistTopics, setPlaylistTopics] = useState<ShadowingTopic[]>([]);
  /** Playlist panel collapsed by default; tap its title to expand. */
  const [playlistOpen, setPlaylistOpen] = useState(false);
  const [queue, setQueue] = useState<string[] | null>(null);
  const [queueTopics, setQueueTopics] = useState<ShadowingTopic[]>([]);
  /** True when the queue is the starred lessons (label "Bài yêu thích"). */
  const [queueFavorites, setQueueFavorites] = useState(false);
  /**
   * How the player bar treats the queue: "single" when a lesson card is
   * tapped (time readout + slider cover only that lesson), "playlist" when
   * started from "Phát danh sách" or "Bài yêu thích" (whole queue).
   */
  const [queueMode, setQueueMode] = useState<QueueMode>("single");
  const [autoplay, setAutoplay] = useState(false);
  // Cross-lesson seek from the queue slider: { lesson to open, second in it }.
  // Cleared by the player once it has sought to it on mount.
  const [pendingSeek, setPendingSeek] = useState<{ id: string; t: number } | null>(null);
  // Duration of each lesson in the queue (end of its last line), in queue order,
  // so the player can show / seek on the whole-queue timeline.
  const queueDurations = useMemo(() => {
    if (!queue) return null;
    const byId = new Map(SHADOWING_LESSONS.map((l) => [l.id, lessonDuration(l)]));
    return queue.map((id) => byId.get(id) ?? 0);
  }, [queue]);
  const queueLabel =
    queue && queueFavorites
      ? "Bài yêu thích"
      : queue && queueTopics.length
        ? SHADOWING_TOPICS.filter((t) => queueTopics.includes(t.id))
            .map((t) => t.label)
            .join(" + ")
        : "";
  const playlistCount = useMemo(
    () => SHADOWING_LESSONS.filter((l) => playlistTopics.includes(l.topic)).length,
    [playlistTopics],
  );
  /** Starred lessons that still exist (old ids, e.g. merged lessons, drop out). */
  const favoriteCount = useMemo(
    () => SHADOWING_LESSONS.filter((l) => favorites.includes(l.id)).length,
    [favorites],
  );

  const goToLesson = useCallback(
    (id: string, auto: boolean) => {
      setAutoplay(auto);
      navigate({ search: { bai: id } });
    },
    [navigate],
  );

  /**
   * Open a video lesson. Clearing `bai` unmounts the audio player, so the
   * audio stops; opening an audio lesson (or leaving the Video tab) closes
   * the video player the same way — only one source ever plays at a time.
   */
  const openVideo = useCallback(
    (id: string) => {
      navigate({ search: {} });
      setVideoId(id);
    },
    [navigate],
  );

  // Leaving the Video tab, or opening an audio lesson, closes the video
  // player (unmounting pauses it).
  useEffect(() => {
    if (tab === "listen") setVideoId(null);
  }, [tab]);
  useEffect(() => {
    if (lesson) setVideoId(null);
  }, [lesson]);

  /** Slider dragged to another lesson: remember where to land, then open it. */
  const handleQueueSeek = useCallback(
    (id: string, t: number) => {
      setPendingSeek({ id, t });
      goToLesson(id, true);
    },
    [goToLesson],
  );
  const clearPendingSeek = useCallback(() => setPendingSeek(null), []);

  const startPlaylist = () => {
    const ids = buildPlaylist(SHADOWING_LESSONS, playlistTopics, favorites, sortOrder);
    if (!ids.length) return;
    setQueue(ids);
    setQueueTopics(playlistTopics);
    setQueueFavorites(false);
    setQueueMode("playlist");
    // Clear the picked topics so the panel does not keep showing the old
    // selection when the user comes back to the list.
    setPlaylistTopics([]);
    goToLesson(ids[0]!, true);
  };

  /** Play every starred lesson, in the current list order. */
  const startFavoritesPlaylist = () => {
    const ids = buildFavoritesQueue(SHADOWING_LESSONS, favorites, sortOrder);
    if (!ids.length) return;
    setQueue(ids);
    setQueueTopics([]);
    setQueueFavorites(true);
    setQueueMode("playlist");
    goToLesson(ids[0]!, true);
  };

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(FAV_KEY) ?? "[]");
      if (Array.isArray(saved))
        setFavorites(migrateFavorites(saved.filter((x) => typeof x === "string")));
    } catch {
      /* ignore */
    }
  }, []);

  // Opening a lesson or a video, or going back to the list, starts at the top of the page.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [lesson?.id, videoId]);

  // A newly opened lesson always starts in "Nghe" mode.
  useEffect(() => {
    setLessonMode("play");
  }, [lesson?.id, videoId]);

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
    <div className="shadowing-theme relative z-10 min-h-screen bg-background text-foreground">
      <div
        className={`screen-in mx-auto max-w-2xl px-4 pt-5 ${lesson && lessonMode === "play" ? "pb-56" : "pb-12"}`}
      >
        {lesson ? (
          <Button asChild variant="ghost" className="mb-5 px-0 text-muted-foreground">
            <Link to="/shadowing" search={{}}>
              ← Danh sách bài
            </Link>
          </Button>
        ) : videoLesson ? (
          <Button variant="ghost" className="mb-5 px-0 text-muted-foreground" onClick={() => setVideoId(null)}>
            ← Danh sách video
          </Button>
        ) : (
          <Button asChild variant="ghost" className="mb-5 px-0 text-muted-foreground">
            <Link to="/">← Về trang học</Link>
          </Button>
        )}

        {(lesson || videoLesson) && (
          <div className="mt-1 flex gap-2" role="group" aria-label="Nghe hay học kiến thức">
            <Button
              size="sm"
              variant={lessonMode === "play" ? "default" : "outline"}
              className="rounded-full"
              aria-pressed={lessonMode === "play"}
              onClick={() => setLessonMode("play")}
            >
              🎧 Nghe
            </Button>
            <Button
              size="sm"
              variant={lessonMode === "guide" ? "default" : "outline"}
              className="rounded-full"
              aria-pressed={lessonMode === "guide"}
              onClick={() => setLessonMode("guide")}
            >
              📖 Học kiến thức
            </Button>
          </div>
        )}

        {lesson ? (
          lessonMode === "guide" ? (
            <LessonGuideView lesson={lesson} />
          ) : (
            <LessonPlayer
              key={lesson.id}
              lesson={lesson}
              favorite={favorites.includes(lesson.id)}
              onFavorite={() => toggleFavorite(lesson.id)}
              queue={queue}
              queueLabel={queueLabel}
              queueDurations={queueDurations}
              queueMode={queueMode}
              autoplay={autoplay}
              startAt={pendingSeek && pendingSeek.id === lesson.id ? pendingSeek.t : null}
              onStartAtUsed={clearPendingSeek}
              onQueueSeek={handleQueueSeek}
              onSelectLesson={(id, auto) => goToLesson(id, auto)}
            />
          )
        ) : videoLesson ? (
          lessonMode === "guide" ? (
            <LessonGuideView lesson={videoLesson} />
          ) : (
            <VideoPlayer
              lesson={videoLesson}
              onBack={() => setVideoId(null)}
              videoRef={videoElRef}
              favorite={favorites.includes(videoLesson.id)}
              onFavorite={() => toggleFavorite(videoLesson.id)}
            />
          )
        ) : (
          <>
            <h1 className="text-2xl font-extrabold tracking-tight">🎧 Shadowing</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {tab === "listen"
                ? `${SHADOWING_LESSONS.length} bài nghe · chạm vào bài để bắt đầu`
                : `${videoList.length} bài có video · chạm vào bài để xem`}
            </p>
            <div className="mt-3 flex gap-2" role="group" aria-label="Nghe hay xem video">
              <Button
                size="sm"
                variant={tab === "listen" ? "default" : "outline"}
                className="rounded-full"
                aria-pressed={tab === "listen"}
                onClick={() => setTab("listen")}
              >
                🎧 Nghe
              </Button>
              <Button
                size="sm"
                variant={tab === "video" ? "default" : "outline"}
                className="rounded-full"
                aria-pressed={tab === "video"}
                onClick={() => setTab("video")}
              >
                🎬 Video
              </Button>
            </div>
            {tab === "listen" && (
            <>
            {/* Filter + sort stay visible while scrolling the lesson list. */}
            <div className="sticky top-0 z-10 -mx-4 bg-background/90 px-4 pb-2 pt-3 backdrop-blur-md">
            <div
              className="flex gap-2 overflow-x-auto pb-1 [mask-image:linear-gradient(to_right,black_90%,transparent)]"
              role="group"
              aria-label="Chủ đề"
            >
              <Button
                size="sm"
                variant={selectedTopic === "all" ? "default" : "outline"}
                className="shrink-0 rounded-full"
                aria-pressed={selectedTopic === "all"}
                onClick={() => setSelectedTopic("all")}
              >
                Tất cả ({SHADOWING_LESSONS.length})
              </Button>
              {SHADOWING_TOPICS.map((t) => {
                const on = selectedTopic === t.id;
                const count = SHADOWING_LESSONS.filter((l) => l.topic === t.id).length;
                return (
                  <Button
                    key={t.id}
                    size="sm"
                    variant={on ? "default" : "outline"}
                    className="shrink-0 rounded-full"
                    aria-pressed={on}
                    onClick={() => setSelectedTopic(on ? "all" : t.id)}
                  >
                    {t.icon} {t.label} ({count})
                  </Button>
                );
              })}
            </div>
            <div className="mt-2 flex items-center justify-between gap-2">
              <Button
                size="sm"
                variant="secondary"
                disabled={!favoriteCount}
                onClick={startFavoritesPlaylist}
              >
                <Play /> Bài yêu thích
                {favoriteCount ? ` (${favoriteCount} bài)` : ""}
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="shrink-0"
                onClick={() => setSortOrder((o) => (o === "default" ? "asc" : o === "asc" ? "desc" : "default"))}
              >
                {SORT_LABELS[sortOrder]}
              </Button>
            </div>
            {(selectedTopic !== "all" || !favoriteCount) && (
              <p className="mt-1.5 text-xs text-muted-foreground">
                {selectedTopic !== "all"
                  ? `Hiển thị ${visibleLessons.length} / ${SHADOWING_LESSONS.length} bài`
                  : ""}
                {selectedTopic !== "all" && !favoriteCount ? " · " : ""}
                {!favoriteCount ? "Hãy đánh dấu sao ở bài bạn thích." : ""}
              </p>
            )}
            </div>
            {/* Playlist: pick several topics, then play them in a row. */}
            <div className="mt-3 overflow-hidden rounded-[1.25rem] border border-border bg-card shadow-soft">
              <button
                type="button"
                className="flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-left outline-none"
                onClick={() => setPlaylistOpen((o) => !o)}
                aria-expanded={playlistOpen}
              >
                <span className="text-sm font-bold">
                  🎵 Danh sách phát
                  {playlistTopics.length > 0 ? ` (${playlistTopics.length} chủ đề)` : ""}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform motion-reduce:transition-none ${
                    playlistOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {playlistOpen && (
                <div className="px-3 pb-3">
                  <p className="text-xs text-muted-foreground">
                    Chọn nhiều chủ đề rồi phát lần lượt theo thứ tự đang sắp xếp.
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="Chủ đề cho danh sách phát">
                    {SHADOWING_TOPICS.map((t) => {
                      const on = playlistTopics.includes(t.id);
                      return (
                        <Button
                          key={t.id}
                          size="sm"
                          variant={on ? "default" : "outline"}
                          className="shrink-0 rounded-full"
                          aria-pressed={on}
                          onClick={() =>
                            setPlaylistTopics((prev) => (on ? prev.filter((x) => x !== t.id) : [...prev, t.id]))
                          }
                        >
                          {on ? "✓ " : ""}
                          {t.icon} {t.label}
                        </Button>
                      );
                    })}
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <Button size="sm" disabled={!playlistTopics.length} onClick={startPlaylist}>
                      <Play /> Phát danh sách
                      {playlistTopics.length ? ` (${playlistCount} bài)` : ""}
                    </Button>
                    {playlistTopics.length > 0 && (
                      <Button size="sm" variant="ghost" onClick={() => setPlaylistTopics([])}>
                        Xóa chọn
                      </Button>
                    )}
                  </div>
                </div>
              )}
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
                    className={`relative flex min-w-0 flex-col rounded-[1.25rem] border bg-card shadow-soft transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-pop focus-within:border-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
                      fav ? "border-primary/50" : "border-border"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        // Opening from the list plays the whole visible list,
                        // in order, starting at the tapped lesson — but in
                        // "single" mode the player bar shows only that
                        // lesson's length, not the whole list's.
                        setQueue(visibleListQueue(visibleLessons));
                        setQueueTopics(selectedTopic === "all" ? [] : [selectedTopic]);
                        setQueueFavorites(false);
                        setQueueMode("single");
                        goToLesson(l.id, false);
                      }}
                      className="flex h-full min-w-0 flex-1 flex-col rounded-[1.25rem] p-3 pt-3.5 text-left outline-none sm:p-3.5"
                    >
                      <span className="text-2xl leading-none" aria-hidden>
                        {icon}
                      </span>
                      <span className="mt-1.5 line-clamp-3 break-words text-[13px] font-bold leading-snug sm:text-sm">
                        {name}
                      </span>
                      {kr && (
                        <span className="mt-0.5 line-clamp-1 text-xs text-muted-foreground" lang="ko">
                          {kr}
                        </span>
                      )}
                      <span className="mt-auto pt-1.5 text-[11px] tabular-nums text-muted-foreground">
                        {l.lines.length} câu · {formatTime(lessonDuration(l))}
                      </span>
                    </button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className={`absolute right-0.5 top-0.5 h-8 w-8 ${fav ? "text-primary" : "text-muted-foreground opacity-50 hover:opacity-100"}`}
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
            {tab === "video" && (
              <>
                {/* Offline viewing: save all videos into Cache Storage (on WiFi),
                    then the app plays them from the cache without mobile data. */}
                <div className="mt-3">
                  <Button
                    onClick={saveAllVideos}
                    disabled={!offlineSupported || saving}
                    className="w-full rounded-full"
                  >
                    {saving
                      ? `Đang lưu ${saveProgress.done}/${saveProgress.total}… (${formatBytes(saveProgress.bytes)})`
                      : cachedUrls.size >= videoList.length && videoList.length > 0
                        ? `✓ Đã lưu tất cả ${videoList.length} video ngoại tuyến`
                        : `Lưu tất cả để xem ngoại tuyến (${videoList.length})`}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={clearCachedVideos}
                    disabled={!offlineSupported || saving || cachedUrls.size === 0}
                    className="mt-2 w-full rounded-full"
                  >
                    Xóa video đã lưu
                  </Button>
                  {saveFailed > 0 && !saving && (
                    <p role="alert" className="mt-2 text-xs text-destructive">
                      Không lưu được {saveFailed} video — bấm lưu lại để thử tiếp
                    </p>
                  )}
                  <p className="mt-2 text-xs text-muted-foreground">
                    Nên lưu khi có WiFi — xem lại không tốn 4G/5G.
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Video đã lưu có thể bị trình duyệt xóa khi đầy bộ nhớ — bấm lưu lại là được.
                  </p>
                  {!offlineSupported && (
                    <p className="mt-2 text-xs text-muted-foreground">
                      Trình duyệt này không hỗ trợ lưu video ngoại tuyến.
                    </p>
                  )}
                </div>
                <ul className="mt-3 grid grid-cols-3 gap-2 sm:gap-3">
                  {videoList.map((l) => {
                    const { icon, name, kr } = splitTitle(l.title);
                    const fav = favorites.includes(l.id);
                    const isCached = l.video !== undefined && cachedUrls.has(l.video);
                    return (
                      <li
                        key={l.id}
                        className={`relative min-w-0 overflow-hidden rounded-[1.25rem] border bg-card shadow-soft transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-pop focus-within:border-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${fav ? "border-primary/50" : "border-border"}`}
                      >
                        <Button
                          variant="ghost"
                          onClick={() => openVideo(l.id)}
                          aria-label={`Xem video: ${name}`}
                          className="block h-auto w-full min-w-0 whitespace-normal rounded-none p-0 text-left outline-none"
                        >
                          <img
                            src={l.video ? SHADOWING_VIDEO_POSTERS[l.video] : undefined}
                            alt={`Ảnh bìa ${name}`}
                            loading="lazy"
                            decoding="async"
                            width={640}
                            height={360}
                            className="aspect-video w-full bg-muted object-cover"
                          />
                          <span className="block min-w-0 p-2">
                            <span className="line-clamp-2 break-words text-[11px] font-bold leading-snug">
                              <span aria-hidden>{icon} </span>
                              {name}
                            </span>
                            {kr && (
                              <span
                                className="mt-0.5 line-clamp-1 break-words text-[10px] text-muted-foreground"
                                lang="ko"
                              >
                                {kr}
                              </span>
                            )}
                            <span className="mt-1 block text-[10px] tabular-nums text-muted-foreground">
                              {l.lines.length} câu · {formatTime(lessonDuration(l))}
                            </span>
                            {offlineSupported && (
                              <span
                                className={`mt-0.5 block text-[10px] ${
                                  isCached ? "font-semibold text-emerald-700 [@media(prefers-color-scheme:dark)]:text-emerald-400" : "text-muted-foreground"
                                }`}
                              >
                                {isCached ? "✓ Đã lưu" : "Chưa lưu"}
                              </span>
                            )}
                          </span>
                        </Button>
                        <Button
                          variant="secondary"
                          size="icon"
                          className={`absolute right-0.5 top-0.5 h-9 w-9 border border-border shadow-sm ${fav ? "text-primary" : "text-muted-foreground"}`}
                          onClick={() => toggleFavorite(l.id)}
                          aria-label={`${fav ? "Bỏ yêu thích" : "Yêu thích"}: ${name}`}
                          aria-pressed={fav}
                          title={fav ? "Bỏ yêu thích" : "Yêu thích"}
                        >
                          <Star className={fav ? "fill-current" : ""} />
                        </Button>
                      </li>
                    );
                  })}
                </ul>
                <p className="mt-3 text-xs text-muted-foreground">
                  Video dựng từ chính bản nghe của bài, chữ karaoke từng từ chạy trong video.
                </p>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function VideoPlayer({
  lesson,
  onBack,
  videoRef,
  favorite,
  onFavorite,
}: {
  lesson: ShadowingLesson;
  onBack: () => void;
  favorite: boolean;
  onFavorite: () => void;
  /** Ref to the <video> element, owned by the page so it can pause it on tab switches. */
  videoRef: RefObject<HTMLVideoElement | null>;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [rate, setRate] = useState<PlaybackRate>(1);
  const [error, setError] = useState("");
  const [isFullscreen, setIsFullscreen] = useState(false);
  /** Repeat the whole video when it reaches the end. */
  const [loop, setLoop] = useState(false);
  const title = splitTitle(lesson.title);
  // Total from the video metadata once loaded; the lesson data (end of the
  // last line) before that — the video is built from the same audio.
  const total = duration || lessonDuration(lesson);

  const seek = useCallback(
    (t: number) => {
      const video = videoRef.current;
      if (!video) return;
      video.currentTime = Math.max(0, Math.min(t, Number.isFinite(video.duration) ? video.duration : t));
      setTime(video.currentTime);
    },
    [videoRef],
  );

  const play = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;
    setError("");
    try {
      await video.play();
    } catch {
      setError("Không phát được video. Bấm phát để thử lại.");
    }
  }, [videoRef]);

  const togglePlay = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) await play();
    else video.pause();
  }, [videoRef, play]);

  /** Replay from the start of the video. */
  const replay = useCallback(() => {
    seek(0);
    void play();
  }, [seek, play]);

  // Playback speed applies to the video element (same 6 speeds as the audio player).
  useEffect(() => {
    if (videoRef.current) videoRef.current.playbackRate = rate;
  }, [rate, videoRef]);

  // Unmounting (back to the list, tab switch, opening audio) pauses playback.
  useEffect(() => () => videoRef.current?.pause(), [videoRef]);

  // Track fullscreen state (the user can also exit with the system back gesture).
  useEffect(() => {
    const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await containerRef.current?.requestFullscreen();
    } catch {
      /* Fullscreen is unavailable (e.g. inside an iframe without the permission). */
    }
  }, []);

  // The browser's own PiP window (Brave on mobile supports this); the
  // karaoke text is burned into the video, so it stays visible in PiP.
  const togglePip = useCallback(async () => {
    const video = videoRef.current;
    if (!video || !("requestPictureInPicture" in video)) {
      setError("Trình duyệt này không hỗ trợ Picture-in-Picture.");
      return;
    }
    try {
      if (document.pictureInPictureElement) await document.exitPictureInPicture();
      else await video.requestPictureInPicture();
    } catch {
      setError("Không mở được Picture-in-Picture.");
    }
  }, [videoRef]);

  return (
    <div>
      <Button variant="ghost" className="mb-5 px-0 text-muted-foreground" onClick={onBack}>
        ← Danh sách video
      </Button>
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
        title={favorite ? "Bỏ yêu thích" : "Yêu thích"}
        className={favorite ? "shrink-0 text-primary" : "shrink-0 text-muted-foreground"}
      >
        <Star className={favorite ? "fill-current" : ""} />
      </Button>
      </div>

      {/* The whole player goes fullscreen so the custom controls stay visible. */}
      <div
        ref={containerRef}
        className={`mt-3 overflow-hidden rounded-[1.25rem] bg-neutral-900 shadow-pop ${isFullscreen ? "flex h-full flex-col rounded-none" : ""}`}
      >
        <video
          ref={videoRef}
          src={lesson.video}
          poster={lesson.video ? SHADOWING_VIDEO_POSTERS[lesson.video] : undefined}
          preload="metadata"
          playsInline
          loop={loop}
          onClick={togglePlay}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => {
            const d = e.currentTarget.duration;
            if (Number.isFinite(d)) setDuration(d);
          }}
          onDurationChange={(e) => {
            const d = e.currentTarget.duration;
            if (Number.isFinite(d)) setDuration(d);
          }}
          onEnded={() => setPlaying(false)}
          onError={() => {
            setPlaying(false);
            setError("Không tải được video. Vui lòng thử lại sau khi video đã được dựng xong.");
          }}
          className={isFullscreen ? "min-h-0 w-full flex-1 object-contain" : "aspect-video w-full"}
        />
        <div className="bg-background px-3 pb-4 pt-2">
          {error && (
            <p role="alert" className="mb-2 text-sm text-destructive">
              {error}
            </p>
          )}
          <input
            type="range"
            min={0}
            max={total || 1}
            step={0.1}
            value={Math.min(time, total || time)}
            onChange={(e) => seek(Number(e.target.value))}
            className="w-full accent-primary"
            aria-label="Vị trí video"
          />
          <div className="flex justify-between text-xs tabular-nums text-muted-foreground">
            <span>{formatTime(time)}</span>
            <span>{formatTime(total)}</span>
          </div>
          <div className="mt-2 flex items-center justify-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="h-11 w-11 rounded-full"
              onClick={() => seek(time - 10)}
              aria-label="Lùi 10 giây"
              title="Lùi 10 giây"
            >
              <span className="relative">
                <RotateCcw className="size-6" />
                <span className="absolute inset-0 flex items-center justify-center text-[9px]">10</span>
              </span>
            </Button>
            <Button
              size="icon"
              className="h-14 w-14 rounded-full"
              onClick={togglePlay}
              aria-label={playing ? "Tạm dừng" : "Phát"}
            >
              {playing ? <Pause className="size-6 fill-current" /> : <Play className="size-6 fill-current" />}
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-11 w-11 rounded-full"
              onClick={() => seek(time + 10)}
              aria-label="Tới 10 giây"
              title="Tới 10 giây"
            >
              <span className="relative">
                <RotateCw className="size-6" />
                <span className="absolute inset-0 flex items-center justify-center text-[9px]">10</span>
              </span>
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-11 w-11 rounded-full"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? "Thoát toàn màn hình" : "Toàn màn hình"}
              aria-pressed={isFullscreen}
              title="Toàn màn hình"
            >
              {isFullscreen ? <Minimize className="size-5" /> : <Maximize className="size-5" />}
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-11 w-11 rounded-full"
              onClick={togglePip}
              aria-label="Picture-in-Picture"
              title="Picture-in-Picture"
            >
              <PictureInPicture2 className="size-5" />
            </Button>
          </div>
          <div className="mt-2 flex items-center justify-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="h-8 rounded-full"
              onClick={replay}
              aria-label="Phát lại từ đầu video"
              title="Phát lại từ đầu video"
            >
              <RefreshCw className="size-4" /> Phát lại
            </Button>
            <Button
              variant={loop ? "default" : "outline"}
              size="sm"
              className="h-8 rounded-full"
              onClick={() => setLoop(!loop)}
              aria-label="Lặp lại video"
              aria-pressed={loop}
              title={loop ? "Tắt lặp lại" : "Lặp lại video từ đầu"}
            >
              <Repeat className="size-4" /> Lặp lại
            </Button>
          </div>
          <div className="mt-3 flex items-center justify-center">
            <label className="flex min-w-0 flex-1 items-center gap-2 text-xs text-muted-foreground">
              <span className="shrink-0">Tốc độ</span>
              <input
                type="range"
                min={PLAYBACK_RATES[0]}
                max={PLAYBACK_RATES[PLAYBACK_RATES.length - 1]}
                step={0.25}
                value={rate}
                onChange={(e) => setRate(nearestPlaybackRate(Number(e.target.value)))}
                className="min-w-0 flex-1 accent-primary"
                aria-label="Tốc độ phát"
              />
              <span className="w-9 shrink-0 text-right tabular-nums">{rate}×</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}

function LessonPlayer({
  lesson,
  favorite,
  onFavorite,
  queue,
  queueLabel,
  queueDurations,
  queueMode,
  autoplay,
  startAt,
  onStartAtUsed,
  onQueueSeek,
  onSelectLesson,
}: {
  lesson: ShadowingLesson;
  favorite: boolean;
  onFavorite: () => void;
  /** Lesson ids of the active playlist, or null for single-lesson playback. */
  queue: string[] | null;
  queueLabel: string;
  /** Duration of each lesson in `queue`, in queue order (null = no queue). */
  queueDurations: number[] | null;
  /** "single" = player bar shows only this lesson; "playlist" = whole queue. */
  queueMode: QueueMode;
  /** Start playing as soon as this lesson mounts (playlist advance / play). */
  autoplay: boolean;
  /** Second inside this lesson to seek to on mount (cross-lesson slider drag). */
  startAt: number | null;
  /** Called once the mount seek above has been applied, to clear it. */
  onStartAtUsed: () => void;
  /** Slider dragged into another lesson: open it and resume at that second. */
  onQueueSeek: (id: string, t: number) => void;
  onSelectLesson: (id: string, auto: boolean) => void;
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
  const [rate, setRate] = useState<PlaybackRate>(1);

  // Position inside the playlist, or -1 when playing a single lesson.
  const queueIndex = queue ? queue.indexOf(lesson.id) : -1;
  const inQueue = queueIndex >= 0;
  const prevId = inQueue ? playlistStep(queue!, lesson.id, -1) : null;
  const nextId = inQueue ? playlistStep(queue!, lesson.id, 1) : null;

  // What the player bar shows: in "playlist" mode (and outside segment
  // mode) the slider and the time readout cover the whole queue; in
  // "single" mode they cover only this lesson, even though the queue
  // behind it still advances to the next lesson when this one ends.
  const display = queueDisplay(queueDurations ?? [], queueIndex, time, queueMode);
  const wholeQueue = display.crossLesson && !segmentMode;
  // This lesson's length: from the queue data when available, else the
  // audio metadata (or the lesson data before the metadata loads).
  const singleTotal = display.total || duration || lessonDuration(lesson);
  const shownTotal = wholeQueue ? display.total : singleTotal;
  const shownPosition = wholeQueue ? display.position : time;

  // A mount seek can land before the audio metadata loads (the seek may
  // then be ignored), so remember it until the metadata arrives.
  const pendingStartAtRef = useRef<number | null>(startAt);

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

  // Playback speed applies to the audio element of this lesson.
  useEffect(() => {
    if (audioRef.current) audioRef.current.playbackRate = rate;
  }, [rate]);

  // Playlist advance / "Phát danh sách" lands here with autoplay on.
  // A cross-lesson slider drag lands here with startAt: seek there first,
  // then play, then clear the pending seek in the parent.
  useEffect(() => {
    if (startAt != null) {
      seek(startAt);
      void play();
      onStartAtUsed();
    } else if (autoplay) void play();
    // Only on mount: the player remounts (key={lesson.id}) per lesson.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** Replay from the start of the current lesson. */
  const replay = useCallback(() => {
    setSegmentMode(false);
    seek(0);
    play();
  }, [seek, play]);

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
        <div className="sticky top-0 z-10 mt-3 flex items-center gap-2 border-y border-border bg-background/90 py-3 backdrop-blur-md">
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
        onLoadedMetadata={(e) => {
          setDuration(e.currentTarget.duration);
          // Re-apply a mount seek that landed before the metadata loaded.
          const t = pendingStartAtRef.current;
          if (t != null && Math.abs(e.currentTarget.currentTime - t) > 0.5) {
            e.currentTarget.currentTime = t;
            setTime(t);
          }
          pendingStartAtRef.current = null;
        }}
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
          } else if (nextId) {
            // Playlist: move to the next lesson (stops at the last one).
            onSelectLesson(nextId, true);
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

      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-border bg-card/90 px-4 pb-6 pt-3 shadow-pop backdrop-blur-md">
        <div className="mx-auto max-w-2xl">
          {error && (
            <p role="alert" className="mb-2 text-sm text-destructive">
              {error}
            </p>
          )}
          <div className="mb-1 flex min-h-5 items-center justify-between gap-2 text-xs text-muted-foreground">
            <span>
              {inQueue
                ? `Bài ${queueIndex + 1}/${queue!.length}${queueLabel ? ` · ${queueLabel}` : ""}`
                : segmentMode
                  ? `${selected.length} câu đã chọn`
                  : "Toàn bài"}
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
            max={wholeQueue ? shownTotal : duration || 1}
            step={0.1}
            value={wholeQueue ? Math.min(shownPosition, shownTotal) : Math.min(time, duration || time)}
            onChange={(e) => {
              const t = Number(e.target.value);
              if (wholeQueue) {
                const target = queueSeekTarget(queueDurations ?? [], t);
                if (target.lessonIndex < 0) return;
                if (target.lessonIndex === queueIndex) seek(target.time);
                else onQueueSeek(queue![target.lessonIndex]!, target.time);
                return;
              }
              if (segmentMode && !segments.some((seg) => t >= seg.s && t < seg.e)) setSegmentMode(false);
              seek(t);
            }}
            className="w-full accent-primary"
            aria-label={wholeQueue ? "Vị trí trong danh sách phát" : "Vị trí"}
          />
          <div className="flex justify-between text-xs tabular-nums text-muted-foreground">
            <span>{formatTime(wholeQueue ? shownPosition : time)}</span>
            <span>{formatTime(wholeQueue ? shownTotal : duration)}</span>
          </div>
          <div className="mt-2 flex items-center justify-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="h-10 w-10 rounded-full"
              onClick={() => prevId && onSelectLesson(prevId, true)}
              disabled={!prevId}
              aria-label="Bài trước trong danh sách phát"
              title="Bài trước trong danh sách phát"
            >
              <SkipBack className="size-5" />
            </Button>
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
              variant="outline"
              size="icon"
              className="h-10 w-10 rounded-full"
              onClick={() => nextId && onSelectLesson(nextId, true)}
              disabled={!nextId}
              aria-label="Bài sau trong danh sách phát"
              title="Bài sau trong danh sách phát"
            >
              <SkipForward className="size-5" />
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
          <div className="mt-2 flex items-center justify-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="h-8 rounded-full"
              onClick={replay}
              aria-label="Phát lại từ đầu bài"
              title="Phát lại từ đầu bài"
            >
              <RefreshCw className="size-4" /> Phát lại
            </Button>
            <label className="flex min-w-0 flex-1 items-center gap-2 text-xs text-muted-foreground">
              <span className="shrink-0">Tốc độ</span>
              <input
                type="range"
                min={PLAYBACK_RATES[0]}
                max={PLAYBACK_RATES[PLAYBACK_RATES.length - 1]}
                step={0.25}
                value={rate}
                onChange={(e) => setRate(nearestPlaybackRate(Number(e.target.value)))}
                className="min-w-0 flex-1 accent-primary"
                aria-label="Tốc độ phát"
              />
              <span className="w-9 shrink-0 text-right tabular-nums">{rate}×</span>
            </label>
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
      className={`flex items-start gap-2 rounded-2xl border p-3.5 transition-[background-color,border-color] duration-200 motion-reduce:transition-none ${
        state === "active"
          ? "border-primary/70 bg-card shadow-soft"
          : selected
            ? "border-primary/40 bg-primary/10"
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
