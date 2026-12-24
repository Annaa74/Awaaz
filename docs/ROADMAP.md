# Roadmap

**Status:** Initial implementation is in review on feature branches; CI/deployment definitions await authorization to publish workflow files. Android build/runtime verification is pending.

1. **Foundation:** product/architecture docs and protected production `main` exist; licensing remains undecided.
2. **Website:** seven-route static site and illustrative interaction implemented; local lint/typecheck/build/browser/axe checks passed. Merge only after hosted CI; then confirm Pages deployment.
3. **Android foreground assistant:** Compose UI, user-started speech, deterministic call parser, local Contacts resolution, confirmation, `ACTION_DIAL`, and generic optional TTS are implemented in source. Automated tests are present; build/runtime and device acceptance remain pending.
4. **CI and delivery:** workflow branch is prepared to run website and Android checks in parallel and deploy Pages after successful `main` CI. Publishing that branch, the first hosted workflow run, and Pages setup are pending.
5. **Device validation:** test supported physical devices, Hindi/Hinglish recognition, permissions, ambiguity, lifecycle, TTS, and dialer handoff before support/release claims.
6. **Feasibility and integration:** investigate wake-word/background limits; evaluate Sarvam or other speech provider only if the native recognizer is insufficient for validated requirements.
7. **Backend/operations:** add API, secrets, telemetry, and persistence only if a product capability needs them.

Messaging, reminders, navigation, settings, additional languages, personalization, and continuous wake-word listening remain planned possibilities, not current functionality.
