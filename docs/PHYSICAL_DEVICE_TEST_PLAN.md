# Physical-device validation plan

**Status (2026-12-24):** Procedures and matrix prepared. No physical-device run has been observed or verified. ADB currently reports no attached devices. The Nothing Phone (4a) and Samsung Galaxy Tab A9 (SM-X115) remain **not tested**.

## Goal and boundary

Validate the current foreground flow only:

`Tap Start → speak → review transcript → parse call request → resolve contact → confirm → Android dialer opens`

The app does not place the call. Do not tap the dialer's call button. Wake word, background listening, and feature expansion are out of scope for this device run.

## Test setup

Use one device at a time. Record exact model, Android version, build number, security patch, Awaaz APK version/commit, date/time/time zone, recognition service, recognition language packs, network condition, room/noise condition, and test operator. Do not record serial/IMEI, personal contact names/numbers, raw audio, or unredacted screenshots/video in the report.

1. Install the reviewed debug APK from the Android CI artifact or build it from the reviewed commit with `cd android && ./gradlew assembleDebug`. Do not sideload an APK from an unknown source.
2. Add temporary local contacts for this run, using labels such as `Betu Awaaz QA`, `Bittu Awaaz QA`, and two contacts both named `Awaaz Duplicate`. Use a controlled test number that is safe to display in the dialer; redact it from evidence. Add one contact whose name is deliberately unavailable (for the missing-contact case). Keeping `Betu` at the start makes the scripted “Betu ko call kar do” request find the synthetic contact through the current substring matcher.
3. Use a quiet room first, phone/tablet in its normal user configuration, media volume comfortable, and a consistent speaking distance of about 30 cm. Do not connect Bluetooth audio initially. Then run a separate noisy-room/Bluetooth pass if desired and label it distinctly.
4. Reset only Awaaz's app permissions between permission cases through Android Settings. Preserve ordinary device settings. Do not clear device logs globally.
5. Each speech utterance should be spoken once, at a natural pace. Record the transcript exactly as shown, whether it needed editing, success/failure, and elapsed time. Do not save audio. Use the test labels above instead of real people.

### Install the build on your device

Build from the reviewed repository commit with Android Studio or JDK 17 + Android SDK:

```sh
cd android
./gradlew --no-daemon assembleDebug
```

With USB debugging enabled and the device unlocked, confirm that only the intended device is listed by `adb devices -l`, then install the generated `android/app/build/outputs/apk/debug/app-debug.apk` (from the repository root):

```sh
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
```

You can also select the physical device in Android Studio and use **Run**. Launch Awaaz from the app drawer. Do not pre-grant microphone or contacts permissions: the first-run tests need to observe the actual Android prompts. Record the commit SHA or APK hash used so results are tied to a build.

## Device inventory

| Target | Required evidence | Status |
| --- | --- | --- |
| Nothing Phone (4a) | About phone model/build/Android version; Awaaz commit/APK; all matrices below | Not run — no device connected to this environment |
| Samsung Galaxy Tab A9 (SM-X115) | About tablet model/build/Android version; Awaaz commit/APK; all matrices below | Not run — no device connected to this environment |

## Run procedure

### A. Permission and disclosure

| ID | Steps | Expected result | Record |
| --- | --- | --- | --- |
| P-01 | Fresh install; inspect first screen and privacy disclosure before tapping Start | Disclosure says Android speech recognition requests Hindi (India), provider may process audio remotely, no app recording storage, and typed input is available | Exact text; screenshot with notifications hidden |
| P-02 | Tap Start; deny microphone permission | Clear denial/recovery message; typed entry remains usable; no recognition starts | Prompt wording; controls available |
| P-03 | In app settings, deny mic and choose “don't ask again” if offered; tap Start | App explains Settings recovery and does not crash or pretend to listen | OS version and recovery behavior |
| P-04 | Grant microphone; tap Start; observe Android mic indicator/privacy dashboard where available; cancel | Indicator appears during capture and stops after cancel/recognition; no continuing capture after leaving app | Indicator start/stop and observed Awaaz state |
| P-05 | Type a supported request, deny contacts on first request | Contact permission is requested only for resolution; denial explains no dialer action occurred; retry after grant works | Whether denial/retry preserves expected state |
| P-06 | Revoke contacts in Settings, retry request | No crash; clear recovery; no dialer handoff | Result |
| P-07 | With synthetic contacts only, use Android Studio Logcat filtered to app process `com.awaaz.assistant` during one run; check app output for transcript, contact name, or number; do not export the log | No sensitive values emitted by Awaaz; record only yes/no and delete any local capture. Source review found no explicit app `Log.*` calls, but this runtime check is still pending | Build, log-filter method, yes/no; never attach raw logs |

