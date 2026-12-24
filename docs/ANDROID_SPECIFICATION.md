# Android specification

**Status:** Planned; no Android project or device validation exists.

## Initial implementation sequence

1. Compose assistant interface and explicit session states.
2. Runtime microphone permission and rationale; contacts permission only when needed.
3. Foreground audio session lifecycle with interruption, cancellation, and cleanup.
4. Speech recognition adapter, initially capable of using a user-visible foreground session.
5. Bounded call-intent interpretation, deterministic where possible.
6. Local contact matching with ambiguity handling.
7. Confirmation and cancellation.
8. Supported native dialer/call intent, selected after policy and permission review.
9. TTS with text fallback and accurate action-result state.
10. Error recovery and privacy controls.

## Platform investigation gate

Before wake-word work, verify current Android documentation and target API behavior for `VoiceInteractionService`, foreground services, microphone access restrictions, battery impact, Play policy, and OEM variability. Always-on listening is not assumed. Record supported devices and limitations.

## Acceptance and validation

Use the PRD scenarios for zero/one/multiple contact matches, denial, cancellation, interruption, offline/provider failure, and unavailable TTS. Physical-device testing is required before claiming device support. Current host has no detected Java runtime, Android SDK tools, or `adb`; setup is outstanding.
