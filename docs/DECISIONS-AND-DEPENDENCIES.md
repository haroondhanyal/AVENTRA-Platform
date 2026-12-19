# Decisions, Dependencies and Conflicts

Phase 1 planning artifacts are ready. The baseline below is a recommendation for the project owner to review; it is not recorded as approved until the owner confirms it.

## Proposed local MVP baseline

| Topic | Proposed baseline | State |
| --- | --- | --- |
| Initial market | Pakistan, with PKR and English/Urdu profile preferences | Needs owner confirmation |
| MVP journeys | Customer signup/profile, discover/details/join; organizer drafts and membership requests | Needs owner confirmation |
| First account roles | Customer and organizer; admin review is a separate later phase | Implemented locally; role policy needs owner confirmation |
| Local development | FastAPI with JSON file, no SQL service, one backend API for web and mobile | User requested local non-SQL development; implemented |
| Payments and funds | No live collection, custody or payout until a compliant operating model and licensed provider are approved | Intentionally disabled |
| Authentication | Email/password for local development; OTP, MFA and email delivery after provider/session policy approval | Local flow implemented; providers pending |
| Enterprise screen inventory | Deliver the scoped organizer MVP first; the 253 indexed enterprise screens remain planned work across later phases | Needs owner confirmation |
| Production hosting and operations | Keep local only until hosting, backup, recovery and monitoring targets are selected | Pending |

## Decisions required

| Decision | Why it matters | Blocks or changes |
| --- | --- | --- |
| Local development storage is a JSON file | No SQL database or separate service is needed to work in VS Code | Single-process only; replace before production financial operations |
| Initial country/countries and rollout order | Rules, currency, time zone, language, payment and identity requirements vary | Country config, onboarding, schedule, KYC, provider setup |
| Legal/operating model for holding, collecting and paying committee funds | The prompts explicitly prohibit assuming an unlicensed wallet or custody model | Payments, payouts, ledger, customer disclosures |
| Licensed payment and payout partners, sandbox access, webhook specs | Provider callbacks and settlement data are the source for payment confirmation | Payment intents, payouts, reconciliation |
| Whether cash payments are in MVP and who independently confirms them | Receipt upload alone cannot verify payment | Cash evidence workflow and organizer permissions |
| Committee rulebook: cycle timing, member allocation, late/default handling, cancellation and changes | Schedule and obligations must be deterministic and auditable | Schedule engine, membership, disputes and payout eligibility |
| OTP/email vendors, session policy and MFA scope | Authentication lifecycle and operational costs depend on provider | All applications and admin access |
| KYC vendor, required identity data, reviewer policy and retention | Sensitive identity collection creates country-specific privacy obligations | Onboarding, compliance queue, documents and storage |
| Initial user roles and geographic boundaries | Enterprise prompt lists many roles and scoped access | API authorization, navigation, partner portal |
| Fees, subscriptions, commissions, refunds and accounting rules | Financial reports and ledger need approved meanings | Finance, organizer plans and partner reporting |
| Customer languages, RTL launch requirement and accessibility target | Changes content, design and QA work | Web/mobile UI and localization |
| MVP must-have screens vs later enterprise inventory | Enterprise structure names hundreds of views | Estimate, staffing, release acceptance |
| Hosting, environments, CI provider, observability and recovery targets | Deployment and operation are not specified | Infrastructure and release preparation |

## Dependencies

1. Country/legal model → provider selection and compliant disclosures.
2. Identity/session decisions → all protected routes and role-specific screens.
3. Committee rules → shared data format, schedule engine and membership states.
4. API contract and OpenAPI → web/mobile typed clients and integration.
5. Provider contracts → payment callback verification, reconciliation and payout state.
6. KYC/data retention policy → document storage, review UI and audit controls.
7. Role/geographic matrix → backend authorization, portal menus and BI row filtering.
8. Stable operational data → BI definitions, exports and dashboards.

## Tensions in the prompts to resolve

- “Complete platform/all screens” is broad, while initialization explicitly says not to build all ~420 screens in the first task. Use phased delivery and a prioritized MVP.
- Exact backend package versions are pinned in `backend/requirements.txt` to keep local setup simple; review updates together for compatibility.
- The backend prompts mention Redis, background jobs, broker, BI warehouse and real-time updates conditionally. Avoid adding these to the first backend until measured requirements justify them.
- Enterprise project tree contains corporate HR, detailed infrastructure administration and data warehouse management screens. Confirm whether these are actual AVENTRA product requirements or later internal tooling; do not assume they belong in MVP.
- Prompts mention payments and payouts but prohibit unlicensed custody/wallet behavior. Provider and legal model must be settled before live financial flows.
- Master Prompt 02 calls itself customer web, while Master Prompt 04 describes multiple separate enterprise portals. They should be separate app areas or route workspaces with one backend; access rules remain backend enforced.
