import { createFileRoute } from "@tanstack/react-router";

// The study app itself lives in the always-mounted iframe rendered by the root layout.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Học Từ Vựng Tiếng Hàn" },
      {
        name: "description",
        content:
          "Học từ vựng tiếng Hàn theo chủ đề với flashcard, trắc nghiệm và ôn tập lặp lại ngắt quãng.",
      },
      { property: "og:title", content: "Học Từ Vựng Tiếng Hàn" },
      {
        property: "og:description",
        content: "Flashcard, trắc nghiệm, công thức chia động từ chi tiết.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => null,
});
