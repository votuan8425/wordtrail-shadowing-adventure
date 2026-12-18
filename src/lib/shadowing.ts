import type { ShadowingLesson, ShadowingLine, ShadowingTopic } from "@/data/shadowing-lessons";

export type Segment = { s: number; e: number };

/** Seek 5 seconds forward/backward, clamped to [0, duration]. */
export function skip(time: number, direction: 1 | -1, duration: number) {
  return Math.max(0, Math.min(duration, time + direction * 5));
}

/**
 * Selected line indexes → sorted playback segments. Neighbouring lines merge into one
 * segment so the natural pause between them (the learner's turn to repeat) is kept.
 */
export function segmentsFor(lines: ShadowingLine[], selected: number[]): Segment[] {
  const out: (Segment & { last: number })[] = [];
  for (const i of [...new Set(selected)].sort((a, b) => a - b)) {
    const line = lines[i];
    if (!line) continue;
    const prev = out.at(-1);
    if (prev && prev.last === i - 1) {
      prev.e = line.e;
      prev.last = i;
    } else out.push({ s: line.s, e: line.e, last: i });
  }
  return out.map(({ s, e }) => ({ s, e }));
}

/**
 * While playing only selected segments: null = keep playing, number = jump there,
 * "stop" = past the last segment (and not looping).
 */
export function nextJump(
  time: number,
  segments: Segment[],
  loop: boolean,
  rate = 1,
): number | "stop" | null {
  if (!segments.length) return null;
  // End margin scales with playback rate: at 1.5x one animation frame covers
  // ~25ms of audio, so a fixed 25ms margin can overshoot into an unselected
  // line for a beat before the jump fires.
  const endMargin = 0.025 * Math.max(1, rate);
  if (segments.findIndex((seg) => time >= seg.s - 0.04 && time < seg.e - endMargin) >= 0)
    return null;
  const next = segments.find((seg) => seg.s > time);
  if (next) return next.s;
  return loop ? (segments[0]?.s ?? "stop") : "stop";
}

/**
 * Where pressing Play should resume in segment mode: stay put inside a
 * segment, jump to the NEXT segment when paused in a gap between segments,
 * and restart from the first segment only when past the last one.
 * Null = no seek needed.
 */
export function segmentResumeTarget(time: number, segments: Segment[]): number | null {
  if (!segments.length) return null;
  if (segments.some((seg) => time >= seg.s - 0.04 && time < seg.e)) return null;
  const next = segments.find((seg) => seg.s > time);
  return next ? next.s : (segments[0]?.s ?? null);
}

export const SHADOWING_TOPICS: { id: ShadowingTopic; label: string; icon: string }[] = [
  { id: "an-uong", label: "Ăn uống", icon: "🍽️" },
  { id: "doi-song", label: "Đời sống", icon: "🏠" },
  { id: "mua-sam", label: "Mua sắm & chợ", icon: "🛒" },
  { id: "di-chuyen", label: "Di chuyển", icon: "🚌" },
  { id: "cong-viec", label: "Công việc", icon: "💼" },
  { id: "so-cap", label: "Hội thoại sơ cấp", icon: "🏫" },
  { id: "giao-tiep", label: "Làm quen", icon: "🗣️" },
];

/** Lesson length in seconds (end of the last line), as shown on each card. */
export const lessonDuration = (lesson: Pick<ShadowingLesson, "lines">) => lesson.lines.at(-1)?.e ?? 0;

/** Lessons that have a video version — the Video tab lists only these. */
export function videoLessons<T extends ShadowingLesson>(lessons: T[]): T[] {
  return lessons.filter((l) => l.video != null);
}

export type LengthSortOrder = "default" | "asc" | "desc";

/** Tier 1: favorites first (always). Tier 2: by length within each group, or original order. */
export function sortLessons<T extends ShadowingLesson>(lessons: T[], favorites: string[], order: LengthSortOrder) {
  const dir = order === "asc" ? 1 : order === "desc" ? -1 : 0;
  return [...lessons].sort(
    (a, b) =>
      Number(favorites.includes(b.id)) - Number(favorites.includes(a.id)) ||
      dir * (lessonDuration(a) - lessonDuration(b)),
  );
}

