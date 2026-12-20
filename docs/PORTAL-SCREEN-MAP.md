# App and module screen map

The customer website, mobile app and enterprise portal have separate screens and route trees. Screens call the shared API; they do not embed one portal inside another.

## Customer web (`customer-web/`)

| Screen | Route |
| --- | --- |
| Home and public information | `/`, `/about`, `/how-it-works`, `/safety`, `/pricing`, `/organizers` |
| Help, policies and contact | `/help`, `/faqs`, `/contact`, `/privacy`, `/terms` |
| Sign-in and account setup | `/login`, `/signup`, `/forgot-password`, `/onboarding` |
| Browse committees | `/committees`, `/committees/[id]` |
| Customer dashboard | `/app` |
| My committees | `/app/committees` |
| Payments and payouts | `/app/payments`, `/app/payouts` |
| Notifications, support and settings | `/app/notifications`, `/app/support`, `/app/settings` |

## Mobile (`mobile/app/`)

| Screen | Route |
| --- | --- |
| Sign-in, registration and password recovery | `/(auth)/login`, `/(auth)/signup`, `/(auth)/recovery` |
| Home and discovery | `/(tabs)/home`, `/(tabs)/discover` |
| Committee details and membership | `/committee/[id]`, `/(tabs)/memberships` |
| Activity navigation hub | `/(tabs)/activity` |
| Payment history | `/payments` |
| Payout information | `/payouts` |
| Notifications | `/notifications` |
| Profile and settings | `/(tabs)/profile` |
| Onboarding and support | `/onboarding`, `/support` |

## Enterprise portal (`enterprise-web/`)

| Workspace/module | Route |
| --- | --- |
| Organizer overview | `/workspace` |
| Organizer committees and applications | `/workspace/committees`, `/workspace/committees/new`, `/workspace/committees/[id]`, `/workspace/applications` |
| Organizer settings | `/workspace/settings` |
| Admin overview | `/ops` |
| Committee review | `/ops/review` |
| Accounts and roles | `/ops/users` |
| Partner accounts | `/ops/partners` |
| Support cases | `/ops/support` |
| Finance records | `/ops/finance` |
| Audit history | `/ops/audit` |
| Region-scoped partner overview and admin partner-account preview | `/partner` |

## Shared service (`backend/`)

FastAPI serves all clients from `/api/v1`. Route contracts and permission notes are maintained in [`API-CONTRACTS.md`](API-CONTRACTS.md). The local development store is JSON and is not a production financial datastore.
