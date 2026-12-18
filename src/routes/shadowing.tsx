import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  BookOpen,
  Check,
  ChevronDown,
  Clapperboard,
  Clock3,
  Download,
  Headphones,
  ListChecks,
  ListMusic,
  LoaderCircle,
  Maximize,
  Minimize,
  Pause,
  PictureInPicture2,
  Play,
  RefreshCw,
  Repeat,
  RotateCcw,
  RotateCw,
  SkipBack,
  SkipForward,
  Star,
  Trash2,
  X,
} from "lucide-react";
import {
  lazy,
  memo,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";

import { Button } from "@/components/ui/button";

// F-37: Học kiến thức (dữ liệu guide nặng) nạp lười, không vào chunk danh sách.
const LessonGuideView = lazy(() =>
  import("@/components/lesson-guide-view").then((m) => ({ default: m.LessonGuideView })),
);
import { SHADOWING_VIDEO_POSTERS } from "@/lib/shadowing-video-posters";
import {
  SHADOWING_LESSONS,
  type ShadowingLesson,
  type ShadowingLine,
  type ShadowingTopic,
} from "@/data/shadowing-lessons";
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
  queueModeForOpen,
  segmentResumeTarget,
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
  AUDIO_CACHE_NAME,
  POSTER_CACHE_NAME,
  VIDEO_CACHE_NAME,
  cachedUrlsIn,
  deleteOfflineCache,
  fetchContentLength,
  formatBytes,
  pruneOfflineCaches,
  saveAppShell,
  saveToCache,
  serviceWorkerStatus,
  supportsOfflineCache,
  type ServiceWorkerStatus,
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
      {
        property: "og:description",
        content: "Nghe và nói theo, chữ sáng lên theo từng từ đang đọc.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ShadowingPage,
});

const FAV_KEY = "kr_shadowing_favorites";
const PREFS_KEY = "kr_shadowing_prefs";
const SORT_LABELS: Record<LengthSortOrder, string> = {
  default: "Mặc định",
  asc: "Ngắn nhất trước",
  desc: "Dài nhất trước",
};

/**
 * Segmented control (đợt 4): one pill track, the active segment lifts as a
 * card. Presentation only — callers keep their own state/handlers.
 */
