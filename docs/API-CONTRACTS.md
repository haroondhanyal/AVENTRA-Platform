# Initial API Contracts

All clients use the central backend. Prefix: `/api/v1`. OpenAPI is the source for client types. Phase 3 customer routes are implemented as described below.

## API conventions

- JSON over HTTPS; authenticate with short-lived access tokens and a documented refresh flow.
- Standard error: `{ "error": { "code": "VALIDATION_ERROR", "message": "...", "request_id": "...", "details": [] } }`.
- Paginated list: `{ "items": [], "page": 1, "page_size": 20, "total": 0 }`.
- Use ISO 8601 timestamps, ISO currency codes and decimal amounts serialized as strings.
- Protected endpoints enforce role and geographic scope server-side.
- Financial writes accept an idempotency key. Provider webhooks are signature-verified.

## First API groups

Foundation and authentication endpoints now implemented:

| Method and route | Purpose | Authentication |
| --- | --- | --- |
| `GET /api/v1/health/live` | Process liveness | Public |
| `GET /api/v1/health/ready` | Local JSON file read/write readiness | Public; returns 503 if storage is unavailable |
| `POST /api/v1/auth/register` | Create an email/password customer account; accepts an optional E.164 phone number | Public |
| `POST /api/v1/auth/login` | Authenticate by email or E.164 phone number and password; issue access/refresh tokens | Public; failed attempts throttled |
| `POST /api/v1/auth/password-recovery/request` | Issue a short-lived reset code in local/development mode | Local/development only; email delivery is not configured |
| `POST /api/v1/auth/password-recovery/confirm` | Set a new password with a valid one-time reset code | Local/development only; revokes existing sessions |
| `POST /api/v1/auth/refresh` | Rotate a refresh token and issue a new token pair | Public; valid refresh token required |
| `POST /api/v1/auth/logout` | Revoke the current session | Bearer access token |
| `GET /api/v1/auth/me` | Read the authenticated account | Bearer access token |
| `PATCH /api/v1/auth/me` | Update name, country, province, city and preferred language | Bearer access token |
| `GET /api/v1/countries` | List supported countries | Public |
| `GET /api/v1/locations?parent_id=PK` | List regions/cities for a country or region | Public |
| `GET /api/v1/committees` | Search and filter published committees by location, frequency, contribution amount, duration and availability | Public |
| `GET /api/v1/committees/{id}` | Read published committee details | Public |
| `POST /api/v1/committees/{id}/applications` | Request to join a published committee | Bearer access token |
| `GET /api/v1/me/memberships` | List the signed-in customer's requests | Bearer access token |
| `GET /api/v1/me/payments` | List recorded payments | Bearer access token |
| `GET /api/v1/me/payouts` | List recorded payout information | Bearer access token |
| `GET /api/v1/me/notifications` | List account notifications | Bearer access token |
| `GET/PATCH /api/v1/me/notification-preferences` | Read/update the signed-in user's in-app alert visibility preference | Bearer access token |
| `GET /api/v1/me/support/tickets` | List support requests | Bearer access token |
| `POST /api/v1/support/tickets` | Create a support request | Bearer access token |
| `POST /api/v1/auth/register-organizer` | Create an organizer account | Public; role limited to owned committee tools |
| `GET /api/v1/organizer/me` | Read organizer workspace profile | Organizer bearer token |
| `PATCH /api/v1/organizer/me` | Update organizer contact and organization details | Organizer bearer token |
| `GET /api/v1/organizer/dashboard` | Read owner-scoped committee, member and request totals with recent activity | Organizer bearer token |
| `GET /api/v1/organizer/committees` | List only the signed-in organizer's committees | Organizer bearer token |
| `POST /api/v1/organizer/committees` | Create a private committee draft with separate contribution due/cutoff days and payout order | Organizer bearer token |
| `PUT /api/v1/organizer/committees/{id}` | Update an owned draft or returned committee | Organizer bearer token |
| `POST /api/v1/organizer/committees/{id}/submit` | Submit an owned draft for admin review | Organizer bearer token |
| `GET /api/v1/organizer/applications` | List requests for owned committees | Organizer bearer token |
| `GET /api/v1/organizer/committees/{id}/applications` | List requests for an owned committee | Organizer bearer token |
| `PATCH /api/v1/organizer/applications/{id}` | Accept/reject a pending request on an owned published committee | Organizer bearer token |
| `GET /api/v1/admin/dashboard` | Read operations totals | Admin bearer token |
| `GET /api/v1/admin/review-queue` | List submitted committees awaiting decision | Admin bearer token |
| `POST /api/v1/admin/committees/{id}/decision` | Publish, request changes or reject a pending committee; writes an audit event | Admin bearer token |
| `GET /api/v1/admin/users` | Search account status and assigned roles | Admin bearer token |
| `PATCH /api/v1/admin/users/{id}/status` | Suspend/restore an account; suspension revokes its sessions | Admin bearer token |
| `PATCH /api/v1/admin/users/{id}/roles` | Assign local roles and (for partner role) a country/region scope; changes are audited | Admin bearer token |
| `GET /api/v1/admin/support` | Read support queue | Admin bearer token |
| `PATCH /api/v1/admin/support/{id}` | Update support case status and add a private staff note | Admin bearer token |
| `GET /api/v1/admin/audit` | Read admin action history | Admin bearer token |
| `GET /api/v1/admin/partner/summary` | Read counts for the caller's assigned region; admins may pass `partner_user_id` to preview an active partner account's assigned region | Partner or admin bearer token; admin preview requires an active partner account ID |
| `GET /api/v1/admin/finance/summary` | Read recorded payment counts and successful totals by currency | Admin bearer token |
| `GET /api/v1/admin/finance/payments` | Read payment activity without customer identity fields | Admin bearer token |
| `GET /api/v1/admin/finance/export.csv` | Download a no-store CSV containing only recorded payment fields | Admin bearer token |

