import { GatewayError, generateResponse } from "@lovable.dev/ai-gateway";

type JsonSchema = Record<string, unknown>;

/** Ask the AI for JSON matching `schema`; returns the parsed object. */
export async function generateJson<T>(opts: {
  name: string;
  instructions: string;
  prompt: string;
  schema: JsonSchema;
}): Promise<T> {
  const response = await generateResponse({
    model: "openai/gpt-6-astra",
    instructions: opts.instructions,
    input: [{ role: "user", content: opts.prompt }],
    text: { format: { type: "json_schema", name: opts.name, schema: opts.schema, strict: true } },
  });
  const text = (response.output ?? [])
    .flatMap((item) => (item.type === "message" ? item.content : []))
    .map((c) => (c.type === "output_text" ? c.text : ""))
    .join("");
  return JSON.parse(text) as T;
}

/** Turn any failure into a short Vietnamese message + HTTP status for the client. */
export function aiErrorResponse(error: unknown) {
  console.error("AI request failed", error);
  if (error instanceof GatewayError) {
    if (error.httpStatus === 429)
      return Response.json({ error: "AI đang quá tải, vui lòng thử lại sau ít phút." }, { status: 429 });
    if (error.httpStatus === 402)
      return Response.json({ error: "Đã hết lượt dùng AI. Vui lòng nạp thêm credits." }, { status: 402 });
  }
  return Response.json({ error: "AI không phản hồi, vui lòng thử lại." }, { status: 500 });
}
