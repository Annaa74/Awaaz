# Device compatibility matrix

**Status (2026-12-24):** No physical-device compatibility result is verified. ADB on the documentation workstation reports no devices attached. The implementation has hosted/local build and emulator evidence documented elsewhere; that is not hardware, real speech, OEM, or end-to-end device evidence.

## Target devices

| Device | Model identifier | Android/build | Foreground UI | Microphone permission | `hi-IN` speech | Offline speech | Contacts permission/lookup | Confirmation | `ACTION_DIAL` | Interruptions / lock | Overall |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Nothing Phone (4a) | Must verify in Settings > About phone | Not recorded | Not run | Not run | Not run | Not run | Not run | Not run | Not run | Not run | **Not tested** |
| Samsung Galaxy Tab A9 | SM-X115 (owner-provided target; verify device About screen) | Not recorded | Not run | Not run | Not run | Not run | Not run | Not run | Not run | Not run | **Not tested** |

## Compatibility definitions

- **Pass:** observed on the exact listed model/build using the reviewed Awaaz APK, with repeatable steps and redacted evidence.
- **Fail:** expected behavior failed on the exact model/build; include reproduction and safe recovery.
- **Blocked:** test could not be completed for a stated external reason, such as no dialer handler or missing recognizer/language pack.
- **Not run:** no observation exists.
- **Unknown:** observed but insufficient to distinguish alternatives (for example offline success without knowing whether on-device recognizer was selected).

Do not aggregate unknown/not-run cells into pass percentages. CI, an emulator, or another Samsung/Nothing model cannot fill these cells.

## Per-device record

For each test session record model string, Android version, build fingerprint only if needed and redact serial-like fields, security patch, system speech service, Hindi language-pack state, network and audio route, app commit/APK hash, permission state, test date, observed defects and masked evidence. Evidence and procedures are in [physical-device test plan](PHYSICAL_DEVICE_TEST_PLAN.md).

## Current implementation constraints relevant to compatibility

- Uses system `SpeechRecognizer` and requests `hi-IN`; its service/model availability and network behavior vary.
- On-device `SpeechRecognizer` is selected only when platform API level and availability check permit. This is not currently surfaced as a per-session diagnostic.
- Contacts are queried locally after runtime permission, using normalized substring matching, capped at 10 results.
- Explicit confirmation precedes `ACTION_DIAL`; actual call placement is outside Awaaz.
- Capture cancels when the activity stops; background capture/wake word is not implemented.
- Optional TTS is generic status only and requires an installed offline English voice.

These are source-level properties, not proof that OEM behavior conforms on either target device.
