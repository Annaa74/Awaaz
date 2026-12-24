# Technology evaluation

**Status:** Candidate stack only. Versions, stable releases, compatibility, and provider claims have not been verified.

| Area | Candidate | Decision gate |
| --- | --- | --- |
| Android | Kotlin, Jetpack Compose, Android platform APIs | Confirm min/target SDK, supported call flow, permission behavior, VoiceInteractionService feasibility, and device matrix. |
| Website | Next.js, TypeScript, Tailwind CSS, shadcn/ui, Motion | Check current stable versions, compatibility, accessibility, licensing, and deployment needs before pinning. |
| Backend | Python/FastAPI if remote capability is justified | Prototype contract and operational need before adding a service. |
| Data store | None initially; PostgreSQL/Supabase candidates if persistence is justified | Identify actual records, retention, deletion, and access requirements first. |
| Speech / language | Provider-neutral adapter; Sarvam candidates | Verify official API docs, product naming, languages, terms, pricing, limits, SDK status, latency, and data handling before integration. |
| Hosting | Undecided | Compare cost, region, secrets, observability, deployment, and rollback burden. |

Do not treat the host-installed Node or Python versions as project requirements. Pin project toolchains after the corresponding workstream is approved. No vendor partnership is represented.
