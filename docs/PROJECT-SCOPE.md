# Project Scope and Prompt Summary

This document consolidates the four AVENTRA master prompts and the supplied enterprise project structure. It records the requested end state; it does not claim that the features have been built.

## Product areas

| Area | Main scope |
| --- | --- |
| Central backend | Versioned API, identity/RBAC, geographic scope, committees and schedules, memberships, payment abstractions, payouts, finance/ledger, KYC/compliance, disputes/support, notifications, documents, audit, reporting and integrations |
| Customer web | Public information pages; signup/OTP; onboarding; dashboard; committee discovery/details/join; member tracker; payment and payout history; organizer profiles; notifications; support/disputes; profile/settings; localization/accessibility |
| Customer mobile | Android/iOS onboarding/auth; dashboard; discovery/join; committee tracker; provider payment flow and receipts; payout status; push notifications; documents; support/disputes; settings/security; offline/network handling; store readiness |
| Organizer portal | Profile/verification; committee setup and submission; member applications and allocation; collection and payout monitoring; reports |
| Internal admin | Customer and committee review; finance/payment operations; KYC/compliance/risk; disputes/support; configuration; employee access; system operations |
| Regional/country partner | Scoped geography, partner onboarding, regional operations, permitted financial reporting and partner reports |
| BI/reporting | Executive, financial, customer, committee, risk and operational analytics; exports, scheduled reports, row-level access and data governance |
| Shared enterprise capabilities | Search, notifications, tasks, approvals, documents, exports and activity timelines |

## Rules that apply across apps

- One central backend; all clients use documented versioned APIs and one shared source of truth.
- Start with a modular monolith. Do not create frontend business backends or premature microservices.
- Every screen has a distinct route and screen file; common components are reused without merging unrelated screens.
- Backend is authoritative for permissions, schedules, payments and state transitions.
- Currency-aware decimal calculations; immutable/auditable financial history; idempotent payment processing and verified provider callbacks.
- Do not claim funds are insured, promise recovery, or treat receipt uploads as proof of successful payment.
- Country-specific custody, settlement, KYC, legal and provider arrangements need review before enabling real transactions.

## Suggested first usable release

Validate one initial country and one approved operating/payment model. Deliver customer signup and profile, committee search/details/join request, organizer committee/member basics, a limited admin review queue, and a provider sandbox flow. Keep payouts, ledger close, full KYC automation, broad BI and multi-country operations behind later scoped releases until their policies and partners are confirmed.

## Prompt source coverage

- Master Prompt 01: central backend, finance, security, global readiness and platform operations.
- Master Prompt 02: customer web application.
- Master Prompt 03: customer Android/iOS application.
- Master Prompt 04: organizer, internal admin, partner and BI portals.
- Enterprise Project Structure: 14 enterprise functional groups and the named screen/report list, indexed in `ENTERPRISE-SCREEN-INDEX.csv`.
- Project Initialization instructions: nine required planning documents, folder structure, ownership, integration, quality plan and staged execution.
