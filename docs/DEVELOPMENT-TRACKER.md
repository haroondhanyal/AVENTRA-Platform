# Development Tracker

## Phase 1 — Planning and foundation

- [x] Record architecture and proposed application boundaries
- [x] Draft initial database model and API contract
- [x] Index all 253 named enterprise screens/reports and initial customer web/mobile screen groups
- [x] Create coding, ownership, integration and QA guides
- [x] Record requirements dependencies, conflicts and decisions to resolve
- [x] Document proposed full repository structure and app boundaries
- [x] Document team ownership and integration approach
- [ ] Product owner approval: MVP scope, initial country and release priorities
- [ ] Business/legal approval: custody/settlement model and customer disclosures
- [ ] Engineering decision: identity/KYC/payment providers, hosting and operational targets
- [ ] Assign actual developers to the proposed ownership slots

## Eight delivery phases

| Phase | Outcome | Exit condition |
| --- | --- | --- |
| 1. Planning | Architecture, scope, screen/API/DB plans, owners | Decisions and MVP are approved |
| 2. Backend foundation | API app, DB migrations, identity, permissions, CI basics | Authenticated API and migration path work in dev |
| 3. Customer web | Public pages, onboarding, discovery and customer area | Core customer journey uses real API contracts |
| 4. Customer mobile | Android/iOS onboarding and core customer journeys | Both platforms use central API and build internally |
| 5. Organizer portal | Committee and member operations | Authorized organizer workflows work end to end |
| 6. Admin/partner portals | Review, support, regional scope and permissions | Role and scope rules verified across workflows |
| 7. Payments/reporting | Approved provider flows, reconciliation and reports | Sandbox flows reconciled; report access scoped |
| 8. Integration/release | Stabilization, deployment and release preparation | Operational, security, recovery and release criteria met |

## Rough schedule

For 8–9 full-time developers, plan roughly 2–3 weeks for planning, 4–6 months to a carefully scoped MVP, and 9–15 months for a broad prompt-aligned release. This is an early estimate, not a commitment. Provider onboarding, legal/country review, changing requirements and app-store review can extend it.

## Per-feature tracking fields

Track owner, route/screen, API contract, dependencies, acceptance criteria, accessibility, QA evidence, status and release. Use statuses: `Planned`, `In progress`, `In review`, `Blocked`, `Done`.
