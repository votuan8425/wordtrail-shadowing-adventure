import type { ShadowingLesson, ShadowingLine } from "@/data/shadowing-lessons";

export type Segment = { s: number; e: number };

/** Seek 5 seconds forward/backward, clamped to [0, duration]. */
export function skip(time: number, direction: 1 | -1, duration: number) {
  return Math.max(0, Math.min(duration, time + direction * 5));
}

/** Selected line indexes → sorted playback segments. */
export function segmentsFor(lines: ShadowingLine[], selected: number[]): Segment[] {
  return [...new Set(selected)]
    .sort((a, b) => a - b)
    .flatMap((i) => (lines[i] ? [{ s: lines[i].s, e: lines[i].e }] : []));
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

/** Favorites first, original order otherwise. */
export function sortByFavorite(lessons: ShadowingLesson[], favorites: string[]) {
  return [...lessons].sort(
    (a, b) => Number(favorites.includes(b.id)) - Number(favorites.includes(a.id)),
  );
}

export const formatTime = (t: number) =>
  `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
