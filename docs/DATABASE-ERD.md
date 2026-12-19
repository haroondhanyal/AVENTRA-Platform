# Initial Database ERD

This is a planning model, not a final migration specification. IDs, retention, country rules, payment custody and provider integrations must be confirmed before implementation.

```mermaid
erDiagram
  COUNTRY ||--o{ LOCATION : contains
  USER ||--o{ USER_ROLE : has
  ROLE ||--o{ USER_ROLE : assigned
  USER ||--o| ORGANIZER : may_be
  ORGANIZER ||--o{ COMMITTEE : creates
  LOCATION ||--o{ COMMITTEE : locates
  COMMITTEE ||--o{ MEMBERSHIP : has
  USER ||--o{ MEMBERSHIP : joins
  COMMITTEE ||--o{ CONTRIBUTION_PERIOD : schedules
  MEMBERSHIP ||--o{ CONTRIBUTION : owes
  CONTRIBUTION ||--o{ PAYMENT : records
  COMMITTEE ||--o{ PAYOUT : schedules
  USER ||--o{ PAYOUT : receives
  USER ||--o{ SUPPORT_TICKET : opens
  SUPPORT_TICKET ||--o{ DISPUTE : may_create
  USER ||--o{ AUDIT_EVENT : performs

  COUNTRY { string code PK }
  LOCATION { uuid id PK, uuid parent_id FK, string type, string name }
  USER { uuid id PK, string email, string phone, string status }
  ROLE { uuid id PK, string name }
  USER_ROLE { uuid user_id FK, uuid role_id FK, string scope }
  ORGANIZER { uuid id PK, uuid user_id FK, string verification_status }
  COMMITTEE { uuid id PK, uuid organizer_id FK, uuid location_id FK, string status, string currency }
  MEMBERSHIP { uuid id PK, uuid committee_id FK, uuid user_id FK, string status }
  CONTRIBUTION_PERIOD { uuid id PK, uuid committee_id FK, date due_date, date payout_date }
  CONTRIBUTION { uuid id PK, uuid membership_id FK, decimal amount, string status }
  PAYMENT { uuid id PK, uuid contribution_id FK, string provider_ref, string status }
  PAYOUT { uuid id PK, uuid committee_id FK, uuid recipient_id FK, decimal amount, string status }
  SUPPORT_TICKET { uuid id PK, uuid user_id FK, string status }
  DISPUTE { uuid id PK, uuid ticket_id FK, string status }
  AUDIT_EVENT { uuid id PK, uuid actor_id FK, string action, datetime created_at }
```

## Data rules to settle during implementation

- Use UUIDs or another documented non-guessable identifier strategy.
- Store money as fixed precision decimal plus ISO currency code; define rounding rules.
- Record timestamps in UTC and retain country/time-zone context for schedules.
- Define PII minimization, access, retention and deletion rules before collecting identity documents.
- Keep provider references and webhook idempotency keys unique within provider scope.
- Financial corrections should be explicit and auditable; do not overwrite settled history.
- Add tenant/geographic scope fields only where a concrete authorization rule requires them.
