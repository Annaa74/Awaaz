# Operational runbook

**Status:** Skeleton for future operational procedures; no service is deployed.

No production service currently exists. Before operating one, document owner, dashboards, alerts, escalation, rollback, backup/restore, secret rotation, and user-impact communication.

## Provider outage

Confirm provider status and local error rates; disable or degrade remote-dependent capability if required; keep local actions available; communicate failure without claiming success; record a redacted incident timeline; restore only after a bounded smoke check.

## Deployment failure

Stop rollout, inspect health and error indicators, roll back to the last known good artifact using the hosting provider’s documented path, verify service health, and record follow-up actions.

## Credential exposure

Revoke/rotate the affected credential, assess access logs and scope, remove exposed copies from active distribution, follow incident response and user notification requirements, and document the cause. Never paste credentials into incident notes.

Database and backup procedures are intentionally undefined until persistence is approved.
