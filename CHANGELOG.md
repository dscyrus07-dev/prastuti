# Changelog

## Derivative maintenance entry (2026)

Maintained derivative fork: https://github.com/dscyrus07-dev/prastuti
(upstream `divyanshu-iitian/prastuti`, forked at `74ed711`).

### Security

* **deps:** cleared all 22 npm-audit findings → 0 (next/eslint-config-next
  16.2.12 → 16.5.3, vitest 4.1.10 → 4.1.12, zod ^3 → ^4.6.7,
  `image-size` forced to ^2.4.0 via `overrides`)

### Bug Fixes (derivative)

* **route:** request body is now read with a hard 120 KB streamed cap —
  the `Content-Length` pre-check alone could be bypassed by chunked bodies
* **route:** malformed JSON returns 400 (`"Request body must be valid
  JSON."`) instead of a generic 502 generation failure
* **schema:** optional brief fields normalize empty/whitespace input to
  `TBD` — `.default()` never fired because the form submits every key
* **ui:** index-suffixed React keys on model-generated lists to avoid
  duplicate-key collisions
* **tests:** `@/` alias mapped in `vitest.config.ts`

### Added (derivative)

* 9 new tests: route input handling (5), template inspector (2),
  brief normalization (2)
* `docs/technical-audit.md`, `docs/system-design.md`, `docs/MRD.md`,
  `docs/PRD.md`, `docs/diagrams/*.mmd`
