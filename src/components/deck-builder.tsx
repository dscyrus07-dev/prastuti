"use client";

import { useMemo, useState } from "react";
import {
  CheckCircle, DownloadSimple, FilePpt, GithubLogo, ShieldCheck,
  UploadSimple, WarningCircle,
} from "@phosphor-icons/react";
import type { DeckBrief, DeckPlan } from "@/lib/deck-schema";
import { briefSchema, deckSchema } from "@/lib/deck-schema";
import { sampleBrief, sampleDeck } from "@/lib/sample-deck";
import type { TemplateInspection } from "@/lib/template-inspector";
import { SlidePreview } from "./slide-preview";

const initialBrief: DeckBrief = {
  projectTitle: "",
  problemId: "",
  problemTitle: "",
  organization: "",
  theme: "",
  category: "Software",
  teamName: "",
  teamId: "",
  audience: "",
  solution: "",
  technicalApproach: "",
  feasibility: "",
  impact: "",
  sources: "",
  templateSummary: "No template supplied",
};

type FieldKey = keyof DeckBrief;

export function DeckBuilder() {
  const [brief, setBrief] = useState<DeckBrief>(initialBrief);
  const [deck, setDeck] = useState<DeckPlan>(sampleDeck);
  const [apiKey, setApiKey] = useState("");
  const [model, setModel] = useState("gpt-5.6-terra");
  const [selected, setSelected] = useState(0);
  const [status, setStatus] = useState<"idle" | "generating" | "downloading">("idle");
  const [error, setError] = useState("");
  const [template, setTemplate] = useState<TemplateInspection | null>(null);
  const [generated, setGenerated] = useState(false);

  const effectiveBrief = generated ? brief : sampleBrief;
  const evidenceScore = useMemo(() => {
    const checks = [brief.problemTitle, brief.audience, brief.solution, brief.technicalApproach, brief.feasibility, brief.impact, brief.sources];
    return checks.filter((value) => value.trim().length > 12).length;
  }, [brief]);

  function updateField(key: FieldKey, value: string) {
    setBrief((current) => ({ ...current, [key]: value }));
  }

  async function handleTemplate(file?: File) {
    if (!file) return;
    setError("");
    if (!file.name.toLowerCase().endsWith(".pptx") || file.size > 15 * 1024 * 1024) {
      setError("Upload a .pptx file smaller than 15 MB.");
      return;
    }
    try {
      const { inspectPptx } = await import("@/lib/template-inspector");
      const inspection = await inspectPptx(file);
      setTemplate(inspection);
      setBrief((current) => ({ ...current, templateSummary: inspection.summary }));
    } catch {
      setError("The template could not be inspected. Try another editable PPTX.");
    }
  }

  function loadSample() {
    setBrief(sampleBrief);
    setDeck(sampleDeck);
    setGenerated(true);
    setError("");
    setSelected(0);
  }

  async function generateDeck() {
    setError("");
    const parsedBrief = briefSchema.safeParse(brief);
    if (!parsedBrief.success) {
      setError("Complete the project title, problem, audience, solution, and technical approach first.");
      return;
    }
    // Store the normalized brief so empty optional fields render as "TBD"
    // in the preview and exported PPTX, matching what the API received.
    setBrief(parsedBrief.data);
    if (!apiKey.startsWith("sk-")) {
      setError("Enter a valid OpenAI API key, or use the sample deck.");
      return;
    }
    setStatus("generating");
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ apiKey, model, brief: parsedBrief.data }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Generation failed.");
      const parsedDeck = deckSchema.safeParse(payload.deck);
      if (!parsedDeck.success) throw new Error("The generated deck did not pass validation.");
      setDeck(parsedDeck.data);
      setGenerated(true);
      setSelected(0);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Generation failed.");
    } finally {
      setStatus("idle");
    }
  }

  async function handleDownload() {
    setStatus("downloading");
    setError("");
    try {
      const { downloadPptx } = await import("@/lib/pptx");
      await downloadPptx(deck, effectiveBrief);
    } catch {
      setError("PowerPoint export failed in this browser. Try a current Chrome or Edge build.");
    } finally {
      setStatus("idle");
    }
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Prastuti home"><span>प्र</span>Prastuti</a>
        <nav aria-label="Primary navigation">
          <a href="#builder">Builder</a>
          <a href="#quality">Quality</a>
          <a href="https://github.com/dscyrus07-dev/prastuti" target="_blank" rel="noreferrer"><GithubLogo size={18} weight="bold" />GitHub</a>
        </nav>
      </header>

      <section className="intro" id="top">
        <div className="intro-copy">
          <p className="intro-label">Open-source SIH deck builder</p>
          <h1>Your project deserves more than six pages of AI filler.</h1>
          <p>Turn a serious brief into an editable PowerPoint with a real argument, technical proof, feasibility, impact, and visible evidence gaps.</p>
          <div className="intro-actions">
            <a className="primary-link" href="#builder">Build a deck</a>
            <button className="text-button" type="button" onClick={loadSample}>Open sample</button>
          </div>
        </div>
        <div className="intro-proof" aria-label="Product capabilities">
          <div><b>06</b><span>SIH submission slides</span></div>
          <div><b>.pptx</b><span>Editable native shapes</span></div>
          <div><b>BYOK</b><span>Key discarded after request</span></div>
        </div>
      </section>

      <section className="builder-shell" id="builder">
        <aside className="brief-panel">
          <div className="panel-heading">
            <div><span>Project brief</span><h2>Give the deck something real to say.</h2></div>
            <small>{evidenceScore}/7 evidence areas</small>
          </div>

          <div className="form-grid two-columns">
            <Field label="Project title" value={brief.projectTitle} onChange={(value) => updateField("projectTitle", value)} placeholder="JalSetu" />
            <Field label="Problem ID" value={brief.problemId} onChange={(value) => updateField("problemId", value)} placeholder="SIH25001" />
          </div>
          <Field label="Problem statement" value={brief.problemTitle} onChange={(value) => updateField("problemTitle", value)} placeholder="Paste the exact official problem statement" multiline />
          <div className="form-grid two-columns">
            <Field label="Organization" value={brief.organization} onChange={(value) => updateField("organization", value)} placeholder="Issuing ministry or organization" />
            <Field label="Theme" value={brief.theme} onChange={(value) => updateField("theme", value)} placeholder="Smart Education" />
          </div>
          <div className="form-grid two-columns">
            <label className="field"><span>Category</span><select value={brief.category} onChange={(event) => setBrief((current) => ({ ...current, category: event.target.value as DeckBrief["category"] }))}><option>Software</option><option>Hardware</option></select></label>
            <Field label="Target users" value={brief.audience} onChange={(value) => updateField("audience", value)} placeholder="Who uses, operates, or buys it?" />
          </div>
          <Field label="Proposed solution" value={brief.solution} onChange={(value) => updateField("solution", value)} placeholder="Describe the intervention and what makes it different" multiline />
          <Field label="Technical approach" value={brief.technicalApproach} onChange={(value) => updateField("technicalApproach", value)} placeholder="Components, data, integrations, deployment, failure paths" multiline />
          <div className="form-grid two-columns">
            <Field label="Feasibility and risks" value={brief.feasibility} onChange={(value) => updateField("feasibility", value)} placeholder="Pilot, dependencies, risks, mitigations" multiline />
            <Field label="Impact and measurement" value={brief.impact} onChange={(value) => updateField("impact", value)} placeholder="Beneficiary, baseline, metric, validation plan" multiline />
          </div>
          <Field label="Sources" value={brief.sources} onChange={(value) => updateField("sources", value)} placeholder="One source per line: URL and what it supports" multiline />

          <div className="template-upload">
            <div><UploadSimple size={22} weight="bold" /><span><strong>Reference template</strong><small>Theme colors and slide count are inspected locally.</small></span></div>
            <label><input type="file" accept=".pptx" onChange={(event) => handleTemplate(event.target.files?.[0])} /><span>{template ? "Replace PPTX" : "Choose PPTX"}</span></label>
            {template ? <p>{template.name}: {template.slideCount} slides, {template.themeColors.length} colors found</p> : null}
          </div>

          <div className="api-box">
            <div className="api-copy"><ShieldCheck size={22} weight="bold" /><span><strong>Your OpenAI key</strong><small>Sent only to the generation route. Never saved by this app.</small></span></div>
            <input type="password" autoComplete="off" value={apiKey} onChange={(event) => setApiKey(event.target.value)} placeholder="sk-..." aria-label="OpenAI API key" />
            <select value={model} onChange={(event) => setModel(event.target.value)} aria-label="OpenAI model">
              <option value="gpt-5.6-terra">Terra: balanced</option>
              <option value="gpt-5.6-luna">Luna: economical</option>
              <option value="gpt-5.6-sol">Sol: highest quality</option>
            </select>
          </div>

          {error ? <div className="error-message" role="alert"><WarningCircle size={20} weight="fill" />{error}</div> : null}
          <div className="form-actions">
            <button className="generate-button" type="button" onClick={generateDeck} disabled={status !== "idle"}>
              <FilePpt size={20} weight="bold" />{status === "generating" ? "Building deck..." : "Generate deck"}
            </button>
            <button className="secondary-button" type="button" onClick={loadSample}>Use sample</button>
          </div>
        </aside>

        <section className="preview-panel">
          <div className="preview-header">
            <div><span>Rendered plan</span><h2>{generated ? deck.deckTitle : "Sample: JalSetu"}</h2></div>
            <button type="button" onClick={handleDownload} disabled={status !== "idle"}><DownloadSimple size={18} weight="bold" />{status === "downloading" ? "Exporting..." : "Download PPTX"}</button>
          </div>
          <SlidePreview deck={deck} brief={effectiveBrief} selected={selected} onSelect={setSelected} />

          <section className="qa-panel" id="quality">
            <div className="qa-heading"><span>Evidence QA</span><b>{deck.qa.missingEvidence.length ? "Needs proof" : "Ready for review"}</b></div>
            <div className="qa-columns">
              <div><h3><CheckCircle size={17} weight="fill" />Supported</h3>{deck.qa.supportedClaims.slice(0, 3).map((item, index) => <p key={`${item}-${index}`}>{item}</p>)}</div>
              <div><h3><WarningCircle size={17} weight="fill" />Still missing</h3>{deck.qa.missingEvidence.slice(0, 3).map((item, index) => <p key={`${item}-${index}`}>{item}</p>)}</div>
            </div>
          </section>
        </section>
      </section>

      <footer><span>Prastuti is open source. Verify the current SIH template before submission.</span><a href="https://sih.gov.in/" target="_blank" rel="noreferrer">Official SIH website</a></footer>
    </main>
  );
}

function Field({ label, value, onChange, placeholder, multiline = false }: { label: string; value: string; onChange: (value: string) => void; placeholder: string; multiline?: boolean }) {
  return (
    <label className="field">
      <span>{label}</span>
      {multiline
        ? <textarea value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} rows={3} />
        : <input value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} />}
    </label>
  );
}
