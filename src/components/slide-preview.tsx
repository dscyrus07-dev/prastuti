import type { DeckBrief, DeckPlan } from "@/lib/deck-schema";

type Props = {
  deck: DeckPlan;
  brief: DeckBrief;
  selected: number;
  onSelect: (index: number) => void;
};

const slideLabels = ["Cover", "Solution", "Technical", "Feasibility", "Impact", "Research"];

function CoverPreview({ deck, brief }: { deck: DeckPlan; brief: DeckBrief }) {
  const slide = deck.slides[0];
  return (
    <div className="preview-slide preview-cover" style={{ "--deck-accent": deck.visualDirection.accent } as React.CSSProperties}>
      <div className="cover-copy">
        <span className="slide-kicker">Smart India Hackathon</span>
        <h2>{slide.claim}</h2>
        <p>{slide.subtitle}</p>
      </div>
      <dl className="cover-meta">
        <div><dt>Project</dt><dd>{brief.projectTitle}</dd></div>
        <div><dt>Problem</dt><dd>{brief.problemId}</dd></div>
        <div><dt>Theme</dt><dd>{brief.theme}</dd></div>
        <div><dt>Team</dt><dd>{brief.teamName}</dd></div>
      </dl>
      <span className="slide-number">01</span>
    </div>
  );
}

function SolutionPreview({ deck }: { deck: DeckPlan }) {
  const slide = deck.slides[1];
  return (
    <div className="preview-slide light-slide" style={{ "--deck-accent": deck.visualDirection.accent } as React.CSSProperties}>
      <span className="slide-kicker">Proposed solution</span>
      <h2>{slide.claim}</h2>
      <p className="slide-thesis">{slide.thesis}</p>
      <div className="solution-columns">
        <div>
          <strong>Where the flow breaks</strong>
          {slide.painPoints.map((item, index) => <p key={`${item}-${index}`}><span>{String(index + 1).padStart(2, "0")}</span>{item}</p>)}
        </div>
        <div className="solution-change">
          <strong>What changes</strong>
          {slide.differentiators.map((item, index) => <p key={`${item}-${index}`}>{item}</p>)}
        </div>
      </div>
      <span className="slide-number">02</span>
    </div>
  );
}

function TechnicalPreview({ deck }: { deck: DeckPlan }) {
  const slide = deck.slides[2];
  return (
    <div className="preview-slide light-slide" style={{ "--deck-accent": deck.visualDirection.accent } as React.CSSProperties}>
      <span className="slide-kicker">Technical approach</span>
      <h2>{slide.claim}</h2>
      <div className="architecture-grid">
        {slide.components.map((component) => (
          <div className={`architecture-node role-${component.role}`} key={component.id}>
            <strong>{component.label}</strong><span>{component.detail}</span>
          </div>
        ))}
      </div>
      <div className="prototype-rail">
        {slide.prototypeSteps.map((step, index) => <span key={`${step}-${index}`}><b>{index + 1}</b>{step}</span>)}
      </div>
      <span className="slide-number">03</span>
    </div>
  );
}

function FeasibilityPreview({ deck }: { deck: DeckPlan }) {
  const slide = deck.slides[3];
  return (
    <div className="preview-slide light-slide" style={{ "--deck-accent": deck.visualDirection.accent } as React.CSSProperties}>
      <span className="slide-kicker">Feasibility and viability</span>
      <h2>{slide.claim}</h2>
      <div className="feasibility-layout">
        <div className="milestone-list">
          {slide.milestones.map((item, index) => <div key={`${item.name}-${index}`}><strong>{item.name}</strong><span>{item.exitEvidence}</span></div>)}
        </div>
        <div className="risk-list">
          {slide.risks.map((item, index) => <div key={`${item.risk}-${index}`}><strong>{item.risk}</strong><span>{item.mitigation}</span></div>)}
        </div>
      </div>
      <span className="slide-number">04</span>
    </div>
  );
}

function ImpactPreview({ deck }: { deck: DeckPlan }) {
  const slide = deck.slides[4];
  return (
    <div className="preview-slide light-slide" style={{ "--deck-accent": deck.visualDirection.accent } as React.CSSProperties}>
      <span className="slide-kicker">Impact and benefits</span>
      <h2>{slide.claim}</h2>
      <div className="metric-rail">
        {slide.metrics.map((metric, index) => <div key={`${metric.label}-${index}`}><b>{metric.value}</b><strong>{metric.label}</strong><span>{metric.basis}</span></div>)}
      </div>
      <div className="impact-bottom">
        <div>{slide.benefits.map((benefit, index) => <p key={`${benefit}-${index}`}>{benefit}</p>)}</div>
        <blockquote>{slide.measurementPlan}</blockquote>
      </div>
      <span className="slide-number">05</span>
    </div>
  );
}

function ResearchPreview({ deck }: { deck: DeckPlan }) {
  const slide = deck.slides[5];
  return (
    <div className="preview-slide preview-research" style={{ "--deck-accent": deck.visualDirection.accent } as React.CSSProperties}>
      <span className="slide-kicker">Research and references</span>
      <h2>{slide.claim}</h2>
      <div className="source-list">
        {slide.sources.slice(0, 5).map((source, index) => (
          <div key={`${source.label}-${index}`}><b>{String(index + 1).padStart(2, "0")}</b><strong>{source.label}</strong><span>{source.supports}</span></div>
        ))}
      </div>
      <p className="gap-line"><strong>Known gaps</strong>{slide.knownGaps.join("  |  ")}</p>
      <span className="slide-number">06</span>
    </div>
  );
}

export function SlidePreview({ deck, brief, selected, onSelect }: Props) {
  const previews = [
    <CoverPreview key="cover" deck={deck} brief={brief} />,
    <SolutionPreview key="solution" deck={deck} />,
    <TechnicalPreview key="technical" deck={deck} />,
    <FeasibilityPreview key="feasibility" deck={deck} />,
    <ImpactPreview key="impact" deck={deck} />,
    <ResearchPreview key="research" deck={deck} />,
  ];

  return (
    <div className="preview-workspace">
      <div className="preview-stage" aria-live="polite">{previews[selected]}</div>
      <div className="thumbnail-strip" aria-label="Slides">
        {previews.map((preview, index) => (
          <button key={slideLabels[index]} className={selected === index ? "active" : ""} onClick={() => onSelect(index)} type="button" aria-label={`Open ${slideLabels[index]} slide`}>
            <span className="thumbnail-canvas">{preview}</span>
            <small>{String(index + 1).padStart(2, "0")} {slideLabels[index]}</small>
          </button>
        ))}
      </div>
    </div>
  );
}
