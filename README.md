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
| Access | Sign in | <a href="docs/assets/screenshots/enterprise-login-desktop.png"><img src="docs/assets/screenshots/enterprise-login-desktop.png" alt="AVENTRA login desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/enterprise-login-mobile.png"><img src="docs/assets/screenshots/enterprise-login-mobile.png" alt="AVENTRA enterprise login mobile phone screenshot" width="180"></a> |
| Access | Sign up | <a href="docs/assets/screenshots/enterprise-signup-desktop.png"><img src="docs/assets/screenshots/enterprise-signup-desktop.png" alt="AVENTRA signup desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/enterprise-signup-mobile.png"><img src="docs/assets/screenshots/enterprise-signup-mobile.png" alt="AVENTRA enterprise signup mobile phone screenshot" width="180"></a> |
| Access | Password recovery | <a href="docs/assets/screenshots/enterprise-recovery-desktop.png"><img src="docs/assets/screenshots/enterprise-recovery-desktop.png" alt="AVENTRA recovery desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/enterprise-recovery-mobile.png"><img src="docs/assets/screenshots/enterprise-recovery-mobile.png" alt="AVENTRA enterprise recovery mobile phone screenshot" width="180"></a> |
| Admin | Overview | <a href="docs/assets/screenshots/enterprise-admin-overview-desktop.png"><img src="docs/assets/screenshots/enterprise-admin-overview-desktop.png" alt="AVENTRA admin overview desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/enterprise-admin-overview-mobile.png"><img src="docs/assets/screenshots/enterprise-admin-overview-mobile.png" alt="AVENTRA admin overview mobile screenshot" width="180"></a> |
| Admin | Committee review | <a href="docs/assets/screenshots/enterprise-review-desktop.png"><img src="docs/assets/screenshots/enterprise-review-desktop.png" alt="AVENTRA review desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/enterprise-review-mobile.png"><img src="docs/assets/screenshots/enterprise-review-mobile.png" alt="AVENTRA enterprise review mobile phone screenshot" width="180"></a> |
| Admin | Accounts and roles | <a href="docs/assets/screenshots/enterprise-accounts-desktop.png"><img src="docs/assets/screenshots/enterprise-accounts-desktop.png" alt="AVENTRA accounts desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/enterprise-accounts-mobile.png"><img src="docs/assets/screenshots/enterprise-accounts-mobile.png" alt="AVENTRA accounts mobile screenshot" width="180"></a> |
| Admin | Partner accounts | <a href="docs/assets/screenshots/enterprise-partners-desktop.png"><img src="docs/assets/screenshots/enterprise-partners-desktop.png" alt="AVENTRA partners desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/enterprise-partners-mobile.png"><img src="docs/assets/screenshots/enterprise-partners-mobile.png" alt="AVENTRA partners mobile screenshot" width="180"></a> |
| Admin | Support cases | <a href="docs/assets/screenshots/enterprise-support-desktop.png"><img src="docs/assets/screenshots/enterprise-support-desktop.png" alt="AVENTRA support desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/enterprise-support-mobile.png"><img src="docs/assets/screenshots/enterprise-support-mobile.png" alt="AVENTRA enterprise support mobile phone screenshot" width="180"></a> |
| Admin | Finance records | <a href="docs/assets/screenshots/enterprise-finance-desktop.png"><img src="docs/assets/screenshots/enterprise-finance-desktop.png" alt="AVENTRA finance desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/enterprise-finance-mobile.png"><img src="docs/assets/screenshots/enterprise-finance-mobile.png" alt="AVENTRA finance mobile screenshot" width="180"></a> |
| Admin | Audit history | <a href="docs/assets/screenshots/enterprise-audit-desktop.png"><img src="docs/assets/screenshots/enterprise-audit-desktop.png" alt="AVENTRA audit desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/enterprise-audit-mobile.png"><img src="docs/assets/screenshots/enterprise-audit-mobile.png" alt="AVENTRA enterprise audit mobile phone screenshot" width="180"></a> |
| Admin | Settings | <a href="docs/assets/screenshots/enterprise-admin-settings-desktop.png"><img src="docs/assets/screenshots/enterprise-admin-settings-desktop.png" alt="AVENTRA admin settings desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/enterprise-admin-settings-mobile.png"><img src="docs/assets/screenshots/enterprise-admin-settings-mobile.png" alt="AVENTRA enterprise admin settings mobile phone screenshot" width="180"></a> |
| Admin | Partner preview | <a href="docs/assets/screenshots/enterprise-partner-preview-desktop.png"><img src="docs/assets/screenshots/enterprise-partner-preview-desktop.png" alt="AVENTRA partner preview desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/enterprise-partner-preview-mobile.png"><img src="docs/assets/screenshots/enterprise-partner-preview-mobile.png" alt="AVENTRA partner preview mobile screenshot" width="180"></a> |
| Partner | Regional view | <a href="docs/assets/screenshots/enterprise-partner-scope-desktop.png"><img src="docs/assets/screenshots/enterprise-partner-scope-desktop.png" alt="AVENTRA partner scope desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/enterprise-partner-scope-mobile.png"><img src="docs/assets/screenshots/enterprise-partner-scope-mobile.png" alt="AVENTRA partner scope mobile screenshot" width="180"></a> |
| Organizer | Overview | <a href="docs/assets/screenshots/enterprise-organizer-overview-desktop.png"><img src="docs/assets/screenshots/enterprise-organizer-overview-desktop.png" alt="AVENTRA organizer overview desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/enterprise-organizer-overview-mobile.png"><img src="docs/assets/screenshots/enterprise-organizer-overview-mobile.png" alt="AVENTRA organizer overview mobile screenshot" width="180"></a> |
| Organizer | Committee list | <a href="docs/assets/screenshots/enterprise-organizer-committees-desktop.png"><img src="docs/assets/screenshots/enterprise-organizer-committees-desktop.png" alt="AVENTRA organizer committees desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/enterprise-organizer-committees-mobile.png"><img src="docs/assets/screenshots/enterprise-organizer-committees-mobile.png" alt="AVENTRA organizer committees mobile screenshot" width="180"></a> |
| Organizer | Create committee | <a href="docs/assets/screenshots/enterprise-committee-create-desktop.png"><img src="docs/assets/screenshots/enterprise-committee-create-desktop.png" alt="AVENTRA committee create desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/enterprise-committee-create-mobile.png"><img src="docs/assets/screenshots/enterprise-committee-create-mobile.png" alt="AVENTRA enterprise committee create mobile phone screenshot" width="180"></a> |
| Organizer | Committee details | <a href="docs/assets/screenshots/enterprise-committee-detail-desktop.png"><img src="docs/assets/screenshots/enterprise-committee-detail-desktop.png" alt="AVENTRA committee detail desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/enterprise-committee-detail-mobile.png"><img src="docs/assets/screenshots/enterprise-committee-detail-mobile.png" alt="AVENTRA committee detail mobile screenshot" width="180"></a> |
| Organizer | Member requests | <a href="docs/assets/screenshots/enterprise-applications-desktop.png"><img src="docs/assets/screenshots/enterprise-applications-desktop.png" alt="AVENTRA applications desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/enterprise-applications-mobile.png"><img src="docs/assets/screenshots/enterprise-applications-mobile.png" alt="AVENTRA applications mobile screenshot" width="180"></a> |
| Organizer | Profile and settings | <a href="docs/assets/screenshots/enterprise-organizer-settings-desktop.png"><img src="docs/assets/screenshots/enterprise-organizer-settings-desktop.png" alt="AVENTRA organizer settings desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/enterprise-organizer-settings-mobile.png"><img src="docs/assets/screenshots/enterprise-organizer-settings-mobile.png" alt="AVENTRA enterprise organizer settings mobile phone screenshot" width="180"></a> |

