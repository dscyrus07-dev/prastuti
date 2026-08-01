---
name: build-sih-pitch-decks
description: Create, redesign, or critique jury-ready Smart India Hackathon (SIH) idea-submission and finale presentations from project briefs, source research, templates, wireframes, screenshots, prototypes, and metrics. Use for SIH PPT/PDF requests, hackathon pitch decks, six-slide idea submissions, reference-template matching, solution architecture, feasibility, impact, innovation, technical approach, UI mockups, demo proof, or when a deck must avoid generic AI-generated presentation aesthetics.
---

# Build SIH Pitch Decks

Build an evidence-led, visually authored deck that lets a judge understand the problem, difference, execution path, and impact quickly. Treat the supplied SIH template as a structural contract and the project as the source of the visual language.

## Required companion workflow

Use the installed `Presentations` skill for editable PPTX construction, rendering, contact-sheet critique, layout checks, and final package verification. This skill supplies the SIH-specific research, narrative, evidence, and template rules; the presentation skill supplies the artifact build and QA system.

For substantial work, read:

- `references/sih-rubric.md` for official structure and jury criteria.
- `references/evidence-playbook.md` for research depth, claim support, and source discipline.
- `references/visual-playbook.md` for template inheritance, wireframes, screenshots, density, and anti-slop rules.
- `references/intake-schema.md` when converting a loose prompt into a build brief.
- `references/engineering-diagram-playbook.md` when the user asks for an engineering, highly technical, complex-flow, production-architecture, reliability, security, offline-sync, or system-design-heavy deck.

Do not start slide design until the brief, sources, claim spine, and proof objects are explicit.

## Workflow

### 1. Classify the deliverable

Choose one:

- `idea-submission`: the official six-slide submission format is binding.
- `finale-pitch`: optimize for live narration, prototype proof, and judge questions.
- `template-following`: preserve the supplied deck's slide frames, branding, and mandatory pointers.
- `critique`: diagnose story, evidence, visual, and SIH-rubric gaps without editing unless asked.

If the user supplies a PPTX/PDF, render and audit it before proposing slides. Separate mandatory template structure from visual weaknesses that may be improved.

### 2. Build the project brief

Extract or infer only low-risk details. Mark every material unknown as `TBD`; never invent adoption, accuracy, cost, beneficiary, government, partner, or performance claims.

Capture the fields in `references/intake-schema.md`. If useful, save them as JSON and run:

```powershell
python "$SKILL_DIR/scripts/check_sih_brief.py" <brief.json>
```

Ask for missing information only when it changes the solution, compliance, evidence, or deck structure. Otherwise proceed with clearly marked assumptions.

### 3. Research before writing

Browse current official sources for the exact problem statement, issuing organization, policy/domain context, target users, constraints, comparable systems, datasets, standards, and implementation environment. Prefer government, ministry, regulator, standards body, academic paper, and official product documentation.

Create a claim ledger containing: claim, source URL, source date, access date, confidence, intended slide, and whether it is fact, estimate, assumption, or team result. Use primary sources for every important number. Keep source notes quiet but specific on slides.

### 4. Form the judge-facing thesis

Write one sentence answering: `For [user], the solution changes [painful current state] into [measurable better state] through [credible differentiator].`

Then write the six-slide claim spine. Every content slide needs one conclusion title, one dominant proof object, and one supporting evidence rail. Map every official evaluation criterion in `references/sih-rubric.md` to visible proof.

Reject feature inventories. Show the causal chain:

`user pain -> intervention -> technical mechanism -> operational result -> measurable impact`

### 5. Design proof objects before decoration

Use project-specific visuals:

- annotated current-vs-proposed journey;
- system/data-flow architecture with real labels and boundaries;
- sequence and state-machine views for failure-sensitive workflows;
- data-lineage, retry/idempotency, observability, and recovery proof for production claims;
- 3-5 key UI screens connected as a task flow;
- prototype or demo screenshots with captions describing what is proven;
- innovation comparison against current alternatives;
- feasibility plan with risks, mitigations, dependencies, and pilot scope;
- quantified impact model with transparent assumptions;
- research/source matrix.

For a software project without supplied screens, create clearly labeled conceptual wireframes rather than fabricated production screenshots. For a working prototype, use authentic captures. Do not draw or approximate official logos, partner marks, product UI, or government seals.

### 6. Inherit the supplied template correctly

When a reference/template is supplied, preserve its slide size, required headings, fixed footer, logos, page markers, identity assets, and mandated pointers. Recompose content inside those constraints. Do not replace the deck with a merely color-matched fresh design.

Create a template audit with `preserve`, `improve`, `do not imitate`, `assets`, and `allowed deviations`. Record every meaningful deviation.

### 7. Build for the 15-second read

Use the official six-slide structure when required, but make each page visually scannable. Highlight decisive nouns and numbers. Prefer diagrams, comparisons, annotated screens, compact tables, and direct labels over paragraphs.

Do not leave space empty merely to look premium, and do not fill space with badges, icons, repeated rounded cards, gradients, or generic illustrations. Density is acceptable when hierarchy is unmistakable and the slide remains readable at full-screen presentation size.

For an engineering-heavy deck, apply `references/engineering-diagram-playbook.md`. Require a real component/deployment map, one message-level sequence or state machine, explicit trust boundaries, at least three project-specific failure/recovery paths, and screenshots mapped to the states or components they prove. Generic `frontend -> backend -> AI -> database` diagrams are blocking failures.

### 8. Run SIH-specific QA

In addition to the companion presentation QA, verify:

- all mandatory SIH fields and headings are present;
- the slide limit and export format match the current official instructions;
- the exact problem statement is answered, not a nearby problem;
- novelty is demonstrated by comparison, not asserted;
- architecture names actual components, data, actors, trust boundaries, and failure paths;
- synchronous and asynchronous connectors are distinguishable and attach to the correct nodes;
- state machines show allowed transitions, terminal states, conflict/retry branches, and durable truth;
- reliability claims map failure -> detection -> fallback -> recovery -> observable signal;
- screenshots prove named architecture stages, user states, or exception paths rather than serving as decoration;
- prototype screens prove a complete core workflow;
- feasibility includes deployment context, constraints, risks, and mitigation;
- impact names beneficiary, baseline, mechanism, metric, and measurement plan;
- sustainability and future progression are concrete;
- all externally sourced facts and all team-reported results are distinguishable;
- a cold reader can explain the solution after 15 seconds per slide;
- the contact sheet does not resemble an AI template pack.

Fail the deck if a mandatory pointer is hidden, a metric is unsupported, a screenshot is fake or ambiguous, or the solution could be swapped with another project without changing the slides.

## Delivery

Deliver the editable PPTX and, when SIH submission requires it, the final PDF. Use a project-specific filename. Briefly state slide count, template compliance, source status, prototype/wireframe status, and any remaining `TBD` items. Do not claim selection or winning likelihood.
