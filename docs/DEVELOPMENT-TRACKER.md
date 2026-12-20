# Development Tracker

## Phase 1 — Planning and foundation

Planning artifacts are complete. Formal phase exit is still awaiting owner and business sign-off on the items below.

- [x] Record architecture and proposed application boundaries
- [x] Draft initial data model and API contract
- [x] Index all 253 named enterprise screens/reports and initial customer web/mobile screen groups
- [x] Create coding, ownership, integration and QA guides
- [x] Record requirements dependencies, conflicts and decisions to resolve
- [x] Document proposed full repository structure and app boundaries
- [x] Document team ownership and integration approach
- [x] Product scope baseline, architecture, data/API drafts, screen index, owners and decisions recorded
- [ ] Product owner approval: MVP scope, initial country and release priorities
- [ ] Business/legal approval: custody/settlement model and customer disclosures
- [ ] Engineering decision: identity/KYC/payment providers, hosting and operational targets
- [ ] Assign actual developers to the proposed ownership slots

## Phase 2 — Backend foundation (local development complete)

- [x] FastAPI app with versioned `/api/v1` routes and generated OpenAPI
- [x] Environment-based settings and local JSON file storage
- [x] Liveness/readiness API endpoints and request ID/error envelope
- [x] Email/password registration and login with protected profile endpoint
- [x] Expiring access sessions, rotating refresh tokens, logout and login throttling
- [x] VS Code setup steps and lint CI workflow
- [x] Pin direct backend dependencies in simple requirements files
- [x] Validate lint, Python compilation, OpenAPI routes and API liveness/readiness

### Deferred beyond the local Phase 2 foundation

- Email verification, SMS OTP, MFA and account recovery need product/provider decisions.
- Replace single-process local JSON storage before production or concurrent financial activity.

## Eight delivery phases

| Phase | Outcome | Exit condition |
| --- | --- | --- |
| 1. Planning | Architecture, scope, screen/API/DB plans, owners | Decisions and MVP are approved |
| 2. Backend foundation | API app, local persistence, identity and CI basics | Authenticated API and local persistence work in VS Code |
| 3. Customer web | Public pages, onboarding, discovery and customer area | Core customer journey uses real API contracts |
| 4. Customer mobile | Android/iOS onboarding and core customer journeys | Both platforms use central API and build internally |
| 5. Organizer portal | Committee and member operations | Authorized organizer workflows work end to end |
| 6. Admin/partner portals | Review, support, regional scope and permissions | Role and scope rules verified across workflows |
| 7. Payments/reporting | Approved provider flows, reconciliation and reports | Sandbox flows reconciled; report access scoped |
| 8. Integration/release | Stabilization, deployment and release preparation | Operational, security, recovery and release criteria met |

## Phase 3 — Customer web (local implementation complete)

- [x] Separate Next.js customer website with responsive public and authenticated screens
- [x] Registration/login with HttpOnly session cookies and shared API proxy
- [x] Profile onboarding using API-backed country, region and city options
- [x] Public committee discovery/details and authenticated membership requests
- [x] Dashboard, memberships, payment records, notifications, support and settings
- [x] API persistence for customer applications and support requests in local JSON
- [x] User-facing states explain email, payment and payout features that require pending integrations
- [ ] Connect approved email provider for verification/recovery
- [x] Local development seed populates published sample committees for discovery and join flow
- [ ] Payment provider and payout workflow (Phase 7)

## Phase 4 — Customer mobile (core implementation complete; iOS toolchain blocked)

- [x] Separate React Native/Expo Android and iOS app with file-based screen routes
- [x] Registration/login, secure device token storage, refresh rotation and logout
- [x] Profile onboarding loads countries and locations from central API
- [x] Dashboard, committee discovery/details, membership status, account activity and support screens
- [x] Payment/payout/notification screens read recorded information from the shared API
- [x] Loading, empty and network error states; no payment success is fabricated
- [x] Discovery filters published committees by keyword, location, contribution amount, frequency, duration and availability through the API
- [x] Membership list can be filtered by request status; onboarding saves English/Urdu language preference
- [x] Committee details explain due day, collection cutoff and payout order when present
- [ ] OTP/email verification and recovery need approved identity/email providers
- [x] Configure the `aventra://` deep-link scheme for Expo Router screens
- [x] In-app notification visibility preference is saved through the API and available in customer web/mobile settings
- [ ] Push registration/email delivery need approved providers; queued push/email preferences are not implemented
- [ ] Document/receipt upload and payment processing need approved storage/payment providers
- [x] Mobile caches up to 20 small public committee search/detail responses for up to seven days; cached views are labeled stale/offline and writes are never queued
- [x] TypeScript check and Android/iOS JavaScript bundle export pass
- [x] Verify native Android arm64-v8a debug build with JDK 17; `assembleDebug` completed successfully and generated `mobile/android/app/build/outputs/apk/debug/app-debug.apk` (75 MB)
- [ ] Verify native iOS build; installed Xcode/CoreSimulator versions are incompatible in this environment

