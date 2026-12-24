# Deployment strategy

**Status:** GitHub is the source of truth. `main` is the production branch for the static product website. The website is live on GitHub Pages; no backend, database, or Android distribution environment is deployed.

## Current pipeline

1. Changes enter `main` through a pull request. The repository ruleset requires the `validate` status and linear history.
2. GitHub Actions validates each changed workstream on pull requests and pushes to `main`: website changes run dependency installation, lint, typecheck, static export, Playwright, and axe scans; Android changes run unit tests, lint, debug APK assembly, and API 35 emulator instrumentation. A manual CI dispatch runs both workstreams.
3. Only successful CI on `main` triggers the GitHub Pages deployment workflow. It rebuilds the static export from the validated commit, uploads a Pages artifact, and deploys it to the `github-pages` environment.
4. The deployed website is verified at [annaa74.github.io/Awaaz](https://annaa74.github.io/Awaaz/).

CI and Pages run on GitHub-hosted runners. There is no production API, secret, persistent data store, backup requirement, or custom domain configured. The workflow files live in `.github/workflows/ci.yml` and `.github/workflows/deploy-website.yml`.

## Android releases

Android release signing, Play Console, internal distribution, staged rollout, crash monitoring, and rollback are not configured. Debug CI artifacts are validation outputs, not public releases. Before distributing an APK/AAB, define signing-key ownership and recovery, supported API/device matrix, privacy disclosures, staged rollout and rollback procedure, and a user support path. Never put signing credentials in the repository.

## Future backend gate

Do not provision an API, database, or cloud environment until a user requirement needs remote processing or persistence. If introduced, define separate development/staging/production configuration, server-side secrets, TLS, authentication, authorization, rate limits, request timeouts, cost limits, redacted logs, health checks, alerts, and tested rollback. Select an affordable managed host only after regional availability, data handling, observability, backup/restore, and migration costs are compared.

## Operational constraints

- `main` must remain green before deployment; use a pull request to revert a faulty website release, then verify the resulting Pages deployment.
- Deployment reruns are available through the workflow's manual dispatch on `main`.
- Static export does not support Next.js server-only routes or runtime APIs. Add server infrastructure only if a validated feature requires it.
- Do not claim Android release readiness based on CI build artifacts; physical-device and distribution checks remain outstanding.
