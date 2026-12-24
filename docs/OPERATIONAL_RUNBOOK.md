# Operational runbook

**Status:** The static website is deployed to GitHub Pages. No backend or Android distribution service is operated.

## Website deployment

After a successful CI run on `main`, GitHub Actions builds and deploys the validated static export to GitHub Pages. Check the [Pages site](https://annaa74.github.io/Awaaz/) and the `github-pages` deployment environment. If a release is incorrect, prepare a revert pull request, merge it through required CI, and verify the new Pages deployment. A manual deployment workflow dispatch is available on `main` for recovery when a validated commit needs redeployment.

No backend, database, production secret, alerting service, or Android distribution channel is configured. Before operating any future service, document an owner, dashboards, alerts, escalation, rollback, backup/restore where relevant, credential rotation, and user-impact communication.

## Provider outage

For a future provider integration, confirm provider status and redacted error/latency signals; disable or degrade remote-dependent capability if required; keep local actions available; communicate failure without claiming success; record a redacted incident timeline; restore only after a bounded smoke check.

## Deployment failure

Stop rollout, inspect health and error indicators, revert the website change through a pull request, verify the Pages deployment, and record follow-up actions. For future services, use the service's documented last-known-good rollback path.

## Credential exposure

Revoke/rotate the affected credential, assess access logs and scope, remove exposed copies from active distribution, follow incident response and user notification requirements, and document the cause. Never paste credentials into incident notes.

Database and backup procedures are intentionally undefined until persistence is approved.
