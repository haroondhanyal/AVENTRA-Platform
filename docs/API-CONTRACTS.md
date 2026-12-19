# Initial API Contracts

All clients use the central backend. Prefix: `/api/v1`. OpenAPI is the source for client types; endpoint details below are planning examples and must be agreed before frontend integration.

## API conventions

- JSON over HTTPS; authenticate with short-lived access tokens and a documented refresh flow.
- Standard error: `{ "error": { "code": "VALIDATION_ERROR", "message": "...", "request_id": "...", "details": [] } }`.
- Paginated list: `{ "items": [], "page": 1, "page_size": 20, "total": 0 }`.
- Use ISO 8601 timestamps, ISO currency codes and decimal amounts serialized as strings.
- Protected endpoints enforce role and geographic scope server-side.
- Financial writes accept an idempotency key. Provider webhooks are signature-verified.

## First API groups

| Group | Example routes | Consumers |
| --- | --- | --- |
| Authentication | `POST /auth/otp/start`, `POST /auth/otp/verify`, `POST /auth/refresh`, `POST /auth/logout` | Customer web, mobile, enterprise |
| Profile and locations | `GET/PATCH /me`, `GET /countries`, `GET /locations?parent_id=...` | Customer web, mobile |
| Committee discovery | `GET /committees`, `GET /committees/{id}` | Customer web, mobile |
| Membership | `POST /committees/{id}/applications`, `GET /me/memberships` | Customer web, mobile |
| Organizer | `POST /organizer/committees`, `GET /organizer/committees`, `GET /organizer/committees/{id}/members` | Enterprise web |
| Operations | `GET /admin/review-queue`, `POST /admin/committees/{id}/decision` | Admin portal |
| Payments | `POST /contributions/{id}/payment-intents`, `GET /me/payments` | Customer apps |
| Support | `POST /support/tickets`, `GET /me/support/tickets` | Customer apps, enterprise |

## Decisions before integration

Confirm OTP/email provider, token and session policy, endpoint schemas, status transitions, pagination/filter names, upload strategy, country-specific fields, provider webhook verification, and which roles can invoke each operation. Never mark a payment successful from client input or a receipt upload.
