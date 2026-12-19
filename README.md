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
- **Current stage:** Phases 4–5 are in progress. Mobile core journeys and the organizer portal baseline use the shared API; substantial product workflows remain.

## Repository map

```text
backend/          Central API and local JSON development storage
customer-web/     Customer website (Next.js, separate from mobile screens)
mobile/           Android and iOS customer app (React Native/Expo)
enterprise-web/   Organizer portal (admin/partner/reporting later phases)
docs/             Architecture, API, screens and team guides
```

To run the backend from VS Code without a separate database service, follow [the backend setup guide](backend/README.md). It stores development data in a local JSON file.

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

Phases 1–5 have local MVP implementations: planning, backend, customer web, API-backed Android/iOS mobile journeys and the organizer workspace. Android/iOS JavaScript bundles and both web production builds pass. Native installable mobile builds still need compatible local toolchains; provider-based verification, payment, push and receipt workflows remain outside this MVP. Admin and partner portals are Phase 6.

Start with [project scope](docs/PROJECT-SCOPE.md), [decisions and dependencies](docs/DECISIONS-AND-DEPENDENCIES.md), [repository structure](docs/REPOSITORY-STRUCTURE.md), and the [enterprise screen index](docs/ENTERPRISE-SCREEN-INDEX.csv).
