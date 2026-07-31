import type { DeckBrief, DeckPlan } from "./deck-schema";

export const sampleBrief: DeckBrief = {
  projectTitle: "JalSetu",
  problemId: "SIH-DEMO-01",
  problemTitle: "Reduce delays and data loss in rural drinking-water quality reporting",
  organization: "Demonstration brief",
  theme: "Clean & Green Technology",
  category: "Software",
  teamName: "Sample Team",
  teamId: "DEMO",
  audience: "Village water operators, district engineers, and public-health officers",
  solution: "An offline-first field workflow that validates water-test entries on device, preserves a signed audit trail, and syncs exception cases to district reviewers when connectivity returns.",
  technicalApproach: "Android capture client, local encrypted queue, rule-based validation, sync API, district review console, role-based access, and audit log.",
  feasibility: "Pilot with two blocks, existing Android devices, operator training, staged integration, and manual fallback for unavailable services.",
  impact: "Measure median reporting delay, incomplete submissions, repeat visits, and time from unsafe result to district acknowledgement.",
  sources: "https://jaljeevanmission.gov.in/ - official mission context",
  templateSummary: "No template supplied",
};

export const sampleDeck: DeckPlan = {
  deckTitle: "JalSetu",
  visualDirection: {
    primary: "#102A43",
    accent: "#F05A36",
    background: "#F5F7FA",
    rationale: "A trust-first civic palette with one operational accent.",
  },
  slides: [
    {
      kind: "cover",
      claim: "Water-quality reports should survive the network gap.",
      subtitle: "Offline field capture, verifiable review, faster escalation",
    },
    {
      kind: "solution",
      claim: "Validation moves to the field, where reporting errors begin.",
      thesis: "JalSetu captures, checks, queues, and escalates water-test results without depending on continuous connectivity.",
      painPoints: ["Connectivity interrupts submissions", "Incomplete entries create repeat visits", "Unsafe results wait for manual escalation"],
      differentiators: ["Offline-first signed queue", "Rules explain each failed validation", "Exception cases reach the right reviewer"],
    },
    {
      kind: "technical",
      claim: "A resilient sync path preserves evidence from sample to review.",
      components: [
        { id: "operator", label: "Field operator", detail: "Collects sample and test evidence", role: "user" },
        { id: "mobile", label: "Android capture", detail: "Validates entries on device", role: "client" },
        { id: "queue", label: "Encrypted queue", detail: "Stores signed offline records", role: "data" },
        { id: "sync", label: "Sync API", detail: "Retries idempotently", role: "service" },
        { id: "review", label: "District console", detail: "Routes exceptions for action", role: "client" },
      ],
      flows: [
        { from: "operator", to: "mobile", label: "test evidence" },
        { from: "mobile", to: "queue", label: "signed record" },
        { from: "queue", to: "sync", label: "retry on network" },
        { from: "sync", to: "review", label: "exception route" },
      ],
      prototypeSteps: ["Capture sample", "Resolve validation", "Sync safely", "Acknowledge exception"],
    },
    {
      kind: "feasibility",
      claim: "A two-block pilot can validate the workflow before integration.",
      milestones: [
        { name: "Prototype", exitEvidence: "Core offline task completes on target device" },
        { name: "Field pilot", exitEvidence: "Operators submit complete test records" },
        { name: "District review", exitEvidence: "Unsafe cases receive acknowledgement" },
        { name: "Integration", exitEvidence: "Approved records map to issuer systems" },
      ],
      risks: [
        { risk: "Device loss or shared phones", mitigation: "Encrypted local store and short session lock" },
        { risk: "Duplicate sync attempts", mitigation: "Idempotency key per signed test record" },
        { risk: "Low operator confidence", mitigation: "Guided errors plus supervised pilot training" },
      ],
      viabilityNote: "The pilot uses existing Android hardware and retains a manual fallback while integration assumptions are tested.",
    },
    {
      kind: "impact",
      claim: "The pilot measures action speed, not vanity adoption.",
      metrics: [
        { value: "TBD", label: "Median report delay", basis: "Baseline vs pilot submissions" },
        { value: "TBD", label: "Incomplete test records", basis: "Validation-log comparison" },
        { value: "TBD", label: "Unsafe-result acknowledgement", basis: "Timestamped district workflow" },
      ],
      benefits: ["Fewer repeat field visits", "Faster review of unsafe results", "Auditable submission history"],
      measurementPlan: "Capture a pre-pilot baseline, compare matched operator cohorts, and report medians with sample size and limitations.",
    },
    {
      kind: "research",
      claim: "The evidence base is explicit, and the missing proof is visible.",
      sources: [
        { label: "Jal Jeevan Mission", url: "https://jaljeevanmission.gov.in/", supports: "Official mission and service context" },
      ],
      knownGaps: ["Current reporting-delay baseline", "Target-system API constraints", "Pilot device and operator sample"],
      closingNote: "Next step: validate the workflow with operators before claiming quantified impact.",
    },
  ],
  qa: {
    supportedClaims: ["The proposed flow is offline-first", "Pilot metrics are defined before measurement"],
    assumptions: ["Existing Android devices are available", "District reviewers can join the pilot"],
    missingEvidence: ["Baseline delays", "Integration specification", "Prototype test results"],
  },
};
