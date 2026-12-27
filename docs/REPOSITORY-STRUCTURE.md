# Repository Structure

This tree follows the current tracked source files. Generated folders such as `.next/`, `node_modules/`, Python virtual environments and the local JSON store are intentionally omitted.

```text
AVENTRA-Platform/
├── .github/workflows/               # Backend and app CI workflows
├── backend/
│   ├── app/
│   │   ├── api/v1/routes/            # Auth, customer, organizer, admin, health
│   │   ├── core/                     # Settings, health, locations
│   │   ├── identity/                 # Password hashing and permission checks
│   │   ├── storage/                  # Local JSON store
│   │   ├── static/                   # AVENTRA API documentation brand mark
│   │   ├── seed_demo.py              # Detailed local workflow examples
│   │   └── seed_local_accounts.py    # 150 local sample accounts
│   ├── migrations/                   # Schema migration foundation
│   ├── requirements*.txt
│   └── README.md
├── customer-web/
│   ├── src/app/                      # Public and signed-in customer routes
│   ├── src/components/               # Customer UI components
│   ├── src/lib/                      # API, session, types and helpers
│   └── README.md
├── enterprise-web/
│   ├── src/app/api/                  # Session, recovery and API proxy routes
│   ├── src/app/ops/                  # Admin overview and separate modules
│   ├── src/app/partner/              # Region-scoped partner view
│   ├── src/app/workspace/            # Organizer screens
│   ├── src/components/               # Portal shells, forms and account tools
│   ├── src/lib/                      # API client and TypeScript types
│   └── README.md
├── mobile/
│   ├── app/                          # Expo Router auth, tabs and detail screens
│   ├── src/                          # API, auth, UI, theme and models
│   └── README.md
├── docs/                             # Architecture, API, screen maps and UX notes
│   └── assets/screenshots/           # Committed UI previews
└── README.md
```

## Enterprise routes

```text
/login  /signup  /forgot-password
/workspace
├── /committees
├── /committees/new
├── /committees/[id]
├── /applications
└── /settings
/ops
├── /review
├── /users
├── /partners
├── /support
├── /finance
├── /audit
└── /settings
/partner
```

Each page has a separate Next.js route and its own screen component. Organizer, admin and partner screens use shared visual primitives and the central `/api/v1` API. See the [enterprise portal guide](../enterprise-web/README.md) for the screen-by-screen data and actions.

Each top-level app has an owner branch: `backend`, `customer-portal`, `enterprise-portal` or `mobile`. `main` is the integration baseline.
