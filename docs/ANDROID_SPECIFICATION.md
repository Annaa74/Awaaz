# Android specification

**Status:** Initial foreground call flow is implemented under `android/`; local unit tests, Android lint, and debug APK assembly passed on 2026-12-24 using JDK 17 and Android SDK Platform 37. Emulator and physical-device behavior remain unverified.

## Implemented foundation

- Compose screen with explicit assistant session states and typed request fallback.
- Microphone permission requested only after the user starts voice input; Contacts permission requested only for a parsed call request.
- User-visible `SpeechRecognizer` lifecycle, cancellation on screen stop, and transcript review before intent processing. Recognition requests `hi-IN` and prefers on-device recognition when Android reports it available.
- Bounded deterministic parser for supported English, Roman Hindi/Hinglish, and Devanagari call phrases.
- Local Contacts lookup with no-match, one-match, and multiple-match states.
- Explicit user confirmation before opening `ACTION_DIAL`; the app does not request direct-call permission and never claims the call was placed.
- Error messages for unsupported requests, permission denial, missing contacts, unavailable recognizer, and unavailable dialer.
- Optional generic status announcements only when an offline English voice exists; personal contact details are not passed to TTS. Visible text remains the fallback.
- No audio recording persistence, backend, Sarvam integration, wake word, or background microphone service.

The implementation and current device limitations are described in [`android/README.md`](../android/README.md). Typed parser/session unit tests passed locally. Compose UI tests exist but require an emulator and have not yet run.

## Platform investigation gate

Before wake-word work, verify current Android documentation and target API behavior for `VoiceInteractionService`, foreground services, microphone access restrictions, battery impact, Play policy, and OEM variability. Always-on listening is not assumed. Record supported devices and limitations.

## Acceptance and validation

Current local unit cases cover parser inputs and session transitions. Instrumentation cases cover initial screen/privacy disclosure, unsupported typed commands, and a supported call intent with no contact match. Instrumentation does not fake speech recognition or a successful call. Multi-match selection, permission denial, real speech-provider language behavior, confirmation-to-dialer handoff, lifecycle interruptions, offline behavior, and TTS availability still require emulator/device coverage. Physical-device testing is required before claiming device support. Hosted CI and emulator validation remain pending.
