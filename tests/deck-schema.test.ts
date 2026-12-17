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

  it("normalizes empty and whitespace-only optional brief fields to TBD", () => {
    // The form submits every key, so defaults never saw `undefined`;
    // empty strings must normalize instead of rendering blank in the deck.
    const parsed = briefSchema.parse({
      ...sampleBrief,
      problemId: "",
      organization: "   ",
      teamId: "",
      feasibility: "\n\t",
      impact: "",
    });
    expect(parsed.problemId).toBe("TBD");
    expect(parsed.organization).toBe("TBD");
    expect(parsed.teamId).toBe("TBD");
    expect(parsed.feasibility).toBe("TBD");
    expect(parsed.impact).toBe("TBD");
  });

  it("keeps supplied optional brief values unchanged", () => {
    const parsed = briefSchema.parse({ ...sampleBrief, problemId: "SIH25001" });
    expect(parsed.problemId).toBe("SIH25001");
  });
});
