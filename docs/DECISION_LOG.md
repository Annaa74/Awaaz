# Decision log

**Status:** Decisions accepted for the initial implementation; runtime and production validation remain open where noted.

## 2026-12-24 — Adopt the Awaaz brand direction

- **Decision:** Use warm white `#FFF9F1`, soft blue `#8DB6D9`, and warm orange `#F28B45`, with darker supporting colors for readable text and primary controls. Keep the site spacious, human, and language-led.
- **Reference:** Sarvam AI's public product website informed general design lessons: strong editorial hierarchy, meaningful product demonstrations, Indian-language examples in context, clear capability groupings, and progressive disclosure from product value to technical detail.
- **Boundary:** Awaaz uses original copy, marks, and assets. This reference does not imply a Sarvam partnership, affiliation, or endorsement.
- **Logo status:** Waveform, abstract gateway, and abstract A monogram are explorations. The waveform remains provisional pending owner selection.

## 2026-12-24 — Use a modern, motion-led product interface

- **Decision:** Rebuild the public website with strong editorial hierarchy, rounded product surfaces, an animated voice orb, and interactive state transitions. Keep the implementation light and calm rather than copying any reference brand's proprietary identity.
- **Reference:** Sarvam AI's public website informed general product-design lessons such as clear capability grouping and a direct path from human value to technical detail.
- **Boundary:** The Awaaz site retains its own warm-white, blue, and orange palette and does not borrow Sarvam branding or assets.

## 2026-12-25 — Match Fonting's system typography and use the supplied section image

- **Decision:** Use Fonting's system UI font stack throughout Awaaz; its bundled display faces are limited to specimens on that site. Convert the supplied rainbow TIFF to JPEG and use it as the Current status section background, not the footer.
- **Asset:** `website/public/media/awaaz-footer-background.jpeg`.

## 2026-12-25 — Add an evidence-led project status panel

- **Decision:** Place the current project status in the middle of the homepage and show three illustrative Android UI mockups beside it.
- **Boundary:** Label the mockups as illustrations, not screenshots. Keep the emulator test scope distinct from unverified physical-device, real-speech, and wake-word behavior.
- **Evidence:** Hosted API 35 emulator CI passed unit, lint/build, and three Compose UI tests; physical-device and speech validation remain open.

## 2026-12-24 — Begin with a local-first Android boundary

- **Decision:** Keep contact lookup, action confirmation, and native device action on Android; add backend and persistence only for a demonstrated need.
- **Reason:** Reduces unnecessary data transfer, latency, service cost, and security exposure.
- **Alternatives:** Route every request through a backend; rejected for the initial target because local capabilities can handle key steps.
- **State:** Implemented for the current local call flow. Revisit if a required remote capability is selected.

## 2026-12-24 — Treat wake-word operation as a feasibility gate

- **Decision:** Start with user-visible foreground voice input; treat wake-word and always-available listening as a separate feasibility gate.
- **Reason:** Background microphone behavior, battery impact, permissions, policy, and OEM differences require current platform verification.
- **State:** Foreground flow implemented. Wake-word feasibility, policy, battery, and device testing are pending.

## 2026-12-24 — Public repository; license still undecided

- **Proposal:** Public repository contains only approved Awaaz project materials. Select and review a license before accepting third-party contributions or granting reuse permissions.
- **State:** Repository `Annaa74/Awaaz` is public. License remains undecided; no reuse rights are granted by the project.

## 2026-12-24 — Use main as production and GitHub Pages for the static website

- **Decision:** `main` is the production branch. Require PR and passing CI before changes land there. Deploy the statically exported website to GitHub Pages from `main` with GitHub Actions.
- **Reason:** The website is informational and interactive but does not require server-side runtime features. Static hosting avoids an unnecessary backend and keeps initial operating cost low. Android artifacts remain independently built and released.
- **Trade-offs:** Next.js server-only features are unavailable in the static export; repository base path must be configured. A custom domain and Android app distribution are not yet set up.
- **State:** Public repository and protected `main` are active. Pull requests require CI, and the static website deploy workflow has completed successfully. The live site is available at [annaa74.github.io/Awaaz](https://annaa74.github.io/Awaaz/). Android app distribution is not configured.

## 2026-12-24 — Call handoff uses ACTION_DIAL

- **Decision:** Require explicit confirmation, then open Android's dialer with the selected number. Do not use direct-call permission in the initial slice.
- **Reason:** The user can review or cancel the action in the system dialer; Awaaz cannot mistake handoff for a completed call.
- **State:** Implemented in the Android foreground flow. Local unit tests, lint, and debug APK assembly pass; hosted emulator UI validation is in progress. Physical-device testing remains pending.

## 2026-12-24 — Pin Android build tooling to a released plugin

- **Decision:** Use Android Gradle Plugin 9.5.0 with Gradle 9.6.0 for the Android foundation.
- **Reason:** The initially pinned AGP 9.6.0 could not be resolved from the configured plugin repositories. AGP 9.5.0 is a released version and the local build completed with it.
- **State:** Local unit tests, lint, and debug APK assembly pass. Hosted emulator validation is in progress; physical-device validation remains pending.

## 2026-12-24 — Website is a static export

- **Decision:** Build the product site as a static Next.js export at the GitHub Pages project path `/Awaaz`.
- **Reason:** Current site needs no server-side runtime, persistence, or backend and can be hosted with low operational overhead.
- **State:** Local static build and browser checks passed; production deployment is live at [annaa74.github.io/Awaaz](https://annaa74.github.io/Awaaz/).
