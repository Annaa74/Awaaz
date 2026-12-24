# Scalability plan

**Status:** No traffic assumptions or deployed services exist.

Keep the Android client and website independent. Prefer stateless API handlers if a backend becomes necessary. Measure requests per interaction, provider concurrency/quotas, payload sizes, latency, memory, and cost per successful operation before capacity planning. Add caching only for data with clear freshness and privacy properties; do not cache personal audio or contact information.

Do not invent user-growth estimates. Scale provider access, API instances, database capacity, or regions only in response to measured demand and explicit availability requirements. Record migration paths and operational ownership with each infrastructure decision.
