# Customer Mobile App

Work on Android and iOS customer screens in the `mobile` branch. The app is a separate React Native/Expo Router project, not a wrapper around either web portal. API and identity changes remain owned by `backend`.

Separate Android/iOS React Native app using Expo Router. Screens live in `app/`; shared API, session and UI code lives in `src/`.

## Run locally

Use Node.js 22.13 or newer. Start the central backend using [backend setup](../backend/README.md), then:

```bash
cd mobile
npm install
cp .env.example .env
npm start
```

Press `a` for an Android emulator or `i` for an iOS simulator. Set `EXPO_PUBLIC_API_URL` in `.env` to the backend URL reachable from the emulator/device. Android emulator default is `http://10.0.2.2:8000`; an iOS simulator can use `http://localhost:8000`. A physical phone needs the computer's LAN address and both devices on the same network. Local/preview builds allow HTTP for a local development API; the production build profile disables cleartext traffic and should use HTTPS.

## Included journeys

- Registration, sign-in, secure token storage, session refresh and sign-out.
- API-backed location onboarding and profile updates.
- Dashboard, searchable/filterable committee discovery, committee details/join and status-filtered memberships.
- Separate payment history (`/payments`), payout information (`/payouts`) and notifications (`/notifications`) screens, linked from the Activity tab.
- Support, profile and language settings.
- Network errors and empty/loading states in each data flow.

## UI screenshots

The browser-sized customer and enterprise portal screenshots are in the [repository screenshot gallery](../README.md#updated-app-screenshots). They show responsive web pages, not the native React Native app. Capture native screenshots from the Android emulator or iOS Simulator after starting Expo with `npm start`; no mobile simulator/device was attached during this UI review.

The app's Expo Router scheme is `aventra://`; route links can open app screens when the app is installed. Push registration and delivery need an approved push provider and are not enabled yet.

When offline, the app may show up to 20 recently viewed public committee searches/details saved on the device for up to seven days. Cached views are labeled as possibly out of date. Membership, support and financial writes require an active connection and are never queued for later replay.

The app never marks a payment complete or collects money itself. Payment initiation/receipt uploads and push delivery need approved providers. Build versions are pinned to Expo SDK 58 and its supported React Native versions; see the [Expo SDK 58 reference](https://docs.expo.dev/versions/v58.0.0/).

## Common commands

```bash
npm start
npm run typecheck
```

See [`docs/BRANCHING-STRATEGY.md`](../docs/BRANCHING-STRATEGY.md) for how this branch integrates with the shared API and web portal branches. Do not commit `.env`, native build folders, signing keys, or device credentials.
