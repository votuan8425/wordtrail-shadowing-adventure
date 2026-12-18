import { createFileRoute } from "@tanstack/react-router";

// The study app itself lives in the always-mounted iframe rendered by the root layout.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Wordtrail — Học tiếng Hàn: từ vựng, luyện đề TOPIK I, shadowing" },
      {
        name: "description",
        content:
          "Học từ vựng tiếng Hàn theo chủ đề với flashcard, trắc nghiệm, ôn tập lặp lại ngắt quãng, luyện đề TOPIK I và shadowing.",
      },
      { property: "og:title", content: "Wordtrail — Học tiếng Hàn" },
      {
        property: "og:description",
        content: "Từ vựng, ngữ pháp, luyện đề TOPIK I và shadowing trong một app học mỗi ngày.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => null,
});
