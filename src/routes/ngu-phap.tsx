import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

import { GRAMMAR_POINTS } from "@/data/grammar";
import { speak } from "@/lib/speak";

export const Route = createFileRoute("/ngu-phap")({
  head: () => ({
    meta: [
      { title: "Ngữ pháp tiếng Hàn cơ bản — 은/는, 이/가, 을/를" },
      {
        name: "description",
        content:
          "Ngữ pháp tiếng Hàn sơ cấp: tiểu từ chủ đề, chủ ngữ, tân ngữ, từ để hỏi, này/kia/đó, có/không, và/với, 고 — kèm ví dụ.",
      },
      { property: "og:title", content: "Ngữ pháp tiếng Hàn cơ bản" },
      {
        property: "og:description",
        content: "Cách dùng và ví dụ cho các điểm ngữ pháp tiếng Hàn đầu tiên.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: GrammarPage,
});

function GrammarPage() {
  const [openId, setOpenId] = useState<string | null>("eun-neun");

  return (
    <div className="relative z-10 min-h-screen bg-background text-foreground">
      <div className="screen-in mx-auto max-w-2xl px-4 pb-16 pt-6">
        <Link to="/" className="text-sm font-semibold text-muted-foreground transition-colors hover:text-accent-foreground">
          ← Về trang học
        </Link>
        <h1 className="mt-4 text-2xl font-extrabold tracking-tight">📘 Ngữ pháp cơ bản</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          8 điểm ngữ pháp đầu tiên, có cách dùng và ví dụ kèm phiên âm. Bấm 🔊 để nghe.
        </p>
        <div className="mt-5 space-y-3">
          {GRAMMAR_POINTS.map((point, index) => {
            const open = openId === point.id;
            return (
              <div key={point.id} className="overflow-hidden rounded-[1.25rem] border border-border bg-card shadow-soft transition-shadow duration-200 hover:shadow-pop motion-reduce:transition-none">
                <button
                  onClick={() => setOpenId(open ? null : point.id)}
                  className="flex min-h-14 w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-accent/40 active:bg-accent/60"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {index + 1}
                  </span>
                  <span className="flex-1 font-bold">{point.title}</span>
                  <span
                    className={`text-muted-foreground transition-transform duration-300 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
                  >
                    ⌄
                  </span>
                </button>
                <div
                  className="grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none"
                  style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <div className="space-y-3 px-4 pb-4">
                      <div className="rounded-xl border-l-4 border-primary bg-accent/60 px-3.5 py-2.5 font-mono text-sm font-bold leading-relaxed">
                        {point.form}
                      </div>
                      <ul className="list-disc space-y-1 pl-5 text-sm">
                        {point.rules.map((rule) => (
                          <li key={rule}>{rule}</li>
                        ))}
                      </ul>
                      {point.table && (
                        <div className="grid grid-cols-2 gap-2">
                          {point.table.map(([kr, ro, vi]) => (
                            <button
                              key={kr}
                              onClick={() => speak(kr.split(" / ")[0] ?? kr)}
                              className="min-h-14 rounded-xl border border-border bg-background/60 p-2.5 text-left transition-[border-color,transform] duration-200 hover:border-primary/60 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"
                            >
                              <div className="font-bold">{kr} 🔊</div>
                              <div className="text-xs text-muted-foreground">{ro}</div>
                              <div className="text-sm font-medium text-accent-foreground">{vi}</div>
                            </button>
                          ))}
                        </div>
                      )}
                      <div className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                        Ví dụ
                      </div>
                      {point.examples.map((ex) => (
                        <div key={ex.kr} className="flex items-start gap-2 rounded-xl border border-border/70 bg-background/60 p-3.5">
                          <div className="flex-1">
                            <div className="font-semibold">{ex.kr}</div>
                            <div className="text-xs italic text-muted-foreground">{ex.ro}</div>
                            <div className="text-sm font-medium text-accent-foreground">{ex.vi}</div>
                          </div>
                          <button onClick={() => speak(ex.kr)} aria-label="Nghe" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-lg transition-transform duration-200 active:scale-95 motion-reduce:transition-none">
                            🔊
                          </button>
                        </div>
                      ))}
                      {point.tip && (
                        <p className="rounded-xl bg-accent px-3.5 py-2.5 text-sm leading-relaxed text-accent-foreground">
                          💡 {point.tip}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
