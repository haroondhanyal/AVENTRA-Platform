# Screen Inventory — Phase 1 Baseline

This is an initial inventory for staged delivery, not a claim that every prompt screen is implemented. Each approved screen gets a unique route and its own page/screen file. Track detailed fields, UI states, API dependencies, owner and QA status in issues or an expanded inventory as each module enters development.

| App | Screen / route idea | Purpose | Initial API dependency |
| --- | --- | --- | --- |
| Customer web | Home `/` | Explain product and trust model | Public config/content |
| Customer web | Sign up `/signup` | Start account creation | Auth OTP |
| Customer web | Verify code `/verify` | Verify contact channel | Auth OTP |
| Customer web | Login `/login` | Sign in | Auth |
| Customer web | Dashboard `/app` | Show customer summary | Profile, memberships, notifications |
| Customer web | Committee search `/committees` | Search and filter committees | Committee discovery, locations |
| Customer web | Committee details `/committees/:id` | Review terms and request membership | Committee details, membership |
| Customer web | My committees `/app/committees` | View memberships and status | Memberships |
| Customer web | Payment history `/app/payments` | Review verified payment records | Payments |
| Customer web | Profile/settings `/app/settings` | Manage profile and preferences | Profile |
| Mobile | Welcome/onboarding | Country, language and account setup | Public config, locations, auth |
| Mobile | Home | Customer overview | Profile, memberships, notifications |
| Mobile | Discover/detail | Find and inspect committees | Committee discovery |
| Mobile | My committees/tracker | Track committee activity | Memberships, schedule |
| Mobile | Payments/receipts | Initiate approved flow and view records | Payment provider/backend |
| Mobile | Support/profile | Help and account settings | Support, profile |
| Enterprise web | Organizer dashboard | See operational workload | Organizer summary |
| Enterprise web | Committee list/create/detail | Manage committee lifecycle | Organizer committee APIs |
| Enterprise web | Members/applications | Review membership requests | Membership APIs |
| Enterprise web | Collection/payout views | Monitor statuses and exceptions | Contribution/payout APIs |
| Enterprise web | Admin review queues | Review authorized records | Admin APIs, permissions |
| Enterprise web | Support/KYC queues | Assign and resolve cases | Support/compliance APIs |

Later inventories must include admin, partner and BI screens from Master Prompt 04, with access scope and export permissions explicitly documented. Every screen must have loading, empty, error and success states where applicable, keyboard/accessibility behavior on web, and suitable touch behavior on mobile.
