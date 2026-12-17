# Product requirements — Prastuti

## 1. Product statement

Prastuti turns a real project brief into a jury-ready six-slide SIH deck:
conclusion-led claims, explicit evidence gaps, and an editable PowerPoint —
not six pages of AI filler.

## 2. User stories

- As a **team lead**, I paste the official problem statement and my solution
  notes, and get a deck whose claims end in proof, not adjectives.
- As a **student without an API key**, I open sample mode to see the exact
  output shape before deciding to bring a key.
- As a **mentor**, I read the "Still missing" QA list and tell the team what
  evidence to gather before submission.
- As a **designer**, I download the `.pptx` and restyle it — every element is
  a native shape, not an image.

## 3. Feature requirements

| Requirement | Detail | Status |
| --- | --- | --- |
| Brief intake | 14-field validated form (required + optional with `TBD` fallbacks) | shipped + fixed (empty→`TBD`) |
| Model selection | three pinned model choices | shipped |
| BYOK | `sk-`-shaped key, one-request lifetime, no storage | shipped |
| Sample mode | bundled JalSetu deck, no key needed | shipped |
| Browser preview | per-kind slide components + thumbnail strip | shipped |
| PPTX export | `createPresentation` — 6 layout functions, footers, kickers | shipped |
| Evidence QA | supported/assumptions/missing lists rendered under preview | shipped |
| Template inspect | `.pptx` ≤15 MB → slide count + theme colors, client-side | shipped |
| Input hardening | bounded streamed body; 400 malformed JSON / 413 oversized | **this derivative** |
| React key hygiene | index-suffixed keys on model-generated lists | **this derivative** |

## 4. Release-quality gates (this derivative)

- `npm test`: 13/13 vitest tests (4 files) — incl. 5 route tests and 2
  inspector tests added here.
- `tsc --noEmit`, `eslint`, `next build`: clean.
- `npm audit`: **0 vulnerabilities** (baseline was 22 incl. 3 critical).

## 5. Non-goals for this derivative

- No new AI features, prompts, or slide kinds — fixes are hardening and
  correctness only.
- No server persistence or rate limiting (documented upstream decision).
- No EE/paid tier.