All endpoints return JSON except logout, which returns `204 No Content`. Responses include an `X-Request-ID`; a valid UUID supplied by a caller is preserved, otherwise one is generated. HTTP and validation errors use the documented `error` envelope.

Accounts, profiles, committee drafts/applications, support requests, and recorded activity use the local JSON file. Organizer-created committees start as drafts and enter `pending_review` on submission; the customer API only exposes `published` committees. `python -m app.seed_demo` adds clearly labeled sample published committees, and `python -m app.seed_local_accounts` adds 150 local sign-in accounts, only when `APP_ENV` is `local` or `development`. Email verification, OTP, MFA and production account recovery still require product/provider decisions. This file-backed store is for single-process local development only.

| Group | Example routes | Consumers |
| --- | --- | --- |
| Authentication | `POST /auth/register`, `POST /auth/login`, `POST /auth/refresh`, `POST /auth/logout`, `GET /auth/me` | Customer web, mobile, enterprise |
| Profile and locations | `GET/PATCH /auth/me`, `GET /countries`, `GET /locations?parent_id=...` | Customer web, mobile |
| Committee discovery | `GET /committees`, `GET /committees/{id}` | Customer web, mobile |
| Membership | `POST /committees/{id}/applications`, `GET /me/memberships` | Customer web, mobile |
| Organizer | `POST /organizer/committees`, `GET /organizer/committees`, `PUT /organizer/committees/{id}`, `POST /organizer/committees/{id}/submit`, `GET /organizer/applications`, `PATCH /organizer/applications/{id}` | Enterprise web |
| Operations | `GET /admin/review-queue`, `POST /admin/committees/{id}/decision` | Admin portal |
| Payments and finance | `GET /me/payments`, `GET /admin/finance/summary`, `GET /admin/finance/payments`; live payment-intent creation awaits provider approval | Customer apps, admin portal |
| Support | `POST /support/tickets`, `GET /me/support/tickets` | Customer apps, enterprise |

## Decisions before integration

Staff roles are assigned with `python -m app.assign_local_role <email> admin` or `python -m app.assign_local_role <email> partner --country-code PK --region Punjab`; this command refuses to run outside local/development. Confirm OTP/email provider, token and session policy, endpoint schemas, status transitions, pagination/filter names, upload strategy, country-specific fields, provider webhook verification, and which roles can invoke each operation. Never mark a payment successful from client input or a receipt upload.
