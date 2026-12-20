# AVENTRA Enterprise Portal

Separate Next.js portal for organizers, internal admin and regional partners. It uses the central FastAPI API; browser sessions use HttpOnly cookies and API role/scope checks are enforced by the backend.

## Run locally

Start the API using [backend setup](../backend/README.md), then:

```bash
cd enterprise-web
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3001`. If the API runs elsewhere, set `AVENTRA_API_URL` in `.env.local`.

## Available workspaces

- **Organizer:** `/workspace` — manage own drafts, committee requests and profile.
- **Admin:** `/ops` — review committee listings; `/ops/users` to suspend/restore accounts and assign local customer/organizer/admin/region-scoped partner roles; `/ops/support` to manage support case statuses and private staff notes; `/ops/finance` for read-only payment summaries and CSV export.
- **Regional partner:** `/partner` — read counts for the country and region assigned to that account.

Create an organizer account from `/signup`, then sign in at `/login`. Admin and partner roles can only be assigned to existing users from a local/development backend process; see [the backend setup guide](../backend/README.md). Committee setup stores contribution due day and collection cutoff separately from payout order. Customers only see published committees. Live collection/payouts, KYC, staff invitations and broad BI need approved providers and additional product scope.
