# Website demo captures

These captures come from the static website build and Playwright Chromium run. The interaction is a website concept only: it does not use a microphone, contacts, or Android APIs, and it does not place a call.

## Reproduce

From `website/`, run:

```sh
npm ci
npx playwright install chromium
npm run capture
```

`npm run capture` serves `website/out/` at `/Awaaz/`, runs the capture scenario, and writes these files here:

- `home-desktop.png` — full page at 1440 × 1000 viewport.
- `home-mobile.png` — full page at 390 × 844 viewport.
- `call-betu-demo.png` — the concept card at its final illustrative response stage, with the no-call disclosure visible.
- `interaction-demo.webm` — browser recording of the desktop and mobile captures plus clicks through the concept stages to its final no-action response.

The Playwright commands build the static export before starting the preview server, so they work on a clean checkout. The regular suite (`npm run e2e`) checks all seven routes, the mobile navigation, the demo state and no-call disclosure, and runs axe-core against WCAG 2.1 A/AA rules on each route. This automated scan does not replace manual screen-reader, keyboard-only, zoom/reflow, or device testing.

The repository CI repeats lint, typecheck, static build, and Playwright checks for pull requests and pushes to `main`. On failures, it uploads available Playwright evidence as a short-lived workflow artifact. Local checks passed on 2026-12-24; hosted results are tracked in the pull request checks.
