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

Unverified organizers can prepare and submit committee drafts, but the customer app only displays published committees. Live collection/payouts and committee approval require later provider and admin phases.