### B. Speech and transcript quality

Speak each phrase after tapping Start. The phrases intentionally cover English, Hinglish, Hindi spoken with Latin-script recognition possibility, and Devanagari recognition. “Roman Hindi” means Hindi/Hinglish speech whose transcript is Latin-script; it is not a different spoken language. If the recognizer returns Devanagari, preserve that script in the observed transcript.

| ID | Speak exactly | Expected parser/action boundary | Record |
| --- | --- | --- | --- |
| S-01 | “Betu ko call kar do” | Transcript editable; if parsed and contact exists, reach match/confirmation | Exact transcript; stage times |
| S-02 | “बेटू को कॉल कर दो” | Same as S-01 | Exact transcript; stage times |
| S-03 | “Bittu ko phone kar do” | Contact request for Bittu; no action before confirmation | Exact transcript; stage times |
| S-04 | “मेरी बहन बेटू को फोन करो” | May be unsupported because parser is deliberately bounded; safe refusal is acceptable, false contact/action is not | Transcript and parser outcome |
| S-05 | “Call Betu” | English supported call form | Transcript and outcome |
| S-06 | “Betu ko message bhej do” | Must not parse as a call request; no contact/dialer action | Transcript and outcome |
| S-07 | “Maybe call Betu?” | Unsupported/ambiguous request must not trigger an action | Transcript and outcome |
| S-08 | Speak no words; wait for timeout | Clear no-speech/timeout recovery; retry or type option remains | Error, duration |

Run S-01 through S-05 **10 times each per device** (50 utterances/device) in the quiet baseline. Keep the same phrase order randomized between runs if practical. Use S-06 through S-08 three times each. Do not coach/correct the recognizer. A changed/corrected transcript counts as an exact-transcript miss; user edit should be recorded separately from recognition output. For WER, normalize Unicode to NFC, lowercase Latin characters, normalize punctuation/whitespace, and retain the original script and raw transcript privately on the device only for the duration of scoring. Report corpus word error rate (`(substitutions + deletions + insertions) / reference words`) by device and phrase class; if scripts differ, also report command entity/intent success separately rather than treating transliteration as equivalent automatically.

Measures:

- Exact transcript rate and corpus WER by language/script presentation.
- Correct call intent and correct contact-name extraction rate.
- False action rate on S-06/S-07 (target: 0).
- Number of manual transcript edits per 10 runs.
- Speech recognition completion/failure rate and error category.
- Do not make a product-level language support claim from two devices and this small sample.

### C. Contact matching, ambiguity, confirmation, and dialer

For test contacts only, exercise: exact unique name (`Awaaz Test Betu`), partial unique name (`Betu`), two contacts with the same display name, a partial string matching several contacts, and a missing name. Use both voice transcript and typed input to separate recognition from parser/contact behavior.

| ID | Scenario | Expected result |
| --- | --- | --- |
| C-01 | Unique exact contact | One correct result and explicit confirmation |
| C-02 | Partial unique contact | If substring match returns one result, show it and request confirmation |
| C-03 | Duplicate display names / duplicate name with different numbers | Show candidates distinctly, require user to choose; never silently pick one |
| C-04 | Missing contact | No match message; no confirmation and no dialer |
| C-05 | Similar unrelated contact (e.g. Betu / Betul) | Observe current substring-matcher behavior; record any false/ambiguous matches as a defect |
| C-06 | On confirmation screen choose Cancel | Return to safe state; no dialer |
| C-07 | On confirmation screen choose Open dialer | System dialer opens with only the intended test number prefilled; do not place call |
| C-08 | Remove/deny dialer handler only if device offers a safe test way | Action failure is communicated; never claim call succeeded |

While the dialer is open, verify the prefilled test number against the selected test contact on-device; report only `correct / incorrect`, not the number. Confirm the intent is a dialer handoff and that no call has started. Capture a screenshot only after masking the number and all personal UI.

### D. Failure, offline, and lifecycle cases

