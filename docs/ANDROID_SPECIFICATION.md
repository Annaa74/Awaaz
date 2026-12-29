# Android specification

**Status:** Foreground assistant foundation implemented. Hosted API 35 emulator checks passed, including three Compose UI tests; physical-device, real speech, and wake-word behavior remain unverified. The app is not release-ready.

## Implemented foundation

- Kotlin and Jetpack Compose assistant screen using Awaaz's semantic light palette.
- Microphone permission and explicit tap-to-start foreground speech recognition requesting `hi-IN`.
- On-device recognition is preferred when the Android recognizer reports support. Otherwise the configured Android recognition provider may process audio remotely; the UI discloses this and offers typed input.
- Transcript review before a bounded deterministic parser recognizes supported English, Roman Hindi/Hinglish, and Devanagari call phrases.
- Contacts permission requested only when interpreting a call request; matching contacts are read locally and ambiguous or missing results do not proceed.
- Explicit confirmation before opening Android `ACTION_DIAL`. The user still controls whether to place the call in the system dialer.
- Visible status/error text plus optional generic status speech only when an installed offline English TTS voice is available. Contact names and phone numbers are not spoken by this status path.
- Recognition is cancelled when the activity stops; microphone input is not kept running in the background.

## Not implemented

- “Hey Awaaz” wake word or background hotword listening.
- `VoiceInteractionService`, default-assistant role, direct calling, or any background call action.
- Sarvam or other cloud-provider SDK integration, Awaaz backend, account system, or persistent audio storage.
- Messaging, settings changes, reminders, navigation, additional actions, and broad conversational orchestration.

## Wake-word feasibility gate

Android keeps the currently selected `VoiceInteractionService` available for hotword listening, but this app does not currently implement or register one. Modern Android also applies while-in-use microphone restrictions to foreground services; a normal app cannot treat a persistent microphone as unrestricted. AOSP's hardware hotword path depends on device DSP and platform interfaces, and emulator support is not representative of physical hotword hardware. Any wake-word proposal needs a separate decision covering default-assistant onboarding, model licensing and language quality, supported hardware/API combinations, battery measurements, privacy UX, distribution policy, and recovery behavior.

References: [VoiceInteractionService API](https://developer.android.com/reference/android/service/voice/VoiceInteractionService), [foreground-service background-start restrictions](https://developer.android.com/develop/background-work/services/fgs/restrictions-bg-start), and [AOSP voice interaction guide](https://source.android.com/docs/automotive/voice/voice_interaction_guide/app_development).

## Validation status

- Local: `./gradlew --no-daemon testDebugUnitTest lint assembleDebug` passes with JDK 17 and the configured Android SDK.
- Hosted CI: unit tests, lint, debug APK assembly, and three Compose UI tests passed on an API 35 emulator using software emulation. See the [Android CI run](https://github.com/Annaa74/Awaaz/actions/runs/51619221742). Its attached screenshot is the app launch splash, not an in-app screen. Speech recognition, contact access, and a successful real dialer handoff are not covered by these UI tests.
- Physical device: not tested. Permission paths, speech recognition languages/providers, contact edge cases, dialer handoff, interruptions, TTS availability, battery use, and OEM behavior still require validation.

Do not claim the acceptance scenario “Hey Awaaz → call” works end to end. The current supported starting point is a user tapping the foreground voice-input button, reviewing the transcript, processing the call request, and confirming an Android dialer handoff.
