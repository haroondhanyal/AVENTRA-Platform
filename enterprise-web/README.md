# AVENTRA Organizer Portal

Separate Next.js portal for organizers. It uses the central FastAPI API; browser sessions use HttpOnly cookies and organizer API calls are checked against the signed-in organizer's ownership.

## Run locally

Start the API using [backend setup](../backend/README.md), then:

```bash
cd enterprise-web
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3001`. If the API runs elsewhere, set `AVENTRA_API_URL` in `.env.local`.

## Organizer workflows

- Organizer account registration and sign-in.
- Overview of committees, submission states and membership requests.
- Create/edit draft committee details and submit a listing for review.
- Review applications for published committees and accept/reject pending requests.
- Profile and verification status.

Organizers can review dashboard activity, update contact details, manage committee drafts and review member requests. Committee setup stores contribution due day and collection cutoff separately from payout order. Unverified organizers can prepare and submit drafts, but customers only see published committees. Admin approval is Phase 6; live collection/payouts are Phase 7 provider work.
