import pptxgen from "pptxgenjs";
import type { DeckBrief, DeckPlan } from "./deck-schema";

const INK = "0B1220";
const PAPER = "F5F7FA";
const MUTED = "667085";
const RULE = "D6DCE5";
const WHITE = "FFFFFF";
const FONT = "Aptos";
const DISPLAY = "Aptos Display";

function hex(value: string) {
  return value.replace("#", "").toUpperCase();
}

function addFooter(slide: pptxgen.Slide, number: number, brief: DeckBrief, dark = false) {
  const color = dark ? "AAB4C3" : MUTED;
  slide.addText(`${brief.teamName}  |  ${brief.problemId}`, {
    x: 0.55, y: 7.16, w: 5.6, h: 0.18, fontFace: FONT, fontSize: 7.5, color,
    margin: 0, breakLine: false,
  });
  slide.addText(String(number).padStart(2, "0"), {
    x: 12.25, y: 7.12, w: 0.5, h: 0.22, fontFace: FONT, fontSize: 8.5,
    bold: true, align: "right", color, margin: 0,
  });
}

function addKicker(slide: pptxgen.Slide, text: string, accent: string, dark = false) {
  slide.addShape("rect", { x: 0.55, y: 0.44, w: 0.09, h: 0.09, fill: { color: accent }, line: { color: accent } });
  slide.addText(text.toUpperCase(), {
    x: 0.75, y: 0.38, w: 2.4, h: 0.2, fontFace: FONT, fontSize: 8.5, bold: true,
    color: dark ? "D7DEE8" : MUTED, charSpacing: 1.4, margin: 0,
  });
}

function addClaim(slide: pptxgen.Slide, claim: string, dark = false, width = 11.8) {
  slide.addText(claim, {
    x: 0.55, y: 0.77, w: width, h: 0.75, fontFace: DISPLAY, fontSize: 25,
    bold: true, color: dark ? WHITE : INK, breakLine: false, margin: 0,
    fit: "shrink", valign: "middle",
  });
}

function addLabel(slide: pptxgen.Slide, text: string, x: number, y: number, w: number, color = MUTED) {
  slide.addText(text.toUpperCase(), {
    x, y, w, h: 0.2, fontFace: FONT, fontSize: 8, bold: true, charSpacing: 1.2,
    color, margin: 0,
  });
}

function addWrapped(slide: pptxgen.Slide, text: string, x: number, y: number, w: number, h: number, options: pptxgen.TextPropsOptions = {}) {
  slide.addText(text, {
    x, y, w, h, fontFace: FONT, fontSize: 12, color: INK, margin: 0,
    breakLine: false, valign: "middle", fit: "shrink", ...options,
  });
}

function addCover(pptx: pptxgen, deck: DeckPlan, brief: DeckBrief) {
  const slide = pptx.addSlide();
  const accent = hex(deck.visualDirection.accent);
  slide.background = { color: INK };
  slide.addShape("rect", { x: 0, y: 0, w: 0.18, h: 7.5, fill: { color: accent }, line: { color: accent } });
  slide.addText("SMART INDIA HACKATHON", {
    x: 0.7, y: 0.58, w: 4.2, h: 0.28, fontFace: FONT, fontSize: 10, bold: true,
    color: "B7C1CF", charSpacing: 1.8, margin: 0,
  });
  slide.addText(deck.slides[0].claim, {
    x: 0.7, y: 1.35, w: 8.2, h: 1.8, fontFace: DISPLAY, fontSize: 38, bold: true,
    color: WHITE, margin: 0, fit: "shrink", valign: "middle",
  });
  slide.addText(deck.slides[0].subtitle, {
    x: 0.72, y: 3.35, w: 7.4, h: 0.48, fontFace: FONT, fontSize: 15,
    color: "C5CEDA", margin: 0, fit: "shrink",
  });
  slide.addShape("line", { x: 9.15, y: 0.75, w: 0, h: 5.95, line: { color: "364152", width: 1 } });
  addLabel(slide, "PROJECT", 9.55, 1.05, 2.4, "98A2B3");
  addWrapped(slide, brief.projectTitle, 9.55, 1.32, 2.9, 0.45, { color: WHITE, fontSize: 18, bold: true });
  const metadata = [
    ["Problem ID", brief.problemId], ["Theme", brief.theme], ["Category", brief.category],
    ["Team", brief.teamName], ["Team ID", brief.teamId],
  ];
  metadata.forEach(([label, value], index) => {
    const y = 2.15 + index * 0.72;
    addLabel(slide, label, 9.55, y, 2.2, "7F8A9A");
    addWrapped(slide, value, 9.55, y + 0.22, 2.9, 0.35, { color: "E7ECF2", fontSize: 10.5 });
  });
  addFooter(slide, 1, brief, true);
}