/** m:ss, or h:mm:ss once the total reaches an hour (whole-queue readout). */
export const formatTime = (t: number) => {
  const total = Math.max(0, Math.floor(t));
  const s = String(total % 60).padStart(2, "0");
  const m = Math.floor(total / 60) % 60;
  const h = Math.floor(total / 3600);
  return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${s}` : `${m}:${s}`;
};

/** Playback speeds offered by the player, in slider order. */
export const PLAYBACK_RATES = [0.25, 0.5, 0.75, 1, 1.25, 1.5] as const;
export type PlaybackRate = (typeof PLAYBACK_RATES)[number];

/** Snap a slider value to the nearest offered speed (slider steps are 0.25). */
export function nearestPlaybackRate(value: number): PlaybackRate {
  let best: PlaybackRate = PLAYBACK_RATES[0]!;
  for (const r of PLAYBACK_RATES) {
    if (Math.abs(r - value) < Math.abs(best - value)) best = r;
  }
  return best;
}

/**
 * Queue of lesson ids for a playlist: all lessons whose topic is in `topics`,
 * in the same order as the lesson list (favorites first, then length sort).
 * Empty when no topic is selected — never falls back to "everything".
 */
export function buildPlaylist<T extends ShadowingLesson>(
  lessons: T[],
  topics: ShadowingTopic[],
  favorites: string[],
  order: LengthSortOrder,
): string[] {
  if (!topics.length) return [];
  return sortLessons(
    lessons.filter((l) => topics.includes(l.topic)),
    favorites,
    order,
  ).map((l) => l.id);
}

/** Next/previous lesson id in a queue, or null at the ends / outside the queue. */
export function playlistStep(queue: string[], currentId: string, dir: 1 | -1): string | null {
  const i = queue.indexOf(currentId);
  if (i < 0) return null;
  return queue[i + dir] ?? null;
}

/** Total length of a queue, in seconds (sum of each lesson's duration). */
export function queueTotalDuration(durations: number[]): number {
  return durations.reduce((sum, d) => sum + (Number.isFinite(d) ? Math.max(0, d) : 0), 0);
}

/**
 * Elapsed time across a whole queue: durations of all lessons before
 * `queueIndex` plus the current time inside lesson `queueIndex`.
 * `time` is clamped to that lesson's duration.
 */
export function queueElapsed(durations: number[], queueIndex: number, time: number): number {
  if (queueIndex < 0 || queueIndex >= durations.length) return Math.max(0, time);
  const before = queueTotalDuration(durations.slice(0, queueIndex));
  const dur = durations[queueIndex] ?? 0;
  return before + Math.max(0, Math.min(time, dur));
}

/**
 * A position on the whole-queue timeline → which lesson it falls in and the
 * second inside that lesson. A position exactly on a boundary belongs to the
 * next lesson at 0s; a position at or past the end returns the last lesson
 * at its end. Empty queue → { lessonIndex: -1, time: 0 }.
 */
export function queueSeekTarget(
  durations: number[],
  totalTime: number,
): { lessonIndex: number; time: number } {
  if (!durations.length) return { lessonIndex: -1, time: 0 };
  const total = queueTotalDuration(durations);
  const t = Math.max(0, Math.min(totalTime, total));
  if (t >= total) {
    const last = durations.length - 1;
    return { lessonIndex: last, time: durations[last] ?? 0 };
  }
  let acc = 0;
  for (let i = 0; i < durations.length; i++) {
    const d = durations[i] ?? 0;
    if (t < acc + d) return { lessonIndex: i, time: t - acc };
    acc += d;
  }
  const last = durations.length - 1;
  return { lessonIndex: last, time: durations[last] ?? 0 };
}

/**
 * How the player bar treats the queue:
 * - "single": opened by tapping one lesson card. The time readout and the
 *   seek slider cover only the lesson being played, even though the queue
 *   behind it still advances to the next lesson when this one ends.
 * - "playlist": started from "Phát danh sách" or "Bài yêu thích". The time
 *   readout and the seek slider cover the whole queue, so the slider can
 *   drag across lesson boundaries.
 */
export type QueueMode = "single" | "playlist";

/** Which queue mode opening a lesson puts the player in. */
export function queueModeForOpen(source: "list" | "playlist" | "favorites"): QueueMode {
  return source === "list" ? "single" : "playlist";
}

/**
 * What the player bar shows for the seek slider and the time readout.
 * - "playlist" (and the lesson is in the queue): the whole queue — total is
 *   the sum of all lessons, position is the elapsed time across the queue.
 * - "single" (or the lesson is outside the queue): only the lesson being
 *   played — total is that lesson's duration, position is the time inside it.
 */
export function queueDisplay(
  durations: number[],
  queueIndex: number,
  time: number,
  mode: QueueMode,
): { total: number; position: number; crossLesson: boolean } {
  if (mode === "playlist" && queueIndex >= 0 && durations.length > 0) {
    return {
      total: queueTotalDuration(durations),
      position: queueElapsed(durations, queueIndex, time),
      crossLesson: true,
    };
  }
  return { total: durations[queueIndex] ?? 0, position: time, crossLesson: false };
}

/**
 * Favorites saved before a merge point at a lesson that no longer exists.
 * Map each old id to its merged lesson so the star survives the merge
 * (only when the merged lesson is not already starred; never duplicates).
 * Covers the 13-group merge of 2026-11-28 and the earlier class-1/2 merge.
 */
export const MERGED_FAVORITE_IDS: Record<string, string> = {
  "bakery-bread": "shopping-10",
  "bank-coins": "doi-song-hang-ngay",
  "bibimbap": "an-uong-ngoai",
  "bulgogi": "an-uong-ngoai",
  "bulgogi-recipes": "nau-mon-han-com-thit",
  "bulgogi-recommend": "an-uong-ngoai",
  "bus": "di-lai",
  "buying-earphones": "shopping-10",
  "buying-furniture": "viec-nha",
  "cafe": "an-uong-ngoai",
  "cafe-barista": "jobs-17",
  "cafe-order": "o-quan-ca-phe",
  "cafe-order-mixup": "o-quan-ca-phe",
  "changing-bed-sheets": "viec-nha",
  "childcare-helper": "jobs-17",
  "class-1": "basic-conversation",
  "class-2": "basic-conversation",
  "cleaner": "jobs-17",
  "cleaning-with-friend": "viec-nha",
  "clothes-size-color": "shopping-10",
  "convenience-dinner": "shopping-10",
  "convenience-store": "jobs-17",
  "cooking-dinner": "nau-an-o-nha",
  "cosmetics-gift": "shopping-10",
  "cosmetics-sales": "jobs-17",
  "daiso-shopping": "shopping-10",
  "diary": "doi-song-hang-ngay",
  "doenjang-jjigae": "nau-mon-han-canh-cay",
  "empty-refrigerator": "nau-an-o-nha",
  "english-teacher": "jobs-17",
  "factory-worker": "jobs-17",
  "farm-worker": "jobs-17",
  "first-day-academy": "ngay-dau-di-lam",
  "first-day-hotel-kitchen": "ngay-dau-di-lam",
  "first-day-office": "ngay-dau-di-lam",
  "fixing-air-conditioner": "viec-nha",
  "fixing-broken-light": "viec-nha",
  "grocery-discount": "shopping-10",
  "gukbap": "an-uong-ngoai",
  "hot-apartment": "viec-nha",
  "hotel-front-desk": "jobs-17",
  "interpreter": "jobs-17",
  "job-interview": "jobs-17",
  "kimbap-picnic": "nau-mon-han-com-thit",
  "kimchi-fried-rice": "nau-mon-han-com-thit",
  "kimchi-jjigae": "nau-mon-han-canh-cay",
  "kitchen-worker": "jobs-17",
  "korean-food-first-time": "nau-an-o-nha",
  "korean-souvenirs": "shopping-10",
  "logistics-worker": "jobs-17",
  "makchang-job": "jobs-17",
  "making-cake": "nau-an-o-nha",
  "market": "di-cho",
  "medical-coordinator": "jobs-17",
  "movie": "doi-song-hang-ngay",
  "moving-new-home": "viec-nha",
  "new-plant": "viec-nha",
  "office-lunch-baekban": "o-van-phong",
  "office-tangerines": "o-van-phong",
  "organizing-room": "viec-nha",
  "pharmacy-cold-medicine": "shopping-10",
  "plane": "di-lai",
  "restaurant": "an-uong-ngoai",
  "restaurant-staff": "jobs-17",
  "restroom": "an-uong-ngoai",
  "shower-problem": "viec-nha",
  "spring": "doi-song-hang-ngay",
  "store": "di-cho",
  "supermarket-team-leader": "o-van-phong",
  "sushi-restaurant": "jobs-17",
  "takeout": "an-uong-ngoai",
  "too-much-salt": "nau-an-o-nha",
  "traditional-market": "di-cho",
  "tteokbokki": "an-uong-ngoai",
  "tteokbokki-recipes": "nau-mon-han-canh-cay",
  "used-bookstore": "shopping-10",
  "weather": "doi-song-hang-ngay",
};

/** Migrate stored favorite ids across lesson merges (see above). */
export function migrateFavorites(favorites: string[]): string[] {
  const out: string[] = [];
  for (const id of favorites) {
    const mapped = MERGED_FAVORITE_IDS[id] ?? id;
    if (!out.includes(mapped)) out.push(mapped);
  }
  return out;
}

/**
 * Queue for opening a lesson from the visible list: the whole visible list,
 * in its current order (favorites first, then the chosen length sort).
 * Opening mid-list starts at the tapped lesson; onEnded advances through
 * the rest and stops after the last one.
 */
export function visibleListQueue<T extends ShadowingLesson>(lessons: T[]): string[] {
  return lessons.map((l) => l.id);
}

/**
 * Queue of favorited lessons, in the current list order (the same favorites-first
 * + length sort the list page uses; every lesson here is a favorite, so in
 * practice this follows the chosen length sort). Empty when nothing is starred.
 */
export function buildFavoritesQueue<T extends ShadowingLesson>(
  lessons: T[],
  favorites: string[],
  order: LengthSortOrder,
): string[] {
  return sortLessons(
    lessons.filter((l) => favorites.includes(l.id)),
    favorites,
    order,
  ).map((l) => l.id);
}

/**
 * Words light up slightly before the measured onset: audio output latency plus reading
 * reaction time make an exactly-on-time highlight feel late.
 */
export const KARAOKE_LEAD = 0.08;

/** Index of the line being read at time t (stays on a line through the pause after it). */
export function activeLineIndex(lines: ShadowingLine[], t: number) {
  let lo = 0;
  let hi = lines.length - 1;
  let found = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if ((lines[mid]?.s ?? Infinity) <= t) {
      found = mid;
      lo = mid + 1;
    } else hi = mid - 1;
  }
  return found;
}

/**
 * 0..1 fill of one word at time t.
 *
 * Forced alignment sometimes compresses a long word into <0.15s (the time
 * is handed to the next word), so the karaoke fill flashes past unreadably.
 * Words of 3+ Hangul syllables get a minimum display window
 * (0.06s per syllable, capped at 0.30s) extending past the measured end;
 * the measured timings themselves are unchanged.
 */
export function wordProgress(t: number, start: number, end: number, word = "") {
  const syllables = [...word].filter((ch) => ch >= "\uAC00" && ch <= "\uD7A3").length;
  const floor = syllables >= 3 ? Math.min(0.3, 0.06 * syllables) : 0;
  const effEnd = Math.max(end, start + floor);
  if (t <= start) return 0;
  if (t >= effEnd) return 1;
  return (t - start) / Math.max(0.01, effEnd - start);
}

/** "💼 Phỏng vấn (알바 면접)" → { icon: "💼", name: "Phỏng vấn", kr: "알바 면접" }. */
export function splitTitle(title: string) {
  const m = /^(\p{Extended_Pictographic}[\uFE0F\u200D\p{Extended_Pictographic}]*)?\s*(.*?)\s*(?:\(([^()]*)\))?$/u.exec(title);
  return { icon: m?.[1] ?? "🎧", name: m?.[2] || title, kr: m?.[3] ?? "" };
}