## Phase 5 — Organizer portal (core implementation complete; provider operations deferred)

- [x] Separate responsive Next.js organizer workspace with authenticated HttpOnly-cookie session
- [x] Organizer-only API role with owner-scoped committee read/edit and request decisions
- [x] Create/update committee drafts and submit for review; customer discovery only shows published records
- [x] View requests for owned committees and accept/decline pending requests when published
- [x] Organizer verification and committee review states surfaced in the workspace
- [x] Owner-scoped dashboard totals and recent committee/application activity
- [x] Editable organizer name, organization name and contact phone
- [x] Committee status filters, capacity, contribution due/cutoff days and payout order settings
- [x] Member request status filters with applicant names and server-side owner checks
- [x] Keep customer discovery limited to published committees; pending submissions remain private
- [ ] Live collection reconciliation, payout processing and financial reporting belong to Phase 7 and require approved providers
- [x] Admin and regional partner MVP delivered under Phase 6
- [ ] Staff invitations and multi-staff organization membership need explicit ownership rules and email delivery
- [x] Organizer portal lint and production build pass

## Phase 6 — Admin and regional partner MVP (local implementation complete; broader operations pending)

- [x] Admin-only dashboard, listing review queue and publish/request-changes/reject decisions
- [x] Admin-only account listing and suspend/restore API with active session revocation
- [x] Admin portal can assign one local customer/organizer/admin/partner role, scope partner country/region, and records changes in audit history
- [x] Admin support queue read access and append-only administrative action records
- [x] Support case status transitions and private staff notes; customer responses omit internal notes
- [x] Region-scoped partner summary for assigned country/region with no customer payment details
- [x] Role checks run in the central API; admin/partner roles can only be assigned through a local/development command
- [x] Enterprise web admin review desk, financial activity summary and partner overview screens
- [x] Web portal keeps organizer, review queue, accounts, support, finance, audit and regional partner modules on separate routes with role-aware navigation
- [ ] Staff invitations, granular permissions, KYC/document review and a formal dispute lifecycle need approved business/security rules
- [ ] The remaining 253 named enterprise screen/report inventory is broader enterprise scope beyond these local MVP workspaces
- [ ] Production identity verification, audit retention and security review

## Phase 7 — Payment operations and reporting (read-only local MVP; money movement blocked)

- [x] Admin read-only report for recorded payment counts and successful totals grouped by currency
- [x] Admin CSV export for recorded transaction fields without customer identity or provider secrets
- [x] Financial activity view labels recorded data and clearly reports provider integration as disabled
- [ ] Approved provider onboarding, verified signed webhooks, idempotent payment intents and sandbox reconciliation
- [ ] Ledger posting, refunds, payouts, settlement reconciliation and scoped financial exports
- [ ] Business/legal approval of custody, settlement, fees and customer disclosures

## Phase 8 — Integration and release readiness (local CI/checklist complete; external release blocked)

- [x] CI workflow for backend lint, both website lint/builds, mobile TypeScript and Android/iOS bundle exports
- [x] Release readiness checklist documents environment, security, backup, staging and store requirements
- [x] Local JSON backup/restore CLI with schema checks, atomic writes, protected file permissions and explicit restore confirmation
- [x] Android arm64 debug APK built successfully; web builds and mobile bundles verified locally
- [ ] Compatible iOS native toolchain and signed Android/iOS release builds
- [ ] Production database, hosting, secrets, monitoring, backup/restore and incident response
- [ ] End-to-end staging verification, security/accessibility review and formal release approval
- [ ] No deployment or app-store submission has been performed

## Rough schedule

For 8–9 full-time developers, plan roughly 2–3 weeks for planning, 4–6 months to a carefully scoped MVP, and 9–15 months for a broad prompt-aligned release. This is an early estimate, not a commitment. Provider onboarding, legal/country review, changing requirements and app-store review can extend it.

## Per-feature tracking fields

Track owner, route/screen, API contract, dependencies, acceptance criteria, accessibility, QA evidence, status and release. Use statuses: `Planned`, `In progress`, `In review`, `Blocked`, `Done`.
