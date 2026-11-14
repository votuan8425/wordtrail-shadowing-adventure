import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const Body = z.object({
  words: z
    .array(z.object({ kr: z.string().min(1).max(60), vi: z.string().max(200) }))
    .min(1)
    .max(5),
});

type Story = { title: string; sentences: { kr: string; vi: string }[] };

export const Route = createFileRoute("/api/story")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const parsed = Body.safeParse(await request.json().catch(() => null));
        if (!parsed.success) return Response.json({ error: "Dữ liệu không hợp lệ" }, { status: 400 });
        const { generateJson, aiErrorResponse } = await import("@/lib/ai-json.server");
        const list = parsed.data.words.map((w) => `${w.kr} (${w.vi})`).join(", ");
        try {
          const story = await generateJson<Story>({
            name: "daily_story",
            instructions:
              "Bạn là giáo viên tiếng Hàn cho người Việt mới học (trình độ sơ cấp, TOPIK I). Viết truyện ngắn vui, dễ hiểu, câu ngắn, dùng đuôi lịch sự -아요/어요.",
            prompt: `Viết một câu chuyện ngắn 5–6 câu bằng tiếng Hàn sơ cấp, có dùng đủ cả các từ sau: ${list}. Mỗi câu kèm bản dịch tiếng Việt tự nhiên. Đặt một tiêu đề ngắn bằng tiếng Việt. Trả về JSON.`,
            schema: {
              type: "object",
              additionalProperties: false,
              required: ["title", "sentences"],
              properties: {
                title: { type: "string" },
                sentences: {
                  type: "array",
                  items: {
                    type: "object",
                    additionalProperties: false,
                    required: ["kr", "vi"],
                    properties: { kr: { type: "string" }, vi: { type: "string" } },
                  },
                },
              },
            },
          });
          return Response.json(story);
        } catch (error) {
          return aiErrorResponse(error);
        }
      },
    },
  },
});
