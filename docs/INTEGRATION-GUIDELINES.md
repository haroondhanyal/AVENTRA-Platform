# Integration Guidelines

## One source of truth

All apps connect to one versioned backend API. Do not add business logic or a second database to a frontend. Access is enforced by the API for every request, including role, organization and geographic scope.

## Contract-first workflow

1. Agree on route, request/response schema, errors, auth and permission scope.
2. Update OpenAPI and this contract documentation.
3. Review changes with all consuming app owners.
4. Implement backend behavior and update the versioned local data format when required.
5. Generate/update typed clients or API types.
6. Integrate one screen at a time and handle loading/error/empty states.

## Cross-app conventions

- Prefix routes with `/api/v1`.
- Use documented pagination, filtering and sorting names.
- Return stable error codes and a request/correlation ID.
- Use UTC timestamps and explicit currency codes.
- Keep secrets out of clients; provider secrets are backend-only.
- Financial writes use idempotency keys and provider confirmation.
- Uploads use a documented secure upload flow and access control.
- Keep offline behavior read-only. Mobile stores only small public committee search/detail responses in its app cache for up to seven days and labels cached views as potentially outdated. Never queue membership, support or financial writes for replay. Do not cache tokens or sensitive identity/payment details.

## Change coordination

API, data format, auth, shared tokens and navigation changes require review from the relevant owners. Use feature branches and focused PRs; avoid parallel edits to shared files. Record breaking changes and data upgrade steps before merging.
