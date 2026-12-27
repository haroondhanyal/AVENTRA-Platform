<p align="center">
  <img src="docs/assets/aventra-readme-hero.svg" alt="AVENTRA — Global Financial Network, one network and shared prosperity" width="100%" />
</p>

<p align="center">
  <a href="https://github.com/haroondhanyal/AVENTRA-Platform/actions/workflows/backend-ci.yml"><img alt="Backend CI" src="https://github.com/haroondhanyal/AVENTRA-Platform/actions/workflows/backend-ci.yml/badge.svg?branch=main" /></a>
  <a href="https://github.com/haroondhanyal/AVENTRA-Platform/actions/workflows/apps-ci.yml"><img alt="Application CI" src="https://github.com/haroondhanyal/AVENTRA-Platform/actions/workflows/apps-ci.yml/badge.svg?branch=main" /></a>
  <img alt="Python 3.13" src="https://img.shields.io/badge/Python-3.13-3776AB?logo=python&logoColor=white" />
  <img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-111111?logo=nextdotjs&logoColor=white" />
  <img alt="React Native and Expo" src="https://img.shields.io/badge/Mobile-React_Native_%7C_Expo-4630EB?logo=expo&logoColor=white" />
</p>

<p align="center"><a href="#product-overview">Overview</a> · <a href="#applications-and-screens">Screens</a> · <a href="#branch-map">Branches</a> · <a href="#project-structure">Project structure</a> · <a href="#run-locally">Run locally</a> · <a href="docs/API-CONTRACTS.md">API</a></p>

AVENTRA brings community savings committees into one connected network. Customers search published committees by country and city, compare their schedules and terms, request membership and track decisions. Organizers choose where a committee is hosted, submit it for review and manage incoming requests. Authorized staff review listings and operate dedicated workspaces.

## Product overview

- **One shared API** for all apps, with role-aware access and a local JSON store for development.
- **Four separate components:** FastAPI backend, customer web, React Native mobile and enterprise web.
- **Independent screens:** each product module has its own route and page; the two web portals are separate apps.
- **Junior-friendly stack:** Python, FastAPI, Next.js, TypeScript, React Native and Expo.
- **Current scope:** Phases 1–8 have local implementations. Provider integrations and release approvals are tracked separately.

