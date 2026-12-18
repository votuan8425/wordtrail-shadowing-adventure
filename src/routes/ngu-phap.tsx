import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type CSSProperties } from "react";
import {
  ArrowLeft,
  BookOpen,
  Check,
  ChevronDown,
  CircleHelp,
  GraduationCap,
  Lightbulb,
  Link2,
  ListChecks,
  MapPin,
  Package,
  Plus,
  Repeat,
  Sparkles,
  Tag,
  User,
  Volume2,
  type LucideIcon,
} from "lucide-react";

import { GRAMMAR_POINTS } from "@/data/grammar";
import { speak } from "@/lib/speak";

export const Route = createFileRoute("/ngu-phap")({
  head: () => ({
    meta: [
      { title: "Ngữ pháp tiếng Hàn cơ bản – 은/는, 이/가, 을/를" },
      {
        name: "description",
        content:
          "Ngữ pháp tiếng Hàn sơ cấp: tiểu từ chủ đề, là 이에요/입니다, chủ ngữ, tân ngữ, và/với, 고, này/kia/đó, có/không, từ để hỏi — kèm ví dụ.",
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

// Icon + màu mềm riêng cho từng điểm ngữ pháp (đồng bộ hệ icon của app học từ).
const POINT_META: Record<string, { icon: LucideIcon; color: string }> = {
  "eun-neun": { icon: Tag, color: "#b5546d" },
  ieyo: { icon: BookOpen, color: "#47806f" },
  "i-ga": { icon: User, color: "#4a7fb5" },
  question: { icon: CircleHelp, color: "#c99322" },
  "this-that": { icon: MapPin, color: "#47806f" },
  have: { icon: Package, color: "#7463ad" },
  "eul-reul": { icon: Link2, color: "#c26a45" },
  "and-with": { icon: Plus, color: "#57804a" },
  go: { icon: Repeat, color: "#6478ad" },
};

function tileStyle(color: string): CSSProperties {
  return {
    backgroundColor: `color-mix(in srgb, ${color} 16%, var(--card))`,
    color: `color-mix(in srgb, ${color} 80%, var(--foreground))`,
  };
}

function SectionLabel({ icon: Icon, children }: { icon: LucideIcon; children: string }) {
  return (
    <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.09em] text-muted-foreground">
      <Icon className="h-4 w-4 text-accent-foreground" strokeWidth={1.8} aria-hidden />
      {children}
    </div>
  );
}

function GrammarPage() {
  const [openId, setOpenId] = useState<string | null>("eun-neun");
  const exampleCount = GRAMMAR_POINTS.reduce((sum, point) => sum + point.examples.length, 0);

  return (
    <div className="relative z-10 min-h-screen bg-background text-foreground">
      <div className="screen-in mx-auto max-w-2xl px-4 pb-16 pt-6">
        <Link
          to="/"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold shadow-soft transition-[transform,border-color] duration-200 hover:border-foreground/25 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"
        >
          <ArrowLeft className="h-[18px] w-[18px]" strokeWidth={1.8} aria-hidden />
          Về trang học
        </Link>

        {/* Hero tổng quan */}
        <header className="mt-5 rounded-[26px] border border-border bg-gradient-to-br from-card to-accent/50 p-5 shadow-pop">
          <div className="flex items-center gap-4">
            <span
              className="flex h-[57px] w-[57px] shrink-0 items-center justify-center rounded-[18px]"
              style={tileStyle("#9468ad")}
            >
              <BookOpen className="h-[29px] w-[29px]" strokeWidth={1.8} aria-hidden />
            </span>
            <div className="min-w-0">
              <div className="text-xs font-extrabold uppercase tracking-[0.09em] text-accent-foreground">
                Wordtrail · Ngữ pháp
              </div>
              <h1 className="mt-0.5 text-2xl font-extrabold tracking-tight">Ngữ pháp cơ bản</h1>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {GRAMMAR_POINTS.length} điểm ngữ pháp đầu tiên, có cách dùng và ví dụ kèm phiên âm
                Việt gần đúng theo phát âm thật (lược dấu chấm cuối câu). Patchim là phụ âm cuối
                của âm tiết. Chạm nút nghe để nghe phát âm.
              </p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-[13px] font-semibold">
              <GraduationCap
                className="h-4 w-4 text-accent-foreground"
                strokeWidth={1.8}
                aria-hidden
              />
              {GRAMMAR_POINTS.length} điểm ngữ pháp
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-[13px] font-semibold">
              <Sparkles className="h-4 w-4 text-accent-foreground" strokeWidth={1.8} aria-hidden />
              {exampleCount} câu ví dụ
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-[13px] font-semibold">
              <Volume2 className="h-4 w-4 text-accent-foreground" strokeWidth={1.8} aria-hidden />
              Nghe phát âm từng câu
            </span>
          </div>
        </header>

        {/* Lộ trình các điểm ngữ pháp: trục số thứ tự + thẻ mở rộng */}
        <div className="relative mt-6">
          <div aria-hidden className="absolute bottom-6 left-[17px] top-6 w-px bg-border" />
          <div className="space-y-3.5">
            {GRAMMAR_POINTS.map((point, index) => {
              const open = openId === point.id;
              const meta = POINT_META[point.id] ?? { icon: BookOpen, color: "#9468ad" };
              const PointIcon = meta.icon;
              return (
                <div key={point.id} className="relative flex gap-3">
                  <span
                    aria-hidden
                    className={`z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-[13px] font-extrabold tabular-nums transition-colors duration-200 motion-reduce:transition-none ${
                      open
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-muted-foreground"
                    }`}
                  >
                    {index + 1}
                  </span>
                  <div
                    className={`min-w-0 flex-1 overflow-hidden rounded-[22px] border bg-card transition-[border-color,box-shadow] duration-200 motion-reduce:transition-none ${
                      open ? "border-primary/60 shadow-pop" : "border-border shadow-soft"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenId(open ? null : point.id)}
                      aria-expanded={open}
                      className="flex min-h-16 w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-accent/40 active:bg-accent/60 motion-reduce:transition-none"
                    >
                      <span
                        className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-[14px]"
                        style={tileStyle(meta.color)}
                      >
                        <PointIcon className="h-6 w-6" strokeWidth={1.8} aria-hidden />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-bold leading-snug">{point.title}</span>
                        <span className="mt-0.5 block truncate text-[13px] font-medium text-muted-foreground">
                          {point.form}
                        </span>
                      </span>
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-background/60 text-muted-foreground transition-transform duration-300 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
                      >
                        <ChevronDown className="h-5 w-5" strokeWidth={1.8} aria-hidden />
                      </span>
                    </button>
                    <div
                      className="grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none"
                      style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
                      aria-hidden={!open}
                      inert={!open}
                    >
                      <div className="overflow-hidden">
                        <div className="space-y-5 border-t border-border/70 px-4 pb-5 pt-4">
                          <section className="space-y-2.5">
                            <SectionLabel icon={BookOpen}>Cấu trúc</SectionLabel>
                            <div className="rounded-2xl border border-border border-l-4 border-l-primary bg-accent/50 px-4 py-3.5 text-center font-mono text-[15px] font-bold leading-relaxed">
                              {point.form}
                            </div>
                          </section>

                          <section className="space-y-2.5">
                            <SectionLabel icon={ListChecks}>Cách dùng</SectionLabel>
                            <ul className="space-y-2">
                              {point.rules.map((rule) => (
                                <li
                                  key={rule}
                                  className="flex items-start gap-2.5 text-sm leading-relaxed"
                                >
                                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                                    <Check className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden />
                                  </span>
                                  <span>{rule}</span>
                                </li>
                              ))}
                            </ul>
                          </section>

                          {point.table && (
                            <section className="space-y-2.5">
                              <SectionLabel icon={Sparkles}>Bảng từ</SectionLabel>
                              <div className="grid grid-cols-2 gap-2.5">
                                {point.table.map(([kr, ro, vi]) => (
                                  <button
                                    type="button"
                                    key={kr}
                                    onClick={() => speak(kr.split(" / ")[0] ?? kr)}
                                    aria-label={`Nghe phát âm ${kr}`}
                                    className="min-h-16 rounded-2xl border border-border bg-background/60 p-3 text-left transition-[border-color,transform] duration-200 hover:border-primary/60 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"
                                  >
                                    <span className="flex items-center justify-between gap-2">
                                      <span className="font-bold leading-snug" lang="ko">
                                        {kr}
                                      </span>
                                      <Volume2
                                        className="h-[18px] w-[18px] shrink-0 text-accent-foreground"
                                        strokeWidth={1.8}
                                        aria-hidden
                                      />
                                    </span>
                                    <span className="mt-0.5 block text-xs italic text-muted-foreground">
                                      {ro}
                                    </span>
                                    <span className="mt-0.5 block text-sm font-medium text-accent-foreground">
                                      {vi}
                                    </span>
                                  </button>
                                ))}
                              </div>
                            </section>
                          )}

                          <section className="space-y-2.5">
                            <SectionLabel icon={Sparkles}>Ví dụ</SectionLabel>
                            <div className="space-y-2.5">
                              {point.examples.map((ex) => (
                                <div
                                  key={ex.kr}
                                  className="rounded-2xl border border-border/70 bg-background/60 p-4"
                                >
                                  <div className="text-[17px] font-bold leading-relaxed" lang="ko">
                                    {ex.kr}
                                  </div>
                                  <div className="mt-1.5 flex flex-wrap items-center gap-2">
                                    <span className="rounded-full border border-border bg-card px-2.5 py-0.5 text-xs font-medium italic text-muted-foreground">
                                      {ex.ro}
                                    </span>
                                  </div>
                                  <div className="mt-2 text-sm font-medium leading-relaxed text-accent-foreground">
                                    {ex.vi}
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => speak(ex.kr)}
                                    aria-label={`Nghe phát âm: ${ex.kr}`}
                                    className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-accent px-4 py-2 text-sm font-bold text-accent-foreground transition-transform duration-200 active:scale-95 motion-reduce:transition-none motion-reduce:active:scale-100"
                                  >
                                    <Volume2
                                      className="h-[18px] w-[18px]"
                                      strokeWidth={1.8}
                                      aria-hidden
                                    />
                                    Nghe
                                  </button>
                                </div>
                              ))}
                            </div>
                          </section>

                          {point.tip && (
                            <div className="flex items-start gap-3 rounded-2xl bg-accent px-4 py-3.5 text-sm leading-relaxed text-accent-foreground">
                              <Lightbulb
                                className="mt-0.5 h-5 w-5 shrink-0"
                                strokeWidth={1.8}
                                aria-hidden
                              />
                              <p>{point.tip}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Học xong {GRAMMAR_POINTS.length} điểm này là bạn đã dựng được những câu tiếng Hàn đầu tiên
          rồi.
        </p>
      </div>
    </div>
  );
}
