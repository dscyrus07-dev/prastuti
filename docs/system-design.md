# System design — Prastuti

How Prastuti is put together as of `main` (`74ed711` + derivative fixes).
The app is a single Next.js 16 project — no database, no auth, no background
workers.

## 1. Components

```
src/
  app/
    page.tsx               → <DeckBuilder/> (entire product surface)
    layout.tsx             → fonts + metadata
    api/generate/route.ts  → POST: validate → OpenAI Responses API → deck JSON
  components/
    deck-builder.tsx       → brief form, BYOK box, template upload, QA panel
    slide-preview.tsx      → six per-kind preview components + thumbnails
  lib/
    deck-schema.ts         → zod: briefSchema, deckSchema (6-tuple), request schema
    prompt.ts              → SYSTEM_PROMPT rules + buildUserPrompt
    pptx.ts                → PptxGenJS renderer (one layout fn per slide kind)
    template-inspector.ts  → JSZip: slide count + theme colors from uploaded pptx
    sample-deck.ts         → offline demo data
tests/                     → vitest: schema, pptx package, route 4xx, inspector
skills/build-sih-pitch-decks/ → Codex skill (rubric, evidence, visual, intake)
```

## 2. Data flow

### 2.1 Generation

1. `DeckBuilder` collects the brief, API key, model choice; client-side
   `briefSchema.safeParse` normalizes (empty optionals → `TBD`).
2. `POST /api/generate`: bounded body read (120 KB hard cap on the wire, not
   just `Content-Length`) → `generationRequestSchema` → `sk-` guard →
   `client.responses.parse` with `zodTextFormat(deckSchema)` → parsed deck.
3. Client re-validates with `deckSchema.safeParse` before rendering — the API
   boundary is never trusted.
4. `SlidePreview` renders per-kind components; `Download PPTX` lazily imports
   `pptx.ts` and writes a native-shape deck via `createPresentation`.

### 2.2 Template inspection

`inspectPptx(File)` opens the upload in-browser with JSZip, counts
`ppt/slides/slideN.xml` entries, regexes `srgbClr` values out of
`ppt/theme/theme1.xml`, and returns a one-line `summary` that joins the brief
— no bytes leave the browser.

## 3. Trust boundaries

| Boundary | Rule |
| --- | --- |
| Browser → route | Body capped at 120 KB (streamed); Zod validates shape; `sk-` key required before any OpenAI call |
| Route → OpenAI | Structured Output constrained by `deckSchema`; invalid output → 502, never forwarded raw |
| OpenAI → client | Deck re-validated client-side before rendering |
| File → inspector | `.pptx` extension + 15 MB cap; decompression in-browser only |
| Model → geometry | `pptx.ts` positions everything; the plan cannot emit drawing code |

## 4. Privacy model

- API key: in-memory only for one request; not logged, not stored server-side
  (there is no server-side storage at all).
- Secrets: none server-side; `OPENAI_API_KEY` env is an optional, undocumented
  fallback hook only.
- The route returns generic 502s for upstream failures so upstream error
  bodies (which could echo the key) are never proxied.

## 5. Failure modes

| Failure | Result |
| --- | --- |
| Body > 120 KB / malformed JSON | 413 / 400 |
| Brief or request fails schema | 400 with flattened issues |
| Key not `sk-` shaped | 400 |
| OpenAI error / unusable output | 502 with a sanitized message |
| Deck fails client re-validation | UI error, sample remains |
| PPTX write fails in browser | toast-level error suggesting a current browser |

## 6. Diagrams

- `diagrams/architecture.mmd` — components and trust boundaries.
- `diagrams/generation-flow.mmd` — request sequence end to end.
