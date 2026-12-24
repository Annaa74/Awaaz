# Testing strategy

**Status:** Planned; no tests have been run because no implementation exists.

For each critical capability, plan unit tests for intent rules and state transitions; integration tests for permission, contact, provider, and action adapters; contract tests for any API/provider wrapper; end-to-end tests for the acceptance scenarios; and failure-injection tests for denial, ambiguity, cancellation, network loss, timeout, duplicate requests, and provider outage.

Android validation must include supported physical devices and OS/API versions. Website validation should include responsive, keyboard, accessibility, and browser checks. Backend security and performance checks apply only if a backend is implemented. Record exact commands, environment, and outcomes; never infer device behavior from a compile alone.
