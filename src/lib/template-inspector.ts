import JSZip from "jszip";

export type TemplateInspection = {
  name: string;
  slideCount: number;
  themeColors: string[];
  summary: string;
};

const HEX_PATTERN = /<a:srgbClr[^>]*val="([0-9A-Fa-f]{6})"/g;

export async function inspectPptx(file: File): Promise<TemplateInspection> {
  const zip = await JSZip.loadAsync(await file.arrayBuffer());
  const slideCount = Object.keys(zip.files).filter((name) => /^ppt\/slides\/slide\d+\.xml$/.test(name)).length;
  const themeFile = zip.file("ppt/theme/theme1.xml");
  const themeXml = themeFile ? await themeFile.async("text") : "";
  const colors = Array.from(themeXml.matchAll(HEX_PATTERN), (match) => `#${match[1].toUpperCase()}`);
  const themeColors = Array.from(new Set(colors)).slice(0, 8);
  const summary = `${file.name}; ${slideCount || "unknown"} slides; theme colors ${themeColors.join(", ") || "not detected"}`;

  return { name: file.name, slideCount, themeColors, summary };
}
