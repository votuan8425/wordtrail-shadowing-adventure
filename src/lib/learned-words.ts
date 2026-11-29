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
