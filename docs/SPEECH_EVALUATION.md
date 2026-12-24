# Real-speech evaluation

**Status (2026-12-24):** Evaluation protocol prepared; no real-device speech samples or accuracy results collected. No Hindi, Hinglish, Roman-Hindi transcript, or Devanagari speech reliability claim is verified.

## Scope

Evaluate the current tap-to-start Android `SpeechRecognizer` path, which requests `hi-IN`, uses an on-device recognizer only when Android API 31+ reports one available, and otherwise uses the system recognizer. The app receives the first recognition candidate and places it in an editable transcript field. This API/provider may stream audio remotely; the exact provider and language model depend on device configuration. No audio is stored by Awaaz according to the current implementation, but this does not imply the OS/provider does not process audio remotely.

This is a bounded call-command evaluation, not a general Hindi benchmark. Evaluate speech recognition separately from the deterministic parser and local contact matcher.

## Speech set and sample plan

Use the scripted utterances and repeated-run procedure in [physical-device test plan](PHYSICAL_DEVICE_TEST_PLAN.md), section B. Use synthetic test contact names only. Run each baseline command 10 times per device; run unsupported/ambiguous/no-speech cases 3 times per device. Preserve exact recognition output and separately mark any user edit. Do not store raw audio.

| Dimension | Coverage | Status |
| --- | --- | --- |
| Hindi / Devanagari spoken command | Natural Hindi call request | Not run |
| Hinglish spoken command | Hindi grammar with English `call` | Not run |
| Latin-script result for Hindi speech (“Roman Hindi”) | Same spoken prompt; record if recognizer emits Latin script | Not run |
| English call phrase | `Call Betu` | Not run |
| Context words / honorifics | Extra prefix words that may exceed parser bounds | Not run |
| Negative intent | Message request; uncertain phrasing | Not run |
| Quiet vs ambient noise | Quiet baseline; optional labeled noise pass | Not run |
| Network / offline | Connected and airplane mode, with model/service state recorded | Not run |

## Metrics and scoring

1. **Transcript exact-match rate:** exact normalized transcript / attempts. Keep script-specific counts; do not transliterate to make this metric look better.
2. **Word error rate:** normalize Unicode NFC, lowercase Latin text, standardize punctuation/whitespace, then compute substitutions + deletions + insertions divided by reference word count. State the tokenization and whether each script is evaluated separately.
3. **Intent accuracy:** supported call vs non-call/uncertain, measured against the expected intent.
4. **Contact entity accuracy:** whether the intended synthetic contact string is extracted; ambiguous phonetic variants count separately and must not auto-execute.
5. **Task completion:** transcript correct enough → correct candidate selection → explicit confirmation → correct `ACTION_DIAL` target shown. Do not count opening the dialer as a placed call.
6. **False-action rate:** unsupported/non-call utterances producing a contact or dialer action. Target is zero; any event is a release-blocking defect.
7. **Manual repair rate:** number requiring transcript edits before parser/contact success.
8. **Latency and recognizer error rate:** record by device, language/script, and network condition using the stage definitions in the physical plan.

Report numerator/denominator for every percentage, all failed attempts, OS and recognizer service, `hi-IN` pack state, network, room, distance, and audio route. Two devices and a limited prompt set are compatibility evidence only; do not generalize to Indian-language support overall. Keep individual examples synthetic and redact any accidental personal data.

## Current code facts to validate

- Language request is `hi-IN`; the provider may ignore, partially support, or fail that request.
- The app takes only the first returned result for display; alternatives returned by the provider are not presented.
- Parser accepts a deliberately narrow set of English/Roman-Hindi and Devanagari forms; see `CallRequestParser.kt` for exact patterns.
- Contact lookup is a normalized substring match with a 10-result cap; ambiguity is surfaced by session state, but partial names can create false candidates.
- Transcript is editable; evaluate recognition output before editing, then record edit outcome separately.
- The current UI disclosure describes possible remote provider processing. The app does not expose a verified per-session provider/network route indicator, so Airplane-mode behavior is empirical and must not be presented as proof of a particular provider implementation.

## Results

No results yet. Fill the scorecard only from actual phone/tablet observations:

| Device/build | Condition | Attempts | Exact transcript | WER | Intent correct | Contact correct | False actions | Manual edits | Median STT latency | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Nothing Phone (4a) | Not run | — | — | — | — | — | — | — | — | — |
| Galaxy Tab A9 SM-X115 | Not run | — | — | — | — | — | — | — | — | — |

References: [Android SpeechRecognizer](https://developer.android.com/reference/android/speech/SpeechRecognizer) documents the local recognizer option, availability check, and that the default API implementation is likely to stream audio to remote servers. [RecognizerIntent](https://developer.android.com/reference/android/speech/RecognizerIntent) documents language and recognition request extras.
