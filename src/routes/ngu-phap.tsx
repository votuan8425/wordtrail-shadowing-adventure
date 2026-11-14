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
    <div className="dark relative z-10 min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-2xl px-4 pb-16 pt-5">
        <Link to="/" className="text-sm font-semibold text-muted-foreground">
          ← Về trang học
        </Link>
        <h1 className="mt-4 text-2xl font-extrabold">📘 Ngữ pháp cơ bản</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          8 điểm ngữ pháp đầu tiên, có cách dùng và ví dụ kèm phiên âm. Bấm 🔊 để nghe.
        </p>
        <div className="mt-5 space-y-3">
          {GRAMMAR_POINTS.map((point, index) => {
            const open = openId === point.id;
            return (
              <div key={point.id} className="overflow-hidden rounded-2xl border border-border bg-card">
                <button
                  onClick={() => setOpenId(open ? null : point.id)}
                  className="flex w-full items-center gap-3 px-4 py-3 text-left"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {index + 1}
                  </span>
                  <span className="flex-1 font-bold">{point.title}</span>
                  <span
                    className={`text-muted-foreground transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                  >
                    ⌄
                  </span>
                </button>
                <div
                  className="grid transition-[grid-template-rows] duration-300 ease-out"
                  style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <div className="space-y-3 px-4 pb-4">
                      <div className="rounded-lg border-l-4 border-primary bg-muted px-3 py-2 font-mono text-sm font-bold">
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
                              className="rounded-xl border border-border bg-background p-2 text-left"
                            >
                              <div className="font-bold">{kr} 🔊</div>
                              <div className="text-xs text-muted-foreground">{ro}</div>
                              <div className="text-sm text-primary">{vi}</div>
                            </button>
                          ))}
                        </div>
                      )}
                      <div className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                        Ví dụ
                      </div>
                      {point.examples.map((ex) => (
                        <div key={ex.kr} className="flex items-start gap-2 rounded-xl bg-background p-3">
                          <div className="flex-1">
                            <div className="font-semibold">{ex.kr}</div>
                            <div className="text-xs italic text-muted-foreground">{ex.ro}</div>
                            <div className="text-sm text-primary">{ex.vi}</div>
                          </div>
                          <button onClick={() => speak(ex.kr)} aria-label="Nghe" className="text-lg">
                            🔊
                          </button>
                        </div>
                      ))}
                      {point.tip && (
                        <p className="rounded-lg bg-accent px-3 py-2 text-sm text-accent-foreground">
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
