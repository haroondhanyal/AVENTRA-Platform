# Local JSON Data Model

The project owner asked to avoid SQL databases. This document replaces the original relational ERD with the actual JSON file shape used by the Phase 2 local development backend.

```json
{
  "schema_version": 1,
  "users": [
    {
      "id": "uuid",
      "email": "user@example.com",
      "password_hash": "scrypt parameters, salt and derived hash",
      "display_name": "Optional name",
      "status": "active",
      "email_verified": false,
      "roles": ["customer"],
      "created_at": 0
    }
  ],
  "sessions": [
    {
      "id": "uuid",
      "user_id": "uuid",
      "access_token_hash": "sha256 digest",
      "refresh_token_hash": "sha256 digest",
      "access_expires_at": 0,
      "refresh_expires_at": 0,
      "revoked_at": null,
      "created_at": 0
    }
  ],
  "login_attempts": [
    {"email": "user@example.com", "at": 0}
  ]
}
```

## Storage behavior

- The file is created at `backend/data/aventra.json` and ignored by Git.
- Python's built-in `json` module reads and writes the file; no SQL engine, database server or storage package is used.
- Updates use a process-local lock and write to a temporary file before an atomic replace.
- Passwords are salted and hashed with Python's built-in scrypt support. Plain passwords are never stored.
- Raw access/refresh tokens are returned once to the caller; only SHA-256 token hashes are saved in the file.
- Email accounts begin with `email_verified: false`; verification delivery is not implemented yet.

## Limits

This is a local, single-process development store. It has no multi-process locking, query engine, automatic backup, or recovery workflow. Do not store production identity or financial data in it. Before a production launch, the project must select a persistent store that safely supports concurrent writes, access control, backups and recovery.
