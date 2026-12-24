# Awaaz Android

**Status: in development; local compilation, unit tests, lint, and three Compose UI tests in hosted API 35 emulator CI have passed.** Physical-device and real-speech behavior remain unverified. This is a foreground-only foundation. It does not include a wake word, provider-based speech generation, or direct call placement.

## What is present

- Jetpack Compose UI with idle, listening, processing, contact selection, confirmation, and recovery feedback.
- Android `SpeechRecognizer` is invoked only after the user taps the voice-input control and grants microphone permission. It requests `hi-IN`; language model availability and accuracy vary by device/provider and are not guaranteed. On-device recognition is preferred when Android reports it available; otherwise the system recognizer may process audio remotely. The UI discloses this before voice input, and the app does not store recordings.
- Native Android TTS can announce generic final status/error messages only if the engine exposes an offline English voice. Contact names, numbers, confirmation prompts, and transcripts are never spoken by this adapter. All messages remain visible if no supported voice is available.
- A small bounded call-request parser for explicit English/Hinglish examples.
- On-device contact lookup behind the Android contacts permission, with ambiguity handling.
- Explicit confirmation followed by `ACTION_DIAL`. Android's dialer owns the actual call confirmation and placement.
- Unit tests for parser bounds, contact ambiguity, cancellation, and session transitions; Compose instrumentation tests for disclosure, fallback, and no-match behavior.

## Build and checks

Requires JDK 17 and Android SDK Platform 37. From this directory:

```sh
./gradlew testDebugUnitTest
./gradlew connectedDebugAndroidTest
./gradlew lintDebug
./gradlew assembleDebug
```

Verified locally on JDK 17 and Android SDK Platform 37. The wrapper pins Gradle 9.6.0; the project uses Android Gradle Plugin 9.5.0, Kotlin 2.5.0 Compose compiler plugin, Activity Compose 1.13.0, Compose BOM 2026.09.00, and AndroidX Test Rules 1.7.0. Local command `./gradlew --no-daemon testDebugUnitTest lint assembleDebug` passed on 2026-12-24. Instrumentation tests require an emulator or device and have not been run.

The repository CI runs those build checks and the Compose instrumentation suite on an Android emulator for pull requests and pushes to `main`. It uploads Android test reports and an emulator screenshot as workflow artifacts. Emulator success is not physical-device or real-speech evidence.

For the Nothing Phone (4a) and Galaxy Tab A9 SM-X115 install/run procedure, privacy-safe evidence template, speech set, permission/failure/lifecycle matrix, and latency measures, follow [the physical-device test plan](../docs/PHYSICAL_DEVICE_TEST_PLAN.md). Results are recorded separately in [speech evaluation](../docs/SPEECH_EVALUATION.md) and [device compatibility](../docs/DEVICE_COMPATIBILITY.md). Both target devices are currently **not tested**.

Platform references: [SpeechRecognizer](https://developer.android.com/reference/android/speech/SpeechRecognizer), [RecognizerIntent](https://developer.android.com/reference/android/speech/RecognizerIntent), and [TextToSpeech](https://developer.android.com/reference/android/speech/tts/TextToSpeech).

## Deliberate limitations

- Speech recognition depends on the Android system service and its installed `hi-IN` language model. The recognized result is inserted into the editable field for review; no multilingual quality claim has been validated.
- The text field is a manual parser test input or user-reviewed transcript, not a fabricated transcript.
- Contact lookup uses a simple normalized substring match and is not yet suitable for production contact disambiguation.
- This app opens the system dialer and cannot report whether a call was placed or completed.
- The optional offline English voice is native TTS, not Sarvam Bulbul or another external speech-generation integration.
- No foreground service or background microphone capture is declared.
- Physical-device and real speech validation have not been completed. CI has exercised the app on an API 35 software emulator only. Emulator demo steps are documented under `evaluation/demo/`.
