# Deployment strategy

**Status:** Proposed evaluation; no environments or deployments exist.

Keep website, Android, and any backend independently buildable and releasable. Start with local development; add staging and production only when there is an implemented service to operate. Prefer managed, affordable hosting with TLS, access controls, secret management, logs/metrics, backups for justified persistent data, and a tested rollback path.

Before selecting a host, compare regional availability, data location, build/deploy workflow, cost at low usage, observability, secret rotation, backup restore, and exit/migration cost. Do not add Kubernetes or a database without a demonstrated need. Document actual spend and operator responsibilities after a deployment candidate is selected.

No repository, CI pipeline, cloud account, environment variable, or deploy target has been configured.
