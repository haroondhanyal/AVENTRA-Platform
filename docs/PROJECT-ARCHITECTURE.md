# AVENTRA Project Architecture

## Purpose

Build a committee-management platform with customer apps and operational portals, all backed by one central API and database. Start as a modular monolith so the team can understand and deploy one backend before considering extra services.

## Applications and stack

| Area | Initial choice | Responsibility |
| --- | --- | --- |
| Backend | Python, FastAPI, SQLAlchemy, Alembic | API, permissions, business rules, persistence, audit |
| Database | PostgreSQL | Transactional source of truth |
| Customer web | Next.js, React, TypeScript | Public website and customer journeys |
| Mobile | React Native, Expo, TypeScript | Android and iOS customer journeys |
| Enterprise web | Next.js, React, TypeScript | Organizer, internal admin and partner workspaces |
| API docs | OpenAPI | Shared contract and typed client generation |

Versions will be selected together during implementation and pinned in lockfiles. Redis, job queues, analytics warehouse and BI tooling are deferred until specific needs are validated.

## System shape

```mermaid
flowchart LR
  CW[Customer Web] --> API[Central FastAPI API]
  MOB[Android / iOS App] --> API
  EW[Enterprise Web Portals] --> API
  API --> DB[(PostgreSQL)]
  API --> EXT[Approved external providers]
  API --> AUD[Audit events]
```

All business rules and authorization checks live on the backend. Frontends may validate forms for usability, but cannot grant access or confirm financial events. Keep API routes versioned under `/api/v1`.

## Proposed repository layout

```text
backend/
  app/{api/v1,core,identity,users,locations,committees,memberships,payments,payouts,
       finance,kyc,support,notifications,audit,reporting,admin}/
  migrations/ tests/ docs/
customer-web/
  app/ components/ features/ lib/ public/
mobile/
  app/ components/ features/ lib/ assets/
enterprise-web/
  app/ components/ features/ lib/ public/
docs/
```

Within each frontend, each route/screen gets a focused page file. Screen-specific UI stays near that screen; shared design primitives and API helpers are reused. Avoid one giant file, duplicate business rules, and premature service splitting.

## Domain boundaries

Identity and access; locations; organizations and partners; committees and schedules; memberships; contributions and payments; payouts; finance and reconciliation; verification and risk cases; disputes and support; notifications and documents; audit; reporting; administration.

## Quality and security principles

- Enforce role and geographic scope in every protected backend operation.
- Use decimal amounts with currency codes; never use floating-point for money.
- Treat financial records and critical audit history as append-only; corrections use explicit entries.
- Use idempotency for financial requests and verify provider callbacks.
- Never treat uploaded evidence as payment confirmation.
- Store secrets outside source control; use least privilege and secure transport.
- Keep analytics workloads away from the transactional database as scale requires.

## Delivery boundary

Phase 1 establishes plans and contracts. A practical MVP should validate customer onboarding, committee discovery/join requests, organizer operations and basic admin review before broad country rollout, advanced BI or extensive enterprise workflows.
