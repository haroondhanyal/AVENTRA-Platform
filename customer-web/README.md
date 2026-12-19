# Customer Web

The customer website is a separate Next.js app. It uses the central FastAPI backend through server routes that keep access and refresh tokens in HttpOnly cookies.

## Run locally

Use Node.js 22.13 or newer. Start the API using [backend setup](../backend/README.md), then in a second terminal:

```bash
cd customer-web
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. The API defaults to `http://127.0.0.1:8000`; set `AVENTRA_API_URL` in `.env.local` if it runs elsewhere.

## Included screens

- Public home, help, safety, pricing, about, contact, organizer information and policy pages.
- Account registration, sign-in and profile onboarding with location options loaded from the API.
- Published committee discovery, detail pages and membership requests.
- Customer dashboard, memberships, payment history, payout information, notifications, support and settings.

The central API remains the source of customer and committee data. The UI never treats a receipt upload as a confirmed payment. Payment initiation, email verification/recovery and payout schedules need their service/provider integrations.
