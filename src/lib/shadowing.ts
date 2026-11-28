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
export function nextJump(time: number, segments: Segment[], loop: boolean): number | "stop" | null {
  if (!segments.length) return null;
  if (segments.findIndex((seg) => time >= seg.s - 0.04 && time < seg.e - 0.025) >= 0) return null;
  const next = segments.find((seg) => seg.s > time);
  if (next) return next.s;
  return loop ? (segments[0]?.s ?? "stop") : "stop";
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

export const formatTime = (t: number) =>
  `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;

/** Playback speeds offered by the player, in slider order. */
export const PLAYBACK_RATES = [0.25, 0.5, 0.75, 1, 1.25, 1.5] as const;
export type PlaybackRate = (typeof PLAYBACK_RATES)[number];

/** Next speed in the cycle (wraps from 1.5× back to 0.25×). */
export function nextPlaybackRate(rate: number): PlaybackRate {
  const i = PLAYBACK_RATES.indexOf(rate as PlaybackRate);
  return PLAYBACK_RATES[(i + 1) % PLAYBACK_RATES.length]!;
}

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

/** 0..1 fill of one word at time t. */
export function wordProgress(t: number, start: number, end: number) {
  if (t <= start) return 0;
  if (t >= end) return 1;
  return (t - start) / Math.max(0.01, end - start);
}

/** "💼 Phỏng vấn (알바 면접)" → { icon: "💼", name: "Phỏng vấn", kr: "알바 면접" }. */
export function splitTitle(title: string) {
  const m = /^(\p{Extended_Pictographic}[\uFE0F\u200D\p{Extended_Pictographic}]*)?\s*(.*?)\s*(?:\(([^()]*)\))?$/u.exec(title);
  return { icon: m?.[1] ?? "🎧", name: m?.[2] || title, kr: m?.[3] ?? "" };
}
