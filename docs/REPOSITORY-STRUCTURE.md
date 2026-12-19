# Repository Structure

This tree reflects the implemented Phase 1–5 apps and the planned later-phase backend/enterprise domains.

```text
aventra-platform/
├── backend/
│   ├── app/
│   │   ├── api/v1/
│   │   ├── core/ config/ security/
│   │   ├── identity/ storage/ users/ locations/ organizations/
│   │   ├── committees/ memberships/ contributions/
│   │   ├── payments/ payouts/ reconciliation/ finance/
│   │   ├── risk/ compliance/ kyc/ disputes/ support/
│   │   ├── notifications/ documents/ subscriptions/ fees/
│   │   ├── workflows/ audit/ reporting/ integrations/ admin/
│   ├── tests/ docs/
│   └── README.md
├── customer-web/
│   ├── app/ (Next.js routes; one page per screen)
│   ├── components/ (shared UI only)
│   ├── features/ (auth, committees, payments, support, profile)
│   ├── lib/ (API client, config, helpers) public/ tests/
│   └── README.md
├── mobile/
│   ├── app/ (Expo Router routes; one screen per file)
│   ├── src/ (API, auth, shared UI, types, theme)
│   └── README.md
├── enterprise-web/
│   ├── src/app/ (organizer workspace and API routes)
│   ├── src/components/ (organizer UI)
│   ├── src/lib/ (API client and types)
│   └── README.md
├── docs/ (architecture, contracts, screen inventories, standards)
└── README.md
```

All frontend apps call the central backend. Keep each screen's page/component and local validation close to its feature; share only stable, genuinely common components. Backend module boundaries are domains within one deployable modular monolith.
