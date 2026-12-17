import JSZip from "jszip";
import { describe, expect, it } from "vitest";
import { inspectPptx } from "../src/lib/template-inspector";

async function makePptx(slides: number, themeXml = ""): Promise<File> {
  const zip = new JSZip();
  for (let index = 1; index <= slides; index += 1) {
    zip.file(`ppt/slides/slide${index}.xml`, "<p:sld/>");
  }
  zip.file("ppt/slides/notes1.xml", "<p:notes/>");
  if (themeXml) {
    zip.file("ppt/theme/theme1.xml", themeXml);
  }
  const bytes = await zip.generateAsync({ type: "uint8array" });
  return new File([bytes as BlobPart], "template.pptx");
}

describe("inspectPptx", () => {
  it("counts slides and extracts theme colors", async () => {
    const theme = `<a:theme><a:accent1><a:srgbClr val="1a2b3c"/></a:accent1>
      <a:accent2><a:srgbClr val="ABCDEF"/></a:accent2>
      <a:accent2><a:srgbClr val="abcdef"/></a:accent2></a:theme>`;
    const inspection = await inspectPptx(await makePptx(3, theme));
    expect(inspection.slideCount).toBe(3);
    expect(inspection.themeColors).toEqual(["#1A2B3C", "#ABCDEF"]);
    expect(inspection.summary).toContain("3 slides");
  });

  it("reports no theme colors when theme1.xml is absent", async () => {
    const inspection = await inspectPptx(await makePptx(1));
    expect(inspection.slideCount).toBe(1);
    expect(inspection.themeColors).toEqual([]);
    expect(inspection.summary).toContain("not detected");
  });
});
