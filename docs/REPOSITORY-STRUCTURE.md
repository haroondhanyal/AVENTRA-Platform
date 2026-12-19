# Repository Structure

This is the planned source tree for the full product. Phase 1 adds the planning and app boundary READMEs only; feature source folders are created when their implementation phase starts, avoiding empty placeholder folders.

```text
aventra-platform/
├── backend/
│   ├── app/
│   │   ├── api/v1/
│   │   ├── core/ config/ security/
│   │   ├── identity/ users/ locations/ organizations/
│   │   ├── committees/ memberships/ contributions/
│   │   ├── payments/ payouts/ reconciliation/ finance/
│   │   ├── risk/ compliance/ kyc/ disputes/ support/
│   │   ├── notifications/ documents/ subscriptions/ fees/
│   │   ├── workflows/ audit/ reporting/ integrations/ admin/
│   ├── migrations/ tests/ scripts/ docs/ infrastructure/
│   └── README.md
├── customer-web/
│   ├── app/ (Next.js routes; one page per screen)
│   ├── components/ (shared UI only)
│   ├── features/ (auth, committees, payments, support, profile)
│   ├── lib/ (API client, config, helpers) public/ tests/
│   └── README.md
├── mobile/
│   ├── app/ (Expo Router routes; one screen per file)
│   ├── components/ features/ lib/ assets/ tests/
│   └── README.md
├── enterprise-web/
│   ├── app/ (organizer, internal, partner workspaces)
│   ├── components/ (shared enterprise UI)
│   ├── features/ (owned by domain/module)
│   ├── lib/ (API client, permissions, helpers) tests/
│   └── README.md
├── docs/ (architecture, contracts, screen inventories, standards)
└── README.md
```

All frontend apps call the central backend. Keep each screen's page/component and local validation close to its feature; share only stable, genuinely common components. Backend module boundaries are domains within one deployable modular monolith.
