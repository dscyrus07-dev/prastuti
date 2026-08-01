# Engineering diagram playbook for SIH decks

Use this playbook when a jury must evaluate whether the system can actually be built, operated, secured, observed, and recovered.

## Blocking principle

Every technical visual must answer a concrete engineering question. A polished row such as `Frontend -> Backend -> AI -> Database` fails because it omits responsibilities, protocols, state, trust, failure behavior, and operational evidence.

## Required views

Across a six-slide engineering-heavy submission, show the smallest coherent set covering:

1. **Context and trust:** actors, external systems, devices, networks, tenancy/security boundaries, and data ownership.
2. **Components and data flow:** named modules, responsibilities, protocols, reads/writes, queues, stores, and governance controls.
3. **Sequence or state:** exact actors/messages for the core journey, plus replay, conflict, dependency, or failure branches.
4. **Deployment and reliability:** runtime units, scale boundaries, durable truth, health signals, workers, and recovery paths.
5. **Evidence lineage:** source, checksum/version, quality, assessment, approval, citation, and audit.

## Component architecture contract

- Name real project components and responsibilities.
- Label important connectors with protocol or payload: `HTTPS/JSON`, `STAC item`, `signed upload`, `job_id`, `object_key`, `audit event`.
- Distinguish synchronous request/response, asynchronous work, persistent writes, and control/audit events.
- Identify authoritative stores; caches and brokers must not appear to be durable truth.
- Draw trust and tenancy boundaries around actual enforcement points.
- Keep connectors attached, directional, and free of ambiguous crossings.

## Sequence and state contract

- Use exact actors rather than generic `User/System` labels.
- Number messages and name meaningful payload fields.
- Include authorization, validation, persistence, and observable response.
- Show duplicate replay, dependency blocked, checksum mismatch, stale version, broker retry, or evidence insufficiency where relevant.
- State the idempotency key or concurrency control when duplicate execution is harmful.
- Mark durable, retryable, terminal, rejected, and conflict states.

## Reliability contract

Map every important risk as:

`failure -> detection -> fallback/degradation -> recovery -> observable signal`

Include at least three project-specific failures. A mitigation without a trigger, recovery mechanism, and signal is incomplete.

## AI and evidence governance

Show retrieval authorization, source citations, abstention conditions, human approval, model/prompt version, and prohibition of automatic publishing where applicable. The defensible lineage is:

`source identity -> checksum/version -> quality rule -> derived assessment -> reviewer approval -> citation/provenance -> immutable audit event`

## Screenshot-to-system proof

- Connect every authentic screenshot to a named component, sequence step, state, or exception.
- Caption what it proves: offline queue, conflict, role-scoped review, cited answer, abstention, approval, or audit history.
- Prefer authentic exception states over extra landing pages.
- Never present conceptual UI as implemented product proof.

## Six-slide mapping

- Slide 2: fragmented topology vs closed loop; verification hierarchy; state machine; permissions.
- Slide 3: component/trust architecture; message-level sequence; screenshots mapped to steps/exceptions.
- Slide 4: deployment topology; reliability matrix; security invariants; SLO/pilot gates; cost assumptions.
- Slide 5: telemetry-to-impact chain and operating ownership.
- Slide 6: standards/datasets, alternatives, validation, repository/demo/CI proof.

## Engineering QA gates

Fail the deck if any answer is no:

- Are durable truth, cache, queue, and object storage distinct?
- Are sync, async, write, and audit/control paths distinguishable?
- Does the core sequence include authorization, validation, persistence, and response?
- Are duplicate, retry, conflict, or dependency failures explicit?
- Are trust boundaries and server-side enforcement points visible?
- Do reliability claims include detection and observable signals?
- Is AI bounded by citations, abstention, approval, and audit where relevant?
- Does every screenshot prove a named step, state, or exception?
- Are connector directions and attachments correct after rendering?
- Would replacing the project name make the diagram nonsensical? If not, it is still generic.
