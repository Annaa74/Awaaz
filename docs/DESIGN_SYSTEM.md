# Design system direction

**Status:** The website implements the light, spacious Awaaz visual system and its interactive call-flow concept. The Android Compose foundation now uses the same semantic cream, blue, and orange palette. Manual device and assistive-technology review remains pending. Automated accessibility results do not replace manual contrast, screen-reader, or device review.

## Brand personality

Awaaz should feel warm and approachable, intelligent and thoughtful, dependable, distinctly Indian, modern, and human-centred. Write naturally and clearly. The assistant should be confident without sounding certain when it cannot verify an outcome. Use Hindi and Hinglish as real product language examples; avoid ornamental scripts or cultural shorthand used only as decoration.

The central idea is: **Technology that listens. Intelligence that understands. A voice that feels familiar.**

Sarvam AI's [public website](https://www.sarvam.ai/) was reviewed as a quality reference. Awaaz borrows general product-design lessons—strong editorial hierarchy, meaningful product demonstrations, language shown in context, clear capability groupings, and a clear path from human value to technical detail. Awaaz must keep its own identity and content; it does not use Sarvam's logo, illustrations, copy, or proprietary assets, and is not represented as a Sarvam partnership or endorsement.

## Visual language

Use warm white and cream as the canvas, soft blue for atmosphere and supporting accents, and warm orange for small moments of emphasis. Use a darker blue for text and primary controls where needed for contrast. Keep surfaces light and spacious, typography readable, and motion subtle and purposeful. Avoid dark-dominant layouts, neon colors, decorative gradients, stereotypical Indian imagery, and visual complexity without a product purpose.

## Color tokens

Defined in `website/app/globals.css`. The same semantic roles should guide Android Compose colors.

| Role | Token | Value | Usage |
| --- | --- | --- | --- |
| Warm white | `--paper` | `#FFF9F1` | Main canvas and light surface |
| Cream | `--cream` | `#F3EDE3` | Alternate section surface |
| Soft blue | `--blue` | `#8DB6D9` | Illustration, waveform, and non-text accents |
| Readable blue | `--blue-ink` | `#42657B` | Supporting heading text |
| Deep blue | `--blue-dark` | `#315B68` | Primary actions and links |
| Warm orange | `--orange` | `#F28B45` | Small decorative emphasis and focus ring |
| Readable orange | `--orange-ink` | `#9A4E1F` | Small orange text where contrast is needed |
| Primary ink | `--ink` | `#1D2929` | Main text |
| Supporting text | `--muted` | `#4F5E5C` | Secondary copy |

The Android Compose foundation maps the shared palette to accessible Material 3 semantic colors. The bright blue and orange remain accents, not body-text colors on cream. Use the readable darker tokens for text and maintain visible focus styles.

## Logo exploration

Three original directions remain open for owner review before the production mark is considered final: waveform identity, an abstract Indian gateway, and an abstract A monogram. The current waveform mark is an initial exploration only. Do not imitate the shape, spacing, or proprietary motif of another company's logo.

## Interaction principles

- Listening, processing, confirmation, success, and error states are visually and semantically distinct.
- Every voice action has a visible equivalent or reviewable transcript.
- Confirmation controls are explicit, keyboard/touch accessible, and easy to cancel.
- Never use color alone to convey state; pair it with text or an accessible label.
- Motion respects reduced-motion preferences and never blocks interaction.
- Layouts reflow across small screens and retain readable contrast and focus indication.
- Product demonstrations disclose when they are illustrative and do not access device capabilities.

## Typography and motion

Use a modern, clean sans serif for interface copy, with restrained serif emphasis for warmth. Prefer responsive type scales, short line lengths, and clear hierarchy. Use smooth fades and small spatial transitions only to clarify a state change; respect `prefers-reduced-motion`.

## Implemented evidence and open review

The site includes seven responsive routes, an original SVG waveform exploration, an interactive but non-functional call-flow concept, visible keyboard focus, a skip link, and reduced-motion handling. After the palette update, local lint, typecheck, static build, Playwright route and interaction checks, and axe scans passed; manual assistive-technology/device review remains open.
