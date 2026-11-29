import { describe, expect, it } from "vitest";

import { nextJump, skip } from "@/lib/shadowing";

describe("Shadowing player", () => {
  it("skips 5 seconds and clamps to the track", () => {
    expect(skip(10, 1, 60)).toBe(15);
    expect(skip(3, -1, 60)).toBe(0);
    expect(skip(58, 1, 60)).toBe(60);
  });
  it("jumps between selected lines and stops after the last unless looping", () => {
    const segs = [
      { s: 2, e: 4 },
      { s: 10, e: 12 },
    ];
    expect(nextJump(3, segs, false)).toBeNull();
    expect(nextJump(5, segs, false)).toBe(10);
    expect(nextJump(13, segs, false)).toBe("stop");
    expect(nextJump(13, segs, true)).toBe(2);
  });
});
