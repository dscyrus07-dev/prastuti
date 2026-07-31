import { describe, expect, it } from "vitest";
import { briefSchema, deckSchema } from "../src/lib/deck-schema";
import { sampleBrief, sampleDeck } from "../src/lib/sample-deck";
import { buildUserPrompt } from "../src/lib/prompt";

describe("deck contracts", () => {
  it("accepts the bundled sample brief and six-slide deck", () => {
    expect(briefSchema.parse(sampleBrief)).toEqual(sampleBrief);
    expect(deckSchema.parse(sampleDeck).slides).toHaveLength(6);
  });

  it("keeps the complete brief in the model prompt", () => {
    const prompt = buildUserPrompt(sampleBrief);
    expect(prompt).toContain(sampleBrief.problemTitle);
    expect(prompt).toContain(sampleBrief.technicalApproach);
    expect(prompt).toContain("Return the structured deck only");
  });

  it("rejects a deck with fewer than six slides", () => {
    const invalid = { ...sampleDeck, slides: sampleDeck.slides.slice(0, 5) };
    expect(deckSchema.safeParse(invalid).success).toBe(false);
  });
});
