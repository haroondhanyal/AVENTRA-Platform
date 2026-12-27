# AVENTRA Enterprise Portal

The enterprise portal is a standalone Next.js app for organizers, internal administrators and regional partners. It runs beside the customer web app and calls the shared FastAPI service. Browser sessions use HttpOnly cookies; role and partner-region access is checked by the backend.

## Run locally

Start the API from the `backend/` folder so its local JSON store resolves correctly. Then start this portal:

```bash
cd backend
source .venv/bin/activate
uvicorn app.main:app --reload
```

In another terminal:

```bash
cd enterprise-web
npm install
cp .env.example .env.local
npm run dev
```

Use Node.js 22.13 or newer. Open `http://localhost:3001`. Set `AVENTRA_API_URL` in `.env.local` if the API is on another address.

For populated local screens, seed the demo store from the backend terminal:

```bash
python -m app.seed_local_accounts
python -m app.seed_demo
```

These commands prepare 150 sample accounts and example committees, member requests, support cases, financial records and audit events. They only run in local/development mode. Sample amounts and activity are not real financial transactions.

## Screen map and content

Every module has its own page. The portal keeps auth, organizer, admin and partner navigation separate while reading shared records from the API.

| Audience | Screen | Route | Screen content and workflow |
| --- | --- | --- | --- |
| Access | Sign in | `/login` | Email/phone and password, remember-device option, password visibility, organizer/admin/partner role redirect |
| Access | Organizer sign-up | `/signup` | Name, email, country-aware phone, password rules and terms acceptance |
| Access | Password recovery | `/forgot-password` | Request a local reset code, confirm the code and set a new password |
| Organizer | Overview | `/workspace` | Committee totals, review follow-up, member-request totals, recent listings, requests and activity |
| Organizer | Committee list | `/workspace/committees` | Searchable status tabs, schedule, amount, location, seats and review state |
| Organizer | Create committee | `/workspace/committees/new` | Listing details, global country/region/city, contribution calendar, duration, capacity, payout order and terms |
| Organizer | Committee detail/edit | `/workspace/committees/[id]` | Saved listing information, review status and editable draft fields |
| Organizer | Member requests | `/workspace/applications` | Applicant and committee details, request message, date, status filters and accept/decline actions |
| Organizer | Profile and settings | `/workspace/settings` | Contact name, organization, phone, verification state and available workspace tools |
| Admin | Operations overview | `/ops` | Account totals, review queue, support load, audit activity and links to each operations module |
| Admin | Committee review | `/ops/review` | Submitted listing location, schedule, contribution, organizer, description and terms; approve, request changes or reject with a note |
| Admin | Accounts and roles | `/ops/users` | Account search, role icons, country/region profile, edit, suspend/restore, role updates and access removal |
| Admin | Partner accounts | `/ops/partners` | Dedicated partner account search and updates, active state and assigned country/region scope |
| Admin | Support cases | `/ops/support` | Customer issue, category, created time, private staff notes and open/in-review/resolved workflow |
| Admin | Finance records | `/ops/finance` | Recorded payment summary, successful/pending/failed states, references and CSV export; read-only |
| Admin | Audit history | `/ops/audit` | Recorded staff action, actor, target, timestamp and action details |
| Admin | Settings | `/ops/settings` | Admin appearance controls, security guidance and shortcuts to operations modules |
| Partner/admin | Regional overview | `/partner` | Assigned region counts for customers, committees, review queue and membership requests; admin can preview a selected partner scope |

Local demo content covers published, pending-review and draft listings across several countries, plus accepted/pending/rejected applications, open and in-review support cases, payment outcomes, payouts, ledger rows and audit events. Screens show loading, error and intentional empty states when a particular account or filter has no matching record.

## Responsive UI previews

| Admin overview | Review queue |
| --- | --- |
| ![Admin operations overview with populated counts and module links](../docs/assets/screenshots/enterprise-admin-overview-desktop.png) | ![Committee review queue with seeded submissions and review actions](../docs/assets/screenshots/enterprise-review-desktop.png) |

| Accounts on phone | Organizer committee details |
| --- | --- |
| ![Account search and role actions at a phone-sized viewport](../docs/assets/screenshots/enterprise-accounts-mobile.png) | ![Populated committee edit screen showing schedule and location fields](../docs/assets/screenshots/enterprise-committee-detail-desktop.png) |

