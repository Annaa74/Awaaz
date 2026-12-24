# Roadmap

**Status:** The website foundation is implemented and live. Android foreground-assistant foundation is implemented and its hosted emulator UI tests pass; physical-device and speech validation remain open. This is an engineering sequence, not a release commitment.

1. **Foundation:** product and architecture documents, the public repository, protected production `main`, CI, and static website deployment are established. Licensing remains undecided.
2. **Website:** seven status-accurate routes and an accessible illustrative interaction are implemented, tested, and deployed. Complete manual accessibility review and select a final mark after owner review of the three explorations.
3. **Android foreground assistant:** source covers tap-to-start speech, bounded intent, local contact resolution, confirmation, native dialer handoff, and optional spoken status. Complete hosted emulator instrumentation, then validate on physical devices.
4. **Speech and wake-word feasibility:** measure recognizer quality and remote-processing behavior; evaluate providers and Android wake-word constraints before any integration.
5. **Backend and operations:** add API, secrets, telemetry, deployment environments, or persistence only if a product requirement justifies them.
6. **Release validation:** complete physical-device, privacy/security, performance, failure, accessibility, and cost evaluation before release claims.

Messaging, reminders, navigation, settings, additional languages, personalization, and continuous wake-word listening remain planned possibilities, not current functionality.
