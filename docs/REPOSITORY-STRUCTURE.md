# Repository Structure

This tree reflects the current repository. Each top-level app folder has its own owner branch: `backend`, `customer-portal`, `mobile` and `enterprise-portal`. The `main` branch is the integration baseline. Open the folder matching the branch you are changing.

```text
aventra-platform/
├── backend/
│   ├── app/
│   │   ├── api/v1/routes/ (auth, customer, organizer, admin, partner)
│   │   ├── core/ identity/ security/ storage/
│   │   └── users/ organizations/ locations/
│   ├── data/ (local JSON store; ignored from Git)
│   ├── migrations/
│   └── README.md
├── customer-web/
│   ├── src/app/ (Next.js routes; one page per screen)
│   ├── src/components/ (shared UI)
│   ├── src/lib/ (API client, config, types)
│   ├── public/
│   └── README.md
├── mobile/
│   ├── app/ (Expo Router routes; one screen per file)
│   ├── src/ (API, auth, shared UI, types, theme)
│   └── README.md
├── enterprise-web/
│   ├── src/app/ (organizer, admin and partner routes)
│   ├── src/components/ (portal UI)
│   ├── src/lib/ (API client, config and types)
│   └── README.md
├── docs/ (architecture, contracts, screen inventories, standards)
└── README.md
```

All frontend apps call the central backend. Keep each screen's page/component and local validation close to its feature; share only stable, genuinely common components. Backend module boundaries are domains within one deployable modular monolith. `.env`, dependencies, build output and local account data are not source files and should not be committed.
