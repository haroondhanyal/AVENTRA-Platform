# AVENTRA Enterprise Portal

Work on the enterprise portal in the `enterprise-portal` branch. It is separate from the customer web app and mobile app, but it uses the same backend API.

Separate Next.js portal for organizers, internal admin and regional partners. It uses the central FastAPI API; browser sessions use HttpOnly cookies and API role/scope checks are enforced by the backend.

## Run locally

Start the API using [backend setup](../backend/README.md), then:

```bash
cd enterprise-web
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3001`. The development and production start scripts use port 3001 so this app can run beside customer web on port 3000. If the API runs elsewhere, set `AVENTRA_API_URL` in `.env.local`.

## Current UI

![AVENTRA admin operations overview](../docs/assets/screenshots/enterprise-admin-desktop.png)

![Account management at a phone-sized viewport](../docs/assets/screenshots/enterprise-accounts-mobile.png)

## Available workspaces

- **Organizer:** `/workspace` — manage own drafts, committee requests and profile.
- **Admin overview:** `/ops` — module overview and operational counts.
- **Committee review:** `/ops/review` — approve, return or reject one submitted listing at a time.
- **Account access:** `/ops/users` — search accounts, suspend/restore, assign local customer/organizer/admin/region-scoped partner role.
- **Regional partners:** `/ops/partners` — separately manage partner accounts and their assigned scope.
- **Support:** `/ops/support` — manage case status and private staff notes.
- **Finance:** `/ops/finance` — read-only payment summary, records and CSV export.
- **Audit:** `/ops/audit` — recorded admin actions.
- **Regional partner:** `/partner` — partners see only their assigned scope; admins choose an active partner account to preview its assigned scope.

Create an organizer account from `/signup`, then sign in at `/login`. Admin and partner roles can only be assigned to existing users from a local/development backend process; see [the backend setup guide](../backend/README.md). Committee setup stores contribution due day and collection cutoff separately from payout order. Customers only see published committees. Live collection/payouts, KYC, staff invitations and broad BI need approved providers and additional product scope.

Admin account search, role/profile updates, access status, partner scopes and the read-only regional overview are separate admin screens. The location editor uses country flags and country-specific administrative-area and city lists; source attribution is in [`docs/LOCATION-DATA-ATTRIBUTION.md`](../docs/LOCATION-DATA-ATTRIBUTION.md). Run `npm run build` for the production webpack build and TypeScript check; use `npm run lint` for ESLint. Do not commit `.env.local`, `node_modules/`, or `.next/`.