function addSolution(pptx: pptxgen, deck: DeckPlan, brief: DeckBrief) {
  const slide = pptx.addSlide();
  const data = deck.slides[1];
  const accent = hex(deck.visualDirection.accent);
  slide.background = { color: PAPER };
  addKicker(slide, "Proposed solution", accent);
  addClaim(slide, data.claim);
  addWrapped(slide, data.thesis, 0.58, 1.65, 12.1, 0.55, { fontSize: 15, bold: true, color: hex(deck.visualDirection.primary) });
  slide.addShape("line", { x: 6.65, y: 2.55, w: 0, h: 3.85, line: { color: RULE, width: 1 } });
  addLabel(slide, "Where the current flow breaks", 0.58, 2.52, 5.45);
  addLabel(slide, "What changes in the proposed flow", 7.02, 2.52, 5.45, accent);
  data.painPoints.forEach((item, index) => {
    const y = 2.92 + index * 0.9;
    slide.addText(String(index + 1).padStart(2, "0"), { x: 0.58, y, w: 0.42, h: 0.27, fontFace: FONT, fontSize: 9, bold: true, color: MUTED, margin: 0 });
    addWrapped(slide, item, 1.12, y - 0.03, 4.95, 0.46, { fontSize: 13 });
    slide.addShape("line", { x: 1.12, y: y + 0.54, w: 4.9, h: 0, line: { color: RULE, width: 0.8 } });
  });
  data.differentiators.forEach((item, index) => {
    const y = 2.88 + index * 0.9;
    slide.addShape("rect", { x: 7.03, y, w: 0.08, h: 0.5, fill: { color: accent }, line: { color: accent } });
    addWrapped(slide, item, 7.35, y - 0.02, 5.0, 0.52, { fontSize: 13, bold: true });
  });
  addFooter(slide, 2, brief);
}

function addTechnical(pptx: pptxgen, deck: DeckPlan, brief: DeckBrief) {
  const slide = pptx.addSlide();
  const data = deck.slides[2];
  const accent = hex(deck.visualDirection.accent);
  slide.background = { color: WHITE };
  addKicker(slide, "Technical approach", accent);
  addClaim(slide, data.claim);
  addLabel(slide, "System flow", 0.58, 1.68, 2.2);
  const positions = new Map<string, { x: number; y: number }>();
  const count = data.components.length;
  data.components.forEach((component, index) => {
    const topRow = index < Math.ceil(count / 2);
    const rowIndex = topRow ? index : index - Math.ceil(count / 2);
    const rowCount = topRow ? Math.ceil(count / 2) : Math.floor(count / 2);
    const width = Math.min(2.65, 10.7 / rowCount);
    const gap = 0.28;
    const total = rowCount * width + (rowCount - 1) * gap;
    const x = 0.58 + (11.0 - total) / 2 + rowIndex * (width + gap);
    const y = topRow ? 2.02 : 3.35;
    positions.set(component.id, { x: x + width / 2, y: y + 0.48 });
    const fill = component.role === "data" ? "EAF0F8" : component.role === "user" ? "FFF0EA" : "F4F6F9";
    slide.addShape("roundRect", { x, y, w: width, h: 0.95, fill: { color: fill }, line: { color: component.role === "user" ? accent : "C8D0DB", width: 1 } });
    addWrapped(slide, component.label, x + 0.15, y + 0.1, width - 0.3, 0.25, { fontSize: 11, bold: true, align: "center" });
    addWrapped(slide, component.detail, x + 0.15, y + 0.4, width - 0.3, 0.36, { fontSize: 8.5, color: MUTED, align: "center" });
  });
  data.flows.forEach((flow) => {
    const from = positions.get(flow.from);
    const to = positions.get(flow.to);
    if (!from || !to) return;
    slide.addShape("line", { x: from.x, y: from.y, w: to.x - from.x, h: to.y - from.y, line: { color: "8A94A3", width: 1, beginArrowType: "none", endArrowType: "triangle" } });
  });
  addLabel(slide, "Core prototype task", 0.58, 5.02, 2.8);
  const stepWidth = 11.9 / data.prototypeSteps.length;
  data.prototypeSteps.forEach((step, index) => {
    const x = 0.58 + index * stepWidth;
    slide.addShape("ellipse", { x, y: 5.42, w: 0.32, h: 0.32, fill: { color: accent }, line: { color: accent } });
    slide.addText(String(index + 1), { x, y: 5.42, w: 0.32, h: 0.32, fontFace: FONT, fontSize: 9, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0 });
    addWrapped(slide, step, x + 0.45, 5.33, stepWidth - 0.58, 0.5, { fontSize: 10.5, bold: true });
    if (index < data.prototypeSteps.length - 1) {
      slide.addShape("line", { x: x + stepWidth - 0.28, y: 5.58, w: 0.22, h: 0, line: { color: RULE, width: 1.2 } });
    }
  });
  addFooter(slide, 3, brief);
}

