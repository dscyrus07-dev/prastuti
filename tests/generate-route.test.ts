import { describe, expect, it } from "vitest";
import { POST } from "../src/app/api/generate/route";
import { sampleBrief } from "../src/lib/sample-deck";

function request(body: BodyInit, headers: Record<string, string> = {}) {
  const init: RequestInit = {
    method: "POST",
    headers: { "content-type": "application/json", ...headers },
    body,
  };
  if (body instanceof ReadableStream) {
    (init as { duplex?: string }).duplex = "half";
  }
  return new Request("http://localhost/api/generate", init);
}

describe("POST /api/generate input handling", () => {
  it("returns 400 for malformed JSON instead of a generic failure", async () => {
    const response = await POST(request("{not json"));
    expect(response.status).toBe(400);
    const payload = await response.json();
    expect(payload.error).toMatch(/valid JSON/i);
  });

  it("returns 413 when Content-Length exceeds the cap", async () => {
    const response = await POST(
      request("{}", { "content-length": String(120_001) }),
    );
    expect(response.status).toBe(413);
  });

  it("enforces the byte cap on streamed bodies without Content-Length", async () => {
    const chunks = [new Uint8Array(100_000), new Uint8Array(30_000)];
    const stream = new ReadableStream<Uint8Array>({
      start(controller) {
        for (const chunk of chunks) controller.enqueue(chunk);
        controller.close();
      },
    });
    const response = await POST(request(stream));
    expect(response.status).toBe(413);
  });

  it("returns 400 for a brief that fails schema validation", async () => {
    const response = await POST(
      request(JSON.stringify({ apiKey: "sk-test", model: "gpt-5.6-terra", brief: {} })),
    );
    expect(response.status).toBe(400);
    const payload = await response.json();
    expect(payload.error).toMatch(/required brief fields/i);
  });

  it("returns 400 for a non-OpenAI-shaped API key before calling the model", async () => {
    const response = await POST(
      request(JSON.stringify({ apiKey: "not-an-openai-key", model: "gpt-5.6-terra", brief: sampleBrief })),
    );
    expect(response.status).toBe(400);
    const payload = await response.json();
    expect(payload.error).toMatch(/OpenAI API key/i);
  });
});
