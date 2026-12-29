# Android demo capture

No local screenshot or emulator run is included yet. After CI is active, the Android CI job runs the Compose tests on an API 35 emulator and uploads `android-emulator-idle.png` with its test reports as the `android-test-reports` artifact. That capture is emulator evidence only, not physical-device validation.

## Reproduce an emulator screenshot

1. Provision JDK 17, Android SDK Platform 37, and an Android emulator in CI or locally.
2. From `android/`, run `./gradlew installDebug`.
3. Start the app with `adb shell am start -n com.awaaz.assistant/.MainActivity`.
4. Capture the idle screen with `adb exec-out screencap -p > evaluation/demo/emulator-idle.png`.
5. Run `./gradlew connectedDebugAndroidTest` for Compose UI coverage. Tests grant Contacts permission for the deterministic no-match scenario and do not fake microphone recognition or a call.

For a speech-input demo, tap **Start voice input**, grant microphone permission, and speak a request in Hindi. Awaaz requests `hi-IN`; the device's recognizer must provide that model, and otherwise the UI reports a fallback error. When Android lacks on-device recognition, its default recognition provider may require network access. Capture the listening or actual returned transcript state with `screencap`. The transcript must come from that recognizer; do not replace it with a fixture and label it speech evidence. This verifies emulator behavior only. A supported physical Android device still needs separate speech-language, permission, lifecycle interruption, TTS voice availability, contact, and dialer handoff validation before device support is claimed.
