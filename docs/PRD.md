# Product requirements

**Status:** Proposed; no product behavior implemented.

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
