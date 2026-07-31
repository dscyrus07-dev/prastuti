import { createHash } from "node:crypto";
import OpenAI from "openai";
import { zodTextFormat } from "openai/helpers/zod";
import { deckSchema, generationRequestSchema } from "@/lib/deck-schema";
import { buildUserPrompt, SYSTEM_PROMPT } from "@/lib/prompt";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 120_000) {
    return Response.json({ error: "Request is too large." }, { status: 413 });
  }

  try {
    const raw = await request.json();
    const parsed = generationRequestSchema.safeParse(raw);
    if (!parsed.success) {
      return Response.json({ error: "Please complete the required brief fields.", issues: parsed.error.flatten() }, { status: 400 });
    }

    const { apiKey, model, brief } = parsed.data;
    if (!apiKey.startsWith("sk-")) {
      return Response.json({ error: "This does not look like an OpenAI API key." }, { status: 400 });
    }

    const client = new OpenAI({
      apiKey,
      maxRetries: 1,
      timeout: 55_000,
    });

    const safetyIdentifier = createHash("sha256")
      .update(request.headers.get("x-forwarded-for") ?? "anonymous")
      .digest("hex")
      .slice(0, 32);

    const response = await client.responses.parse({
      model,
      reasoning: { effort: model === "gpt-5.6-sol" ? "medium" : "low" },
      instructions: SYSTEM_PROMPT,
      input: buildUserPrompt(brief),
      safety_identifier: safetyIdentifier,
      text: {
        verbosity: "low",
        format: zodTextFormat(deckSchema, "sih_deck_plan"),
      },
    });

    if (!response.output_parsed) {
      return Response.json({ error: "The model did not return a usable deck plan." }, { status: 502 });
    }

    const deck = deckSchema.parse(response.output_parsed);
    return Response.json({ deck });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Generation failed.";
    const safeMessage = message.toLowerCase().includes("api key")
      ? "The API key was rejected. Check the key and project permissions."
      : "Deck generation failed. Please retry or use sample mode.";
    return Response.json({ error: safeMessage }, { status: 502 });
  }
}
