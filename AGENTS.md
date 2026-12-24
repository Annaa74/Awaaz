# Awaaz project instructions

- The product foundation has been reviewed and implementation is authorized. `main` is production; do work on scoped feature branches and merge through pull requests after required CI passes. Do not claim a feature is implemented, tested, or production-ready without evidence.
- Read the relevant specification in `docs/` before proposing or making scoped changes. Keep website, Android, and backend contracts consistent with `docs/SYSTEM_ARCHITECTURE.md`.
- Prefer local deterministic logic and Android-native actions. Send only necessary work to a backend or provider; never put secrets, personal audio, or contact data in source control or logs.
- Keep changes scoped, preserve existing user work, and document material decisions in `docs/DECISION_LOG.md`.
- Validate relevant behavior thoroughly and report commands and outcomes accurately. Do not install dependencies or publish remotely except under explicit user authorization; this implementation has explicit authorization for both. Keep credentials out of the repository and use least privilege.
- Product and implementation status must be labeled accurately as implemented, tested, in development, planned, or experimental.

## Documentation map

Start with `README.md`, then use the relevant product, architecture, security, workstream, or operations document in `docs/`. Detailed scope and acceptance criteria live in `docs/PRD.md`, `docs/WEBSITE_SPECIFICATION.md`, and `docs/ANDROID_SPECIFICATION.md`.
