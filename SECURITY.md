# Security

## API keys

Prastuti does not intentionally persist user-supplied API keys. Do not add request-body logging, session replay, analytics payload capture, or error serialization that could record the `apiKey` field.

If you deploy a modified version:

- keep API calls server-side;
- redact authorization material from logs and traces;
- cap request size and model duration;
- use restricted project keys with spend limits;
- add rate limits if a shared server key is introduced;
- review hosting-provider logs and observability integrations;
- keep dependencies and the OpenAI SDK current.

## Reporting a vulnerability

Open a private GitHub security advisory for the repository. Do not publish live keys, personal data, or an exploitable proof against a public deployment.
