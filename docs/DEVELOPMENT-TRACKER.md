# Development Tracker

## Phase 1 — Planning and foundation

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
- [ ] Populate customer discovery through organizer portal (Phase 5) or approved seed data
- [ ] Payment provider and payout workflow (Phase 7)

## Phase 4 — Customer mobile (core journeys implemented; phase incomplete)

- [x] Separate React Native/Expo Android and iOS app with file-based screen routes
- [x] Registration/login, secure device token storage, refresh rotation and logout
- [x] Profile onboarding loads countries and locations from central API
- [x] Dashboard, committee discovery/details, membership status, account activity and support screens
- [x] Payment/payout/notification screens read recorded information from the shared API
- [x] Loading, empty and network error states; no payment success is fabricated
- [ ] Add the remaining dedicated mobile journeys from the mobile product scope: verification/OTP, committee lifecycle details and tracker, document/receipt flows, support conversation/dispute, devices/privacy/security and preferences
- [ ] Add mobile search/filter and saved committee support where the backend contract permits it
- [ ] Add push registration/deep links and notification preferences after provider setup
- [ ] Add safe offline read/cache and retry behavior; no blind queued financial actions
- [ ] Add upload/payment provider integrations after security and provider approval
- [x] TypeScript check and Android/iOS JavaScript bundle export pass
- [ ] Verify native Android debug build; local Gradle SDK 37 platform install did not finish in this environment
- [ ] Verify native iOS build; installed Xcode/CoreSimulator versions are incompatible in this environment

## Phase 5 — Enterprise portals (organizer baseline implemented; phase incomplete)

- [x] Separate responsive Next.js organizer workspace with authenticated HttpOnly-cookie session
- [x] Organizer-only API role with owner-scoped committee read/edit and request decisions
- [x] Create/update committee drafts and submit for review; customer discovery only shows published records
- [x] View requests for owned committees and accept/decline pending requests when published
- [x] Organizer verification and committee review states surfaced in the workspace
- [ ] Complete organizer dashboard, profile/security, staff, committee lifecycle/history and detailed configuration workflows
- [ ] Add member allocation, member status/history, communication and replacement requests
- [ ] Add collection tracking, reconciliation exceptions and authorized organizer reports
- [ ] Add payout eligibility, requests, status/history and failed-payout handling after provider-backed workflows exist
- [ ] Build the internal admin and regional/country partner portals, role-scoped workflows and enterprise BI/reporting listed in Master Prompt 04
- [ ] Keep all committee approval and operational permissions enforced by the backend
- [x] Organizer portal lint and production build pass

## Rough schedule

For 8–9 full-time developers, plan roughly 2–3 weeks for planning, 4–6 months to a carefully scoped MVP, and 9–15 months for a broad prompt-aligned release. This is an early estimate, not a commitment. Provider onboarding, legal/country review, changing requirements and app-store review can extend it.

## Per-feature tracking fields

Track owner, route/screen, API contract, dependencies, acceptance criteria, accessibility, QA evidence, status and release. Use statuses: `Planned`, `In progress`, `In review`, `Blocked`, `Done`.
