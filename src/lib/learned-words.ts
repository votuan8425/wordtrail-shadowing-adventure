// Words the study app marks as learned live in localStorage under this key:
// { [korean]: { vi: string; t?: topic; d: "YYYY-MM-DD" } }
export type LearnedEntry = { vi: string; t?: string; d?: string };
export type LearnedMap = Record<string, LearnedEntry>;

export function readLearned(): LearnedMap {
  try {
    return JSON.parse(localStorage.getItem("kr_learned_vi") || "{}") as LearnedMap;
  } catch {
    return {};
  }
}

export function todayKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

/** Seeded PRNG so the same day always yields the same 3 words. */
function mulberry32(seed: number) {
  let t = seed >>> 0;
  return () => {
    t |= 0;
    t = (t + 0x6d2b79f5) | 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export function pickDailyWords(learned: LearnedMap, day = todayKey()) {
  const entries = Object.entries(learned);
  if (entries.length < 3) return [];
  let seed = 0;
  for (const ch of day) seed = (seed * 31 + ch.charCodeAt(0)) | 0;
  const rand = mulberry32(seed);
  const list = [...entries];
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = list[i]!;
    list[i] = list[j]!;
    list[j] = tmp;
  }
  return list.slice(0, 3).map(([kr, v]) => ({ kr, vi: v.vi, topic: v.t }));
}

/** Words learned within the last 7 days (today included). */
export function wordsThisWeek(learned: LearnedMap, now = new Date()) {
  const from = new Date(now);
  from.setDate(from.getDate() - 6);
  const cutoff = from.toISOString().slice(0, 10);
  return Object.entries(learned)
    .filter(([, v]) => (v.d ?? "") >= cutoff)
    .map(([kr, v]) => ({ kr, vi: v.vi }));
}
