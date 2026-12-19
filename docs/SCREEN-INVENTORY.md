# Screen Inventory — Phase 1 Baseline

This is the Phase 1 inventory baseline, not a claim that any screen is implemented. The separate [enterprise screen index](ENTERPRISE-SCREEN-INDEX.csv) lists all 253 named screens/reports in the supplied enterprise structure with a unique proposed route, module, API area, suggested owner and planned status. For each screen, exact fields/actions are finalized in its approved feature/API contract before implementation. Each approved screen gets its own page/screen file.

## Phase 4–5 implementation map

Implemented mobile routes are under `mobile/app/`: customer login/signup/recovery, profile onboarding, Home, Explore, committee detail/join, My circles, Activity (payments, payouts and notifications), Profile and Support. Payment/receipt/push delivery needs approved provider integrations.

Implemented organizer routes are under `enterprise-web/src/app/`: sign-in/sign-up, workspace overview, committee list/create/edit, membership requests, and organizer profile/review state. Admin approval and payment/payout operations are later phases.

| App | Screen / route idea | Purpose | Initial API dependency |
| --- | --- | --- | --- |
| Customer web | Home `/` | Explain product and trust model | Public config/content |
| Customer web | About `/about` | Explain AVENTRA and the network | Public content |
| Customer web | How it works `/how-it-works` | Explain committee journey | Public content |
| Customer web | Safety `/safety` | Explain safeguards and risks accurately | Public content |
| Customer web | Organizers `/organizers` | Explain organizer role | Public content |
| Customer web | Pricing `/pricing` | Display approved fees | Public config |
| Customer web | Help `/help`, FAQs `/faqs` | Self-service help | Public help content |
| Customer web | Contact `/contact` | Contact/support entry point | Support API |
| Customer web | Terms `/terms`, privacy `/privacy` | Legal content and acceptance | Versioned legal content |
| Customer web | Sign up `/signup` | Start account creation | Auth OTP |
| Customer web | Verify code `/verify` | Verify contact channel | Auth OTP |
| Customer web | Login `/login` | Sign in | Auth |
| Customer web | Forgot password `/forgot-password`, recovery `/recover` | Recover account | Auth recovery |
| Customer web | Onboarding `/onboarding/*` | Country, location, profile and preferences | Profile, countries, locations, verification |
| Customer web | Dashboard `/app` | Show customer summary | Profile, memberships, notifications |
| Customer web | Committee search `/committees` | Search and filter committees | Committee discovery, locations |
| Customer web | Committee details `/committees/:id` | Review terms and request membership | Committee details, membership |
| Customer web | My committees `/app/committees` | View memberships and status | Memberships |
| Customer web | Committee tracker `/app/committees/:id/tracker` | View collection progress and dates allowed to member | Committee tracker |
| Customer web | Payment history `/app/payments` | Review verified payment records | Payments |
| Customer web | Pay contribution `/app/payments/:contributionId` | Start provider flow and see outcome | Payment intent/provider |
| Customer web | Payout/financial history `/app/finance` | View payout schedule, status and statements | Payouts, statements |
| Customer web | Organizer profile `/organizers/:id` | View public organizer information and report | Organizer profile, support |
| Customer web | Notifications `/app/notifications` | View and manage in-app notifications | Notifications |
| Customer web | Support ticket `/app/support/*` | Create ticket, respond, view timeline | Support, documents |
| Customer web | Dispute `/app/disputes/*` | Submit and track allowed disputes | Disputes, evidence |
| Customer web | Profile/settings `/app/settings` | Manage profile and preferences | Profile |
| Mobile | Splash/welcome/onboarding | Country, language and account setup | Public config, locations, auth |
| Mobile | Login/signup/OTP/recovery | Secure account access | Auth, session |
| Mobile | Home | Customer overview | Profile, memberships, notifications |
| Mobile | Discover/detail | Find and inspect committees | Committee discovery |
| Mobile | Join request | Request membership after reviewing disclosures | Membership |
| Mobile | My committees/tracker | Track committee activity | Memberships, schedule |
| Mobile | Payment method/processing/result/history | Initiate approved flow and view verified records | Payment provider/backend |
| Mobile | Payout details/history | View eligibility and payout status | Payouts |
| Mobile | Documents/receipts | View/download/upload authorized files | Documents |
| Mobile | Notifications | Read due, payment, payout and support updates | Notifications/push |
| Mobile | Support/dispute/ticket timeline | Create and follow support cases | Support, disputes |
| Mobile | Profile, verification and settings | Manage account, language, security and preferences | Profile, KYC status, sessions |
| Enterprise web | Organizer dashboard | See operational workload | Organizer summary |
| Enterprise web | Committee list/create/detail | Manage committee lifecycle | Organizer committee APIs |
| Enterprise web | Members/applications | Review membership requests | Membership APIs |
| Enterprise web | Collection/payout views | Monitor statuses and exceptions | Contribution/payout APIs |
| Enterprise web | Admin review queues | Review authorized records | Admin APIs, permissions |
| Enterprise web | Support/KYC queues | Assign and resolve cases | Support/compliance APIs |

The enterprise structure contains **253 named screen/report entries** across executive management, customer operations, committee operations, finance/accounting, payment operations, risk/compliance, support, partner/regional management, BI, product configuration, technology operations, corporate administration and system administration. The CSV is the screen-level index for those entries; shared components are not counted as screens.

Every screen must have loading, empty, error and success states where applicable, keyboard/accessibility behavior on web, and suitable touch behavior on mobile. Screen purpose, precise fields/actions and API endpoint names are confirmed by each feature owner before that screen enters implementation; this avoids inventing requirements from a screen title alone.
