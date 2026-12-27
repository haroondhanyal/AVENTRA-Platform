# Customer Web

Work on the customer-facing portal in the `customer-portal` branch. This Next.js app has its own routes, assets and release build; it shares account and product data with mobile and enterprise through the central API.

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

## Current UI

![AVENTRA customer home and discovery experience on desktop](../docs/assets/screenshots/customer-home-desktop.png)

![Committee discovery at a phone-sized viewport](../docs/assets/screenshots/customer-discovery-mobile.png)

![Customer profile and appearance settings at a phone-sized viewport](../docs/assets/screenshots/customer-profile-mobile.png)

## Included screens

- Public home, help, safety, pricing, about, contact, organizer information and policy pages.
- Account registration, sign-in and profile onboarding with location options loaded from the API.
- Published committee discovery, detail pages and membership requests.
- Customer dashboard, memberships, payment history, payout information, notifications, support and settings.
- Profile settings for name, international phone number, language, worldwide country/region/city, and 12 profile icon choices. Password changes verify the current password and revoke other sessions.
- Committee discovery with cascading country, region and searchable city filters from the same global location API.
- Appearance preferences with 16 accent colours, system/light/dark modes, compact layout, larger text and reduced-motion controls. Preferences persist in the current browser.

The location API uses an offline global dataset. See [its attribution and license](../docs/LOCATION-DATA-ATTRIBUTION.md) before redistributing the data.

The central API remains the source of customer and committee data. The UI never treats a receipt upload as a confirmed payment. Payment initiation, email verification/recovery and payout schedules need their service/provider integrations.

## Build and branch checks

Run `npm run build` for the production webpack build and TypeScript check. Run `npm run lint` for ESLint. Do not commit `.env.local`, `node_modules/`, or `.next/`. For API route and payload ownership, see [`docs/API-CONTRACTS.md`](../docs/API-CONTRACTS.md).
