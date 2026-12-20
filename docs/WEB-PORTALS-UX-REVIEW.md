# AVENTRA Web Portals: Feature and UX Review

Scope: customer web and enterprise web (organizer, admin and regional partner workspaces). Mobile app is out of scope for this review.

## What is available

### Customer portal

- Public information, committee discovery, search filters and committee details.
- Sign in, sign up, password recovery, profile onboarding and location selection.
- Separate screens for memberships, payment records, payout records, notifications, support and account preferences.
- Account appearance controls for accent, text size, density and reduced motion.
- Local demo journey for a customer with two memberships, payment examples, payout schedule, notifications and support history.

### Enterprise portal

- Organizer dashboard, committee drafts, review status and membership request workflows.
- Admin overview, committee review, account/role management, partner management, support queue, finance records, audit history and workspace settings.
- Regional partner view with country/region scoped summaries and an admin preview selector.
- Local sample listings in published, pending-review and draft states; sample accounts, applications, support cases, payments, payouts, notifications, ledger entries and audit events.

### Committee journey

1. Organizers create a listing and choose its host country, region and city; each listing is reviewed before publication.
2. Customers search published listings by keyword, country, city/area and contribution frequency, then review the schedule, capacity, organizer and terms.
3. A signed-in customer can send one membership request per committee and follow its pending, accepted or declined state in **My committees**.
4. The owning organizer reviews requests in the applications workspace. New requests notify the organizer; decisions notify the customer.
5. Admins review listings before they become discoverable. Local demos include clearly marked country examples to exercise global filters without implying real organizers or financial offers.

## UX work applied in this pass

- Connected customer payout information to the API with loading, retry, empty and populated states.
- Added responsive payout cards that preserve date, reference, amount and status on narrow screens.
- Added an AVENTRA-branded receipt view with customer identity, committee, amount, Pakistan-local date/time, reference and status; it can be printed or saved as PDF from the browser.
- Kept receipt language explicit that an AVENTRA record is not a bank settlement certificate; sample records carry a local-demo warning.
- Marked seeded payments and payouts as local sample records in the customer and admin finance interfaces.
- Fixed enterprise mobile list wrapping and gave icon-only navigation links accessible names and titles.
- Added visible keyboard focus treatment for enterprise interactive controls.
- Added global country filtering to committee discovery and country/region fields to organizer listings; keyword search also checks city and region.
- Connected membership request and organizer decision actions to in-app notifications, and added a direct link from successful requests to customer tracking.
- Expanded local demo discovery beyond Pakistan with clearly marked sample listings across eight countries.

## Remaining feature gaps

| Priority | Gap | Needed to deliver it |
| --- | --- | --- |
| High | MFA/passkeys, recovery codes and trusted-session management | Authentication provider/API, secure enrollment, recovery and revocation rules |
| High | Live collection/payout initiation, settlement reconciliation and provider-issued receipts | Approved payment provider, verified webhooks, ledger/reconciliation jobs and operational controls |
| High | Email and push notifications with category-level preferences | Delivery providers, unsubscribe/consent policy and preference endpoints |
| Medium | Real-time admin alerts and queue filters/bulk review | Notification channel, server filtering and audited bulk-action API |
| Medium | Shared appearance settings across devices and organization branding | User/tenant preference endpoints and organization-level authorization |
| Medium | Formal accessibility audit for contrast, screen readers and keyboard-only flows | Browser/device matrix and manual assistive-technology review |
| Later | Admin saved views, richer reports and export beyond finance | Requirements, access rules and audited export endpoints |

Demo records are for local interface review only. They are not real offers, balances, successful transfers or production activity. Provider-dependent work is intentionally called out instead of represented as live functionality.
