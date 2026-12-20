# AVENTRA branch guide

## Long-lived branches

| Branch | Responsibility | Main files |
| --- | --- | --- |
| `main` | Integration baseline, repository-wide docs and accepted component changes | Root docs and integrated application code |
| `backend` | Shared FastAPI service, authentication, admin APIs and local JSON storage | `backend/`, `docs/API-CONTRACTS.md` |
| `mobile` | React Native/Expo Android and iOS app | `mobile/` |
| `customer-portal` | Customer public site, registration and signed-in pages | `customer-web/` |
| `enterprise-portal` | Organizer workspace, internal admin and partner portal | `enterprise-web/` |

This is one repository with independent application directories. Each component branch is a collaboration and release lane, not a separate repository. Branches share the same history and API contract; a backend change must be coordinated with any client branch that consumes it.

## Daily workflow

1. Update the local branch list with `git fetch origin`.
2. Switch to the component branch: `git switch backend`, `git switch mobile`, `git switch customer-portal` or `git switch enterprise-portal`.
3. Create a task branch when the work needs review: `git switch -c <component>/<short-task>`.
4. Keep the commit scoped to that component and update its README when commands, configuration or behavior change.
5. Push the task branch and open a pull request into the matching component branch.
6. Integrate reviewed and compatible component work into `main` with a pull request.

Typical examples:

```bash
git switch backend
git switch -c backend/account-profile-fields

git switch customer-portal
git switch -c customer-portal/signup-layout

git switch enterprise-portal
git switch -c enterprise-portal/partner-accounts
```

## API and shared changes

The backend is the source of truth for HTTP routes, authentication, roles, validation and stored records. Keep endpoint changes in `backend/` and document contracts in `docs/API-CONTRACTS.md`. Keep web and mobile screens in their own app folders. Update a client branch when the API response or request contract changes; do not silently duplicate backend rules in a UI.

Repository-wide architecture, branch instructions and setup overview belong in the root `README.md` or `docs/`. App-specific setup and commands belong in that app's README. Shared logo assets and cross-app contract docs should be integrated through `main` when they are accepted by all affected components.

## Local commands

```bash
git status --short
git branch --show-current
git diff --check
git push -u origin <branch-name>
```

Never commit `.env` files, local JSON account data, tokens, generated build output or local device credentials. Review `git status` before adding files. Demo accounts and their shared password are for local development only.
