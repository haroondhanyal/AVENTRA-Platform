# Coding Standards

## Keep code approachable

- Give every screen a dedicated route/page file and focused screen component.
- Use clear names and small functions that do one job.
- Prefer straightforward conditions and explicit data flow over clever abstractions.
- Put shared UI in a common component only when it is genuinely reused.
- Keep API access, validation schemas, types and business rules in clear modules.
- Do not combine unrelated screens in one file or make a generic screen that only changes its title.
- Avoid duplicate business rules between web, mobile and backend; backend owns authoritative rules.
- Do not rewrite working code without a reason documented in the PR.

## Frontend

- TypeScript strict mode; avoid `any` and unchecked API response assumptions.
- Use the shared AVENTRA tokens: navy `#101D32`, gold `#D8B978`, ivory `#F5F2E9`, teal `#167C78`, white.
- Use accessible, consistent components and a modern, calm fintech layout. Use a consistent icon package (Lucide is the proposed default); do not mix icon styles or use emoji as interface icons.
- Every screen handles loading, empty, error and success states.
- Forms use explicit validation and useful field-level messages.
- Responsive layouts, keyboard use, contrast and touch target sizes are part of screen completion.

## Backend and data

- Routers handle HTTP; services implement use cases; models/schemas represent persistence and API data clearly.
- Validate all client input, authorize every protected action, and return consistent errors.
- Use decimal arithmetic for money and explicit currency codes.
- Financial writes are idempotent and create audit records; do not trust client-declared payment success.
- Update and validate the JSON file format explicitly when its shape changes; never silently discard existing local data.

## Collaboration

Use feature branches and pull requests. Keep PRs focused, document API/schema changes, and coordinate shared files through the assigned owner. Do not commit credentials, personal data or production configuration.
