# Design system direction

**Status:** Website foundations are implemented with CSS design tokens, original SVG brand mark, responsive interaction components, and automated route/accessibility checks. Tokens and component behavior have not had manual contrast, screen-reader, or device review. Android visual styling remains foundational.

## Visual language

Warm white and cream surfaces, soft blue as the primary interaction color, warm orange for emphasis, and warm neutral greys. Use restrained motion, clear typography, generous spacing, and original Awaaz marks. Avoid dark-dominant layouts, neon color, excess gradients, and borrowed vendor branding or assets.

## Interaction principles

- Listening and processing states are distinguishable visually and with assistive technology.
- Every voice action has a visible equivalent or reviewable transcript.
- Confirmation controls are explicit, keyboard/touch accessible, and easy to cancel.
- Motion respects reduced-motion preferences; color is never the sole status signal.
- Layouts reflow across small screens and support readable contrast and focus indication.

## Current website tokens

Defined in `website/app/globals.css`:

| Role | Token | Value |
| --- | --- | --- |
| Warm white | `--paper` | `#fbf9f4` |
| Cream | `--cream` | `#f3efe5` |
| Primary ink | `--ink` | `#1d2929` |
| Supporting text | `--muted` | `#4f5e5c` |
| Soft blue | `--blue` | `#5f8492` |
| Deep blue | `--blue-dark` | `#315b68` |
| Warm orange | `--orange` | `#df875d` |
| Green status | `--green` | `#52745e` |

The site uses system sans-serif and serif fallback stacks, visible keyboard focus, a skip link, responsive navigation/layouts, and reduced-motion handling. The interactive demo uses a shadcn/ui Button primitive and Motion for its state transitions. Playwright axe scans report no WCAG 2.1 A/AA violations on the seven routes; this is automated evidence only. Contrast sampling and manual assistive-technology review remain open.
