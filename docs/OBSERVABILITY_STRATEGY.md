# Observability strategy

**Status:** Proposed; no telemetry is configured.

Collect operational signals needed to diagnose stage latency and failures: app/session stage, coarse outcome code, provider availability, request duration, and service health. Avoid raw audio, transcripts, contact names/numbers, tokens, and unnecessary stable identifiers. Apply access controls and retention limits to telemetry.

If a backend exists, add structured logs, request correlation IDs, health checks, latency/error metrics, provider monitoring, resource/cost dashboards, and actionable alerts. Add distributed traces only if multiple service boundaries make them useful. Establish thresholds from observed baseline data, not invented targets.
