# Market requirements — Prastuti

## 1. Problem

Smart India Hackathon teams must compress a project into a strict six-slide
idea submission. Generic AI deck tools produce plausible-looking filler: vague
claims, invented metrics, decorative gradients, no evidence discipline. Judges
score on novelty, feasibility, impact and clarity — filler fails all four.

## 2. Target users

| Segment | Need |
| --- | --- |
| SIH student teams | A jury-ready deck without design skills or deck-tool expertise |
| Mentors/faculty | Repeatable, rubric-aligned structure across many teams |
| Developers extending the tool | MIT-licensed base, deterministic renderer, validated AI boundary |

## 3. Market context

- **Generic AI deck generators** (Gamma, Tome, Copilot) own layout *and*
  copy — output is hard to edit and structurally not SIH-shaped.
- **Manual PowerPoint work** is editable but slow and rubric-blind.
- **LLM chat prompts** produce text but no editable, validated artifact.

Prastuti's differentiator: AI proposes the *argument* (validated by schema and
evidence rules); a deterministic renderer owns the *artifact*.

## 4. Requirements

### 4.1 Functional

- FR-1 Exactly six slides in the SIH order: cover, solution, technical,
  feasibility, impact, research.
- FR-2 BYOK OpenAI flow; sample mode requires no key.
- FR-3 Browser preview of all slides before export.
- FR-4 Editable `.pptx` export built from native shapes/text.
- FR-5 Evidence QA: supported claims, assumptions, missing proof exposed.
- FR-6 Reference-template inspection (slide count, theme colors) done locally.
- FR-7 The route must reject malformed input with 400 and over-cap bodies
  with 413 — including streamed/chunked bodies. *(fixed in this derivative)*
- FR-8 Empty optional brief fields render as `TBD`, not blank.
  *(fixed in this derivative)*

### 4.2 Non-functional

- NFR-1 No persistence: no database, cookies, or key storage.
- NFR-2 Model output is schema-validated before it can reach the UI or PPTX.
- NFR-3 Zero-dependency-vulnerability baseline (`npm audit` clean —
  reached in this derivative).

## 5. Out of scope

- PDF export, template-frame inheritance, screenshot/Figma ingestion,
  per-slide regeneration, web research — all on the upstream roadmap.
- Multi-user collaboration, accounts, deck storage.