| ID | Condition | Steps | Expected |
| --- | --- | --- | --- |
| F-01 | Recognition service absent/disabled | Use Android Settings to disable only a nonessential recognition provider if possible; otherwise mark unavailable to simulate | Friendly unavailable/retry/typed fallback; no crash |
| F-02 | Network off | With a recognizer known to need network, turn on Airplane mode before Start; separately test Wi-Fi-only off if practical | Provider error is surfaced; no false transcript/action |
| F-03 | Offline recognition | Check whether device reports on-device recognizer support via the application/platform (Awaaz currently selects on-device `SpeechRecognizer` only when Android API 31+ reports it available); in Airplane mode run the same 5 phrases | Record availability and outcomes. Offline success is evidence only for that device/provider/model; offline failure does not establish all offline engines fail |
| F-04 | Microphone privacy toggle (Android 12+ where present) | Turn off global mic access in Quick Settings, tap Start, then restore it | Silent/no-speech or clear denial/recovery; no false positive |
| L-01 | Cancel while listening | Tap Start, then Cancel voice input | Capture stops; no later transcript arrives |
| L-02 | Home/background while listening | Tap Start, press Home, wait 10 seconds, return | Recognition cancelled as activity stops; no background listening |
| L-03 | Screen lock while listening | Tap Start, lock screen, wait 10 seconds, unlock | Capture cancelled; no hidden continued capture; safe recovery |
| L-04 | Rotate/recreate if rotation is available | Start then rotate or trigger activity recreation | Record whether capture cancels and whether UI recovers; no duplicated action |
| L-05 | Incoming notification/overlay or switch app | Start, interrupt with a non-sensitive notification/another app, return | No duplicate or stale action; clear retry path |
| L-06 | Back from dialer | Confirm test contact, then return without calling | Awaaz does not claim a call completed |

### E. Latency and evidence

Use a stopwatch or a local screen recording with all notifications hidden and only synthetic contacts. Recording is optional; delete local raw captures after scoring. Do not upload audio, raw transcripts containing real names, dialer numbers, serials, or unredacted recording. For each successful baseline run measure:

| Metric | Start → end | Method |
| --- | --- | --- |
| Tap-to-listening-ready | Tap Start → app shows Listening / system ready | stopwatch/video frame timestamps |
| End-of-speech-to-transcript | End utterance → transcript appears | stopwatch/video frame timestamps |
| Transcript-to-contact-result | Tap Understand → candidate/result appears | stopwatch/video frame timestamps |
| Confirm-to-dialer | Tap Open dialer → dialer visible | stopwatch/video frame timestamps |
| End-to-end foreground flow | Tap Start → dialer visible, including user review/confirmation | same run timestamps; include user think time separately |

Report n, median, p90, min/max and failure counts by device/network/phrase class. With fewer than 20 observations, label tail percentiles exploratory. Do not establish an SLO from this sample. Record battery before/after only for a clearly specified repeated-run duration and with screen/network conditions; this short functional run is not a valid always-on battery estimate.

## Evidence record template

Duplicate once per device. Use a local note, then share a redacted copy:

```text
Device model:
Android version / build (no serial/IMEI):
Security patch:
Awaaz commit or APK version/hash:
Date/time/time zone:
Recognition service and hi-IN pack state:
On-device recognizer available? (yes/no/unknown; evidence):
Network / room / distance / audio route:
Permission matrix: P-01 … P-06 (pass/fail/not applicable + behavior):
Speech: per ID exact transcript (redact contact names), intent/entity outcome,
        user edit (none/yes), success/failure/error, duration:
Contacts: C-01 … C-08 (pass/fail + redacted evidence):
Failure/lifecycle: F-01 … L-06 (pass/fail/not run + result):
Latency: n, median/p90/min/max per stage; failures excluded and counted:
Privacy/log review: steps performed and whether any sensitive value appeared:
Evidence filenames (masked screenshots only):
Unresolved defects / notes:
Tester:
```

## Evidence rules

- ADB emulator runs and CI are not physical-device evidence.
- A test is `Pass` only with a dated observation and device/build conditions. Use `Fail`, `Blocked`, or `Not run` otherwise.
- No personal calls; the dialer is a handoff verification only.
- Do not send audio, contact lists, phone numbers, Android serials, or unredacted logs. Transcript examples should use synthetic names and be redacted before sharing.
- This plan does not itself establish that the current code passes any physical test.
