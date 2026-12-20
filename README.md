<p align="center">
  <img src="docs/assets/aventra-mark.svg" alt="AVENTRA logo" width="112" />
</p>

<h1 align="center">AVENTRA</h1>
<p align="center"><strong>Global Financial Network</strong><br />One Network. Shared Prosperity.</p>

AVENTRA helps people discover and manage community savings committees through connected web and mobile apps. Customers track memberships, contributions and payouts; organizers and authorized teams manage operations through dedicated portals.

## Project at a glance

- **One backend API** shared by all applications; the early development build stores data in a local JSON file.
- **Separate apps:** customer web, Android/iOS mobile, and enterprise web portals.
- **Initial stack:** FastAPI, Python's built-in JSON storage, Next.js, TypeScript, React Native and Expo.
- **Development approach:** modular, small releases, clear ownership and junior-friendly code.
- **Current stage:** Local implementation and release preparation cover core work across Phases 1–8; each phase's remaining approvals and release gates are tracked separately.

The enterprise account location selectors use global country, administrative area and city data. See [location data attribution](docs/LOCATION-DATA-ATTRIBUTION.md) for the source and license.

## Repository map

```text
backend/          Central API and local JSON development storage
customer-web/     Customer website (Next.js, separate from mobile screens)
mobile/           Android and iOS customer app (React Native/Expo)
enterprise-web/   Organizer, admin, regional partner and read-only finance workspaces
docs/             Architecture, API, screens and team guides
```

## Git branches and ownership

AVENTRA keeps the API, mobile app, customer website and enterprise portal in the same repository. Use one long-lived branch for each independently worked-on app or service:

| Branch | Owns | Main code paths |
| --- | --- | --- |
| `main` | Integration baseline and repository-wide documentation | root `README.md`, shared docs and accepted changes from the app branches |
| `backend` | Shared FastAPI API and local JSON development store | `backend/`, API contracts |
| `mobile` | Android/iOS React Native app | `mobile/` |
| `customer-portal` | Public and signed-in customer web portal | `customer-web/` |
| `enterprise-portal` | Organizer, admin and partner web portal | `enterprise-web/` |

Web portals are separate branches because they have separate routes, UI and release flows. They still use the same API contract. Put shared API changes on `backend` and coordinate any consumer changes against that API before integrating them into `main`. Do not copy API implementations into either web app.

To start work on a component, use its branch from the repository root:

```bash
git switch backend
git switch mobile
git switch customer-portal
git switch enterprise-portal
```

Create short-lived feature branches from the appropriate component branch for larger changes, push them, and merge reviewed work back into that component branch. Integrate compatible component changes into `main` with a pull request. Keep commits scoped to the branch's app/service, update its app README when setup changes, and include root documentation changes only when they describe the whole repository. See [the branch guide](docs/BRANCHING-STRATEGY.md) for the detailed flow.

To run the backend from VS Code without a separate database service, follow [the backend setup guide](backend/README.md). It stores development data in a local JSON file.

## Run the complete local stack

Use Node.js 22.13 or newer for both web apps. Their dev scripts use webpack. Use three VS Code terminals and start the API first:

```bash
cd backend
source .venv/bin/activate
uvicorn app.main:app --reload
```

In the second terminal, run the customer web app at `http://localhost:3000`:

```bash
cd customer-web
npm install
cp .env.example .env.local
npm run dev
```

In the third terminal, run the organizer/admin/partner portal at `http://localhost:3001`:

```bash
cd enterprise-web
npm install
cp .env.example .env.local
npm run dev
```

Both web apps use the same API at `http://127.0.0.1:8000`. From `backend`, run `python -m app.seed_demo` for discovery examples and `python -m app.seed_local_accounts` for 150 local login accounts. The login samples share `Admin@123`; these are development-only credentials. Windows PowerShell setup commands are in the app-specific README files.

Use `npm start` from `mobile/` for the Expo mobile app. Each component README covers its own environment variables, URLs and app-specific commands. See [backend](backend/README.md), [mobile](mobile/README.md), [customer portal](customer-web/README.md) and [enterprise portal](enterprise-web/README.md).

## Phase plan

1. Planning, scope, architecture and API design
2. Backend foundation, identity and shared API
3. Customer web application
4. Customer mobile application
5. Organizer portal
6. Internal admin and regional partner portals
7. Payments, finance workflows and reporting
8. Integration, quality review and launch preparation

Run the customer website with [customer-web/README.md](customer-web/README.md), mobile app with [mobile/README.md](mobile/README.md), or organizer portal with [enterprise-web/README.md](enterprise-web/README.md). All use the same API described in [`docs/API-CONTRACTS.md`](docs/API-CONTRACTS.md). See the [architecture](docs/PROJECT-ARCHITECTURE.md), [development tracker](docs/DEVELOPMENT-TRACKER.md), and other guides in [`docs/`](docs/).

## Important product boundary

Payment, custody, payout, KYC and country-specific operations require approved providers and appropriate review. An uploaded receipt alone does not confirm a successful payment. Financial actions must be verified by the backend and recorded with an audit trail.

## Status

Phases 1–5 have local MVP implementations: planning, backend, customer web, API-backed Android/iOS mobile journeys and the organizer workspace. Phase 6 now includes local admin review and region-scoped partner screens; Phase 7 includes read-only reporting for already recorded payment data; Phase 8 includes CI and release-readiness documentation. Android arm64 debug build and both web production builds pass. Provider-based money movement, production infrastructure, compatible native iOS release tooling and formal approvals remain release gates. See [the development tracker](docs/DEVELOPMENT-TRACKER.md) and [release checklist](docs/RELEASE-READINESS.md).

Start with [project scope](docs/PROJECT-SCOPE.md), [decisions and dependencies](docs/DECISIONS-AND-DEPENDENCIES.md), [repository structure](docs/REPOSITORY-STRUCTURE.md), and the [enterprise screen index](docs/ENTERPRISE-SCREEN-INDEX.csv).
