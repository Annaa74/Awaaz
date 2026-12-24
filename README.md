# Awaaz

**Technology that listens. Intelligence that understands. A voice that feels familiar.**

Awaaz is an independently developed, voice-first Android assistant project focused on natural Hindi, Hinglish, and Indian-language interactions. The initial product target is a safe call handoff from a spoken request such as “Betu ko call kar do.”

- **Product website:** [annaa74.github.io/Awaaz](https://annaa74.github.io/Awaaz/)
- **Repository:** [github.com/Annaa74/Awaaz](https://github.com/Annaa74/Awaaz)
- **Status:** Early development. The website is live; the Android foreground-assistant foundation is under development and has not been validated on a physical phone.

## What Awaaz is building

Awaaz aims to make common phone tasks accessible through natural speech, with local device actions, explicit confirmation, and clear recovery when something fails. The first Android slice is designed to recognize a Hindi call request, resolve a contact on-device, ask before handing off, and open Android's dialer. Awaaz must report a handoff accurately; opening the dialer does not mean a call was placed or answered.

## Current status

| Area | Status | Evidence and limits |
| --- | --- | --- |
| Product website | **Implemented and deployed** | Seven responsive pages; illustrative “Call Betu” walkthrough; static GitHub Pages deployment. The demo does not use a microphone or place a call. |
| Android app | **In development** | Foreground Compose interface, tap-to-start speech recognition, deterministic call-request parsing, contact lookup, confirmation, and `ACTION_DIAL` are in the Android implementation workstream. Physical-device validation is outstanding. |
| Wake word (“Hey Awaaz”) | **Planned / feasibility work** | Not implemented. Android background microphone access, battery impact, device support, and distribution policy require a dedicated feasibility gate. |
| Backend | **Not implemented** | No backend is currently required for the local call flow. |
| Sarvam integration | **Not implemented** | Sarvam products remain candidates for separately evaluated speech capabilities. There is no partnership or endorsement claim. |
| Messaging, reminders, navigation, settings | **Planned** | Not implemented; excluded from the initial call-flow scope. |

## How the initial Android flow is designed

```mermaid
sequenceDiagram
  actor User
  participant App as Awaaz Android app
  participant OS as Android speech and contacts APIs
  participant Dialer as Android dialer
  User->>App: Tap Start voice input
  App->>OS: Request Hindi speech recognition
  OS-->>App: Transcript for user review
  User->>App: Choose Understand call request
  App->>OS: Resolve matching contact locally
  OS-->>App: Candidate contact(s)
  App->>User: Show contact and ask for confirmation
  User->>App: Confirm handoff
  App->>Dialer: Open ACTION_DIAL with selected number
  Dialer-->>User: Review or place call in system UI
```

Each sensitive transition is visible. Contact access is requested only when a call request needs resolution. The app does not claim the call completed merely because it opened the dialer. See [system architecture](docs/SYSTEM_ARCHITECTURE.md) and [Android specification](docs/ANDROID_SPECIFICATION.md).

## Website

The product site uses Next.js, TypeScript, Tailwind CSS, and Motion. It is statically exported and deployed to GitHub Pages from `main` after the required CI checks pass. The brand uses warm white `#FFF9F1`, soft blue `#8DB6D9`, and warm orange `#F28B45`, with darker semantic colors for readable text and controls.

Pages: Home, Experience, Features, Languages, Technology, About, and Roadmap. The call-flow demo is an illustration, not a live assistant capability. Three original logo directions are being explored; the current mark is provisional.

### Run locally

```sh
cd website
npm ci
npm run dev
```

### Validate and build

```sh
cd website
npm run lint
npm run typecheck
npm run build
npm run e2e
```

The Playwright suite checks routes, key interactions, responsive navigation, screenshots, and automated axe accessibility findings. Automated checks do not replace manual assistive-technology and device review.

## Android application

The Android client is built with Kotlin, Jetpack Compose, and Android native APIs. See [Android specification](docs/ANDROID_SPECIFICATION.md) for permissions, speech, local contact resolution, call confirmation, error handling, and the wake-word feasibility gate.

```sh
cd android
./gradlew testDebugUnitTest lint assembleDebug
```

`connectedDebugAndroidTest` additionally requires a configured Android emulator or connected test device. Do not treat emulator UI tests as speech-recognition or physical-device validation. See [testing strategy](docs/TESTING_STRATEGY.md).

## Architecture and operations

The Android app should own permissions, contact data, confirmation, and native actions. A backend should be added only when a concrete remote capability requires it. No database, account system, or cloud audio storage is currently in use.

GitHub Actions validates the workstreams changed in a pull request; pushes to production `main` validate both website and Android before Pages deployment. Android app distribution is not configured. See [deployment strategy](docs/DEPLOYMENT_STRATEGY.md) and [operational runbook](docs/OPERATIONAL_RUNBOOK.md).

## Security and privacy

- Keep contact lookup and native device actions on-device where possible.
- Request Android permissions only when the user invokes a capability that needs them.
- Never commit API keys, local `.env` files, personal audio, or contact data.
- Do not put sensitive commands, contact details, or recordings in logs.
- A speech-recognition provider may process audio remotely if on-device recognition is unavailable; the Android UI must disclose this limitation.

Review [security and privacy](docs/SECURITY_AND_PRIVACY.md) and the [threat model](docs/THREAT_MODEL.md). This project has not completed a production security audit.

## Repository map

```text
android/            Android app and tests
website/            Product website and Playwright checks
docs/               Product, architecture, design, security, and operations
evaluation/         Demo captures and design explorations
.github/workflows/  CI and website deployment
```

## Contributing

Development changes should use focused branches and pull requests to `main`. Keep product status accurate, add or update tests for behavior changes, and document material architectural decisions in `docs/DECISION_LOG.md`. See [AGENTS.md](AGENTS.md) for repository instructions.

## Roadmap

The next priorities are reliable Android foreground voice interaction, emulator and physical-device validation, accurate voice/action feedback, and a separate feasibility decision for wake-word support. Provider integrations, backend services, and additional actions should be added only when justified. See [roadmap](docs/ROADMAP.md).

## License

No license has been selected. All rights are reserved by default; no reuse or redistribution permission is granted unless a license is added.