function addFeasibility(pptx: pptxgen, deck: DeckPlan, brief: DeckBrief) {
  const slide = pptx.addSlide();
  const data = deck.slides[3];
  const accent = hex(deck.visualDirection.accent);
  slide.background = { color: PAPER };
  addKicker(slide, "Feasibility and viability", accent);
  addClaim(slide, data.claim);
  addLabel(slide, "Implementation gates", 0.58, 1.72, 3.4);
  addLabel(slide, "Risks that can stop adoption", 7.25, 1.72, 4.8);
  const railX = 0.82;
  slide.addShape("line", { x: railX, y: 2.18, w: 0, h: 3.55, line: { color: "BFC7D2", width: 1.5 } });
  data.milestones.forEach((item, index) => {
    const y = 2.05 + index * (3.5 / Math.max(1, data.milestones.length - 1));
    slide.addShape("ellipse", { x: railX - 0.09, y, w: 0.18, h: 0.18, fill: { color: index === 0 ? accent : WHITE }, line: { color: index === 0 ? accent : "9AA4B2", width: 1.2 } });
    addWrapped(slide, item.name, 1.2, y - 0.08, 2.05, 0.32, { fontSize: 11.5, bold: true });
    addWrapped(slide, item.exitEvidence, 3.35, y - 0.08, 3.25, 0.42, { fontSize: 9.5, color: MUTED });
  });
  data.risks.forEach((item, index) => {
    const y = 2.05 + index * 1.02;
    slide.addShape("rect", { x: 7.25, y, w: 5.45, h: 0.82, fill: { color: WHITE }, line: { color: RULE, width: 0.8 } });
    addWrapped(slide, item.risk, 7.48, y + 0.12, 1.75, 0.48, { fontSize: 10.3, bold: true });
    slide.addShape("line", { x: 9.42, y: y + 0.12, w: 0, h: 0.56, line: { color: RULE, width: 0.8 } });
    addWrapped(slide, item.mitigation, 9.68, y + 0.1, 2.75, 0.52, { fontSize: 9.4, color: MUTED });
  });
  slide.addShape("rect", { x: 7.25, y: 5.35, w: 5.45, h: 0.75, fill: { color: hex(deck.visualDirection.primary) }, line: { color: hex(deck.visualDirection.primary) } });
  addWrapped(slide, data.viabilityNote, 7.52, 5.48, 4.92, 0.42, { fontSize: 10, color: WHITE, bold: true });
  addFooter(slide, 4, brief);
}

