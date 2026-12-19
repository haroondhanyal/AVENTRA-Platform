# Developer Ownership

Suggested split for an 8–9 person team. Assign actual names before implementation. One person owns shared contracts and resolves cross-team changes; ownership does not prevent code review by others.

| Slot | Primary ownership | Shared responsibilities |
| --- | --- | --- |
| 1 | Backend foundation, API conventions, integration lead | Architecture decisions and release coordination |
| 2 | Identity, users, locations, authorization | Permission review with all feature owners |
| 3 | Committees, schedules, memberships | API contracts with web and mobile |
| 4 | Payments, payouts, finance, reconciliation | Provider sandbox and financial review |
| 5 | Customer web | Shared web design system contribution |
| 6 | Customer mobile (Expo) | API client and mobile release readiness |
| 7 | Organizer portal | Shared enterprise components coordination |
| 8 | Admin/partner/support workflows | Role and geography scope coordination |
| 9 (if available) | QA automation, CI, security/release support | Cross-app integration and regression ownership |

For an 8-person team, distribute QA/release ownership across feature owners with the integration lead coordinating. Avoid having multiple owners independently edit API schema, shared design tokens or global navigation; changes go through the designated owner and review.

## Ownership rules

- Backend owns validation, permission enforcement, state transitions and authoritative records.
- Frontend owners own their application screens and app-local navigation.
- API contract changes are proposed in `API-CONTRACTS.md` and reviewed by affected app owners before implementation.
- Database migrations are owned by backend and reviewed for affected features.
- Every feature PR names impacted apps, migration/API changes and validation performed.
