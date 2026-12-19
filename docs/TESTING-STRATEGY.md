# Testing Strategy

Testing is planned by risk and feature. No claim of implementation or test completion is made by this planning document.

## Layers

- **Backend unit:** schedule rules, permissions, currency calculations and state transitions.
- **Backend integration/API:** JSON file persistence and recovery behavior, authentication, authorization, pagination and error contracts.
- **Frontend unit/component:** forms, screen states, formatting and permission-aware behavior.
- **Cross-app end to end:** primary journeys on web; critical navigation and flows on Android/iOS.
- **Security/access:** role escalation, geographic scope, session handling, input validation and sensitive exports.
- **Operational:** backup/restore rehearsal, logging, monitoring and release configuration before production.

## Critical scenarios

- A user cannot access another user's committee, payment, documents or support case.
- An organizer cannot operate outside assigned committees; regional staff cannot exceed assigned geography.
- Repeated payment callbacks or client retries do not duplicate financial records.
- Uploaded receipts/evidence do not independently mark payments as successful.
- Payout state is distinguishable as scheduled, approved, initiated, successful or failed.
- Money calculations use decimal arithmetic and preserve currency.
- Schedule changes require authorization and produce audit history.
- Forms and screen states work with keyboard, screen readers and mobile touch targets.

## Completion evidence

Each feature records the checks performed, expected outcomes and any known gap in its PR or tracker. Production payment and access-control changes require targeted review. CI should run formatting, type/lint checks and relevant automated suites as the project grows.
