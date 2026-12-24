# Decision log

**Status:** Initial proposals, pending review.

## 2026-12-24 — Begin with a local-first Android boundary

- **Proposal:** Keep contact lookup, action confirmation, and native device action on Android; make backend and persistence conditional on a demonstrated need.
- **Reason:** Reduces unnecessary data transfer, latency, service cost, and security exposure.
- **Alternatives:** Route every request through a backend; rejected for the initial target because local capabilities can handle key steps.
- **State:** Proposed; validate against speech and platform constraints.

## 2026-12-24 — Treat wake-word operation as a feasibility gate

- **Proposal:** Start with a user-visible foreground interaction; investigate always-available wake-word support separately.
- **Reason:** Background microphone behavior, battery impact, permissions, policy, and OEM differences require current platform verification.
- **State:** Proposed; official Android documentation and device testing required.

## 2026-12-24 — No license or public repository yet

- **Proposal:** Keep workspace local until contents, licensing, and security review are presented and publication is explicitly approved.
- **State:** Current; GitHub CLI credentials are invalid, and no remote exists.
