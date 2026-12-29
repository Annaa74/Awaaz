# Product requirements

**Status:** Product target remains broader than the first implemented slice. The seven-route website is live on GitHub Pages. A foreground Android speech-to-dialer foundation is implemented; hosted API 35 emulator unit/build/lint checks and three UI tests passed. Physical-device, real-speech, and wake-word validation remain open. The product is not release-ready.

## User problem

People who prefer speech, Hindi, Hinglish, or other Indian languages should be able to request common phone actions without navigating multiple apps. Awaaz must make action and outcome clear, especially when recognition is uncertain or an action has consequences.

## Initial user journey

1. User opens Awaaz (foreground interaction is the initial assumption).
2. Awaaz obtains microphone permission and records only for the active session.
3. Speech is transcribed and a bounded, deterministic call intent is identified.
4. The app resolves a contact locally; ambiguous matches prompt the user to choose.
5. The app presents or speaks the target and seeks confirmation when required by platform policy or product safety rules.
6. A native Android calling flow is launched. The app reports handoff success only when it can verify it; otherwise it describes the limitation.

The “Hey Awaaz” background wake-word journey is not an assumed MVP capability. Its feasibility and user-visible limitations need a separate decision.

## Implemented slice

- User starts speech recognition from the visible Android screen or types a request.
- Android requests `hi-IN` recognition and prefers its on-device recognizer where available; the transcript is editable before processing.
- A deterministic parser recognizes a bounded set of English, Roman Hindi/Hinglish, and Devanagari call phrases.
- Contacts are queried locally after permission. Missing or ambiguous matches are surfaced without opening the dialer.
- The user confirms the selected contact; Awaaz opens `ACTION_DIAL`. The person still places the call in the system dialer.
- Generic status/error speech is optional and currently depends on an installed offline English TTS voice; visible status remains available.

Unit tests, lint, debug APK assembly, and three Compose UI tests pass locally/in hosted CI as applicable. The emulator UI tests verify disclosure and deterministic request handling, not live speech recognition, access to real contacts, or dialing a phone number. Speech recognition behavior and all physical-device behavior remain unverified.

## MVP requirements

- Explain microphone and contacts permissions at the point of need; remain useful when denied.
- Show listening, processing, confirmation, completion, and recoverable error states.
- Support a call request in Hindi/Hinglish with editable or confirmable interpretation.
- Resolve contacts on-device and handle zero, one, or multiple matches.
- Require explicit confirmation before a direct call unless the approved Android action flow itself provides equivalent confirmation.
- Use speech output when available and provide a visible text fallback.
- Keep recordings transient by default; disclose any future remote processing before upload.
- Website accurately communicate what is available versus planned.

## Acceptance scenarios

- Clear single match: identify the contact, confirm as required, launch the native call flow, and report only observed outcome.
- Ambiguous match: ask which contact; do not initiate a call.
- No match: explain and offer retry; do not call.
- Permission denied, offline, provider failure, or TTS unavailable: give a clear fallback and retain no false success state.
- User cancels: stop the action and end the session without calling.

## Out of scope for first release

Messaging, settings changes, reminders, navigation, broad autonomous conversations, always-on wake-word operation, account sync, and persistent audio storage.