function SegmentedControl<T extends string>({
  value,
  onChange,
  options,
  ariaLabel,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string; icon: ReactNode }[];
  ariaLabel: string;
}) {
  return (
    <div
      className="flex gap-1 rounded-full border border-border bg-secondary/70 p-1"
      role="group"
      aria-label={ariaLabel}
    >
      {options.map((o) => {
        const on = value === o.value;
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(o.value)}
            className={`flex h-11 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-full px-3 text-sm font-bold transition-[background-color,color,box-shadow] duration-200 motion-reduce:transition-none ${
              on
                ? "bg-card text-foreground shadow-soft"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {o.icon}
            <span className="truncate">{o.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/** Speed slider with tick labels (0.25×–1.5×); same setter as before. */
function SpeedControl({ rate, onRate }: { rate: PlaybackRate; onRate: (r: PlaybackRate) => void }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="shrink-0 text-xs font-semibold text-muted-foreground">Tốc độ</span>
      <div className="min-w-0 flex-1">
        <input
          type="range"
          min={PLAYBACK_RATES[0]}
          max={PLAYBACK_RATES[PLAYBACK_RATES.length - 1]}
          step={0.25}
          value={rate}
          onChange={(e) => onRate(nearestPlaybackRate(Number(e.target.value)))}
          className="block h-11 w-full accent-primary"
          aria-label="Tốc độ phát"
        />
        <div
          className="flex justify-between px-0.5 text-xs tabular-nums text-muted-foreground"
          aria-hidden
        >
          {PLAYBACK_RATES.map((r) => (
            <span key={r} className={r === rate ? "font-extrabold text-foreground" : ""}>
              {r}×
            </span>
          ))}
        </div>
      </div>
      <span className="w-11 shrink-0 rounded-full bg-accent px-2 py-1 text-center text-xs font-extrabold tabular-nums text-accent-foreground">
        {rate}×
      </span>
    </div>
  );
}

/** Small topic pill shown on lesson cards / headers. */
function TopicPill({ topicId }: { topicId: ShadowingTopic }) {
  const topic = SHADOWING_TOPICS.find((t) => t.id === topicId);
  if (!topic) return null;
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0.5 text-xs font-semibold text-secondary-foreground">
      {topic.label}
    </span>
  );
}

function ShadowingPage() {
  const { bai } = Route.useSearch();
  const navigate = Route.useNavigate();
  const lesson = SHADOWING_LESSONS.find((l) => l.id === bai) ?? null;
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedTopic, setSelectedTopic] = useState<ShadowingTopic | "all">("all");
  const [sortOrder, setSortOrder] = useState<LengthSortOrder>("default");
  const visibleLessons = sortLessons(
    selectedTopic === "all"
      ? SHADOWING_LESSONS
      : SHADOWING_LESSONS.filter((l) => l.topic === selectedTopic),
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
  const videoList = useMemo(
    () => sortLessons(videoLessons(SHADOWING_LESSONS), favorites, "default"),
    [favorites],
  );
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
  /**
   * Player preferences shared by audio + video and kept across lessons
   * (playlist advance remounts the player per lesson, so these must live
   * here, not inside the players). Persisted in localStorage.
   */
  const [rate, setRate] = useState<PlaybackRate>(1);
  const [showVi, setShowVi] = useState(true);
  const [loop, setLoop] = useState(false);
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(PREFS_KEY) ?? "null") as {
        rate?: unknown;
        showVi?: unknown;
        loop?: unknown;
      } | null;
      if (saved) {
        if (typeof saved.rate === "number") setRate(nearestPlaybackRate(saved.rate));
        if (typeof saved.showVi === "boolean") setShowVi(saved.showVi);
        if (typeof saved.loop === "boolean") setLoop(saved.loop);
      }
    } catch {
      /* ignore */
    }
  }, []);
  const updatePrefs = useCallback(
    (next: { rate: PlaybackRate; showVi: boolean; loop: boolean }) => {
      setRate(next.rate);
      setShowVi(next.showVi);
      setLoop(next.loop);
      try {
        localStorage.setItem(PREFS_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
    },
    [],
  );
  const onRate = useCallback(
    (r: PlaybackRate) => updatePrefs({ rate: r, showVi, loop }),
    [updatePrefs, showVi, loop],
  );
  const onShowVi = useCallback(
    (v: boolean) => updatePrefs({ rate, showVi: v, loop }),
    [updatePrefs, rate, loop],
  );
  const onLoop = useCallback(
    (v: boolean) => updatePrefs({ rate, showVi, loop: v }),
    [updatePrefs, rate, showVi],
  );
  /** The open <video> element, so switching away can pause it explicitly. */
  const videoElRef = useRef<HTMLVideoElement | null>(null);
  /** URLs of media already saved in Cache Storage for offline use. */
  const [cachedVideoUrls, setCachedVideoUrls] = useState<Set<string>>(new Set());
  const [cachedAudioUrls, setCachedAudioUrls] = useState<Set<string>>(new Set());
  const [cachedPosterUrls, setCachedPosterUrls] = useState<Set<string>>(new Set());
  /** Which save pass is running ("video" | "audio" | a lesson id), if any. */
  const [savingKind, setSavingKind] = useState<string | null>(null);
  const saving = savingKind !== null;
  /** Progress of the current save pass: items processed / total, bytes saved. */
  const [saveProgress, setSaveProgress] = useState({ done: 0, total: 0, bytes: 0 });
  /** How many items failed to save in the last pass (0 = no error line). */
  const [saveFailed, setSaveFailed] = useState(0);
  const [saveQuotaError, setSaveQuotaError] = useState(false);
  /** Whether this browser can cache media (Cache Storage available). */
  const [offlineSupported, setOfflineSupported] = useState(false);
  /** Real service-worker state — saved media only plays offline when controlled. */
  const [swStatus, setSwStatus] = useState<ServiceWorkerStatus>("unsupported");
  /** Estimated bytes still missing per tab, shown BEFORE saving (HEAD sizes). */
  const [missingBytes, setMissingBytes] = useState<{ video: number | null; audio: number | null }>({
    video: null,
    audio: null,
  });
  /** Free bytes the browser reports for this origin, when it reports any. */
  const [storageFree, setStorageFree] = useState<number | null>(null);
  /** Set on unmount so a save pass in flight stops after the current item. */
  const saveCancelRef = useRef(false);
  /** HEAD size cache so tab switches do not re-measure every file. */
  const sizeCacheRef = useRef(new Map<string, number>());
  useEffect(() => {
    setOfflineSupported(supportsOfflineCache());
    let alive = true;
    const check = () => void serviceWorkerStatus().then((s) => alive && setSwStatus(s));
    check();
    navigator.serviceWorker?.addEventListener?.("controllerchange", check);
    return () => {
      alive = false;
      saveCancelRef.current = true;
      navigator.serviceWorker?.removeEventListener?.("controllerchange", check);
    };
  }, []);

  const allVideoUrls = useMemo(
    () => videoList.map((l) => l.video).filter((u): u is string => typeof u === "string"),
    [videoList],
  );
  const allAudioUrls = useMemo(() => SHADOWING_LESSONS.map((l) => l.audio), []);
  const allPosterUrls = useMemo(
    () =>
      videoList
        .map((l) => (l.video ? SHADOWING_VIDEO_POSTERS[l.video] : undefined))
        .filter((u): u is string => typeof u === "string"),
    [videoList],
  );

  /** Re-read which media are in the caches (single source of truth for badges). */
  const refreshCachedStatus = useCallback(async () => {
    if (!supportsOfflineCache()) return;
    try {
      const [videos, audios, posters] = await Promise.all([
        cachedUrlsIn(VIDEO_CACHE_NAME, allVideoUrls),
        cachedUrlsIn(AUDIO_CACHE_NAME, allAudioUrls),
        cachedUrlsIn(POSTER_CACHE_NAME, allPosterUrls),
      ]);
      setCachedVideoUrls(videos);
      setCachedAudioUrls(audios);
      setCachedPosterUrls(posters);
      // Dọn media hash cũ của bản build trước khỏi cache.
      const abs = (urls: string[]) => urls.map((u) => new URL(u, window.location.href).href);
      pruneOfflineCaches({
        [VIDEO_CACHE_NAME]: abs(allVideoUrls),
        [AUDIO_CACHE_NAME]: abs(allAudioUrls),
        [POSTER_CACHE_NAME]: abs(allPosterUrls),
      });
      setSwStatus(await serviceWorkerStatus());
      try {
        const estimate = await navigator.storage?.estimate?.();
        if (estimate && estimate.quota != null && estimate.usage != null)
          setStorageFree(Math.max(0, estimate.quota - estimate.usage));
      } catch {
        /* storage estimate unavailable */
      }
    } catch {
      /* Cache Storage read failed — keep the last known status. */
    }
  }, [allVideoUrls, allAudioUrls, allPosterUrls]);

  // Load the saved status when either tab opens (and when the lists change).
  useEffect(() => {
    if (!offlineSupported) return;
    void refreshCachedStatus();
  }, [tab, offlineSupported, refreshCachedStatus]);

  // Estimate the missing download size for the open tab BEFORE the user
  // commits to "Lưu tất cả" (HEAD requests only, no media bytes).
  useEffect(() => {
    if (!offlineSupported || saving) return;
    const media = tab === "video" ? allVideoUrls : allAudioUrls;
    const cached = tab === "video" ? cachedVideoUrls : cachedAudioUrls;
    const missing = [
      ...media.filter((u) => !cached.has(u)),
      ...allPosterUrls.filter((u) => !cachedPosterUrls.has(u)),
    ];
    if (!missing.length) {
      setMissingBytes((prev) => ({ ...prev, [tab]: 0 }));
      return;
    }
    let alive = true;
    void (async () => {
      let total = 0;
      let unknown = false;
      for (const url of missing) {
        let size = sizeCacheRef.current.get(url);
        if (size == null) {
          size = (await fetchContentLength(url)) ?? undefined;
          if (size != null) sizeCacheRef.current.set(url, size);
        }
        if (size == null) unknown = true;
        else total += size;
      }
      if (alive) setMissingBytes((prev) => ({ ...prev, [tab]: unknown ? null : total }));
    })();
    return () => {
      alive = false;
    };
  }, [
    tab,
    offlineSupported,
    saving,
    allVideoUrls,
    allAudioUrls,
    allPosterUrls,
    cachedVideoUrls,
    cachedAudioUrls,
    cachedPosterUrls,
  ]);

  /**
   * Save media into Cache Storage, one item at a time, skipping items
   * already cached. This is the ONLY path that caches media — playing a
   * lesson never downloads anything in the background. A quota error stops
   * the pass immediately instead of pointlessly downloading the rest.
   */
  const saveMedia = useCallback(
    async (kind: string, items: { cacheName: string; url: string }[]) => {
      if (saving || !supportsOfflineCache()) return;
      saveCancelRef.current = false;
      setSaveQuotaError(false);
      setSavingKind(kind);
      setSaveFailed(0);
      setSaveProgress({ done: 0, total: items.length, bytes: 0 });
      let failed = 0;
      let savedBytes = 0;
      for (let i = 0; i < items.length; i++) {
        if (saveCancelRef.current) break;
        const item = items[i]!;
        try {
          savedBytes += await saveToCache(item.cacheName, item.url);
        } catch (err) {
          failed += 1;
          if (err instanceof DOMException && err.name === "QuotaExceededError") {
            setSaveQuotaError(true);
            setSaveProgress({ done: i + 1, total: items.length, bytes: savedBytes });
            break;
          }
        }
        setSaveProgress({ done: i + 1, total: items.length, bytes: savedBytes });
      }
      // App shell too, so the app itself can reopen offline.
      try {
        await saveAppShell();
      } catch {
        /* shell caching is best-effort */
      }
      setSaveFailed(failed);
      setSavingKind(null);
      await refreshCachedStatus();
    },
    [saving, refreshCachedStatus],
  );

  const saveAll = useCallback(
    (kind: "video" | "audio") => {
      const mediaItems = (kind === "video" ? allVideoUrls : allAudioUrls)
        .filter((u) => !(kind === "video" ? cachedVideoUrls : cachedAudioUrls).has(u))
        .map((url) => ({
          cacheName: kind === "video" ? VIDEO_CACHE_NAME : AUDIO_CACHE_NAME,
          url,
        }));
      const posterItems = allPosterUrls
        .filter((u) => !cachedPosterUrls.has(u))
        .map((url) => ({ cacheName: POSTER_CACHE_NAME, url }));
      void saveMedia(kind, [...mediaItems, ...posterItems]);
    },
    [
      allVideoUrls,
      allAudioUrls,
      allPosterUrls,
      cachedVideoUrls,
      cachedAudioUrls,
      cachedPosterUrls,
      saveMedia,
    ],
  );

  /** Save one lesson's media (+ its poster) for offline use. */
  const saveOneLesson = useCallback(
    (lesson: ShadowingLesson, kind: "video" | "audio") => {
      const items: { cacheName: string; url: string }[] = [];
      if (kind === "video" && lesson.video && !cachedVideoUrls.has(lesson.video))
        items.push({ cacheName: VIDEO_CACHE_NAME, url: lesson.video });
      if (kind === "audio" && !cachedAudioUrls.has(lesson.audio))
        items.push({ cacheName: AUDIO_CACHE_NAME, url: lesson.audio });
      const poster = lesson.video ? SHADOWING_VIDEO_POSTERS[lesson.video] : undefined;
      if (poster && !cachedPosterUrls.has(poster))
        items.push({ cacheName: POSTER_CACHE_NAME, url: poster });
      if (items.length) void saveMedia(lesson.id, items);
    },
    [cachedVideoUrls, cachedAudioUrls, cachedPosterUrls, saveMedia],
  );

  /** Delete one tab's saved media, but only after the user confirms. */
  const clearSaved = useCallback(
    async (kind: "video" | "audio") => {
      if (saving) return;
      const label = kind === "video" ? "video" : "bài nghe";
      if (!window.confirm(`Xóa tất cả ${label} đã lưu ngoại tuyến để giải phóng dung lượng?`))
        return;
      try {
        await deleteOfflineCache(kind === "video" ? VIDEO_CACHE_NAME : AUDIO_CACHE_NAME);
      } catch {
        /* Even if the delete threw, re-read the status below. */
      }
      await refreshCachedStatus();
    },
    [saving, refreshCachedStatus],
  );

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
    setQueueMode(queueModeForOpen("playlist"));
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
    setQueueMode(queueModeForOpen("favorites"));
    goToLesson(ids[0]!, true);
  };

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(FAV_KEY) ?? "[]");
      if (Array.isArray(saved)) {
        const migrated = migrateFavorites(saved.filter((x) => typeof x === "string"));
        setFavorites(migrated);
        // Write the migrated ids back so storage matches what is shown.
        if (JSON.stringify(migrated) !== JSON.stringify(saved)) {
          try {
            localStorage.setItem(FAV_KEY, JSON.stringify(migrated));
          } catch {
            /* ignore */
          }
        }
      }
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
      // A running "Bài yêu thích" queue follows star changes immediately,
      // instead of silently playing the old list.
      if (queueFavorites) setQueue(buildFavoritesQueue(SHADOWING_LESSONS, next, sortOrder));
      return next;
    });
  };

  return (
    <div className="shadowing-theme relative z-10 min-h-screen bg-background text-foreground">
      <div
        className={`screen-in mx-auto max-w-2xl px-4 pt-4 ${lesson && lessonMode === "play" ? "pb-[calc(20rem+env(safe-area-inset-bottom))]" : "pb-[calc(3rem+env(safe-area-inset-bottom))]"}`}
      >
        {lesson ? (
          <Button asChild variant="outline" className="mb-4 h-11 rounded-full px-4">
            <Link to="/shadowing" search={{}}>
              <ArrowLeft strokeWidth={1.8} /> Danh sách bài
            </Link>
          </Button>
        ) : videoLesson ? (
          <Button
            variant="outline"
            className="mb-4 h-11 rounded-full px-4"
            onClick={() => setVideoId(null)}
          >
            <ArrowLeft strokeWidth={1.8} /> Danh sách video
          </Button>
        ) : (
          <Button asChild variant="outline" className="mb-4 h-11 rounded-full px-4">
            <Link to="/">
              <ArrowLeft strokeWidth={1.8} /> Về trang học
            </Link>
          </Button>
        )}

        {(lesson || videoLesson) && (
          <div className="mb-4">
            <SegmentedControl
              ariaLabel="Nghe hay học kiến thức"
              value={lessonMode}
              onChange={setLessonMode}
              options={[
                {
                  value: "play",
                  label: "Nghe",
                  icon: <Headphones className="size-4 shrink-0" strokeWidth={1.8} />,
                },
                {
                  value: "guide",
                  label: "Học kiến thức",
                  icon: <BookOpen className="size-4 shrink-0" strokeWidth={1.8} />,
                },
              ]}
            />
          </div>
        )}

        {bai && !lesson && (
          <p
            role="alert"
            className="mb-4 rounded-[1.75rem] border border-border bg-card p-4 text-sm leading-relaxed shadow-soft"
          >
            Không tìm thấy bài shadowing “{bai}” — có thể link đã cũ. Hãy chọn một bài trong danh
            sách bên dưới nhé.
          </p>
        )}
        {lesson ? (
          lessonMode === "guide" ? (
            <Suspense
              fallback={
                <p className="rounded-[1.75rem] border border-border bg-card p-5 text-sm text-muted-foreground shadow-soft">
                  Đang tải phần học kiến thức…
                </p>
              }
            >
              <LessonGuideView lesson={lesson} />
            </Suspense>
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
              rate={rate}
              onRate={onRate}
              showVi={showVi}
              onShowVi={onShowVi}
              loop={loop}
              onLoop={onLoop}
            />
          )
        ) : videoLesson ? (
          lessonMode === "guide" ? (
            <LessonGuideView lesson={videoLesson} />
          ) : (
            <VideoPlayer
              lesson={videoLesson}
              videoRef={videoElRef}
              favorite={favorites.includes(videoLesson.id)}
              onFavorite={() => toggleFavorite(videoLesson.id)}
              rate={rate}
              onRate={onRate}
              loop={loop}
              onLoop={onLoop}
            />
          )
        ) : (
          <>
            {/* Hero header: title, quick stats, Nghe/Video segmented. */}
            <header className="overflow-hidden rounded-[1.75rem] border border-border bg-gradient-to-br from-accent via-card to-card p-5 shadow-soft">
              <div className="flex items-center gap-3.5">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-soft">
                  <Headphones className="size-7" strokeWidth={1.8} />
                </span>
                <div className="min-w-0">
                  <h1 className="text-[26px] font-extrabold leading-tight tracking-tight">
                    Shadowing
                  </h1>
                  <p className="text-sm text-muted-foreground">
                    {tab === "listen"
                      ? "Nghe và nói theo, chữ sáng theo từng từ"
                      : "Xem video, chữ karaoke chạy trong hình"}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5 text-xs font-semibold">
                <span className="inline-flex items-center gap-1 rounded-full bg-card/80 px-2.5 py-1 shadow-soft">
                  <ListMusic className="size-3.5" strokeWidth={1.8} /> {SHADOWING_LESSONS.length}{" "}
                  bài
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-card/80 px-2.5 py-1 tabular-nums shadow-soft">
                  <Clock3 className="size-3.5" strokeWidth={1.8} />{" "}
                  {Math.round(
                    SHADOWING_LESSONS.reduce((sum, l) => sum + lessonDuration(l), 0) / 60,
                  )}{" "}
                  phút nghe
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-card/80 px-2.5 py-1 shadow-soft">
                  <Star className="size-3.5" strokeWidth={1.8} /> {favoriteCount} bài yêu thích
                </span>
              </div>
              <div className="mt-4">
                <SegmentedControl
                  ariaLabel="Nghe hay xem video"
                  value={tab}
                  onChange={setTab}
                  options={[
                    {
                      value: "listen",
                      label: `Nghe (${SHADOWING_LESSONS.length})`,
                      icon: <Headphones className="size-4 shrink-0" strokeWidth={1.8} />,
                    },
                    {
                      value: "video",
                      label: `Video (${videoList.length})`,
                      icon: <Clapperboard className="size-4 shrink-0" strokeWidth={1.8} />,
                    },
                  ]}
                />
              </div>
            </header>
            {tab === "listen" && (
              <>
                {/* Filter + sort stay visible while scrolling the lesson list. */}
                <div className="sticky top-0 z-10 -mx-4 bg-background/90 px-4 pb-2.5 pt-3 backdrop-blur-md">
                  <div
                    className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [mask-image:linear-gradient(to_right,black_92%,transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                    role="group"
                    aria-label="Chủ đề"
                  >
                    <button
                      type="button"
                      aria-pressed={selectedTopic === "all"}
                      onClick={() => setSelectedTopic("all")}
                      className={`flex h-11 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-sm font-bold transition-[background-color,color,border-color] duration-200 motion-reduce:transition-none ${
                        selectedTopic === "all"
                          ? "border-primary bg-primary text-primary-foreground shadow-soft"
                          : "border-border bg-card text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      Tất cả
                      <span
                        className={`rounded-full px-1.5 py-px text-xs tabular-nums ${
                          selectedTopic === "all" ? "bg-primary-foreground/15" : "bg-secondary"
                        }`}
                      >
                        {SHADOWING_LESSONS.length}
                      </span>
                    </button>
                    {SHADOWING_TOPICS.map((t) => {
                      const on = selectedTopic === t.id;
                      const count = SHADOWING_LESSONS.filter((l) => l.topic === t.id).length;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          aria-pressed={on}
                          onClick={() => setSelectedTopic(on ? "all" : t.id)}
                          className={`flex h-11 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-sm font-bold transition-[background-color,color,border-color] duration-200 motion-reduce:transition-none ${
                            on
                              ? "border-primary bg-primary text-primary-foreground shadow-soft"
                              : "border-border bg-card text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          {t.label}
                          <span
                            className={`rounded-full px-1.5 py-px text-xs tabular-nums ${
                              on ? "bg-primary-foreground/15" : "bg-secondary"
                            }`}
                          >
                            {count}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-2.5 flex items-stretch gap-2">
                    <Button
                      disabled={!favoriteCount}
                      onClick={startFavoritesPlaylist}
                      className="h-12 min-w-0 flex-1 rounded-2xl text-[15px]"
                    >
                      <Play className="fill-current" strokeWidth={1.8} />
                      <span className="truncate">
                        Bài yêu thích{favoriteCount ? ` · ${favoriteCount} bài` : ""}
                      </span>
                      <Star className="fill-current" strokeWidth={1.8} />
                    </Button>
                    <Button
                      variant="outline"
                      className="h-12 shrink-0 rounded-2xl px-3.5"
                      onClick={() =>
                        setSortOrder((o) =>
                          o === "default" ? "asc" : o === "asc" ? "desc" : "default",
                        )
                      }
                      aria-label="Đổi thứ tự sắp xếp theo độ dài"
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
                <div className="mt-3 overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-soft">
                  <button
                    type="button"
                    className="flex min-h-14 w-full items-center gap-3 px-4 py-3 text-left outline-none"
                    onClick={() => setPlaylistOpen((o) => !o)}
                    aria-expanded={playlistOpen}
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                      <ListMusic className="size-5" strokeWidth={1.8} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[15px] font-extrabold">Danh sách phát</span>
                      <span className="block truncate text-xs text-muted-foreground">
                        {playlistTopics.length > 0
                          ? `Đã chọn ${playlistTopics.length} chủ đề · ${playlistCount} bài`
                          : "Chọn nhiều chủ đề, phát lần lượt"}
                      </span>
                    </span>
                    <ChevronDown
                      strokeWidth={1.8}
                      className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform motion-reduce:transition-none ${
                        playlistOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {playlistOpen && (
                    <div className="border-t border-border px-4 pb-4 pt-3">
                      <p className="text-xs text-muted-foreground">
                        Chọn nhiều chủ đề rồi phát lần lượt theo thứ tự đang sắp xếp.
                      </p>
                      <div
                        className="mt-2.5 flex flex-wrap gap-1.5"
                        role="group"
                        aria-label="Chủ đề cho danh sách phát"
                      >
                        {SHADOWING_TOPICS.map((t) => {
                          const on = playlistTopics.includes(t.id);
                          return (
                            <button
                              key={t.id}
                              type="button"
                              aria-pressed={on}
                              onClick={() =>
                                setPlaylistTopics((prev) =>
                                  on ? prev.filter((x) => x !== t.id) : [...prev, t.id],
                                )
                              }
                              className={`flex h-11 items-center gap-1.5 rounded-full border px-3.5 text-sm font-bold transition-[background-color,color,border-color] duration-200 motion-reduce:transition-none ${
                                on
                                  ? "border-primary bg-primary text-primary-foreground shadow-soft"
                                  : "border-border bg-card text-muted-foreground hover:text-foreground"
                              }`}
                            >
                              {on && <Check className="size-4" strokeWidth={2.2} />}
                              {t.label}
                            </button>
                          );
                        })}
                      </div>
                      <div className="mt-3.5 flex items-center gap-2">
                        <Button
                          disabled={!playlistTopics.length}
                          onClick={startPlaylist}
                          className="h-12 min-w-0 flex-1 rounded-2xl text-[15px]"
                        >
                          <Play className="fill-current" strokeWidth={1.8} /> Phát danh sách
                          {playlistTopics.length ? ` (${playlistCount} bài)` : ""}
                        </Button>
                        {playlistTopics.length > 0 && (
                          <Button
                            variant="ghost"
                            className="h-12 shrink-0 rounded-2xl"
                            onClick={() => setPlaylistTopics([])}
                          >
                            Xóa chọn
                          </Button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
                <OfflinePanel
                  kind="audio"
                  savedCount={Math.min(cachedAudioUrls.size, SHADOWING_LESSONS.length)}
                  total={SHADOWING_LESSONS.length}
                  posterSaved={Math.min(cachedPosterUrls.size, allPosterUrls.length)}
                  posterTotal={allPosterUrls.length}
                  missingBytes={missingBytes.audio}
                  storageFree={storageFree}
                  swStatus={swStatus}
                  offlineSupported={offlineSupported}
                  saving={saving}
                  savingThis={savingKind === "audio"}
                  saveProgress={saveProgress}
                  saveFailed={saveFailed}
                  saveQuotaError={saveQuotaError}
                  onSaveAll={() => saveAll("audio")}
                  onStop={() => (saveCancelRef.current = true)}
                  onClear={() => void clearSaved("audio")}
                />
                {visibleLessons.length === 0 && (
                  <p className="mt-5 text-sm text-muted-foreground">
                    Không có bài nào trong chủ đề này.
                  </p>
                )}
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {visibleLessons.map((l) => {
                    const fav = favorites.includes(l.id);
                    const { icon, name, kr } = splitTitle(l.title);
                    const poster = l.video ? SHADOWING_VIDEO_POSTERS[l.video] : undefined;
                    return (
                      <li
                        key={l.id}
                        className={`relative min-w-0 overflow-hidden rounded-[1.75rem] border bg-card shadow-soft transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-pop focus-within:border-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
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
                            setQueueMode(queueModeForOpen("list"));
                            goToLesson(l.id, false);
                          }}
                          className="flex w-full min-w-0 items-stretch gap-3.5 p-3.5 text-left outline-none"
                          aria-label={`Nghe bài: ${name}`}
                        >
                          {poster ? (
                            <img
                              src={poster}
                              alt=""
                              loading="lazy"
                              decoding="async"
                              width={640}
                              height={360}
                              className="h-[76px] w-[104px] shrink-0 rounded-2xl bg-muted object-cover"
                            />
                          ) : (
                            <span
                              className="flex h-[76px] w-[104px] shrink-0 items-center justify-center rounded-2xl bg-accent text-3xl"
                              aria-hidden
                            >
                              {icon}
                            </span>
                          )}
                          <span className="flex min-w-0 flex-1 flex-col py-0.5 pr-9">
                            <span className="line-clamp-2 break-words text-[15px] font-extrabold leading-snug">
                              {name}
                            </span>
                            {kr && (
                              <span
                                className="mt-0.5 line-clamp-1 break-words text-[13px] text-muted-foreground"
                                lang="ko"
                              >
                                {kr}
                              </span>
                            )}
                            <span className="mt-auto flex flex-wrap items-center gap-1.5 pt-2">
                              <TopicPill topicId={l.topic} />
                              <span className="inline-flex items-center gap-1 text-xs font-semibold tabular-nums text-muted-foreground">
                                <Clock3 className="size-3" strokeWidth={1.8} />
                                {formatTime(lessonDuration(l))} · {l.lines.length} dòng
                              </span>
                            </span>
                          </span>
                          <span
                            className="absolute bottom-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-soft"
                            aria-hidden
                          >
                            <Play className="size-4 fill-current" strokeWidth={1.8} />
                          </span>
                        </button>
                        <button
                          type="button"
                          className="absolute right-12 top-1.5 flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground/70 transition-colors hover:text-foreground motion-reduce:transition-none disabled:opacity-50"
                          onClick={() => saveOneLesson(l, "audio")}
                          disabled={!offlineSupported || saving || cachedAudioUrls.has(l.audio)}
                          aria-label={
                            cachedAudioUrls.has(l.audio)
                              ? `Đã lưu ngoại tuyến: ${name}`
                              : `Lưu ngoại tuyến: ${name}`
                          }
                          title={
                            cachedAudioUrls.has(l.audio) ? "Đã lưu ngoại tuyến" : "Lưu ngoại tuyến"
                          }
                        >
                          {savingKind === l.id ? (
                            <LoaderCircle className="size-5 animate-spin" strokeWidth={1.8} />
                          ) : cachedAudioUrls.has(l.audio) ? (
                            <Check className="size-5 text-emerald-600" strokeWidth={2.2} />
                          ) : (
                            <Download className="size-5" strokeWidth={1.8} />
                          )}
                        </button>
                        <button
                          type="button"
                          className={`absolute right-1.5 top-1.5 flex h-11 w-11 items-center justify-center rounded-full transition-colors motion-reduce:transition-none ${
                            fav
                              ? "text-primary"
                              : "text-muted-foreground/60 hover:text-muted-foreground"
                          }`}
                          onClick={() => toggleFavorite(l.id)}
                          aria-label={`${fav ? "Bỏ yêu thích" : "Yêu thích"}: ${name}`}
                          aria-pressed={fav}
                          title="Yêu thích"
                        >
                          <Star
                            className={`size-5 ${fav ? "fill-current" : ""}`}
                            strokeWidth={1.8}
                          />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </>
            )}
            {tab === "video" && (
              <>
                <OfflinePanel
                  kind="video"
                  savedCount={Math.min(cachedVideoUrls.size, videoList.length)}
                  total={videoList.length}
                  posterSaved={Math.min(cachedPosterUrls.size, allPosterUrls.length)}
                  posterTotal={allPosterUrls.length}
                  missingBytes={missingBytes.video}
                  storageFree={storageFree}
                  swStatus={swStatus}
                  offlineSupported={offlineSupported}
                  saving={saving}
                  savingThis={savingKind === "video"}
                  saveProgress={saveProgress}
                  saveFailed={saveFailed}
                  saveQuotaError={saveQuotaError}
                  onSaveAll={() => saveAll("video")}
                  onStop={() => (saveCancelRef.current = true)}
                  onClear={() => void clearSaved("video")}
                />
                <ul className="mt-4 grid gap-3.5 sm:grid-cols-2">
                  {videoList.map((l) => {
                    const { icon, name, kr } = splitTitle(l.title);
                    const fav = favorites.includes(l.id);
                    const isCached = l.video !== undefined && cachedVideoUrls.has(l.video);
                    return (
                      <li
                        key={l.id}
                        className={`relative min-w-0 overflow-hidden rounded-[1.75rem] border bg-card shadow-soft transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-pop focus-within:border-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${fav ? "border-primary/50" : "border-border"}`}
                      >
                        <button
                          type="button"
                          onClick={() => openVideo(l.id)}
                          aria-label={`Xem video: ${name}`}
                          className="block w-full min-w-0 text-left outline-none"
                        >
                          <span className="relative block">
                            <img
                              src={l.video ? SHADOWING_VIDEO_POSTERS[l.video] : undefined}
                              alt={`Ảnh bìa ${name}`}
                              loading="lazy"
                              decoding="async"
                              width={640}
                              height={360}
                              className="aspect-video w-full bg-muted object-cover"
                            />
                            <span
                              className="absolute inset-0 flex items-center justify-center"
                              aria-hidden
                            >
                              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-[2px]">
                                <Play className="size-5 fill-current" strokeWidth={1.8} />
                              </span>
                            </span>
                            <span
                              className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-black/55 px-2 py-0.5 text-xs font-bold tabular-nums text-white"
                              aria-hidden
                            >
                              <Clock3 className="size-3" strokeWidth={1.8} />
                              {formatTime(lessonDuration(l))}
                            </span>
                            {offlineSupported && (
                              <span
                                className={`absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-bold ${
                                  isCached
                                    ? "bg-emerald-600/90 text-white"
                                    : "bg-black/55 text-white"
                                }`}
                              >
                                {isCached ? (
                                  <>
                                    <Check className="size-3" strokeWidth={2.4} /> Đã lưu
                                  </>
                                ) : (
                                  "Chưa lưu"
                                )}
                              </span>
                            )}
                          </span>
                          <span className="block min-w-0 p-3.5">
                            <span className="line-clamp-2 break-words pr-8 text-[15px] font-extrabold leading-snug">
                              <span aria-hidden>{icon} </span>
                              {name}
                            </span>
                            {kr && (
                              <span
                                className="mt-0.5 line-clamp-1 break-words text-[13px] text-muted-foreground"
                                lang="ko"
                              >
                                {kr}
                              </span>
                            )}
                            <span className="mt-2 flex flex-wrap items-center gap-1.5">
                              <TopicPill topicId={l.topic} />
                              <span className="text-xs font-semibold tabular-nums text-muted-foreground">
                                {l.lines.length} dòng
                              </span>
                            </span>
                          </span>
                        </button>
                        <button
                          type="button"
                          className="absolute left-2 top-2 flex h-11 w-11 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-[2px] transition-colors motion-reduce:transition-none disabled:opacity-70"
                          onClick={() => saveOneLesson(l, "video")}
                          disabled={!offlineSupported || saving || isCached}
                          aria-label={
                            isCached ? `Đã lưu ngoại tuyến: ${name}` : `Lưu ngoại tuyến: ${name}`
                          }
                          title={isCached ? "Đã lưu ngoại tuyến" : "Lưu ngoại tuyến"}
                        >
                          {savingKind === l.id ? (
                            <LoaderCircle className="size-5 animate-spin" strokeWidth={1.8} />
                          ) : isCached ? (
                            <Check className="size-5" strokeWidth={2.2} />
                          ) : (
                            <Download className="size-5" strokeWidth={1.8} />
                          )}
                        </button>
                        <button
                          type="button"
                          className={`absolute right-2 top-2 flex h-11 w-11 items-center justify-center rounded-full bg-black/45 backdrop-blur-[2px] transition-colors motion-reduce:transition-none ${
                            fav ? "text-amber-300" : "text-white"
                          }`}
                          onClick={() => toggleFavorite(l.id)}
                          aria-label={`${fav ? "Bỏ yêu thích" : "Yêu thích"}: ${name}`}
                          aria-pressed={fav}
                          title={fav ? "Bỏ yêu thích" : "Yêu thích"}
                        >
                          <Star
                            className={`size-5 ${fav ? "fill-current" : ""}`}
                            strokeWidth={1.8}
                          />
                        </button>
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

/**
 * Offline panel shared by the Nghe and Video tabs. Shows what is really
 * saved (media + posters), the total download size still missing BEFORE
 * saving, free browser storage when reported, and the real service-worker
 * state — saved files only play offline when a worker controls the page.
 */
function OfflinePanel({
  kind,
  savedCount,
  total,
  posterSaved,
  posterTotal,
  missingBytes,
  storageFree,
  swStatus,
  offlineSupported,
  saving,
  savingThis,
  saveProgress,
  saveFailed,
  saveQuotaError,
  onSaveAll,
  onStop,
  onClear,
}: {
  kind: "video" | "audio";
  savedCount: number;
  total: number;
  posterSaved: number;
  posterTotal: number;
  missingBytes: number | null;
  storageFree: number | null;
  swStatus: ServiceWorkerStatus;
  offlineSupported: boolean;
  saving: boolean;
  savingThis: boolean;
  saveProgress: { done: number; total: number; bytes: number };
  saveFailed: number;
  saveQuotaError: boolean;
  onSaveAll: () => void;
  onStop: () => void;
  onClear: () => void;
}) {
  const noun = kind === "video" ? "video" : "bài nghe";
  const allSaved = total > 0 && savedCount >= total;
  const notEnoughSpace = missingBytes != null && storageFree != null && missingBytes > storageFree;
  return (
    <div className="mt-4 rounded-[1.75rem] border border-border bg-card p-4 shadow-soft">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
          <Download className="size-5" strokeWidth={1.8} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[15px] font-extrabold leading-tight">
            {kind === "video" ? "Xem ngoại tuyến" : "Nghe ngoại tuyến"}
          </p>
          <p className="text-xs tabular-nums text-muted-foreground">
            Đã lưu {savedCount}/{total} {noun} · ảnh bìa {posterSaved}/{posterTotal}
          </p>
        </div>
      </div>
      <div
        className="mt-3 h-2 overflow-hidden rounded-full bg-secondary"
        role="progressbar"
        aria-label={`Số ${noun} đã lưu ngoại tuyến`}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={savedCount}
      >
        <div
          className="h-full rounded-full bg-primary transition-[width] duration-300 motion-reduce:transition-none"
          style={{ width: `${total ? Math.min(100, (savedCount / total) * 100) : 0}%` }}
        />
      </div>
      {!allSaved && offlineSupported && (
        <p className="mt-2.5 text-xs tabular-nums text-muted-foreground">
          {missingBytes == null
            ? "Chưa ước tính được tổng dung lượng cần tải thêm."
            : `Còn thiếu khoảng ${formatBytes(missingBytes)} (gồm ảnh bìa) nếu lưu tất cả.`}
          {storageFree != null
            ? ` Trình duyệt báo còn trống khoảng ${formatBytes(storageFree)}.`
            : ""}
        </p>
      )}
      {notEnoughSpace && (
        <p role="alert" className="mt-2 text-xs text-destructive">
          Dung lượng trống có thể không đủ cho tất cả — hãy lưu từng bài bằng nút tải trên thẻ bài,
          hoặc giải phóng bộ nhớ trước.
        </p>
      )}
      <div className="mt-3.5 flex gap-2">
        <Button
          onClick={savingThis ? onStop : onSaveAll}
          disabled={!offlineSupported || (saving && !savingThis)}
          className="h-12 min-w-0 flex-1 rounded-2xl text-[15px]"
        >
          {savingThis ? (
            <>
              <LoaderCircle className="animate-spin" strokeWidth={1.8} />
              <span className="truncate tabular-nums">
                Đang lưu {saveProgress.done}/{saveProgress.total}… (
                {formatBytes(saveProgress.bytes)}) — bấm để dừng
              </span>
            </>
          ) : allSaved ? (
            <>
              <Check strokeWidth={2.2} />
              <span className="truncate">
                Đã lưu tất cả {total} {noun}
              </span>
            </>
          ) : (
            <>
              <Download strokeWidth={1.8} />
              <span className="truncate">
                Lưu tất cả ({total}){missingBytes ? ` · ${formatBytes(missingBytes)}` : ""}
              </span>
            </>
          )}
        </Button>
        <Button
          variant="outline"
          onClick={onClear}
          disabled={!offlineSupported || saving || savedCount === 0}
          className="h-12 shrink-0 rounded-2xl px-3.5"
          aria-label={`Xóa ${noun} đã lưu ngoại tuyến`}
        >
          <Trash2 strokeWidth={1.8} /> Xóa đã lưu
        </Button>
      </div>
      {saveFailed > 0 && !saving && (
        <p role="alert" className="mt-2 text-xs text-destructive">
          {saveQuotaError
            ? "Bộ nhớ trình duyệt đã đầy nên chưa lưu hết. Hãy xóa bớt dữ liệu của các trang khác, hoặc lưu từng bài, rồi bấm lưu lại."
            : `Không lưu được ${saveFailed} mục — bấm lưu lại để thử tiếp các mục còn thiếu.`}
        </p>
      )}
      <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
        Chỉ lưu khi bạn bấm nút Lưu — nghe/xem thử không tải ngầm cả file. Nên lưu khi có WiFi; phạm
        vi lưu gồm {noun}, ảnh bìa và vỏ app đã tải, để mở lại khi mất mạng. Đã lưu có thể bị trình
        duyệt xóa khi đầy bộ nhớ — bấm lưu lại là được.
      </p>
      {!offlineSupported ? (
        <p className="mt-2 text-xs text-muted-foreground">
          Trình duyệt này không hỗ trợ lưu ngoại tuyến.
        </p>
      ) : swStatus === "controlling" ? (
        <p className="mt-2 text-xs text-muted-foreground">
          Bộ phát ngoại tuyến đang hoạt động trên trang này.
        </p>
      ) : (
        <p role="alert" className="mt-2 text-xs text-destructive">
          Bộ phát ngoại tuyến chưa điều khiển trang này
          {swStatus === "registered"
            ? " (đã đăng ký, cần tải lại trang một lần)"
            : swStatus === "not-registered"
              ? " (chưa đăng ký được)"
              : ""}{" "}
          — file đã lưu có thể chưa phát được khi mất mạng. Hãy tải lại trang rồi kiểm tra lại.
        </p>
      )}
    </div>
  );
}

/**
 * Media Session (lock screen / headphone controls) for the players.
 * Best-effort: browsers without it simply skip.
 */
function useMediaSession({
  title,
  playing,
  onPlay,
  onPause,
  onNext,
  onPrev,
  onSeekBy,
}: {
  title: string;
  playing: boolean;
  onPlay: () => void;
  onPause: () => void;
  onNext?: (() => void) | null;
  onPrev?: (() => void) | null;
  onSeekBy: (seconds: number) => void;
}) {
  useEffect(() => {
    if (!("mediaSession" in navigator)) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title,
        artist: "Shadowing tiếng Hàn",
        album: "Wordtrail Shadowing Adventure",
      });
      navigator.mediaSession.playbackState = playing ? "playing" : "paused";
    } catch {
      /* ignore */
    }
  }, [title, playing]);
  useEffect(() => {
    if (!("mediaSession" in navigator)) return;
    const ms = navigator.mediaSession;
    const set = (action: MediaSessionAction, handler: MediaSessionActionHandler | null) => {
      try {
        ms.setActionHandler(action, handler);
      } catch {
        /* unsupported action */
      }
    };
    set("play", () => onPlay());
    set("pause", () => onPause());
    set("nexttrack", onNext ? () => onNext() : null);
    set("previoustrack", onPrev ? () => onPrev() : null);
    set("seekbackward", (d) => onSeekBy(-(d.seekOffset ?? 10)));
    set("seekforward", (d) => onSeekBy(d.seekOffset ?? 10));
    return () => {
      set("play", null);
      set("pause", null);
      set("nexttrack", null);
      set("previoustrack", null);
      set("seekbackward", null);
      set("seekforward", null);
    };
  }, [onPlay, onPause, onNext, onPrev, onSeekBy]);
}

function VideoPlayer({
  lesson,
  videoRef,
  favorite,
  onFavorite,
  rate,
  onRate,
  loop,
  onLoop,
}: {
  lesson: ShadowingLesson;
  favorite: boolean;
  onFavorite: () => void;
  rate: PlaybackRate;
  onRate: (r: PlaybackRate) => void;
  loop: boolean;
  onLoop: (v: boolean) => void;
  /** Ref to the <video> element, owned by the page so it can pause it on tab switches. */
  videoRef: RefObject<HTMLVideoElement | null>;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState("");
  const [isFullscreen, setIsFullscreen] = useState(false);
  /**
   * Real aspect of this video: 25 lessons are portrait 720x1280, the two
   * "_balanced" ones are landscape 1280x720. Default from the lesson id so
   * the frame does not jump, then confirm from the loaded metadata.
   */
  const [portrait, setPortrait] = useState(
    lesson.id !== "an-uong-ngoai" && lesson.id !== "restaurant-reservation",
  );
  const title = splitTitle(lesson.title);
  // Total from the video metadata once loaded; the lesson data (end of the
  // last line) before that — the video is built from the same audio.
  const total = duration || lessonDuration(lesson);

  const seek = useCallback(
    (t: number) => {
      const video = videoRef.current;
      if (!video) return;
      video.currentTime = Math.max(
        0,
        Math.min(t, Number.isFinite(video.duration) ? video.duration : t),
      );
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

  useMediaSession({
    title: title.name,
    playing,
    onPlay: () => void play(),
    onPause: () => videoRef.current?.pause(),
    onSeekBy: (seconds) => {
      const video = videoRef.current;
      if (video) seek(video.currentTime + seconds);
    },
  });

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
    const video = videoRef.current as
      | (HTMLVideoElement & {
          webkitEnterFullscreen?: () => void;
          webkitExitFullscreen?: () => void;
          webkitDisplayingFullscreen?: boolean;
        })
      | null;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (video?.webkitDisplayingFullscreen) {
        video.webkitExitFullscreen?.();
      } else if (containerRef.current?.requestFullscreen) {
        await containerRef.current.requestFullscreen();
      } else if (video?.webkitEnterFullscreen) {
        // iPhone Safari/Brave: no fullscreen on a div, only on the video.
        video.webkitEnterFullscreen();
      } else {
        setError("Trình duyệt này không hỗ trợ toàn màn hình.");
      }
    } catch {
      // Fall back to the WebKit video fullscreen before giving up.
      try {
        if (video?.webkitEnterFullscreen) video.webkitEnterFullscreen();
        else setError("Không mở được toàn màn hình.");
      } catch {
        setError("Không mở được toàn màn hình.");
      }
    }
  }, [videoRef]);

  // The browser's own PiP window (Brave on mobile supports this); the
  // karaoke text is burned into the video, so it stays visible in PiP.
  const togglePip = useCallback(async () => {
    const video = videoRef.current as
      | (HTMLVideoElement & {
          webkitSetPresentationMode?: (mode: string) => void;
          webkitSupportsPresentationMode?: (mode: string) => boolean;
          webkitPresentationMode?: string;
        })
      | null;
    if (!video) return;
    try {
      if (typeof video.requestPictureInPicture === "function") {
        if (document.pictureInPictureElement) await document.exitPictureInPicture();
        else await video.requestPictureInPicture();
      } else if (
        video.webkitSetPresentationMode &&
        video.webkitSupportsPresentationMode?.("picture-in-picture")
      ) {
        // iPhone Safari/Brave WebKit presentation mode.
        video.webkitSetPresentationMode(
          video.webkitPresentationMode === "picture-in-picture" ? "inline" : "picture-in-picture",
        );
      } else {
        setError("Trình duyệt này không hỗ trợ Picture-in-Picture.");
      }
    } catch {
      setError("Không mở được Picture-in-Picture.");
    }
  }, [videoRef]);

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
            <TopicPill topicId={lesson.topic} />
            <span className="inline-flex items-center gap-1 text-xs font-semibold tabular-nums text-muted-foreground">
              <Clock3 className="size-3" strokeWidth={1.8} />
              {formatTime(lessonDuration(lesson))} · {lesson.lines.length} dòng
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={onFavorite}
          aria-label={favorite ? "Bỏ yêu thích" : "Yêu thích"}
          aria-pressed={favorite}
          title={favorite ? "Bỏ yêu thích" : "Yêu thích"}
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors motion-reduce:transition-none ${
            favorite ? "bg-accent text-primary" : "text-muted-foreground hover:bg-accent"
          }`}
        >
          <Star className={`size-5 ${favorite ? "fill-current" : ""}`} strokeWidth={1.8} />
        </button>
      </div>

      {/* The whole player goes fullscreen so the custom controls stay visible. */}
      <div
        ref={containerRef}
        className={`mt-3.5 overflow-hidden rounded-[1.75rem] border border-border bg-neutral-900 shadow-pop ${isFullscreen ? "flex h-full flex-col rounded-none border-0" : ""}`}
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
            if (e.currentTarget.videoWidth && e.currentTarget.videoHeight)
              setPortrait(e.currentTarget.videoHeight > e.currentTarget.videoWidth);
          }}
          onDurationChange={(e) => {
            const d = e.currentTarget.duration;
            if (Number.isFinite(d)) setDuration(d);
          }}
          onEnded={() => setPlaying(false)}
          onError={() => {
            setPlaying(false);
            setError(
              "Không tải được video — có thể do mất mạng hoặc bản đã lưu bị hỏng. Bấm Thử lại, hoặc lưu lại video khi có mạng.",
            );
          }}
          className={
            isFullscreen
              ? "min-h-0 w-full flex-1 object-contain"
              : portrait
                ? "mx-auto aspect-[9/16] max-h-[70vh] w-full max-w-[420px] object-contain"
                : "aspect-video w-full object-contain"
          }
        />
        <div className="bg-card px-4 pb-4 pt-2.5">
          {error && (
            <div role="alert" className="mb-2 flex items-center gap-2 text-sm text-destructive">
              <p className="min-w-0 flex-1">{error}</p>
              <Button
                variant="outline"
                className="h-11 shrink-0 rounded-full px-3.5"
                onClick={() => {
                  const video = videoRef.current;
                  if (!video) return;
                  const at = video.currentTime;
                  setError("");
                  video.load();
                  const restore = () => {
                    video.currentTime = at;
                    video.removeEventListener("loadedmetadata", restore);
                  };
                  video.addEventListener("loadedmetadata", restore);
                  void play();
                }}
              >
                <RefreshCw strokeWidth={1.8} /> Thử lại
              </Button>
            </div>
          )}
          <input
            type="range"
            min={0}
            max={total || 1}
            step={0.1}
            value={Math.min(time, total || time)}
            onChange={(e) => seek(Number(e.target.value))}
            className="block h-11 w-full accent-primary"
            aria-label="Vị trí video"
          />
          <div className="flex justify-between text-xs font-semibold tabular-nums text-muted-foreground">
            <span>{formatTime(time)}</span>
            <span>{formatTime(total)}</span>
          </div>
          <div className="mt-1.5 flex items-center justify-center gap-2.5">
            <Button
              variant="secondary"
              size="icon"
              className="h-12 w-12 rounded-full"
              onClick={() => seek((videoRef.current?.currentTime ?? time) - 10)}
              aria-label="Lùi 10 giây"
              title="Lùi 10 giây"
            >
              <span className="relative">
                <RotateCcw className="size-6" strokeWidth={1.8} />
                <span className="absolute inset-0 flex items-center justify-center text-[9px] font-bold">
                  10
                </span>
              </span>
            </Button>
            <Button
              size="icon"
              className="h-16 w-16 rounded-full shadow-pop"
              onClick={togglePlay}
              aria-label={playing ? "Tạm dừng" : "Phát"}
            >
              {playing ? (
                <Pause className="size-7 fill-current" strokeWidth={1.8} />
              ) : (
                <Play className="size-7 fill-current" strokeWidth={1.8} />
              )}
            </Button>
            <Button
              variant="secondary"
              size="icon"
              className="h-12 w-12 rounded-full"
              onClick={() => seek((videoRef.current?.currentTime ?? time) + 10)}
              aria-label="Tới 10 giây"
              title="Tới 10 giây"
            >
              <span className="relative">
                <RotateCw className="size-6" strokeWidth={1.8} />
                <span className="absolute inset-0 flex items-center justify-center text-[9px] font-bold">
                  10
                </span>
              </span>
            </Button>
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
            <Button
              variant="outline"
              className="h-11 rounded-full px-3.5"
              onClick={replay}
              aria-label="Phát lại từ đầu video"
              title="Phát lại từ đầu video"
            >
              <RefreshCw strokeWidth={1.8} /> Phát lại
            </Button>
            <Button
              variant={loop ? "default" : "outline"}
              className="h-11 rounded-full px-3.5"
              onClick={() => onLoop(!loop)}
              aria-label="Lặp lại video"
              aria-pressed={loop}
              title={loop ? "Tắt lặp lại" : "Lặp lại video từ đầu"}
            >
              <Repeat strokeWidth={1.8} /> Lặp lại
            </Button>
            <Button
              variant="outline"
              className="h-11 rounded-full px-3.5"
              onClick={togglePip}
              aria-label="Picture-in-Picture"
              title="Picture-in-Picture"
            >
              <PictureInPicture2 strokeWidth={1.8} /> PiP
            </Button>
            <Button
              variant="outline"
              className="h-11 rounded-full px-3.5"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? "Thoát toàn màn hình" : "Toàn màn hình"}
              aria-pressed={isFullscreen}
              title="Toàn màn hình"
            >
              {isFullscreen ? <Minimize strokeWidth={1.8} /> : <Maximize strokeWidth={1.8} />}
              {isFullscreen ? "Thu nhỏ" : "Toàn màn hình"}
            </Button>
          </div>
          <div className="mt-3 border-t border-border pt-3">
            <SpeedControl rate={rate} onRate={onRate} />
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
  rate,
  onRate,
  showVi,
  onShowVi,
  loop,
  onLoop,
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
  /** Shared player preferences (kept across lessons by the page). */
  rate: PlaybackRate;
  onRate: (r: PlaybackRate) => void;
  showVi: boolean;
  onShowVi: (v: boolean) => void;
  loop: boolean;
  onLoop: (v: boolean) => void;
}) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const lineRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [selecting, setSelecting] = useState(false);
  const [selected, setSelected] = useState<number[]>([]);
  const [segmentMode, setSegmentMode] = useState(false);
  const [buffering, setBuffering] = useState(false);
  const [error, setError] = useState("");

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
    audio.currentTime = Math.max(
      0,
      Math.min(t, Number.isFinite(audio.duration) ? audio.duration : t),
    );
    setTime(audio.currentTime);
  }, []);

  useMediaSession({
    title: title.name,
    playing,
    onPlay: () => void play(),
    onPause: () => audioRef.current?.pause(),
    onNext: nextId ? () => onSelectLesson(nextId, true) : null,
    onPrev: prevId ? () => onSelectLesson(prevId, true) : null,
    onSeekBy: (seconds) => {
      const audio = audioRef.current;
      if (audio) seek(audio.currentTime + seconds);
    },
  });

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
        const jump = nextJump(audio.currentTime, segments, loop, rate);
        if (jump === "stop") audio.pause();
        else if (typeof jump === "number") audio.currentTime = jump;
        setTime(audio.currentTime);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, segments, loop, rate]);

  // Metadata can finish loading before hydration attaches the audio event handlers.
  useEffect(() => {
    const audio = audioRef.current;
    if (audio && audio.readyState >= 1 && Number.isFinite(audio.duration))
      setDuration(audio.duration);
  }, []);

  // Keep the active line visible above the player bar.
  useEffect(() => {
    if (!playing || selecting) return;
    const el = lineRefs.current[activeIndex];
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < 70 || rect.bottom > window.innerHeight - 340) {
      el.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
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
            <TopicPill topicId={lesson.topic} />
            <span className="inline-flex items-center gap-1 text-xs font-semibold tabular-nums text-muted-foreground">
              <Clock3 className="size-3" strokeWidth={1.8} />
              {formatTime(lessonDuration(lesson))} · {lesson.lines.length} dòng
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={onFavorite}
          aria-label={favorite ? "Bỏ yêu thích" : "Yêu thích"}
          aria-pressed={favorite}
          title="Yêu thích"
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors motion-reduce:transition-none ${
            favorite ? "bg-accent text-primary" : "text-muted-foreground hover:bg-accent"
          }`}
        >
          <Star className={`size-5 ${favorite ? "fill-current" : ""}`} strokeWidth={1.8} />
        </button>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          role="switch"
          aria-checked={showVi}
          onClick={() => onShowVi(!showVi)}
          className="flex h-11 items-center gap-2.5 rounded-full border border-border bg-card px-3.5 text-sm font-bold shadow-soft"
        >
          <span
            className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200 motion-reduce:transition-none ${
              showVi ? "bg-primary" : "bg-secondary"
            }`}
            aria-hidden
          >
            <span
              className={`absolute top-0.5 h-5 w-5 rounded-full bg-card shadow-soft transition-[left] duration-200 motion-reduce:transition-none ${
                showVi ? "left-[22px]" : "left-0.5"
              }`}
            />
          </span>
          Nghĩa tiếng Việt
        </button>
        <Button
          variant={selecting ? "default" : "outline"}
          className="h-11 rounded-full px-4"
          onClick={() => setSelecting(!selecting)}
          aria-pressed={selecting}
        >
          <ListChecks strokeWidth={1.8} /> Chọn đoạn
        </Button>
      </div>

      {selecting && (
        <div className="sticky top-2 z-10 mt-3 flex items-center gap-2 rounded-full border border-border bg-card/95 py-1.5 pl-4 pr-1.5 shadow-pop backdrop-blur-md">
          <span className="min-w-0 flex-1 truncate text-sm font-bold tabular-nums">
            Đã chọn {selected.length} dòng
          </span>
          <Button
            variant="ghost"
            size="icon"
            className="h-11 w-11 shrink-0 rounded-full"
            aria-label="Bỏ chọn tất cả"
            title="Bỏ chọn tất cả"
            onClick={() => {
              setSelected([]);
              setSegmentMode(false);
            }}
          >
            <X strokeWidth={1.8} />
          </Button>
          <Button
            disabled={!selected.length}
            onClick={playSelection}
            className="h-11 shrink-0 rounded-full px-4"
          >
            <Play className="fill-current" strokeWidth={1.8} /> Nghe đoạn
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

      <ol className="mt-4 space-y-2.5">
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

      {/* Floating player card (đợt 4): same controls/logic, lifted off the edge. */}
      <div className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-20 mx-auto max-w-2xl rounded-[1.75rem] border border-border bg-card/95 px-4 pb-3.5 pt-3 shadow-pop backdrop-blur-md">
        {error && (
          <p role="alert" className="mb-2 text-sm text-destructive">
            {error}
          </p>
        )}
        <div className="mb-0.5 flex min-h-6 items-center justify-between gap-2 text-xs">
          <span className="min-w-0 truncate font-bold text-muted-foreground">
            {inQueue
              ? `Bài ${queueIndex + 1}/${queue!.length}${queueLabel ? ` · ${queueLabel}` : ""}`
              : segmentMode
                ? `${selected.length} dòng đã chọn`
                : "Toàn bài"}
            {loop ? " · Lặp lại" : ""}
          </span>
          {segmentMode && (
            <Button
              variant="ghost"
              className="h-11 shrink-0 rounded-full px-3 text-xs"
              onClick={() => {
                audioRef.current?.pause();
                setSegmentMode(false);
              }}
            >
              Toàn bài <X strokeWidth={1.8} />
            </Button>
          )}
        </div>
        <input
          type="range"
          min={0}
          max={wholeQueue ? shownTotal : duration || singleTotal || 1}
          step={0.1}
          value={
            wholeQueue
              ? Math.min(shownPosition, shownTotal)
              : Math.min(time, duration || singleTotal || time)
          }
          onChange={(e) => {
            const t = Number(e.target.value);
            if (wholeQueue) {
              const target = queueSeekTarget(queueDurations ?? [], t);
              if (target.lessonIndex < 0) return;
              if (target.lessonIndex === queueIndex) seek(target.time);
              else onQueueSeek(queue![target.lessonIndex]!, target.time);
              return;
            }
            if (segmentMode && !segments.some((seg) => t >= seg.s && t < seg.e))
              setSegmentMode(false);
            seek(t);
          }}
          className="block h-7 w-full accent-primary"
          aria-label={wholeQueue ? "Vị trí trong danh sách phát" : "Vị trí"}
        />
        <div className="flex justify-between text-xs font-semibold tabular-nums text-muted-foreground">
          <span>{formatTime(wholeQueue ? shownPosition : time)}</span>
          <span>{formatTime(wholeQueue ? shownTotal : duration || singleTotal)}</span>
        </div>
        <div className="mt-1 flex items-center justify-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-11 w-11 rounded-full"
            onClick={() => prevId && onSelectLesson(prevId, true)}
            disabled={!prevId}
            aria-label="Bài trước trong danh sách phát"
            title="Bài trước trong danh sách phát"
          >
            <SkipBack className="size-5" strokeWidth={1.8} />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            className="h-12 w-12 rounded-full"
            onClick={() => {
              if (segmentMode) setSegmentMode(false);
              const now = audioRef.current?.currentTime ?? time;
              seek(skip(now, -1, duration || singleTotal || now));
            }}
            aria-label="Lùi 5 giây"
            title="Lùi 5 giây"
          >
            <span className="relative">
              <RotateCcw className="size-6" strokeWidth={1.8} />
              <span className="absolute inset-0 flex items-center justify-center text-[9px] font-bold">
                5
              </span>
            </span>
          </Button>
          <Button
            size="icon"
            className="h-16 w-16 rounded-full shadow-pop"
            onClick={() => {
              if (playing) {
                audioRef.current?.pause();
              } else {
                if (segmentMode) {
                  const target = segmentResumeTarget(
                    audioRef.current?.currentTime ?? time,
                    segments,
                  );
                  if (target != null) seek(target);
                }
                play();
              }
            }}
            aria-label={playing ? "Tạm dừng" : "Phát"}
          >
            {buffering ? (
              <LoaderCircle className="size-7 animate-spin" strokeWidth={1.8} />
            ) : playing ? (
              <Pause className="size-7 fill-current" strokeWidth={1.8} />
            ) : (
              <Play className="size-7 fill-current" strokeWidth={1.8} />
            )}
          </Button>
          <Button
            variant="secondary"
            size="icon"
            className="h-12 w-12 rounded-full"
            onClick={() => {
              if (segmentMode) setSegmentMode(false);
              const now = audioRef.current?.currentTime ?? time;
              seek(skip(now, 1, duration || singleTotal || now + 5));
            }}
            aria-label="Tiếp 5 giây"
            title="Tiếp 5 giây"
          >
            <span className="relative">
              <RotateCw className="size-6" strokeWidth={1.8} />
              <span className="absolute inset-0 flex items-center justify-center text-[9px] font-bold">
                5
              </span>
            </span>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-11 w-11 rounded-full"
            onClick={() => nextId && onSelectLesson(nextId, true)}
            disabled={!nextId}
            aria-label="Bài sau trong danh sách phát"
            title="Bài sau trong danh sách phát"
          >
            <SkipForward className="size-5" strokeWidth={1.8} />
          </Button>
        </div>
        <div className="mt-2.5 flex items-center gap-2 border-t border-border pt-2.5">
          <Button
            variant="outline"
            className="h-11 min-w-0 flex-1 rounded-full px-3"
            onClick={replay}
            aria-label="Phát lại từ đầu bài"
            title="Phát lại từ đầu bài"
          >
            <RefreshCw strokeWidth={1.8} /> Phát lại
          </Button>
          <Button
            variant={loop ? "default" : "outline"}
            className="h-11 min-w-0 flex-1 rounded-full px-3"
            onClick={() => onLoop(!loop)}
            aria-label="Nghe lặp lại"
            aria-pressed={loop}
            title={loop ? "Tắt lặp lại" : "Lặp toàn bài hoặc các dòng đã chọn"}
          >
            <Repeat strokeWidth={1.8} /> Lặp lại
          </Button>
        </div>
        <div className="mt-2">
          <SpeedControl rate={rate} onRate={onRate} />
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
      className={`relative flex items-start gap-3 overflow-hidden rounded-[1.5rem] border p-4 pl-5 transition-[background-color,border-color,box-shadow,opacity] duration-200 motion-reduce:transition-none ${
        state === "active"
          ? "border-primary/60 bg-card shadow-pop"
          : selected
            ? "border-primary/40 bg-primary/10"
            : "border-border/70 bg-card/60"
      } ${state === "past" && !selected ? "opacity-90" : ""}`}
    >
      <span
        className={`absolute inset-y-0 left-0 w-1.5 transition-colors duration-200 motion-reduce:transition-none ${
          state === "active" ? "bg-primary" : "bg-transparent"
        }`}
        aria-hidden
      />
      <span
        className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold tabular-nums ${
          state === "active"
            ? "bg-primary text-primary-foreground"
            : "bg-secondary text-muted-foreground"
        }`}
        aria-hidden
      >
        {index + 1}
      </span>
      {selecting && (
        <input
          type="checkbox"
          checked={selected}
          onChange={() => onToggle(index)}
          aria-label={`Chọn dòng ${index + 1}`}
          className="mt-2 h-6 w-6 shrink-0 accent-primary"
        />
      )}
      <button
        type="button"
        className="block min-h-11 min-w-0 flex-1 text-left outline-none"
        onClick={() => onPress(index)}
        aria-label={`Nghe dòng ${index + 1}: ${line.kr}`}
        aria-current={state === "active" ? "true" : undefined}
      >
        <span
          className={`block font-bold leading-relaxed ${state === "active" ? "text-[22px]" : "text-xl"}`}
          lang="ko"
        >
          {line.w.map(([word, ws, we], wi) => {
            const progress =
              state === "active" ? wordProgress(time, ws, we, word) : state === "past" ? 1 : 0;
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
        {showVi && (
          <span className="mt-1 block text-sm font-normal leading-relaxed text-muted-foreground">
            {line.vi}
          </span>
        )}
      </button>
    </li>
  );
});
