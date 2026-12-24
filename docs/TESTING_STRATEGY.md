# Testing strategy

**Status:** Website lint, typecheck, static build, and Playwright/axe checks pass in the hosted workflow. Android unit tests, lint, and debug APK assembly pass locally and in CI. Android Compose instrumentation is being rerun in a hosted emulator; physical-device and speech tests have not been performed.

## Website

From `website/`, run:

```sh
npm ci
npm run lint
npm run typecheck
npm run build
npm run e2e
```

The Playwright suite checks all seven routes, the illustrative Call Betu interaction, mobile navigation, and axe-core WCAG 2.1 A/AA rules. Latest successful local run: 5 tests passed, including seven-route axe scans. Demo captures are kept in `evaluation/demo/`. Automated accessibility findings do not replace screen-reader, keyboard, zoom, contrast, or mobile-device review.

## Android

From `android/`, with JDK 17 and the Android SDK installed:

```sh
./gradlew --no-daemon testDebugUnitTest lint assembleDebug
./gradlew --no-daemon connectedDebugAndroidTest
```

The first command passes locally and in hosted CI. Unit tests cover deterministic call parsing and session transitions. Compose instrumentation covers initial privacy/capability disclosures, unsupported typed requests, and a supported typed request with no matching contact. Hosted emulator setup uses Android API 35 and software CPU emulation because the Linux runner has no hardware acceleration. An earlier run booted successfully but failed before test execution because the runner invoked Gradle outside the `android/` module; the corrected invocation is under validation. Do not report instrumentation as passed until that run completes successfully.

Emulator tests do not validate speech-service behavior, provider privacy, wake-word operation, real contact data, or device/OEM characteristics. Physical Android testing is a release gate.

## Remaining validation

- Permission grant, denial, and recovery flows.
- Multiple contacts and duplicate/partial name matching.
- Actual Hindi/Hinglish speech recognition, network fallback disclosures, and recognizer failures.
- Dialer handoff and cancellation on supported physical devices.
- Activity interruption, screen lock, lifecycle cancellation, and TTS unavailable/failure paths.
- Manual accessibility review using TalkBack, keyboard/switch access, zoom, and contrast checks.
- Dependency and security review, failure injection, performance, latency, and battery measurement.

Record exact commands, environment, and outcomes. A compile does not establish device behavior, and an illustrative website flow does not establish a working assistant capability.
