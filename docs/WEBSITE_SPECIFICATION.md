# Website specification

**Status:** In development. A seven-route static website foundation is implemented under `website/`; build, lint, typecheck, and browser checks have been run locally. It has not been deployed.

## Current implementation

The current site uses Next.js App Router, TypeScript, Tailwind CSS 4, and static export for GitHub Pages at `/Awaaz`. Home, Experience, Features, Languages, Technology, About, and Roadmap routes are present. The Call Betu interaction is illustrative only: it does not access microphone, contacts, or Android actions. Android assistant capabilities remain unimplemented.

Tailwind CSS 4 is configured with warm site tokens. The interactive concept uses a small shadcn/ui Button primitive and Motion transitions that respect reduced-motion preferences. Playwright checks cover route headings/navigation, the illustrative demo, mobile menu navigation, and automated axe-core WCAG 2.1 A/AA rules. These automated checks do not replace manual assistive-technology and device validation. Demo evidence and reproduction steps are kept in `evaluation/demo/`.

## Purpose and pages

Explain what Awaaz is, what is available today, how a voice request flows, why local-first action matters, and what is planned. Proposed routes: Home, Experience, Features, Languages, Technology, About, and Roadmap.

## Shared components

Responsive navigation, original wordmark/logo, animated voice orb or waveform, interactive “Call Betu” demonstration, feature cards, language exploration, architecture visualization, roadmap, and accessible footer.

## Home page content order

1. Plain statement of the product and current status.
2. “Call Betu” interaction demo showing wake/listen, transcription, contact resolution, confirmation, Android handoff, and spoken response as a proposed flow.
3. What is implemented today (currently none) and what is planned.
4. Product principles and local-versus-cloud explanation.
5. Architecture and roadmap links.

The demo must be explicitly illustrative until a real Android capability exists. Do not simulate successful device actions as if they occurred.

## Quality requirements

Responsive layouts, semantic landmarks, keyboard navigation, reduced motion, adequate contrast, accessible labels, metadata, and lightweight assets. Validate framework and dependency versions before project initialization.
