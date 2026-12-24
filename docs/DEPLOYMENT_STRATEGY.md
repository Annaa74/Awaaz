# Deployment strategy

**Status:** Production branch policy is configured. GitHub Actions CI and static-site deployment definitions are prepared on an operations branch; they are not yet present on `main`, and no successful production deployment has been verified yet.

`main` is the production branch. Changes reach it through pull requests after required CI passes. The production website is a static export hosted on GitHub Pages, deployed by GitHub Actions after a successful push to `main`. The repository site URL is expected to be `https://annaa74.github.io/Awaaz/`; verify the actual Pages URL and first deployment before advertising it.

Website, Android, and any future backend remain independently buildable and releasable. The website contains no backend secrets and needs no runtime service. There is no backend or persistent user data to deploy. Prefer managed, affordable hosting with TLS, access controls, secret management, logs/metrics, backups for justified persistent data, and a tested rollback path.

The website workflow builds from `website/` with a repository base path, uploads the static artifact, and deploys with the GitHub Pages environment. CI validates website lint, types, and production build; Android CI runs unit tests, lint, and debug assembly when its project exists. Dependabot proposes dependency and workflow-action updates.

Rollback is performed by reverting the bad change through a pull request to `main`, after which Pages redeploys the restored artifact. Do not add Kubernetes or a database without a demonstrated need. Review Actions run results and the Pages deployment URL after the first production deployment.

GitHub Pages must be enabled with GitHub Actions as its source. The main branch ruleset must require a pull request and the `validate` status check while preventing deletion and force pushes. No backend cloud account, secret, or runtime environment is required for the static website.
