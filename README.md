<p align="center">
  <img src="docs/assets/aventra-mark.svg" alt="AVENTRA logo" width="112" />
</p>

<h1 align="center">AVENTRA</h1>
<p align="center"><strong>Global Financial Network</strong><br />One Network. Shared Prosperity.</p>

AVENTRA helps people discover and manage community savings committees through connected web and mobile apps. Customers track memberships, contributions and payouts; organizers and authorized teams manage operations through dedicated portals.

## Project at a glance

- **One backend API and database** shared by all applications.
- **Separate apps:** customer web, Android/iOS mobile, and enterprise web portals.
- **Initial stack:** FastAPI, PostgreSQL, Next.js, TypeScript, React Native and Expo.
- **Development approach:** modular, small releases, clear ownership and junior-friendly code.
- **Current stage:** Phase 1 — planning, architecture and project foundation.

## Repository map

```text
backend/          Central API and database application (planned)
customer-web/     Customer website (planned)
mobile/           Android and iOS customer app (planned)
enterprise-web/   Organizer, admin, partner and reporting portals (planned)
docs/             Architecture, API, screens and team guides
```

## Phase plan

1. Planning, scope, architecture and API design
2. Backend foundation, identity and shared API
3. Customer web application
4. Customer mobile application
5. Organizer portal
6. Internal admin and regional partner portals
7. Payments, finance workflows and reporting
8. Integration, quality review and launch preparation

See [the architecture](docs/PROJECT-ARCHITECTURE.md), [development tracker](docs/DEVELOPMENT-TRACKER.md), and the other guides in [`docs/`](docs/).

## Important product boundary

Payment, custody, payout, KYC and country-specific operations require approved providers and appropriate review. An uploaded receipt alone does not confirm a successful payment. Financial actions must be verified by the backend and recorded with an audit trail.

## Status

This repository currently contains the completed Phase 1 planning baseline. Application code will be added in later phases after the MVP decisions and API contracts are reviewed.

Start with [project scope](docs/PROJECT-SCOPE.md), [decisions and dependencies](docs/DECISIONS-AND-DEPENDENCIES.md), [repository structure](docs/REPOSITORY-STRUCTURE.md), and the [enterprise screen index](docs/ENTERPRISE-SCREEN-INDEX.csv).
