# Reliability strategy

**Status:** Proposed; no runtime measurements or SLOs exist.

Treat each interaction as a stateful, cancelable operation. Model capture, recognition, interpretation, resolution, confirmation, action handoff, and response as explicit states. Set bounded timeouts for remote calls; retry only safe, idempotent requests with capped exponential backoff and jitter. Do not automatically retry a call action. Use request identifiers for remote idempotency if a backend is introduced.

On interruption, offline state, permission denial, provider failure, or uncertain recognition, preserve user control and provide a usable retry/text path. Report action success only when observable evidence supports it. Measure failure rates by stage without recording sensitive content. Define SLOs only after representative measurements.