| Surface | Purpose | Local address | Owner branch |
| --- | --- | --- | --- |
| Central API | Identity, roles, account data and shared product workflows | `http://127.0.0.1:8000` | [`backend`](https://github.com/haroondhanyal/AVENTRA-Platform/tree/backend) |
| Customer web | Public discovery and signed-in customer screens | `http://localhost:3000` | [`customer-portal`](https://github.com/haroondhanyal/AVENTRA-Platform/tree/customer-portal) |
| Customer mobile | Native Android/iOS app using React Native and Expo | Expo development server | [`mobile`](https://github.com/haroondhanyal/AVENTRA-Platform/tree/mobile) |
| Enterprise portal | Organizer, admin and regional partner workspaces | `http://localhost:3001` | [`enterprise-portal`](https://github.com/haroondhanyal/AVENTRA-Platform/tree/enterprise-portal) |

## Applications and screens

Each application has a separate screen and route tree. The customer web, mobile and enterprise portal do not share a screen shell; they share data through the backend API.

| Application | Separate screens include |
| --- | --- |
| Customer web | Home, public information, committee discovery/detail, onboarding, dashboard, memberships, payments, payouts, notifications, support and settings |
| Mobile | Sign-in/signup/recovery, home, discovery, committee detail, memberships, activity, profile, onboarding and support |
| Enterprise | Organizer overview, committee list/detail/create, applications, settings, admin overview, review, accounts, partners, support, finance, audit and regional overview with admin partner-account preview |

See the full [app and module screen map](docs/PORTAL-SCREEN-MAP.md) for every route.

## Updated app screenshots

These screenshots were captured from the local apps and API on December 27, 2026. The mobile-sized web images show responsive browser layouts; the native React Native app remains a separate Android/iOS project.

| Customer web | Committee discovery on mobile |
| --- | --- |
| ![AVENTRA customer home page on desktop](docs/assets/screenshots/customer-home-desktop.png) | ![AVENTRA committee discovery on a phone-sized viewport](docs/assets/screenshots/customer-discovery-mobile.png) |

| Customer profile settings | Admin operations overview |
| --- | --- |
| ![Customer profile settings on a phone-sized viewport](docs/assets/screenshots/customer-profile-mobile.png) | ![AVENTRA admin operations overview on desktop](docs/assets/screenshots/enterprise-admin-desktop.png) |

| Enterprise account management | Shared API documentation |
| --- | --- |
| ![Enterprise account management on a phone-sized viewport](docs/assets/screenshots/enterprise-accounts-mobile.png) | ![AVENTRA API Swagger documentation](docs/assets/screenshots/api-docs-desktop.png) |

### Enterprise portal: every screen preview

All current enterprise screenshots are included below. Desktop captures use a 1440px viewport; phone captures use 390px.

| Portal | Screen | Desktop screenshot | Phone screenshot |
| --- | --- | --- | --- |
| Access | Sign in | [Open](docs/assets/screenshots/enterprise-login-desktop.png) | — |
| Access | Sign up | [Open](docs/assets/screenshots/enterprise-signup-desktop.png) | — |
| Access | Password recovery | [Open](docs/assets/screenshots/enterprise-recovery-desktop.png) | — |
| Admin | Overview | [Open](docs/assets/screenshots/enterprise-admin-overview-desktop.png) | [Open](docs/assets/screenshots/enterprise-admin-overview-mobile.png) |
| Admin | Committee review | [Open](docs/assets/screenshots/enterprise-review-desktop.png) | — |
| Admin | Accounts and roles | [Open](docs/assets/screenshots/enterprise-accounts-desktop.png) | [Open](docs/assets/screenshots/enterprise-accounts-mobile.png) |
| Admin | Partner accounts | [Open](docs/assets/screenshots/enterprise-partners-desktop.png) | [Open](docs/assets/screenshots/enterprise-partners-mobile.png) |
| Admin | Support cases | [Open](docs/assets/screenshots/enterprise-support-desktop.png) | — |
| Admin | Finance records | [Open](docs/assets/screenshots/enterprise-finance-desktop.png) | [Open](docs/assets/screenshots/enterprise-finance-mobile.png) |
| Admin | Audit history | [Open](docs/assets/screenshots/enterprise-audit-desktop.png) | — |
| Admin | Settings | [Open](docs/assets/screenshots/enterprise-admin-settings-desktop.png) | — |
| Admin | Partner preview | [Open](docs/assets/screenshots/enterprise-partner-preview-desktop.png) | [Open](docs/assets/screenshots/enterprise-partner-preview-mobile.png) |
| Partner | Regional view | [Open](docs/assets/screenshots/enterprise-partner-scope-desktop.png) | [Open](docs/assets/screenshots/enterprise-partner-scope-mobile.png) |
| Organizer | Overview | [Open](docs/assets/screenshots/enterprise-organizer-overview-desktop.png) | [Open](docs/assets/screenshots/enterprise-organizer-overview-mobile.png) |
| Organizer | Committee list | [Open](docs/assets/screenshots/enterprise-organizer-committees-desktop.png) | [Open](docs/assets/screenshots/enterprise-organizer-committees-mobile.png) |
| Organizer | Create committee | [Open](docs/assets/screenshots/enterprise-committee-create-desktop.png) | — |
| Organizer | Committee details | [Open](docs/assets/screenshots/enterprise-committee-detail-desktop.png) | [Open](docs/assets/screenshots/enterprise-committee-detail-mobile.png) |
| Organizer | Member requests | [Open](docs/assets/screenshots/enterprise-applications-desktop.png) | [Open](docs/assets/screenshots/enterprise-applications-mobile.png) |
| Organizer | Profile and settings | [Open](docs/assets/screenshots/enterprise-organizer-settings-desktop.png) | — |

## Branch map

All components live in one repository. `main` is the integration baseline; each app or service has a dedicated development branch. Clone the branch you are working on, then open only its owner folder for normal feature work. The other folders remain available for shared API contracts, local integration and review.

| Branch | Owns | Code path |
| --- | --- | --- |
| `main` | Integration baseline and repository-wide documentation | `README.md`, `docs/`, integrated app folders |
| `backend` | Shared API, authentication, roles, committee workflows and local JSON store | `backend/` |
| `mobile` | Android/iOS customer app built with React Native, Expo and TypeScript | `mobile/` |
| `customer-portal` | Public discovery, customer account and member screens | `customer-web/` |
| `enterprise-portal` | Organizer, admin and regional partner screens | `enterprise-web/` |

The web portals and mobile app remain separate branches because their screens and release flows are different. API changes belong on `backend`; update each client branch when it consumes a changed API contract. Keep commits scoped to the branch and integrate reviewed compatible work into `main` with a pull request. Full details, including safe branch sync commands, are in the [branch workflow](docs/BRANCHING-STRATEGY.md).

## Project structure

```text
AVENTRA-Platform/
├── backend/                         # Shared FastAPI API and local JSON store
│   ├── app/
│   │   ├── api/v1/routes/           # Auth, customer, organizer, admin and health APIs
│   │   ├── core/                    # Settings, health and global location data
│   │   ├── identity/                # Passwords and role/scope permissions
│   │   ├── storage/                 # Local JSON persistence
│   │   ├── static/                  # Swagger brand assets
│   │   ├── seed_local_accounts.py   # 150 local demo users
│   │   └── seed_demo.py             # Cross-portal example workflows
│   ├── migrations/                  # Database migration foundation
│   └── README.md
├── customer-web/
│   └── src/
│       ├── app/                     # Public and signed-in customer screens
│       ├── components/              # Reusable customer UI
│       └── lib/                     # API client, types and helpers
├── enterprise-web/
│   └── src/
│       ├── app/                     # Auth, organizer, admin and partner routes
│       ├── components/              # Forms, account tools and portal shells
│       └── lib/                     # API client and shared enterprise types
├── mobile/
│   ├── app/                         # Expo Router native screens
│   └── src/                         # API, auth, components, theme and types
├── docs/                            # API, architecture, screen maps and screenshots
├── .github/workflows/               # Backend and app CI
└── README.md
```

Every web screen lives in its own Next.js route under `src/app`. The API seed commands add local example records so lists and dashboards can be reviewed with meaningful content instead of empty placeholders. The local JSON store is ignored by Git.

```bash
git clone --branch customer-portal https://github.com/haroondhanyal/AVENTRA-Platform.git
cd AVENTRA-Platform/customer-web
npm install
npm run dev
```

Replace `customer-portal` and `customer-web` with `backend`/`backend`, `mobile`/`mobile`, or `enterprise-portal`/`enterprise-web` for the other owner branches. The matching app README has its exact setup and check commands.

```mermaid
flowchart LR
  Main[main · integration] --> API[backend · FastAPI]
  Main --> Customer[customer-portal · Next.js]
  Main --> Mobile[mobile · Expo]
  Main --> Enterprise[enterprise-portal · Next.js]
  API --> Customer
  API --> Mobile
  API --> Enterprise
```

## Run locally

Use Python 3.13 and Node.js 22.13 or newer. Start the API first, then each app in a separate terminal. The web app dev scripts use webpack.

### 1. Backend API

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements-dev.txt
cp .env.example .env
uvicorn app.main:app --reload
```

API docs: `http://127.0.0.1:8000/docs`. Health checks: `/api/v1/health/live` and `/api/v1/health/ready`.

### 2. Customer web · `http://localhost:3000`

```bash
cd customer-web
npm install
cp .env.example .env.local
npm run dev
```

### 3. Enterprise portal · `http://localhost:3001`

```bash
cd enterprise-web
npm install
cp .env.example .env.local
npm run dev
```

### 4. Mobile

```bash
cd mobile
npm install
cp .env.example .env
npm start
```

Set `EXPO_PUBLIC_API_URL` to an API address reachable from your simulator or phone. Android emulator default is `http://10.0.2.2:8000`; iOS simulator can use `http://localhost:8000`; a physical device needs the computer's LAN address.

### Local demo data

From the backend terminal, run `python -m app.seed_local_accounts` to create 150 local accounts, then run `python -m app.seed_demo` to add the detailed sample workflows used across both web portals: published/pending/draft committees, membership requests, support cases, notifications, payment/payout examples, ledger entries and audit history. Demo sign-ins share `Admin@123`; all sample activity is for local interface review only, not real financial activity. The JSON file is not a production financial datastore. See the [web portal UX review](docs/WEB-PORTALS-UX-REVIEW.md) for delivered features and remaining gaps.

## Quality and build commands

| Component | Checks |
| --- | --- |
| Backend | `ruff check .` and `python -m compileall -q app` |
| Customer web | `npm run lint` and `npm run build` |
| Enterprise web | `npm run lint` and `npm run build` |
| Mobile | `npm run typecheck`, `npm run bundle:android`, `npm run bundle:ios` |

Continuous integration workflows are in [`.github/workflows/`](.github/workflows/). Backend checks run on `main` and `backend`; app checks run on `main`, `mobile`, `customer-portal` and `enterprise-portal`.

## Project guides

- [Architecture](docs/PROJECT-ARCHITECTURE.md) · [API contracts](docs/API-CONTRACTS.md) · [branch workflow](docs/BRANCHING-STRATEGY.md)
- [Screen map](docs/PORTAL-SCREEN-MAP.md) · [repository structure](docs/REPOSITORY-STRUCTURE.md) · [development tracker](docs/DEVELOPMENT-TRACKER.md)
- [Project scope](docs/PROJECT-SCOPE.md) · [decisions/dependencies](docs/DECISIONS-AND-DEPENDENCIES.md) · [release readiness](docs/RELEASE-READINESS.md)
- [Backend guide](backend/README.md) · [customer web guide](customer-web/README.md) · [mobile guide](mobile/README.md) · [enterprise portal guide](enterprise-web/README.md)

## Important product boundary

Payment, custody, payout, KYC and country-specific operations require approved providers and appropriate review. An uploaded receipt alone does not confirm successful payment. Financial actions must be verified by the backend and recorded with an audit trail.

## Location data attribution

The enterprise account location selectors use global country, administrative-area and city data. See [the location data attribution](docs/LOCATION-DATA-ATTRIBUTION.md) for the source and license.