### Customer portal: every screen preview

Customer desktop captures use a 1440px viewport and phone captures use 390px. Signed-in screens show the local customer demo account and clearly marked sample activity.

| Area | Screen | Desktop screenshot | Phone screenshot |
| --- | --- | --- | --- |
| Public | Home | <a href="docs/assets/screenshots/customer-home-desktop.png"><img src="docs/assets/screenshots/customer-home-desktop.png" alt="AVENTRA home desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/customer-home-mobile.png"><img src="docs/assets/screenshots/customer-home-mobile.png" alt="AVENTRA home mobile screenshot" width="180"></a> |
| Public | Committee discovery | <a href="docs/assets/screenshots/customer-discovery-desktop.png"><img src="docs/assets/screenshots/customer-discovery-desktop.png" alt="AVENTRA discovery desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/customer-discovery-mobile.png"><img src="docs/assets/screenshots/customer-discovery-mobile.png" alt="AVENTRA discovery mobile screenshot" width="180"></a> |
| Public | Committee detail | <a href="docs/assets/screenshots/customer-committee-detail-desktop.png"><img src="docs/assets/screenshots/customer-committee-detail-desktop.png" alt="AVENTRA committee detail desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/customer-committee-detail-mobile.png"><img src="docs/assets/screenshots/customer-committee-detail-mobile.png" alt="AVENTRA committee detail mobile screenshot" width="180"></a> |
| Access | Sign in | <a href="docs/assets/screenshots/customer-login-desktop.png"><img src="docs/assets/screenshots/customer-login-desktop.png" alt="AVENTRA login desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/customer-login-mobile.png"><img src="docs/assets/screenshots/customer-login-mobile.png" alt="AVENTRA login mobile screenshot" width="180"></a> |
| Access | Sign up | <a href="docs/assets/screenshots/customer-signup-desktop.png"><img src="docs/assets/screenshots/customer-signup-desktop.png" alt="AVENTRA signup desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/customer-signup-mobile.png"><img src="docs/assets/screenshots/customer-signup-mobile.png" alt="AVENTRA signup mobile screenshot" width="180"></a> |
| Access | Password recovery | <a href="docs/assets/screenshots/customer-recovery-desktop.png"><img src="docs/assets/screenshots/customer-recovery-desktop.png" alt="AVENTRA recovery desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/customer-recovery-mobile.png"><img src="docs/assets/screenshots/customer-recovery-mobile.png" alt="AVENTRA recovery mobile screenshot" width="180"></a> |
| Access | Profile onboarding | <a href="docs/assets/screenshots/customer-onboarding-desktop.png"><img src="docs/assets/screenshots/customer-onboarding-desktop.png" alt="AVENTRA onboarding desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/customer-onboarding-mobile.png"><img src="docs/assets/screenshots/customer-onboarding-mobile.png" alt="AVENTRA onboarding mobile screenshot" width="180"></a> |
| Public | About | <a href="docs/assets/screenshots/customer-about-desktop.png"><img src="docs/assets/screenshots/customer-about-desktop.png" alt="AVENTRA about desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/customer-about-mobile.png"><img src="docs/assets/screenshots/customer-about-mobile.png" alt="AVENTRA customer about mobile phone screenshot" width="180"></a> |
| Public | How it works | <a href="docs/assets/screenshots/customer-how-it-works-desktop.png"><img src="docs/assets/screenshots/customer-how-it-works-desktop.png" alt="AVENTRA how it works desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/customer-how-it-works-mobile.png"><img src="docs/assets/screenshots/customer-how-it-works-mobile.png" alt="AVENTRA customer how it works mobile phone screenshot" width="180"></a> |
| Public | Safety | <a href="docs/assets/screenshots/customer-safety-desktop.png"><img src="docs/assets/screenshots/customer-safety-desktop.png" alt="AVENTRA safety desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/customer-safety-mobile.png"><img src="docs/assets/screenshots/customer-safety-mobile.png" alt="AVENTRA customer safety mobile phone screenshot" width="180"></a> |
| Public | Pricing | <a href="docs/assets/screenshots/customer-pricing-desktop.png"><img src="docs/assets/screenshots/customer-pricing-desktop.png" alt="AVENTRA pricing desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/customer-pricing-mobile.png"><img src="docs/assets/screenshots/customer-pricing-mobile.png" alt="AVENTRA customer pricing mobile phone screenshot" width="180"></a> |
| Public | Organizers | <a href="docs/assets/screenshots/customer-organizers-desktop.png"><img src="docs/assets/screenshots/customer-organizers-desktop.png" alt="AVENTRA organizers desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/customer-organizers-mobile.png"><img src="docs/assets/screenshots/customer-organizers-mobile.png" alt="AVENTRA customer organizers mobile phone screenshot" width="180"></a> |
| Public | Help center | <a href="docs/assets/screenshots/customer-help-desktop.png"><img src="docs/assets/screenshots/customer-help-desktop.png" alt="AVENTRA help desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/customer-help-mobile.png"><img src="docs/assets/screenshots/customer-help-mobile.png" alt="AVENTRA customer help mobile phone screenshot" width="180"></a> |
| Public | FAQs | <a href="docs/assets/screenshots/customer-faqs-desktop.png"><img src="docs/assets/screenshots/customer-faqs-desktop.png" alt="AVENTRA faqs desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/customer-faqs-mobile.png"><img src="docs/assets/screenshots/customer-faqs-mobile.png" alt="AVENTRA customer faqs mobile phone screenshot" width="180"></a> |
| Public | Contact | <a href="docs/assets/screenshots/customer-contact-desktop.png"><img src="docs/assets/screenshots/customer-contact-desktop.png" alt="AVENTRA contact desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/customer-contact-mobile.png"><img src="docs/assets/screenshots/customer-contact-mobile.png" alt="AVENTRA customer contact mobile phone screenshot" width="180"></a> |
| Public | Privacy | <a href="docs/assets/screenshots/customer-privacy-desktop.png"><img src="docs/assets/screenshots/customer-privacy-desktop.png" alt="AVENTRA privacy desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/customer-privacy-mobile.png"><img src="docs/assets/screenshots/customer-privacy-mobile.png" alt="AVENTRA customer privacy mobile phone screenshot" width="180"></a> |
| Public | Terms | <a href="docs/assets/screenshots/customer-terms-desktop.png"><img src="docs/assets/screenshots/customer-terms-desktop.png" alt="AVENTRA terms desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/customer-terms-mobile.png"><img src="docs/assets/screenshots/customer-terms-mobile.png" alt="AVENTRA customer terms mobile phone screenshot" width="180"></a> |
| Customer | Dashboard | <a href="docs/assets/screenshots/customer-dashboard-desktop.png"><img src="docs/assets/screenshots/customer-dashboard-desktop.png" alt="AVENTRA dashboard desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/customer-dashboard-mobile.png"><img src="docs/assets/screenshots/customer-dashboard-mobile.png" alt="AVENTRA dashboard mobile screenshot" width="180"></a> |
| Customer | Memberships | <a href="docs/assets/screenshots/customer-memberships-desktop.png"><img src="docs/assets/screenshots/customer-memberships-desktop.png" alt="AVENTRA memberships desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/customer-memberships-mobile.png"><img src="docs/assets/screenshots/customer-memberships-mobile.png" alt="AVENTRA memberships mobile screenshot" width="180"></a> |
| Customer | Payments and receipts | <a href="docs/assets/screenshots/customer-payments-desktop.png"><img src="docs/assets/screenshots/customer-payments-desktop.png" alt="AVENTRA payments desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/customer-payments-mobile.png"><img src="docs/assets/screenshots/customer-payments-mobile.png" alt="AVENTRA payments mobile screenshot" width="180"></a> |
| Customer | Payout information | <a href="docs/assets/screenshots/customer-payouts-desktop.png"><img src="docs/assets/screenshots/customer-payouts-desktop.png" alt="AVENTRA payouts desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/customer-payouts-mobile.png"><img src="docs/assets/screenshots/customer-payouts-mobile.png" alt="AVENTRA payouts mobile screenshot" width="180"></a> |
| Customer | Notifications | <a href="docs/assets/screenshots/customer-notifications-desktop.png"><img src="docs/assets/screenshots/customer-notifications-desktop.png" alt="AVENTRA notifications desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/customer-notifications-mobile.png"><img src="docs/assets/screenshots/customer-notifications-mobile.png" alt="AVENTRA notifications mobile screenshot" width="180"></a> |
| Customer | Support | <a href="docs/assets/screenshots/customer-support-desktop.png"><img src="docs/assets/screenshots/customer-support-desktop.png" alt="AVENTRA support desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/customer-support-mobile.png"><img src="docs/assets/screenshots/customer-support-mobile.png" alt="AVENTRA support mobile screenshot" width="180"></a> |
| Customer | Settings and appearance | <a href="docs/assets/screenshots/customer-settings-desktop.png"><img src="docs/assets/screenshots/customer-settings-desktop.png" alt="AVENTRA settings desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/customer-settings-mobile.png"><img src="docs/assets/screenshots/customer-settings-mobile.png" alt="AVENTRA settings mobile screenshot" width="180"></a> |
| Customer | Profile | <a href="docs/assets/screenshots/customer-profile-desktop.png"><img src="docs/assets/screenshots/customer-profile-desktop.png" alt="AVENTRA profile desktop screenshot" width="360"></a> | <a href="docs/assets/screenshots/customer-profile-mobile.png"><img src="docs/assets/screenshots/customer-profile-mobile.png" alt="AVENTRA profile mobile screenshot" width="180"></a> |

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
