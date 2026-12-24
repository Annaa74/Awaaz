# Awaaz

**Awaaz is an independently developed, voice-first Android assistant focused on Hindi, Hinglish, and other Indian-language interactions.** This repository contains an early website foundation and a foreground Android call-assistant foundation. It is not a complete or production-ready assistant.

The current Android slice is user-initiated from a visible screen: speech recognition produces an editable transcript, deterministic rules identify a supported call request, local Contacts lookup resolves candidates, and explicit confirmation opens the system dialer. It does not directly place a call. The website's “Call Betu” flow is an illustrative concept and does not use the device microphone, contacts, or Android APIs.

## Current status

| Area | Status |
| --- | --- |
| Product website | Implemented; lint, typecheck, static build, Playwright browser checks, and automated axe scans passed locally. Not deployed yet. |
| Android app | Initial foreground flow implemented; local unit tests, lint, and debug APK assembly passed with JDK 17 and Android SDK Platform 37. Emulator/physical-device behavior remains unverified. |
| Wake word / background listening | Planned; not implemented. |
| Speech recognition | Android `SpeechRecognizer` integration implemented; requests `hi-IN`, prefers on-device recognition when available. Provider behavior and language availability vary by device. |
| Intent and contacts | Deterministic supported call request parsing and permission-gated local Contacts matching implemented. |
| Call behavior | Explicit confirmation followed by `ACTION_DIAL`; user reviews and places the call in the dialer. |
| Spoken output | Optional generic status announcements when an offline English TTS voice is installed. No contact details are spoken. |
| Backend / Sarvam integration | Not implemented. No backend is currently justified for the local device action slice. |
| Production deployment | Main is the production branch with PR protections. CI and GitHub Pages workflows are prepared on an operations branch; first CI run and Pages deployment remain unverified. |
| Physical-device validation | Not performed. |

## Product vision

Awaaz aims to let people request common device actions naturally, beginning with “Hey Awaaz, Betu ko call kar do.” A full target journey includes wake-word activation, speech capture, language and intent understanding, contact resolution, appropriate confirmation, native action, and an accurate spoken response. Only the foreground voice-to-dialer foundation described above is currently implemented; the wake word and end-to-end hands-free experience remain future work.

## Architecture

```mermaid
flowchart LR
  U[User] --> UI[Android foreground Compose UI]
  UI --> SR[Android SpeechRecognizer]
  SR -->|editable transcript| P[Deterministic call parser]
  P --> C[Permission-gated local Contacts query]
  C --> X[Explicit confirmation]
  X --> D[Android ACTION_DIAL]
  D -->|user reviews and places call| TEL[System dialer]
  W[Static Next.js website] --> PUB[Product information and illustrative demo]
```

The Android client owns permissions, transcription review, deterministic intent parsing, local contact matching, confirmation, and the dialer handoff. Speech recognition is delegated to the Android recognition provider; on-device capability is preferred when exposed, but the default provider may process audio remotely. Awaaz does not retain recordings. No backend, database, or Sarvam integration exists yet. See [system architecture](docs/SYSTEM_ARCHITECTURE.md), [Android specification](docs/ANDROID_SPECIFICATION.md), and [security and privacy](docs/SECURITY_AND_PRIVACY.md).

## Repository layout

```text
android/                 Kotlin / Jetpack Compose Android application
website/                 Next.js static product website and Playwright suite
docs/                    Product, architecture, security, operations, and plans
evaluation/demo/         Website screenshots and click-through browser video
.github/workflows/       CI and GitHub Pages deployment pipeline
```

## Website development

Requirements: Node.js 22 or newer (Next.js 16 requires a supported current Node release), npm, and Playwright Chromium for browser tests.

```sh
cd website
npm ci
npx playwright install chromium
npm run lint
npm run typecheck
npm run build
npm run e2e
npm run capture
```

The seven routes are Home, Experience, Features, Languages, Technology, About, and Roadmap. The production build is a static export configured for the GitHub Pages project path `/Awaaz`. Current captures and reproducible steps are in [evaluation/demo](evaluation/demo/README.md). Automated accessibility checks cover WCAG 2.1 A/AA rules; manual keyboard, screen-reader, zoom, and device review is still required.

## Android development

Requirements: JDK 17 and Android SDK Platform 37. An emulator or device is required for instrumentation tests.

```sh
cd android
./gradlew testDebugUnitTest lint assembleDebug
./gradlew connectedDebugAndroidTest
```

The app supports user-started voice input and typed call requests, handles microphone and Contacts permissions, lets the user review/edit recognition text, disambiguates multiple matching contacts, asks before opening the dialer, and reports failures without claiming a call succeeded. Test transcripts are not used as speech evidence. `./gradlew --no-daemon testDebugUnitTest lint assembleDebug` passed locally on 2026-12-24. See [Android demo instructions](android/evaluation/demo/README.md). No emulator or physical-device run or capture has been recorded yet.

## CI and deployment

`main` is the production branch. Changes are intended to reach it by pull request after required validation. The prepared CI workflow runs website lint/typecheck/build and Android unit tests, lint, APK assembly, and Compose UI tests on an emulator. GitHub Pages deployment builds the website as a static artifact and publishes it after a push to `main`. The workflow definitions are not yet merged or verified in a hosted Actions run; Pages is not yet confirmed live. No backend infrastructure is deployed or required by the current feature slice.

## Privacy and security

- Microphone and Contacts permissions are requested only for the corresponding user action.
- Contact lookup and call intent parsing stay on-device.
- Speech recognition may be processed by the configured Android provider; the UI discloses this variability and does not persist audio.
- The app uses `ACTION_DIAL`, not direct-call permission, and requires a user confirmation before handing the number to the dialer.
- Do not commit credentials, personal contact data, voice samples, or generated local build artifacts.
- There are no server credentials, backend APIs, analytics, or persistent user records in the current implementation.

Review [threat model](docs/THREAT_MODEL.md) and [security and privacy](docs/SECURITY_AND_PRIVACY.md) before adding remote processing or more privileged device actions.

## Roadmap

1. Merge and verify CI, then deploy the static website from protected `main`.
2. Run Android unit and emulator UI tests in hosted CI; correct any build/runtime issues they reveal.
3. Validate speech provider behavior, Hindi/Hinglish parsing, permissions, contact ambiguity, lifecycle interruptions, TTS availability, and dialer handoff on supported physical devices.
4. Evaluate wake-word feasibility and privacy/battery constraints before implementing any background microphone behavior.
5. Evaluate Sarvam or other providers only for capabilities that cannot be handled locally; document cost, latency, data handling, and failure behavior first.

Messaging, reminders, app launching, settings, calendar, navigation, personalized context, and continuous wake-word listening are planned possibilities, not implemented capabilities. Keep [roadmap](docs/ROADMAP.md) and the decision log current as implementation changes.

## Contribution and licensing

Use scoped feature branches and pull requests into protected `main`. Keep product and implementation status truthful and add evidence for test claims. The project license remains undecided; no reuse or redistribution permission is granted until a license is selected.
