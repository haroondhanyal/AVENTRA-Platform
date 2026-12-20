# AVENTRA Web Portal Settings

## Delivered in this update

- Customer account settings keep profile, location, verification state, in-app notification preference, and recovery guidance together.
- Customer and admin portals each have an appearance panel with teal/blue/violet accent, compact/comfortable spacing, standard/large text, reduced motion, and reset.
- Appearance preferences persist locally in each portal and are restored across that portal's pages.
- Admin portal has a dedicated Settings screen with links to account/role, partner-access, and audit workspaces.

## Suggested next improvements

| Priority | Feature | Needed before release |
| --- | --- | --- |
| High | MFA/passkeys and recovery codes | Authentication provider/API support, recovery policy, and secure enrollment flow |
| High | Active sessions, revoke other devices, sign-in history | Server-side session inventory and revocation endpoints |
| High | Admin MFA enforcement and privileged-action confirmation | Backend authorization policy and audit events |
| Medium | Granular email, push, and in-app notification categories | Email/push providers, delivery preferences API, unsubscribe handling |
| Medium | Profile completeness and verified contact management | Contact verification delivery and profile update API |
| Medium | Admin table defaults, saved filters, export preferences | Per-admin preference API and access-controlled export endpoints |
| Later | Dark theme and organization-wide brand themes | Full contrast review across both portals and tenant-level settings storage |

Appearance values are browser-local by design in this update. Security, notification delivery, and shared admin settings should be added only when their server-side controls are available.
