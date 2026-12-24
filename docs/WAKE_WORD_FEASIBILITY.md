# Wake-word feasibility

**Status (2026-12-24):** Platform assessment completed from Android/AOSP documentation; no Awaaz wake-word implementation or target-device hardware capability test exists. **Recommendation: keep wake word out of the current milestone and do not ship continuous background audio capture.** Reopen only after the evidence gates below.

## Current product boundary

The Android app currently starts speech recognition only after an in-app foreground tap. It has no `VoiceInteractionService`, hotword model, foreground microphone service, default-assistant onboarding, or wake-word detector. Its ordinary `SpeechRecognizer` is a short, user-initiated request; Android explicitly says the default implementation is likely to stream audio remotely and is not intended for continuous recognition due to battery and bandwidth.

## Intended voice-first interaction

The target is a two-part, hands-free interaction: the user says **“Hey Awaaz”** to invoke the assistant, then says a task such as **“Call Prateek.”** The wake phrase should open an explicit listening session for the task; the task still goes through speech recognition, transcript/intent handling, local contact resolution, and the call flow. The current prototype requires the user to tap Start and has no wake-word stage, so this target is **planned, not implemented or tested**. For the current call-flow contract, Awaaz requires confirmation and opens the correct number with `ACTION_DIAL`; it does not place a call silently or claim the call was completed.

## Platform options

| Option | What Android provides | Constraints / feasibility |
| --- | --- | --- |
| `VoiceInteractionService` + `VoiceInteractionSessionService` | Selected global voice interactor is kept running by Android so it can listen for hotwords; interaction UI/work belongs in the session service. | Requires implementing assistant service/session contracts, manifest metadata and user-selected assistant role/consent. Does not alone grant a universal hotword engine or guarantee Awaaz phrase support. OEM/system integration and eligibility need target-device tests. |
| `AlwaysOnHotwordDetector` / platform hotword APIs | System VoiceInteraction stack can request supported hotword detection using platform Sound Trigger facilities. | Hardware/model/language support is device-specific and often tied to system/vendor implementation, enrollment and privileged APIs. API accessibility/version and OEM behavior must be validated; do not assume a third-party app can load arbitrary low-power models on every device. |
| AOSP Sound Trigger HAL / DSP | Vendor HAL can run a supported acoustic model on low-power hardware and signal a trigger. | AOSP describes vendor-specific engines and hidden contracts; this is primarily an OEM/system integration surface, not a portable app-level promise. A device's DSP presence alone does not prove an app can use it. |
| App-managed on-device engine (e.g. streaming PCM inference) | A library/model can potentially detect a phrase while the app continuously captures microphone input. | Usually app-processor audio capture with ongoing CPU/battery use; must obey foreground microphone restrictions and visible user consent. Model license, Hindi/Hinglish phrase quality, thermal/power cost, privacy, background operation and store policy require separate review. It is not an acceptable silent background workaround. |
| `SpeechRecognizer` continuous loop | Repeated speech-to-text requests. | Not suitable for wake word; Android documentation warns ordinary SpeechRecognizer is likely remote and not intended for continuous recognition due to battery/bandwidth. |

## Default-assistant role and system invocation

Android defines `RoleManager.ROLE_ASSISTANT`; role availability is queried at runtime and role acquisition requires user consent. Assistant-role eligibility depends on the required manifest/service behavior, and holding the role can grant role-specific privileges. Role ownership is not a substitute for microphone permission, hotword hardware, a detection model, or supported language. The current Awaaz manifest does not declare `VoiceInteractionService` or `ACTION_ASSIST` and does not request the role.

`VoiceInteractionService` documentation says the user-selected active service is kept running for functions such as background hotword listening, and requires the service to stay lightweight. This is a sanctioned system assistant path, not evidence that an ordinary background service can capture continuously. On newer Android versions, microphone foreground services require `RECORD_AUDIO` and are constrained by while-in-use/background-start restrictions; a normal app cannot start one arbitrarily while backgrounded or at boot.

## Hardware, DSP and target OEM questions

No public evidence reviewed establishes that Nothing Phone (4a) or Galaxy Tab A9 SM-X115 exposes an Awaaz-usable DSP hotword model or permits a third-party assistant to enroll/run `Hey Awaaz`. Validate each exact model, build, region and system update. OEM/system assistant reservations, assistant-role picker policy, Sound Trigger HAL configuration, supported model formats, concurrent audio capture, hotword enrollment, battery restrictions and privacy indicators may differ. Do not infer capability from chipset marketing or from another phone on the same SoC.

## Battery, privacy and consent gates

Before any prototype:

- Decide explicitly whether Awaaz must become the device's default assistant. Show why and what role changes to the user; provide a clear way to stop listening/revoke role and microphone permission.
- Prefer an OEM-supported, system-mediated low-power hotword detector if the target device exposes an eligible public API path. Obtain device-specific evidence first.
- Provide visible, persistent listening state wherever app-processor capture is used, and follow system microphone indicators. Never run hidden capture or upload ambient audio to a server for wake detection.
- Keep audio on-device for the trigger stage and define deletion behavior for any post-trigger buffer. Do not retain clips by default.
- Measure idle battery/temperature against matched screen/network conditions on both devices over at least an 8-hour overnight interval and a 24-hour interval before projecting daily impact. Repeat at least three times per condition; record battery percentage with uncertainty and whether other apps ran. No such measurement exists.
- Evaluate false accepts, false rejects, language/accent/noise robustness, privacy controls, permission revocation, reboot, force-stop, updates and OEM battery optimization.
- Complete a threat/privacy review and current distribution-policy review before release. User consent does not make unsupported platform APIs or policy violations acceptable.

## Evidence gates to reopen implementation

1. Verify the public API path and eligibility on both named device models/builds; identify whether default-assistant selection is required and ensure it can be granted by the user.
2. Prove `Hey Awaaz` model/language suitability, license, supported inference hardware and acceptable false-accept/false-reject rates with representative consenting speakers.
3. Prototype only behind an explicit opt-in build/flag. Do not add always-on behavior to normal foreground app builds yet.
4. Measure idle battery, thermal behavior, audio capture interruptions and wake latency under repeatable conditions.
5. Review privacy/disclosure/indicators, threat model, Android release policies, recovery and stop-listening UX.
6. Record the go/no-go decision in `DECISION_LOG.md` before implementation or user-facing claims.

## Sources

- [Android VoiceInteractionService API](https://developer.android.com/reference/android/service/voice/VoiceInteractionService)
- [Android RoleManager API](https://developer.android.com/reference/android/app/role/RoleManager)
- [Android SpeechRecognizer API](https://developer.android.com/reference/android/speech/SpeechRecognizer)
- [Microphone foreground-service type and restrictions](https://developer.android.com/develop/background-work/services/fgs/service-types#microphone)
- [AOSP Sound Trigger architecture](https://source.android.com/docs/core/audio/sound-trigger)
- [AOSP audio HAL and hotword capture requirements](https://source.android.com/docs/core/audio/implement)
- [Android microphone privacy indicators and toggles](https://developer.android.com/training/permissions/explaining-access)
