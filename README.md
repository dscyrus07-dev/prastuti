# Prastuti

Prastuti is an open-source Smart India Hackathon pitch-deck builder. It turns a project brief into a validated six-slide plan, previews the story in the browser, and exports an editable `.pptx` built from native PowerPoint shapes and text.

The product is intentionally opinionated: it asks for evidence, exposes missing proof, and avoids generic AI presentation patterns.

## What works

- Six-slide SIH idea-submission structure
- Engineering-grade diagrams: trust boundaries, message sequences, state machines, data lineage, retry/idempotency, and failure-recovery matrices
- Conclusion-led narrative and project-specific proof objects
- Validated OpenAI Structured Output through the Responses API
- Bring-your-own OpenAI API key flow
- Three model choices for quality and cost control
- Built-in sample mode with no API key
- Editable PowerPoint export with distinct slide layouts
- Browser preview for all six slides
- Evidence QA for supported claims and missing proof
- Local `.pptx` inspection for slide count and theme colors
- Responsive, accessible light and dark UI
- Bundled Codex skill under `skills/build-sih-pitch-decks`

## Privacy model

The API key is sent to the Next.js generation route for one request and is not written to a database, cookie, analytics event, or log by this codebase. The route creates an ephemeral OpenAI client, returns the validated deck plan, and discards request memory.

For a public deployment, add platform-level protections such as request-size limits, abuse monitoring, secret-redaction in logs, and a privacy notice appropriate to your hosting provider. Users should prefer restricted project API keys with spend limits.

## Architecture

```text
Project brief + optional template summary
                 |
                 v
       Next.js /api/generate
                 |
        OpenAI Responses API
       + Zod Structured Output
                 |
                 v
       Validated six-slide JSON
          |                 |
          v                 v
   Browser preview     PptxGenJS renderer
                            |
                            v
                   Editable PowerPoint
```

AI controls the content plan. A deterministic renderer controls slide geometry. This separation prevents the model from producing arbitrary drawing code or malformed presentation packages.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`, choose **Use sample**, and download the sample PowerPoint. An API key is only required for custom generation.

Production checks:

```bash
npm test
npm run lint
npm run build
```

## Deployment

The app can run on Vercel or any Node.js host that supports Next.js route handlers. No database is required for the current release.

```bash
npm run build
npm start
```

`OPENAI_API_KEY` is optional. The interface is designed for BYOK requests. If a server-side fallback key is added later, protect it with authentication, quotas, rate limits, and spend caps.

## Known limitations

- A supplied template is inspected for theme colors and slide count, but arbitrary template slide frames are not yet imported or edited.
- PDF export is not generated in the browser. Open the downloaded PPTX in PowerPoint, LibreOffice, or Google Slides and export the submission PDF.
- Web research is not automated. Users must provide exact source URLs and verify every factual claim.
- Prototype screenshots and Figma imports are planned but are not included in this release.
- The app follows the recent six-slide SIH baseline. Always verify the current official template before submission.

## Roadmap

- Exact template-frame inheritance
- Screenshot and Figma evidence placement
- Source retrieval with citation verification
- Per-slide regeneration without rewriting the full deck
- Server-side render previews and layout collision checks
- PDF export pipeline

## Skill

The repository includes the reusable Codex skill that defines SIH research, narrative, evidence, wireframe, template, and QA rules:

```text
skills/build-sih-pitch-decks/
```

Install it in Codex by copying that directory to your Codex skills folder.

## License

MIT

This repository is a maintained derivative of
[divyanshu-iitian/prastuti](https://github.com/divyanshu-iitian/prastuti)
(forked at `74ed711`), published for portfolio purposes by
[dscyrus07-dev](https://github.com/dscyrus07-dev). Changes since the fork
point are recorded in `CHANGELOG.md` and [`docs/technical-audit.md`](docs/technical-audit.md).
The MIT license and copyright notice are retained.
