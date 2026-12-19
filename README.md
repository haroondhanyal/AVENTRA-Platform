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

## Repository map

```text
backend/          Central API and local JSON development storage
customer-web/     Customer website (Next.js, separate from mobile screens)
mobile/           Android and iOS customer app (React Native/Expo)
enterprise-web/   Organizer, admin, regional partner and read-only finance workspaces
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

Phases 1–5 have local MVP implementations: planning, backend, customer web, API-backed Android/iOS mobile journeys and the organizer workspace. Phase 6 now includes local admin review and region-scoped partner screens; Phase 7 includes read-only reporting for already recorded payment data; Phase 8 includes CI and release-readiness documentation. Android arm64 debug build and both web production builds pass. Provider-based money movement, production infrastructure, compatible native iOS release tooling and formal approvals remain release gates. See [the development tracker](docs/DEVELOPMENT-TRACKER.md) and [release checklist](docs/RELEASE-READINESS.md).

Start with [project scope](docs/PROJECT-SCOPE.md), [decisions and dependencies](docs/DECISIONS-AND-DEPENDENCIES.md), [repository structure](docs/REPOSITORY-STRUCTURE.md), and the [enterprise screen index](docs/ENTERPRISE-SCREEN-INDEX.csv).