The complete captured route set is linked here. Mobile previews are included for the main navigation and data-heavy screens; each screenshot was captured from the local demo account at the listed viewport width.

| Audience | Screen | Desktop preview | Phone preview |
| --- | --- | --- | --- |
| Access | Sign in | [1440px](../docs/assets/screenshots/enterprise-login-desktop.png) | — |
| Access | Organizer sign-up | [1440px](../docs/assets/screenshots/enterprise-signup-desktop.png) | — |
| Access | Password recovery | [1440px](../docs/assets/screenshots/enterprise-recovery-desktop.png) | — |
| Admin | Operations overview | [1440px](../docs/assets/screenshots/enterprise-admin-overview-desktop.png) | [390px](../docs/assets/screenshots/enterprise-admin-overview-mobile.png) |
| Admin | Committee review | [1440px](../docs/assets/screenshots/enterprise-review-desktop.png) | — |
| Admin | Accounts and roles | [1440px](../docs/assets/screenshots/enterprise-accounts-desktop.png) | [390px](../docs/assets/screenshots/enterprise-accounts-mobile.png) |
| Admin | Partner accounts | [1440px](../docs/assets/screenshots/enterprise-partners-desktop.png) | [390px](../docs/assets/screenshots/enterprise-partners-mobile.png) |
| Admin | Support cases | [1440px](../docs/assets/screenshots/enterprise-support-desktop.png) | — |
| Admin | Finance records | [1440px](../docs/assets/screenshots/enterprise-finance-desktop.png) | [390px](../docs/assets/screenshots/enterprise-finance-mobile.png) |
| Admin | Audit history | [1440px](../docs/assets/screenshots/enterprise-audit-desktop.png) | — |
| Admin | Settings | [1440px](../docs/assets/screenshots/enterprise-admin-settings-desktop.png) | — |
| Admin | Partner preview | [1440px](../docs/assets/screenshots/enterprise-partner-preview-desktop.png) | [390px](../docs/assets/screenshots/enterprise-partner-preview-mobile.png) |
| Partner | Scoped regional view | [1440px](../docs/assets/screenshots/enterprise-partner-scope-desktop.png) | [390px](../docs/assets/screenshots/enterprise-partner-scope-mobile.png) |
| Organizer | Overview | [1440px](../docs/assets/screenshots/enterprise-organizer-overview-desktop.png) | [390px](../docs/assets/screenshots/enterprise-organizer-overview-mobile.png) |
| Organizer | Committee list | [1440px](../docs/assets/screenshots/enterprise-organizer-committees-desktop.png) | [390px](../docs/assets/screenshots/enterprise-organizer-committees-mobile.png) |
| Organizer | Create committee | [1440px](../docs/assets/screenshots/enterprise-committee-create-desktop.png) | — |
| Organizer | Committee detail | [1440px](../docs/assets/screenshots/enterprise-committee-detail-desktop.png) | [390px](../docs/assets/screenshots/enterprise-committee-detail-mobile.png) |
| Organizer | Member requests | [1440px](../docs/assets/screenshots/enterprise-applications-desktop.png) | [390px](../docs/assets/screenshots/enterprise-applications-mobile.png) |
| Organizer | Profile and settings | [1440px](../docs/assets/screenshots/enterprise-organizer-settings-desktop.png) | — |

## Project structure

```text
enterprise-web/
├── public/aventra-mark.svg
├── src/
│   ├── app/
│   │   ├── api/                     # Cookie sessions and server-side API proxies
│   │   ├── ops/                     # Admin overview and one route per module
│   │   ├── partner/                 # Region-scoped partner workspace
│   │   ├── workspace/               # Organizer dashboard, listings and requests
│   │   ├── login/ signup/           # Account access screens
│   │   ├── forgot-password/         # Recovery screen
│   │   ├── globals.css              # Shared enterprise design system
│   │   └── portal-modules.css       # Admin module and account layouts
│   ├── components/                  # Portal shells, forms, account and appearance UI
│   └── lib/                         # API client and TypeScript models
├── .env.example
├── package.json
└── README.md
```

## Checks

```bash
npm run lint
npm run build
```

Do not commit `.env.local`, `node_modules/`, `.next/` or the backend's local JSON store.
