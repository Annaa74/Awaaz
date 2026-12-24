# Testing strategy

**Status:** Website checks and Android unit tests, lint, and debug APK assembly have passed locally. Android instrumentation, emulator, physical-device, and hosted CI checks remain pending.

Website validation from `website/` passed on 2026-12-24: `npm run lint`, `npm run typecheck`, `npm run build`, `npm run e2e` (4/4 tests), and `npm run capture` (1/1). Browser tests visited all seven routes, checked mobile navigation and the illustrative Call Betu flow, and ran axe-core WCAG 2.1 A/AA scans with no reported violations. The capture run produced desktop/mobile screenshots, a final demo-state screenshot, and a click-through WebM under `evaluation/demo/`.

Android command `./gradlew --no-daemon testDebugUnitTest lint assembleDebug` passed on 2026-12-24 with JDK 17 and Android SDK Platform 37. Unit tests cover deterministic call parsing and session transitions. Compose UI tests cover the privacy/status copy, unsupported typed requests, and supported call intent with no contact match, but have not yet run. The CI definition is intended to run unit tests, lint, debug assembly, and emulator UI tests. Hosted results are not verified until a hosted run succeeds.

Remaining validation includes Android permission denial and grant paths, multiple contacts, real speech recognition availability and language behavior, call handoff, activity interruptions, offline/provider failure, TTS fallback, keyboard/screen-reader/zoom website review, physical-device behavior, dependency/security review, performance/battery measurement, and failure injection. Website axe checks do not substitute for manual accessibility testing. Do not infer Android runtime support from source inspection or a compile alone.

Android validation must include supported physical devices and OS/API versions. Website validation should include responsive, keyboard, accessibility, and browser checks. Backend security and performance checks apply only if a backend is implemented. Record exact commands, environment, and outcomes; never infer device behavior from a compile alone.
