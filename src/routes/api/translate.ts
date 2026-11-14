import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const Body = z.object({
  words: z
    .array(z.object({ kr: z.string().min(1).max(60), vi: z.string().max(200) }))
    .min(1)
    .max(30),
});

type Passage = { title: string; sentences: { vi: string; kr: string; note: string }[] };

export const Route = createFileRoute("/api/translate")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const parsed = Body.safeParse(await request.json().catch(() => null));
        if (!parsed.success) return Response.json({ error: "Dữ liệu không hợp lệ" }, { status: 400 });
        const { generateJson, aiErrorResponse } = await import("@/lib/ai-json.server");
        const list = parsed.data.words.map((w) => `${w.kr} (${w.vi})`).join(", ");
        try {
          const passage = await generateJson<Passage>({
            name: "translation_passage",
            instructions:
              "Bạn là giáo viên tiếng Hàn cho người Việt mới học (trình độ sơ cấp, TOPIK I). Câu ngắn, ngữ pháp cơ bản, đuôi lịch sự -아요/어요 hoặc -ㅂ니다.",
            prompt: `Viết một đoạn văn liền mạch đúng 7 câu về một chủ đề đời thường, dùng càng nhiều càng tốt các từ sau: ${list}. Với mỗi câu trả về: "vi" là câu tiếng Việt để người học dịch, "kr" là câu tiếng Hàn đáp án, "note" là một ghi chú ngắn bằng tiếng Việt về từ vựng hoặc ngữ pháp đáng chú ý trong câu (để trống nếu không có). Đặt tiêu đề ngắn bằng tiếng Việt. Trả về JSON.`,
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
                    required: ["vi", "kr", "note"],
                    properties: {
                      vi: { type: "string" },
                      kr: { type: "string" },
                      note: { type: "string" },
                    },
                  },
                },
              },
            },
          });
          return Response.json(passage);
        } catch (error) {
          return aiErrorResponse(error);
        }
      },
    },
  },
});
