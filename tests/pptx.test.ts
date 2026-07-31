import JSZip from "jszip";
import { describe, expect, it } from "vitest";
import { createPresentation } from "../src/lib/pptx";
import { sampleBrief, sampleDeck } from "../src/lib/sample-deck";

describe("PowerPoint renderer", () => {
  it("writes a non-empty six-slide PPTX package", async () => {
    const output = await createPresentation(sampleDeck, sampleBrief).write({ outputType: "nodebuffer" });
    const bytes = output instanceof Uint8Array ? output : new Uint8Array(output as ArrayBuffer);
    expect(bytes.byteLength).toBeGreaterThan(20_000);

    const zip = await JSZip.loadAsync(bytes);
    const slides = Object.keys(zip.files).filter((name) => /^ppt\/slides\/slide\d+\.xml$/.test(name));
    expect(slides).toHaveLength(6);
    expect(zip.file("ppt/presentation.xml")).not.toBeNull();
  }, 30_000);
});
