# Technology evaluation

**Status:** Website dependencies are pinned; local and hosted production builds pass. Android tooling is pinned; local and hosted unit tests, lint, debug APK assembly, and three API 35 emulator UI tests pass. No real-device, real-speech, or wake-word validation has been completed. No AI provider or backend has been integrated.

| Area | Candidate | Decision gate |
| --- | --- | --- |
| Android | Kotlin 2.5.0, Android Gradle Plugin 9.5.0, Gradle 9.6.0, Jetpack Compose BOM 2026.09.00; API 26 minimum, compile/target 37, JDK 17 | Local and hosted compilation pass; three API 35 emulator UI tests pass. Physical-device checks, `VoiceInteractionService`, and wake-word feasibility remain open. |
| Website | Next.js 16.5.3, React 19.3.1, TypeScript, Tailwind CSS 4.3.5, shadcn/ui Button primitive, Motion 15.0.3, Playwright 1.66.1 | Static export, lint, typecheck, browser and axe checks, interaction capture, and `npm audit` passed locally after the Motion/shadcn additions. |
| Backend | Python/FastAPI if remote capability is justified | Prototype contract and operational need before adding a service. |
| Data store | None initially; PostgreSQL/Supabase candidates if persistence is justified | Identify actual records, retention, deletion, and access requirements first. |
| Speech / language | Provider-neutral adapter; Sarvam candidates | Verify official API docs, product naming, languages, terms, pricing, limits, SDK status, latency, and data handling before integration. |
| Website hosting | GitHub Pages via Actions | Static export is live and verified at `https://annaa74.github.io/Awaaz/`. |

Sarvam remains an unevaluated provider candidate. Verify official APIs, pricing, language support, data handling, latency, and terms before integration. No vendor partnership or endorsement is represented. Backend and persistence are intentionally absent until an actual product capability requires them.
