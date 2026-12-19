# Release readiness

## Implemented release checks

- Backend lint and Python compilation are available through the backend CI workflow.
- Customer and enterprise websites run lint and production builds in application CI.
- Mobile CI checks TypeScript and exports Android and iOS JavaScript bundles.
- The local Android arm64 debug APK has been built successfully; the iOS native toolchain on the current workstation is blocked by its Xcode/CoreSimulator installation.
- Local API liveness/readiness endpoints are available. Readiness verifies access to the configured JSON file.
- Local JSON data has a schema-checked backup/restore CLI. Its backup files are protected with owner-only permissions on POSIX systems.

Run a local backup from `backend/` with `python -m app.local_data_tools backup ./backups/aventra-local.json`. Restore with `python -m app.local_data_tools restore ./backups/aventra-local.json --confirm` only after saving a current backup.

## Required before staging or production

- Approve product scope, operating country, customer disclosures and the legal custody/settlement model.
- Select and configure supported identity, email, payment and payout providers. Verify provider callbacks and reconcile sandbox results before enabling money movement.
- Replace the single-process JSON development store with a production-supported database and add migration, backup and restore procedures.
- Select hosting, domain, TLS, secrets management, availability monitoring, incident response and data retention targets.
- Complete security/accessibility review, penetration testing, dependency review and a backup restoration exercise.
- Run end-to-end customer, organizer, admin and partner journeys against a staging environment with authorized test accounts.
- Complete native Android and iOS release builds, signing, privacy disclosures and store review requirements.
- Obtain product, engineering, security and business/legal release approval.

## Current release decision

**Not ready for external staging or production.** Current artifacts support local development and review. CI configuration and checklists are implementation evidence, not a deployment, provider approval or release sign-off. No production deployment or store submission has been made.
