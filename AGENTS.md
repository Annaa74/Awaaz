# Awaaz project instructions

- Treat this repository as planning-only until the product foundation is reviewed. Do not claim a feature is implemented, tested, or production-ready without evidence.
- Read the relevant specification in `docs/` before proposing or making scoped changes. Keep website, Android, and backend contracts consistent with `docs/SYSTEM_ARCHITECTURE.md`.
- Prefer local deterministic logic and Android-native actions. Send only necessary work to a backend or provider; never put secrets, personal audio, or contact data in source control or logs.
- Keep changes scoped, preserve existing user work, and document material decisions in `docs/DECISION_LOG.md`.
- Validate only what is relevant to the change, and report commands and outcomes accurately. Do not install dependencies or publish remotely without explicit authorization.
- Product and implementation status must be labeled accurately as implemented, tested, in development, planned, or experimental.

## Documentation map

Start with `README.md`, then use the relevant product, architecture, security, workstream, or operations document in `docs/`. Detailed scope and acceptance criteria live in `docs/PRD.md`, `docs/WEBSITE_SPECIFICATION.md`, and `docs/ANDROID_SPECIFICATION.md`.
