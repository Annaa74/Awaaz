# Threat model

**Status:** Initial model informed by the current foreground Android and static website implementation. Formal security review and device/provider validation remain pending; no backend or persistent data store exists.

| Threat | Impact | Initial control direction |
| --- | --- | --- |
| Unauthorized API use or abuse | Cost, data exposure, service degradation | Minimize API surface; authentication, authorization, validation, rate limits, quotas, monitoring. |
| Leaked provider credential | Provider abuse and cost | Server-side secret store, least privilege, rotation, no client embedding, redacted logs. |
| Malicious or ambiguous speech/input | Wrong or unintended action | Bounded intents, match disambiguation, confirmation, cancellation, no model-authorized direct execution. |
| Prompt injection through remote content | Unsafe interpretation or data disclosure | Treat model output as untrusted structured suggestion; local policy validation and allowlisted actions. |
| Audio/transcript/contact exposure | Privacy harm | Local processing where practical, minimization, transient handling, access controls, redaction, deletion policy. |
| Unsafe Android component/intent exposure | Unauthorized device behavior | Explicit component export rules, permission checks, allowlisted intents, platform review. |
| Dependency compromise | Supply-chain or runtime compromise | Pin and review dependencies, update process, vulnerability monitoring, minimal dependency set. |
| Provider outage or degraded recognition | Failed or misleading interaction | Timeouts, bounded retries where safe, fallback input, honest failure state; never claim an action succeeded. |

Trust boundaries are listed in `SYSTEM_ARCHITECTURE.md`. Revisit this model when network flows, persistence, authentication, or device actions are concretely designed.
