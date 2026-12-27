# Central Backend

Work on this service in the `backend` branch. The backend serves both web portals and the mobile app through one versioned API. Consumer UI and native screen changes belong in their own branches; update this README and [`docs/API-CONTRACTS.md`](../docs/API-CONTRACTS.md) when the service contract changes.

One FastAPI backend and a local JSON file store using Python's built-in `json` module. It runs from VS Code without a SQL database, database server, container or extra storage service. It serves customer web flows and remains the shared API for mobile. See [architecture](../docs/PROJECT-ARCHITECTURE.md), [API contracts](../docs/API-CONTRACTS.md), and [open product decisions](../docs/DECISIONS-AND-DEPENDENCIES.md).

## Run locally

Open the AVENTRA repository in VS Code. In the integrated terminal, enter the backend folder and run:

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements-dev.txt
cp .env.example .env
uvicorn app.main:app --reload
```

In Windows PowerShell, activate with `.venv\Scripts\Activate.ps1` and copy the env file with `Copy-Item .env.example .env`.

In VS Code, choose **Python: Select Interpreter** and select `backend/.venv`.

The API is at `http://localhost:8000`; the branded, interactive Swagger UI is at `/docs`, ReDoc is at `/redoc`, and the OpenAPI schema is at `/openapi.json`. Liveness is `GET /api/v1/health/live`; readiness is `GET /api/v1/health/ready`. The JSON store is created at `data/aventra.json` on its first write or readiness request.

## API reference screenshot

![Interactive AVENTRA API documentation](../docs/assets/screenshots/api-docs-desktop.png)

To add detailed sample records for customer, organizer, partner and admin workflows, run this in another backend terminal:

```bash
python -m app.seed_demo
```

The command only works when `APP_ENV` is `local` or `development`. It adds missing sample committees, membership requests, support tickets, notifications, payment/payout examples, audit events and ledger entries. Its fixed `demo-*` records can be refreshed safely; user-created UUID records are left unchanged. Demo financial records are for interface review only, not real offers, balances or transfers.

To create the 150 idempotent local sign-in accounts:

```bash
python -m app.seed_local_accounts
```

This adds 5 admin, 5 partner, 10 organizer and 130 customer accounts to the local JSON store. Examples include `admin1@test.com`, `organizer1@test.com`, `haroon1@test.com` and `haroon.sarahkhan1@test.com`. The shared password is `Admin@123`. Run this only against local/development data; the seeder refuses other environments.

## Current foundation

- Versioned API routing and OpenAPI generation.
- Configuration from environment variables; secrets stay out of source control.
- Local JSON storage for user accounts, role labels and sessions, with atomic file replacement.
- Email or phone/password login, Pakistan `+92` signup number, protected `/me`, logout and refresh-token rotation.
- Remember-device sessions use HTTP-only cookies; browser storage never receives plaintext passwords. Local password recovery uses one-use, short-lived codes.
- Hashed passwords and stored token hashes; sign-in attempts are temporarily rate-limited.
- Consistent HTTP/validation error envelope and request ID header.
- Liveness and local storage readiness endpoints.
- Pinned backend dependencies and a lint-only GitHub Actions workflow.
- Customer endpoints for country/location lists, published committee discovery, membership applications, payment records, notifications and support tickets.
- Authenticated customer profile updates with server-side location validation.
- Organizer registration and ownership-scoped committee draft, review submission and published-committee member request endpoints.
- Customer payout information read endpoint; it reports API records and does not initiate transfers.
- Local-only idempotent demo seed for trying customer discovery, filters and join requests.

This local foundation uses email/password authentication. Email verification, SMS OTP, MFA and a production session-delivery policy still require product/provider decisions. There is no mock payment success behavior.

## Local role and data tools

Staff roles can only be assigned from a local/development process to an existing account:

```bash
python -m app.assign_local_role staff@example.com admin
python -m app.assign_local_role partner@example.com partner --country-code PK --region Sindh
```

Make a protected local JSON backup before changing development data. Restore requires an explicit confirmation flag:

```bash
python -m app.local_data_tools backup ./backups/aventra-local.json
python -m app.local_data_tools restore ./backups/aventra-local.json --confirm
```

Both tools refuse to run when `APP_ENV` is not `local` or `development`. Backups contain personal data, so store them securely. This is a developer convenience, not a production backup or recovery service.

The JSON file store is for local development and a single API process. It is not ready for production financial data: it does not provide safe multi-process coordination, fine-grained queries, automated backup, or recovery management.
