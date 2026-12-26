# System architecture

**Status:** Static website is deployed on GitHub Pages. Android foreground boundaries are implemented; hosted API 35 emulator unit/build/lint checks and three Compose UI tests passed. Physical-device, real-speech, and wake-word behavior remain under validation. Backend and separate provider integrations are deferred.

## Components and responsibilities

- **Android assistant:** UI/session state, permissions, capture lifecycle, transcript display, deterministic intent routing, local contact lookup, confirmation, Android action handoff, and user-facing recovery.
- **Optional service boundary:** authenticated, validated, rate-limited API for only those operations that cannot reasonably run on-device. It must not proxy contacts or device actions.
- **Provider adapters:** isolate any speech/language vendor behind narrow interfaces, explicit timeouts, bounded retries, redacted telemetry, and failure mapping.
- **Website:** public product information and interactive explanation; no device permissions, secrets, or operational dependency on the assistant API for static content.
- **Infrastructure:** managed deployment, secret storage, monitoring, backups only if persistence is later justified.

```mermaid
flowchart TD
  Person --> UI[Android foreground Compose UI]
  UI --> SR[Android SpeechRecognizer]
  SR -->|editable transcript; device/provider-dependent processing| Parser[Deterministic bounded parser]
  Parser -->|supported call request| Contacts[Permission-gated local Contacts Provider]
  Contacts --> Confirm[User selects and confirms]
  Confirm --> Dialer[Android ACTION_DIAL]
  Dialer --> Person
  Browser --> Site[Static Next.js site]
  Site --> Pages[GitHub Pages after CI success]
  UI -. future capability only .-> API[Optional backend, not implemented]
```

## Trust boundaries

1. Microphone and Contacts APIs are permission boundaries on-device.
2. Any network upload crosses the device-to-service boundary and must be disclosed, encrypted, minimized, and time bounded.
3. Backend-to-provider traffic uses server-managed credentials and provider-specific data controls.
4. Website visitors are untrusted inputs; public pages must not expose credentials or internal operational data.

## Coordination contracts

- Android owns action authorization and execution; backend responses may suggest an intent but cannot directly execute a native action.
- Speech integrations return transcript plus available confidence/locale metadata; callers must handle missing confidence.
- Website claims must use the same capability status vocabulary as the product roadmap.
- Provider interfaces and data-retention rules must be decided before remote speech integration.

Current Android speech integration requests `hi-IN` and prefers Android's on-device recognizer when available; fallback behavior belongs to the device's recognition provider. The app reviews the transcript before parsing. The deterministic parser and contact resolver run locally, and the only call action is `ACTION_DIAL` after confirmation. The website demo is illustrative and has no Android or microphone integration.

## Deferred decisions

Backend necessity, separate hosted speech provider choice, authentication, persistence, wake-word approach, physical-device support matrix, and final provider contracts remain deferred. Website hosting is GitHub Pages and has been deployed. Resolve other decisions only when a scoped capability requires them.
