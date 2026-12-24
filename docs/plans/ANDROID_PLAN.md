# Android implementation plan

**Status:** Draft; execute after foundation and platform feasibility review.

1. Install/verify JDK and Android SDK, choose supported API levels, and establish reproducible build.
2. Implement Compose UI and explicit assistant session state.
3. Implement permission and foreground audio lifecycle with cancellation/interruption cleanup.
4. Define speech adapter and evaluate local/system/provider options against language, privacy, latency, and cost criteria.
5. Add bounded call intent, local contact matching, ambiguity resolution, confirmation, and cancellation.
6. Use a supported native dialer/call flow; validate what outcome the app can observe.
7. Add TTS and text fallback; cover failure paths.
8. Investigate wake-word/VoiceInteractionService separately and implement only after policy and battery feasibility.
9. Run acceptance scenarios on physical devices and document compatibility.

Dependency: current official Android documentation and device access. No app code is in scope before approval.
