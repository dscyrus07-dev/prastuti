# Technical audit — Prastuti

| | |
| --- | --- |
| Source repository | https://github.com/divyanshu-iitian/prastuti |
| Audited commit | `74ed711` (`main`, 2-commit history; +`bfdd6e9` playbook commit) |
| Derivative repository | https://github.com/dscyrus07-dev/prastuti |
| License | MIT (`LICENSE` present, copyright "Prastuti contributors" retained) |
| Audit date | 2026 |

## 1. Summary

Prastuti is a Next.js 16 app that turns a Smart India Hackathon project brief
into a validated six-slide deck plan (via the OpenAI Responses API with Zod
Structured Output), previews it in the browser, and exports an editable `.pptx`
built with PptxGenJS native shapes. BYOK: the user's API key rides one request
to `/api/generate` and is discarded. A bundled Codex skill
(`skills/build-sih-pitch-decks`) carries the SIH rubric/evidence/visual rules.

The codebase is small (~12 source files) and disciplined: content plan is
AI-owned while slide geometry is deterministic, Zod constrains every field the
model emits, and the route has a sensible privacy posture (no persistence, no
logging of the key). The audit found the split sound; the issues below are
bounded and all fixed in this derivative.

## 2. Audit method

1. Read all of `src/` (route, schema, prompt, pptx renderer, template
   inspector, deck builder, slide preview) plus tests and the bundled skill.
2. Ran the baseline: `npm install` → `npm test` (**4/4 pass**),
   `npm run lint` (**clean**), `npx tsc --noEmit` (**clean**),
   `npm run build` (**clean**).
3. `npm audit` → **22 findings (3 critical)** at baseline — fixed to 0.
4. Scanned the 2-commit history for keys/tokens — **clean**
   (`.env.example` is a placeholder).

## 3. Findings

### 3.1 Fixed in this derivative

| # | Severity | File | Issue |
| --- | --- | --- | --- |
| 1 | High | `package-lock.json` | **22 npm-audit findings incl. critical Next.js advisories** (RCE in image optimization, cache poisoning, SSRF) plus vulnerable `vite`, `cross-spawn`, `zod`, `image-size`. **Fix:** `next`/`eslint-config-next` 16.2.12→16.5.3, `vitest` 4.1.10→4.1.12, `zod` ^3.25.76→^4.6.7, `image-size` forced to ^2.4.0 via `overrides` → **0 vulnerabilities**. |
| 2 | Medium | `src/app/api/generate/route.ts` | **Body-size cap bypassable.** Only `Content-Length` was checked; chunked requests omit it, so `request.json()` buffered an unbounded body. **Fix:** streamed read with a hard 120 KB byte cap. |
| 3 | Medium | `src/app/api/generate/route.ts` | **Malformed JSON returned 502.** `request.json()` inside the OpenAI `try` meant a bad body surfaced as "Deck generation failed" (502) instead of a client error. **Fix:** parse errors now return **400** (`"Request body must be valid JSON."`). |
| 4 | Low | `src/lib/deck-schema.ts` | **`.default("TBD")` never fired.** The form submits every brief key, so optional fields arrived as `""` — not `undefined` — and rendered blank in the preview/PPTX instead of `TBD`. **Fix:** `defaulted()` helper maps empty/whitespace input to the fallback via `transform`; the builder stores the normalized brief. |
| 5 | Low | `src/components/slide-preview.tsx`, `deck-builder.tsx` | **Duplicate React keys.** Model-generated strings (`key={item}`, `key={item.name}` …) can repeat across list entries, producing key collisions. **Fix:** keys suffixed with the index. |
| 6 | Low | `vitest.config.ts` | **`@/` alias unmapped** — route-level tests could not import `src` modules. **Fix:** `resolve.alias` mirrors the tsconfig `paths` mapping. |

### 3.2 Verified design choices (not bugs)

- **BYOK key handling** — the key is used for one in-memory `OpenAI` client and
  never logged or persisted; the `sk-` prefix check is a UX guard, not auth.
- **Deterministic geometry** — the model emits a JSON plan; `pptx.ts` owns all
  positioning. Model output cannot inject arbitrary drawing code.
- **`safety_identifier`** — SHA-256 of `x-forwarded-for` is only a hint to
  OpenAI's abuse systems; spoofability is harmless here.
- **`image-size` override is theoretical** — Prastuti never feeds images to
  pptxgenjs, but the override keeps `npm audit` clean.

### 3.3 Residual risks / follow-ups (not addressed)

- No rate limiting on `/api/generate` — documented upstream; BYOK bounds the
  cost to the caller's own key, but a hostile caller can burn their key on
  oversized model work. Add platform-level limits for public deploys.
- Template inspection accepts any `.pptx`-named file ≤15 MB; zip contents are
  decompressed in-browser (self-DoS only).
- Model enum (`gpt-5.6-terra/sol/luna`) is a fixed product choice — no dynamic
  model discovery.

## 4. Validation evidence

| Check | Result |
| --- | --- |
| `npm test` (vitest) | 13/13 pass (4 files; was 4 tests in 2 files) |
| `npx tsc --noEmit` | clean |
| `npm run lint` | clean |
| `npm run build` (Next 16.5.3) | clean, `/api/generate` dynamic |
| `npm audit` | **0 vulnerabilities** (was 22 / 3 critical) |
| History secret scan | clean |

## 5. Derivative changes

New tests: `tests/generate-route.test.ts` (5: malformed JSON 400, declared-size
413, streamed-body 413, schema 400, non-`sk-` key 400),
`tests/template-inspector.test.ts` (2: slide count/theme colors, missing
theme), +2 brief-normalization tests in `tests/deck-schema.test.ts`.

Docs added under `docs/`: `technical-audit.md` (this file),
`system-design.md`, `MRD.md`, `PRD.md`,
`diagrams/architecture.mmd`, `diagrams/generation-flow.mmd`. `CHANGELOG.md`
created; README gained the derivative note; `package.json` gained
author/repository/overrides metadata; in-app GitHub link repointed.
