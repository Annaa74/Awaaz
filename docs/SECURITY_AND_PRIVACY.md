# Security and privacy

**Status:** Design requirements; no implementation or security review has been completed.

## Requirements

- Use TLS for network traffic and authenticate/authorize any private API.
- Keep provider credentials server-side; never include secrets in app bundles, frontend code, logs, docs, or source control.
- Request microphone and contacts access only when the feature needs them; explain purpose and support denial.
- Resolve contacts and execute device actions locally where feasible.
- Upload audio only when required, after clear disclosure; do not retain recordings by default.
- Redact transcripts, contact data, audio, and identifiers from logs and analytics.
- Define retention, deletion, access, and incident procedures before collecting persistent user data.
- Validate input, enforce bounded payloads/timeouts, and rate limit exposed APIs.

## Review gates

Threat-model each new data flow; inspect dependencies and permissions; check repository contents for secrets before any public push; review Android exported components and intent handling; test authorization and abuse controls. No security claim should exceed completed evidence.
