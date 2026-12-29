# Website specification

**Status:** Implemented and deployed as a seven-route static website at [annaa74.github.io/Awaaz](https://annaa74.github.io/Awaaz/). The warm cream, soft blue, and orange palette follows the approved Awaaz identity. Automated browser and accessibility checks pass; manual assistive-technology review remains open.

## Current implementation

The site uses Next.js App Router, TypeScript, Tailwind CSS 4, and static export for GitHub Pages at `/Awaaz`. Home, Experience, Features, Languages, Technology, About, and Roadmap routes are present. The Call Betu interaction is illustrative only: it does not access the microphone, contacts, or Android actions. Android implementation status is tracked in [ANDROID_SPECIFICATION.md](ANDROID_SPECIFICATION.md).

Tailwind CSS 4 is configured with the Awaaz warm-white `#FFF9F1`, soft-blue `#8DB6D9`, and orange `#F28B45` tokens, plus darker contrast-safe semantic colors. The interactive concept uses a small shadcn/ui Button primitive and Motion transitions that respect reduced-motion preferences. Playwright checks cover route headings/navigation, the illustrative demo, the minimal mobile header and CTA, project-status mockups, brand copy, and automated axe-core WCAG 2.1 A/AA rules. These automated checks do not replace manual assistive-technology and device validation. Demo evidence and reproduction steps are kept in `evaluation/demo/`.

## Purpose and pages

Explain what Awaaz is, what is available today, how a voice request flows, why local-first action matters, and what is planned. Proposed routes: Home, Experience, Features, Languages, Technology, About, and Roadmap.

## Shared components

Responsive navigation, original wordmark/logo, animated voice orb or waveform, interactive “Call Betu” demonstration, feature cards, language exploration, architecture visualization, roadmap, and accessible footer.

## Home page content order

1. Plain statement of the product and current status.
2. “Call Betu” interaction demo showing the proposed flow from wake/listen through Android handoff.
3. Call-flow explanation and current implementation status, including verified emulator scope and remaining physical-device validation.
4. Three clearly labeled illustrative Android UI mockups; never present these as screenshots or live app captures.
5. Product principles, planned work, and architecture/roadmap links.

The demo must be explicitly illustrative until a real Android capability exists. Do not simulate successful device actions as if they occurred.

## Quality requirements

Responsive layouts, semantic landmarks, keyboard navigation, reduced motion, adequate contrast, accessible labels, metadata, and lightweight assets. Validate framework and dependency versions before project initialization.