function addImpact(pptx: pptxgen, deck: DeckPlan, brief: DeckBrief) {
  const slide = pptx.addSlide();
  const data = deck.slides[4];
  const accent = hex(deck.visualDirection.accent);
  slide.background = { color: WHITE };
  addKicker(slide, "Impact and benefits", accent);
  addClaim(slide, data.claim);
  const metricWidth = 11.9 / data.metrics.length;
  data.metrics.forEach((metric, index) => {
    const x = 0.58 + index * metricWidth;
    if (index > 0) slide.addShape("line", { x, y: 1.95, w: 0, h: 1.75, line: { color: RULE, width: 1 } });
    addWrapped(slide, metric.value, x + 0.2, 2.05, metricWidth - 0.4, 0.58, { fontFace: DISPLAY, fontSize: 26, bold: true, color: index === 0 ? accent : INK });
    addWrapped(slide, metric.label, x + 0.2, 2.72, metricWidth - 0.4, 0.42, { fontSize: 11.5, bold: true });
    addWrapped(slide, metric.basis, x + 0.2, 3.17, metricWidth - 0.4, 0.4, { fontSize: 8.6, color: MUTED });
  });
  slide.addShape("line", { x: 0.58, y: 4.05, w: 12.15, h: 0, line: { color: RULE, width: 1 } });
  addLabel(slide, "Beneficiary outcomes", 0.58, 4.35, 3.1);
  data.benefits.forEach((benefit, index) => {
    const y = 4.75 + index * 0.52;
    slide.addShape("rect", { x: 0.58, y: y + 0.09, w: 0.08, h: 0.08, fill: { color: accent }, line: { color: accent } });
    addWrapped(slide, benefit, 0.86, y, 5.15, 0.32, { fontSize: 11.2 });
  });
  addLabel(slide, "How impact will be measured", 7.05, 4.35, 4.3);
  slide.addShape("rect", { x: 7.05, y: 4.75, w: 5.65, h: 1.35, fill: { color: "EEF2F7" }, line: { color: "EEF2F7" } });
  addWrapped(slide, data.measurementPlan, 7.35, 4.96, 5.05, 0.88, { fontSize: 11, bold: true });
  addFooter(slide, 5, brief);
}

function addResearch(pptx: pptxgen, deck: DeckPlan, brief: DeckBrief) {
  const slide = pptx.addSlide();
  const data = deck.slides[5];
  const accent = hex(deck.visualDirection.accent);
  slide.background = { color: INK };
  addKicker(slide, "Research and references", accent, true);
  addClaim(slide, data.claim, true);
  addLabel(slide, "Evidence used", 0.58, 1.7, 3.0, "98A2B3");
  const visibleSources = data.sources.slice(0, 6);
  visibleSources.forEach((source, index) => {
    const y = 2.08 + index * 0.63;
    slide.addText(String(index + 1).padStart(2, "0"), { x: 0.58, y, w: 0.35, h: 0.22, fontFace: FONT, fontSize: 8, bold: true, color: accent, margin: 0 });
    addWrapped(slide, source.label, 1.03, y - 0.04, 2.55, 0.28, { fontSize: 9.5, bold: true, color: WHITE });
    addWrapped(slide, source.supports, 3.72, y - 0.04, 3.45, 0.28, { fontSize: 8.5, color: "B8C2CF" });
    addWrapped(slide, source.url, 7.32, y - 0.04, 5.05, 0.28, { fontFace: "Aptos Mono", fontSize: 7.3, color: "8EB7FF" });
    slide.addShape("line", { x: 1.03, y: y + 0.38, w: 11.35, h: 0, line: { color: "2D3748", width: 0.8 } });
  });
  addLabel(slide, "Known evidence gaps", 0.58, 6.18, 3.2, "98A2B3");
  addWrapped(slide, data.knownGaps.join("  |  "), 2.75, 6.08, 6.5, 0.42, { fontSize: 9, color: "D2D9E3" });
  addWrapped(slide, data.closingNote, 9.52, 5.93, 2.85, 0.68, { fontSize: 9.5, bold: true, color: WHITE, align: "right" });
  addFooter(slide, 6, brief, true);
}

export function createPresentation(deck: DeckPlan, brief: DeckBrief) {
  const pptx = new pptxgen();
  pptx.layout = "LAYOUT_WIDE";
  pptx.author = "Prastuti";
  pptx.company = brief.teamName;
  pptx.subject = brief.problemTitle;
  pptx.title = deck.deckTitle;
  pptx.theme = {
    headFontFace: DISPLAY,
    bodyFontFace: FONT,
  };
  pptx.defineSlideMaster({
    title: "BLANK",
    background: { color: WHITE },
    objects: [],
    slideNumber: { x: 12.25, y: 7.12, w: 0.5, h: 0.2, color: MUTED, fontSize: 8 },
  });
  addCover(pptx, deck, brief);
  addSolution(pptx, deck, brief);
  addTechnical(pptx, deck, brief);
  addFeasibility(pptx, deck, brief);
  addImpact(pptx, deck, brief);
  addResearch(pptx, deck, brief);
  return pptx;
}

export async function downloadPptx(deck: DeckPlan, brief: DeckBrief) {
  const pptx = createPresentation(deck, brief);
  const filename = `${brief.projectTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "sih-deck"}-sih-deck.pptx`;
  await pptx.writeFile({ fileName: filename });
}
