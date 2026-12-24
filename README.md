# Awaaz

**Awaaz is a proposed voice-first Android assistant focused on natural Hindi, Hinglish, and other Indian-language interactions.** This repository currently contains product and engineering planning documents only. No application, website, backend, speech integration, or deployment has been implemented or tested.

## Vision

Awaaz aims to let people ask for common device actions naturally. The initial target interaction is “Hey Awaaz, Betu ko call kar do”: capture the request, identify the intended action and contact, ask for confirmation when required, launch the appropriate Android calling flow, and report the result accurately.

## Status

| Area | Status |
| --- | --- |
| Product and architecture foundation | Proposed; under review |
| Website | Planned; not implemented |
| Android app and assistant integration | Planned; not implemented |
| Backend and AI providers | Under evaluation; not implemented |
| GitHub repository | Local workspace only; not initialized or published |
| Tests and device validation | Not run; no implementation exists |

## Proposed architecture

```mermaid
flowchart LR
  U[User] <--> A[Android assistant]
  A -->|local speech, intent, contacts, confirmation, native action where feasible| D[Android platform]
  A <-->|minimum necessary requests| B[Optional backend boundary]
  B --> O[Provider adapter]
  O --> S[Speech or language provider]
  W[Product website] --> V[Public product information]
```

The Android client should own device permissions, local contact resolution, confirmation, and native actions. A backend is justified only for capabilities that require remote processing, with credentials held server-side. The website is independently deployable and must distinguish shipped behavior from plans. This is a proposal, not an implemented design.

## Product scope

The first product milestone targets a clear assistant interface, permission and audio-session handling, speech recognition, deterministic call-intent handling, local contact matching, safe confirmation, native call handoff, and spoken feedback. Wake-word detection and always-available background listening require a separate Android feasibility decision. Messaging, reminders, navigation, settings control, and other future actions are not in the initial scope.

## Technology candidates

- Android: Kotlin, Jetpack Compose, Android platform APIs.
- Website: Next.js, TypeScript, Tailwind CSS, shadcn/ui, Motion.
- Backend: Python/FastAPI only if a validated remote capability requires it.
- Speech and language: provider-neutral interfaces; Sarvam products are candidates pending official documentation, terms, language coverage, latency, and cost review.
- Hosting and persistence: undecided; avoid a database until a concrete persistence requirement exists.

Versions and provider details have not yet been verified. See [TECH_STACK.md](docs/TECH_STACK.md) and [DECISION_LOG.md](docs/DECISION_LOG.md).

## Repository map

```text
README.md
AGENTS.md
.gitignore
docs/
  PRD.md                         PRODUCT_VISION.md
  SYSTEM_ARCHITECTURE.md         TECH_STACK.md
  DESIGN_SYSTEM.md               WEBSITE_SPECIFICATION.md
  ANDROID_SPECIFICATION.md       DEPLOYMENT_STRATEGY.md
  SECURITY_AND_PRIVACY.md        THREAT_MODEL.md
  RELIABILITY_STRATEGY.md        OBSERVABILITY_STRATEGY.md
  SCALABILITY_PLAN.md            PERFORMANCE_BUDGET.md
  TESTING_STRATEGY.md            OPERATIONAL_RUNBOOK.md
  ROADMAP.md                     DECISION_LOG.md
  plans/                          milestone implementation plans
```

## Development

There is currently no runnable application or dependency manifest. Do not install dependencies or claim a successful build until a workstream is approved and initialized. Planned setup and validation instructions will be added alongside the relevant implementation. Current host discovery: Node.js 24.18.0, npm 11.16.0, Python 3.9.6; Java, Android SDK command-line tools, and `adb` were not found in PATH.

## Security and privacy

The design target is local-first execution, data minimization, no unnecessary audio retention, and server-side secrets only. No security audit has been performed because there is no implementation. See [SECURITY_AND_PRIVACY.md](docs/SECURITY_AND_PRIVACY.md) and [THREAT_MODEL.md](docs/THREAT_MODEL.md).

## Contributing

This is a private local planning workspace and is not yet an initialized or published repository. Proposed contribution, review, and release practices are described in [ROADMAP.md](docs/ROADMAP.md); a formal contribution guide should be added when repository publication is approved.

## License

No license has been selected. No reuse or redistribution permission is granted by this planning document. Select and review a license before public publication.
