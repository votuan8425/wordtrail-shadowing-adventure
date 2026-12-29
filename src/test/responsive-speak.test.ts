// Hồi quy responsive + nút nghe (2026-12-18): thanh điều hướng dưới bị lệch
// nửa màn hình vì animation screen-in của #app>* đè translateX(-50%);
// pill phạm vi luyện đề tràn thẻ ở màn hẹp; nút loa bị nuốt tiếng trên
// iOS Safari/Brave vì cancel() rồi speak() đồng bộ.
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { describe, expect, it, vi } from "vitest";

import { speak } from "@/lib/speak";

const require = createRequire(import.meta.url);
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const { JSDOM, VirtualConsole } = require("jsdom") as any;
const html = readFileSync(resolve("public/hoc-tieng-han.html"), "utf8");

describe("responsive CSS", () => {
  it("bottom nav giữ animation nav-in, không bị screen-in đè transform", () => {
    expect(html).toContain("#app>.bottom-nav{animation:nav-in");
    expect(html).toMatch(/\.bottom-nav\{position:fixed;left:50%;transform:translateX\(-50%\);/);
  });

  it("màn có bottom nav nổi có padding đáy đủ lớn + safe-area, thẻ cuối không bị che", () => {
    for (const cls of ["page-wrap", "home-wrap", "exam-wrap", "conj-wrap"]) {
      const rule = html.match(new RegExp(`\\.${cls}\\{padding-bottom:[^}]+\\}`))?.[0] ?? "";
      expect(rule, cls).toContain("140px");
      expect(rule, cls).toContain("env(safe-area-inset-bottom");
    }
    expect(html).toContain("scroll-padding-bottom:calc(116px + env(safe-area-inset-bottom");
  });

  it("thẻ luyện chia: nút Lý thuyết/Luyện xếp dọc full-width, không vỡ dòng chữ", () => {
    const actions = html.match(/\.conj-form-actions\{[^}]+\}/)?.[0] ?? "";
    expect(actions).toContain("flex-direction:column");
    const btn = html.match(/\.conj-form-actions button\{[^}]+\}/)?.[0] ?? "";
    expect(btn).toContain("width:100%");
    expect(btn).toContain("white-space:nowrap");
  });

  it("pill phạm vi luyện đề co/wrap được trong thẻ 2 cột màn hẹp", () => {
    const pill = html.match(/\.exam-range-pill\{[^}]+\}/)?.[0] ?? "";
    expect(pill).toContain("min-width:0");
    expect(pill).not.toContain("white-space:nowrap");
    expect(pill).not.toContain("flex-shrink:0");
  });
});

describe("nút nghe không cancel khi chưa phát (iOS nuốt utterance)", () => {
  it("hoc-tieng-han speak(): không speaking thì speak ngay, không cancel", async () => {
    const calls: string[] = [];
    const dom = new JSDOM(html, {
      url: "https://example.test/hoc-tieng-han.html",
      runScripts: "dangerously",
      pretendToBeVisual: true,
      virtualConsole: new VirtualConsole(),
      beforeParse(window: Window & typeof globalThis) {
        window.scrollTo = () => {};
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (window as any).__mock = { speaking: false, pending: false, paused: false };
        Object.defineProperty(window, "speechSynthesis", {
          value: {
            getVoices: () => [{ lang: "ko-KR", name: "Yuna", localService: true }],
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            get speaking() { return (window as any).__mock.speaking; },
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            get pending() { return (window as any).__mock.pending; },
            paused: false,
            cancel() { calls.push("cancel"); },
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            speak(u: any) { calls.push("speak:" + u.text); },
            resume() {},
            addEventListener() {},
          },
        });
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (window as any).SpeechSynthesisUtterance = class {
          text: string;
          constructor(t: string) { this.text = t; }
        };
      },
    });
    const w = dom.window;
    w.eval("speak('방금 도착했어요.')");
    expect(calls).toEqual(["speak:방금 도착했어요."]);

    // Đang phát câu cũ: cancel trước, chờ một nhịp rồi mới phát câu mới.
    calls.length = 0;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (w as any).__mock.speaking = true;
    w.eval("speak('전화가 방금 왔어요.')");
    expect(calls).toEqual(["cancel"]);
    await new Promise((r) => setTimeout(r, 160));
    expect(calls).toEqual(["cancel", "speak:전화가 방금 왔어요."]);
  });

  it("React speak(): cùng quy tắc cancel", async () => {
    const calls: string[] = [];
    const mock = { speaking: false, pending: false, paused: false };
    vi.stubGlobal("speechSynthesis", {
      getVoices: () => [{ lang: "ko-KR", name: "Yuna", localService: true }],
      get speaking() { return mock.speaking; },
      get pending() { return mock.pending; },
      paused: false,
      cancel: () => calls.push("cancel"),
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      speak: (u: any) => calls.push("speak:" + u.text),
      resume: () => {},
    });
    vi.stubGlobal(
      "SpeechSynthesisUtterance",
      class {
        text: string;
        lang = "";
        rate = 1;
        voice: unknown;
        constructor(t: string) { this.text = t; }
      },
    );
    try {
      speak("방금 도착했어요.");
      expect(calls).toEqual(["speak:방금 도착했어요."]);
      calls.length = 0;
      mock.speaking = true;
      speak("전화가 방금 왔어요.");
      expect(calls).toEqual(["cancel"]);
      await new Promise((r) => setTimeout(r, 160));
      expect(calls).toEqual(["cancel", "speak:전화가 방금 왔어요."]);
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
